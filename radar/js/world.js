/* XSDAR — world model: own ship dynamics, traffic, environment, faults, commands. */
(function () {
  'use strict';
  const R = window.R;

  function defOwn() {
    return {
      name: 'OWN SHIP', x: 0, y: 0, hdg: 0, rot: 0, stw: 0, rudder: 0, rudderOrder: 0,
      tele: R.TELE_STOP, teleAck: R.TELE_STOP, teleAt: 0, rpm: 0, mode: 'AUTO', setCourse: 0, nfu: 0, wheel: 0,
      len: 180, beam: 30, maxSpd: 16.5, K: 0.018, T: 25, antennaH: 30, gx: 0, gy: 0, aground: false,
    };
  }

  class World {
    constructor() { this.listeners = []; this.reset(); }
    on(fn) { this.listeners.push(fn); }
    emit(type, data) { for (const f of this.listeners) f(type, data); }

    reset() {
      this.t = 0; this.paused = false; this.scale = 1;
      this.clock0 = Date.UTC(2026, 0, 1, 9, 0, 0);
      this.ref = { lat: 45.92, lon: -31.45 };
      this.own = defOwn();
      this.ships = []; this.land = []; this.buoys = []; this.rain = []; this.sart = []; this.lines = []; this.route = [];
      this.env = { seaState: 2, windDir: 270, windSpd: 12, curDir: 90, curSpd: 0, vis: 'Good' };
      this.faults = { gyroFail: false, gyroErr: 0, gpsFail: false, logFail: false, aisFail: false, magnetron: 1, radarFail: false, interference: false };
      this.events = []; this.stats = { minRange: {}, minRangeT: {}, collisions: [], aground: false, orders: 0 };
      this.scn = { id: 'blank', title: 'Free sea', brief: '', objectives: [] };
      this.landVer = (this.landVer || 0) + 1;
      this._sens = { hdg: 0, x: 0, y: 0, drX: 0, drY: 0, gpsWasOk: true, gyroHold: 0 };
      this.collided = {}; this.script = [];
    }

    load(scn) {
      this.reset();
      const s = JSON.parse(JSON.stringify(scn));
      this.scn = { id: s.id || 'custom', title: s.title || 'Custom exercise', brief: s.brief || '', objectives: s.objectives || [], duration: s.duration || 0, grade: s.grade || null };
      if (s.ref) this.ref = s.ref;
      if (s.time) { const [h, m] = s.time.split(':').map(Number); this.clock0 = Date.UTC(2026, 0, 1, h, m, 0); }
      Object.assign(this.own, { blind: s.id && /^lesson-/.test(s.id) ? [] : [[180, 5, 0.04], [0, 1.4, 0.5]] }, s.own || {});
      const o = this.own;
      o.setCourse = s.own && s.own.setCourse != null ? s.own.setCourse : o.hdg;
      if (o.spd != null) { o.stw = o.spd; delete o.spd; }
      if (s.own && s.own.maxSpd == null && s.own.tele == null && o.stw > 3) { o.maxSpd = (o.stw * 16.5) / 14; o.tele = 8; } // scenario speed = FULL AHEAD
      else if (!s.own || s.own.tele == null) o.tele = this.teleFor(o.stw);
      o.teleAck = o.tele; o.rpm = R.TELE[o.tele].rpm;
      Object.assign(this.env, s.env || {});
      Object.assign(this.faults, s.faults || {});
      this.land = (s.land || []).map((p) => ({ h: p.h || 60, name: p.name || '', pts: p.pts, box: R.polyBox(p.pts) }));
      this.buoys = (s.buoys || []).map((b) => Object.assign({ id: R.uid('b'), type: 'lat', rcs: 12, h: 4 }, b));
      this.rain = (s.rain || []).map((r) => Object.assign({ id: R.uid('r'), vx: 0, vy: 0, i: 0.6 }, r));
      this.sart = (s.sart || []).map((r) => Object.assign({ id: R.uid('s'), on: true }, r));
      this.lines = s.lines || [];
      this.route = s.route || [];
      this.script = (s.script || []).slice().sort((a, b) => a.at - b.at);
      for (const sh of s.ships || []) this.addShip(sh);
      this.landVer++;
      this._sens = { hdg: o.hdg, x: o.x, y: o.y, drX: o.x, drY: o.y, gpsWasOk: true, gyroHold: o.hdg };
      this.log('sys', 'Exercise loaded: ' + this.scn.title);
      this.emit('load');
    }
    teleFor(spd) {
      let best = R.TELE_STOP, bd = 1e9;
      R.TELE.forEach((t, i) => { const d = Math.abs(t.spd * this.own.maxSpd / 16.5 - spd); if (d < bd) { bd = d; best = i; } });
      return best;
    }

    addShip(sh) {
      const type = R.SHIP_TYPES[sh.type] ? sh.type : 'Cargo';
      const d = R.SHIP_TYPES[type];
      const s = Object.assign({
        id: R.uid('s'), name: 'VESSEL', type, mmsi: String(200000000 + Math.floor(Math.random() * 599999999)),
        callsign: '', imo: '', x: 0, y: 0, hdg: 0, spd: 10, len: d.len, beam: d.beam, rcs: d.rcs, h: d.h,
        ais: true, aisClass: 'A', status: type === 'Fishing' ? 'Engaged in fishing' : (type === 'Sailing' ? 'Under way sailing' : 'Under way using engine'), act: 'none',
        dest: '', draught: 8.5, rotMax: 0, accel: 0, sched: [], rot: 0,
      }, sh);
      if (s.cOrd == null) s.cOrd = s.hdg;
      if (s.sOrd == null) s.sOrd = s.spd;
      if (!s.rotMax) s.rotMax = s.len > 150 ? 20 : s.len > 60 ? 35 : 60; // deg/min
      if (!s.accel) s.accel = s.len > 150 ? 0.6 : s.len > 60 ? 1.2 : 3; // kn/min
      if (!s.callsign) s.callsign = String.fromCharCode(65 + (s.mmsi.charCodeAt(3) % 26)) + s.mmsi.slice(-4);
      this.ships.push(s);
      return s;
    }
    ship(id) { return this.ships.find((s) => s.id === id); }

    log(kind, text) {
      const e = { t: this.t, kind, text };
      this.events.push(e);
      if (this.events.length > 400) this.events.shift();
      this.emit('event', e);
    }
    now() { return this.clock0 + this.t * 1000; }

    /* ---- simulation step ---- */
    step(dt) {
      if (this.paused || dt <= 0) return;
      const h = 0.1;
      let rem = dt;
      while (rem > 1e-6) { const d = Math.min(h, rem); this._step(d); rem -= d; }
    }
    _step(dt) {
      this.t += dt;
      while (this.script.length && this.script[0].at <= this.t) { const q = this.script.shift(); if (q.fault) this.apply({ op: 'fault', props: q.fault }); if (q.msg) this.apply({ op: 'msg', text: q.msg }); }
      const env = this.env;
      const [cx, cy] = R.vel(env.curDir, env.curSpd);
      this._stepOwn(dt, cx, cy);
      for (const s of this.ships) {
        while (s.sched && s.sched.length && s.sched[0].at <= this.t) {
          const o = s.sched.shift();
          if (o.c != null) s.cOrd = R.w360(o.c);
          if (o.s != null) s.sOrd = o.s;
        }
        if (s.act && s.act !== 'none' && this.t - (s.lk || 0) > 2) { s.lk = this.t; R.CR.steer(this, s); }
        const dc = R.w180(s.cOrd - s.hdg);
        const maxTurn = (s.rotMax / 60) * dt;
        const turn = R.clamp(dc, -maxTurn, maxTurn);
        s.hdg = R.w360(s.hdg + turn);
        s.rot = Math.abs(dc) > 0.05 ? (turn / dt) * 60 : 0;
        const ds = s.sOrd - s.spd, maxA = (s.accel / 60) * dt;
        s.spd += R.clamp(ds, -maxA, maxA);
        const [vx, vy] = R.vel(s.hdg, s.spd);
        s.gx = vx + cx; s.gy = vy + cy;
        s.x += (s.gx / 3600) * dt; s.y += (s.gy / 3600) * dt;
      }
      for (const r of this.rain) { r.x += ((r.vx || 0) / 3600) * dt; r.y += ((r.vy || 0) / 3600) * dt; }
      this._sensors(dt);
      this._checks();
    }

    _stepOwn(dt, cx, cy) {
      const o = this.own;
      // engine room answers the telegraph after a short delay
      if (o.teleAck !== o.tele && this.t - o.teleAt > 2) { o.teleAck = o.tele; this.emit('teleAck', o.tele); }
      const tgtRpm = R.TELE[o.teleAck].rpm;
      const rr = (tgtRpm * o.rpm < 0 ? 4 : 2.5) * dt;
      o.rpm += R.clamp(tgtRpm - o.rpm, -rr, rr);
      const spdFor = (rpm) => { // map rpm through the telegraph table (piecewise linear)
        const T = R.TELE; const k = o.maxSpd / 16.5;
        for (let i = 0; i < T.length - 1; i++) {
          if (rpm >= T[i].rpm && rpm <= T[i + 1].rpm) {
            const f = (rpm - T[i].rpm) / (T[i + 1].rpm - T[i].rpm || 1);
            return (T[i].spd + f * (T[i + 1].spd - T[i].spd)) * k;
          }
        }
        return rpm > 0 ? T[T.length - 1].spd * k : T[0].spd * k;
      };
      let vT = spdFor(o.rpm);
      vT *= 1 - 0.3 * Math.pow(Math.abs(o.rudder) / 35, 1.5); // speed loss under helm
      const Tv = o.rpm * o.stw < -0.1 || vT < o.stw ? 260 : 200;
      o.stw += ((vT - o.stw) / Tv) * dt * (1 + Math.abs(vT - o.stw) / 10);
      if (o.aground) { o.stw = 0; o.rot = 0; }

      // steering gear
      if (o.mode === 'AUTO') {
        const err = R.w180(o.setCourse - o.hdg);
        o.rudderOrder = R.clamp(1.5 * err - 25 * o.rot, -20, 20);
      } else if (o.mode === 'NFU') {
        if (o.nfu) o.rudderOrder = R.clamp(o.rudder + o.nfu * 3, -35, 35);
        else o.rudderOrder = o.rudder;
      } else {
        o.rudderOrder = R.clamp(o.wheel, -35, 35);
      }
      const rRate = 2.4 * dt;
      o.rudder += R.clamp(o.rudderOrder - o.rudder, -rRate, rRate);

      // Nomoto first-order yaw with speed-dependent effectiveness and propeller wash
      let f = R.clamp(o.stw / 12, -0.25, 1.35);
      if (o.rpm > 0) f = Math.max(f, 0.3 * (o.rpm / 74));
      if (o.stw < 0) f = Math.min(f, 0.1);
      o.rot += ((o.K * o.rudder * f - o.rot) / o.T) * dt;
      // wind weathercocking (small)
      o.hdg = R.w360(o.hdg + o.rot * dt);
      const [vx, vy] = R.vel(o.hdg, o.stw);
      o.gx = vx + cx; o.gy = vy + cy;
      if (!o.aground) { o.x += (o.gx / 3600) * dt; o.y += (o.gy / 3600) * dt; }
    }

    /* Sensor outputs seen by the radar (with injected faults). */
    _sensors(dt) {
      const o = this.own, f = this.faults, s = this._sens;
      if (f.gyroFail) { /* frozen */ } else s.gyroHold = R.w360(o.hdg + (f.gyroErr || 0));
      s.hdg = s.gyroHold;
      const stw = f.logFail ? 0 : o.stw;
      if (f.gpsFail) {
        if (s.gpsWasOk) { s.drX = s.x; s.drY = s.y; s.gpsWasOk = false; this.log('fault', 'GPS position lost — radar in DR'); }
        const [dx, dy] = R.vel(s.hdg, stw);
        s.drX += (dx / 3600) * dt; s.drY += (dy / 3600) * dt;
        s.x = s.drX; s.y = s.drY; s.gx = dx; s.gy = dy;
      } else {
        s.gpsWasOk = true; s.x = o.x; s.y = o.y; s.gx = o.gx; s.gy = o.gy;
      }
      s.stw = stw;
    }
    sensors() {
      const s = this._sens, f = this.faults;
      return { hdg: s.hdg, x: s.x, y: s.y, gx: s.gx, gy: s.gy, stw: s.stw, gyroOk: !f.gyroFail, gpsOk: !f.gpsFail, logOk: !f.logFail,
        cog: R.brg(s.gx, s.gy), sog: Math.hypot(s.gx, s.gy) };
    }

    _checks() {
      const o = this.own;
      for (const s of this.ships) {
        const d = Math.hypot(s.x - o.x, s.y - o.y);
        if (this.stats.minRange[s.id] == null || d < this.stats.minRange[s.id]) { this.stats.minRange[s.id] = d; this.stats.minRangeT[s.id] = this.t; }
        const lim = ((o.len + s.len) / 2 / 1852) * 0.8;
        if (d < lim && !this.collided[s.id]) {
          this.collided[s.id] = true;
          this.stats.collisions.push({ t: this.t, name: s.name });
          this.log('alarm', 'COLLISION with ' + s.name);
          this.emit('collision', s);
        }
      }
      if (!o.aground) {
        for (const p of this.land) {
          if (o.x >= p.box[0] && o.x <= p.box[2] && o.y >= p.box[1] && o.y <= p.box[3] && R.pointInPoly(o.x, o.y, p.pts)) {
            o.aground = true; this.stats.aground = true; o.stw = 0;
            this.log('alarm', 'OWN SHIP AGROUND'); this.emit('aground'); break;
          }
        }
      }
    }

    /* ---- commands (from UI or instructor) ---- */
    apply(c) {
      const o = this.own;
      switch (c.op) {
        case 'load': this.load(c.scn); break;
        case 'pause': this.paused = !!c.v; this.log('sys', c.v ? 'Simulation paused' : 'Simulation running'); break;
        case 'scale': this.scale = c.v; this.log('sys', 'Time ×' + c.v); break;
        case 'tele': if (o.tele !== c.v) { o.tele = R.clamp(c.v, 0, R.TELE.length - 1); o.teleAt = this.t; this.stats.orders++; this.log('order', 'Telegraph ' + R.TELE[o.tele].n); } break;
        case 'mode': o.mode = c.v; if (c.v === 'AUTO') o.setCourse = c.course != null ? c.course : Math.round(o.hdg); if (c.v === 'HAND') o.wheel = Math.round(o.rudder); this.log('order', 'Steering ' + c.v + (c.v === 'AUTO' ? ' course ' + R.fb(o.setCourse).slice(0, 3) + '°' : '')); break;
        case 'course': o.setCourse = R.w360(c.v); this.stats.orders++; this.log('order', 'Autopilot course ' + String(Math.round(o.setCourse)).padStart(3, '0') + '°'); break;
        case 'wheel': o.wheel = R.clamp(c.v, -35, 35); if (c.log) { this.stats.orders++; this.log('order', 'Helm ' + (o.wheel === 0 ? 'midships' : Math.abs(o.wheel) + '° ' + (o.wheel > 0 ? 'starboard' : 'port'))); } break;
        case 'nfu': o.nfu = c.v; break;
        case 'own': Object.assign(o, c.props); if (c.props.stw != null) o.tele = this.teleFor(c.props.stw), o.teleAck = o.tele, o.rpm = R.TELE[o.tele].rpm; if (c.props.hdg != null) o.setCourse = c.props.hdg; o.aground = false; this.log('instr', 'Own ship repositioned'); break;
        case 'addShip': { const s = this.addShip(c.ship); this.log('instr', 'Target added: ' + s.name); break; }
        case 'updShip': { const s = this.ship(c.id); if (s) { Object.assign(s, c.props); if (c.props.hdg != null && c.props.cOrd == null) s.cOrd = s.hdg; if (c.props.spd != null && c.props.sOrd == null) s.sOrd = s.spd; } break; }
        case 'delShip': this.ships = this.ships.filter((s) => s.id !== c.id); break;
        case 'order': { const s = this.ship(c.id); if (s) { if (c.rot) s.rotMax = c.rot; if (c.at) { s.sched.push({ at: c.at, c: c.c, s: c.s }); s.sched.sort((a, b) => a.at - b.at); } else { if (c.c != null) s.cOrd = R.w360(c.c); if (c.s != null) s.sOrd = c.s; } this.log('instr', s.name + ' ordered ' + (c.c != null ? 'course ' + Math.round(c.c) + '° ' : '') + (c.s != null ? 'speed ' + c.s + ' kn' : '') + (c.at ? ' at ' + R.fmm(c.at / 60) : '')); } break; }
        case 'env': Object.assign(this.env, c.props); break;
        case 'fault': Object.assign(this.faults, c.props); this.log('fault', 'Fault state changed: ' + Object.keys(c.props).map((k) => k + '=' + c.props[k]).join(', ')); break;
        case 'addRain': this.rain.push(Object.assign({ id: R.uid('r'), vx: 0, vy: 0, i: 0.6 }, c.rain)); break;
        case 'delRain': this.rain = this.rain.filter((r) => r.id !== c.id); break;
        case 'addBuoy': this.buoys.push(Object.assign({ id: R.uid('b'), type: 'lat', rcs: 12, h: 4 }, c.buoy)); break;
        case 'delBuoy': this.buoys = this.buoys.filter((r) => r.id !== c.id); break;
        case 'addSart': this.sart.push(Object.assign({ id: R.uid('s'), on: true }, c.sart)); this.log('instr', 'SART activated'); break;
        case 'delSart': this.sart = this.sart.filter((r) => r.id !== c.id); break;
        case 'brief': this.scn.brief = c.text; break;
        case 'msg': this.emit('msg', c.text); this.log('instr', 'Message: ' + c.text); break;
      }
      this.emit('cmd', c);
    }

    /* Serialisable snapshot (for instructor and for saving exercises). */
    snapshot(withLand) {
      const o = this.own;
      const snap = {
        t: this.t, paused: this.paused, scale: this.scale, clock: this.now(), ref: this.ref,
        own: { x: o.x, y: o.y, hdg: o.hdg, stw: o.stw, gx: o.gx, gy: o.gy, rot: o.rot, rudder: o.rudder, rudderOrder: o.rudderOrder, tele: o.tele, teleAck: o.teleAck, rpm: o.rpm, mode: o.mode, setCourse: o.setCourse, len: o.len, name: o.name, aground: o.aground, maxSpd: o.maxSpd },
        ships: this.ships.map((s) => ({ id: s.id, name: s.name, type: s.type, mmsi: s.mmsi, callsign: s.callsign, x: s.x, y: s.y, hdg: s.hdg, spd: s.spd, cOrd: s.cOrd, sOrd: s.sOrd, gx: s.gx, gy: s.gy, len: s.len, beam: s.beam, ais: s.ais, aisClass: s.aisClass, status: s.status, dest: s.dest, rcs: s.rcs, h: s.h, rotMax: s.rotMax, sched: s.sched, act: s.act })),
        env: this.env, faults: this.faults, rain: this.rain, buoys: this.buoys, sart: this.sart, scn: this.scn,
        stats: this.stats, landVer: this.landVer, events: this.events.slice(-40),
      };
      if (withLand) { snap.land = this.land.map((p) => ({ h: p.h, name: p.name, pts: p.pts })); snap.lines = this.lines; snap.route = this.route; }
      return snap;
    }
    /* Current situation as a reusable exercise definition. */
    toScenario() {
      const s = this.snapshot(true), o = this.own;
      return {
        id: 'custom-' + Date.now().toString(36), title: this.scn.title, brief: this.scn.brief, objectives: this.scn.objectives, duration: this.scn.duration, grade: this.scn.grade,
        ref: this.ref, time: R.fclock(this.now()).slice(0, 5),
        own: { x: o.x, y: o.y, hdg: o.hdg, spd: o.stw, tele: o.tele, mode: o.mode, setCourse: o.setCourse, len: o.len, beam: o.beam, maxSpd: o.maxSpd, name: o.name },
        env: s.env, faults: s.faults, land: s.land, lines: s.lines, route: s.route,
        buoys: s.buoys.map((b) => { const c = Object.assign({}, b); delete c.id; return c; }),
        rain: s.rain.map((b) => { const c = Object.assign({}, b); delete c.id; return c; }),
        sart: s.sart.map((b) => { const c = Object.assign({}, b); delete c.id; return c; }),
        ships: s.ships.map((b) => { const c = Object.assign({}, b); delete c.id; delete c.gx; delete c.gy; c.sched = (c.sched || []).map((q) => ({ at: q.at - this.t, c: q.c, s: q.s })).filter((q) => q.at > 0); return c; }),
      };
    }
  }
  R.World = World;
})();
