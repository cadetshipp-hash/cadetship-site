/* XSDAR — exercise library. All places and ships are fictional.
   Positions are NM from the exercise origin (x east, y north). */
(function () {
  'use strict';
  const R = window.R;
  const P = (b, r) => R.pol(b, r);
  const land = (pts, seed, h, it, amp) => ({ h: h || 80, pts: R.roughen(pts, it || 4, amp || 0.32, seed) });
  const blob = (cx, cy, rx, ry, seed, h, n) => {
    const pts = []; n = n || 9;
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; pts.push([cx + Math.sin(a) * rx, cy + Math.cos(a) * ry]); }
    return land(pts, seed, h, 4, 0.38);
  };
  function at(own, b, r, extra) { const [x, y] = P(b, r); return Object.assign({ x: own.x + x, y: own.y + y }, extra); }
  function cpaShip(own, c, s, cpa, tcpa, side, extra) {
    const [x, y] = R.placeForCPA({ x: 0, y: 0, hdg: own.hdg, spd: own.spd }, c, s, cpa, tcpa, side);
    return Object.assign({ x, y, hdg: c, spd: s }, extra);
  }

  const L = [];

  /* 0 — the opening picture: outbound from a busy bay */
  (function () {
    const own = { x: 0, y: 0, hdg: 229, spd: 14, name: 'TRAINING SHIP' };
    const S = (x, y, hdg, spd, type, name, more) => Object.assign({ x, y, hdg, spd, type, name, ais: !!name && !/^FV/.test(name) }, more);
    const fleet = [[-1.6, 5.2, 70], [-2.3, 4.6, 200], [-0.9, 4.4, 130], [-3.1, 5.6, 20], [-5.4, 1.9, 300], [-6.1, 1.4, 90], [-5.7, 0.9, 170], [-6.9, 1.7, 40], [2.6, -1.1, 250], [3.4, 0.4, 330]].map((f, i) => S(f[0], f[1], f[2], 2 + (i % 3), 'Fishing', 'FV ' + (i + 1), { rcs: 60, h: 5 }));
    L.push({
      id: 'kestrel-bay', title: 'Outbound from Kestrel Bay', level: 'Intermediate', cat: 'Coastal',
      brief: 'You are outbound from Kestrel Bay at 14 knots, steering 229°. The route turns to 192° at the first waypoint and leaves through the southern entrance. Fishing boats are working on both sides and most of them carry no AIS. Inbound ships are coming up from the entrance.',
      objectives: ['Acquire the vessels that matter and read their CPA', 'Keep at least 0.5 NM from every vessel', 'Follow the route and keep 1.0 NM off the land'],
      grade: { minCpa: 0.5, land: 1.0, route: 0.8 }, duration: 45,
      view: { rangeIdx: 7, offX: 0.44, offY: -0.34, orient: 'NUP', motion: 'RM' },
      ref: { lat: 38.612, lon: -31.204 }, time: '02:15', own: Object.assign({ setCourse: 229, mode: 'AUTO' }, own),
      env: { seaState: 2, windDir: 300, windSpd: 14, curDir: 205, curSpd: 0.5, vis: 'Good' },
      land: [
        { h: 150, pts: R.roughen([[-1.5, 8.6], [-4.4, 7.6], [-7, 5.2], [-8.4, 3], [-9.6, 1.2], [-11.4, -1.4], [-12.6, -4], [-13.8, -7], [-13.4, -10], [-11.8, -13], [-12.5, -17], [-24, -14], [-24, 8], [-10, 15], [0, 13]], 5, 0.42, 29) },
        { h: 110, pts: R.roughen([[-6.4, -15.2], [-3.6, -12.6], [-0.4, -11.6], [2.2, -9], [4.4, -7.6], [6.2, -4.4], [7.4, -2.4], [7.2, 1.4], [9.4, 5], [18, 6], [18, -18], [-4, -20]], 5, 0.42, 47) },
        { h: 70, pts: R.roughen([[1.4, -4.4], [3, -3.4], [4.2, -3.8], [3.8, -5], [2, -5.6]], 4, 0.4, 8) },
      ],
      buoys: [{ x: -7.4, y: -7.5, type: 'card-e', name: 'KESTREL', racon: 'K' }, { x: -10.6, y: -12.6, type: 'lat-s', name: 'No. 1' }, { x: -7, y: -13.4, type: 'lat-p', name: 'No. 2' }, { x: -1.3, y: 0.9, type: 'lat-s', name: 'No. 7' }],
      route: [[3.1, 2.7], [-8.1, -7.04], [-9.6, -14.1]],
      ships: [
        S(-5.2, -5.9, 40, 12, 'Container', 'ALMA TRADER', { dest: 'KESTREL', act: 'rules' }), S(-3.3, -6.6, 12, 9, 'Cargo', 'LINDEN', { act: 'rules' }), S(-4, -9, 66, 10, 'Tanker', 'CORAL BAY', { dest: 'KESTREL', act: 'rules' }), S(-6.3, -10.1, 352, 11, 'Bulk carrier', 'HARROW', { act: 'late' }), S(-8.9, -8.9, 24, 13, 'Ferry', 'ISLA NORTE', { act: 'rules' }),
        S(1.6, 1.9, 262, 8, 'Tug', 'BRAVO TUG'), S(-3.9, 2.9, 118, 7, 'Cargo', 'COASTER', { ais: false }), S(1.2, 3.9, 176, 6, 'Pleasure craft', 'MOTOR YACHT', { ais: false, rcs: 12, h: 4 }),
      ].concat(fleet),
    });
  })();

  /* 1 — the reference picture: coastal approach, mixed AIS / radar-only traffic */
  (function () {
    const own = { x: 0, y: 0, hdg: 85, spd: 12.6, maxSpd: 14.9, name: 'TRUEFIX TRAINER' };
    L.push({
      id: 'cape-rey', title: 'Coastal approach — Cape Rey', level: 'Intermediate', cat: 'Coastal',
      brief: 'Day, moderate visibility, set 070° drift 0.6 kn. You are bound east past Cape Rey. Traffic is mixed: some ships transmit AIS, fishing craft do not. MARIA DEL MAR is crossing from starboard on a steady bearing.',
      objectives: ['Acquire every radar-only target and assess the risk of collision', 'Keep CPA of 1.0 NM or more with all vessels', 'Keep at least 1.0 NM off the land'],
      grade: { minCpa: 1.0, land: 1.0 }, duration: 30,
      ref: { lat: 45.92015, lon: -31.44893 }, time: '09:22',
      own: Object.assign({ setCourse: 85, mode: 'AUTO' }, own),
      env: { seaState: 3, windDir: 250, windSpd: 18, curDir: 70, curSpd: 0.6, vis: 'Moderate' },
      land: [
        land([[-7.5, 3.4], [-5, 3.6], [-2.5, 4.4], [0, 4.9], [2.5, 4.6], [4.6, 3.3], [6.2, 3.8], [7.5, 5.2], [7.5, 8.5], [0, 9], [-7.5, 8.5]], 11, 120),
        blob(3.6, -5.6, 1.4, 0.8, 23, 70),
      ],
      buoys: [{ x: 5.1, y: 2.4, type: 'card-s', name: 'REY S' }, { x: -2.6, y: 3.6, type: 'lat-p', name: 'R1' }],
      ships: [
        Object.assign(at(own, 242.3, 4.43), { name: 'ORION SPIRIT', type: 'Tanker', mmsi: '538006120', callsign: 'V7OS2', hdg: 82.5, spd: 16.1, dest: 'CAPE REY' }),
        cpaShip(own, 349.6, 7.6, 0.3, 11, -1, { name: 'MARIA DEL MAR', type: 'Cargo', mmsi: '224118000', dest: 'PUERTO NORTE' }),
        Object.assign(at(own, 80, 0.95), { name: 'ISLA EXPRESS', type: 'Ferry', mmsi: '255806330', hdg: 79, spd: 15.5, dest: 'CAPE REY' }),
        Object.assign(at(own, 99, 4.7), { name: 'FV 1', type: 'Fishing', ais: false, hdg: 268, spd: 5.5 }),
        Object.assign(at(own, 186, 3.1), { name: 'FV 3', type: 'Fishing', ais: false, hdg: 20, spd: 4.5 }),
        Object.assign(at(own, 292, 4.1), { name: 'YACHT 6', type: 'Sailing', ais: false, hdg: 92, spd: 5 }),
      ],
    });
  })();

  /* 2 — head-on, Rule 14 */
  (function () {
    const own = { x: 0, y: 0, hdg: 0, spd: 14 };
    L.push({
      id: 'r14-head-on', title: 'Rule 14 — Head-on', level: 'Beginner', cat: 'COLREG',
      brief: 'Open sea, clear visibility. A large container ship is fine on your port bow on a reciprocal course. Assess whether a head-on situation exists and act in good time.',
      objectives: ['Acquire the target and read CPA/TCPA', 'Alter course to STARBOARD in good time (Rule 14)', 'Pass port to port with a CPA of at least 1.0 NM'],
      grade: { minCpa: 1.0, expect: { rule: 14, ship: 'EVER BRIGHT', turn: 'stbd' } }, duration: 25,
      ref: { lat: 36.5, lon: -12.2 }, time: '10:00', own: Object.assign({ mode: 'AUTO' }, own),
      env: { seaState: 2, windDir: 20, windSpd: 10 },
      ships: [cpaShip(own, 182, 15, 0.15, 21, 1, { act: 'rules', name: 'EVER BRIGHT', type: 'Container', mmsi: '563012300', dest: 'GIBRALTAR' })],
    });
  })();

  /* 3 — crossing, give-way Rule 15/16 */
  (function () {
    const own = { x: 0, y: 0, hdg: 45, spd: 13 };
    L.push({
      id: 'r15-give-way', title: 'Rule 15 — Crossing, give-way', level: 'Beginner', cat: 'COLREG',
      brief: 'A bulk carrier is crossing from your starboard side on a steady bearing. You are the give-way vessel.',
      objectives: ['Confirm the bearing is steady (EBL on the target)', 'Take early and substantial action — avoid crossing ahead (Rule 15/16)', 'CPA at least 1.0 NM'],
      grade: { minCpa: 1.0, expect: { rule: 15, ship: 'NORDIC STAR', turn: 'stbd', noAhead: true } }, duration: 25,
      ref: { lat: 50.1, lon: -4.9 }, time: '14:30', own: Object.assign({ mode: 'AUTO' }, own),
      env: { seaState: 3, windDir: 240, windSpd: 16 },
      ships: [cpaShip(own, 315, 12, 0.1, 20, 1, { name: 'NORDIC STAR', type: 'Bulk carrier', mmsi: '257331000', dest: 'ROTTERDAM' })],
    });
  })();

  /* 4 — stand-on, Rule 17 */
  (function () {
    const own = { x: 0, y: 0, hdg: 90, spd: 12 };
    L.push({
      id: 'r17-stand-on', title: 'Rule 17 — Stand-on vessel', level: 'Intermediate', cat: 'COLREG',
      brief: 'A cargo ship approaches from your port side on a steady bearing. You are the stand-on vessel. Watch whether she takes action.',
      objectives: ['Keep course and speed while the give-way ship can still act (Rule 17(a)(i))', 'If she does not act, take action by your own manoeuvre — not to port for a vessel on your port side (17(c))', 'CPA at least 0.5 NM'],
      grade: { minCpa: 0.5, expect: { rule: 17, ship: 'SILENT RIVER', notPort: true } }, duration: 25,
      ref: { lat: 1.2, lon: 104.1 }, time: '16:10', own: Object.assign({ mode: 'AUTO' }, own),
      env: { seaState: 2, windDir: 45, windSpd: 9 },
      ships: [cpaShip(own, 160, 13, 0.05, 18, -1, { name: 'SILENT RIVER', type: 'Cargo', mmsi: '477120900', dest: 'SINGAPORE' })],
    });
  })();

  /* 5 — overtaking, Rule 13 */
  (function () {
    const own = { x: 0, y: 0, hdg: 330, spd: 15 };
    L.push({
      id: 'r13-overtaking', title: 'Rule 13 — Overtaking', level: 'Beginner', cat: 'COLREG',
      brief: 'You are coming up from more than 22.5° abaft the beam of a slower tanker ahead. You are the overtaking vessel and must keep out of her way until finally past and clear.',
      objectives: ['Read the target\'s true vector — confirm she is slower on a similar course', 'Pass with at least 0.8 NM', 'Do not cut back across her bow until well clear'],
      grade: { minCpa: 0.8, expect: { rule: 13, ship: 'GULF PEARL' } }, duration: 30,
      ref: { lat: 25.4, lon: 55.8 }, time: '07:40', own: Object.assign({ mode: 'AUTO' }, own),
      env: { seaState: 1, windDir: 300, windSpd: 8 },
      ships: [Object.assign(at(own, 333, 3.2), { name: 'GULF PEARL', type: 'Tanker', mmsi: '470551000', hdg: 330, spd: 9, dest: 'FUJAIRAH' })],
    });
  })();

  /* 6 — restricted visibility, Rule 19 */
  (function () {
    const own = { x: 0, y: 0, hdg: 270, spd: 12 };
    L.push({
      id: 'r19-fog', title: 'Rule 19 — Restricted visibility, 5 targets', level: 'Advanced', cat: 'COLREG',
      brief: 'Dense fog, visibility 0.3 NM. You are proceeding at safe speed. Several radar targets — only two carry AIS. No vessel is in sight of another: Rule 19 applies.',
      objectives: ['Acquire all targets and keep a plot', 'Avoid an alteration to port for a vessel forward of the beam (other than one being overtaken)', 'Avoid altering towards a vessel abeam or abaft the beam', 'Keep CPA of 2.0 NM or more'],
      grade: { minCpa: 2.0, expect: { rule: 19, noPortForward: true } }, duration: 35,
      ref: { lat: 51.2, lon: 1.7 }, time: '05:50', own: Object.assign({ mode: 'AUTO' }, own),
      env: { seaState: 2, windDir: 200, windSpd: 6, vis: 'Fog 0.3 NM' },
      ships: [
        cpaShip(own, 95, 11, 0.4, 24, 1, { name: 'TARGET A', type: 'Cargo', ais: false }),
        cpaShip(own, 30, 9, 0.6, 22, -1, { name: 'TARGET B', type: 'Fishing', ais: false }),
        cpaShip(own, 200, 14, 1.0, 28, 1, { name: 'BALTIC WAVE', type: 'Container', mmsi: '211450000' }),
        Object.assign(at(own, 95, 2.4), { name: 'TARGET D', type: 'Ferry', ais: false, hdg: 268, spd: 17 }),
        Object.assign(at(own, 300, 7.5), { name: 'HELGA', type: 'Tug', mmsi: '244870000', hdg: 0, spd: 6 }),
      ],
    });
  })();

  /* 7 — traffic separation scheme, Rule 10 */
  (function () {
    const own = { x: 0, y: -4.5, hdg: 315, spd: 13 };
    const lane = (off) => [[-14 + off, -14 - off], [14 + off, 14 - off]];
    const t = [];
    const along = (d, perp, c, s, extra) => { // position along the 045/225 lanes
      const ux = Math.SQRT1_2, uy = Math.SQRT1_2, px = Math.SQRT1_2, py = -Math.SQRT1_2;
      return Object.assign({ x: ux * d + px * perp, y: uy * d + py * perp, hdg: c, spd: s }, extra);
    };
    t.push(along(-7, 1.6, 45, 14, { name: 'CAPE HORIZON', type: 'Container', mmsi: '636019000' }));
    t.push(along(-12, 2.4, 45, 12, { name: 'ARCTIC FOX', type: 'Tanker', mmsi: '311000200' }));
    t.push(along(-3, 2.0, 45, 10.5, { name: 'TERRA NOVA', type: 'Bulk carrier', mmsi: '538009910' }));
    t.push(along(8, -1.8, 225, 15, { name: 'SEA LION', type: 'Container', mmsi: '219018000' }));
    t.push(along(3, -2.5, 225, 11, { name: 'POLAR BAY', type: 'Cargo', mmsi: '257100100' }));
    t.push(along(1, 0.2, 140, 6, { name: 'FV ANNA', type: 'Fishing', ais: false }));
    L.push({
      id: 'r10-tss', title: 'Rule 10 — Crossing a TSS', level: 'Advanced', cat: 'COLREG',
      brief: 'You must cross a traffic separation scheme (lanes 045°/225°, separation zone between). Rule 10(c): cross on a heading as nearly as practicable at right angles to the direction of traffic flow.',
      objectives: ['Cross the lanes on a heading close to 315° (right angles)', 'Give way to through traffic as COLREGs require', 'Keep CPA of 1.0 NM or more'],
      grade: { minCpa: 1.0, expect: { rule: 10, heading: 315 } }, duration: 40,
      ref: { lat: 50.9, lon: 1.3 }, time: '11:05', own: Object.assign({ mode: 'AUTO' }, own),
      env: { seaState: 3, windDir: 230, windSpd: 20, curDir: 45, curSpd: 1.2 },
      lines: [
        { style: 'tss', pts: lane(-1.2) }, { style: 'tss', pts: lane(1.2) }, { style: 'tssb', pts: lane(-3.6) }, { style: 'tssb', pts: lane(3.6) },
        { style: 'arrow', pts: [[-3.5, -1.0], [-1.3, 1.2]] }, { style: 'arrow', pts: [[3.5, 1.0], [1.3, -1.2]] },
      ],
      ships: t,
    });
  })();

  /* 8 — coastal passage: rain squall, racon, parallel indexing */
  (function () {
    const own = { x: 0, y: 0, hdg: 0, spd: 12 };
    L.push({
      id: 'pi-racon', title: 'Coastal passage — PI, racon and squall', level: 'Intermediate', cat: 'Navigation',
      brief: 'Follow the route north between the mainland (west) and Gull Island. The racon on SKERRY buoy (Morse "K") marks the turn. A heavy rain squall is drifting across the channel.',
      objectives: ['Set a parallel index line on the mainland at 1.5 NM', 'Use RAIN (FTC) and SEA (STC) to keep targets visible in the squall', 'Keep XTD under 0.3 NM and stay 1.0 NM off danger'],
      grade: { minCpa: 0.8, land: 0.8, route: 0.3 }, duration: 35,
      ref: { lat: 58.97, lon: -3.1 }, time: '15:20', own: Object.assign({ mode: 'AUTO' }, own),
      env: { seaState: 3, windDir: 200, windSpd: 22, curDir: 20, curSpd: 0.8 },
      land: [
        land([[-12, -10], [-1.6, -10], [-1.5, -4], [-1.4, 1], [-1.8, 5], [-2.4, 9], [-6, 14], [-12, 14]], 31, 140),
        blob(3.4, 5.5, 1.0, 1.8, 41, 60),
        blob(1.6, 12.5, 2.6, 1.0, 51, 90),
      ],
      buoys: [{ x: 1.4, y: 8.6, type: 'card-w', name: 'SKERRY', racon: 'K' }, { x: 2.2, y: 3.0, type: 'lat-p', name: 'G1' }],
      route: [[0, -2], [0, 8.6], [-2.5, 10.5]],
      rain: [{ x: 2.5, y: 4.2, r: 1.6, i: 0.9, vx: -3, vy: 2 }],
      ships: [
        Object.assign(at(own, 6, 9), { name: 'ISLE TRADER', type: 'Cargo', mmsi: '232006000', hdg: 182, spd: 10 }),
        Object.assign(at(own, 25, 5.3), { name: 'FV MAREE', type: 'Fishing', ais: false, hdg: 300, spd: 3 }),
      ],
    });
  })();

  /* 9 — SART detection */
  (function () {
    const own = { x: 0, y: 0, hdg: 120, spd: 12 };
    L.push({
      id: 'sart', title: 'Search and rescue — radar SART', level: 'Intermediate', cat: 'GMDSS',
      brief: 'A liferaft is reported in your area. Its radar SART (X-band) will show 12 dots outward from its position; as you close within about 1 NM the dots become arcs, then circles.',
      objectives: ['Use X-band, detune off, gain up a little to find the SART', 'Steer for the first (nearest) dot', 'Stop within 0.2 NM'],
      grade: { sartStop: 0.2 }, duration: 40,
      ref: { lat: -34.1, lon: 18.2 }, time: '13:00', own: Object.assign({ mode: 'AUTO' }, own),
      env: { seaState: 4, windDir: 140, windSpd: 25 },
      sart: [{ x: P(128, 6.5)[0], y: P(128, 6.5)[1] }],
      ships: [Object.assign(at(own, 60, 9), { name: 'CAPE AGULHAS', type: 'Bulk carrier', mmsi: '601100200', hdg: 250, spd: 11 })],
    });
  })();

  /* 10 — free sea */
  L.push({
    id: 'blank', title: 'Free sea (instructor builds)', level: 'Any', cat: 'Sandbox',
    brief: 'Open sea, no traffic. Use the Instructor station to add targets, rain, land marks and faults.', objectives: [], duration: 0,
    ref: { lat: 45, lon: -20 }, time: '12:00', own: { x: 0, y: 0, hdg: 0, spd: 12, mode: 'AUTO' }, env: { seaState: 2 }, ships: [],
  });

  /* 11 — gyro / GPS failure drill */
  (function () {
    const own = { x: 0, y: 0, hdg: 200, spd: 13 };
    L.push({
      id: 'sensor-fail', title: 'Sensor failure — GPS and gyro', level: 'Advanced', cat: 'Equipment',
      brief: 'Routine passage. At 4 minutes the GPS will fail; at 10 minutes the gyro develops an error. Spot the warnings, watch how AIS symbols drift off the radar echoes, and switch stabilisation.',
      objectives: ['Acknowledge every alarm and say what it means', 'Notice AIS/radar mismatch — trust radar for collision avoidance', 'Switch to SEA stabilisation when GPS is lost'],
      grade: { minCpa: 1.0 }, duration: 25,
      ref: { lat: 43.2, lon: 7.4 }, time: '20:15', own: Object.assign({ mode: 'AUTO' }, own),
      env: { seaState: 2, windDir: 90, windSpd: 12, curDir: 260, curSpd: 0.7 },
      script: [{ at: 240, fault: { gpsFail: true } }, { at: 600, fault: { gyroErr: 4 } }],
      ships: [
        cpaShip(own, 25, 12, 0.8, 16, 1, { name: 'AZUR', type: 'Ferry', mmsi: '228300400' }),
        cpaShip(own, 300, 9, 1.4, 22, -1, { name: 'LIGURIA', type: 'Cargo', mmsi: '247220700' }),
      ],
    });
  })();

  R.SCENARIOS = L;
  R.scenarioById = (id) => L.find((s) => s.id === id);

  /* Daily challenge: a reproducible random encounter set for today's date. */
  R.dailyScenario = function (dateStr) {
    const d = dateStr || new Date().toISOString().slice(0, 10);
    const seed = Number(d.replace(/-/g, ''));
    const rnd = R.rng(seed);
    const hdg = Math.round(rnd() * 36) * 10;
    const own = { x: 0, y: 0, hdg, spd: 12 + Math.round(rnd() * 4) };
    const n = 3 + Math.floor(rnd() * 3);
    const types = Object.keys(R.SHIP_TYPES);
    const names = ['ATLAS', 'BOREAS', 'CORAL SEA', 'DELTA KING', 'EOS', 'FALCON', 'GRANITE', 'HALCYON', 'IONIAN', 'JADE STAR', 'KESTREL', 'LUNA', 'MERIDIAN', 'NEPTUNE BAY', 'OSPREY'];
    const fog = rnd() < 0.4;
    const ships = [];
    for (let i = 0; i < n; i++) {
      const type = types[Math.floor(rnd() * types.length)];
      const rel = [0, 30, 60, 300, 330, 90, 270, 180][Math.floor(rnd() * 8)] + (rnd() - 0.5) * 30;
      const spd = type === 'Fishing' || type === 'Sailing' || type === 'Pleasure craft' ? 4 + rnd() * 4 : 9 + rnd() * 10;
      const c = R.w360(hdg + 180 + rel + (rnd() - 0.5) * 40);
      const cpa = rnd() * 0.8, tcpa = 12 + rnd() * 18;
      const s = cpaShip(own, Math.round(c), +spd.toFixed(1), +cpa.toFixed(2), tcpa, rnd() < 0.5 ? 1 : -1,
        { name: names[Math.floor(rnd() * names.length)] + (i ? ' ' + (i + 1) : ''), type, ais: rnd() < 0.7, act: spd > 8.9 ? ['rules', 'rules', 'late', 'none'][Math.floor(rnd() * 4)] : 'none' });
      ships.push(s);
    }
    return {
      id: 'daily-' + d, title: 'Daily challenge ' + d, level: 'Mixed', cat: 'Daily',
      brief: (fog ? 'Restricted visibility (fog). Rule 19 applies. ' : 'Clear visibility. Steering and sailing rules (Section II) apply. ') + n + ' vessels in the area. Same picture for every student today — compare your score.',
      objectives: ['Acquire every target', 'Keep CPA of 1.0 NM or more', 'Act early and substantially; return to course when clear'],
      grade: { minCpa: 1.0, expect: fog ? { rule: 19, noPortForward: true } : null }, duration: 30,
      ref: { lat: 40 + rnd() * 10, lon: -20 + rnd() * 10 }, time: fog ? '06:10' : '11:30',
      own: Object.assign({ mode: 'AUTO' }, own), env: { seaState: 1 + Math.floor(rnd() * 4), windDir: Math.floor(rnd() * 360), windSpd: 8 + Math.floor(rnd() * 20), vis: fog ? 'Fog' : 'Good' },
      ships,
    };
  };
})();
