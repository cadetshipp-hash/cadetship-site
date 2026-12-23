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
    reset() { this.samples = []; this.acq = new Set(); this.minLand = Infinity; this.maxXtd = 0; this.lastT = -1; this.sartOk = false; this.seen = new Set(); this.trialUsed = false; this.ttCount = 0; }
    tick(st) {
      const w = this.w; if (w.t - this.lastT < 1) return;
      this.lastT = w.t;
      const o = w.own;
      const ships = {};
      for (const s of w.ships) {
        ships[s.id] = { x: s.x, y: s.y, hdg: s.hdg, spd: s.spd };
        if (Math.hypot(s.x - o.x, s.y - o.y) < 8) this.seen.add(s.id);
      }
      this.samples.push({ t: w.t, x: o.x, y: o.y, hdg: o.hdg, stw: o.stw, ships });
      if (this.samples.length > 7200) this.samples.shift();
      for (const tt of this.trk.tts) if (tt.oid) this.acq.add(tt.oid);
      for (const [id, r] of this.trk.ais) if (r.act && this.trk.sel.includes('ais:' + id)) this.acq.add(id);
      this.ttCount = Math.max(this.ttCount, this.trk.tts.length);
      if (w.land.length) this.minLand = Math.min(this.minLand, R.landDist(w, o.x, o.y));
      const x = R.routeXtd(w, o.x, o.y); if (x) this.maxXtd = Math.max(this.maxXtd, Math.abs(x.xtd));
      for (const s of w.sart) if (Math.hypot(s.x - o.x, s.y - o.y) < 0.2 && Math.abs(o.stw) < 1) this.sartOk = true;
      if (st && st.trial.on) this.trialUsed = true;
    }

    result() {
      const w = this.w, g = w.scn.grade || {}, items = [];
      let score = 100;
      const add = (ok, text, pts) => { items.push({ ok, text, pts: ok ? 0 : -pts }); if (!ok) score -= pts; };
      const S = this.samples;
      const dur = S.length ? S[S.length - 1].t - S[0].t : 0;
      if (dur < 120) items.push({ ok: null, text: 'Run the exercise for at least a few minutes before judging the result (' + Math.round(dur) + ' s so far).', pts: 0 });

      if (w.stats.collisions.length) add(false, 'Collision with ' + w.stats.collisions.map((c) => c.name).join(', '), 100);
      if (w.stats.aground) add(false, 'Own ship ran aground', 60);
      const minCpa = g.minCpa;
      if (minCpa) {
        for (const s of w.ships) {
          const d = w.stats.minRange[s.id];
          if (d == null) continue;
          const ok = d >= minCpa * 0.95;
          add(ok, 'Closest approach to ' + s.name + ': ' + d.toFixed(2) + ' NM (required ' + minCpa.toFixed(1) + ' NM)', ok ? 0 : Math.round(20 * R.clamp((minCpa - d) / minCpa, 0.2, 1)));
        }
      }
      const seen = [...this.seen].map((id) => w.ship(id)).filter(Boolean);
      if (seen.length) {
        const miss = seen.filter((s) => !this.acq.has(s.id));
        add(!miss.length, miss.length ? 'Not acquired or examined: ' + miss.map((s) => s.name).join(', ') : 'Every vessel within 8 NM was acquired or examined', 10);
      }
      if (g.land) add(this.minLand >= g.land, 'Closest approach to land: ' + (isFinite(this.minLand) ? this.minLand.toFixed(2) + ' NM' : '—') + ' (required ' + g.land + ' NM)', 15);
      if (g.route) add(this.maxXtd <= g.route, 'Largest cross-track distance: ' + this.maxXtd.toFixed(2) + ' NM (limit ' + g.route + ' NM)', 10);
      if (g.sartStop) add(this.sartOk, this.sartOk ? 'Stopped within 0.2 NM of the SART' : 'Did not stop within 0.2 NM of the SART', 40);

      const e = g.expect;
      if (e && S.length > 30) {
        const c0 = S[0].hdg;
        const tgt = e.ship ? w.ships.find((s) => s.name === e.ship) : null;
        const tMin = tgt ? w.stats.minRangeT[tgt.id] : Infinity;
        let alt = null;
        for (const p of S) { if (p.t > tMin) break; if (Math.abs(R.w180(p.hdg - c0)) >= 10) { alt = p; break; } }
        const altRange = alt && tgt && alt.ships[tgt.id] ? Math.hypot(alt.ships[tgt.id].x - alt.x, alt.ships[tgt.id].y - alt.y) : null;
        if (e.turn === 'stbd') {
          if (!alt) add(false, 'Rule ' + e.rule + ': no substantial alteration of course before CPA', 25);
          else {
            const stbd = R.w180(alt.hdg - c0) > 0;
            add(stbd, 'Rule ' + e.rule + ': first alteration was to ' + (stbd ? 'STARBOARD' : 'PORT') + (stbd ? '' : ' — should be to starboard'), 25);
            if (altRange != null) add(altRange >= 3, 'Action taken at ' + altRange.toFixed(1) + ' NM' + (altRange >= 3 ? ' — early and substantial (Rule 8/16)' : ' — late; act earlier (Rule 16)'), 10);
          }
        }
        if (e.notPort && tgt) {
          if (alt) {
            const rel = R.w180(R.brg(alt.ships[tgt.id].x - alt.x, alt.ships[tgt.id].y - alt.y) - alt.hdg);
            const port = R.w180(alt.hdg - c0) < 0;
            add(!(port && rel < 0), 'Rule 17(c): ' + (port && rel < 0 ? 'altered to port for a vessel on the port side' : 'did not alter to port for the vessel on the port side'), 20);
            add(!altRange || altRange < 4, 'Rule 17(a): kept course and speed while the give-way vessel could still act' + (altRange >= 4 ? ' — you acted very early (at ' + altRange.toFixed(1) + ' NM); 17(a)(ii) allows it only once it is apparent she is not acting' : ''), 5);
          } else items.push({ ok: true, text: 'Rule 17: stood on (no alteration) — check the CPA result above', pts: 0 });
        }
        if (e.noAhead && tgt) {
          let crossed = false;
          for (let i = 1; i < S.length; i++) {
            const a = S[i - 1].ships[tgt.id], b = S[i].ships[tgt.id]; if (!a || !b) continue;
            const ra = R.w180(R.brg(S[i - 1].x - a.x, S[i - 1].y - a.y) - a.hdg), rb = R.w180(R.brg(S[i].x - b.x, S[i].y - b.y) - b.hdg);
            if (Math.sign(ra) !== Math.sign(rb) && Math.abs(rb) < 90 && Math.hypot(S[i].x - b.x, S[i].y - b.y) < 4) { crossed = true; break; }
          }
          add(!crossed, 'Rule 15: ' + (crossed ? 'own ship crossed ahead of the stand-on vessel' : 'did not cross ahead of the stand-on vessel'), 15);
        }
        if (e.noPortForward) {
          let viol = null;
          for (let i = 60; i < S.length && !viol; i += 10) {
            const d = R.w180(S[i].hdg - S[i - 60].hdg);
            if (d > -10) continue;
            for (const id in S[i].ships) {
              const q = S[i].ships[id], rng = Math.hypot(q.x - S[i].x, q.y - S[i].y);
              const rel = R.w180(R.brg(q.x - S[i].x, q.y - S[i].y) - S[i].hdg);
              const sameWay = Math.abs(R.w180(q.hdg - S[i].hdg)) < 22.5 && Math.abs(rel) < 90 && q.spd < S[i].stw;
              if (rng < 6 && Math.abs(rel) < 90 && !sameWay) { viol = (w.ship(id) || {}).name || 'a target'; break; }
            }
          }
          add(!viol, 'Rule 19(d)(i): ' + (viol ? 'altered to port with ' + viol + ' forward of the beam' : 'no alteration to port for a vessel forward of the beam'), 20);
        }
        if (e.heading != null) {
          let n = 0, ok = 0;
          for (const p of S) { if (Math.abs(p.x - p.y) / Math.SQRT2 < 3.6) { n++; if (Math.abs(R.w180(p.hdg - e.heading)) <= 15) ok++; } }
          if (n > 20) add(ok / n >= 0.8, 'Rule 10(c): heading within 15° of ' + e.heading + '° for ' + Math.round((100 * ok) / n) + '% of the crossing', 20);
        }
      }
      if (this.trialUsed) items.push({ ok: true, text: 'Trial manoeuvre used to check the planned action', pts: 0 });
      score = Math.max(0, Math.round(score));
      const verdict = score >= 85 ? 'Excellent' : score >= 70 ? 'Pass' : 'Not yet — try again';
      return { score, verdict, items, dur, title: w.scn.title, id: w.scn.id, events: w.events.slice(-80) };
    }
  }
  R.Assess = Assess;
})();
