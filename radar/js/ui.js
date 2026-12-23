/* XSDAR — operator panels, conning (telegraph + steering), menus, PPI interaction. */
(function () {
  'use strict';
  const R = window.R;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const cyc = (arr, v) => arr[(arr.indexOf(v) + 1) % arr.length];

  class UI {
    constructor(app) {
      this.app = app; this.w = app.w; this.st = app.st; this.trk = app.trk; this.al = app.al;
      this.vals = {};
      this.build();
      this.bind();
    }
    get ppi() { return this.app.ppi; }

    /* ---------------- events ---------------- */
    bind() {
      const app = this.app;
      document.addEventListener('click', (e) => {
        const t = e.target.closest('[data-a]');
        if (!$('#ctx').hidden && !e.target.closest('#ctx')) this.hideCtx();
        if (!t) return;
        this.action(t.dataset.a, t.dataset.n, t, e);
      });
      // hold buttons: HL OFF, NFU
      document.addEventListener('pointerdown', (e) => {
        const h = e.target.closest('[data-a="hloff"]'); if (h) { this.st.hlOff = true; if (this.app.flags) this.app.flags.hloff = true; }
        const n = e.target.closest('[data-hold]'); if (n) { this.w.apply({ op: 'nfu', v: +n.dataset.hold }); if (this.app.flags) this.app.flags.nfu = true; }
      });
      const up = () => { this.st.hlOff = false; if (this.w.own.nfu) this.w.apply({ op: 'nfu', v: 0 }); };
      document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
      // gain/sea/rain/tune bars
      for (const bar of $$('.bar')) {
        const k = bar.dataset.bar, track = $('.track', bar);
        const set = (e) => {
          const r = track.getBoundingClientRect(); const v = Math.round(R.clamp((e.clientX - r.left) / r.width, 0, 1) * 100);
          if (k === 'gain') this.st.gain = v;
          if (k === 'sea') { this.st.sea = v; this.st.autoSea = false; }
          if (k === 'rain') { this.st.rain = v; this.st.autoRain = false; }
          if (k === 'tune') { this.st.tune = v; this.st.tuneAuto = false; }
          this.app.save();
        };
        track.addEventListener('pointerdown', (e) => { track.setPointerCapture(e.pointerId); set(e); track.onpointermove = set; });
        track.addEventListener('pointerup', () => { track.onpointermove = null; });
      }
      // keyboard
      window.addEventListener('keydown', (e) => {
        if (e.target.matches('input, textarea, select')) return;
        const o = this.w.own, big = e.shiftKey ? 10 : 1;
        switch (e.key) {
          case '+': case '=': case 'PageUp': this.action('rng+'); break;
          case '-': case '_': case 'PageDown': this.action('rng-'); break;
          case 'ArrowLeft': case 'ArrowRight': {
            const d = e.key === 'ArrowLeft' ? -1 : 1;
            if (o.mode === 'AUTO') this.w.apply({ op: 'course', v: Math.round(o.setCourse) + d * big });
            else if (o.mode === 'HAND') this.w.apply({ op: 'wheel', v: o.wheel + d * 5 * (e.shiftKey ? 2 : 1), log: true });
            e.preventDefault(); break;
          }
          case 'ArrowUp': this.action('tele', Math.min(R.TELE.length - 1, o.tele + 1)); e.preventDefault(); break;
          case 'ArrowDown': this.action('tele', Math.max(0, o.tele - 1)); e.preventDefault(); break;
          case 'a': case 'A': this.action('ack'); break;
          case 't': case 'T': this.action('tx'); break;
          case 'p': case 'P': this.action('pause'); break;
          case 'm': case 'M': this.action('map'); break;
          case 'h': case 'H': this.st.hlOff = true; if (this.app.flags) this.app.flags.hloff = true; break;
          case 'Escape': this.closeModal(); this.hideCtx(); this.st.pending = null; this.st.active = null; break;
        }
      });
      window.addEventListener('keyup', (e) => { if (e.key === 'h' || e.key === 'H') this.st.hlOff = false; });
      this.bindPPI();
      this.bindWheel();
    }

    action(a, n, el, ev) {
      const st = this.st, w = this.w, app = this.app;
      if (app.flags) app.flags[a] = true;
      const save = () => app.save();
      switch (a) {
        case 'rng+': st.rangeIdx = Math.min(R.RANGES.length - 1, st.rangeIdx + 1); save(); break;
        case 'rng-': st.rangeIdx = Math.max(0, st.rangeIdx - 1); save(); break;
        case 'rings': st.rings = !st.rings; save(); break;
        case 'orient': st.orient = cyc(['NUP', 'HUP', 'CUP'], st.orient); if (st.orient === 'CUP') st.cupRef = Math.round(w.sensors().hdg); if (st.orient === 'HUP' && st.motion === 'TM') st.motion = 'RM'; save(); break;
        case 'motion': st.motion = st.motion === 'RM' ? 'TM' : 'RM'; if (st.motion === 'TM' && st.orient === 'HUP') st.orient = 'NUP'; this.toast(st.motion === 'TM' ? 'True motion — own ship moves across the screen and resets automatically' : 'Relative motion'); save(); break;
        case 'band': st.band = st.band === 'X' ? 'S' : 'X'; this.toast(st.band === 'S' ? 'S-band: less rain and sea clutter, wider beam, no SART response' : 'X-band: sharper bearing, more clutter, detects SART'); save(); break;
        case 'pulse': st.pulse = cyc(['AUTO', 'SP', 'MP', 'LP'], st.pulse); save(); break;
        case 'stab': st.stab = st.stab === 'GND' ? 'SEA' : 'GND'; save(); break;
        case 'ir': st.ir = !st.ir; save(); break;
        case 'enh': st.enh = !st.enh; save(); break;
        case 'map': st.map = !st.map; save(); break;
        case 'auto-sea': st.autoSea = !st.autoSea; save(); break;
        case 'auto-rain': st.autoRain = !st.autoRain; save(); break;
        case 'auto-tune': st.tuneAuto = !st.tuneAuto; save(); break;
        case 'auto-gain': break;
        case 'tx':
          if (st.tx) { st.tx = false; w.log('student', 'Radar to STAND-BY'); }
          else { st.tx = true; if (!app.warmedUp) { st.warm = 4; app.warmedUp = true; } w.log('student', 'Radar TRANSMIT'); }
          break;
        case 'offset': st.eblOffset = !st.eblOffset; if (st.eblOffset) { st.pending = 'ebl2origin'; st.ebl[1].on = true; this.toast('Click the PPI to place the EBL2 origin'); } else st.ebl2Origin = null; break;
        case 'mark': st.pending = 'mark'; this.toast('Click the PPI to drop a mark'); break;
        case 'pi': this.piDialog(); break;
        case 'trial': this.trialDialog(); break;
        case 'trialOn': st.trial.on = !st.trial.on; if (st.trial.on && st.trial.s === 12 && st.trial.c === 0) { const s = w.sensors(); st.trial.c = Math.round(s.hdg); st.trial.s = +s.stw.toFixed(1); } break;
        case 'ebl0': case 'ebl1': case 'vrm0': case 'vrm1': {
          const arr = a.startsWith('ebl') ? st.ebl : st.vrm, i = +a.slice(3);
          if (!arr[i].on) { arr[i].on = true; st.active = a; }
          else if (st.active !== a) st.active = a;
          else { arr[i].on = false; st.active = null; }
          if (st.active === a) this.toast('Click or drag on the PPI to set ' + a.slice(0, 3).toUpperCase() + (i + 1) + ' — mouse wheel for fine adjustment');
          save(); break;
        }
        case 'az0': case 'az1': { const z = st.az[+a.slice(2)]; z.on = !z.on; if (z.on) this.toast('Acquisition zone ' + (+a.slice(2) + 1) + ': ' + z.r1 + '–' + z.r2 + ' NM. Change it under MENU › ARPA.'); save(); break; }
        case 'offcent':
          if (st.motion === 'TM') { this.toast('Off-centring is automatic in true motion'); break; }
          if (st.offX || st.offY) { st.offX = 0; st.offY = 0; }
          else { st.pending = 'offcent'; this.toast('Click the PPI where own ship should be (up to 75% of the radius)'); }
          save(); break;
        case 'trails': st.trails = cyc(['T', 'R', 'OFF'], st.trails); if (st.trails !== 'OFF') this.ppi.clearTrails(); save(); break;
        case 'brill': st.brill = cyc([1, 0.8, 0.6, 0.4], st.brill); save(); break;
        case 'palette': st.palette = cyc(['day', 'dusk', 'night'], st.palette); this.applyPalette(); save(); break;
        case 'ack': this.al.ack(); break;
        case 'menu': this.menu(); break;
        
        case 'sysmenu': this.sysMenu(); break;
        case 'vecMode': st.vecMode = st.vecMode === 'T' ? 'R' : 'T'; save(); break;
        case 'vecMin': st.vecMin = cyc([3, 6, 12, 15, 30], st.vecMin); save(); break;
        case 'cpaLim': st.cpaLim = cyc([0.5, 1, 1.5, 2, 3], st.cpaLim); save(); break;
        case 'tcpaLim': st.tcpaLim = cyc([6, 12, 18, 24, 30], st.tcpaLim); save(); break;
        case 'ttOn': st.ttOn = !st.ttOn; save(); break;
        case 'aisOn': st.aisOn = !st.aisOn; save(); break;
        case 'aisFilter': st.aisFilter = cyc([0, 3, 6, 12, 24], st.aisFilter); save(); break;
        case 'ppInt': st.ppInt = cyc([0, 30, 60, 120, 180, 360], st.ppInt); save(); break;
        case 'ttList': this.listDialog('tt'); break;
        case 'aisList': this.listDialog('ais'); break;
        case 'alarmList': this.alarmDialog(); break;
        case 'tcancel': { this.trk.cancel(+n); break; }
        case 'tact': { const r = this.trk.ais.get(n); if (r) r.act = !r.act; break; }
        case 'tunsel': this.trk.sel = this.trk.sel.filter((k) => k !== n); break;
        case 'tele': w.apply({ op: 'tele', v: +n }); R.audio.bell(); break;
        case 'mode': w.apply({ op: 'mode', v: n }); break;
        case 'crs': w.apply({ op: 'course', v: Math.round(w.own.setCourse) + +n }); break;
        case 'helm': if (w.own.mode !== 'HAND') w.apply({ op: 'mode', v: 'HAND' }); w.apply({ op: 'wheel', v: +n, log: true }); break;
        case 'brief': this.briefDialog(); break;
        case 'mclose': this.closeModal(); break;
        default: if (app.action) app.action(a, n, el, ev);
      }
      this.refresh(true);
    }

    /* ---------------- PPI mouse ---------------- */
    bindPPI() {
      const oc = () => this.ppi.oc;
      const host = $('#ppiHost');
      const pos = (e) => { const r = oc().getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      host.addEventListener('pointermove', (e) => {
        if (e.target !== oc()) return;
        const [px, py] = pos(e); const p = this.ppi;
        if (!p.inCircle(px, py)) return;
        this.cursor = p.s2w(px, py);
        if (this.drag && this.st.active) this.setActiveAt(this.cursor);
      });
      host.addEventListener('pointerdown', (e) => {
        if (e.target !== oc() || e.button !== 0) return;
        const [px, py] = pos(e); const p = this.ppi;
        if (!p.inCircle(px, py)) return;
        const wp = p.s2w(px, py);
        this.hideCtx();
        const st = this.st;
        if (st.pending) { this.doPending(wp, px, py); return; }
        const tol = (this.touch ? 26 : 14) / p.scale;
        const hit = this.trk.pick(wp[0], wp[1], tol);
        if (hit) {
          // a second click on a selected AIS symbol acquires the radar echo under it
          if (hit.kind === 'ais' && !hit.ais.tt && this.trk.sel.includes(hit.key)) { const t = this.trk.acquireAt(hit.ais.px, hit.ais.py); this.toast(t ? 'Echo acquired as TT ' + t.num : 'No echo to acquire here'); }
          this.trk.select(hit.key);
          if (hit.kind === 'ais' && !hit.ais.act) hit.ais.act = true;
          return;
        }
        if (st.active) { this.drag = true; oc().setPointerCapture(e.pointerId); this.setActiveAt(wp); return; }
        const tt = this.trk.acquireAt(wp[0], wp[1], false, this.touch ? tol : 0);
        if (!tt && this.trk.tts.length >= 40) this.toast('40 targets are being tracked. Cancel one first');
        if (tt) { this.trk.select('tt:' + tt.num); this.toast('TT ' + tt.num + ' acquired — vector after about 1 minute, full accuracy after 3'); }
      });
      host.addEventListener('pointerup', () => { this.drag = false; });
      host.addEventListener('wheel', (e) => {
        if (e.target !== oc()) return;
        e.preventDefault();
        const st = this.st, d = e.deltaY < 0 ? 1 : -1;
        if (st.active && st.active.startsWith('ebl')) { const E = st.ebl[+st.active.slice(3)]; E.brg = R.w360(+(E.brg + d * (e.shiftKey ? 1 : 0.1)).toFixed(1)); }
        else if (st.active && st.active.startsWith('vrm')) { const V = st.vrm[+st.active.slice(3)]; V.rng = Math.max(0, +(V.rng + d * R.RANGES[st.rangeIdx] / 300 * (e.shiftKey ? 10 : 1)).toFixed(3)); }
        else this.action(d > 0 ? 'rng-' : 'rng+');
      }, { passive: false });
      host.addEventListener('contextmenu', (e) => {
        if (e.target !== oc()) return;
        e.preventDefault();
        const [px, py] = pos(e); if (!this.ppi.inCircle(px, py)) return;
        this.ctxMenu(e.clientX, e.clientY, this.ppi.s2w(px, py));
      });
    }
    setActiveAt(wp) {
      const st = this.st, s = this.w.sensors();
      if (st.active.startsWith('ebl')) {
        const i = +st.active.slice(3), E = st.ebl[i];
        const o = i === 1 && st.eblOffset && st.ebl2Origin ? st.ebl2Origin : [s.x, s.y];
        const b = R.brg(wp[0] - o[0], wp[1] - o[1]);
        E.brg = +(E.rel ? R.w360(b - s.hdg) : b).toFixed(1);
      } else {
        const i = +st.active.slice(3);
        const o = i === 1 && st.eblOffset && st.ebl2Origin ? st.ebl2Origin : [s.x, s.y];
        st.vrm[i].rng = +Math.hypot(wp[0] - o[0], wp[1] - o[1]).toFixed(3);
      }
    }
    doPending(wp, px, py) {
      const st = this.st, p = this.ppi;
      if (st.pending === 'mark') { st.marks.push({ x: wp[0], y: wp[1], t: this.w.t }); this.w.log('student', 'Mark dropped'); }
      if (st.pending === 'ebl2origin') { st.ebl2Origin = wp; st.eblOffset = true; st.active = 'ebl1'; }
      if (st.pending === 'offcent') {
        let ox = (px - p.cx) / p.Rp, oy = (py - p.cy) / p.Rp; const m = Math.hypot(ox, oy);
        if (m > 0.75) { ox *= 0.75 / m; oy *= 0.75 / m; }
        st.offX = ox; st.offY = oy;
      }
      st.pending = null; this.app.save();
    }
    ctxMenu(x, y, wp) {
      const p = this.ppi, hit = this.trk.pick(wp[0], wp[1], 14 / p.scale);
      const items = [];
      if (hit && hit.kind === 'tt') {
        items.push(['Select TT ' + hit.tt.num, () => this.trk.select(hit.key)], ['Cancel TT ' + hit.tt.num, () => this.trk.cancel(hit.tt.num)], [this.st.refTT === hit.tt.num ? 'Stop using as reference' : 'Use as reference target (fixed object)', () => { const on = this.st.refTT !== hit.tt.num; this.st.refTT = on ? hit.tt.num : null; this.st.stab = on ? 'REF' : 'SEA'; this.toast(on ? 'Ground stabilised on TT ' + hit.tt.num + '. Use only a fixed object' : 'Sea stabilised'); }]);
      } else if (hit && hit.kind === 'ais') {
        items.push(['Show data: ' + (hit.ais.name || hit.ais.mmsi), () => this.trk.select(hit.key)], [hit.ais.act ? 'Sleep AIS target' : 'Activate AIS target', () => { hit.ais.act = !hit.ais.act; }], ['Acquire the echo (TT)', () => { if (!this.trk.acquireAt(hit.ais.px, hit.ais.py)) this.toast('No echo to acquire here'); }]);
      } else items.push(['Acquire target here', () => { const tt = this.trk.acquireAt(wp[0], wp[1]); if (tt) this.trk.select('tt:' + tt.num); else this.toast('No echo to acquire here'); }]);
      items.push(null,
        ['EBL1 + VRM1 to here', () => { this.st.ebl[0].on = this.st.vrm[0].on = true; this.st.active = 'ebl0'; this.setActiveAt(wp); this.st.active = 'vrm0'; this.setActiveAt(wp); this.st.active = null; }],
        ['EBL2 origin here (offset)', () => { this.st.ebl2Origin = wp; this.st.eblOffset = true; this.st.ebl[1].on = true; }],
        ['Drop mark here', () => this.st.marks.push({ x: wp[0], y: wp[1], t: this.w.t })],
        ['Clear all marks', () => { this.st.marks = []; }],
        ['Off-centre own ship here', () => { const [px, py] = p.w2s(wp[0], wp[1]); this.st.pending = 'offcent'; this.doPending(wp, px, py); }],
        ['Re-centre', () => { this.st.offX = 0; this.st.offY = 0; }],
        null, ['Cancel all TT', () => { for (const t of [...this.trk.tts]) this.trk.cancel(t.num); }]);
      const m = $('#ctx'); m.innerHTML = '';
      for (const it of items) {
        if (!it) { m.append(R.el('hr')); continue; }
        m.append(R.el('button', { text: it[0], onclick: () => { it[1](); this.hideCtx(); } }));
      }
      m.hidden = false;
      m.style.left = Math.min(x, innerWidth - 220) + 'px'; m.style.top = Math.min(y, innerHeight - m.offsetHeight - 10) + 'px';
    }
    hideCtx() { $('#ctx').hidden = true; }

    /* ---------------- conning: wheel & rudder indicator ---------------- */
    bindWheel() {
      const c = $('#wheel'); let last = null;
      const ang = (e) => { const r = c.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) / R.D2R; };
      c.addEventListener('pointerdown', (e) => {
        c.setPointerCapture(e.pointerId); last = ang(e);
        if (this.w.own.mode !== 'HAND') { this.w.apply({ op: 'mode', v: 'HAND' }); this.toast('Steering to HAND (override)'); }
      });
      c.addEventListener('pointermove', (e) => {
        if (last == null) return;
        const a = ang(e), d = R.w180(a - last); last = a;
        this.w.own.wheel = R.clamp(this.w.own.wheel + d / 4, -35, 35);
      });
      c.addEventListener('pointerup', () => { if (last != null) { last = null; this.w.apply({ op: 'wheel', v: Math.round(this.w.own.wheel), log: true }); } });
    }
    /* ---------------- dialogs ---------------- */
    modal(title, html, wide) {
      $('#mTitle').textContent = title; $('#mBody').innerHTML = html;
      $('#modal').hidden = false; $('.mbox').style.width = wide ? 'min(1000px, 96vw)' : '';
      return $('#mBody');
    }
    closeModal() { $('#modal').hidden = true; if (this.onClose) { const f = this.onClose; this.onClose = null; f(); } }
    toast(t, ms) {
      const d = R.el('div', { text: t }); $('#toast').append(d);
      setTimeout(() => d.remove(), ms || 3200);
    }
    piDialog() {
      const st = this.st;
      const b = this.modal('Parallel index lines', `<p>Each PI line is drawn parallel to a bearing at a set perpendicular distance from own ship (positive = to starboard of the bearing). Use it to monitor passing distance off a headland or buoy.</p>
        <table><tr><th>Line</th><th>On</th><th>Bearing °T</th><th>Offset NM</th></tr>
        ${st.pi.map((p, i) => `<tr><td>PI ${i + 1}</td><td><input type="checkbox" data-pi="${i}" data-k="on" ${p.on ? 'checked' : ''}></td><td><input type="number" step="0.5" data-pi="${i}" data-k="brg" value="${p.brg}"></td><td><input type="number" step="0.1" data-pi="${i}" data-k="off" value="${p.off}"></td></tr>`).join('')}</table>
        <p><button data-a="piHdg">Set all bearings to present heading</button></p>`);
      b.oninput = (e) => { const t = e.target; if (!t.dataset.pi) return; const p = st.pi[+t.dataset.pi]; p[t.dataset.k] = t.type === 'checkbox' ? t.checked : +t.value; this.app.save(); };
      this.app.action = this.app.action || (() => {});
    }
    trialDialog() {
      const st = this.st, s = this.w.sensors();
      if (!st.trial.on) { st.trial.c = Math.round(s.hdg); st.trial.s = +s.stw.toFixed(1); }
      const b = this.modal('Trial manoeuvre', `<p>Try a new course and speed before you order them. The path allows for how this ship turns and changes speed. Target data shows the CPA you would get (T-CPA), a T stays on the screen, and the time to the turn counts down.</p>
        <div class="form"><label>Trial course °T</label><input type="number" id="trC" value="${st.trial.c}"><label>Trial speed kn</label><input type="number" id="trS" step="0.5" value="${st.trial.s}"><label>Begin the turn in, minutes</label><input type="number" id="trD" min="0" max="30" step="1" value="${st.trial.delay || 0}"><label>Trial</label><span><button id="trOn" class="${st.trial.on ? 'on' : ''}">${st.trial.on ? 'ON' : 'OFF'}</button></span></div>`);
      b.oninput = () => { st.trial.c = R.w360(+$('#trC').value); st.trial.s = +$('#trS').value; st.trial.delay = Math.max(0, +$('#trD').value || 0); st.trial.t0 = null; };
      $('#trOn').onclick = () => { st.trial.on = !st.trial.on; $('#trOn').textContent = st.trial.on ? 'ON' : 'OFF'; $('#trOn').classList.toggle('on', st.trial.on); if (st.trial.on) st.vecMode = 'R'; };
    }
    listDialog(kind) {
      const trk = this.trk;
      const render = () => {
        let rows;
        if (kind === 'tt') {
          rows = trk.tts.slice().sort((a, b) => (a.tcpa < 0) - (b.tcpa < 0) || a.tcpa - b.tcpa).map((t) => `<tr class="${t.danger ? 'bad' : ''}" data-a="selkey" data-n="tt:${t.num}" style="cursor:pointer"><td>${t.num}</td><td>${R.fb(t.brg)}</td><td>${R.f2(t.rng)}</td><td>${t.ready ? R.fb(R.brg(t.vx, t.vy)) : '---'}</td><td>${t.ready ? R.f1(Math.hypot(t.vx, t.vy)) : '--'}</td><td>${t.ready ? R.f2(t.cpa) : '--'}</td><td>${t.ready ? R.fmm(t.tcpa) : '--'}</td><td>${t.lost ? 'LOST' : t.ready ? (t.stable ? 'stable' : 'trend') : 'acq'}</td></tr>`).join('');
          return `<table><tr><th>No.</th><th>BRG</th><th>RNG</th><th>COG</th><th>SOG</th><th>CPA</th><th>TCPA</th><th>State</th></tr>${rows || '<tr><td colspan=8>No tracked targets</td></tr>'}</table>`;
        }
        rows = [...trk.ais.values()].filter((r) => r.t > -1e8).sort((a, b) => a.rng - b.rng).map((r) => `<tr class="${r.danger ? 'bad' : ''}" data-a="selkey" data-n="ais:${r.sid}" style="cursor:pointer"><td>${R.esc(r.name || '')}</td><td>${r.mmsi}</td><td>${R.fb(r.brg)}</td><td>${R.f2(r.rng)}</td><td>${R.fb(r.cog)}</td><td>${R.f1(r.sog)}</td><td>${R.f2(r.cpa)}</td><td>${R.fmm(r.tcpa)}</td><td>${r.lost ? 'LOST' : r.act ? 'active' : 'sleep'}</td></tr>`).join('');
        return `<table><tr><th>Name</th><th>MMSI</th><th>BRG</th><th>RNG</th><th>COG</th><th>SOG</th><th>CPA</th><th>TCPA</th><th>State</th></tr>${rows || '<tr><td colspan=9>No AIS targets</td></tr>'}</table>`;
      };
      const b = this.modal(kind === 'tt' ? 'Tracked targets (TT)' : 'AIS targets', render(), true);
      const iv = setInterval(() => { if ($('#modal').hidden) return clearInterval(iv); b.innerHTML = render(); }, 1000);
    }
    alarmDialog() {
      const list = this.al.list();
      this.modal('Alarm list', `<table><tr><th>Priority</th><th>Alarm</th><th>State</th><th>Time</th></tr>${list.map((a) => `<tr><td class="al ${a.pri}">${a.pri}</td><td>${R.esc(a.text)}</td><td>${a.on ? (a.ack ? 'active, acknowledged' : 'ACTIVE — unacknowledged') : 'rectified, unacknowledged'}</td><td>${new Date(a.t).toLocaleTimeString()}</td></tr>`).join('') || '<tr><td colspan=4>No alarms</td></tr>'}</table>
        <p><small>Bridge alert management: <b style="color:var(--alarm)">alarm</b> needs immediate action, <b style="color:var(--warn)">warning</b> needs attention, caution is for awareness. Acknowledge with ALARM ACK or the A key.</small></p>`);
    }
    briefDialog() {
      const sc = this.w.scn;
      this.modal(sc.title, `<p>${R.esc(sc.brief || 'No brief.')}</p>${sc.objectives && sc.objectives.length ? '<h3>Objectives</h3><ul>' + sc.objectives.map((o) => '<li>' + R.esc(o) + '</li>').join('') + '</ul>' : ''}
        <h3>Getting started</h3><p>1. Click an echo to acquire it, or an AIS triangle to read its data. 2. Watch CPA and TCPA in the target data. 3. Steer with the strip at the bottom right, or open <b>Steering</b> for the wheel and telegraph. 4. When you are clear, open <b>Exercise</b> and press <b>Finish and debrief</b> for your score.</p><p><button data-a="mclose" class="on">Take the watch</button> <button data-a="guideGo">Guide me step by step</button></p>`);
    }
    menu() {
      const st = this.st, z = st.az;
      const b = this.modal('Menu', `
        <div class="tabs"><button data-tab="disp" class="on">Display</button><button data-tab="radar">Radar</button><button data-tab="arpa">ARPA / AIS</button><button data-tab="ex">Exercise</button></div>
        <div data-pane="disp" class="form">
          <label>Palette</label><select data-k="palette"><option value="day">Day</option><option value="dusk">Dusk</option><option value="night">Night</option></select>
          <label>Echo colour</label><select data-k="echo"><option value="yellow">Yellow</option><option value="green">Green</option><option value="amber">Amber</option><option value="multi">Multi-level colour</option></select>
          <label>Sweep line</label><input type="checkbox" data-k="sweep">
          <label>Stern line</label><input type="checkbox" data-k="stern">
          <label>Own ship outline</label><input type="checkbox" data-k="outline">
          <label>AIS names on PPI</label><input type="checkbox" data-k="showLabels">
          <label>Trail length (min)</label><select data-k="trailMin" data-num><option>1</option><option>3</option><option>6</option><option>12</option><option>15</option><option>30</option></select>
          <label>Sound</label><input type="checkbox" data-k="sound">
        </div>
        <div data-pane="radar" class="form" hidden>
          <label>Band</label><select data-k="band"><option value="X">X-band (3 cm)</option><option value="S">S-band (10 cm)</option></select>
          <label>Pulse length</label><select data-k="pulse"><option value="AUTO">Auto by range</option><option value="SP">Short</option><option value="MP">Medium</option><option value="LP">Long</option></select>
          <label>Interference rejection</label><input type="checkbox" data-k="ir">
          <label>Echo enhance</label><input type="checkbox" data-k="enh">
          <label>Scan correlation</label><input type="checkbox" data-k="avg">
          <label>Auto sea (STC)</label><input type="checkbox" data-k="autoSea">
          <label>Auto rain (FTC)</label><input type="checkbox" data-k="autoRain">
          <label>Auto tune</label><input type="checkbox" data-k="tuneAuto">
          <label>Performance monitor</label><span><button data-a="pm">Run check</button></span>
          <label>IMO performance check</label><span><button data-a="imo">Measure</button></span>
        </div>
        <div data-pane="arpa" class="form" hidden>
          <label>CPA limit (NM)</label><input type="number" step="0.1" data-k="cpaLim" data-num>
          <label>TCPA limit (min)</label><input type="number" step="1" data-k="tcpaLim" data-num>
          <label>Vector time (min)</label><input type="number" step="1" data-k="vecMin" data-num>
          <label>AIS auto-activate</label><input type="checkbox" data-k="aisAutoAct">
          <label>Auto-activate range (NM)</label><input type="number" step="0.5" data-k="aisActRange" data-num>
          <label>TT / AIS association</label><input type="checkbox" data-k="assoc">
          <label>AZ1 range (NM)</label><span><input type="number" step="0.5" id="az0r1" value="${z[0].r1}"> – <input type="number" step="0.5" id="az0r2" value="${z[0].r2}"></span>
          <label>AZ1 sector (° rel)</label><span><input type="number" id="az0b1" value="${z[0].b1}"> – <input type="number" id="az0b2" value="${z[0].b2}"> <small>equal = full circle</small></span>
          <label>AZ2 range (NM)</label><span><input type="number" step="0.5" id="az1r1" value="${z[1].r1}"> – <input type="number" step="0.5" id="az1r2" value="${z[1].r2}"></span>
          <label>AZ2 sector (° rel)</label><span><input type="number" id="az1b1" value="${z[1].b1}"> – <input type="number" id="az1b2" value="${z[1].b2}"></span>
          <label>EBL1 relative</label><input type="checkbox" id="ebl0rel" ${st.ebl[0].rel ? 'checked' : ''}>
          <label>EBL2 relative</label><input type="checkbox" id="ebl1rel" ${st.ebl[1].rel ? 'checked' : ''}>
        </div>
        <div data-pane="ex" hidden>
          <p><button data-a="exercises">Exercise library</button> <button data-a="restart">Restart this exercise</button> <button data-a="share">Copy share link</button> <button data-a="exportEx">Download exercise file</button> <button data-a="importEx">Open exercise file</button></p>
          <p><button data-a="resetDisp">Reset display settings</button></p>
        </div>`);
      $$('select[data-k], input[data-k]', b).forEach((e) => {
        const k = e.dataset.k;
        if (e.type === 'checkbox') e.checked = !!st[k]; else e.value = st[k];
      });
      b.onclick = (e) => {
        const t = e.target.closest('[data-tab]'); if (!t) return;
        $$('[data-tab]', b).forEach((x) => x.classList.toggle('on', x === t));
        $$('[data-pane]', b).forEach((p) => { p.hidden = p.dataset.pane !== t.dataset.tab; });
      };
      b.onchange = b.oninput = (e) => {
        const t = e.target;
        if (t.dataset.k) {
          const k = t.dataset.k;
          st[k] = t.type === 'checkbox' ? t.checked : t.hasAttribute('data-num') || t.type === 'number' ? +t.value : t.value;
          if (k === 'palette') this.applyPalette();
          if (k === 'sound') R.audio.on = st.sound;
        }
        for (let i = 0; i < 2; i++) {
          const q = (id) => $('#az' + i + id, b);
          if (q('r1')) { z[i].r1 = +q('r1').value; z[i].r2 = +q('r2').value; z[i].b1 = R.w360(+q('b1').value); z[i].b2 = R.w360(+q('b2').value); }
          const er = $('#ebl' + i + 'rel', b);
          if (er && er.checked !== st.ebl[i].rel) { const s = this.w.sensors(); st.ebl[i].brg = +R.w360(st.ebl[i].brg + (er.checked ? -s.hdg : s.hdg)).toFixed(1); st.ebl[i].rel = er.checked; }
        }
        this.app.save();
      };
    }
  }
  R.UI = UI;
})();
