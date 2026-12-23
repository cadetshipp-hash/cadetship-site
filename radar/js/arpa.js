/* XSDAR — radar signal model, target tracking (TT/ARPA), AIS, alarms (BAM style). */
(function () {
  'use strict';
  const R = window.R;

  R.defaultStation = () => ({
    tx: false, warm: 0, band: 'X', rangeIdx: 7, rings: false, orient: 'NUP', motion: 'RM', offX: 0, offY: 0, cupRef: 0,
    gain: 72, sea: 45, rain: 0, autoSea: true, autoRain: false, tuneAuto: true, tune: 60, pulse: 'AUTO', ir: true, enh: false,
    stab: 'GND', vecMode: 'T', vecMin: 6, ppInt: 60, trails: 'T', trailMin: 6,
    ebl: [{ on: true, brg: 126.2, rel: false }, { on: true, brg: 9.8, rel: false }], vrm: [{ on: false, rng: 6 }, { on: true, rng: 3 }],
    ebl2Origin: null, eblOffset: false, pi: [{ on: false, brg: 0, off: 1 }, { on: false, brg: 0, off: -1 }, { on: false, brg: 90, off: 1 }, { on: false, brg: 90, off: -1 }],
    cpaLim: 1.0, tcpaLim: 12, ttOn: true, aisOn: true, aisFilter: 0, aisAutoAct: true, aisActRange: 12, assoc: true,
    trial: { on: false, c: 0, s: 12, delay: 0 }, map: true, sweep: true, stern: false, outline: true, hl: true,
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
      bw: sband ? 1.9 : 0.95,
      G: Math.pow(10, (st.gain - 70) / 40) * tune * (w.faults.magnetron == null ? 1 : w.faults.magnetron),
      thr: 0.35,
      seaA: 0.24 * ss * (sband ? 0.45 : 1), Rc: 0.35 + 0.22 * ss,
      stcK: (sea / 100) * 12, ftcK: (rain / 100) * 0.9,
      rainMul: sband ? 0.25 : 1, rainAtt: sband ? 0.05 : 0.55,
    };
  };
  R.objAmp = function (rcs, rng) {
    const P = 10 * Math.log10(Math.max(rcs, 0.1)) - 40 * Math.log10(Math.max(rng, 0.08)) + 10;
    // weak echoes follow a soft threshold; strong echoes keep growing so they survive SEA (STC) and saturate the display
    return (1 / (1 + Math.exp(-P / 3))) * (1 + Math.max(0, P) / 6);
  };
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
  R.detect = function (w, st, rp, obj) {
    if (!st.tx || st.warm > 0 || w.faults.radarFail) return { ok: false, amp: 0 };
    const o = w.own;
    const dx = obj.x - o.x, dy = obj.y - o.y, rng = Math.hypot(dx, dy);
    if (rng > R.horizon(o.antennaH, obj.h || 5)) return { ok: false, amp: 0 };
    if (rng < 0.02) return { ok: false, amp: 0 };
    const brg = R.brg(dx, dy);
    const rpth = R.rainPath(w, o.x, o.y, brg, rng);
    let amp = R.objAmp(obj.rcs || 10, rng) * Math.exp(-rp.rainAtt * rpth.path);
    const stc = 1 / (1 + rp.stcK * Math.exp(-rng / rp.Rc));
    const dirF = 1 + 0.6 * Math.cos((brg - w.env.windDir) * R.D2R);
    const clutter = rp.seaA * Math.exp(-rng / rp.Rc) * dirF * 1.4 + rpth.level * rp.rainMul * (1 - rp.ftcK * 0.8);
    const sig = amp * stc * rp.G;
    const ok = sig > rp.thr * 1.05 && amp > clutter * 1.3 + 0.02;
    return { ok, amp: sig };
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
    acquireAt(x, y, auto) {
      if (this.tts.length >= 100) { this.al.set('ttfull', true, 'TT CAPACITY FULL (100)', 'caution'); return null; }
      const rp = R.radarParams(this.st, this.w);
      let best = null, bd = Infinity;
      for (const ob of this.objects()) {
        if (!R.detect(this.w, this.st, rp, ob).ok) continue;
        const p = this.shown(ob), d = Math.hypot(p.x - x, p.y - y);
        if (d < bd) { bd = d; best = { ob, p }; }
      }
      const tol = Math.max(0.06, R.RANGES[this.st.rangeIdx] * 0.04);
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
      for (const ob of objs) if (R.detect(w, st, rp, ob).ok) vis.push({ ob, p: this.shown(ob) });
      const used = new Set();
      for (const tt of this.tts) {
        if (tt.lost) { tt.x += (tt.vx / 3600) * 2.5; tt.y += (tt.vy / 3600) * 2.5; continue; }
        const px = tt.x + (tt.vx / 3600) * 2.5, py = tt.y + (tt.vy / 3600) * 2.5;
        const s = w.sensors();
        const rng = Math.hypot(px - s.x, py - s.y);
        const gate = (tt.meas.length < 6 ? 0.25 : 0.1) + 0.01 * rng;
        let best = null, bd = Infinity;
        for (const v of vis) {
          if (used.has(v.ob.id)) continue;
          const d = Math.hypot(v.p.x - px, v.p.y - py);
          if (d < gate && d < bd) { bd = d; best = v; }
        }
        if (best) {
          used.add(best.ob.id); tt.oid = best.ob.id; tt.miss = 0;
          if (this.al.m.has('lost:' + tt.num)) this.al.set('lost:' + tt.num, false);
          // measurement noise: bearing 0.25°, range 10 m + 0.3 %
          const nb = (Math.random() + Math.random() + Math.random() - 1.5) * 0.35;
          const nr = (Math.random() + Math.random() + Math.random() - 1.5) * (0.008 + 0.003 * best.p.rng);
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
          tt.miss++; tt.x = px; tt.y = py;
          if (tt.miss >= 5) { tt.lost = true; tt.lostT = w.t; this.al.set('lost:' + tt.num, true, 'LOST TT ' + tt.num, 'warning'); w.log('alarm', 'Lost target TT ' + tt.num); }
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
            Object.assign(r, { x: sh.x, y: sh.y, cog: R.brg(sh.gx || 0, sh.gy || 0), sog, hdg: Math.round(sh.hdg), rot: sh.rot || 0,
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
      const trial = st.trial.on ? R.vel(st.trial.c, st.trial.s) : null;
      for (const tt of this.tts) {
        tt.rng = Math.hypot(tt.x - s.x, tt.y - s.y); tt.brg = R.brg(tt.x - s.x, tt.y - s.y);
        const c = R.cpa(tt.x - s.x, tt.y - s.y, tt.vx - ovx, tt.vy - ovy);
        tt.cpa = c.cpa; tt.tcpa = c.tcpa;
        const b = R.bcr(tt.x - s.x, tt.y - s.y, tt.vx - ovx, tt.vy - ovy, s.hdg);
        tt.bcr = b ? b.bcr : null; tt.bct = b ? b.bct : null;
        tt.ready = this.ttAge(tt) >= 60 && tt.meas.length >= 10;
        tt.stable = this.ttAge(tt) >= 180;
        tt.danger = st.ttOn && tt.ready && !tt.lost && c.cpa < st.cpaLim && c.tcpa >= 0 && c.tcpa < st.tcpaLim;
        if (trial) { const ct = R.cpa(tt.x - s.x, tt.y - s.y, tt.vx - trial[0], tt.vy - trial[1]); tt.tcpaT = ct.tcpa; tt.cpaT = ct.cpa; }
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
        if (trial) { const ct = R.cpa(p.x - s.x, p.y - s.y, p.vx - trial[0], p.vy - trial[1]); r.tcpaT = ct.tcpa; r.cpaT = ct.cpa; }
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
