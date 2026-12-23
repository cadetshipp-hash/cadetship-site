/* XSDAR — radar signal model, target tracking (TT/ARPA), AIS, alarms (BAM style). */
(function () {
  'use strict';
  const R = window.R;

  R.defaultStation = () => ({
    tx: false, warm: 0, band: 'X', rangeIdx: 7, rings: false, orient: 'NUP', motion: 'RM', offX: 0, offY: 0, cupRef: 0,
    gain: 72, sea: 45, rain: 0, autoSea: true, autoRain: false, tuneAuto: true, tune: 60, pulse: 'AUTO', ir: true, enh: false, avg: false,
    stab: 'GND', vecMode: 'T', vecMin: 6, ppInt: 60, trails: 'T', trailMin: 6,
    ebl: [{ on: true, brg: 126.2, rel: false }, { on: true, brg: 9.8, rel: false }], vrm: [{ on: false, rng: 6 }, { on: true, rng: 3 }],
    ebl2Origin: null, eblOffset: false, pi: [{ on: false, brg: 0, off: 1 }, { on: false, brg: 0, off: -1 }, { on: false, brg: 90, off: 1 }, { on: false, brg: 90, off: -1 }],
    cpaLim: 1.0, tcpaLim: 12, ttOn: true, aisOn: true, aisFilter: 0, aisAutoAct: true, aisActRange: 12, assoc: true,
    trial: { on: false, c: 0, s: 12, delay: 0 }, refTT: null, map: true, sweep: true, stern: false, outline: true, hl: true,
    palette: 'day', echo: 'yellow', brill: 1, sound: true,
    az: [{ on: false, r1: 3, r2: 4, b1: 300, b2: 60 }, { on: false, r1: 5, r2: 6, b1: 0, b2: 0 }],
    marks: [], showLabels: true,
  });

  /* ---------- radar model shared by the video painter and the tracker ---------- */
  R.radarParams = function (st, w) {
    const range = R.RANGES[st.rangeIdx];
    let pulse = st.pulse;
    if (pulse === 'AUTO') pulse = range <= 1.5 ? 'SP' : range <= 12 ? 'MP' : 'LP';
    const pulseNM = { SP: 0.0065, MP: 0.024, LP: 0.065 }[pulse];
    const ss = w.env.seaState || 0;
    const sea = st.autoSea ? Math.min(95, 12 * ss + 18) : st.sea;
    const rain = st.autoRain ? (w.rain.length ? 60 : 10) : st.rain;
    const sband = st.band === 'S';
    const tune = st.tuneAuto ? 1 : Math.exp(-Math.pow((st.tune - 60) / 22, 2));
    return {
      range, pulse, pulseNM, sea, rain, sband,
      bw: sband ? 1.8 : 0.95,
      G: Math.pow(10, (st.gain - 70) / 40) * tune * (w.faults.magnetron == null ? 1 : w.faults.magnetron),
      thr: 0.35,
      seaA: 0.24 * ss * (sband ? 0.45 : 1), Rc: 0.35 + 0.22 * ss,
      stcK: Math.pow(sea / 100, 1.6) * 24, ftcK: (rain / 100) * 0.9,
      rainMul: sband ? 0.25 : 1, rainAtt: sband ? 0.05 : 0.55,
    };
  };
  /* Range (NM) at which a target shows on 8 scans out of 10 in clear conditions. Fitted so that every row of
     Table 2 of IMO resolution MSC.192(79) is met with the antenna at 15 m; see R.selfTest in exam.js. */
  R.prop = (w) => ({ sub: 0.8, super: 1.15, duct: 1.5 }[w.env && w.env.prop] || 1);
  R.r80 = function (ob, sband, ha, prop) {
    const s = ob.rcs || 12, h = Math.max(0.5, ob.h || 4), ss = ob.rcsS || (s <= 12 ? s * 0.1 : s * 0.4);
    const e = sband ? 4.18 * Math.pow(ss, 0.263) * Math.pow(h / 3.5, 0.5) : 5.15 * Math.pow(s / 10, 0.091) * Math.pow(h / 3.5, 0.47);
    return Math.min(e * Math.pow(ha / 15, 0.25), 0.73 * R.horizon(ha, h)) * (prop || 1);
  };
  R.objAmp = (r80, rng) => 0.417 * Math.pow(r80 / Math.max(rng, 0.03), 1.2);
  /* shadow of funnel and masts, by relative bearing: [centre, width, what gets through] */
  R.blind = function (o, brg) { let k = 1; for (const [c, wd, a] of o.blind || []) if (Math.abs(R.w180(brg - o.hdg - c)) < wd / 2) k = Math.min(k, a); return k; };
  /* Path length (NM) inside rain cells between own ship and range rng along brg, and in-rain level at rng. */
  R.rainPath = function (w, ox, oy, brg, rng) {
    const dx = Math.sin(brg * R.D2R), dy = Math.cos(brg * R.D2R);
    let path = 0, level = 0;
    for (const c of w.rain) {
      const fx = ox - c.x, fy = oy - c.y;
      const b = fx * dx + fy * dy, cc = fx * fx + fy * fy - c.r * c.r, disc = b * b - cc;
      if (disc <= 0) continue;
      const s = Math.sqrt(disc), t0 = Math.max(0, -b - s), t1 = Math.min(rng, -b + s);
      if (t1 > t0) path += (t1 - t0) * c.i;
      const px = ox + dx * rng - c.x, py = oy + dy * rng - c.y, d = Math.hypot(px, py);
      if (d < c.r) level = Math.max(level, c.i * (1 - (d / c.r) * (d / c.r)));
    }
    return { path, level };
  };
  /* Is a point target visible to the radar now? Returns {ok, amp}. Uses true geometry. */
  const Phi = (x) => { const t = 1 / (1 + 0.2316419 * Math.abs(x)), p = 0.3989423 * Math.exp((-x * x) / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; };
  R.detect = function (w, st, rp, obj) {
    const no = { ok: false, pd: 0, amp: 0 };
    if (!st.tx || st.warm > 0 || w.faults.radarFail || w.faults.scanStop || w.faults.freeze) return no;
    const o = w.own, dx = obj.x - o.x, dy = obj.y - o.y, rng = Math.hypot(dx, dy), pr = R.prop(w);
    if (rng < (w.faults.trCell ? 1.5 : 0.0216) || rng > 1.15 * pr * R.horizon(o.antennaH, obj.h || 4)) return no; // 40 m minimum range
    const brg = R.brg(dx, dy), q = R.rainPath(w, o.x, o.y, brg, rng), e = Math.exp(-rng / rp.Rc);
    const amp = R.objAmp(R.r80(obj, rp.sband, o.antennaH, pr), rng) * Math.exp(-rp.rainAtt * q.path) * R.blind(o, brg);
    const clutter = rp.seaA * e * (1 + 0.6 * Math.cos((brg - w.env.windDir) * R.D2R)) * 1.25 + q.level * rp.rainMul * (1 - rp.ftcK * 0.8);
    const need = Math.max(rp.thr * (1 + rp.stcK * e) / rp.G, clutter * 1.25), pd = Phi((amp / need - 1) / 0.3);
    return { ok: pd > 0.4, pd, amp };
  };

  /* ---------- alarms ---------- */
  class Alarms {
    constructor() { this.m = new Map(); this.lastSound = 0; this.changed = true; }
    set(key, on, text, pri) {
      const a = this.m.get(key);
      if (on) {
        if (!a) { this.m.set(key, { key, text, pri: pri || 'warning', ack: false, on: true, t: Date.now() }); this.changed = true; if (this.onNew) this.onNew(this.m.get(key)); }
        else { if (!a.on) { a.on = true; a.ack = false; a.t = Date.now(); this.changed = true; } a.text = text; }
      } else if (a) {
        if (a.ack) this.m.delete(key); else a.on = false;
        this.changed = true;
      }
    }
    ack(key) {
      const list = key ? [this.m.get(key)] : [...this.m.values()];
      for (const a of list) { if (!a) continue; if (a.on) a.ack = true; else this.m.delete(a.key); }
      this.changed = true;
    }
    list() {
      const pr = { alarm: 0, warning: 1, caution: 2 };
      return [...this.m.values()].sort((a, b) => (a.ack - b.ack) || (pr[a.pri] - pr[b.pri]) || (b.t - a.t));
    }
    tick(soundOn) {
      const now = Date.now();
      const un = [...this.m.values()].filter((a) => !a.ack && a.on);
      if (!soundOn || !un.length) return;
      const top = un.some((a) => a.pri === 'alarm') ? 'alarm' : un.some((a) => a.pri === 'warning') ? 'warning' : null;
      if (!top) return;
      const per = top === 'alarm' ? 1500 : 4000;
      if (now - this.lastSound > per) { this.lastSound = now; R.audio.beep(top === 'alarm' ? 3 : 2, top === 'alarm' ? 2200 : 1600); }
    }
  }
  R.Alarms = Alarms;

  /* ---------- target tracking ---------- */
  class Tracker {
    constructor(w, st, alarms) { this.w = w; this.st = st; this.al = alarms; this.reset(); }
    reset() { this.tts = []; this.ais = new Map(); this.nextNum = 1; this.scanT = 0; this.ppT = 0; this.sel = []; }
    objects() {
      const w = this.w, out = [];
      for (const s of w.ships) out.push({ id: s.id, x: s.x, y: s.y, rcs: s.rcs, h: s.h, kind: 'ship' });
      for (const b of w.buoys) out.push({ id: b.id, x: b.x, y: b.y, rcs: b.rcs || 12, h: b.h || 4, kind: 'buoy' });
      return out;
    }
    /* Where the radar shows a true object, in the displayed (sensor) world frame. */
    shown(obj) {
      const w = this.w, o = w.own, s = w.sensors();
      const dx = obj.x - o.x, dy = obj.y - o.y, rng = Math.hypot(dx, dy);
      const brg = R.brg(dx, dy) + (s.hdg - o.hdg);
      const [px, py] = R.pol(brg, rng);
      return { x: s.x + px, y: s.y + py, rng, brg };
    }
    acquireAt(x, y, auto, more) {
      if (this.tts.length >= 40) return null; // Table 1: 40 targets for ships of 10,000 gt and over
      const rp = R.radarParams(this.st, this.w);
      let best = null, bd = Infinity;
      for (const ob of this.objects()) {
        if (!R.detect(this.w, this.st, rp, ob).ok) continue;
        const p = this.shown(ob), d = Math.hypot(p.x - x, p.y - y);
        if (d < bd) { bd = d; best = { ob, p }; }
      }
      const tol = Math.max(0.06, R.RANGES[this.st.rangeIdx] * 0.04, more || 0);
      if (!best || bd > tol) return null;
      if (this.tts.some((t) => !t.lost && Math.hypot(t.x - best.p.x, t.y - best.p.y) < 0.08)) return null;
      const tt = { num: this.nextNum++, oid: best.ob.id, x: best.p.x, y: best.p.y, vx: 0, vy: 0, t0: this.w.t, meas: [], miss: 0, lost: false, hist: [], auto: !!auto };
      if (this.nextNum > 999) this.nextNum = 1;
      this.tts.push(tt);
      this.w.log('student', (auto ? 'Auto-acquired' : 'Acquired') + ' TT ' + tt.num);
      return tt;
    }
    cancel(num) {
      this.tts = this.tts.filter((t) => t.num !== num);
      this.al.set('lost:' + num, false); this.al.set('cpa:tt:' + num, false);
      this.sel = this.sel.filter((k) => k !== 'tt:' + num);
    }
    ttAge(tt) { return this.w.t - tt.t0; }

    update(dt) {
      const w = this.w, st = this.st;
      this.scanT += dt;
      const SCAN = 2.5;
      while (this.scanT >= SCAN) { this.scanT -= SCAN; this._scan(); }
      this._ais();
      this._assess();
    }

    _scan() {
      const w = this.w, st = this.st, rp = R.radarParams(st, w);
      const objs = this.objects();
      const vis = [];
      for (const ob of objs) if (Math.random() < R.detect(w, st, rp, ob).pd) vis.push({ ob, p: this.shown(ob) });
      const used = new Set();
      for (const tt of this.tts) {
        if (tt.lost) { tt.x += (tt.vx / 3600) * 2.5; tt.y += (tt.vy / 3600) * 2.5; continue; }
        const px = tt.x + (tt.vx / 3600) * 2.5, py = tt.y + (tt.vy / 3600) * 2.5;
        const s = w.sensors();
        const rng = Math.hypot(px - s.x, py - s.y);
        if (tt.win && tt.win.length > 30) tt.win = tt.win.slice(-10);
        const gate = (tt.meas.length < 6 ? 0.25 : 0.1) + 0.01 * rng;
        let best = null, bd = Infinity;
        for (const v of vis) {
          if (used.has(v.ob.id)) continue;
          const d = Math.hypot(v.p.x - px, v.p.y - py);
          if (d < gate && d < bd) { bd = d; best = v; }
        }
        if (best) {
          used.add(best.ob.id); if (tt.oid !== best.ob.id && tt.ready) w.log('alarm', 'Target swap: TT ' + tt.num + ' has jumped to another echo'); tt.oid = best.ob.id; (tt.win = tt.win || []).push(1);
          if (this.al.m.has('lost:' + tt.num)) this.al.set('lost:' + tt.num, false);
          // measurement noise: bearing 0.25°, range 10 m + 0.3 %
          const nb = (Math.random() + Math.random() + Math.random() - 1.5) * 0.26;
          const nr = (Math.random() + Math.random() + Math.random() - 1.5) * (0.006 + 0.002 * best.p.rng);
          const [mx, my] = R.pol(best.p.brg + nb, best.p.rng + nr);
          const m = { t: w.t, x: s.x + mx, y: s.y + my };
          // manoeuvre detection: consistent large residuals shorten the filter window
          const res = Math.hypot(m.x - px, m.y - py);
          tt.big = res > 0.03 + 0.006 * rng ? (tt.big || 0) + 1 : 0;
          tt.meas.push(m);
          if (tt.big >= 3) { tt.meas = tt.meas.slice(-4); tt.big = 0; tt.mano = w.t; }
          while (tt.meas.length > 72) tt.meas.shift();
          this._fit(tt);
        } else {
          (tt.win = tt.win || []).push(0); tt.x = px; tt.y = py;
          // keep the track while the echo shows on 5 of the last 10 scans
          if (tt.win.slice(-10).filter((q) => !q).length > 5) { tt.lost = true; tt.lostT = w.t; this.al.set('lost:' + tt.num, true, 'LOST TT ' + tt.num, 'warning'); w.log('alarm', 'Lost target TT ' + tt.num); }
        }
      }
      // auto acquisition zones
      for (let i = 0; i < 2; i++) {
        const z = st.az[i]; if (!z.on) continue;
        const s = w.sensors();
        for (const v of vis) {
          if (v.ob.kind !== 'ship') continue;
          if (this.tts.some((t) => !t.lost && Math.hypot(t.x - v.p.x, t.y - v.p.y) < 0.15)) continue;
          const rng = Math.hypot(v.p.x - s.x, v.p.y - s.y);
          if (rng < z.r1 || rng > z.r2) continue;
          const rel = R.w360(R.brg(v.p.x - s.x, v.p.y - s.y) - s.hdg);
          const inSec = z.b1 === z.b2 || (R.w360(rel - z.b1) <= R.w360(z.b2 - z.b1));
          if (!inSec) continue;
          const tt = this.acquireAt(v.p.x, v.p.y, true);
          if (tt) this.al.set('new:' + tt.num, true, 'NEW TARGET AZ' + (i + 1) + ' TT ' + tt.num, 'warning');
        }
      }
      // remove long-lost targets
      this.tts = this.tts.filter((t) => !(t.lost && w.t - t.lostT > 120));
      // past positions (every 30 s)
      if (w.t - this.ppT >= 30) {
        this.ppT = w.t;
        const s = w.sensors();
        for (const tt of this.tts) if (!tt.lost) { tt.hist.push({ t: w.t, x: tt.x, y: tt.y, ox: s.x, oy: s.y }); if (tt.hist.length > 40) tt.hist.shift(); }
      }
    }
    _fit(tt) {
      const m = tt.meas, n = m.length;
      if (n < 2) { tt.x = m[n - 1].x; tt.y = m[n - 1].y; return; }
      let st = 0, sx = 0, sy = 0;
      for (const p of m) { st += p.t; sx += p.x; sy += p.y; }
      st /= n; sx /= n; sy /= n;
      let tt2 = 0, tx = 0, ty = 0;
      for (const p of m) { const d = p.t - st; tt2 += d * d; tx += d * (p.x - sx); ty += d * (p.y - sy); }
      const bx = tt2 > 0 ? tx / tt2 : 0, by = tt2 > 0 ? ty / tt2 : 0; // NM per s
      const now = m[n - 1].t;
      tt.x = sx + bx * (now - st); tt.y = sy + by * (now - st);
      tt.vx = bx * 3600; tt.vy = by * 3600;
    }

    _ais() {
      const w = this.w, st = this.st, s = w.sensors();
      const live = new Set();
      if (!w.faults.aisFail) {
        for (const sh of w.ships) {
          if (!sh.ais) continue;
          const d = Math.hypot(sh.x - w.own.x, sh.y - w.own.y);
          if (d > 30) continue;
          live.add(sh.id);
          let r = this.ais.get(sh.id);
          const sog = Math.hypot(sh.gx || 0, sh.gy || 0);
          let iv = sh.aisClass === 'B' ? 30 : sog > 23 ? 2 : sog > 14 ? 6 : 10;
          if (Math.abs(sh.rot || 0) > 3 && sh.aisClass !== 'B') iv = Math.min(iv, 3.3);
          if (/anchor|Moored/i.test(sh.status)) iv = 180;
          if (!r) { r = { sid: sh.id, t: -1e9, next: w.t + Math.random() * Math.min(iv, 6), act: false, lost: false }; this.ais.set(sh.id, r); }
          if (w.t >= r.next) {
            r.next = w.t + iv; r.t = w.t;
            Object.assign(r, { x: sh.x + (sh.aisOff ? sh.aisOff[0] : 0), y: sh.y + (sh.aisOff ? sh.aisOff[1] : 0), cog: R.brg(sh.gx || 0, sh.gy || 0), sog, hdg: Math.round(sh.hdg), rot: sh.rot || 0,
              name: sh.name, mmsi: sh.mmsi, callsign: sh.callsign, type: sh.type, len: sh.len, beam: sh.beam, status: sh.status, dest: sh.dest, cls: sh.aisClass, draught: sh.draught });
            if (r.lost) { r.lost = false; this.al.set('aislost:' + sh.id, false); }
          }
        }
      }
      for (const [id, r] of this.ais) {
        if (r.t < -1e8) { if (!live.has(id)) this.ais.delete(id); continue; }
        const age = w.t - r.t;
        if (!r.lost && age > 40) { r.lost = true; if (r.act) this.al.set('aislost:' + id, true, 'LOST AIS ' + (r.name || r.mmsi), 'warning'); }
        if (r.lost && age > 160) { this.ais.delete(id); this.al.set('aislost:' + id, false); }
      }
      this.al.set('aisfail', w.faults.aisFail, 'AIS: NO DATA FROM TRANSPONDER', 'warning');
    }
    aisPos(r) {
      const dt = (this.w.t - r.t) / 3600;
      const [vx, vy] = R.vel(r.cog, r.sog);
      return { x: r.x + vx * dt, y: r.y + vy * dt, vx, vy };
    }

    /* CPA/TCPA, association, dangerous-target alarms. */
    _assess() {
      const w = this.w, st = this.st, s = w.sensors();
      const ovx = s.gx, ovy = s.gy;
      const T = st.trial;
      if (!T.on) { T.t0 = null; this.tp = null; } else { if (T.t0 == null) T.t0 = w.t; T.left = Math.max(0, (T.delay || 0) * 60 - (w.t - T.t0)); const k = [T.c, T.s, T.delay, Math.floor(w.t / 2)].join(); if (this.tk !== k || !this.tp) { this.tk = k; this.tp = this.trialPath(s, T); } }
      const trial = T.on ? this.tp : null;
      if (w.faults.gyroFail && !this.gf) { st.orient = 'HUP'; st.motion = 'RM'; w.log('fault', 'Heading lost: display changed to head-up, not stabilised'); } this.gf = w.faults.gyroFail; // 5.34.2: fall back when a sensor fails
      for (const tt of this.tts) {
        tt.rng = Math.hypot(tt.x - s.x, tt.y - s.y); tt.brg = R.brg(tt.x - s.x, tt.y - s.y);
        const c = R.cpa(tt.x - s.x, tt.y - s.y, tt.vx - ovx, tt.vy - ovy);
        tt.cpa = c.cpa; tt.tcpa = c.tcpa;
        const b = R.bcr(tt.x - s.x, tt.y - s.y, tt.vx - ovx, tt.vy - ovy, s.hdg);
        tt.bcr = b ? b.bcr : null; tt.bct = b ? b.bct : null;
        tt.ready = this.ttAge(tt) >= 60 && tt.meas.length >= 10;
        tt.stable = this.ttAge(tt) >= 180;
        tt.danger = st.ttOn && tt.ready && !tt.lost && c.cpa < st.cpaLim && c.tcpa >= 0 && c.tcpa < st.tcpaLim;
        if (trial) [tt.cpaT, tt.tcpaT] = this.trialCpa(trial, tt.x, tt.y, tt.vx, tt.vy);
        this.al.set('cpa:tt:' + tt.num, tt.danger, 'CPA/TCPA TT ' + tt.num, 'alarm');
        tt.assoc = null;
      }
      for (const [id, r] of this.ais) {
        if (r.t < -1e8) continue;
        const p = this.aisPos(r);
        r.px = p.x; r.py = p.y;
        r.rng = Math.hypot(p.x - s.x, p.y - s.y); r.brg = R.brg(p.x - s.x, p.y - s.y);
        const c = R.cpa(p.x - s.x, p.y - s.y, p.vx - ovx, p.vy - ovy);
        r.cpa = c.cpa; r.tcpa = c.tcpa;
        const b = R.bcr(p.x - s.x, p.y - s.y, p.vx - ovx, p.vy - ovy, s.hdg);
        r.bcr = b ? b.bcr : null; r.bct = b ? b.bct : null;
        if (trial) [r.cpaT, r.tcpaT] = this.trialCpa(trial, p.x, p.y, p.vx, p.vy);
        r.hidden = st.aisFilter > 0 && r.rng > st.aisFilter;
        r.danger = st.aisOn && !r.lost && c.cpa < st.cpaLim && c.tcpa >= 0 && c.tcpa < st.tcpaLim;
        if (st.aisAutoAct && (r.danger || r.rng < st.aisActRange)) r.act = true;
        r.tt = null;
        this.al.set('cpa:ais:' + id, r.danger, 'CPA/TCPA AIS ' + (r.name || r.mmsi), 'alarm');
      }
      if (st.assoc) {
        for (const tt of this.tts) {
          if (!tt.ready || tt.lost) continue;
          let best = null, bd = Infinity;
          for (const [id, r] of this.ais) {
            if (r.lost || r.tt || r.t < -1e8) continue;
            const d = Math.hypot(r.px - tt.x, r.py - tt.y);
            const tsog = Math.hypot(tt.vx, tt.vy);
            const dc = Math.abs(R.w180(R.brg(tt.vx, tt.vy) - r.cog));
            if (d < 0.12 + 0.01 * tt.rng && Math.abs(tsog - r.sog) < 2.5 && (r.sog < 2 || dc < 20) && d < bd) { bd = d; best = r; }
          }
          if (best) { tt.assoc = best.sid; best.tt = tt.num; }
        }
      }
      const live = this.tts.filter((t) => !t.lost).length, nact = [...this.ais.values()].filter((r) => r.act && !r.lost).length;
      this.al.set('scan', !!w.faults.scanStop, 'ANTENNA NOT TURNING', 'alarm'); this.al.set('frz', !!w.faults.freeze, 'PICTURE FREEZE', 'alarm');
      this.al.set('ttfull', live >= 38, live >= 40 ? 'TT CAPACITY REACHED (40)' : 'TT CAPACITY 95 %', 'caution');
      this.al.set('aisfull', nact >= 38, 'AIS ACTIVATED CAPACITY 95 %', 'caution');
      const ref = st.refTT && this.tts.find((t) => t.num === st.refTT && !t.lost); if (st.refTT && !ref) { st.refTT = null; if (st.stab === 'REF') st.stab = 'SEA'; } this.ref = ref && ref.ready ? [ref.vx, ref.vy] : null;
      // sensor alarms
      this.al.set('gyro', w.faults.gyroFail, 'GYRO: HEADING DATA FAILED', 'alarm');
      this.al.set('gps', w.faults.gpsFail, 'EPFS: POSITION LOST — DR', 'warning');
      this.al.set('log', w.faults.logFail, 'LOG: SPEED DATA FAILED', 'warning');
      this.al.set('mag', (w.faults.magnetron == null ? 1 : w.faults.magnetron) < 0.6, 'RADAR PERFORMANCE LOW', 'caution');
      this.al.set('rfail', !!w.faults.radarFail, 'RADAR: NO VIDEO', 'alarm');
      const o = w.own;
      const off = o.mode === 'AUTO' && Math.abs(R.w180(o.setCourse - o.hdg)) > 12;
      this._offT = off ? (this._offT || 0) + 1 : 0;
      this.al.set('offc', this._offT > 300, 'OFF HEADING (AUTOPILOT)', 'warning');
    }

    /* own ship's path for the trial: delay, then turn and change speed as this ship really does */
    trialPath(s, T) {
      const o = this.w.own, [wx, wy] = R.vel(s.hdg, s.stw), cx = s.gx - wx, cy = s.gy - wy, P = [[0, s.x, s.y]]; let x = s.x, y = s.y, h = s.hdg, v = s.stw, r = 0, t = 0;
      const dt = 5, done = () => t >= T.left && Math.abs(R.w180(T.c - h)) < 0.5 && Math.abs(r) < 0.02 && Math.abs(T.s - v) < 0.15;
      while (t < 2400 && !(t > 0 && done())) {
        if (t >= T.left) { const e = R.w180(T.c - h), f = R.clamp(v / 12, 0.3, 1.35), rud = R.clamp(1.5 * e - 25 * r, -20, 20); r += ((o.K * rud * f - r) * dt) / (o.T + dt); h += r * dt; v += ((T.s - v) * dt) / 240; }
        const [a, b] = R.vel(h, v); x += ((a + cx) * dt) / 3600; y += ((b + cy) * dt) / 3600; t += dt; P.push([t, x, y]);
      }
      const [a, b] = R.vel(T.c, T.s); return { P, x, y, t, vx: a + cx, vy: b + cy };
    }
    trialCpa(Q, x, y, vx, vy) {
      let m = 1e9, tm = 0; for (const [t, ox, oy] of Q.P) { const d = Math.hypot(x + (vx * t) / 3600 - ox, y + (vy * t) / 3600 - oy); if (d < m) { m = d; tm = t / 60; } }
      const c = R.cpa(x + (vx * Q.t) / 3600 - Q.x, y + (vy * Q.t) / 3600 - Q.y, vx - Q.vx, vy - Q.vy); if (c.tcpa > 0 && c.cpa < m) { m = c.cpa; tm = Q.t / 60 + c.tcpa; }
      return [m, tm];
    }
    /* Target picked on screen: TT number or AIS id near a world point. */
    pick(x, y, tolNM) {
      let best = null, bd = tolNM;
      for (const tt of this.tts) { const d = Math.hypot(tt.x - x, tt.y - y); if (d < bd) { bd = d; best = { kind: 'tt', key: 'tt:' + tt.num, tt }; } }
      for (const [id, r] of this.ais) {
        if (r.t < -1e8 || r.hidden || !this.st.aisOn) continue;
        const d = Math.hypot(r.px - x, r.py - y);
        if (d < bd) { bd = d; best = { kind: 'ais', key: 'ais:' + id, ais: r }; }
      }
      return best;
    }
    select(key) {
      this.sel = [key].concat(this.sel.filter((k) => k !== key)).slice(0, 2);
    }
    byKey(key) {
      if (!key) return null;
      if (key.startsWith('tt:')) { const n = +key.slice(3); const tt = this.tts.find((t) => t.num === n); return tt ? { kind: 'tt', tt, ais: tt.assoc ? this.ais.get(tt.assoc) : null } : null; }
      const r = this.ais.get(key.slice(4)); if (!r) return null;
      const tt = r.tt ? this.tts.find((t) => t.num === r.tt) : null;
      return { kind: 'ais', ais: r, tt };
    }
  }
  R.Tracker = Tracker;
})();
