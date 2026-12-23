/* XSDAR — collision regulations: who is what to whom, and how other ships behave. COLREG 1972 as amended.
   A geometric reading of Rules 11-19 for training; it cannot weigh every circumstance (Rule 2). */
(function () {
  'use strict';
  const R = window.R, C = (R.CR = {});
  C.fog = (w) => /fog|restricted|0\.\d/i.test((w.env && w.env.vis) || '');
  /* Rule 18 order: a lower number keeps out of the way of a higher one */
  C.rank = (s) => { const q = s.status || ''; if (/command/i.test(q)) return 5; if (/Restricted man/i.test(q)) return 5; if (/draught/i.test(q)) return 4; if (/fishing/i.test(q)) return 3; if (/sailing/i.test(q)) return 2; return 1; };
  C.rankName = { 5: 'not under command or restricted in her ability to manoeuvre', 4: 'constrained by her draught', 3: 'engaged in fishing', 2: 'a sailing vessel', 1: 'power-driven' };
  /* a looks at b. hdg/spd through the water. */
  C.see = function (a, b) {
    const dx = b.x - a.x, dy = b.y - a.y, rng = Math.hypot(dx, dy), brg = R.brg(dx, dy);
    const [ax, ay] = R.vel(a.hdg, a.spd), [bx, by] = R.vel(b.hdg, b.spd), c = R.cpa(dx, dy, bx - ax, by - ay);
    return { rng, brg, rel: R.w180(brg - a.hdg), aspect: R.w180(brg + 180 - b.hdg), cpa: c.cpa, tcpa: c.still ? 999 : c.tcpa, closing: (dx * (bx - ax) + dy * (by - ay)) / (rng || 1) < -0.3 };
  };
  /* k: situation; duty: give | stand | both | fog | clear */
  C.classify = function (a, b, fog) {
    const v = C.see(a, b), r = { v };
    if (fog) {
      if (Math.abs(v.aspect) > 112.5 && a.spd > b.spd) return Object.assign(r, { k: 'fog-overtaking', duty: 'fog', rule: '19(d)', name: 'Restricted visibility: you are overtaking her' });
      return Object.assign(r, { k: Math.abs(v.rel) < 90 ? 'fog-forward' : 'fog-aft', duty: 'fog', rule: '19(d)', name: Math.abs(v.rel) < 90 ? 'Restricted visibility: she is forward of your beam' : 'Restricted visibility: she is abeam or abaft your beam' });
    }
    if (Math.abs(v.aspect) > 112.5 && a.spd > b.spd) return Object.assign(r, { k: 'overtaking', duty: 'give', rule: '13', name: 'You are overtaking' });
    if (Math.abs(v.rel) > 112.5 && b.spd > a.spd) return Object.assign(r, { k: 'overtaken', duty: 'stand', rule: '13', name: 'She is overtaking you' });
    const ra = C.rank(a), rb = C.rank(b);
    if (ra !== rb) return Object.assign(r, ra < rb ? { k: 'special', duty: 'give', rule: '18', name: 'She is ' + C.rankName[rb] } : { k: 'special', duty: 'stand', rule: '18', name: 'She must keep clear of you' });
    if (Math.abs(v.rel) < 10 && Math.abs(R.w180(b.hdg - a.hdg - 180)) < 12) return Object.assign(r, { k: 'head-on', duty: 'both', rule: '14', name: 'Head-on' });
    return Object.assign(r, v.rel > 0 ? { k: 'crossing', duty: 'give', rule: '15', name: 'Crossing: she is on your starboard side' } : { k: 'crossing', duty: 'stand', rule: '17', name: 'Crossing: she is on your port side' });
  };
  /* Traffic that keeps the rules. s.act: 'rules' (acts in good time), 'late', or none. */
  C.steer = function (w, s) {
    const o = w.own, me = { x: s.x, y: s.y, hdg: s.hdg, spd: s.spd, status: s.status }, you = { x: o.x, y: o.y, hdg: o.hdg, spd: o.stw, status: 'Under way using engine' }, v = C.see(me, you);
    if (s.av) {
      if (v.tcpa < -0.5 || (!v.closing && v.rng > 0.8)) { s.cOrd = s.av.base; s.av = null; s.avDone = w.t; w.log('traffic', s.name + ' resumes her course'); }
      else if (w.t - s.av.t > 180 && s.av.n < 2 && v.cpa < 0.7) { s.cOrd = R.w360(s.cOrd + s.av.d * 25); s.av.t = w.t; s.av.n++; }
      return;
    }
    if (v.rng > 9 || v.tcpa <= 0 || v.tcpa > (s.act === 'late' ? 4.5 : Math.abs(v.aspect) > 112.5 && v.rng < 3 ? 26 : 11) || v.cpa > 0.9 || (s.avDone && w.t - s.avDone < 240)) return;
    const c = C.classify(me, you, C.fog(w)); if (c.duty === 'stand') return;
    let d = 1, turn = 45;
    if (c.k === 'overtaking' || c.k === 'fog-overtaking') { d = v.rel > 0 ? -1 : 1; turn = 25; } else if (c.k === 'fog-aft') { d = v.rel > 0 ? -1 : 1; turn = 50; } else if (c.k === 'head-on') turn = 35; else if (c.k.startsWith('fog')) turn = 60;
    s.av = { base: s.cOrd, t: w.t, n: 0, d }; s.cOrd = R.w360(s.hdg + d * turn);
    w.log('traffic', s.name + ' alters to ' + (d > 0 ? 'starboard' : 'port'));
  };
})();
