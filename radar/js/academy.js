/* XSDAR — Radar Academy: one hands-on lesson per radar function, each demonstrated live on the PPI.
   step.chk(a) gets the app ({w, st, trk, al, flags}) and returns true when the student has done it. */
(function () {
  'use strict';
  const R = window.R;
  const P = R.pol;
  const base = (x) => Object.assign({ ref: { lat: 50.2, lon: -5.6 }, time: '10:00', own: { x: 0, y: 0, hdg: 0, spd: 10, mode: 'AUTO' }, env: { seaState: 1, windDir: 0, windSpd: 6 }, ships: [], duration: 0, objectives: [] }, x);
  const ship = (b, r, c, s, extra) => { const [x, y] = P(b, r); return Object.assign({ x, y, hdg: c, spd: s, type: 'Cargo' }, extra); };
  const rng = (a, id) => { const o = a.w.own, s = a.w.ship(id) || a.w.buoys.find((b) => b.name === id); return s ? Math.hypot(s.x - o.x, s.y - o.y) : NaN; };
  const brgTo = (a, name) => { const o = a.w.own, s = a.w.ships.find((q) => q.name === name) || a.w.buoys.find((b) => b.name === name) || a.w.sart[0]; return s ? R.brg(s.x - o.x, s.y - o.y) : NaN; };
  const rngTo = (a, name) => { const o = a.w.own, s = a.w.ships.find((q) => q.name === name) || a.w.buoys.find((b) => b.name === name) || a.w.sart[0]; return s ? Math.hypot(s.x - o.x, s.y - o.y) : NaN; };
  const eblOn = (a, i, b) => { const E = a.st.ebl[i]; if (!E.on) return false; const t = E.rel ? E.brg + a.w.sensors().hdg : E.brg; return Math.abs(R.w180(t - b)) < 1; };
  const live = (a) => a.trk.tts.filter((t) => !t.lost);
  const coastN = (d) => ({ h: 120, pts: R.roughen([[-12, d], [-4, d + 0.6], [3, d - 0.3], [12, d + 0.5], [12, d + 8], [-12, d + 8]], 4, 0.3, 5) });

  R.LESSONS = [
    { id: 'switch-on', n: '1. Switching on and the display', sum: 'Transmit, heading line, palettes and brilliance.',
      scn: () => base({ title: 'Academy: switching on', land: [coastN(7)], ships: [ship(40, 4, 250, 9, { name: 'ALPHA' }), ship(300, 6, 100, 12, { name: 'BRAVO' })] }),
      st: { tx: false, rangeIdx: 7, palette: 'day' },
      steps: [
        { fig: 'ppi', d: 'The round screen is the PPI (plan position indicator): own ship is at the centre, north is up, the ring of numbers is the bearing scale. Press <b>Standby</b> at the top of the screen to start transmitting.', hl: '[data-a="tx"]', chk: (a) => a.st.tx && a.st.warm <= 0 },
        { d: 'Each sweep (about every 2.5 s) repaints the picture. The yellow shapes are echoes: the coast to the north and two ships. The white line from the centre is the <b>heading line</b>. Hold <b>HL Off</b> (or the H key) to look for an echo hidden under it.', hl: '[data-a="hloff"]', chk: (a) => a.flags.hloff },
        { d: 'At night a bright screen ruins your night vision. Click the palette button to choose <b>NIGHT</b>.', hl: '[data-a="palette"]', chk: (a) => a.st.palette === 'night' },
        { d: 'Turn <b>BRILL</b> down for the graphics, then go back to the <b>DAY</b> palette.', hl: '[data-a="brill"]', chk: (a) => a.flags.brill && a.st.palette === 'day' },
      ] },
    { id: 'range-rings', n: '2. Range scales and rings', sum: 'Choosing a range; estimating distance with the rings.',
      scn: () => base({ title: 'Academy: range', land: [coastN(16)], ships: [ship(30, 2.5, 180, 6, { name: 'NEAR', type: 'Fishing', ais: false }), ship(200, 9, 20, 13, { name: 'FAR' })] }),
      st: { tx: true, rangeIdx: 5 },
      steps: [
        { fig: 'range', d: 'The range scale is the radius of the picture. Press <b>+</b> until the range reads <b>24 NM</b> to see the coast far to the north — long range gives early warning.', hl: '[data-a="rng+"]', chk: (a) => R.RANGES[a.st.rangeIdx] === 24 },
        { d: 'Now press <b>−</b> to <b>3 NM</b>. The small fishing boat at about 2.5 NM is much clearer; the pulse changed too (AUTO). Rings are every 0.5 NM at this range.', hl: '[data-a="rng-"]', chk: (a) => R.RANGES[a.st.rangeIdx] === 3 },
        { d: 'Use the rings to estimate the range of the fishing boat (about five rings out). Then click <b>Rings</b> to switch them off and on again.', hl: '[data-a="rings"]', chk: (a) => a.flags.rings && a.st.rings },
        { d: 'Finish on <b>6 NM</b> — a good scale for collision avoidance in open water.', chk: (a) => R.RANGES[a.st.rangeIdx] === 6 },
      ] },
    { id: 'gain', n: '3. Gain, pulse and echo enhance', sum: 'Setting gain correctly so small targets are not lost.',
      scn: () => base({ title: 'Academy: gain', ships: [ship(20, 5.2, 90, 5, { name: 'YACHT', type: 'Sailing', ais: false }), ship(110, 3.4, 300, 4, { name: 'DINGHY', type: 'Pleasure craft', ais: false }), ship(250, 9, 60, 12, { name: 'CARGO' })] }),
      st: { tx: true, rangeIdx: 7, gain: 40 },
      steps: [
        { fig: 'gain', d: 'GAIN is set far too low: the big ship shows, but a yacht and a small motor boat within 6 NM are invisible. Drag the <b>GAIN</b> bar to the right until a light speckle of noise appears in the background…', hl: '[data-bar="gain"]', chk: (a) => a.st.gain >= 82 },
        { d: '…then back it off slightly until the speckle is just barely visible (about 70–80). Now the small craft show. Re-check gain every time you change range.', hl: '[data-bar="gain"]', chk: (a) => a.st.gain >= 66 && a.st.gain <= 81 },
        { d: 'Switch <b>ENH</b> on: echoes are stretched so weak ones are easier to see — but they also merge. Then switch it off.', hl: '[data-a="enh"]', chk: (a) => a.flags.enh && !a.st.enh },
        { d: 'Change <b>Pulse</b> to LP (long — more energy for distant targets) and then back to AUTO.', hl: '[data-a="pulse"]', chk: (a) => a.flags.pulse && a.st.pulse === 'AUTO' },
      ] },
    { id: 'sea', n: '4. Sea clutter (SEA / STC)', sum: 'Removing wave echoes without removing small boats.',
      scn: () => base({ title: 'Academy: sea clutter', env: { seaState: 5, windDir: 0, windSpd: 30 }, buoys: [{ x: 0.5, y: 0.9, name: 'BUOY', type: 'card' }], ships: [ship(330, 1.4, 90, 3, { name: 'SKIFF', type: 'Pleasure craft', rcs: 30, h: 4, ais: false })] }),
      st: { tx: true, rangeIdx: 5, autoSea: false, sea: 0, gain: 74 },
      steps: [
        { fig: 'sea', d: 'Force 7 from the north: the bright patch around the centre (stronger on the windward side) is <b>sea clutter</b>. A buoy and a skiff are hidden in it. Drag the <b>SEA</b> bar up slowly until the clutter breaks into scattered speckles — keep a little clutter showing.', hl: '[data-bar="sea"]', chk: (a) => !a.st.autoSea && a.st.sea >= 35 && a.st.sea <= 78 },
        { d: 'Now the buoy (NNE, 1 NM) and the skiff (NW, 1.4 NM) show. To see the danger, set SEA to the top (above 90): the clutter is gone — and so are the buoy and the skiff!', hl: '[data-bar="sea"]', chk: (a) => !a.st.autoSea && a.st.sea >= 90 },
        { d: 'Set SEA back to a moderate value, then click the word <b>SEA</b> to try AUTO. AUTO is a good start; trim by hand when needed.', hl: '[data-a="auto-sea"]', chk: (a) => a.st.autoSea },
        { d: 'Switch to <b>S-BAND</b>: its longer wavelength gives much less sea clutter. Then back to X-band.', hl: '[data-a="band"]', chk: (a) => a.flags.band && a.st.band === 'X' },
      ] },
    { id: 'rain', n: '5. Rain clutter (RAIN / FTC) and S-band', sum: 'Finding a ship inside a rain squall.',
      scn: () => base({ title: 'Academy: rain', land: [coastN(5.1)], rain: [{ x: 1.4, y: 3.8, r: 1.6, i: 1 }], ships: [ship(20, 4, 200, 6, { name: 'HIDDEN', ais: false, type: 'Fishing' })] }),
      st: { tx: true, rangeIdx: 6, autoRain: false, rain: 0, band: 'X' },
      steps: [
        { fig: 'rain', d: 'The fuzzy patch NNE at 4 NM is a heavy rain squall. A fishing vessel is inside it. Drag <b>RAIN</b> up: the filter keeps only leading edges, so the rain thins out and the target appears.', hl: '[data-bar="rain"]', chk: (a) => !a.st.autoRain && a.st.rain >= 45 },
        { d: 'Note the coast behind the squall is weaker: X-band energy is absorbed by heavy rain. Switch to <b>S-BAND</b> — rain is almost transparent to it.', hl: '[data-a="band"]', chk: (a) => a.st.band === 'S' },
        { d: 'Click the fishing vessel\'s echo to acquire it as a tracked target.', chk: (a) => live(a).some((t) => (a.w.ship(t.oid) || {}).name === 'HIDDEN') },
      ] },
    { id: 'tune', n: '6. Tuning and performance', sum: 'Getting the strongest picture.',
      scn: () => base({ title: 'Academy: tune', land: [coastN(8)], ships: [ship(60, 6, 250, 10, { name: 'ECHO' })] }),
      st: { tx: true, rangeIdx: 7, tuneAuto: false, tune: 15 },
      steps: [
        { fig: 'tune', d: 'The picture is weak: the receiver is mistuned. Drag <b>TUNE</b> slowly and watch the coast — find the point where the echoes are strongest (the middle of the scale).', hl: '[data-bar="tune"]', chk: (a) => !a.st.tuneAuto && Math.abs(a.st.tune - 60) <= 8 },
        { d: 'Click the word <b>TUNE</b> to return to AUTO.', hl: '[data-a="auto-tune"]', chk: (a) => a.st.tuneAuto },
        { d: 'Open <b>MENU › Radar › Performance monitor</b> and run the check. A low reading means a weak magnetron or receiver — report it.', hl: '[data-a="menu"]', chk: (a) => a.flags.pm },
      ] },
    { id: 'orientation', n: '7. Orientation and motion modes', sum: 'North-up, head-up, course-up; relative and true motion; off-centre.',
      scn: () => base({ title: 'Academy: orientation', land: [{ h: 80, pts: R.roughen([[2.5, 1], [5, 2], [5.5, 5], [3, 6]], 4, 0.4, 9) }], ships: [ship(330, 5, 120, 11, { name: 'OTHER' })] }),
      st: { tx: true, rangeIdx: 6, orient: 'NUP', motion: 'RM' },
      steps: [
        { fig: 'orient', d: 'You are in <b>N UP RM</b>: north at the top, own ship fixed. Click the orientation button to select <b>H UP</b> (head-up).', hl: '[data-a="orient"]', chk: (a) => a.st.orient === 'HUP' },
        { d: 'Alter course 40° to starboard with the autopilot (+10 four times, on the strip at the bottom right). Watch the whole picture rotate — in head-up, every echo moves when you turn.', hl: '[data-a="crs"]', chk: (a) => Math.abs(R.w180(a.w.own.hdg - 40)) < 6 },
        { d: 'Select <b>C UP</b>: your course now stays at the top while the picture is stabilised by the gyro — no smearing when you yaw.', hl: '[data-a="orient"]', chk: (a) => a.st.orient === 'CUP' },
        { d: 'Press <b>OFF CENT</b> and click near the bottom of the PPI: you see further ahead. Press it again to re-centre.', hl: '[data-a="offcent"]', chk: (a) => a.flags.offcent && !a.st.offX && !a.st.offY },
        { d: 'Select <b>N UP</b> and switch to <b>TM</b> (true motion): now the island stays still and own ship moves across the screen.', hl: '[data-a="motion"]', chk: (a) => a.st.orient === 'NUP' && a.st.motion === 'TM' },
      ] },
    { id: 'ebl-vrm', n: '8. EBL, VRM, offset EBL and marks', sum: 'Measuring bearings and ranges; checking a steady bearing.',
      scn: () => base({ title: 'Academy: EBL / VRM', buoys: [{ x: P(40, 3)[0], y: P(40, 3)[1], name: 'NE BUOY', type: 'card' }], ships: (() => { const [x, y] = R.placeForCPA({ x: 0, y: 0, hdg: 0, spd: 10 }, 270, 12, 0.1, 22, 1); return [{ x, y, hdg: 270, spd: 12, name: 'CROSSER', type: 'Tanker' }]; })() }),
      st: { tx: true, rangeIdx: 6, ebl: [{ on: false, brg: 0, rel: false }, { on: false, brg: 0, rel: false }], vrm: [{ on: false, rng: 1 }, { on: false, rng: 2 }] },
      steps: [
        { fig: 'vrm', d: 'Click the <b>VRM1</b> box at the bottom right to activate it, then click on the buoy echo NE at about 3 NM. Fine-tune with the mouse wheel. The box shows the range.', hl: '[data-a="vrm0"]', chk: (a) => a.st.vrm[0].on && Math.abs(a.st.vrm[0].rng - rngTo(a, 'NE BUOY')) < 0.06 },
        { d: 'Click the <b>EBL1</b> box and put the line on the buoy. You now have its bearing and range — two of these from fixed points make a radar fix.', hl: '[data-a="ebl0"]', chk: (a) => eblOn(a, 0, brgTo(a, 'NE BUOY')) },
        { d: 'Put <b>EBL1</b> on the tanker approaching from the starboard bow. Wait a minute: the echo stays on the line while the range closes — a steady bearing means <b>risk of collision</b> (Rule 7(d)).', chk: (a) => eblOn(a, 0, brgTo(a, 'CROSSER')) },
        { d: 'Press <b>OFFSET</b> and click on the buoy: EBL2 now starts from the buoy. Activate EBL2 and drag it towards the tanker to measure the bearing from the buoy.', hl: '[data-a="offset"]', chk: (a) => a.st.eblOffset && a.st.ebl2Origin && Math.hypot(a.st.ebl2Origin[0] - P(40, 3)[0], a.st.ebl2Origin[1] - P(40, 3)[1]) < 0.3 },
        { d: 'Press <b>Mark</b> and click anywhere to drop an event mark (for example a man-overboard position).', hl: '[data-a="mark"]', chk: (a) => a.st.marks.length > 0 },
      ] },
    { id: 'parallel-index', n: '9. Parallel indexing', sum: 'Monitoring cross-track with a PI line on the coast.',
      scn: () => base({ title: 'Academy: parallel indexing', env: { seaState: 2, curDir: 90, curSpd: 1.2 }, land: [{ h: 150, pts: R.roughen([[2, -10], [2.1, -3], [1.9, 4], [2.2, 12], [12, 12], [12, -10]], 4, 0.22, 17) }], route: [[0, -3], [0, 14]], ships: [] }),
      st: { tx: true, rangeIdx: 6 },
      steps: [
        { fig: 'pi', d: 'The planned track runs north, 2 NM off the coast to starboard. Measure the distance to the coast abeam with <b>VRM1</b>.', hl: '[data-a="vrm0"]', chk: (a) => a.st.vrm[0].on && a.st.vrm[0].rng > 1.5 && a.st.vrm[0].rng < 2.5 },
        { d: 'Open <b>PI lines</b>. Switch PI 1 on, bearing <b>000</b> (parallel to the track) and offset <b>+2.0</b> NM (to starboard). The line should lie along the coast echo.', hl: '[data-a="pi"]', chk: (a) => a.st.pi[0].on && Math.abs(R.w180(a.st.pi[0].brg)) < 3 && Math.abs(a.st.pi[0].off - 2) < 0.3 },
        { d: 'A 1.2 kn current is setting you towards the coast: watch the coast echo creep inside the PI line. Correct by altering a few degrees to port until the coast is back on the line. (Run for a few minutes; use ×4 time if you like.)', chk: (a) => a.w.t > 300 && Math.abs(R.w180(a.w.own.setCourse)) >= 3 },
      ] },
    { id: 'acquire', n: '10. Acquiring targets (TT / ARPA)', sum: 'Acquiring, reading CPA/TCPA/BCR, lists, cancelling.',
      scn: () => base({ title: 'Academy: target tracking', own: { x: 0, y: 0, hdg: 0, spd: 12, mode: 'AUTO' }, ships: (() => { const o = { x: 0, y: 0, hdg: 0, spd: 12 }; const m = (c, s, cpa, t, sd, n) => { const [x, y] = R.placeForCPA(o, c, s, cpa, t, sd); return { x, y, hdg: c, spd: s, name: n, ais: false, type: 'Cargo' }; }; return [m(260, 13, 0.3, 18, 1, 'T-A'), m(180, 10, 1.8, 25, -1, 'T-B'), m(95, 9, 3, 30, 1, 'T-C'), m(10, 6, 0.6, 40, -1, 'T-D')]; })() }),
      st: { tx: true, rangeIdx: 7, ttOn: true },
      steps: [
        { fig: 'tt', d: 'None of these ships transmits AIS — only radar sees them. Click on an echo to <b>acquire</b> it. A dashed circle appears: the tracker is collecting data.', chk: (a) => live(a).length >= 1 },
        { d: 'After about <b>1 minute</b> a vector appears (trend); after <b>3 minutes</b> the data is fully accurate. Use ×4 time to speed up. Acquire <b>all four</b> targets.', chk: (a) => live(a).length >= 4 && live(a).every((t) => t.ready) },
        { d: 'Click a target to select it: read <b>CPA</b>, <b>TCPA</b> and <b>BCR</b> in the target data (right). Which one is dangerous? It turns red when CPA &lt; CPA LIM.', chk: (a) => a.trk.sel.length > 0 },
        { d: 'Open the <b>TT List</b> to see every target sorted by TCPA.', hl: '[data-a="ttList"]', chk: (a) => a.flags.ttList },
        { d: 'Right-click a target that is no longer a concern and choose <b>Cancel TT</b>. Keep the tracker for targets that matter — but cancel only when they are past and clear.', chk: (a) => a.flags.cancel },
      ] },
    { id: 'vectors', n: '11. True / relative vectors and stabilisation', sum: 'Seeing risk with relative vectors; aspect with sea-stabilised true vectors.',
      scn: () => base({ title: 'Academy: vectors', env: { seaState: 2, curDir: 90, curSpd: 2 }, ships: (() => { const [x, y] = R.placeForCPA({ x: 0, y: 0, hdg: 0, spd: 10 }, 225, 12, 0.2, 20, 1); return [{ x, y, hdg: 225, spd: 12, name: 'CONVERGER', type: 'Container' }]; })() }),
      st: { tx: true, rangeIdx: 7, vecMode: 'T', stab: 'GND', vecMin: 6 },
      steps: [
        { fig: 'tt', d: 'Acquire the container ship NE of you (click her symbol twice: once for AIS data, once for the echo) and wait for her vector.', chk: (a) => live(a).some((t) => t.ready) },
        { d: 'With <b>TRUE</b> vectors you see her course and speed. Switch the vector mode to <b>Rel</b>: her vector now points almost straight at own ship — a relative vector through the centre means collision course.', hl: '[data-a="vecMode"]', chk: (a) => a.st.vecMode === 'R' },
        { d: 'Back to TRUE. A 2 kn current sets everyone east. With <b>GND</b> stabilisation her vector shows her track over ground, not her heading. Switch <b>STAB</b> to <b>SEA</b>: now the true vector lines up with her heading — use this to judge aspect and which COLREG rule applies.', hl: '[data-a="stab"]', chk: (a) => a.st.vecMode === 'T' && a.st.stab === 'SEA' },
        { d: 'Set the vector time to <b>12 min</b> to look further ahead.', hl: '[data-a="vecMin"]', chk: (a) => a.st.vecMin === 12 },
      ] },
    { id: 'trails', n: '12. Echo trails and past positions', sum: 'Spotting movement, turns and speed changes.',
      scn: () => base({ title: 'Academy: trails', land: [{ h: 60, pts: R.roughen([[-4, 3], [-2.5, 3.6], [-2.6, 5], [-4.2, 4.8]], 4, 0.4, 3) }], ships: [Object.assign(ship(60, 3.5, 270, 10, { name: 'TURNER' }), { sched: [{ at: 150, c: 200 }] }), ship(320, 3, 0, 0, { name: 'ANCHORED', status: 'At anchor', type: 'Bulk carrier' })] }),
      st: { tx: true, rangeIdx: 6, trails: 'OFF', motion: 'RM' },
      steps: [
        { fig: 'trails', d: 'Switch <b>Trails</b> to <b>True</b>. The island and the anchored ship leave no trail (they are not moving over ground); the moving ship does.', hl: '[data-a="trails"]', chk: (a) => a.st.trails === 'T' && a.w.t > 20 },
        { d: 'Switch to <b>Rel</b> trails: now everything trails — the island too — showing movement relative to you. A relative trail pointing at the centre means collision course.', hl: '[data-a="trails"]', chk: (a) => a.st.trails === 'R' },
        { d: 'Acquire TURNER (click her symbol twice) and set <b>Past POSN</b> to 30 s. Watch for a few minutes: when she alters, the trail and the dots bend before the vector settles.', hl: '[data-a="ppInt"]', chk: (a) => a.st.ppInt === 30 && a.w.t > 200 && live(a).length > 0 },
      ] },
    { id: 'ais', n: '13. AIS targets and association', sum: 'Sleeping, activated, dangerous and lost AIS targets; radar comparison.',
      scn: () => base({ title: 'Academy: AIS', ships: [ship(30, 5, 200, 12, { name: 'MV ORCA', type: 'Container' }), ship(120, 7, 330, 10, { name: 'SEA FERN', type: 'Ferry' }), ship(330, 4, 120, 6, { name: 'NO AIS BOAT', type: 'Fishing', ais: false })] }),
      st: { tx: true, rangeIdx: 7, aisAutoAct: false, aisFilter: 0 },
      steps: [
        { fig: 'ais', d: 'Small triangles are <b>sleeping</b> AIS targets (position and heading only). Click one: it becomes <b>activated</b> with a vector, heading line and data in the panel — name, MMSI, status, destination.', chk: (a) => [...a.trk.ais.values()].some((r) => r.act) && a.trk.sel.some((k) => k.startsWith('ais:')) },
        { d: 'Now acquire the same ship by radar: click her symbol a second time. When TT and AIS agree, they are <b>associated</b> and the data shows "AIS + TT".', chk: (a) => live(a).some((t) => t.assoc) },
        { d: 'There is a fishing boat NW at 4 NM with <b>no AIS</b>. Only radar shows it. Acquire it — never rely on AIS alone.', chk: (a) => live(a).some((t) => (a.w.ship(t.oid) || {}).name === 'NO AIS BOAT') },
        { d: 'Set the <b>AIS filter</b> to 3 NM: distant AIS targets disappear from the PPI. Useful in port — dangerous if forgotten. Set it back OFF.', hl: '[data-a="aisFilter"]', chk: (a) => a.flags.aisFilter && a.st.aisFilter === 0 },
      ] },
    { id: 'alarms', n: '14. CPA/TCPA limits, alarms and guard zones', sum: 'Dangerous-target alarms and automatic acquisition.',
      scn: () => base({ title: 'Academy: alarms', own: { x: 0, y: 0, hdg: 0, spd: 12, mode: 'AUTO' }, ships: (() => { const o = { x: 0, y: 0, hdg: 0, spd: 12 }; const [x, y] = R.placeForCPA(o, 190, 12, 0.3, 16, 1); const [x2, y2] = R.placeForCPA(o, 100, 15, 0.9, 30, -1); return [{ x, y, hdg: 190, spd: 12, name: 'DANGER', ais: false }, { x: x2, y: y2, hdg: 100, spd: 15, name: 'LATE', ais: false }]; })() }),
      st: { tx: true, rangeIdx: 7, cpaLim: 1, tcpaLim: 12, az: [{ on: false, r1: 3, r2: 4, b1: 0, b2: 0 }, { on: false, r1: 5, r2: 6, b1: 0, b2: 0 }] },
      steps: [
        { fig: 'limits', d: 'Set <b>CPA LIM</b> to <b>2.0 NM</b> and <b>TCPA</b> to <b>18 min</b> (click the values to step through them).', hl: '[data-a="cpaLim"]', chk: (a) => a.st.cpaLim === 2 && a.st.tcpaLim === 18 },
        { d: 'Acquire the ship ahead. When her data is ready she turns <b>red and flashes</b>, the buzzer sounds and "CPA/TCPA TT" appears in the alarm list.', chk: (a) => live(a).some((t) => t.danger) },
        { d: 'Look at the target, decide on action, then press <b>ALARM ACK</b> (or A). The target stays red but stops flashing.', hl: '[data-a="ack"]', chk: (a) => [...a.al.m.values()].some((x) => x.key.startsWith('cpa:') && x.ack) },
        { d: 'Switch on <b>AZ1</b> (acquisition zone). Change it to a full ring at 3–4 NM under MENU › ARPA if you like. When the other ship enters the zone she is acquired automatically with a "NEW TARGET" warning.', hl: '[data-a="az0"]', chk: (a) => a.st.az[0].on && a.trk.tts.some((t) => t.auto) },
      ] },
    { id: 'trial', n: '15. Trial manoeuvre', sum: 'Testing an alteration before you make it.',
      scn: () => base({ title: 'Academy: trial manoeuvre', own: { x: 0, y: 0, hdg: 0, spd: 13, mode: 'AUTO' }, ships: (() => { const o = { x: 0, y: 0, hdg: 0, spd: 13 }; const [x, y] = R.placeForCPA(o, 182, 14, 0.1, 20, 1); const [x2, y2] = R.placeForCPA(o, 300, 11, 1.2, 26, -1); return [{ x, y, hdg: 182, spd: 14, name: 'HEAD ON', type: 'Container' }, { x: x2, y: y2, hdg: 300, spd: 11, name: 'STBD SIDE', type: 'Cargo' }]; })() }),
      st: { tx: true, rangeIdx: 7, cpaLim: 1.5, trial: { on: false, c: 0, s: 13, delay: 0 } },
      steps: [
        { fig: 'trial', d: 'A container ship is head-on, another ship is on your starboard bow. Acquire <b>both</b> (click each symbol twice) and wait for stable data.', chk: (a) => live(a).filter((t) => t.ready).length >= 2 },
        { d: 'Press <b>Trial</b>. Enter a course to starboard (try 030) and switch the trial ON. Read <b>T-CPA</b> for both ships in the target data. Increase the alteration until both T-CPAs are at least 1.5 NM.', hl: '[data-a="trial"]', chk: (a) => a.st.trial.on && live(a).filter((t) => t.ready).every((t) => t.cpaT >= 1.5) },
        { d: 'Now make the alteration: set the autopilot to your trial course. Then switch TRIAL off.', hl: '[data-a="trial"]', chk: (a) => !a.st.trial.on && Math.abs(R.w180(a.w.own.setCourse)) >= 25 },
        { d: 'Check the result: watch the real CPAs grow (Rule 8(d)). When both are past and clear, return to course 000.', chk: (a) => a.w.ships.every((s) => { const o = a.w.own; const rx = s.x - o.x, ry = s.y - o.y; return (rx * (s.gx - o.gx) + ry * (s.gy - o.gy)) > 0; }) && Math.abs(R.w180(a.w.own.setCourse)) < 5 },
      ] },
    { id: 'racon', n: '16. Racons and radar SARTs', sum: 'Identifying a racon Morse flash and a SART\'s 12 dots.',
      scn: () => base({ title: 'Academy: racon and SART', env: { seaState: 2 }, buoys: [{ x: P(25, 5)[0], y: P(25, 5)[1], name: 'RACON K', type: 'card', racon: 'K' }], sart: [{ x: P(320, 6)[0], y: P(320, 6)[1] }] }),
      st: { tx: true, rangeIdx: 7, band: 'X', ir: true },
      steps: [
        { fig: 'racon', d: 'NNE at about 5 NM a buoy carries a <b>racon</b>: it answers your radar with a Morse letter painted outward from the buoy — here <b>K</b> (— · —). Racons flash on and off. Put <b>EBL1</b> on the racon.', hl: '[data-a="ebl0"]', chk: (a) => eblOn(a, 0, brgTo(a, 'RACON K')) },
        { d: 'NW at about 6 NM is a <b>radar SART</b> from a liferaft: a line of 12 dots outward. The SART is at the <b>nearest dot</b>. Put <b>EBL2</b> on it and <b>VRM1</b> on the first dot.', chk: (a) => eblOn(a, 1, brgTo(a, 'SART')) && Math.abs(a.st.vrm[0].rng - rngTo(a, 'SART')) < 0.15 },
        { d: 'Switch to <b>S-BAND</b>: the SART disappears — it answers X-band only. Switch back to X-band.', hl: '[data-a="band"]', chk: (a) => a.flags.band && a.st.band === 'X' },
        { d: 'Steer towards the SART (AUTO, set course about 320). As you close within about 1 NM the dots become arcs, and very close they become circles.', chk: (a) => rngTo(a, 'SART') < 1 },
      ] },
    { id: 'sensors', n: '17. Sensor failures: GPS and gyro', sum: 'What a radar looks like when its inputs fail.',
      scn: () => base({ title: 'Academy: sensor failures', land: [coastN(6)], ships: [ship(80, 4, 260, 11, { name: 'AIS SHIP', type: 'Ferry' })], script: [{ at: 40, fault: { gpsFail: true } }, { at: 120, fault: { gyroErr: 6 } }] }),
      st: { tx: true, rangeIdx: 6, map: true, stab: 'GND' },
      steps: [
        { fig: 'h-sens', d: 'Wait: the GPS will fail. A warning appears ("EPFS: POSITION LOST"). The radar switches to DR position. Acknowledge it.', chk: (a) => { const x = a.al.m.get('gps'); return x && x.ack; } },
        { d: 'Ground stabilisation needs GPS. Switch <b>STAB</b> to <b>SEA</b> (gyro + log).', hl: '[data-a="stab"]', chk: (a) => a.st.stab === 'SEA' },
        { d: 'Now the gyro develops a 6° error. Look closely: the coast echo no longer matches the MAP overlay, and the AIS triangle drifts away from its radar echo. <b>Trust the radar echo</b> for collision avoidance and compare the gyro with the magnetic compass. Wait until the error appears, then press Next.', chk: (a) => a.w.t > 150 },
      ] },
    { id: 'conning', n: '18. Steering and engine', sum: 'Autopilot, hand steering, NFU and the telegraph.',
      scn: () => base({ title: 'Academy: conning', own: { x: 0, y: 0, hdg: 0, spd: 12, mode: 'AUTO' } }),
      st: { tx: true, rangeIdx: 5 },
      steps: [
        { d: 'In <b>AUTO</b>, alter 30° to starboard: press +10 three times (or → with Shift). Watch the rudder indicator and the rate of turn.', hl: '[data-a="crs"]', chk: (a) => Math.abs(R.w180(a.w.own.setCourse - 30)) < 2 },
        { d: 'Change to <b>HAND</b> and give <b>P20</b>. The rudder takes a few seconds to reach 20°, the ship starts turning slowly — then faster.', hl: '[data-a="mode"]', chk: (a) => a.w.own.mode === 'HAND' && a.w.own.rudder < -15 },
        { d: 'Give <b>MIDSHIPS</b>: the ship keeps turning for a while. Meet her with a little starboard helm, then midships when the swing stops.', chk: (a) => a.w.own.mode === 'HAND' && Math.abs(a.w.own.rudder) < 2 && Math.abs(a.w.own.rot * 60) < 3 },
        { d: 'Ring <b>SLOW AHEAD</b> on the telegraph. The engine answers (●) after a moment; the speed falls only slowly.', hl: '#lev', chk: (a) => a.w.own.teleAck === 6 },
        { d: 'Try <b>NFU</b>: hold STBD for a few seconds — the rudder moves while held and stays when released. Then return to <b>AUTO</b>.', chk: (a) => a.flags.mode && a.w.own.mode === 'AUTO' && a.flags.nfu },
      ] },
    { id: 'false', n: '19. False echoes and blind sectors', sum: 'Side lobes, multiple echoes, the funnel shadow, and how to tell.',
      scn: () => base({ title: 'Academy: false echoes', own: { x: 0, y: 0, hdg: 0, spd: 12, mode: 'AUTO', blind: [[180, 24, 0.03]] }, ships: [ship(90, 0.75, 0, 12, { name: 'BIG SHIP', type: 'Container', len: 330, beam: 48, rcs: 90000 }), ship(181, 2.3, 0, 13, { name: 'ASTERN', type: 'Cargo', ais: false })] }),
      st: { tx: true, rangeIdx: 5, autoSea: false, sea: 0, gain: 78, trails: 'OFF' },
      steps: [
        { fig: 'side', d: 'A big ship is close on your starboard beam. Short arcs at the same range on either side of her are <b>side-lobe echoes</b>. The weaker echoes behind her at two and three times her range are <b>multiple echoes</b>: the pulse is bouncing between the two hulls. The echo right astern, at her range, is her reflection in your funnel. Raise <b>SEA</b> to about 60: the false echoes fade, she does not.', hl: '[data-bar="sea"]', chk: (a) => !a.st.autoSea && a.st.sea >= 45 },
        { d: 'Set SEA back below 15. Now acquire the <b>real</b> ship: the nearest and strongest echo on that bearing. (Click her symbol twice if it is an AIS triangle.)', chk: (a) => a.st.sea <= 15 && live(a).some((t) => (a.w.ship(t.oid) || {}).name === 'BIG SHIP') },
        { d: 'Your funnel blocks the beam for 12° either side of right astern. A ship is overtaking you right astern and does not show. Alter course <b>20° or more to port</b>, away from the big ship, and look again: she appears. Do this now and then at sea.', hl: '[data-a="crs"]', chk: (a) => R.w180(a.w.own.hdg) <= -14 },
        { d: 'Acquire the ship that was hidden astern.', chk: (a) => live(a).some((t) => (a.w.ship(t.oid) || {}).name === 'ASTERN') },
      ] },
  ];
  R.lessonById = (id) => R.LESSONS.find((l) => l.id === id);
})();
