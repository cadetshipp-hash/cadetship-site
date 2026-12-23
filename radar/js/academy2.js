/* XSDAR — Radar Academy, part two. Tutorials play on the radar and explain what it means; "at sea" lessons put the controls to work.
   step.run(a) acts on the radar when the step opens; step.chk(a) is what the student must do. */
(function () {
  'use strict';
  const R = window.R, P = R.pol, D = (a, s) => Math.hypot(s.x - a.w.own.x, s.y - a.w.own.y);
  const base = (x) => Object.assign({ ref: { lat: 50.2, lon: -5.6 }, time: '10:00', own: { x: 0, y: 0, hdg: 0, spd: 12, mode: 'AUTO' }, env: { seaState: 1, windDir: 0, windSpd: 6, vis: 'Good' }, ships: [], duration: 0, objectives: [] }, x);
  const O = { x: 0, y: 0, hdg: 0, spd: 12 };
  const S = (b, r, c, s, n, m) => { const [x, y] = P(b, r); return Object.assign({ x, y, hdg: c, spd: s, name: n, type: 'Cargo', ais: false }, m); };
  const C = (c, s, cpa, t, side, n, m, own) => { const [x, y] = R.placeForCPA(own || O, c, s, cpa, t, side); return Object.assign({ x, y, hdg: c, spd: s, name: n, type: 'Cargo', ais: false }, m); };
  const buoy = (b, r, n, m) => { const [x, y] = P(b, r); return Object.assign({ x, y, name: n, type: 'card' }, m); };
  const land = (pts, seed, h) => ({ h: h || 110, pts: R.roughen(pts, 5, 0.36, seed) });
  const live = (a) => a.trk.tts.filter((t) => !t.lost), ship = (a, n) => a.w.ships.find((s) => s.name === n) || a.w.buoys.find((b) => b.name === n), has = (a, n) => live(a).find((t) => t.oid === (ship(a, n) || {}).id), ready = (a, n) => (has(a, n) || {}).ready;
  const take = (a, ...n) => { for (const q of n) { const s = ship(a, q); if (s && !has(a, q)) { const p = a.trk.shown(s); a.trk.acquireAt(p.x, p.y); } } };
  const pickT = (a, n) => { const t = has(a, n); if (t) a.trk.select('tt:' + t.num); }, tru = (a, n) => { const s = ship(a, n), o = a.w.own; return [R.brg(s.x - o.x, s.y - o.y), D(a, s)]; };
  const ebl = (a, i, n) => { const E = a.st.ebl[i]; return E.on && Math.abs(R.w180(E.brg + (E.rel ? a.w.sensors().hdg : 0) - tru(a, n)[0])) < 1.2; }, vrm = (a, i, n) => a.st.vrm[i].on && Math.abs(a.st.vrm[i].rng - tru(a, n)[1]) < 0.09;
  const mk = (a, i, b, r) => { if (b != null) Object.assign(a.st.ebl[i], { on: true, rel: false, brg: +R.w360(b).toFixed(1) }); if (r != null) Object.assign(a.st.vrm[i], { on: true, rng: +r.toFixed(2) }); };
  const hdgIn = (a, lo, hi) => { const d = R.w180(a.w.own.hdg); return d >= lo && d <= hi; }, clear = (a, n) => { const s = ship(a, n), o = a.w.own, v = R.CR.see({ x: o.x, y: o.y, hdg: o.hdg, spd: o.stw }, s); return v.tcpa < 0; };
  const T0 = { tx: true, rangeIdx: 7, trails: 'OFF', orient: 'NUP', motion: 'RM', vecMode: 'T', ppInt: 0 };

  /* ================= tutorials: watch and understand ================= */
  const hw = (a, f) => { a.w.apply({ op: 'fault', props: Object.assign({ radarFail: false, magnetron: 1, trCell: false, scanStop: false, freeze: false, gyroFail: false }, f) }); if (!(f && f.gyroFail)) a.st.orient = 'NUP'; };
  R.TUTORIALS = [
    { id: 't-tour', n: 'A tour of the screen', sum: 'What each part of the display is for.',
      scn: () => R.scenarioById('kestrel-bay'), st: { tx: true, rangeIdx: 7, offX: 0.44, offY: -0.34, trails: 'T' },
      steps: [
        { t: 'The picture', d: 'The large round screen is the PPI, the plan position indicator. You are at the point where the lines meet. Yellow is what the radar sees now: coast, ships, buoys. Blue is where echoes have been.' },
        { t: 'Range', d: 'This box is the distance from the centre of the screen to its edge. <b>In</b> and <b>Out</b> change it. Everything you judge by eye depends on it, so look here first.', hl: '.rng' },
        { t: 'How the picture is laid out', d: '<b>RM</b> or TM: does your ship stay still on the screen, or move? <b>N UP</b>: which way is up. <b>GND</b>: are speeds measured over the ground or through the water? The next tutorials show why each one matters.', hl: '[data-a="motion"]' },
        { t: 'Cleaning the picture', d: '<b>Gain</b> sets how weak an echo may be and still show. <b>Sea</b> takes away waves close to you. <b>Rain</b> thins out showers. Each can also hide a small boat.', hl: '[data-bar="gain"]' },
        { t: 'Measuring', d: '<b>EBL</b> gives a bearing, <b>VRM</b> a range. There are two of each. The first is orange on the screen, the second white.', hl: '[data-a="ebl0"]' },
        { t: 'Targets', d: 'When you click an echo the radar follows it and works out its course, speed and how close it will pass. The answer appears here.', hl: '#tb0', run: (a) => { take(a, 'CORAL BAY'); pickT(a, 'CORAL BAY'); a.ffwd(80); } },
        { t: 'Your own ship', d: 'Heading from the gyro, speed through the water from the log, course and speed over the ground from GPS. If one of these is wrong, much of what the radar tells you is wrong too.', hl: '.own' },
        { t: 'Alarms', d: 'Orange counts alarms, yellow counts warnings. The line above says what the newest one is. Look at the cause first, then press <b>ACK</b>.', hl: '.cnt' },
        { t: 'Working space', d: 'Here you can keep a second radar picture on another range, steer the ship, or take exercises and questions. The strip below it steers at any time.', hl: '.bar2' },
      ] },
    { id: 't-echo', n: 'How an echo is made', sum: 'Pulses, the beam, and why a buoy looks like a bar.',
      scn: () => base({ title: 'Tutorial: how an echo is made', own: { x: 0, y: 0, hdg: 0, spd: 2, mode: 'AUTO' }, buoys: [buoy(60, 1.2, 'BUOY')], ships: [S(60, 5, 330, 0, 'SHIP', { len: 200, status: 'At anchor' }), S(60, 9.5, 330, 0, 'FAR SHIP', { len: 200, h: 45, status: 'At anchor' })], land: [land([[-9, 4], [-6, 5], [-4, 4.4], [-3.4, 6.4], [-4.6, 9.6], [-9, 10]], 7, 170)] }), st: T0,
      steps: [
        { fig: 'pulse', t: 'Range is time', d: 'The antenna sends a short pulse and listens. An echo from one mile away comes back after about 12 millionths of a second. The radar turns that time into distance along the line the antenna is pointing.' },
        { fig: 'beamw', t: 'Bearing is where the antenna points', d: 'The beam is about one degree wide. A target shows for as long as any part of the beam touches it, so every echo is drawn about a degree wider than the thing itself.' },
        { t: 'The same beam, wider in miles', d: 'Two ships of the same size lie in line to the north-east, at 5 and 9.5 miles. The farther echo is wider, because one degree covers more sea out there. <b>An echo\'s size does not tell you the size of the ship.</b>' },
        { fig: 'plen', t: 'Pulse length', d: 'Now the pulse is <b>long</b>. Echoes get thicker in range, weak targets show better, but two targets close behind one another run together.', run: (a) => { a.st.rangeIdx = 4; a.st.pulse = 'LP'; }, hl: '[data-a="pulse"]' },
        { t: 'Short pulse', d: 'Now it is <b>short</b>. The buoy at 1.2 miles becomes a fine mark. AUTO chooses for you: short on short ranges, long on long ones.', run: (a) => { a.st.rangeIdx = 4; a.st.pulse = 'SP'; }, hl: '[data-a="pulse"]' },
        { fig: 'horiz', t: 'Shadows', d: 'Back on 12 miles. Look at the land to the north-west. Radar sees the slopes that face you. Behind a ridge it sees nothing, so valleys and low ground are black. The far coast of an island is usually missing.', run: (a) => { a.st.rangeIdx = 7; a.st.pulse = 'AUTO'; } },
        { t: 'What to remember', d: 'Measure range to the <b>near edge</b> of an echo and bearing through its <b>middle</b>. For land, trust steep points, not beaches.' },
      ] },
    { id: 't-inside', n: 'Inside the radar', sum: 'Follow a pulse through the set, then watch each part fail.',
      scn: () => R.scenarioById('kestrel-bay'), st: { tx: true, rangeIdx: 6, trails: 'T' },
      steps: [
        { fig: 'h-chain', t: 'One pulse, start to finish', d: 'A clock tick, a burst of power, a pulse up to the antenna and out. A faint echo comes back down, is amplified and cleaned, and is painted here. This happens hundreds or thousands of times a second.', run: (a) => hw(a) },
        { fig: 'h-mag', t: 'The transmitter gets old', d: 'The magnetron has lost most of its power. The coast is still there, so the picture looks normal. The weak echoes are the ones that go. Only the performance monitor tells you.', run: (a) => hw(a, { magnetron: 0.3 }) },
        { fig: 'h-tr', t: 'The switch is slow', d: 'The receiver opens too late, so nothing shows close to the ship. An empty ring here is not a clear sea. Check it against a buoy or a boat that you can see.', run: (a) => hw(a, { trCell: true }) },
        { fig: 'h-scan', t: 'The antenna stops', d: 'The beam now looks in one direction only. Everything else on the screen is old. The set gives an alarm. Use the other radar, and isolate the scanner before anyone goes aloft.', run: (a) => { hw(a, { scanStop: true }); a.ffwd(20); } },
        { fig: 'h-proc', t: 'The picture freezes', d: 'This is the most dangerous one: it looks perfect. The clock and your heading go on, but no echo moves. Make it a habit to see that the sweep turns and the echoes change.', run: (a) => { hw(a, { freeze: true }); a.ffwd(30); } },
        { fig: 'h-sens', t: 'The gyro fails', d: 'The echoes are good, but the radar no longer knows where north is. It falls back to head-up. Tracking and true bearings are lost until the heading is back.', run: (a) => hw(a, { gyroFail: true }) },
        { fig: 'h-pm', t: 'All repaired', d: 'Weak, missing, old or turned: each kind of wrong picture points to one part. Open <b>Inside the radar</b> from the Menu or the Academy to break the parts yourself and to change pulse, antenna and band.', run: (a) => hw(a) },
      ] },
    { id: 't-relative', n: 'Relative motion', sum: 'Why a buoy moves and a collision looks calm.',
      scn: () => base({ title: 'Tutorial: relative motion', ships: [C(270, 12, 0, 26, 1, 'COLLIDER'), S(330, 3, 0, 12, 'COMPANION')], buoys: [buoy(20, 5.2, 'BUOY', { rcs: 40 })] }), st: Object.assign({}, T0, { rangeIdx: 6, trails: 'R', trailMin: 12 }),
      steps: [
        { fig: 'motion', t: 'You are the fixed point', d: 'In relative motion your own ship stays in the middle, and everything else moves as you would see it from the deck. The blue trails now show movement <b>relative to you</b>.' },
        { t: 'Something that is not moving', d: 'Watch the buoy ahead. It is fixed to the seabed, yet it slides down the screen at 12 knots: your own speed, reversed.', run: (a) => a.ffwd(300) },
        { t: 'Something moving with you', d: 'The ship on your port bow has hardly any trail. She steers the same course at the same speed as you. On this screen she seems stopped. <b>A short relative trail does not mean a stopped ship.</b>', run: (a) => a.ffwd(180) },
        { fig: 'steady', t: 'The one that matters', d: 'The third ship comes from the starboard bow, straight along a line towards the centre. Her bearing does not change. If nobody acts, she and you meet. <b>Constant bearing, closing range: risk of collision</b> (Rule 7(d)).', run: (a) => { mk(a, 0, tru(a, 'COLLIDER')[0]); a.ffwd(240); } },
        { t: 'Now in true motion', d: 'The same scene in true motion with true trails. The buoy is still, your ship moves, and you see what each ship is really doing. Use true motion to understand, and relative motion to find danger.', run: (a) => { a.st.motion = 'TM'; a.st.trails = 'T'; a.ffwd(120); }, hl: '[data-a="motion"]' },
      ] },
    { id: 't-cpa', n: 'What CPA, TCPA, BCR and BCT mean', sum: 'Four numbers that decide what you do.',
      scn: () => base({ title: 'Tutorial: CPA', ships: [C(260, 13, 0.6, 22, 1, 'TARGET'), C(275, 14, 1.4, 20, -1, 'SECOND')] }), st: Object.assign({}, T0, { rangeIdx: 7, vecMode: 'R', vecMin: 12 }),
      steps: [
        { t: 'Follow a target', d: 'I have acquired the ship to the north-east and run on three minutes, so the tracker has steady data.', run: (a) => { take(a, 'TARGET', 'SECOND'); a.ffwd(190); pickT(a, 'TARGET'); } },
        { fig: 'cpa', t: 'CPA', d: '<b>Closest point of approach</b>: how near she will pass if nobody alters. Follow her relative vector past the centre: the shortest distance from you to that line is the CPA.', hl: '#tb0', run: (a) => pickT(a, 'TARGET') },
        { fig: 'tcpa', t: 'TCPA', d: '<b>Time to closest point</b>: how long you have. Below zero, she is already past. A small CPA far ahead in time gives you room to act early. That is the time to use.', hl: '#tb0' },
        { fig: 'bcr', t: 'BCR and BCT', d: '<b>Bow crossing range and time</b>: how far ahead of you she cuts your heading line, and when. A dash means she will not cross ahead. A ship with a fair CPA that crosses close ahead still leaves you nowhere to go.', hl: '#tb0' },
        { fig: 'limits', t: 'The limits', d: 'You decide what is too close. When CPA <b>and</b> TCPA are both inside these limits the target turns red. I have set 2 miles and 30 minutes. Both ships are now dangerous by that measure.', hl: '[data-a="cpaLim"]', run: (a) => { a.st.cpaLim = 2; a.st.tcpaLim = 30; } },
        { t: 'How far to trust them', d: 'Even good tracking may be 0.3 miles out in CPA. A displayed 0.3 may be a collision. The numbers also assume that both ships hold course and speed: after any alteration, wait for them to settle.' },
      ] },
    { id: 't-vectors', n: 'True, relative, sea and ground', sum: 'One scene, four sets of vectors, and when to use each.',
      scn: () => base({ title: 'Tutorial: vectors', env: { seaState: 1, windDir: 0, windSpd: 6, curDir: 90, curSpd: 3, vis: 'Good' }, ships: [C(200, 9, 0.2, 24, 1, 'MEETING')], buoys: [buoy(330, 3, 'BUOY', { rcs: 40 })] }), st: Object.assign({}, T0, { rangeIdx: 6, vecMin: 12, stab: 'SEA' }),
      steps: [
        { t: 'The scene', d: 'You steer north at 12 knots. A 3-knot current sets everything east. A ship approaches from ahead. I have tracked her and a fixed buoy.', run: (a) => { take(a, 'MEETING', 'BUOY'); a.ffwd(190); } },
        { fig: 'aspect', t: 'True vectors, sea stabilised', d: 'Each vector shows a ship\'s heading and speed <b>through the water</b>. This is the picture you would see from the wing of the bridge: her vector lies along her keel. Use it to judge aspect, and so which rule applies.', run: (a) => { a.st.vecMode = 'T'; a.st.stab = 'SEA'; }, hl: '[data-a="stab"]' },
        { fig: 'stabs', t: 'True vectors, ground stabilised', d: 'Now they show movement <b>over the ground</b>. Both ships lean east with the current. Her vector no longer shows where her bow points. The buoy has lost its vector: it is fixed. Use this for navigation, not to decide who gives way.', run: (a) => { a.st.stab = 'GND'; }, hl: '[data-a="stab"]' },
        { fig: 'vrel', t: 'Relative vectors', d: 'Now one question only: who comes close? Her vector runs almost through the centre. Stabilisation makes no difference here, because the current moves you both.', run: (a) => { a.st.vecMode = 'R'; }, hl: '[data-a="vecMode"]' },
        { t: 'The habit', d: '<b>Relative</b> to find the danger. <b>True, sea stabilised</b> to decide the rule. Relative again to check that your action works. Switch back and forth all watch long.' },
      ] },
    { id: 't-clutter', n: 'Clutter, and what you lose with it', sum: 'Watch gain, sea and rain being set, and overset.',
      scn: () => base({ title: 'Tutorial: clutter', env: { seaState: 5, windDir: 315, windSpd: 30, vis: 'Good' }, rain: [{ x: 1.9, y: 1.2, r: 0.75, i: 0.9 }], ships: [S(330, 1.2, 90, 3, 'SMALL BOAT', { type: 'Fishing', rcs: 30, h: 4 }), S(57, 2.3, 200, 5, 'IN THE RAIN', { type: 'Fishing', rcs: 60, h: 5 })] }), st: Object.assign({}, T0, { rangeIdx: 5, autoSea: false, sea: 0, rain: 0, gain: 74 }),
      steps: [
        { t: 'Nothing set', d: 'Force 7 from the north-west. The waves on that side face you, so the clutter is thickest upwind. A fishing boat is in there, 1.2 miles off your port bow. You cannot see her.' },
        { fig: 'sea', t: 'Sea, just right', d: 'I am turning <b>Sea</b> up slowly. The solid patch breaks into specks and one mark stays in the same place on every sweep. That is the boat. <b>Real targets stay; waves come and go.</b>', run: (a) => a.glide('sea', 52, 3), hl: '[data-bar="sea"]' },
        { t: 'Sea, too much', d: 'Now it is almost fully up. A beautifully clean screen, and the boat has gone. Most people like this picture. It is the dangerous one.', run: (a) => a.glide('sea', 98, 3), hl: '[data-bar="sea"]' },
        { fig: 'rain', t: 'Rain', d: 'Sea is back where it should be. The patch to the north-east is a shower with a boat inside. As <b>Rain</b> comes up, only sharp edges stay and the boat stands out.', run: (a) => { a.st.sea = 52; a.glide('rain', 60, 3); }, hl: '[data-bar="rain"]' },
        { t: 'The better cure', d: 'Rain off again, and <b>S-band</b> on. Waves of 10 cm pass through rain that stops 3 cm waves. Two radars on different bands see more than either alone.', run: (a) => { a.st.rain = 0; a.st.band = 'S'; }, hl: '[data-a="band"]' },
        { fig: 'gain', t: 'Never clean up with gain', d: 'Watch what happens if you turn <b>Gain</b> down instead: the clutter goes, and so does every weak echo at every range. Set gain for a light speckle and leave it there.', run: (a) => { a.st.band = 'X'; a.glide('gain', 35, 3); }, hl: '[data-bar="gain"]' },
      ] },
    { id: 't-giveway', n: 'A crossing, from first echo to past and clear', sum: 'The whole job, done once at your pace.',
      scn: () => base({ title: 'Tutorial: giving way', ships: [C(275, 14, 0.15, 30, 1, 'CROSSING', { len: 220 }), C(190, 11, 2.6, 40, 1, 'OTHER')] }), st: Object.assign({}, T0, { rangeIdx: 8, cpaLim: 1.5 }),
      steps: [
        { t: 'Look far', d: 'You begin on 24 miles, and there she is on the starboard bow. Rule 7(b) asks for long-range scanning, to get early warning.', hl: '.rng' },
        { t: 'Come in and acquire', d: 'Twelve miles now, and both ships are being tracked. Nothing is decided until the data is steady.', run: (a) => { a.st.rangeIdx = 7; take(a, 'CROSSING', 'OTHER'); a.ffwd(190); pickT(a, 'CROSSING'); } },
        { t: 'Is there risk?', d: 'Relative vectors: hers comes to the centre. CPA is under a quarter of a mile. The other ship passes well clear. <b>Yes, there is risk.</b>', run: (a) => { a.st.vecMode = 'R'; a.st.vecMin = 15; pickT(a, 'CROSSING'); } },
        { fig: 'cross', t: 'Which rule?', d: 'True vectors, sea stabilised. You see her port side and she is on your starboard bow: crossing. <b>Rule 15: you give way</b>, and avoid crossing ahead of her.', run: (a) => { a.st.vecMode = 'T'; a.st.stab = 'SEA'; } },
        { fig: 'trial', t: 'Try it first', d: 'A trial of 50° to starboard. The orange line is the path your ship will really take. Look at T-CPA: she clears by more than a mile and a half. The other ship must be checked as well.', run: (a) => { Object.assign(a.st.trial, { on: true, c: 50, s: 12, delay: 0, t0: null }); pickT(a, 'OTHER'); pickT(a, 'CROSSING'); }, hl: '#tb0' },
        { t: 'Do it', d: 'Course 050°, in one bold alteration. She sees your aspect change at once. In sight of her you would also sound one short blast (Rule 34).', run: (a) => { a.st.trial.on = false; a.w.apply({ op: 'course', v: 50 }); a.ffwd(420); } },
        { t: 'Check it is working', d: 'Rule 8(d): watch until she is past and clear. Relative vectors again: hers now goes wide of the centre.', run: (a) => { a.st.vecMode = 'R'; a.ffwd(420); } },
        { t: 'Back to your course', d: 'Her TCPA has gone negative and the range is opening. Only now do you come back to north.', run: (a) => { a.w.apply({ op: 'course', v: 0 }); a.ffwd(400); } },
      ] },
    { id: 't-fog', n: 'Radar in fog', sum: 'Rule 19, step by step.',
      scn: () => base({ title: 'Tutorial: fog', env: { seaState: 1, windDir: 0, windSpd: 4, vis: 'Fog 0.5 NM' }, own: { x: 0, y: 0, hdg: 0, spd: 9, mode: 'AUTO' }, ships: [C(165, 9, 0.2, 30, 1, 'AHEAD', {}, { x: 0, y: 0, hdg: 0, spd: 9 }), C(330, 14, 0.4, 30, 1, 'QUARTER', {}, { x: 0, y: 0, hdg: 0, spd: 9 })] }), st: Object.assign({}, T0, { stab: 'SEA' }),
      steps: [
        { t: 'Before anything', d: 'Fog. You have already come down to a safe speed, sounded one prolonged blast every two minutes, posted a lookout, called the Master and switched on the lights. The radar is one part of the watch.' },
        { fig: 'fog', t: 'Nobody stands on', d: 'The ships below are known by radar alone. Rules 12 to 18 are for vessels in sight of one another. Here only <b>Rule 19</b> applies, and it applies to all of you.', run: (a) => { take(a, 'AHEAD', 'QUARTER'); a.ffwd(190); } },
        { t: 'Who comes close?', d: 'Relative vectors. One ship forward of your beam, one coming up from your starboard quarter. Both will pass within half a mile: a close-quarters situation is developing.', run: (a) => { a.st.vecMode = 'R'; a.st.vecMin = 15; pickT(a, 'AHEAD'); } },
        { t: 'The two things to avoid', d: 'For a vessel <b>forward of the beam</b>: avoid altering to port, unless you are overtaking her. For a vessel <b>abeam or abaft the beam</b>: avoid altering towards her. With one on the starboard quarter, starboard is no longer simple.' },
        { t: 'Try a large turn', d: 'A small turn would not show on their radar. This trial is 80° to starboard. Look at both T-CPAs. If one is worse, a reduction of speed may be the better answer.', run: (a) => Object.assign(a.st.trial, { on: true, c: 80, s: 9, delay: 0, t0: null }), hl: '#tb0' },
        { t: 'Slowing down instead', d: 'This trial keeps the course and takes the way off. A stopped ship is slow to show on radar, but it buys time. Rule 19(e) tells you to come down to steerage way, or stop, if you hear a fog signal ahead or cannot avoid a close-quarters situation.', run: (a) => Object.assign(a.st.trial, { on: true, c: 0, s: 2, delay: 0, t0: null }), hl: '#tb0' },
      ] },
    { id: 't-coast', n: 'Finding your way by radar', sum: 'Ranges, bearings and an index line, without GPS.',
      scn: () => base({ title: 'Tutorial: coastal radar', own: { x: 0, y: 0, hdg: 0, spd: 12, mode: 'AUTO' }, env: { seaState: 1, windDir: 0, windSpd: 6, curDir: 270, curSpd: 1.5, vis: 'Good' }, land: [land([[2.6, -4], [2.4, 1], [2.1, 2.4], [1.7, 3.2], [2.4, 4], [2.7, 7], [3, 12], [9, 12], [9, -4]], 12, 140)], route: [[0, -2], [0, 12]] }), st: Object.assign({}, T0, { rangeIdx: 6 }),
      steps: [
        { t: 'Choose a point', d: 'You run north along a coast to starboard. The bump on the coast ahead is a steep headland. Steep, narrow points give the best echoes. A beach gives a poor one, farther inland than the water\'s edge.' },
        { fig: 'fix', t: 'Position by range and bearing', d: 'VRM on its near edge, EBL through its tip. On the chart, that range and bearing from the headland is your position. Ranges are more accurate than bearings: three ranges are better still.', run: (a) => mk(a, 0, R.brg(1.75 - a.w.own.x, 3.2 - a.w.own.y), Math.hypot(1.75 - a.w.own.x, 3.2 - a.w.own.y) - 0.05), hl: '[data-a="vrm0"]' },
        { fig: 'pi', t: 'Set an index line', d: 'The plan is to pass the headland 1.7 miles off. I have drawn a line parallel to the track, 1.7 miles to starboard. On track, the tip of the headland will slide down this line.', run: (a) => { a.st.ebl[0].on = a.st.vrm[0].on = false; Object.assign(a.st.pi[0], { on: true, brg: 0, off: 1.7 }); }, hl: '[data-a="pi"]' },
        { t: 'Watch it', d: 'The current sets you west, off the land. The headland moves <b>outside</b> the line: you are passing wider than planned. You can see this without any plotting and without GPS.', run: (a) => a.ffwd(420) },
        { t: 'Correct', d: 'I steer 010° to come back, and hold a few degrees to starboard against the current. When the headland is on the line again, you are on track.', run: (a) => { a.w.apply({ op: 'course', v: 12 }); a.ffwd(420); } },
      ] },
    { id: 't-limits', n: 'What radar cannot tell you', sum: 'The errors that have caused collisions.',
      scn: () => base({ title: 'Tutorial: limits', own: { x: 0, y: 0, hdg: 0, spd: 12, mode: 'AUTO', blind: [[180, 24, 0.03]] }, ships: [S(182, 2.4, 0, 14, 'HIDDEN'), S(60, 4, 240, 11, 'WRONG AIS', { ais: true, type: 'Ferry', aisOff: [0.9, -0.5] }), S(300, 5, 100, 5, 'WOODEN BOAT', { type: 'Pleasure craft', rcs: 0.4, h: 1.5 })] }), st: Object.assign({}, T0, { rangeIdx: 6, stab: 'SEA' }),
      steps: [
        { t: 'A clear screen is not a clear sea', d: 'There are three vessels near you. Count the echoes.' },
        { fig: 'shadow', t: 'Hidden by your own ship', d: 'One is overtaking you from right astern, inside the shadow of your funnel. I alter 25° to starboard for a look, and there she is.', run: (a) => { a.w.apply({ op: 'course', v: 25 }); a.ffwd(150); } },
        { fig: 'l-target', t: 'Too small to see', d: 'A small wooden boat, 5 miles to the north-west, gives almost nothing back. You may see her with your eyes before the radar does. <b>Radar does not replace the lookout</b> (Rule 5).' },
        { t: 'AIS in the wrong place', d: 'North-east of you there is an echo, and an AIS triangle a mile away from it. It is one ship: her position sensor is wrong. <b>The echo is where she is.</b> The AIS tells you her name.', run: (a) => { a.w.apply({ op: 'course', v: 0 }); take(a, 'WRONG AIS'); a.ffwd(70); } },
        { fig: 'l-delay', t: 'Late news', d: 'The tracker averages over minutes. When a ship alters, her vector is wrong until it catches up. Trails and past positions show the turn first.' },
        { t: 'Scanty information', d: 'Rule 7(c): do not make assumptions on scanty information, especially scanty radar information. If something does not fit, find out why before you act on it.' },
      ] },
  ];

  /* ================= lessons at sea: use it for real ================= */
  const L = [
    { id: 'takeover', n: '20. Taking over the radar watch', sum: 'The checks to make before you say "I have the watch".',
      scn: () => base({ title: 'At sea: taking over', ships: [C(240, 12, 0.6, 28, 1, 'ONE'), S(320, 6, 40, 9, 'TWO')], land: [land([[-10, 9], [-4, 9.6], [3, 9], [10, 10], [10, 15], [-10, 15]], 3)] }), st: { tx: true, rangeIdx: 4, gain: 45, autoSea: false, sea: 85, tuneAuto: false, tune: 25, stab: 'GND', cpaLim: 0.5, tcpaLim: 6 },
      steps: [
        { d: 'The last watch left this radar badly set. Start with the range: 1.5 miles tells you nothing about what is coming. Go to <b>12 NM</b>.', hl: '[data-a="rng+"]', chk: (a) => a.st.rangeIdx === 7 },
        { d: 'The tuning is off, so every echo is weak. Click <b>Tune</b> to let the set tune itself.', hl: '[data-a="auto-tune"]', chk: (a) => a.st.tuneAuto },
        { d: 'Set <b>Gain</b> so that a light speckle just shows, about 70 to 80.', hl: '[data-bar="gain"]', chk: (a) => a.st.gain >= 66 && a.st.gain <= 84 },
        { d: '<b>Sea</b> is at 85 in a calm: small boats near you would vanish. Put it on <b>AUTO</b>.', hl: '[data-a="auto-sea"]', chk: (a) => a.st.autoSea },
        { d: 'For collision avoidance the speed input should be through the water. Set stabilisation to <b>SEA</b>.', hl: '[data-a="stab"]', chk: (a) => a.st.stab === 'SEA' },
        { d: 'The alarm limits are far too tight. Set at least <b>1.0 NM</b> and <b>12 min</b>, or what the Master\'s orders say.', hl: '[data-a="cpaLim"]', chk: (a) => a.st.cpaLim >= 1 && a.st.tcpaLim >= 12 },
        { d: 'Acquire both ships and wait for their vectors. <b>Never take over while the other officer is in the middle of a manoeuvre.</b>', chk: (a) => ready(a, 'ONE') && ready(a, 'TWO') },
      ] },
    { id: 'scan', n: '21. Looking far, looking near', sum: 'Long-range scanning, then working close.',
      scn: () => base({ title: 'At sea: scanning', ships: [S(20, 15, 200, 18, 'FAST SHIP', { len: 300, h: 45 }), S(310, 2.2, 90, 4, 'SMALL', { type: 'Fishing' })] }), st: { tx: true, rangeIdx: 6 },
      steps: [
        { d: 'On 6 NM you see one small echo. Go out to <b>24 NM</b>.', hl: '[data-a="rng+"]', chk: (a) => a.st.rangeIdx === 8 },
        { d: 'A large, fast ship is 15 miles ahead. Together you close at about 30 knots: half an hour. Acquire her now.', chk: (a) => has(a, 'FAST SHIP') },
        { d: 'The small boat has almost vanished on this range. Come in to <b>3 NM</b> and acquire her too.', hl: '[data-a="rng-"]', chk: (a) => a.st.rangeIdx <= 5 && has(a, 'SMALL') },
        { d: 'Make it a habit: far, near, far. You can also keep a second range open in the <b>2nd PPI</b>. Set the main picture to <b>12 NM</b> to finish.', chk: (a) => a.st.rangeIdx === 7 },
      ] },
    { id: 'steady', n: '22. Which one is dangerous?', sum: 'Compare bearings of three ships with the EBL.',
      scn: () => base({ title: 'At sea: steady bearing', ships: [C(280, 13, 0.05, 22, 1, 'A'), C(270, 9, 2.6, 24, -1, 'B'), C(300, 17, 2.4, 22, 1, 'C')] }), st: { tx: true, rangeIdx: 7, ttOn: false, trails: 'OFF' },
      steps: [
        { d: 'Three ships on the starboard bow, and no tracker for now. Put <b>EBL1</b> on the ship at about 7 miles, bearing near 050°.', hl: '[data-a="ebl0"]', chk: (a) => ebl(a, 0, 'A') || ebl(a, 0, 'B') || ebl(a, 0, 'C') },
        { d: 'Speed time up to ×8 (Exercise tab) and watch about five minutes go by. Does her echo stay on the line, or slide off it? Try each ship. Leave <b>EBL1 on the one whose bearing does not change</b>.', chk: (a) => a.w.t > 260 && ebl(a, 0, 'A') },
        { d: 'That is Rule 7(d)(i), done by hand. Now switch the tracker on (<b>AIS</b> tab, TT On), acquire her, and see that CPA agrees.', hl: '[data-a="ttOn"]', chk: (a) => a.st.ttOn && ready(a, 'A') },
      ] },
    { id: 'fix', n: '23. A position from two ranges', sum: 'Fix the ship by radar when GPS cannot be trusted.',
      scn: () => base({ title: 'At sea: radar fix', own: { x: 0, y: 0, hdg: 0, spd: 5, mode: 'AUTO' }, faults: { gpsFail: true }, buoys: [buoy(40, 3.2, 'BEACON', { rcs: 60 }), buoy(310, 4, 'LIGHT', { rcs: 60 })] }), st: { tx: true, rangeIdx: 6, map: true },
      steps: [
        { d: 'GPS has failed. Two charted marks are in range: BEACON to the north-east and LIGHT to the north-west. Set <b>VRM1</b> to the near edge of BEACON.', hl: '[data-a="vrm0"]', chk: (a) => vrm(a, 0, 'BEACON') },
        { d: 'Now <b>VRM2</b> to LIGHT. Take the ranges quickly, one after the other, and note the time.', hl: '[data-a="vrm1"]', chk: (a) => vrm(a, 1, 'LIGHT') },
        { d: 'On the chart, draw each range as an arc from its mark. You are where they cross. They cut at about 90°, which is ideal: below 30° the fix is poor. Check it with one bearing: put <b>EBL1</b> on BEACON.', hl: '[data-a="ebl0"]', chk: (a) => ebl(a, 0, 'BEACON') },
      ] },
    { id: 'altered', n: '24. Someone has altered course', sum: 'Spot another ship\'s manoeuvre early.',
      scn: () => base({ title: 'At sea: who altered?', ships: [Object.assign(C(230, 12, 2.4, 25, 1, 'P'), { sched: [{ at: 330, c: 200 }], rotMax: 30 }), C(150, 11, 2.6, 25, 1, 'Q'), S(280, 5, 60, 8, 'R')] }), st: { tx: true, rangeIdx: 7, ppInt: 0, trails: 'OFF' },
      steps: [
        { d: 'Acquire <b>all three</b> ships.', chk: (a) => live(a).length >= 3 },
        { d: 'Set <b>Past POSN</b> to 1 min. Evenly spaced dots in a line mean a steady course and speed.', hl: '[data-a="ppInt"]', chk: (a) => a.st.ppInt === 60 },
        { d: 'Now run time at ×4 or ×8. One of them alters. Dots that bend, or a vector that swings, give her away. <b>Select</b> the ship that altered.', chk: (a) => a.w.t > 420 && a.trk.sel[0] === 'tt:' + (has(a, 'P') || {}).num },
        { d: 'Her CPA has changed. It was over 2 miles. Wait until the tracker has settled, about three minutes after her turn, before you trust the new figure.', chk: (a) => a.w.t > 600 },
      ] },
    { id: 'speed', n: '25. Giving way by slowing down', sum: 'Use the telegraph when you cannot turn.',
      scn: () => base({ title: 'At sea: reduce speed', own: { x: 0, y: 0, hdg: 0, spd: 14, mode: 'AUTO' }, land: [land([[1.6, -3], [1.5, 2], [1.7, 7], [1.5, 13], [8, 13], [8, -3]], 21, 90)], ships: [C(275, 9, 0.1, 20, 1, 'FERRY', { type: 'Ferry', x: 0, y: 0 }, { x: 0, y: 0, hdg: 0, spd: 14 })].map((s) => Object.assign(s, (() => { const [x, y] = R.placeForCPA({ x: 0, y: 0, hdg: 0, spd: 14 }, 178, 9, 0.1, 14, 1); return { x, y, hdg: 178 }; })())).concat([S(300, 1, 0, 14, 'ABEAM')]) }), st: { tx: true, rangeIdx: 6, vecMode: 'R', cpaLim: 0.5 },
      steps: [
        { d: 'Shoal water close to starboard, and a ship abeam to port steaming with you. A ferry comes down ahead. You have little room to turn. Acquire the <b>ferry</b>.', chk: (a) => ready(a, 'FERRY') },
        { d: 'Open <b>Trial</b>, keep your course and try <b>4 knots</b>. The path allows for how slowly your ship loses way. Slowing alone gains time, not distance off.', hl: '[data-a="trial"]', chk: (a) => a.st.trial.on && a.st.trial.s <= 5 },
        { d: 'Take the way off: <b>STOP</b> on the telegraph. Going from full to half would hardly show on her radar (Rule 8(b)). Switch the trial off as well.', hl: '#lev', chk: (a) => !a.st.trial.on && a.w.own.tele <= 4 },
        { d: 'Watch your speed fall. It takes minutes. Meanwhile the ship abeam draws ahead and gives you room. Run on until you are below <b>8 knots</b>.', chk: (a) => a.w.own.stw < 8 },
        { d: 'A ship with no way on hardly steers. Ring <b>DEAD SLOW AHEAD</b> to give the rudder water, then ease <b>10° to starboard</b>, so that you and the ferry pass port to port. Keep half a mile off the land.', hl: '[data-a="crs"]', chk: (a) => a.w.own.tele >= 5 && hdgIn(a, 4, 25) },
      ] },
    { id: 'fogwatch', n: '26. A watch in fog', sum: 'Guard zone, relative vectors, and one bold alteration.',
      scn: () => base({ title: 'At sea: fog', own: { x: 0, y: 0, hdg: 0, spd: 9, mode: 'AUTO' }, env: { seaState: 1, windDir: 0, windSpd: 4, vis: 'Fog 0.4 NM' }, ships: [C(195, 10, 0.2, 26, 1, 'AHEAD', {}, { x: 0, y: 0, hdg: 0, spd: 9 }), S(75, 6.5, 270, 6, 'LATE', { type: 'Fishing', rcs: 200, h: 7 })] }), st: { tx: true, rangeIdx: 7, cpaLim: 1.5, tcpaLim: 18, stab: 'SEA', az: [{ on: false, r1: 3, r2: 5.5, b1: 270, b2: 90 }, { on: false, r1: 5, r2: 6, b1: 0, b2: 0 }] },
      steps: [
        { d: 'Set a net: switch on acquisition zone <b>AZ 1</b>. It covers 3 to 5.5 miles ahead of the beam.', hl: '[data-a="az0"]', chk: (a) => a.st.az[0].on },
        { d: 'Acquire the ship ahead yourself. The zone is a back-up, never the lookout.', chk: (a) => ready(a, 'AHEAD') },
        { d: 'Change to <b>relative</b> vectors. Hers comes to you: a close-quarters situation is developing.', hl: '[data-a="vecMode"]', chk: (a) => a.st.vecMode === 'R' },
        { d: 'She is forward of your beam and known by radar alone: Rule 19(d). Alter to <b>starboard by 40° or more</b>. In fog your turn shows only on radar, so make it large.', hl: '[data-a="crs"]', chk: (a) => hdgIn(a, 38, 120) },
        { d: 'Run on until she is past and clear.', chk: (a) => clear(a, 'AHEAD') },
      ] },
    { id: 'reftarget', n: '27. Ground speed without GPS', sum: 'Stabilise on a fixed object.',
      scn: () => base({ title: 'At sea: reference target', faults: { gpsFail: true }, env: { seaState: 1, windDir: 0, windSpd: 6, curDir: 90, curSpd: 2.5, vis: 'Good' }, buoys: [buoy(25, 4, 'BEACON', { rcs: 80, h: 8 })], ships: [S(300, 6, 100, 10, 'TRAFFIC')] }), st: { tx: true, rangeIdx: 6, stab: 'SEA' },
      steps: [
        { d: 'GPS is lost, so the radar knows only your speed through the water. A strong current is running, and you cannot see it. Acquire the fixed <b>BEACON</b>.', chk: (a) => has(a, 'BEACON') },
        { d: 'Wait for her vector. A fixed beacon that seems to move at 2.5 knots: that is the current, reversed.', chk: (a) => ready(a, 'BEACON') },
        { d: '<b>Right-click</b> (or press and hold) the beacon and choose <b>Use as reference target</b>. An R appears beside it.', chk: (a) => a.st.refTT && a.st.refTT === (has(a, 'BEACON') || {}).num },
        { d: 'The beacon now stands still and your own vector shows your real track over the ground, set to the east. <b>Use only something you are sure is fixed.</b> A ship at anchor or an unidentified echo would give false courses for every target. Set stabilisation back to <b>SEA</b> for collision avoidance.', hl: '[data-a="stab"]', chk: (a) => a.st.stab === 'SEA' },
      ] },
    { id: 'swap', n: '28. When the tracker makes mistakes', sum: 'Target swap and lost targets.',
      scn: () => base({ title: 'At sea: tracker errors', env: { seaState: 4, windDir: 0, windSpd: 24, vis: 'Good' }, ships: [S(40, 4.2, 270, 10, 'EASTERN', { len: 90, rcs: 6000 }), S(5, 3.23, 90, 10, 'WESTERN', { len: 90, rcs: 6000 }), S(300, 1.9, 120, 5, 'SMALL', { type: 'Fishing', rcs: 25, h: 3 })] }), st: { tx: true, rangeIdx: 6, ppInt: 60, autoSea: false, sea: 40 },
      steps: [
        { d: 'Two ships ahead are about to pass each other very close. Acquire <b>both</b>, and the small boat to the north-west.', chk: (a) => live(a).length >= 3 },
        { d: 'Run on until they have passed. While their echoes touch, the tracker cannot tell one from the other. Vectors may jump, or swap ships. Watch, and do not act on their data until it is steady again.', chk: (a) => a.w.t > 700 },
        { d: 'The small boat comes into the sea clutter near you. Turn <b>Sea</b> up above 90 and see what happens to her track. A LOST TT warning means the <b>echo</b> is lost, not the boat.', hl: '[data-bar="sea"]', chk: (a) => [...a.al.m.keys()].some((k) => k.startsWith('lost:')) || a.trk.tts.some((t) => t.lost) },
        { d: 'Set Sea back to <b>AUTO</b> and press <b>ACK</b>. Then look for her by eye and on the raw picture.', hl: '[data-a="ack"]', chk: (a) => a.st.autoSea && a.flags.ack },
      ] },
    { id: 'aiswrong', n: '29. AIS in the wrong place', sum: 'Compare every AIS symbol with an echo.',
      scn: () => base({ title: 'At sea: AIS and radar', ships: [S(40, 5, 230, 12, 'TRUE SHIP', { ais: true, type: 'Container' }), S(320, 4.5, 110, 11, 'DRIFTER', { ais: true, aisOff: [1.1, 0.7] }), S(80, 3, 300, 6, 'NO AIS', { type: 'Fishing', rcs: 90 })] }), st: { tx: true, rangeIdx: 6 },
      steps: [
        { d: 'Check each AIS triangle: is there an echo under it? Click the triangle that has <b>none</b>.', chk: (a) => (a.trk.sel[0] || '') === 'ais:' + (ship(a, 'DRIFTER') || {}).id },
        { d: 'Her transponder is sending a false position. Find the echo she really makes, about a mile away with no triangle on it, and <b>acquire</b> it.', chk: (a) => ready(a, 'DRIFTER') },
        { d: 'The radar did not pair the two: they are too far apart. Work from the <b>tracked echo</b>. One more ship has no AIS at all. Acquire her too.', chk: (a) => has(a, 'NO AIS') },
      ] },
    { id: 'between', n: '30. Distance between two others', sum: 'The floating EBL and VRM in use.',
      scn: () => base({ title: 'At sea: offset EBL', own: { x: 0, y: 0, hdg: 0, spd: 8, mode: 'AUTO' }, buoys: [buoy(20, 4, 'WRECK', { rcs: 60 })], ships: [S(48, 4.3, 0, 0, 'ANCHORED', { status: 'At anchor' })] }), st: { tx: true, rangeIdx: 6 },
      steps: [
        { d: 'A wreck buoy and an anchored ship lie ahead. Is there room to pass between them? Press the <b>+</b> key beside EBL and click the <b>WRECK</b> buoy.', hl: '[data-a="offset"]', chk: (a) => a.st.eblOffset && a.st.ebl2Origin && Math.hypot(a.st.ebl2Origin[0] - ship(a, 'WRECK').x, a.st.ebl2Origin[1] - ship(a, 'WRECK').y) < 0.25 },
        { d: 'EBL2 and VRM2 now start from the buoy. Set <b>EBL2</b> through the anchored ship.', hl: '[data-a="ebl1"]', chk: (a) => { const o = a.st.ebl2Origin, s = ship(a, 'ANCHORED'); return o && a.st.ebl[1].on && Math.abs(R.w180(a.st.ebl[1].brg - R.brg(s.x - o[0], s.y - o[1]))) < 4; } },
        { d: 'Set <b>VRM2</b> until its circle touches her. The box shows the gap: about 2 miles.', hl: '[data-a="vrm1"]', chk: (a) => { const o = a.st.ebl2Origin, s = ship(a, 'ANCHORED'); return o && a.st.vrm[1].on && Math.abs(a.st.vrm[1].rng - Math.hypot(s.x - o[0], s.y - o[1])) < 0.2; } },
        { d: 'Press <b>+</b> again to bring the lines back to your own ship.', hl: '[data-a="offset"]', chk: (a) => !a.st.eblOffset },
      ] },
    { id: 'harbour', n: '31. Close work: short ranges', sum: 'A buoyed channel on 1.5 miles.',
      scn: () => base({ title: 'At sea: harbour approach', own: { x: 0, y: 0, hdg: 0, spd: 7, mode: 'AUTO' }, buoys: [[-0.12, 0.5, 'R2', 'lat-p'], [0.12, 0.5, 'G1', 'lat-s'], [-0.12, 1.1, 'R4', 'lat-p'], [0.12, 1.1, 'G3', 'lat-s'], [-0.05, 1.7, 'R6', 'lat-p'], [0.2, 1.68, 'G5', 'lat-s']].map(([x, y, name, type]) => ({ x, y, name, type, rcs: 10 })), land: [land([[-0.7, -1], [-0.6, 1], [-0.5, 2.4], [-3, 2.4], [-3, -1]], 5, 30), land([[0.8, -1], [0.7, 1], [0.75, 2.4], [3, 2.4], [3, -1]], 6, 30)] }), st: { tx: true, rangeIdx: 7 },
      steps: [
        { d: 'You are entering a buoyed channel. On 12 miles it is a blur. Come in to <b>1.5 NM</b>.', hl: '[data-a="rng-"]', chk: (a) => a.st.rangeIdx === 4 },
        { d: 'The pulse is now short (<b>SP</b>), so the buoys separate. Change to <b>H UP</b>: the picture now matches what you see through the window. That helps in a channel. In open sea, use a stabilised picture.', hl: '[data-a="orient"]', chk: (a) => a.st.orient === 'HUP' },
        { d: 'Move your ship down the screen to see farther ahead: press <b>Off Center</b>, then click near the bottom of the circle.', hl: '[data-a="offcent"]', chk: (a) => a.st.offY > 0.25 },
        { d: 'On <b>0.5 NM</b> your own ship is drawn to scale. The echo you measure from is the radar\'s position, not your bow, which is some way ahead of it.', hl: '[data-a="rng-"]', chk: (a) => a.st.rangeIdx <= 2 },
      ] },
    { id: 'mob', n: '32. Man overboard: return to a mark', sum: 'Use the event mark to go back.',
      scn: () => base({ title: 'At sea: man overboard', ships: [S(60, 7, 200, 10, 'NEARBY')] }), st: { tx: true, rangeIdx: 5, stab: 'GND' },
      steps: [
        { d: '"Man overboard, starboard side!" Press <b>Mark</b> and click on your own ship, now.', hl: '[data-a="mark"]', chk: (a) => a.st.marks.length > 0 && Math.hypot(a.st.marks[0].x - a.w.own.x, a.st.marks[0].y - a.w.own.y) < 0.6 },
        { d: 'The mark stays fixed to the ground. Change to <b>HAND</b> and put the helm <b>hard to starboard</b>, towards the side she fell from, to swing the stern away.', hl: '[data-a="mode"]', chk: (a) => a.w.own.mode === 'HAND' && a.w.own.wheel >= 30 },
        { d: 'When the ship is <b>60°</b> off her first course, put the helm hard over to <b>port</b>. This is the Williamson turn: it brings you back down your own track.', chk: (a) => a.flags.helm && a.w.own.wheel <= -30 && R.w180(a.w.own.hdg) > 35 },
        { d: 'Come round to about <b>180°</b> and steady up. In AUTO, set 180. The mark should be ahead of you.', chk: (a) => Math.abs(R.w180(a.w.own.hdg - 180)) < 25 },
        { d: 'Put the mark on your heading line. A person in the water gives no echo: the mark is only where they fell. Reduce speed and post lookouts. Come within <b>0.3 miles</b> of it.', chk: (a) => a.st.marks.length && Math.hypot(a.st.marks[0].x - a.w.own.x, a.st.marks[0].y - a.w.own.y) < 0.3 },
      ] },
    { id: 'correlate', n: '33. Processing: help and harm', sum: 'What correlation cleans, and what it removes.',
      scn: () => base({ title: 'At sea: processing', env: { seaState: 4, windDir: 40, windSpd: 24, vis: 'Good' }, buoys: [buoy(330, 3.6, 'FAIRWAY', { racon: 'T', rcs: 30 })], ships: [S(80, 3.5, 270, 8, 'STEADY')] }), st: { tx: true, rangeIdx: 6, gain: 88, autoSea: false, sea: 38 },
      steps: [
        { d: 'High gain and a rough sea: specks everywhere. Click <b>PROC</b> until it says <b>Correlate</b>. Now an echo shows only if it was there on the last scan as well.', hl: '[data-a="enh"]', chk: (a) => a.st.avg },
        { d: 'The specks are gone and the ship remains. But a racon that has just begun to answer, or a fast small boat, may be removed too. Go back to <b>Standard</b> and look for the racon behind the buoy to the north-west.', hl: '[data-a="enh"]', chk: (a) => !a.st.avg && !a.st.enh },
        { d: 'A racon answers for part of the time only. When you see the dash beyond the buoy, put <b>EBL1</b> on it. The letter is <b>T</b>, one dash. The buoy is at the near end.', hl: '[data-a="ebl0"]', chk: (a) => ebl(a, 0, 'FAIRWAY') },
      ] },
  ];
  R.LESSONS.push(...L);
  R.lessonById = (id) => R.LESSONS.find((l) => l.id === id) || R.TUTORIALS.find((l) => l.id === id);
  const add = { setup: ['takeover', 'scan', 'harbour'], meas: ['fix', 'between'], false: ['false', 'correlate'], crit: ['steady', 'altered'], rules: ['fogwatch', 'speed'], arpa: ['swap'], acq: ['aiswrong'], vec: ['reftarget'] };
  if (R.STCW) for (const k in add) R.STCW[k][1].push(...add[k]);
})();
