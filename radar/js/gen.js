/* XSDAR — automatic exercise generator and step-by-step tutorials. */
(function () {
  'use strict';
  const R = window.R;

  const NAMES = ['ATLAS', 'BOREAS', 'CORAL SEA', 'DELTA KING', 'EOS', 'FALCON', 'GRANITE', 'HALCYON', 'IONIAN', 'JADE STAR', 'KESTREL', 'LUNA',
    'MERIDIAN', 'NEPTUNE BAY', 'OSPREY', 'PACIFIC DAWN', 'QUEST', 'RIVER ORCHID', 'SEA BREEZE', 'TIDEWATER', 'ULYSSES', 'VEGA', 'WAVE RIDER', 'ZEPHYR', 'NORTHERN LIGHT', 'SILVER SPRAY'];
  const PLACES = ['PORT ALDER', 'CAPE MORROW', 'BAY OF STILL', 'NORTH SOUND', 'ISLA VERDE', 'HAVENMOUTH', 'KESTREL POINT'];
  const RACONS = ['K', 'O', 'D', 'T', 'M', 'B', 'C', 'G', 'N', 'X'];

  /* opts: { area: open|coastal|islands|strait, focus: random|head-on|crossing|stand-on|overtaking|multi, traffic: n, ais: 0..1,
             vis: good|fog, sea: 0..6, rain: bool, racon: bool, route: bool, seed } */
  R.generateScenario = function (opts) {
    const o = Object.assign({ area: 'coastal', focus: 'random', traffic: 5, ais: 0.7, vis: 'good', sea: 3, rain: true, racon: true, route: true, seed: (Date.now() % 1e9) | 0 }, opts || {});
    const rnd = R.rng(o.seed);
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    const rr = (a, b) => a + rnd() * (b - a);
    const H = Math.round(rr(0, 36)) * 10;
    const spd = Math.round(rr(11, 16));
    const own = { x: 0, y: 0, hdg: H, spd, mode: 'AUTO' };
    const turn = (rnd() < 0.5 ? -1 : 1) * Math.round(rr(25, 50));

    // route: 2 NM astern, turn point 9-12 NM ahead, then 10 NM on the new course
    const L1 = rr(9, 12);
    const wp0 = R.pol(H + 180, 2), wp1 = R.pol(H, L1), d2 = R.pol(H + turn, 10);
    const wp2 = [wp1[0] + d2[0], wp1[1] + d2[1]];
    const route = [wp0, wp1, wp2];
    // helper: point at distance along polyline and lateral offset (+ = starboard of route)
    const legs = [[wp0, wp1], [wp1, wp2]];
    const lens = legs.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]));
    const total = lens[0] + lens[1];
    const at = (s, lat) => {
      let i = 0; if (s > lens[0]) { s -= lens[0]; i = 1; }
      s = R.clamp(s, -4, lens[i] + 4);
      const [a, b] = legs[i], ux = (b[0] - a[0]) / lens[i], uy = (b[1] - a[1]) / lens[i];
      return [a[0] + ux * s + uy * lat, a[1] + uy * s - ux * lat];
    };
    const land = [], buoys = [];
    const coast = (side, off, seed) => {
      const inner = [], outer = [];
      for (let s = -3; s <= total + 3; s += 1.5) { inner.push(at(s, side * (off + rr(-0.4, 0.6)))); outer.push(at(s, side * (off + 7))); }
      return { h: Math.round(rr(60, 180)), pts: R.roughen(inner.concat(outer.reverse()), 3, 0.3, seed) };
    };
    const island = (s, lat, r, seed) => {
      const [cx, cy] = at(s, lat), pts = [];
      const n = 8, ry = r * rr(0.6, 1.4);
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; pts.push([cx + Math.sin(a) * r, cy + Math.cos(a) * ry]); }
      return { h: Math.round(rr(30, 120)), pts: R.roughen(pts, 4, 0.38, seed) };
    };
    const side = rnd() < 0.5 ? -1 : 1;
    if (o.area === 'coastal') land.push(coast(-Math.sign(turn) || side, rr(2.6, 3.6), o.seed + 1));
    if (o.area === 'strait') { land.push(coast(-1, rr(2.4, 3.2), o.seed + 2)); land.push(coast(1, rr(2.4, 3.2), o.seed + 3)); }
    if (o.area === 'islands' || o.area === 'coastal') {
      const n = o.area === 'islands' ? 3 + Math.floor(rnd() * 3) : 1 + Math.floor(rnd() * 2);
      for (let i = 0; i < n; i++) {
        const s = rr(2, total - 1), sd = o.area === 'coastal' ? Math.sign(turn) || 1 : (rnd() < 0.5 ? -1 : 1);
        const r = rr(0.4, 1.1), lat = sd * rr(1.8 + r, 4.5 + r);
        land.push(island(s, lat, r, o.seed + 10 + i));
        if (rnd() < 0.6) { const p = at(s, lat - sd * (r + 0.5)); buoys.push({ x: p[0], y: p[1], type: sd > 0 ? 'lat-s' : 'lat-p', name: (sd > 0 ? 'G' : 'R') + (i + 1) }); }
      }
    }
    // turn buoy (with racon) on the outside of the bend
    const tb = at(lens[0] + 0.01, Math.sign(turn) * 0.6);
    buoys.push({ x: tb[0], y: tb[1], type: 'card', name: pick(['MORROW', 'ALDER', 'SKERRY', 'LEDGE', 'OUTER']) + ' SW', racon: o.racon ? pick(RACONS) : undefined });
    const onLand = (x, y) => land.some((p) => R.pointInPoly(x, y, p.pts) || R.landDist({ land: [{ pts: p.pts, box: R.polyBox(p.pts) }] }, x, y) < 0.4);

    // traffic
    const ships = [];
    const used = new Set();
    const nm = () => { let n; do n = pick(NAMES); while (used.has(n) && used.size < NAMES.length); used.add(n); return n; };
    const bigTypes = ['Tanker', 'Cargo', 'Container', 'Bulk carrier', 'Passenger', 'Ferry'];
    const mk = (pos, c, s, type, aisP) => {
      if (onLand(pos[0], pos[1])) return null;
      const ais = rnd() < (aisP == null ? o.ais : aisP);
      const sh = { x: +pos[0].toFixed(3), y: +pos[1].toFixed(3), hdg: Math.round(R.w360(c)), spd: +s.toFixed(1), type, name: ais ? nm() : 'TARGET ' + String.fromCharCode(65 + ships.length), ais, dest: pick(PLACES), act: bigTypes.includes(type) ? pick(['rules', 'rules', 'rules', 'late', 'none']) : 'none' };
      if (type === 'Fishing') sh.name = ais ? 'FV ' + nm() : 'FISHING ' + String.fromCharCode(65 + ships.length);
      ships.push(sh); return sh;
    };
    const ownS = { x: 0, y: 0, hdg: H, spd };
    const cpaPos = (c, s, cpa, t, sd) => R.placeForCPA(ownS, c, s, cpa, t, sd);
    let focus = o.focus === 'random' ? pick(['head-on', 'crossing', 'stand-on', 'overtaking', 'multi']) : o.focus;
    let key = null, expect = null, v = 0;
    for (let k = 0; k < 10 && !key; k++) {
      if (focus === 'head-on') { const c = H + 180 + rr(-4, 4); key = mk(cpaPos(c, (v = rr(11, 16)), rr(0, 0.25), rr(16, 22), rnd() < 0.5 ? 1 : -1), c, v, pick(bigTypes), 0.9); }
      if (focus === 'crossing') { const c = H - rr(70, 110); key = mk(cpaPos(c, (v = rr(10, 15)), rr(0, 0.3), rr(16, 22), 1), c, v, pick(bigTypes), 0.9); }
      if (focus === 'stand-on') { const c = H + rr(70, 110); key = mk(cpaPos(c, (v = rr(10, 15)), rr(0, 0.2), rr(16, 22), -1), c, v, pick(bigTypes), 0.9); }
      if (focus === 'overtaking') { const c = H + rr(-5, 5); const p = R.pol(H + rr(-4, 4), rr(2.5, 3.5)); key = mk(p, c, spd * rr(0.45, 0.65), pick(bigTypes), 0.9); }
    }
    if (key) expect = { rule: { 'head-on': 14, crossing: 15, 'stand-on': 17, overtaking: 13 }[focus], ship: key.name };
    if (expect && (focus === 'head-on' || focus === 'crossing')) expect.turn = 'stbd';
    if (expect && focus === 'crossing') expect.noAhead = true;
    if (expect && focus === 'stand-on') expect.notPort = true;
    if (o.vis === 'fog') expect = { rule: 19, noPortForward: true };
    // background traffic
    const want = Math.max(0, o.traffic - ships.length);
    for (let i = 0; i < want * 3 && ships.length < o.traffic; i++) {
      const kind = rnd();
      if (kind < 0.35) { // opposing traffic along the route
        const s = rr(4, total), p = at(s, rr(-1.6, 1.6) + (rnd() < 0.5 ? 1 : -1) * 0.9);
        const leg = s > lens[0] ? 1 : 0; const c = (leg ? H + turn : H) + 180 + rr(-6, 6);
        mk(p, c, rr(9, 17), pick(bigTypes));
      } else if (kind < 0.55) { // same-direction traffic ahead or astern
        const s = rr(-2, total * 0.6), p = at(s, rr(-1.2, 1.2));
        if (Math.hypot(p[0], p[1]) < 1.2) continue;
        mk(p, H + rr(-5, 5), rr(8, 18), pick(bigTypes));
      } else if (kind < 0.8) { // crossing traffic
        const c = H + (rnd() < 0.5 ? 1 : -1) * rr(60, 120);
        mk(cpaPos(c, (v = rr(8, 15)), rr(0.3, 2.5), rr(12, 35), rnd() < 0.5 ? 1 : -1), c, v, pick(bigTypes));
      } else { // small craft, usually without AIS
        const p = at(rr(1, total), (rnd() < 0.5 ? 1 : -1) * rr(1, 3));
        mk(p, rr(0, 360), rr(2, 7), pick(['Fishing', 'Fishing', 'Sailing', 'Pleasure craft', 'Tug']), 0.25);
      }
    }
    if (focus === 'multi' || o.vis === 'fog') {
      for (let i = 0; i < 2; i++) { const c = H + 180 + rr(-60, 60); mk(cpaPos(c, (v = rr(9, 15)), rr(0.2, 0.9), rr(14, 26), rnd() < 0.5 ? 1 : -1), c, v, pick(bigTypes)); }
    }
    const rain = [];
    if (o.rain) { const p = at(rr(4, total - 2), rr(-2, 2)); const [vx, vy] = R.vel(rr(0, 360), rr(2, 8)); rain.push({ x: p[0], y: p[1], r: rr(1, 2.2), i: rr(0.6, 1), vx, vy }); }

    const fog = o.vis === 'fog';
    const ruleText = fog ? 'Restricted visibility — Rule 19 applies to every vessel detected by radar alone.' : { 'head-on': 'A head-on situation develops (Rule 14).', crossing: 'A crossing situation in which you are the give-way vessel (Rule 15).', 'stand-on': 'A crossing situation in which you are the stand-on vessel (Rule 17).', overtaking: 'You are overtaking a slower vessel (Rule 13).', multi: 'A multi-ship encounter: plan one action that clears them all.' }[focus];
    const areaText = { open: 'open sea', coastal: 'a coastal passage', islands: 'an island passage', strait: 'a narrow strait' }[o.area];
    return {
      id: 'gen-' + o.seed, title: 'Generated: ' + areaText + ' · ' + (fog ? 'fog' : focus), level: 'Generated', cat: 'Generator', gen: o,
      brief: `You are on passage through ${areaText}, ${spd} kn, course ${String(H).padStart(3, '0')}°. Follow the route (orange): alter at the ${buoys[buoys.length - 1].name} buoy${o.racon ? ' (racon "' + buoys[buoys.length - 1].racon + '")' : ''} to ${String(R.w360(H + turn)).padStart(3, '0')}°. ${ruleText} ${o.rain ? 'A rain squall is in the area — use RAIN (FTC).' : ''} ${ships.filter((s) => !s.ais).length} of the ${ships.length} vessels carry no AIS.`,
      objectives: ['Acquire every vessel that comes within 8 NM', 'Keep CPA of 1.0 NM or more', 'Keep 0.8 NM off the land; XTD under 0.5 NM except when avoiding traffic', 'Make the alteration at the turn buoy'],
      grade: { minCpa: 1.0, land: land.length ? 0.8 : 0, route: 0.8, expect }, duration: 40,
      ref: { lat: +(rr(-50, 60)).toFixed(3), lon: +(rr(-60, 140)).toFixed(3) }, time: fog ? '05:40' : pick(['08:10', '10:30', '13:45', '16:20']),
      own, env: { seaState: o.sea, windDir: Math.round(rr(0, 360)), windSpd: Math.round(4 + o.sea * 5 + rr(0, 6)), curDir: Math.round(rr(0, 360)), curSpd: +rr(0, 1.2).toFixed(1), vis: fog ? 'Fog 0.5 NM' : 'Good' },
      land: land.map((p) => ({ h: p.h, pts: p.pts })), buoys, rain, route: o.route ? route : [], ships,
    };
  };

  /* Tutorial steps. Each step: { t: title, d: text, chk: key } — chk is evaluated by the app for a ✓. */
  R.tutorialFor = function (scn) {
    const e = (scn.grade && scn.grade.expect) || {};
    const steps = [
      { t: 'Switch the radar on', d: 'If the screen says STANDBY, press Standby at the top to transmit. The picture builds with each antenna rotation (about 2.5 s).', chk: 'tx' },
      { t: 'Set up the display', d: 'Choose a range scale that shows the whole situation — 6 or 12 NM for collision avoidance in open water, 3 NM or less close to land. Use N UP with TM (true motion) or H UP / C UP with RM. Check GAIN: a light speckle of noise should just be visible. Use SEA (STC) to clear clutter near the centre without losing small targets.', chk: 'range6' },
      { t: 'Acquire the targets', d: 'Click each echo to acquire it as a tracked target (TT). Click AIS triangles to activate them and see their data. Do not rely on AIS alone: some vessels do not transmit it, and an AIS position can be wrong.', chk: 'acq' },
      { t: 'Read CPA and TCPA', d: 'Wait about one minute for the trend and three minutes for a stable vector. Select a target: the data block gives CPA (closest point of approach) and TCPA (time to it). A target turns red when CPA is below CPA LIM inside the TCPA limit. Put EBL1 on a target: if its echo slides along the EBL towards you, the bearing is steady and risk of collision exists (Rule 7(d)).', chk: 'read' },
    ];
    const rule = {
      14: { t: 'Apply Rule 14 — head-on', d: 'You see the other ship ahead or nearly ahead on a reciprocal course: each vessel alters course to STARBOARD so both pass port to port. If in doubt, assume it is head-on (14(c)).' },
      15: { t: 'Apply Rules 15 and 16 — give way', d: 'The other vessel is on your STARBOARD side and the bearing is steady: you are the give-way vessel. Take early and substantial action (Rule 16) and avoid crossing ahead of her (Rule 15). The usual answer is a bold alteration to starboard so you pass astern, or a reduction in speed.' },
      17: { t: 'Apply Rule 17 — stand on', d: 'She is on your PORT side: you are the stand-on vessel and must keep course and speed (17(a)(i)). Monitor her. If it becomes apparent she is not acting, you may act (17(a)(ii)) — but do not alter to port for a vessel on your port side (17(c)). When collision cannot be avoided by her action alone, you must act (17(b)).' },
      13: { t: 'Apply Rule 13 — overtaking', d: 'You approach from more than 22.5° abaft her beam, so you are overtaking and must keep out of her way until finally past and clear. Choose a side with sea room, pass wide, and do not cut back across her bow.' },
      19: { t: 'Apply Rule 19 — restricted visibility', d: 'There is no stand-on or give-way vessel in fog. For a vessel detected by radar alone that is forward of your beam, avoid altering to PORT (except for a vessel being overtaken). For a vessel abeam or abaft the beam, avoid altering TOWARDS her. Proceed at safe speed and reduce speed if a close-quarters situation cannot be avoided (19(e)).' },
      10: { t: 'Apply Rule 10 — crossing a TSS', d: 'Cross a traffic lane on a HEADING as nearly as practicable at right angles to the general direction of traffic flow — your heading, not your track, matters (10(c)). You are not given priority by the scheme: Section II rules still apply with the ships in the lanes.' },
    }[e.rule];
    if (rule) steps.push(rule);
    else if (scn.sart && scn.sart.length) steps.push({ t: 'Find the SART', d: 'A radar SART answers X-band radar only. It shows as 12 dots in a line outward from its position; the nearest dot is the SART. Switch to X-band, keep gain up a little and SEA low enough not to suppress it.' });
    else if (scn.route && scn.route.length) steps.push({ t: 'Set up parallel indexing', d: 'Open PI lines. Set a line parallel to the planned course at the passing distance off a radar-conspicuous point (positive offset = starboard). While the coast echo stays on the PI line you are on track.', chk: 'pi' });
    steps.push(
      { t: 'Plan the action with a trial manoeuvre', d: 'Press Trial, enter the course (or speed) you intend, and read T-CPA in the target data. Increase the alteration until every target passes at or beyond the required CPA. An alteration of course alone is often best when there is sea room (Rule 8(c)); make it large enough to be readily apparent — 30° or more (Rule 8(b)).', chk: 'trial' },
      { t: 'Execute the manoeuvre', d: 'In AUTO, change the set course with the +/− buttons or the ← → keys (Shift = 10°). In HAND use the wheel or helm buttons. Turn the trial OFF once you have made the alteration. Use the engine telegraph if speed must be reduced (↑ ↓ keys).', chk: 'alter' },
      { t: 'Check that the action works', d: 'Rule 8(d): check the effectiveness of your action until the other vessel is finally past and clear. The CPA should now read at or above the limit, and the echo should move off your EBL. Keep watching the other targets — your new course can create a new risk.', chk: 'clear' },
      { t: 'Resume course and debrief', d: 'When the target is past and clear (TCPA negative and range opening), return to your route. Press "Finish & debrief" to see your score, CPAs achieved and COLREG checks.', chk: 'debrief' },
    );
    if (scn.rain && scn.rain.length) steps.splice(2, 0, { t: 'Deal with the rain squall', d: 'Rain clutter can hide targets. Use RAIN (FTC) to break up the rain echoes; on many radars S-band is far better in rain. Watch for targets inside or behind the squall — X-band energy is absorbed by heavy rain.', chk: 'ftc' });
    return steps;
  };
})();
