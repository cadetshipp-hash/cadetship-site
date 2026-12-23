/* XSDAR — automatic assessment and debrief. */
(function () {
  'use strict';
  const R = window.R;
  function segDist(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
    const u = L2 ? R.clamp(((px - ax) * dx + (py - ay) * dy) / L2, 0, 1) : 0;
    return Math.hypot(px - ax - u * dx, py - ay - u * dy);
  }
  R.landDist = function (w, x, y) {
    let m = Infinity;
    for (const p of w.land) {
      if (x < p.box[0] - m || x > p.box[2] + m || y < p.box[1] - m || y > p.box[3] + m) continue;
      const pts = p.pts;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) m = Math.min(m, segDist(x, y, pts[j][0], pts[j][1], pts[i][0], pts[i][1]));
      if (R.pointInPoly(x, y, pts)) m = 0;
    }
    return m;
  };
  R.routeXtd = function (w, x, y) {
    const r = w.route; if (r.length < 2) return null;
    let best = Infinity, leg = 0, sign = 1;
    for (let i = 0; i < r.length - 1; i++) {
      const d = segDist(x, y, r[i][0], r[i][1], r[i + 1][0], r[i + 1][1]);
      if (d < best) { best = d; leg = i; const cr = (r[i + 1][0] - r[i][0]) * (y - r[i][1]) - (r[i + 1][1] - r[i][1]) * (x - r[i][0]); sign = cr > 0 ? -1 : 1; }
    }
    const wp = r[leg + 1];
    return { xtd: best * sign, leg, wp, brg: R.brg(wp[0] - x, wp[1] - y), rng: Math.hypot(wp[0] - x, wp[1] - y) };
  };

  class Assess {
    constructor(w, trk) { this.w = w; this.trk = trk; this.reset(); }
    reset() { this.samples = []; this.acq = {}; this.minLand = Infinity; this.maxXtd = 0; this.lastT = -1; this.sartOk = false; this.vis = {}; this.trialUsed = false; this.used = {}; }
    tick(st) {
      const w = this.w; if (w.t - this.lastT < 1) return; this.lastT = w.t;
      const o = w.own, ships = {}, rp = st && R.radarParams(st, w);
      for (const s of w.ships) {
        ships[s.id] = { x: s.x, y: s.y, hdg: s.hdg, spd: s.spd };
        // a ship counts as findable once she would have shown steadily for two minutes
        if (rp && Math.hypot(s.x - o.x, s.y - o.y) < 8 && R.detect(w, Object.assign(Object.create(st), { tx: true, warm: 0 }), rp, s).pd > 0.8) this.vis[s.id] = (this.vis[s.id] || 0) + 1;
      }
      this.samples.push({ t: w.t, x: o.x, y: o.y, hdg: o.hdg, stw: o.stw, ships }); if (this.samples.length > 7200) this.samples.shift();
      for (const tt of this.trk.tts) if (tt.oid && this.acq[tt.oid] == null) this.acq[tt.oid] = w.t;
      for (const [id, r] of this.trk.ais) if (r.act && this.trk.sel.includes('ais:' + id) && this.acq[id] == null) this.acq[id] = w.t;
      if (w.land.length) this.minLand = Math.min(this.minLand, R.landDist(w, o.x, o.y));
      const x = R.routeXtd(w, o.x, o.y); if (x) this.maxXtd = Math.max(this.maxXtd, Math.abs(x.xtd));
      for (const s of w.sart) if (Math.hypot(s.x - o.x, s.y - o.y) < 0.2 && Math.abs(o.stw) < 1) this.sartOk = true;
      if (st) { if (st.trial.on) this.trialUsed = true; if (st.vecMode === 'R') this.used.rel = 1; if (st.stab === 'SEA') this.used.sea = 1; if (st.pi.some((p) => p.on)) this.used.pi = 1; }
    }

    /* what happened between own ship and one other */
    encounter(s, req) {
      const S = this.samples, me = (p) => ({ x: p.x, y: p.y, hdg: p.hdg, spd: p.stw, status: 'Under way using engine' }), her = (p) => Object.assign({ status: s.status }, p.ships[s.id]);
      let i0 = -1, v = null;
      for (let i = 2; i < S.length; i += 2) { if (!S[i].ships[s.id]) continue; v = R.CR.see(me(S[i]), her(S[i])); if (v.rng < 10 && v.cpa < req && v.tcpa > 0.5 && v.tcpa < 25) { i0 = i; break; } }
      if (i0 < 0) return null;
      const p0 = S[i0], c = R.CR.classify(me(p0), her(p0), R.CR.fog(this.w)), e = { s, c, t0: p0.t, v0: v, i0 };
      let min = 1e9, im = i0; for (let i = i0; i < S.length; i++) { const q = S[i].ships[s.id]; if (!q) break; const d = Math.hypot(q.x - S[i].x, q.y - S[i].y); if (d < min) { min = d; im = i; } }
      e.min = min; e.past = im < S.length - 2;
      for (let i = i0; i <= im; i++) {
        const q = S[i], d = R.w180(q.hdg - p0.hdg);
        if (e.tHer == null && Math.abs(R.w180(q.ships[s.id].hdg - p0.ships[s.id].hdg)) > 10) e.tHer = q.t;
        if (e.act == null && (Math.abs(d) >= 8 || q.stw < p0.stw * 0.8)) { const u = R.CR.see(me(q), her(q)); e.act = { i, t: q.t, d: Math.abs(d) >= 8 ? Math.sign(d) : 0, rng: u.rng, tcpa: u.tcpa, rel: u.rel }; }
        if (e.act && q.t - e.act.t < 420) { if (e.act.d && d * e.act.d > (e.turn || 0)) e.turn = d * e.act.d; if (q.stw < p0.stw * 0.8) e.slow = true; }
        if (i > i0) { const a = R.CR.see(her(S[i - 1]), me(S[i - 1])), b = R.CR.see(her(q), me(q)); if (Math.sign(a.rel) !== Math.sign(b.rel) && Math.abs(b.rel) < 60 && b.rng < 3) e.ahead = b.rng; }
      }
      return e;
    }

    result() {
      const w = this.w, g = w.scn.grade || {}, items = [], S = this.samples, dur = S.length ? S[S.length - 1].t - S[0].t : 0, req = g.minCpa || 0.5, done = {};
      let score = 100, cap = 100; // a breach of a steering rule, or a very close pass, cannot be a pass
      const add = (ok, text, pts, stcw, key) => { if (key) { if (done[key + ok]) return; done[key + ok] = 1; } items.push({ ok, text, pts: ok ? 0 : -pts, stcw }); if (ok === false) { score -= pts; if (/^(13|14|15a?|17[bc]|18|19)/.test(key || '')) cap = Math.min(cap, 60); } };
      const note = (text, stcw) => items.push({ ok: null, text, pts: 0, stcw });
      if (dur < 120) note('Run the exercise for longer before judging the result (' + Math.round(dur) + ' s so far).');
      if (w.stats.collisions.length) add(false, 'Collision with ' + w.stats.collisions.map((c) => c.name).join(', '), 100, 'rules');
      if (w.stats.aground) add(false, 'Own ship ran aground', 60, 'meas');

      const found = w.ships.filter((s) => this.vis[s.id] > 120), miss = found.filter((s) => this.acq[s.id] == null);
      if (found.length) add(!miss.length, miss.length ? 'Not acquired or examined: ' + miss.map((s) => s.name).join(', ') + ' (Rule 7(b): systematic observation of detected objects)' : 'Every vessel that showed clearly within 8 NM was acquired or examined (Rule 7(b))', Math.min(15, 5 * miss.length), 'acq');

      const enc = w.ships.map((s) => this.encounter(s, req)).filter(Boolean).sort((a, b) => a.t0 - b.t0); this.enc = enc;
      for (const e of enc) {
        const n = e.s.name, k = e.c.k, a = e.act, tr = Math.round(e.turn || 0), side = a && (a.d > 0 ? 'to starboard' : a.d < 0 ? 'to port' : 'by speed'), her = e.tHer != null && (!a || e.tHer < a.t);
        note(n + ': ' + e.c.name + ' (Rule ' + e.c.rule + '), found with ' + e.v0.tcpa.toFixed(0) + ' min to go', 'rules');
        const late = () => { if (a) add(a.tcpa >= 6 || a.rng >= 4, 'Acted for ' + n + ' at ' + a.rng.toFixed(1) + ' NM, ' + a.tcpa.toFixed(0) + ' min before CPA' + (a.tcpa >= 6 || a.rng >= 4 ? '' : ': too late. Rules 8(a) and 16 ask for early action'), 10, 'crit', 'late'); };
        const size = (min, why) => { if (a && a.d) add(tr >= min || e.slow, 'Alteration of ' + tr + '°' + (tr >= min ? ', large enough to be seen' : ' is too small. ' + why), 8, 'rules', 'size'); };
        if (k === 'head-on') { if (!a) { if (!her) add(false, 'Rule 14: no action for ' + n + '. Each vessel alters to starboard', 25, 'rules', '14'); } else { add(a.d >= 0, 'Rule 14: altered ' + side + ' for ' + n + (a.d < 0 ? '. Each vessel alters to starboard, to pass port to port' : ''), 25, 'rules', '14'); late(); size(20, 'Rule 8(b): a succession of small alterations should be avoided'); } }
        else if (k === 'crossing' && e.c.duty === 'give') { if (!a) add(false, 'Rules 15 and 16: no action for ' + n + ', though you were the give-way vessel', 25, 'rules', '15'); else { add(!(a.d < 0), 'Rule 15: altered ' + side + ' for ' + n + (a.d < 0 ? '. An alteration to port for a vessel on your starboard side leads ahead of her' : ''), 20, 'rules', '15'); add(!e.ahead, 'Rule 15: ' + (e.ahead ? 'crossed ahead of ' + n + ' at ' + e.ahead.toFixed(1) + ' NM' : 'did not cross ahead of ' + n), 15, 'rules', '15a'); late(); size(20, 'Rule 8(b): make it readily apparent on radar'); } }
        else if (e.c.duty === 'stand') {
          if (a) { if (!her) add(a.tcpa <= 8, 'Rule 17(a): ' + (a.tcpa <= 8 ? 'kept course and speed until it was plain that ' + n + ' was not acting' : 'altered ' + a.tcpa.toFixed(0) + ' min before CPA. Keep course and speed until it is apparent she is not acting'), 10, 'rules', '17a'); if (k === 'crossing') add(!(a.d < 0 && a.rel < 0), 'Rule 17(c): ' + (a.d < 0 && a.rel < 0 ? 'altered to port for a vessel on your own port side' : 'no alteration to port for the vessel on your port side'), 20, 'rules', '17c'); }
          else if (!her && e.min < req) add(false, 'Rule 17(b): ' + n + ' did not act and neither did you. When she alone cannot avoid collision, you must act', 20, 'rules', '17b'); else add(true, 'Rule 17(a): kept course and speed for ' + n + (her ? ', who gave way' : ''), 0, 'rules');
        } else if (e.c.duty === 'fog') {
          if (!a) add(false, 'Rule 19(d): no action for ' + n + ', detected by radar alone', 20, 'rules', '19'); else {
            if (k === 'fog-forward') add(!(a.d < 0), 'Rule 19(d)(i): altered ' + side + ' for ' + n + ' forward of the beam' + (a.d < 0 ? '. Avoid altering to port' : ''), 25, 'rules', '19i');
            if (k === 'fog-aft') add(!(a.d && Math.sign(a.rel) === a.d), 'Rule 19(d)(ii): ' + (a.d && Math.sign(a.rel) === a.d ? 'altered towards ' : 'did not alter towards ') + n + ', abeam or abaft the beam', 25, 'rules', '19ii');
            late(); size(30, 'In restricted visibility only radar can show it: 30° or more'); }
        } else { if (!a) add(false, 'Rule ' + e.c.rule + ': no action for ' + n + (k === 'overtaking' ? '. The overtaking vessel keeps clear' : '. A power-driven vessel keeps clear of her'), 25, 'rules', e.c.rule); else { add(true, 'Rule ' + e.c.rule + ': kept out of the way of ' + n + ', altering ' + side, 0, 'rules'); late(); } }
        if (e.c.duty === 'stand' && e.min < req * 0.95 && (her || k === 'overtaken') && e.min > 0.15) note(n + ' passed at ' + e.min.toFixed(2) + ' NM. She was the one to keep clear, but watch her closely', 'crit');
        else if (e.past || e.min < req) { if (e.min < req * 0.4) cap = Math.min(cap, 50); add(e.min >= req * 0.95, 'Passed ' + n + ' at ' + e.min.toFixed(2) + ' NM (wanted ' + req.toFixed(1) + ')', Math.round(8 + 14 * R.clamp((req - e.min) / req, 0, 1)), 'meas'); } else note(n + ' is not yet past and clear (Rule 8(d))', 'crit');
      }
      if (!enc.length && w.ships.length) { note('No close-quarters situation developed.'); for (const s of w.ships) { const d = w.stats.minRange[s.id]; if (d < req * 0.95) add(false, 'Closest approach to ' + s.name + ': ' + d.toFixed(2) + ' NM (wanted ' + req.toFixed(1) + ')', 15, 'meas'); } }
      if (g.land) add(this.minLand >= g.land, 'Closest to land: ' + (isFinite(this.minLand) ? this.minLand.toFixed(2) + ' NM' : 'none near') + ' (wanted ' + g.land + ')', 15, 'pi');
      if (g.route && w.route.length > 1) { const lim = enc.some((e) => e.act) ? Math.max(g.route, 2) : g.route; add(this.maxXtd <= lim, 'Largest cross-track distance ' + this.maxXtd.toFixed(2) + ' NM (limit ' + lim + (lim > g.route ? ', widened because you gave way' : '') + ')', 10, 'pi'); }
      if (g.sartStop) add(this.sartOk, this.sartOk ? 'Stopped within 0.2 NM of the SART' : 'Did not stop within 0.2 NM of the SART', 40, 'false');
      const ex = g.expect;
      if (ex && ex.heading != null) { let n = 0, ok = 0; for (const p of S) if (Math.abs(p.x - p.y) / Math.SQRT2 < 3.6) { n++; if (Math.abs(R.w180(p.hdg - ex.heading)) <= 15) ok++; } if (n > 20) { const f = ok / n, gave = enc.some((e) => e.act); add(f >= (gave ? 0.5 : 0.8), 'Rule 10(c): on a heading within 15° of ' + ex.heading + '° for ' + Math.round(100 * f) + '% of the crossing', 20, 'rules'); } }
      if (enc.length) note(this.trialUsed ? 'Trial manoeuvre used before acting' : 'Trial manoeuvre not used: try the turn before you make it', 'trial');
      if (enc.length && !this.used.rel) note('Relative vectors not used: they show risk of collision most directly', 'vec');
      if (cap < score) { score = cap; note(cap === 50 ? 'Marked down to 50: the pass was far too close' : 'Marked down to 60: a steering rule was broken'); } score = Math.max(0, Math.round(score));
      return { score, verdict: score >= 85 ? 'Excellent' : score >= 70 ? 'Pass' : 'Not yet: try again', items, dur, title: w.scn.title, id: w.scn.id, events: w.events.slice(-80), enc: enc.length };
    }
  }
  R.Assess = Assess;
})();
