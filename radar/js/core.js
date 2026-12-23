/* XSDAR — core maths, geodesy, helpers.
   World frame: x = east (NM), y = north (NM). Speeds in knots, angles in degrees true. */
(function () {
  'use strict';
  const R = (window.R = window.R || {});
  R.VERSION = '1.0.0';
  R.D2R = Math.PI / 180;
  R.w360 = (a) => ((a % 360) + 360) % 360;
  R.w180 = (a) => { a = R.w360(a); return a > 180 ? a - 360 : a; };
  R.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  R.brg = (dx, dy) => R.w360(Math.atan2(dx, dy) / R.D2R);
  R.vel = (c, s) => [s * Math.sin(c * R.D2R), s * Math.cos(c * R.D2R)];
  R.pol = (brg, rng) => [rng * Math.sin(brg * R.D2R), rng * Math.cos(brg * R.D2R)];
  R.uid = (() => { let n = 1; return (p = 'id') => p + (n++) + '_' + Math.floor(Math.random() * 1e6).toString(36); })();

  /* CPA/TCPA from relative position (NM) and relative velocity (kn). tcpa in minutes. */
  R.cpa = function (rx, ry, vx, vy) {
    const v2 = vx * vx + vy * vy;
    if (v2 < 1e-6) return { cpa: Math.hypot(rx, ry), tcpa: 0, still: true };
    const t = -(rx * vx + ry * vy) / v2;
    return { cpa: Math.hypot(rx + vx * t, ry + vy * t), tcpa: t * 60 };
  };
  /* Bow crossing range/time: where the target crosses own ship's heading line, ahead. */
  R.bcr = function (rx, ry, vx, vy, hdg) {
    const hx = Math.sin(hdg * R.D2R), hy = Math.cos(hdg * R.D2R);
    const den = hx * vy - hy * vx;
    if (Math.abs(den) < 1e-6) return null;
    const t = -(hx * ry - hy * rx) / den; // hours
    if (t < 0) return null;
    const px = rx + vx * t, py = ry + vy * t;
    const along = px * hx + py * hy;
    if (along < 0) return null;
    return { bcr: along, bct: t * 60 };
  };
  /* Place a target so that it passes own ship at a given CPA after tcpa minutes.
     side +1 = target passes on the right of its relative track (ahead of own ship for a crossing from starboard). */
  R.placeForCPA = function (own, tc, ts, cpa, tcpaMin, side) {
    const [ovx, ovy] = R.vel(own.hdg, own.spd);
    const [tvx, tvy] = R.vel(tc, ts);
    let rvx = tvx - ovx, rvy = tvy - ovy;
    const rv = Math.hypot(rvx, rvy) || 1e-6;
    const nx = (rvy / rv) * (side || 1), ny = (-rvx / rv) * (side || 1);
    const T = tcpaMin / 60;
    const px = nx * cpa - rvx * T, py = ny * cpa - rvy * T;
    return [own.x + px, own.y + py];
  };
  R.horizon = (hA, hT) => 2.21 * (Math.sqrt(Math.max(hA, 0)) + Math.sqrt(Math.max(hT, 0)));

  /* Geodesy (flat-earth about the exercise reference, ample for < 60 NM areas). */
  R.toLL = (ref, x, y) => ({ lat: ref.lat + y / 60, lon: ref.lon + x / (60 * Math.cos(ref.lat * R.D2R)) });
  R.fromLL = (ref, lat, lon) => [(lon - ref.lon) * 60 * Math.cos(ref.lat * R.D2R), (lat - ref.lat) * 60];
  const pad = (n, w) => String(n).padStart(w, '0');
  function fmtAng(v, wd, pos, neg) {
    const h = v >= 0 ? pos : neg; v = Math.abs(v);
    let d = Math.floor(v), m = (v - d) * 60;
    if (m >= 59.9995) { d += 1; m = 0; }
    return pad(d, wd) + '°' + m.toFixed(3).padStart(6, '0') + "'" + h;
  }
  R.fmtLat = (v) => fmtAng(v, 2, 'N', 'S');
  R.fmtLon = (v) => fmtAng(v, 3, 'E', 'W');
  R.f1 = (v) => (v == null || !isFinite(v) ? '--.-' : v.toFixed(1));
  R.f2 = (v) => (v == null || !isFinite(v) ? '-.--' : v.toFixed(2));
  R.fb = (v) => (v == null || !isFinite(v) ? '---.-' : pad(R.w360(v).toFixed(1), 5));
  R.fmm = (min) => {
    if (min == null || !isFinite(min)) return '--:--';
    const s = Math.round(Math.abs(min) * 60), m = Math.floor(s / 60), ss = s % 60;
    return (min < 0 ? '-' : '') + pad(Math.min(m, 99), 2) + ':' + pad(ss, 2);
  };
  R.fclock = (ms) => { const d = new Date(ms); return pad(d.getUTCHours(), 2) + ':' + pad(d.getUTCMinutes(), 2) + ':' + pad(d.getUTCSeconds(), 2); };

  /* Seeded random + value noise for stable land texture. */
  R.rng = function (seed) {
    let a = seed >>> 0 || 1;
    return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  };
  function hash2(ix, iy) {
    let h = (ix * 374761393 + iy * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  R.noise2 = function (x, y) {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  };
  R.fbm = (x, y) => 0.6 * R.noise2(x, y) + 0.3 * R.noise2(x * 2.3 + 17, y * 2.3 + 5) + 0.1 * R.noise2(x * 5.1 + 3, y * 5.1 + 11);

  /* Midpoint-displacement roughening of a closed polygon. */
  R.roughen = function (pts, iters, amp, seed) {
    const rnd = R.rng(seed || 7);
    let p = pts.map((a) => a.slice());
    for (let k = 0; k < iters; k++) {
      const q = [];
      for (let i = 0; i < p.length; i++) {
        const a = p[i], b = p[(i + 1) % p.length];
        q.push(a);
        const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-6;
        const off = (rnd() - 0.5) * amp * L;
        q.push([(a[0] + b[0]) / 2 - (dy / L) * off, (a[1] + b[1]) / 2 + (dx / L) * off]);
      }
      p = q;
    }
    return p.map((a) => [+a[0].toFixed(4), +a[1].toFixed(4)]);
  };
  R.pointInPoly = function (x, y, pts) {
    let ins = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ins = !ins;
    }
    return ins;
  };
  R.polyBox = function (pts) {
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    for (const p of pts) { if (p[0] < a) a = p[0]; if (p[1] < b) b = p[1]; if (p[0] > c) c = p[0]; if (p[1] > d) d = p[1]; }
    return [a, b, c, d];
  };
  /* Ray (origin o, unit dir d) vs polygon: sorted list of t where the ray crosses an edge. */
  R.rayPoly = function (ox, oy, dx, dy, pts, out) {
    out.length = 0;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const ax = pts[j][0], ay = pts[j][1], bx = pts[i][0], by = pts[i][1];
      const ex = bx - ax, ey = by - ay;
      const den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-12) continue;
      const qx = ax - ox, qy = ay - oy;
      const t = (qx * ey - qy * ex) / den;
      const u = (qx * dy - qy * dx) / den;
      if (t > 0 && u >= 0 && u < 1) out.push(t);
    }
    out.sort((p, q) => p - q);
    return out;
  };
  R.rayBox = function (ox, oy, dx, dy, b) {
    let t0 = 0, t1 = Infinity;
    for (let k = 0; k < 2; k++) {
      const o = k ? oy : ox, d = k ? dy : dx, lo = b[k], hi = b[k + 2];
      if (Math.abs(d) < 1e-12) { if (o < lo || o > hi) return false; continue; }
      let ta = (lo - o) / d, tb = (hi - o) / d;
      if (ta > tb) { const s = ta; ta = tb; tb = s; }
      t0 = Math.max(t0, ta); t1 = Math.min(t1, tb);
      if (t0 > t1) return false;
    }
    return true;
  };

  /* Radar range scales and ring intervals (IMO MSC.192(79) 5.20). */
  R.RANGES = [0.125, 0.25, 0.5, 0.75, 1.5, 3, 6, 12, 24, 48, 96];
  R.RINGS = [0.025, 0.05, 0.1, 0.25, 0.25, 0.5, 1, 2, 4, 8, 16];

  /* Engine telegraph. Speeds are for a ship of 16.5 kn service speed, scaled by own.maxSpd. */
  R.TELE = [
    { k: 'FULL', n: 'FULL ASTERN', rpm: -70, spd: -7.5 },
    { k: 'HALF', n: 'HALF ASTERN', rpm: -52, spd: -5.5 },
    { k: 'SLOW', n: 'SLOW ASTERN', rpm: -38, spd: -4 },
    { k: 'D.SLOW', n: 'DEAD SLOW ASTERN', rpm: -26, spd: -2.5 },
    { k: 'STOP', n: 'STOP', rpm: 0, spd: 0 },
    { k: 'D.SLOW', n: 'DEAD SLOW AHEAD', rpm: 28, spd: 5 },
    { k: 'SLOW', n: 'SLOW AHEAD', rpm: 42, spd: 8 },
    { k: 'HALF', n: 'HALF AHEAD', rpm: 58, spd: 11 },
    { k: 'FULL', n: 'FULL AHEAD', rpm: 74, spd: 14 },
    { k: 'NAV FULL', n: 'NAV FULL', rpm: 88, spd: 16.5 },
  ];
  R.TELE_STOP = 4;

  R.SHIP_TYPES = {
    'Tanker': { len: 230, beam: 40, rcs: 30000, h: 30, aisType: 80 },
    'Cargo': { len: 190, beam: 30, rcs: 20000, h: 30, aisType: 70 },
    'Container': { len: 300, beam: 45, rcs: 60000, h: 45, aisType: 71 },
    'Bulk carrier': { len: 225, beam: 32, rcs: 25000, h: 30, aisType: 70 },
    'Passenger': { len: 200, beam: 30, rcs: 30000, h: 45, aisType: 60 },
    'Ferry': { len: 120, beam: 22, rcs: 8000, h: 25, aisType: 60 },
    'Fishing': { len: 25, beam: 7, rcs: 45, h: 4.5, aisType: 30 },
    'Tug': { len: 32, beam: 11, rcs: 300, h: 10, aisType: 52 },
    'Pleasure craft': { len: 10, beam: 3, rcs: 2.5, h: 2, aisType: 37 },
    'Sailing': { len: 14, beam: 4, rcs: 5, h: 4, aisType: 36 },
    'Naval': { len: 130, beam: 15, rcs: 2500, h: 25, aisType: 35 },
  };
  R.NAV_STATUS = ['Under way using engine', 'At anchor', 'Not under command', 'Restricted manoeuvrability',
    'Constrained by her draught', 'Moored', 'Aground', 'Engaged in fishing', 'Under way sailing'];

  /* Small audio helper (alarm beeps, telegraph bell). */
  R.audio = {
    ctx: null, on: true,
    tone(f, d, type, vol) {
      if (!this.on) return;
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const c = this.ctx, o = c.createOscillator(), g = c.createGain();
        o.type = type || 'square'; o.frequency.value = f;
        g.gain.setValueAtTime(vol || 0.05, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + d);
        o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + d);
      } catch (e) { /* audio blocked */ }
    },
    beep(n, f) { for (let i = 0; i < n; i++) setTimeout(() => this.tone(f || 1800, 0.12, 'square', 0.04), i * 180); },
    bell() { this.tone(1320, 0.6, 'sine', 0.08); setTimeout(() => this.tone(1320, 0.6, 'sine', 0.06), 260); },
  };

  R.el = function (tag, attrs, kids) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? '' : v);
    }
    if (kids) for (const c of [].concat(kids)) if (c != null) e.append(c.nodeType ? c : document.createTextNode(c));
    return e;
  };
  R.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
})();
