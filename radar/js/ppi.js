/* XSDAR — plan position indicator.
   Video: a polar scan converter. Every spoke is computed from terrain, ships, sea, rain and noise, smeared by the
   antenna beam, then written to the pixels it covers. Echo trails are left by the video itself, held in a
   ground-fixed store (true) and an own-ship-fixed store (relative). Graphics are drawn on a second canvas. */
(function () {
  'use strict';
  const R = window.R, D2R = R.D2R;
  const NR = 512, NMAX = 912, G2 = 2048, NEVER = -1e9;

  const ECHO = { // [weak, strong]
    yellow: ['#8d7c14', '#ecd420'], green: ['#0f6a2c', '#35e06a'], amber: ['#7a3d06', '#ff9a1f'], multi: null,
  };
  const MULTI = [[0, '#1d3fbf'], [0.3, '#19b0c8'], [0.5, '#2fd05a'], [0.75, '#f2dc1e'], [1, '#ff4a22']];
  const TRAIL = '#2fb9c6';
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const pack = (c, k) => (255 << 24 | Math.round(c[2] * k) << 16 | Math.round(c[1] * k) << 8 | Math.round(c[0] * k)) >>> 0;
  function buildPalette(name, pal) {
    const dim = pal === 'night' ? 0.42 : pal === 'dusk' ? 0.72 : 1;
    const out = new Uint32Array(256);
    for (let v = 0; v < 256; v++) {
      if (v < 6) { out[v] = 0xff000000; continue; }
      const e = ECHO[name];
      if (e || !MULTI) out[v] = pack(hex((e || ECHO.yellow)[v > 46 ? 1 : 0]), dim);
      else {
        const f = v / 255; let i = 0; while (i < MULTI.length - 2 && f > MULTI[i + 1][0]) i++;
        const a = MULTI[i], b = MULTI[i + 1], u = (f - a[0]) / (b[0] - a[0]), ca = hex(a[1]), cb = hex(b[1]);
        out[v] = pack(ca.map((q, k) => q + (cb[k] - q) * u), dim);
      }
    }
    const tr = [1, 0.86, 0.72, 0.58].map((k) => pack(hex(TRAIL), k * dim));
    return { out, tr };
  }
  const MORSE = { K: '-.-', O: '---', D: '-..', T: '-', M: '--', B: '-...', C: '-.-.', G: '--.', N: '-.', X: '-..-' };

  class PPI {
    constructor(host, w, st, trk, opt) {
      opt = opt || {};
      this.host = host; this.w = w; this.st = st; this.trk = trk; this.small = !!opt.small;
      this.NA = this.small ? 1024 : 2048;
      this.vc = R.el('canvas', { class: 'ppi-video' }); this.oc = R.el('canvas', { class: 'ppi-over' });
      host.append(this.vc, this.oc);
      this.vctx = this.vc.getContext('2d'); this.octx = this.oc.getContext('2d');
      this.raw = new Float32Array(this.NA * NMAX);
      this.acc2 = new Float32Array(NMAX); this.out = new Uint8Array(NMAX); this.tr = new Uint8Array(NMAX); this.calm = new Uint8Array(NMAX);
      this.tT = new Float32Array(G2 * G2).fill(NEVER); this.tR = new Float32Array(G2 * G2).fill(NEVER);
      this.spoke = 0; this.frac = 0; this.trails = new Map(); this.trailT = -1e9; this.tm = null; this.palKey = '';
      this.resize();
    }
    resize() {
      const r = this.host.getBoundingClientRect();
      const size = Math.max(120, Math.floor(Math.min(r.width, r.height)));
      if (r.width < 10 && this.size) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (this.size === size && this.dpr === dpr && this._w === r.width) return;
      this.size = size; this.dpr = dpr; this._w = r.width; this.u = size / 1000;
      this.vs = Math.min(dpr, 1400 / size, 1.5); this.V = Math.round(size * this.vs); this.vs = this.V / size;
      for (const c of [this.vc, this.oc]) Object.assign(c.style, { width: size + 'px', height: size + 'px', left: (r.width - size) / 2 + 'px', top: (r.height - size) / 2 + 'px' });
      this.vc.width = this.vc.height = this.V;
      this.oc.width = this.oc.height = Math.round(size * dpr);
      this.img = this.vctx.createImageData(this.V, this.V); this.d32 = new Uint32Array(this.img.data.buffer);
      this.cx = this.cy = size / 2; this.Rp = size / 2 - Math.max(16, size * (this.small ? 0.05 : 0.036));
      this.lutKey = ''; this.gk = ''; this.clear();
    }
    clear() { this.ensurePalette(); this.d32.fill(0xff000000); this.fresh = true; }
    ensurePalette() {
      const k = this.st.echo + '/' + this.st.palette;
      if (k === this.palKey) return false;
      this.palKey = k; const p = buildPalette(this.st.echo, this.st.palette); this.pal = p.out; this.trPal = p.tr; return true;
    }

    /* ---------- geometry ---------- */
    geom() {
      const st = this.st, s = this.w.sensors();
      this.range = R.RANGES[st.rangeIdx]; this.scale = this.Rp / this.range;
      this.rot = st.orient === 'NUP' ? 0 : st.orient === 'HUP' ? s.hdg : st.cupRef;
      if (st.motion === 'TM') {
        if (!this.tm || this.tm.key !== st.rangeIdx + st.orient) this.tmReset(s);
        let p = this._w2s(s.x, s.y, this.tm.wx, this.tm.wy, this.tm.sx, this.tm.sy);
        if (Math.hypot(p[0] - this.cx, p[1] - this.cy) > this.Rp * 0.62) { this.tmReset(s); p = [this.tm.sx, this.tm.sy]; this.clear(); }
        this.osx = p[0]; this.osy = p[1];
      } else { this.tm = null; this.osx = this.cx + st.offX * this.Rp; this.osy = this.cy + st.offY * this.Rp; }
      this.sens = s;
    }
    tmReset(s) {
      const a = ((s.sog > 0.5 ? s.cog : s.hdg) - this.rot) * D2R;
      this.tm = { key: this.st.rangeIdx + this.st.orient, wx: s.x, wy: s.y, sx: this.cx - Math.sin(a) * this.Rp * 0.5, sy: this.cy + Math.cos(a) * this.Rp * 0.5 };
    }
    _w2s(x, y, ox, oy, sx, sy) {
      const dx = x - ox, dy = y - oy, c = Math.cos(this.rot * D2R), sn = Math.sin(this.rot * D2R), k = this.scale;
      return [sx + k * (dx * c - dy * sn), sy - k * (dx * sn + dy * c)];
    }
    w2s(x, y) { return this._w2s(x, y, this.sens.x, this.sens.y, this.osx, this.osy); }
    s2w(px, py) {
      const u = (px - this.osx) / this.scale, v = (this.osy - py) / this.scale, c = Math.cos(this.rot * D2R), sn = Math.sin(this.rot * D2R);
      return [this.sens.x + u * c + v * sn, this.sens.y - u * sn + v * c];
    }
    vec(vx, vy, min) { const k = (min / 60) * this.scale, c = Math.cos(this.rot * D2R), sn = Math.sin(this.rot * D2R); return [k * (vx * c - vy * sn), -k * (vx * sn + vy * c)]; }
    inCircle(px, py, pad) { return Math.hypot(px - this.cx, py - this.cy) <= this.Rp - (pad || 0); }

    /* pixels sorted by spoke, with the range bin of each: rebuilt only when own ship moves on the screen */
    buildLUT() {
      const V = this.V, NA = this.NA, ox = this.osx * this.vs, oy = this.osy * this.vs, C = V / 2, R2 = (this.Rp * this.vs) ** 2;
      const kb = NR / (this.Rp * this.vs), n = V * V;
      if (!this._sp || this._sp.length !== n) { this._sp = new Int16Array(n); this.lp = new Uint32Array(n); this.lr = new Uint16Array(n); }
      const sp = this._sp, cnt = new Uint32Array(NA + 1), fa = NA / (2 * Math.PI);
      let i = 0;
      for (let y = 0; y < V; y++) for (let x = 0; x < V; x++, i++) {
        const cx = x + 0.5 - C, cy = y + 0.5 - C;
        if (cx * cx + cy * cy > R2) { sp[i] = -1; continue; }
        let a = Math.floor(Math.atan2(x + 0.5 - ox, oy - y - 0.5) * fa); if (a < 0) a += NA; if (a >= NA) a = NA - 1;
        sp[i] = a; cnt[a + 1]++;
      }
      for (let a = 0; a < NA; a++) cnt[a + 1] += cnt[a];
      const pos = cnt.slice(); i = 0;
      for (let y = 0; y < V; y++) for (let x = 0; x < V; x++, i++) {
        if (sp[i] < 0) continue;
        const q = pos[sp[i]]++; this.lp[q] = i;
        this.lr[q] = Math.min(NMAX - 1, Math.hypot(x + 0.5 - ox, y + 0.5 - oy) * kb);
      }
      this.ls = cnt;
      this.nb = Math.min(NMAX, Math.ceil((Math.hypot(this.osx - this.cx, this.osy - this.cy) / this.Rp + 1) * NR) + 2);
      this.lx = this.osx; this.ly = this.osy;
    }

    frame(dtReal) {
      const st = this.st, w = this.w;
      if (this.host.offsetParent === null) return;
      if (this.ensurePalette()) this.clear();
      const old = this.gk; this.geom();
      this.gk = [st.rangeIdx, st.orient, st.motion, st.offX.toFixed(3), st.offY.toFixed(3), this.size].join('|');
      if (old !== this.gk) { this.clear(); const zk = st.rangeIdx + '|' + this.size; if (this.zk !== zk) { this.zk = zk; this.seedTrails(); } this.lutKey = ''; }
      const now = performance.now();
      const moved = Math.hypot(this.osx - this.lx, this.osy - this.ly);
      if (!this.lutKey || moved > 60 || (moved * this.vs >= 1 && now - (this._lt || 0) > 900)) { this.lutKey = 'ok'; this._lt = now; this.buildLUT(); }
      this.flash = Math.floor(now / 500) % 2 === 0;
      const live = st.tx && st.warm <= 0 && !w.faults.radarFail;
      if (live) { this.paint(Math.min(dtReal, 0.25)); this.recordTrails(); }
      else if (!this.wasDark) this.clear();
      this.wasDark = !live;
      this.vctx.putImageData(this.img, 0, 0);
      this.drawOverlay(live);
    }

    /* ---------- video ---------- */
    prepare() {
      const w = this.w, st = this.st, o = w.own, rp = (this.rp = R.radarParams(st, w)), objs = (this.objs = []);
      const pr = R.prop(w), G = (n) => { const a = Math.sin(n * 12.9898) * 43758.5453, b = Math.sin(n * 78.233) * 12543.123; return Math.sqrt(-2 * Math.log(1 - (a - Math.floor(a)) + 1e-9)) * Math.cos(6.2832 * (b - Math.floor(b))); };
      let no = 0; const scan = this.scan || 0;
      const add = (x, y, rcs, h, len, beam, hdg, racon, rcsS) => {
        const dx = x - o.x, dy = y - o.y, rng = Math.hypot(dx, dy);
        no++; if (rng < 0.0216 || rng > 1.15 * pr * R.horizon(o.antennaH, h)) return;
        const brg = R.brg(dx, dy), a = (hdg - brg) * D2R, L = len / 1852, B = beam / 1852, s = Math.abs(Math.sin(a)), c = Math.abs(Math.cos(a));
        // echo strength varies from scan to scan (slow fluctuation) and falls in rain and behind the funnel
        const q = R.r80({ rcs, h, rcsS }, rp.sband, o.antennaH, pr) / rng, half = Math.atan2((L * s + B * c) / 2, rng) / D2R, depth = (L * c + B * s) / 2, k = Math.exp(-rp.rainAtt * R.rainPath(w, o.x, o.y, brg, rng).path) * R.blind(o, brg) * Math.max(0.05, 1 + 0.3 * G(no * 17.3 + scan * 3.71));
        objs.push({ rng, brg, racon, half, depth, amp: 0.417 * Math.pow(q, 1.2) * k });
        // false echoes of strong, close targets: side lobes, repeats between two ships beam-on, reflection off the funnel
        const p = 0.417 * q * q * k; if (p < 12) return;
        for (const [d, g] of [[3.6, 0.006], [7, 0.0035], [10.4, 0.002]]) for (const z of [-1, 1]) objs.push({ rng, brg: brg + z * (half + d), half: 0.5, depth: 0, amp: p * g });
        if (rng < 1.6 && s > 0.94 && len > 90) { objs.push({ rng: rng * 2, brg, half: half * 0.3, depth: depth * 0.5, amp: p * 0.004 }); objs.push({ rng: rng * 3, brg, half: half * 0.15, depth: depth * 0.5, amp: p * 0.0016 }); }
        const bl = (o.blind || [])[0]; if (bl && rng < 2 && Math.abs(R.w180(brg - o.hdg - bl[0])) > 25) objs.push({ rng: rng + 0.02, brg: o.hdg + bl[0], half: Math.min(half * 0.5, bl[1] / 4), depth: depth * 0.5, amp: p * 0.002 });
      };
      for (const s of w.ships) add(s.x, s.y, s.rcs, s.h, s.len, s.beam, s.hdg, 0, s.rcsS);
      const on = Math.floor(w.t / 15) % 3 !== 2;
      for (const b of w.buoys) add(b.x, b.y, b.rcs || 12, b.h || 4, 3, 3, 0, on && b.racon);
      this.sarts = st.band === 'X' ? w.sart.filter((s) => s.on).map((s) => ({ rng: Math.hypot(s.x - o.x, s.y - o.y), brg: R.brg(s.x - o.x, s.y - o.y) })).filter((s) => s.rng < 9) : [];
      this.half = Math.max(1, Math.round((rp.bw * 0.8) / (360 / this.NA)));
      if (!this.wts || this.wh !== this.half + st.band) { this.wh = this.half + st.band; this.wts = []; for (let m = -this.half; m <= this.half; m++) this.wts.push(Math.exp(-2.77 * ((m * 360) / this.NA / rp.bw) ** 2)); }
      // sea clutter does not leave trails: note the range bins where it can break through
      for (let i = 0, k = this.range / NR; i < NMAX; i++) { const q = Math.exp((-(i + 0.5) * k) / rp.Rc); this.calm[i] = (rp.seaA * q * rp.G * 1.6) / (1 + rp.stcK * q) < 0.16 ? 1 : 0; }
      this.off = this.rot - (this.sens.hdg - o.hdg); // screen angle -> actual true bearing
    }
    paint(dt) {
      this.prepare();
      const NA = this.NA;
      if (this.fresh) { this.fresh = false; for (let j = 0; j < NA; j++) this.rawSpoke(j); for (let j = 0; j < NA; j++) this.paintSpoke(j); return; }
      const f = (NA * dt) / 2.5 + this.frac; let n = Math.floor(f); this.frac = f - n; n = Math.min(n, NA >> 1);
      for (; n > 0; n--) { this.spoke = (this.spoke + 1) % NA; if (!this.spoke) this.scan = (this.scan || 0) + 1; this.rawSpoke((this.spoke + this.half) % NA); this.paintSpoke(this.spoke); }
    }
    /* extended returns — terrain, sea, rain — before the beam smears them */
    rawSpoke(j) {
      const w = this.w, rp = this.rp, o = w.own, nb = this.nb, raw = this.raw, base = j * NMAX, k = this.range / NR;
      raw.fill(0, base, base + nb);
      const th = ((j + 0.5) * 360) / this.NA + this.off, sT = Math.sin(th * D2R), cT = Math.cos(th * D2R);
      const rain = [];
      for (const c of w.rain) {
        const fx = o.x - c.x, fy = o.y - c.y, b = fx * sT + fy * cT, f2 = fx * fx + fy * fy, disc = b * b - f2 + c.r * c.r;
        if (disc > 0) { const s = Math.sqrt(disc); if (-b + s > 0) rain.push({ t0: Math.max(0, -b - s), t1: -b + s, i: c.i, r2: c.r * c.r, b, f2 }); }
      }
      // terrain: line of sight over a height field, so ridges throw real shadows
      const segs = [], tb = this._tb || (this._tb = []);
      for (const p of w.land) {
        if (!R.rayBox(o.x, o.y, sT, cT, p.box)) continue;
        const ts = R.rayPoly(o.x, o.y, sT, cT, p.pts, tb); if (!ts.length) continue;
        let start = R.pointInPoly(o.x, o.y, p.pts) ? 0 : null;
        for (const t of ts) { if (start == null) start = t; else { segs.push([start, t, p.h]); start = null; } }
        if (start != null) segs.push([start, 200, p.h]);
      }
      segs.sort((a, b) => a[0] - b[0]);
      let maxA = -1e9; const prp = R.prop(w), refr = 4.88 * prp * prp;
      for (const [a0, b0, h] of segs) {
        const i1 = Math.min(nb, Math.ceil(b0 / k));
        for (let i = Math.max(0, Math.floor(a0 / k)); i < i1; i++) {
          const r = i * k + 1e-3, x = o.x + r * sT, y = o.y + r * cT, inl = Math.min(r - a0, b0 - r);
          const up = Math.min(1, Math.max(0.05, inl / 1.1));
          const tex = R.noise2(x * 13, y * 13), e = h * (0.1 + 0.9 * up) * (0.2 + 1.5 * R.fbm(x * 1.15 + 40, y * 1.15 + 9)) + 14 * tex;
          const ang = (e - o.antennaH - (r * r) / refr) / r;
          if (ang >= maxA) { maxA = ang; const lh = Math.max(1, e), rs = R.horizon(o.antennaH, lh) * (0.52 + 0.28 * R.clamp(Math.log(lh / 3) / 3, 0, 1)) * prp; raw[base + i] = (0.72 + 0.6 * tex) * Math.min(1 + Math.min(3, 1 / r), Math.pow(rs / r, 2) * 0.55); }
          else if (ang > maxA - 0.7 / (0.4 + r) && tex > 0.62) raw[base + i] = 0.5;
        }
      }
      const sea = rp.seaA * (1 + 0.6 * Math.cos((th - w.env.windDir) * D2R)) * 0.5, lim = Math.min(nb, Math.ceil((rp.Rc * 6) / k));
      if (sea > 0) for (let i = 0; i < lim; i++) raw[base + i] += sea * Math.exp((-(i + 0.5) * k) / rp.Rc) * Math.sqrt(-2 * Math.log(Math.random() + 1e-9));
      for (const q of rain) for (let i = Math.floor(q.t0 / k), e = Math.min(nb, Math.ceil(q.t1 / k)); i < e; i++) {
        const r = (i + 0.5) * k, f = 1 - (q.f2 + 2 * r * q.b + r * r) / q.r2;
        if (f > 0) raw[base + i] += q.i * Math.min(1, f * 1.7) * rp.rainMul * 0.78 * Math.random() * (0.5 + R.noise2((o.x + r * sT) * 5, (o.y + r * cT) * 5));
      }
      if (rain.length) { let p = 0; for (let i = 0; i < nb; i++) { const r = i * k; for (const q of rain) if (r > q.t0 && r < q.t1) p += k * q.i; if (p > 0) raw[base + i] *= Math.exp(-rp.rainAtt * p * 0.6); } }
      const bl = R.blind(o, th); for (let i = 0; i < nb; i++) if (raw[base + i] > 0) raw[base + i] *= bl * (0.6 + 0.8 * Math.random());
    }
    paintSpoke(j) {
      const { NA, nb, half, wts, raw, rp, st, w } = this, a = this.acc2, out = this.out, k = this.range / NR;
      a.fill(0, 0, nb); const tr = this.tr; tr.set(this.calm);
      for (let m = -half; m <= half; m++) {
        const b = ((j + m + NA) % NA) * NMAX, g = wts[m + half];
        for (let i = 0; i < nb; i++) { const v = raw[b + i] * g; if (v > a[i]) a[i] = v; }
      }
      const th = ((j + 0.5) * 360) / NA + this.off, put = (r0, r1, v) => { let i = Math.max(0, Math.floor(r0 / k)); const e = Math.min(nb, Math.max(i + (this.small ? 3 : 4), Math.ceil(r1 / k))); for (; i < e; i++) if (a[i] < v) { a[i] = v; if (v > 0.3) tr[i] = 1; } };
      for (const ob of this.objs) {
        const d = Math.abs(R.w180(th - ob.brg)); if (d > ob.half + 2.2 * rp.bw) continue;
        const e = Math.max(0, d - ob.half) / rp.bw, g = Math.exp(-2.77 * e * e), v = Math.min(ob.amp, 7) * g;
        if (v > 0.02) put(ob.rng - ob.depth, ob.rng + ob.depth + rp.pulseNM, v * (0.92 + 0.16 * Math.random()));
        if (ob.racon && ob.rng < 12 && g > 0.3) { let r = ob.rng + 0.12; for (const ch of MORSE[ob.racon] || '-.-') { const L = ch === '-' ? 0.45 : 0.15; put(r, r + L, 0.95 * g); r += L + 0.15; } }
      }
      for (const s of this.sarts) {
        const d = Math.abs(R.w180(th - s.brg)); if (d > (s.rng < 0.25 ? 180 : s.rng < 1 ? 25 : rp.bw * 1.5)) continue;
        const g = s.rng < 1 ? 0.95 : Math.exp(-2.77 * (d / rp.bw / 1.6) ** 2);
        for (let q = 0; q < 12; q++) put(s.rng + q * 0.64, s.rng + q * 0.64 + 0.1, g * 1.3);
      }
      let ema = 0; const { G, thr, Rc, stcK, ftcK } = rp, fk = 1 - Math.pow(0.82, 1);
      for (let i = 0; i < nb; i++) {
        let v = a[i]; const n = Math.random(), n2 = n * n; v += 0.26 * n2 * n2 * n2 * n2;
        v /= 1 + stcK * Math.exp((-(i + 0.5) * k) / Rc);
        if (ftcK > 0) { const e = ema; ema = e * (1 - fk) + v * fk; v = Math.max(0, v - ftcK * e * 1.1); }
        const g = v * G; out[i] = g <= thr ? 0 : g >= 1 ? 255 : 6 + ((g - thr) / (1 - thr)) * 249;
      }
      if (st.avg) { // scan correlation: an echo must also have been there on the last scan
        const P = this.prev || (this.prev = new Uint8Array(NA * NMAX)), b = j * NMAX, l = ((j + NA - 1) % NA) * NMAX, r = ((j + 1) % NA) * NMAX;
        for (let i = 0; i < nb; i++) { const was = P[b + i] | P[l + i] | P[r + i] | (i ? P[b + i - 1] : 0) | P[b + i + 1]; P[b + i] = out[i] > 5 ? 1 : 0; if (!was) out[i] = 0; }
      }
      if (st.enh) for (let i = nb - 1; i >= 3; i--) out[i] = Math.max(out[i], out[i - 1], out[i - 2], out[i - 3]);
      if ((!st.ir || w.faults.interference) && Math.random() < (w.faults.interference ? 0.1 : 0.05)) for (let i = Math.floor(Math.random() * 14), s = 12 + Math.floor(Math.random() * 8); i < nb; i += s) out[i] = 200;
      this.writeSpoke(j);
    }
    writeSpoke(j) {
      const { lp, lr, ls, V, d32, pal, trPal, out, tr, st, tT, tR } = this, o = this.w.own, t = this.w.t, M = G2 - 1;
      const ps = this.scale * this.vs, c = Math.cos(this.off * D2R), s = Math.sin(this.off * D2R), ox = this.osx * this.vs, oy = this.osy * this.vs, ex = o.x * ps, ny = o.y * ps;
      const mode = st.trails, lim = st.trailMin * 60, bg = pal[0];
      for (let q = ls[j], e = ls[j + 1]; q < e; q++) {
        const id = lp[q], bin = lr[q], v = out[bin], y = (id / V) | 0, u = id - y * V + 0.5 - ox, z = oy - y - 0.5;
        const E = u * c + z * s, N = z * c - u * s;
        const cR = ((Math.floor(N) & M) << 11) | (Math.floor(E) & M), cT = ((Math.floor(N + ny) & M) << 11) | (Math.floor(E + ex) & M);
        if (v > 5) { d32[id] = pal[v]; if (v > 46 && tr[bin]) { tT[cT] = t; tR[cR] = t; } }
        else if (mode === 'OFF') d32[id] = bg;
        else { const age = t - (mode === 'T' ? tT[cT] : tR[cR]); d32[id] = age < lim ? trPal[Math.min(3, (age / lim * 4) | 0)] : bg; }
      }
    }

    /* past tracks of ships, kept so the trail stores can be refilled after a change of range */
    recordTrails() {
      const w = this.w, o = w.own; if (w.t - this.trailT < 5) return; this.trailT = w.t;
      const ids = new Set();
      for (const s of w.ships) { ids.add(s.id); let a = this.trails.get(s.id); if (!a) this.trails.set(s.id, (a = [])); a.push([w.t, s.x, s.y, o.x, o.y]); if (a.length > 400) a.shift(); }
      for (const id of this.trails.keys()) if (!ids.has(id)) this.trails.delete(id);
    }
    /* an exercise begins with ships already under way: give each the wake it would have */
    backfill(min) {
      const w = this.w, o = w.own; this.trails.clear();
      for (const s of w.ships) { const a = []; const [vx, vy] = R.vel(s.hdg, s.spd), [cx, cy] = R.vel(w.env.curDir, w.env.curSpd), [ux, uy] = R.vel(o.hdg, o.stw);
        for (let q = -min * 60; q < 0; q += 5) { const h = q / 3600; a.push([w.t + q, s.x + (vx + cx) * h, s.y + (vy + cy) * h, o.x + (ux + cx) * h, o.y + (uy + cy) * h]); } this.trails.set(s.id, a); }
      this.zk = '';
      this.gk = '';
    }
    seedTrails() {
      const w = this.w, st = this.st; this.tT.fill(NEVER); this.tR.fill(NEVER);
      const ps = this.scale * this.vs, M = G2 - 1, bw = st.band === 'S' ? 1.9 : 0.95, rp = R.radarParams(st, w);
      const dot = (g, x, y, t) => { const c = ((Math.floor(y) & M) << 11) | (Math.floor(x) & M); if (g[c] < t) g[c] = t; };
      for (const s of w.ships) {
        const a = this.trails.get(s.id); if (!a || !R.detect(w, Object.assign(Object.create(st), { tx: true, warm: 0 }), rp, s).ok) continue;
        for (let i = 1; i < a.length; i++) {
          const p = a[i - 1], q = a[i], n = Math.max(1, Math.ceil(Math.hypot(q[1] - p[1], q[2] - p[2]) * ps * 1.5));
          for (let f = 0; f < n; f++) {
            const u = f / n, x = p[1] + (q[1] - p[1]) * u, y = p[2] + (q[2] - p[2]) * u, ox = p[3] + (q[3] - p[3]) * u, oy = p[4] + (q[4] - p[4]) * u, rx = x - ox, ry = y - oy, r = Math.hypot(rx, ry) || 1;
            if (r > this.range * 2) continue;
            const hw = Math.min(14, Math.max(1.5, r * bw * D2R * ps * 0.5));
            for (let m = -hw; m <= hw; m += 0.7) { const ax = (-ry / r) * m, ay = (rx / r) * m; dot(this.tT, x * ps + ax, y * ps + ay, p[0]); dot(this.tR, rx * ps + ax, ry * ps + ay, p[0]); }
          }
        }
      }
    }
    clearTrails() { this.trails.clear(); this.tT.fill(NEVER); this.tR.fill(NEVER); this.fresh = true; }

    /* ---------- graphics ---------- */
    drawOverlay(live) {
      const c = this.octx, st = this.st, w = this.w, s = this.sens, u = this.u, Rp = this.Rp, cx = this.cx, cy = this.cy, ox = this.osx, oy = this.osy;
      c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, this.size, this.size);
      c.globalAlpha = st.brill * (st.palette === 'night' ? 0.5 : st.palette === 'dusk' ? 0.78 : 1);
      const F = (px, b) => (b ? '700 ' : '') + Math.max(8.5, px * u * (this.small ? 1.5 : 1)).toFixed(1) + 'px Verdana, "DejaVu Sans", sans-serif';
      this.F = F; c.lineWidth = Math.max(1, u); const lw = c.lineWidth;

      // bearing scale: bearings are from own ship, so the scale closes up on one side when off-centred
      c.strokeStyle = '#5c5c5c'; c.beginPath(); c.arc(cx, cy, Rp, 0, 7); c.stroke();
      const fx = ox - cx, fy = oy - cy, cc = fx * fx + fy * fy - Rp * Rp;
      c.fillStyle = '#c9c9c9'; c.strokeStyle = '#c9c9c9'; c.font = F(11.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      let lx = -99, ly = -99;
      for (let b = 0; b < 360; b++) {
        const a = (b - this.rot) * D2R, dx = Math.sin(a), dy = -Math.cos(a), q = fx * dx + fy * dy, t = -q + Math.sqrt(Math.max(0, q * q - cc)), px = ox + dx * t, py = oy + dy * t, nx = (px - cx) / Rp, ny = (py - cy) / Rp;
        if (b % 5) { if (!this.small) c.fillRect(px + nx * 3 * u - lw / 2, py + ny * 3 * u - lw / 2, lw, lw); }
        else { const L = (b % 10 ? 5 : 8) * u; c.beginPath(); c.moveTo(px + nx * u, py + ny * u); c.lineTo(px + nx * L, py + ny * L); c.stroke(); }
        const X = px + nx * (this.small ? 24 : 21) * u, Y = py + ny * (this.small ? 19 : 17) * u;
        if (b % (this.small ? 30 : 10) === 0 && Math.hypot(X - lx, Y - ly) > 24 * u) { c.fillText(String(b).padStart(3, '0'), X, Y); lx = X; ly = Y; }
      }
      c.save(); c.beginPath(); c.arc(cx, cy, Rp, 0, 7); c.clip();

      if (st.rings) { c.strokeStyle = '#6a6a6a'; const ri = R.RINGS[st.rangeIdx] * this.scale, m = Math.hypot(fx, fy) + Rp; for (let q = ri; q < m; q += ri) { c.beginPath(); c.arc(ox, oy, q, 0, 7); c.stroke(); } }
      if (st.map) this.drawMap(c, lw);

      for (let i = 0; i < 2; i++) {
        const z = st.az[i]; if (!z.on) continue;
        c.strokeStyle = '#7fd4ff'; c.setLineDash([7 * u, 5 * u]);
        const full = z.b1 === z.b2, a1 = (s.hdg + z.b1 - this.rot - 90) * D2R, a2 = (s.hdg + (full ? z.b1 + 359.99 : z.b2) - this.rot - 90) * D2R;
        c.beginPath(); c.arc(ox, oy, z.r1 * this.scale, a1, a2); if (full) c.moveTo(ox + Math.cos(a1) * z.r2 * this.scale, oy + Math.sin(a1) * z.r2 * this.scale); c.arc(ox, oy, z.r2 * this.scale, full ? a1 : a2, full ? a2 : a1, !full); if (!full) c.closePath(); c.stroke(); c.setLineDash([]);
      }
      st.pi.forEach((p, i) => {
        if (!p.on) return; const [ax, ay] = R.pol(p.brg + 90, p.off), [bx, by] = R.pol(p.brg, 100), A = this.w2s(s.x + ax - bx, s.y + ay - by), B = this.w2s(s.x + ax + bx, s.y + ay + by);
        c.strokeStyle = '#e0913a'; c.setLineDash(i % 2 ? [10 * u, 5 * u] : []); c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.setLineDash([]);
      });

      // heading line, stern line
      const ha = (s.hdg - this.rot) * D2R, sn = Math.sin(ha), cs = -Math.cos(ha);
      if (st.hl && !st.hlOff) { c.strokeStyle = '#bdbdbd'; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + sn * 4000, oy + cs * 4000); c.stroke(); if (st.stern) { c.setLineDash([2 * u, 6 * u]); c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox - sn * 4000, oy - cs * 4000); c.stroke(); c.setLineDash([]); } }

      // EBL / VRM: number 1 orange, number 2 white
      const cols = ['#e0a040', '#d8d8d8'], dash = [[9 * u, 5 * u], [2.2 * u, 4 * u]], o2 = st.eblOffset && st.ebl2Origin ? this.w2s(...st.ebl2Origin) : [ox, oy];
      st.vrm.forEach((v, i) => { if (!v.on) return; const O = i ? o2 : [ox, oy]; c.strokeStyle = cols[i]; c.lineWidth = lw * (st.active === 'vrm' + i ? 1.9 : 1.1); c.setLineDash(dash[i]); c.beginPath(); c.arc(O[0], O[1], v.rng * this.scale, 0, 7); c.stroke(); });
      st.ebl.forEach((e, i) => { if (!e.on) return; const O = i ? o2 : [ox, oy], a = ((e.rel ? e.brg + s.hdg : e.brg) - this.rot) * D2R; c.strokeStyle = cols[i]; c.lineWidth = lw * (st.active === 'ebl' + i ? 1.9 : 1.1); c.setLineDash(dash[i]); c.beginPath(); c.moveTo(O[0], O[1]); c.lineTo(O[0] + Math.sin(a) * 4000, O[1] - Math.cos(a) * 4000); c.stroke(); });
      c.setLineDash([]); c.lineWidth = lw;

      c.strokeStyle = '#ff7ad9'; for (const m of st.marks) { const [x, y] = this.w2s(m.x, m.y), d = 6 * u; c.beginPath(); c.moveTo(x - d, y - d); c.lineTo(x + d, y + d); c.moveTo(x + d, y - d); c.lineTo(x - d, y + d); c.stroke(); }
      this.drawPast(c); this.drawOwn(c, ha, lw); this.drawTargets(c, lw);

      if (this.cur && !this.small) { const [x, y] = this.w2s(...this.cur), a = 4 * u, b = 12 * u; c.strokeStyle = '#fff'; c.lineWidth = lw * 1.4; c.beginPath(); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { c.moveTo(x + i * a, y + j * a); c.lineTo(x + i * b, y + j * b); } c.stroke(); }
      if (live && st.sweep) { const a = ((this.spoke + 0.5) * 2 * Math.PI) / this.NA; c.strokeStyle = 'rgba(190,230,190,.28)'; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + Math.sin(a) * 4000, oy - Math.cos(a) * 4000); c.stroke(); }
      c.restore(); c.globalAlpha = 1;

      const msg = (t, col, y, px) => { c.font = F(px || 24, 1); const W = c.measureText(t).width + 28 * u, H = (px || 24) * 1.7 * u; c.fillStyle = 'rgba(0,0,0,.72)'; c.fillRect(cx - W / 2, cy + y * Rp - H / 2, W, H); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, cx, cy + y * Rp); };
      if (w.faults.radarFail && st.tx) msg('NO VIDEO', '#ff5a4a', -0.35); else if (!st.tx) msg('STANDBY', '#ddd', -0.35, 34); else if (st.warm > 0) msg('PREHEAT ' + R.fmm(st.warm / 60), '#ffb347', -0.35, 34);
      if (st.trial.on) msg('T' + (st.trial.left > 0 ? '  ' + R.fmm(st.trial.left / 60) : ''), '#ffb347', 0.86, 40);
      if (this.small) return;
      if (w.own.aground) msg('OWN SHIP AGROUND', '#ff5a4a', 0.25); if (w.stats.collisions.length && this.flash) msg('COLLISION', '#ff5a4a', 0.14); if (w.paused && w.scn.id !== 'exam-picture') msg('SIMULATION PAUSED', '#cfcfcf', -0.55, 18);
    }

    drawMap(c, lw) {
      const w = this.w, u = this.u;
      const path = (pts, close) => { c.beginPath(); pts.forEach((q, i) => { const P = this.w2s(q[0], q[1]); i ? c.lineTo(...P) : c.moveTo(...P); }); if (close) c.closePath(); c.stroke(); };
      c.strokeStyle = 'rgba(150,170,140,.55)'; for (const p of w.land) path(p.pts, true);
      for (const L of w.lines) {
        c.strokeStyle = L.style === 'tssb' ? 'rgba(226,92,200,.5)' : 'rgba(226,92,200,.85)'; c.setLineDash(L.style === 'tssb' ? [8 * u, 6 * u] : []); path(L.pts); c.setLineDash([]);
        if (L.style === 'arrow') { const A = this.w2s(...L.pts[0]), B = this.w2s(...L.pts[1]), a = Math.atan2(B[1] - A[1], B[0] - A[0]); c.beginPath(); for (const q of [-0.4, 0.4]) { c.moveTo(...B); c.lineTo(B[0] - 12 * u * Math.cos(a + q), B[1] - 12 * u * Math.sin(a + q)); } c.stroke(); }
      }
      // planned route with its corridor, leg course and distance
      const rt = w.route, X = 0.15;
      for (let i = 0; i + 1 < rt.length; i++) {
        const [a, b] = [rt[i], rt[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L, A = this.w2s(...a), B = this.w2s(...b);
        c.strokeStyle = 'rgba(150,140,130,.75)'; for (const q of [X, -X]) path([[a[0] + nx * q, a[1] + ny * q], [b[0] + nx * q, b[1] + ny * q]]);
        c.strokeStyle = '#f0a468'; c.lineWidth = lw * 1.7; c.setLineDash([20 * u, 7 * u]); path([a, b]); c.setLineDash([]); c.lineWidth = lw;
        // label a point of the leg that is on the screen
        for (const f of [0.5, 0.3, 0.7, 0.15, 0.85]) {
          const px = A[0] + (B[0] - A[0]) * f, py = A[1] + (B[1] - A[1]) * f; if (!this.inCircle(px, py, 60 * u) || Math.hypot(B[0] - A[0], B[1] - A[1]) < 160 * u) continue;
          let an = Math.atan2(B[1] - A[1], B[0] - A[0]); if (Math.abs(an) > Math.PI / 2) an += Math.PI;
          c.save(); c.translate(px, py); c.rotate(an); c.fillStyle = '#d98a4c'; c.font = this.F(11.5); c.textAlign = 'center'; const off = X * this.scale + 11 * u;
          c.fillText(R.fb(R.brg(b[0] - a[0], b[1] - a[1])).slice(0, 3) + 'T', 0, -off); c.fillText(L.toFixed(1) + 'NM', 0, off); c.restore(); break;
        }
      }
      c.strokeStyle = '#f0a468'; for (const q of rt) { const [x, y] = this.w2s(...q); c.beginPath(); c.arc(x, y, 5 * u, 0, 7); c.stroke(); }
      c.font = this.F(10.5); c.textAlign = 'left'; c.textBaseline = 'middle';
      for (const b of w.buoys) {
        const [x, y] = this.w2s(b.x, b.y), d = 5 * u; c.strokeStyle = b.type === 'lat-p' ? '#ff6a5a' : b.type === 'lat-s' ? '#4fd672' : '#e6d25a';
        c.beginPath(); c.moveTo(x, y - d); c.lineTo(x + d, y); c.lineTo(x, y + d); c.lineTo(x - d, y); c.closePath(); c.stroke();
        if (b.name && !this.small) { c.fillStyle = '#9a9a8c'; c.fillText(b.name, x + 9 * u, y + 9 * u); }
      }
    }
    drawPast(c) {
      const st = this.st, s = this.sens, u = this.u; if (!st.ppInt || !st.ttOn) return; c.fillStyle = '#e6e6e6';
      for (const tt of this.trk.tts) {
        if (tt.lost) continue; let last = Infinity, n = 0;
        for (let j = tt.hist.length - 1; j >= 0 && n < 4; j--) { const h = tt.hist[j]; if (last - h.t < st.ppInt - 1) continue; last = h.t; n++; const [x, y] = st.vecMode === 'R' ? this.w2s(h.x - h.ox + s.x, h.y - h.oy + s.y) : this.w2s(h.x, h.y); c.beginPath(); c.arc(x, y, 1.9 * u, 0, 7); c.fill(); }
      }
    }
    ownVel() { const s = this.sens, r = this.st.stab === 'REF' && this.trk.ref; return this.st.stab === 'SEA' ? R.vel(s.hdg, s.stw) : r ? [s.gx - r[0], s.gy - r[1]] : [s.gx, s.gy]; }
    setDrift() { const s = this.sens, [wx, wy] = R.vel(s.hdg, s.stw); return [s.gx - wx, s.gy - wy]; }
    tgtTrueVel(vx, vy) { const r = this.st.stab === 'REF' && this.trk.ref; if (r) return [vx - r[0], vy - r[1]]; if (this.st.stab !== 'SEA') return [vx, vy]; const [a, b] = this.setDrift(); return [vx - a, vy - b]; }
    vline(c, x, y, V, dash, w) { c.setLineDash(dash); c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x + V[0], y + V[1]); c.stroke(); c.setLineDash([]); }
    drawOwn(c, ha, lw) {
      const st = this.st, u = this.u, x = this.osx, y = this.osy, o = this.w.own, L = (o.len / 1852) * this.scale, B = (o.beam / 1852) * this.scale;
      c.strokeStyle = '#fff'; c.lineWidth = lw * 1.2;
      if (st.outline && L > 14 * u) { c.save(); c.translate(x, y); c.rotate(ha); c.beginPath(); c.moveTo(0, -L * 0.75); c.quadraticCurveTo(B / 2, -L * 0.6, B / 2, -L * 0.45); c.lineTo(B / 2, L * 0.25); c.lineTo(-B / 2, L * 0.25); c.lineTo(-B / 2, -L * 0.45); c.quadraticCurveTo(-B / 2, -L * 0.6, 0, -L * 0.75); c.stroke(); c.restore(); }
      else { const a = Math.cos(ha), b = Math.sin(ha), d = 5 * u; c.beginPath(); c.moveTo(x - a * d, y - b * d); c.lineTo(x + a * d, y + b * d); c.stroke(); }
      if (st.vecMode === 'T') { const V = this.vec(...this.ownVel(), st.vecMin); this.vline(c, x, y, V, [7 * u, 4 * u], lw * 2); const L2 = Math.hypot(...V) || 1, ax = V[0] / L2, ay = V[1] / L2, d = 5 * u; c.beginPath(); for (const q of st.stab !== 'SEA' ? [0, 5 * u] : [0]) { const X = x + V[0] - ax * q, Y = y + V[1] - ay * q; c.moveTo(X - (ax - ay) * d, Y - (ay + ax) * d); c.lineTo(X, Y); c.lineTo(X - (ax + ay) * d, Y - (ay - ax) * d); } c.lineWidth = lw * 1.2; c.stroke(); }
      const Q = st.trial.on && this.trk.tp; if (Q) { c.strokeStyle = '#ffb347'; c.lineWidth = lw * 2; c.beginPath(); for (const [, a, b] of Q.P) c.lineTo(...this.w2s(a, b)); const e = this.w2s(Q.x, Q.y); c.stroke(); this.vline(c, ...e, this.vec(Q.vx, Q.vy, Math.max(0, st.vecMin - Q.t / 60)), [4 * u, 3 * u], lw * 2); }
    }
    drawTargets(c, lw) {
      const st = this.st, trk = this.trk, u = this.u, W = '#ececec', RED = '#ff4636', un = (k) => { const a = trk.al.m.get(k); return a && !a.ack; };
      const base = st.vecMode === 'R' ? (st.trial.on ? R.vel(st.trial.c, st.trial.s) : [this.sens.gx, this.sens.gy]) : null;
      const vecOf = (x, y) => (base ? this.vec(x - base[0], y - base[1], st.vecMin) : this.vec(...this.tgtTrueVel(x, y), st.vecMin));
      const cross = (x, y, d) => { c.beginPath(); c.moveTo(x - d, y - d); c.lineTo(x + d, y + d); c.moveTo(x + d, y - d); c.lineTo(x - d, y + d); c.stroke(); };
      const label = (t, x, y) => { c.font = this.F(11); c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(t, x, y); };
      const sel = (x, y) => { const d = 13 * u, l = 5 * u; c.strokeStyle = '#fff'; c.lineWidth = lw * 1.4; c.beginPath(); for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.moveTo(x + i * d, y + j * (d - l)); c.lineTo(x + i * d, y + j * d); c.lineTo(x + i * (d - l), y + j * d); } c.stroke(); };
      const done = new Set();
      if (st.aisOn) for (const [id, r] of trk.ais) {
        if (r.t < -1e8 || r.hidden) continue; if (r.tt) done.add(r.tt); const act = r.act || r.tt;
        const [x, y] = this.w2s(r.px, r.py); if (!this.inCircle(x, y, -8)) continue;
        if (trk.sel.includes('ais:' + id) || (r.tt && trk.sel.includes('tt:' + r.tt))) sel(x, y);
        if (r.danger && un('cpa:ais:' + id) && !this.flash) continue;
        c.strokeStyle = c.fillStyle = r.danger ? RED : W; c.lineWidth = lw * (r.danger ? 2 : 1.3);
        const z = (act ? 10 : 6) * u; c.save(); c.translate(x, y); c.rotate(((r.hdg != null ? r.hdg : r.cog) - this.rot) * D2R);
        c.beginPath(); c.moveTo(0, -z * 1.1); c.lineTo(z * 0.55, z * 0.75); c.lineTo(-z * 0.55, z * 0.75); c.closePath(); c.stroke();
        if (act && !r.lost) { c.lineWidth = lw; c.beginPath(); c.moveTo(0, -z * 1.1); c.lineTo(0, -z * 2.5); if (Math.abs(r.rot) > 5) c.lineTo(Math.sign(r.rot) * 5 * u, -z * 2.5); c.stroke(); }
        c.restore(); if (r.lost) { cross(x, y, z * 1.1); continue; }
        if (act) { this.vline(c, x, y, vecOf(...R.vel(r.cog, r.sog)), [5 * u, 3.5 * u], lw * (r.danger ? 2 : 1.2)); if (st.showLabels && !this.small) label((r.tt ? r.tt + ' ' : '') + (r.name || r.mmsi), x + 13 * u, y + 13 * u); }
      }
      if (st.ttOn) for (const tt of trk.tts) {
        if (done.has(tt.num) && !tt.lost) continue;
        const [x, y] = this.w2s(tt.x, tt.y); if (!this.inCircle(x, y, -8)) continue;
        if (trk.sel.includes('tt:' + tt.num)) sel(x, y);
        if (((tt.danger && un('cpa:tt:' + tt.num)) || (tt.lost && un('lost:' + tt.num))) && !this.flash) continue;
        c.strokeStyle = c.fillStyle = tt.danger || tt.lost ? RED : W; c.lineWidth = lw * (tt.danger ? 2 : 1.3);
        c.setLineDash(tt.ready || tt.lost ? [] : [3 * u, 3 * u]); c.beginPath(); c.arc(x, y, 7 * u, 0, 7); c.stroke(); c.setLineDash([]);
        if (tt.lost) cross(x, y, 8 * u); else if (tt.ready) this.vline(c, x, y, vecOf(tt.vx, tt.vy), [5 * u, 3.5 * u], lw * (tt.danger ? 2 : 1.2));
        if (st.showLabels) label(String(tt.num) + (st.refTT === tt.num ? ' R' : ''), x + 11 * u, y - 9 * u);
      }
    }
  }
  R.PPI = PPI;
})();
