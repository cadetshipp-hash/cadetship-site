/* XSDAR — application: main loop, exercises, Radar Academy runner, debrief, progress, sharing, instructor link. */
(function () {
  'use strict';
  const R = window.R;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } } };
  const TRANSIENT = ['tx', 'warm', 'trial', 'marks', 'pending', 'active', 'ebl2Origin', 'eblOffset', 'hlOff', 'offX', 'offY', 'cupRef'];
  const b64u = { enc: (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), dec: (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)) };
  async function packJSON(obj) {
    const data = new TextEncoder().encode(JSON.stringify(obj));
    if (window.CompressionStream) {
      const cs = new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      const buf = new Uint8Array(await new Response(cs).arrayBuffer());
      let out = ''; for (let i = 0; i < buf.length; i += 0x8000) out += String.fromCharCode(...buf.subarray(i, i + 0x8000));
      return 'z' + btoa(out).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    return 'j' + b64u.enc(data);
  }
  async function unpackJSON(s) {
    const bytes = b64u.dec(s.slice(1));
    if (s[0] === 'z') { const ds = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')); return JSON.parse(await new Response(ds).text()); }
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  class App {
    constructor() {
      this.w = new R.World();
      const saved = LS.get('xsdar-st', {});
      this.st = Object.assign(R.defaultStation(), saved);
      for (const k of TRANSIENT) this.st[k] = R.defaultStation()[k]; this.st.tuneAuto = true;
      this.prog = LS.get('xsdar-prog', { ex: {}, lessons: {}, daily: {}, name: '' });
      this.al = new R.Alarms();
      this.trk = new R.Tracker(this.w, this.st, this.al);
      this.assess = new R.Assess(this.w, this.trk);
      this.flags = {};
      this.ppi = new R.PPI($('#ppiHost'), this.w, this.st, this.trk);
      this.ui = new R.UI(this);
      this.ppi2 = new R.PPI($('#ppi2'), this.w, Object.assign(Object.create(this.st), { rangeIdx: 5, offX: 0, offY: 0, motion: 'RM', orient: 'NUP', rings: false, active: null }), this.trk, { small: true });
      this.exam = new R.Exam(this); this.ui.initPhone();
      this.ui.applyPalette();
      R.audio.on = this.st.sound;
      if (/[?&]exam=1/.test(location.search)) $$('.hide-exam').forEach((e) => (e.style.display = 'none'));
      for (const [sel, key] of R.HELP_TAGS) $$(sel).forEach((e) => e.setAttribute('data-h', key));
      const tc = this.trk.cancel.bind(this.trk); this.trk.cancel = (n) => { this.flags.cancel = true; tc(n); };
      this.w.on((type, d) => this.onWorld(type, d));
      this.al.onNew = (a) => { if (a.pri === 'alarm' && this.st.sound) R.audio.beep(3, 2200); };
      this.bindHelp();
      this.link();
      window.addEventListener('resize', () => this.ppi.resize());
      new ResizeObserver(() => { this.ppi.resize(); this.ppi2.resize(); }).observe($('#ppiHost'));
      this.last = performance.now();
      this.route().then(() => requestAnimationFrame((t) => this.loop(t)));
      setInterval(() => { if (document.hidden) { this.tick(performance.now()); this.checkTutor(); this.post({ type: 'state', snap: this.w.snapshot(this._sentLand !== this.w.landVer), station: this.stationInfo() }); this._sentLand = this.w.landVer; } }, 500);
    }
    prefs() { const o = {}; for (const k in this.st) if (!TRANSIENT.includes(k)) o[k] = this.st[k]; return JSON.parse(JSON.stringify(o)); }
    save() { LS.set('xsdar-st', this.keep || this.prefs()); } // a lesson's settings are never kept
    saveProg() { LS.set('xsdar-prog', this.prog); }

    async route() {
      const h = location.hash.slice(1), q = new URLSearchParams(h);
      try {
        if (q.get('x')) { this.load(await unpackJSON(q.get('x'))); return; }
        if (q.get('gen')) { this.load(R.generateScenario(JSON.parse(new TextDecoder().decode(b64u.dec(q.get('gen')))))); return; }
        if (q.get('p') && R.scenarioById(q.get('p'))) { this.load(R.scenarioById(q.get('p'))); return; }
        if (q.has('daily')) { this.action('daily'); return; }
        if (q.get('lesson') && R.lessonById(q.get('lesson'))) { this.startLesson(q.get('lesson')); return; }
      } catch (e) { console.warn(e); this.ui.toast('That link could not be opened'); }
      this.load(R.scenarioById('kestrel-bay'), { quiet: true });
      if (!LS.get('xsdar-seen', false)) { LS.set('xsdar-seen', true); this.welcome(); } else this.ui.briefDialog();
    }

    load(scn, opt) {
      opt = opt || {}; clearInterval(this._gl); clearTimeout(this._ff);
      if (opt.lesson) { this.keep = this.keep || this.prefs(); const d = R.defaultStation(); for (const k in d) if (k !== 'sound') this.st[k] = d[k]; for (const m of [...this.st.ebl, ...this.st.vrm]) m.on = false; }
      else if (this.keep) { Object.assign(this.st, this.keep); this.keep = null; this.ui.applyPalette(); }
      if (R.rigFix) R.rigFix(this); Object.assign(this.w.faults, { radarFail: false, magnetron: 1, trCell: false, scanStop: false, freeze: false, gyroFail: false });
      this.w.load(scn);
      this.scn = scn;
      this.trk.reset(); this.al.m.clear(); this.al.changed = true; this.assess.reset();
      
      Object.assign(this.st, { trial: { on: false, c: 0, s: 12, delay: 0 }, marks: [], pending: null, active: null, ebl2Origin: null, eblOffset: false, offX: 0, offY: 0 }, opt.lesson ? null : Object.assign({ tx: true, warm: 0 }, scn.view));
      for (const p of [this.ppi, this.ppi2]) { p.clearTrails(); p.tm = null; p.backfill(opt.lesson ? 0 : 12); }
      this.ui.cursor = null;
      this.flags = {}; this.debriefed = false;
      if (opt.lesson) { this.tut = { kind: 'lesson', id: opt.lesson.id, title: opt.lesson.n, steps: opt.lesson.steps, i: 0, done: [], _ran: 0 }; }
      else { this.tut = { kind: 'ex', title: 'Guide: ' + (scn.title || ''), steps: R.tutorialFor(scn), i: 0, done: [], hidden: opt.exam || scn.id === 'practical' || !this.st.guide }; }
      if (!opt.exam && this.exam.mode) { this.exam.mode = null; this.exam.q = null; this.exam.pic = false; }
      this.renderTutor();
      this.post({ type: 'state', snap: this.w.snapshot(true), station: this.stationInfo() });
      if (!opt.quiet && !opt.lesson) this.ui.briefDialog();
    }
    startLesson(id) {
      const L = R.lessonById(id); if (!L) return;
      const scn = Object.assign({}, L.scn(), { id: 'lesson-' + id }); // a copy: exercises are shared
      this.load(scn, { lesson: L });
      Object.assign(this.st, L.st || {});
      if (this.st.tx) this.st.warm = 0;
      this.ui.applyPalette();
      this.ui.closeModal();
      if (L.st && (L.st.offX || L.st.offY)) { this.st.offX = L.st.offX; this.st.offY = L.st.offY; }
      this.tut._ran = null; this.renderTutor(); this.ui.toast((R.TUTORIALS.includes(L) ? 'Tutorial: ' : 'Lesson: ') + L.n);
    }

    onWorld(type, d) {
      if (type === 'collision') { this.al.set('coll:' + d.id, true, 'COLLISION WITH ' + d.name, 'alarm'); this.ui.toast('Collision with ' + d.name + '!', 5000); }
      if (type === 'aground') { this.al.set('aground', true, 'OWN SHIP AGROUND', 'alarm'); this.ui.toast('Own ship aground!', 5000); }
      if (type === 'msg') { const m = $('#msgbox'); m.innerHTML = '<b>Instructor:</b> ' + R.esc(d) + ' <button data-a="msgok" style="margin-left:10px">OK</button>'; m.hidden = false; R.audio.beep(1, 900); }
      if (type === 'teleAck') R.audio.tone(900, 0.15, 'sine', 0.05);
    }

    /* ---------------- main loop ---------------- */
    /* simulation step — also driven by a timer while the window is hidden (browsers pause animation frames) */
    tick(now) {
      const dt = Math.min(2, Math.max(0, (now - this.last) / 1000)); this.last = now;
      const w = this.w, st = this.st;
      const simDt = w.paused ? 0 : dt * w.scale;
      // sea and tracker advance together, a scan at a time, however slow the computer
      for (let left = simDt; left > 1e-6;) { const d = Math.min(left, 2.5); w.step(d); this.trk.update(d); left -= d; } if (!simDt) this.trk.update(0);
      if (st.tx && st.warm > 0) st.warm = Math.max(0, st.warm - dt);
      this.assess.tick(st);
      return dt;
    }
    loop(now) {
      const dt = Math.min(0.1, this.tick(now));
      const w = this.w, st = this.st;
      this.ppi.frame(dt); this.ppi2.frame(dt);
      this.ui.refresh();
      this.al.tick(st.sound);
      if (now - (this._tt || 0) > 500) { this._tt = now; this.checkTutor(); this.post({ type: 'state', snap: this.w.snapshot(this._sentLand !== this.w.landVer), station: this.stationInfo() }); this._sentLand = this.w.landVer; }
      if (w.scn.duration && w.t >= w.scn.duration * 60 && !this.debriefed && this.tut.kind === 'ex') { this.debriefed = true; this.ui.toast('Exercise time is up — here is your debrief'); setTimeout(() => this.action('debrief'), 600); }
      requestAnimationFrame((t) => this.loop(t));
    }

    /* ---------------- tutor (lessons and exercise guides) ---------------- */
    tutorCheck(step) {
      const a = this, w = this.w, st = this.st;
      if (step.chk && typeof step.chk === 'function') { try { return !!step.chk(a); } catch (e) { return false; } }
      switch (step.chk) {
        case 'tx': return st.tx && st.warm <= 0;
        case 'range6': return R.RANGES[st.rangeIdx] >= 3;
        case 'acq': { const near = w.ships.filter((s) => Math.hypot(s.x - w.own.x, s.y - w.own.y) < 8); return near.length > 0 && near.every((s) => this.trk.tts.some((t) => t.oid === s.id) || (this.trk.ais.get(s.id) || {}).act); }
        case 'read': return this.trk.sel.length > 0 && this.trk.tts.some((t) => t.ready);
        case 'pi': return st.pi.some((p) => p.on);
        case 'ftc': return st.rain >= 35 || st.autoRain || st.band === 'S';
        case 'trial': return this.assess.trialUsed;
        case 'alter': return this.assess.samples.length > 5 && Math.abs(R.w180(w.own.hdg - this.assess.samples[0].hdg)) >= 15;
        case 'clear': return this.trk.tts.length > 0 && this.trk.tts.every((t) => t.lost || !t.ready || t.cpa >= st.cpaLim || t.tcpa < 0);
        case 'debrief': return this.debriefed;
      }
      return false;
    }
    checkTutor() {
      const T = this.tut; if (!T || T.hidden) return;
      const s = T.steps[T.i]; if (!s) return;
      if (!T.done[T.i] && this.tutorCheck(s)) {
        T.done[T.i] = true; R.audio.tone(1500, 0.12, 'sine', 0.05);
        if (T.kind === 'lesson') setTimeout(() => { if (this.tut === T && T.i < T.steps.length - 1 && T.done[T.i]) { T.i++; this.renderTutor(); } else if (this.tut === T) this.lessonDone(); }, 1400);
        this.renderTutor();
      }
    }
    lessonDone() {
      const T = this.tut; if (T.finished) return; T.finished = true;
      this.prog.lessons[T.id] = { done: true, date: new Date().toISOString().slice(0, 10) }; this.saveProg();
      const list = R.TUTORIALS.some((l) => l.id === T.id) ? R.TUTORIALS : R.LESSONS, tuto = list === R.TUTORIALS, idx = list.findIndex((l) => l.id === T.id), next = list[idx + 1];
      this.renderTutor();
      this.ui.modal(tuto ? 'End of the tutorial' : 'Lesson complete', `<p><b>${R.esc(T.title)}</b> ${tuto ? 'is finished. The radar is still running: try it yourself.' : 'is complete.'}</p><p>${list.filter((l) => this.prog.lessons[l.id]).length} of ${list.length} ${tuto ? 'tutorials seen' : 'lessons done'}.</p>
        <p>${next ? `<button data-a="startLesson" data-n="${next.id}" class="on">Next: ${R.esc(next.n)}</button> ` : ''}<button data-a="academy">All lessons</button> <button data-a="mclose">Stay here and practise</button></p>`);
    }
    /* for tutorials: move a control smoothly, or let the sea run on for some minutes in a few seconds */
    glide(k, to, sec) { clearInterval(this._gl); const f = this.st[k], n = sec * 20; let i = 0; this._gl = setInterval(() => { i++; this.st[k] = Math.round(f + ((to - f) * i) / n); if (i >= n) clearInterval(this._gl); }, 50); }
    ffwd(s) { clearTimeout(this._ff); this.w.paused = false; this.w.scale = Math.max(1, s / 3); this._ff = setTimeout(() => { this.w.scale = 1; }, 3000); }
    renderTutor() {
      const T = this.tut, el = $('#tutor');
      if (T && !T.hidden && T.steps[T.i] && T.steps[T.i].run && T._ran !== T.i) { T._ran = T.i; clearInterval(this._gl); try { T.steps[T.i].run(this); } catch (e) { console.warn(e); } }
      if (!T || T.hidden || !T.steps.length) { el.hidden = true; return; }
      const s = T.steps[T.i];
      el.hidden = false;
      el.innerHTML = `<h6><span>${R.esc(T.title)}</span><span>${T.i + 1} / ${T.steps.length} <button data-a="tclose" title="Hide">✕</button></span></h6>
        ${s.t ? `<div class="st">${R.esc(s.t)}</div>` : ''}<div class="${s.fig ? 'fd' : ''}">${s.fig ? R.figCard(R.termById(s.fig)) : ''}<div class="d">${s.d}</div></div>
        <div class="nav">${T.done[T.i] ? '<span class="ok">✓ Done</span>' : s.chk ? '<span class="todo">Waiting for you…</span>' : '<span></span>'}
          ${s.hl ? '<button data-a="tshow">Show me</button>' : ''}<button data-a="tprev" ${T.i ? '' : 'disabled'}>◀</button><button data-a="tnext">${T.i === T.steps.length - 1 ? 'Finish' : 'Next ▶'}</button></div>
        <div class="dots">${T.steps.map((_, i) => `<i class="${T.done[i] ? 'done' : ''} ${i === T.i ? 'cur' : ''}"></i>`).join('')}</div>`;
      if (s.hl && T._hlShown !== T.i) { T._hlShown = T.i; this.flashHint(s.hl); }
    }
flashHint(sel) { const e = $$(sel).find((x) => x.closest('#scr')) || $(sel); if (!e) return; this.ui.reveal(e); e.classList.remove('flashhint'); void e.offsetWidth; e.classList.add('flashhint'); clearTimeout(this._fh); this._fh = setTimeout(() => $$('.flashhint').forEach((x) => x.classList.remove('flashhint')), 5200); }

    /* ---------------- help: hover box and What's this ---------------- */
    bindHelp() {
      const box = $('#helpbox'); let tm = 0; const hide = () => { clearTimeout(tm); box.hidden = true; this._hk = null; };
      document.addEventListener('mouseover', (e) => {
        const k = e.target.closest && e.target.closest('#scr') && R.helpKeyFor(e.target); if (k === this._hk) return; hide(); const h = R.HELP[k]; if (!h) return; this._hk = k;
        tm = setTimeout(() => { // beside the control, never over it
          box.innerHTML = `<b>${R.esc(h.n)}</b>${R.esc(h.what)}<small>For how to use it${h.lesson ? ' and a live lesson' : ''}, press the ? key on the radar, then click this.</small>`; box.hidden = false;
          const r = (e.target.closest('[data-h],[data-bar],[data-a]') || e.target).getBoundingClientRect(), w = box.offsetWidth, H = box.offsetHeight;
          box.style.left = R.clamp(r.right + 8 + w < innerWidth ? r.right + 8 : r.left - w - 8, 4, innerWidth - w - 4) + 'px'; box.style.top = R.clamp(r.top, 4, innerHeight - H - 4) + 'px';
        }, 600);
      });
      document.addEventListener('pointerdown', hide, true); document.addEventListener('mouseleave', hide);
      document.addEventListener('click', (e) => {
        if (!this.wt) return;
        if (e.target.closest('[data-a="whatsthis"]') || !e.target.closest('#scr')) return;
        const k = R.helpKeyFor(e.target); if (!k) return;
        e.preventDefault(); e.stopPropagation();
        this.showHelp(k);
      }, true);
    }
    showHelp(k) {
      const h = R.HELP[k]; if (!h) return;
      const L = h.lesson && R.lessonById(h.lesson);
      this.ui.modal(h.n, `<div class="hcard">${R.termFor(k) ? `<div class="hfig">${R.figCard(R.termById(R.termFor(k)))}<button data-a="term" data-n="${R.termFor(k)}">More about: ${R.esc(R.termById(R.termFor(k)).n)}</button></div>` : ''}<div class="k"><b>What it does</b><span>${R.esc(h.what)}</span>${h.use ? `<b>How to use it</b><span>${R.esc(h.use)}</span>` : ''}${h.tip ? `<b>Tip</b><span>${R.esc(h.tip)}</span>` : ''}${h.imo ? `<b>Standard</b><span>${R.esc(h.imo)}</span>` : ''}</div>
        ${L ? `<p style="margin-top:14px"><button class="on" data-a="startLesson" data-n="${L.id}">▶ Show me — live lesson: ${R.esc(L.n)}</button></p>` : ''}</div>`);
    }

    /* ---------------- actions not handled by the panel ---------------- */
    action(a, n) {
      const w = this.w, ui = this.ui;
      if (/^(ex[A-Z]|imo$)/.test(a)) { if (a === 'exPrac') ui.closeModal(); if (this.exam.act(a, n)) return; }
      switch (a) {
        case 'pause': w.apply({ op: 'pause', v: !w.paused }); break;
        case 'scale': w.apply({ op: 'scale', v: +n }); break;
        case 'guideGo': ui.closeModal(); this.tut.hidden = false; this.renderTutor(); break;
        case 'msgok': $('#msgbox').hidden = true; break;
        case 'selkey': this.trk.select(n); ui.closeModal(); break;
        case 'ackone': this.al.ack(n); break;
        case 'piHdg': { const h = Math.round(w.sensors().hdg); this.st.pi.forEach((p) => (p.brg = h)); ui.piDialog(); break; }
        case 'pm': { const m = Math.round((w.faults.magnetron == null ? 1 : w.faults.magnetron) * 100); const t = this.st.tuneAuto ? 100 : Math.round(100 * Math.exp(-Math.pow((this.st.tune - 60) / 22, 2)));
          ui.modal('Performance monitor', `<p>The performance monitor checks the whole radar system — transmitter power and receiver sensitivity — against the level recorded at installation.</p><table><tr><th>Check</th><th>Reading</th><th>Result</th></tr><tr><td>Transmitter (magnetron)</td><td>${m} %</td><td>${m >= 75 ? 'OK' : 'LOW — report'}</td></tr><tr><td>Receiver / tuning</td><td>${t} %</td><td>${t >= 75 ? 'OK' : 'Mistuned — tune for maximum echoes'}</td></tr></table><p><small>A drop of more than 10 dB means small targets may be missed: tell the Master and log it.</small></p>`); break; }
        case 'tutorOpen': if (this.tut) { this.tut.hidden = false; if (this.tut.kind === 'ex') { this.st.guide = true; this.save(); } this.renderTutor(); } break;
        case 'tclose': if (this.tut) { this.tut.hidden = true; if (this.tut.kind === 'ex') { this.st.guide = false; this.save(); } this.renderTutor(); } break;
        case 'tnext': { const T = this.tut; if (T.i < T.steps.length - 1) { T.i++; this.renderTutor(); } else if (T.kind === 'lesson') this.lessonDone(); else { T.hidden = true; this.renderTutor(); } break; }
        case 'tprev': if (this.tut.i > 0) { this.tut.i--; this.renderTutor(); } break;
        case 'tshow': { const s = this.tut.steps[this.tut.i]; if (s.hl) this.flashHint(s.hl); break; }
        case 'whatsthis': this.wt = !this.wt; $('#app').classList.toggle('wt-on', this.wt); ui.toast(this.wt ? 'Click any control or reading to have it explained. Press ? again to stop.' : 'Back to normal operation'); break;
        case 'fullscreen': if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); else document.exitFullscreen(); if (screen.orientation && screen.orientation.lock) setTimeout(() => screen.orientation.lock('landscape').catch(() => {}), 300); break;
        case 'restart': this.load(this.scn, this.tut.kind === 'lesson' ? { lesson: R.lessonById(this.tut.id) } : {}); ui.closeModal(); break;
        case 'resetDisp': { const d = R.defaultStation(); for (const k in d) if (!TRANSIENT.includes(k)) this.st[k] = d[k]; this.save(); ui.applyPalette(); ui.closeModal(); break; }
        case 'exercises': this.exercisesDialog(); break;
        case 'startEx': { const s = R.scenarioById(n); if (s) { ui.closeModal(); this.load(s); } break; }
        case 'daily': { ui.closeModal(); const s = R.dailyScenario(); this.load(s); break; }
        case 'academy': this.academyDialog(); break;
        case 'startLesson': this.startLesson(n); break;
        case 'generator': this.generatorDialog(); break;
        case 'debrief': this.debrief(); break;
        case 'progress': this.progressDialog(); break;
        case 'cert': this.certificate(n); break;
        case 'instructor': window.open('instructor.html', 'tfx-instructor', 'width=1400,height=900'); break;
        case 'help': this.helpDialog(); break;
        case 'share': this.share(); break;
        case 'exportEx': { const blob = new Blob([JSON.stringify(w.toScenario(), null, 1)], { type: 'application/json' }); const aEl = R.el('a', { href: URL.createObjectURL(blob), download: (w.scn.title || 'exercise').replace(/[^\w]+/g, '-') + '.json' }); aEl.click(); break; }
        case 'importEx': { const inp = R.el('input', { type: 'file', accept: '.json,application/json' }); inp.onchange = async () => { try { const s = JSON.parse(await inp.files[0].text()); ui.closeModal(); this.load(s); } catch (e) { ui.toast('Not a valid exercise file'); } }; inp.click(); break; }
        case 'reportDl': { const r = this.lastResult; if (!r) break; const txt = this.reportText(r); const aEl = R.el('a', { href: URL.createObjectURL(new Blob([txt], { type: 'text/plain' })), download: 'debrief-' + (r.id || 'exercise') + '.txt' }); aEl.click(); break; }
        case 'progReset': if (confirm('Clear all your saved progress on this device?')) { this.prog = { ex: {}, lessons: {}, daily: {}, name: this.prog.name }; this.saveProg(); this.progressDialog(); } break;
        case 'genGo': case 'genLink': this.generatorGo(a === 'genLink'); break;
      }
    }

    welcome() {
      this.ui.modal('You have the watch', `<p>This is a ship's radar, running on a ship you can steer. It works the way the one on your bridge does.</p>
        <div class="cards">
          <div class="card"><b>New to radar</b><p>${R.TUTORIALS.length} tutorials play on the radar and explain it. ${R.LESSONS.length} lessons then have you do each step yourself.</p><button class="on" data-a="startLesson" data-n="t-tour">Show me round</button></div>
          <div class="card"><b>Know your way round</b><p>You are leaving Kestrel Bay with fishing boats ahead. Track them, keep clear, follow the route.</p><button class="on" data-a="mclose">Take the watch</button></div>
          <div class="card"><b>Here to be tested</b><p>Questions and situations that never repeat, marked against the collision rules and the STCW radar competence.</p><button data-a="assess">Assess me</button></div>
        </div><p style="margin-top:1.6rem"><small>Rest the pointer on any control to see what it does. For training only, not for navigation.</small></p>`, true);
    }

    exercisesDialog() {
      const P = this.prog.ex;
      const cards = R.SCENARIOS.map((s) => {
        const p = P[s.id];
        return `<div class="card"><b>${R.esc(s.title)}</b><div class="meta"><span class="tag">${s.cat}</span><span class="tag">${s.level}</span>${s.duration ? `<span class="tag">${s.duration} min</span>` : ''}${p ? `<span class="tag ok">best ${p.best}</span>` : ''}</div><p>${R.esc(s.brief)}</p>
          <div class="grp"><button class="on" data-a="startEx" data-n="${s.id}">Start</button><button data-a="copyLink" data-n="#p=${s.id}" onclick="navigator.clipboard&&navigator.clipboard.writeText(location.origin+location.pathname+'#p=${s.id}');">Copy link</button></div></div>`;
      }).join('');
      this.ui.modal('Exercise library', `<p>Choose an exercise. Each one has a brief, objectives, a step-by-step guide (the "Guide" button) and an automatic debrief. Instructors can change anything live from the Instructor station.</p>
        <div class="grp" style="margin-bottom:10px"><button data-a="daily">Today's daily challenge</button><button data-a="generator">Generate a new exercise</button><button data-a="importEx">Open exercise file</button></div><div class="cards">${cards}</div>`, true);
    }
    academyDialog() {
      const D = this.prog.lessons, card = (l, go) => `<div class="card"><b>${R.esc(l.n)}</b><div class="meta">${D[l.id] ? '<span class="tag ok">Done</span>' : ''}<span class="tag">${l.steps.length} steps</span></div><p>${R.esc(l.sum)}</p><button class="${D[l.id] ? '' : 'on'}" data-a="startLesson" data-n="${l.id}">${D[l.id] ? 'Again' : go}</button></div>`, n = (a) => a.filter((l) => D[l.id]).length, A = R.LESSONS.slice(0, 19), B = R.LESSONS.slice(19);
      this.ui.modal('Radar Academy', `<p>First watch a tutorial: the radar plays and explains itself. Then learn each control by using it. Then put them to work at sea.</p><p><button data-a="terms" class="on">Radar explained: every term, with pictures</button> <button data-a="rig" class="on">Inside the radar: a working model</button>${n(R.LESSONS) === R.LESSONS.length ? ' <button data-a="cert" data-n="academy">Get your certificate</button>' : ''}</p>
        <h3>Tutorials: what it means <small>${n(R.TUTORIALS)} of ${R.TUTORIALS.length} seen</small></h3><div class="cards">${R.TUTORIALS.map((l) => card(l, 'Watch')).join('')}</div>
        <h3>Lessons: every control <small>${n(A)} of ${A.length} done</small></h3><div class="cards">${A.map((l) => card(l, 'Start')).join('')}</div>
        <h3>Lessons: at sea <small>${n(B)} of ${B.length} done</small></h3><div class="cards">${B.map((l) => card(l, 'Start')).join('')}</div>`, true);
    }
    generatorDialog() {
      const g = this.genOpts || { area: 'coastal', focus: 'random', traffic: 5, ais: 0.7, vis: 'good', sea: 3, rain: true, racon: true, route: true };
      this.ui.modal('Exercise generator', `<p>Build a random but realistic exercise: coastline or islands, buoys with racons, a route, AIS and radar-only traffic, and a focus encounter. Every exercise gets a brief, a step-by-step guide and a debrief. The same seed always gives the same exercise — share the link with a class.</p>
        <div class="form">
          <label>Sea area</label><select id="gArea"><option value="open">Open sea</option><option value="coastal">Coastal passage</option><option value="islands">Island passage</option><option value="strait">Narrow strait</option></select>
          <label>Main encounter</label><select id="gFocus"><option value="random">Random</option><option value="head-on">Head-on (Rule 14)</option><option value="crossing">Crossing, give way (Rule 15)</option><option value="stand-on">Crossing, stand on (Rule 17)</option><option value="overtaking">Overtaking (Rule 13)</option><option value="multi">Multi-ship</option></select>
          <label>Visibility</label><select id="gVis"><option value="good">Good (Section II)</option><option value="fog">Fog (Rule 19)</option></select>
          <label>Number of vessels</label><input type="number" id="gTraffic" min="1" max="20" value="${g.traffic}">
          <label>Share with AIS</label><select id="gAis"><option value="1">All</option><option value="0.7">Most</option><option value="0.4">Some</option><option value="0">None</option></select>
          <label>Sea state</label><input type="number" id="gSea" min="0" max="6" value="${g.sea}">
          <label>Rain squall</label><input type="checkbox" id="gRain" ${g.rain ? 'checked' : ''}>
          <label>Racon on turn buoy</label><input type="checkbox" id="gRacon" ${g.racon ? 'checked' : ''}>
          <label>Show route</label><input type="checkbox" id="gRoute" ${g.route ? 'checked' : ''}>
          <label>Seed (optional)</label><input type="number" id="gSeed" placeholder="random" style="width:140px">
        </div>
        <p><button class="on" data-a="genGo">Generate and start</button> <button data-a="genLink">Generate and copy link</button></p>`);
      $('#gArea').value = g.area; $('#gFocus').value = g.focus; $('#gVis').value = g.vis; $('#gAis').value = String(g.ais);
    }
    generatorGo(copy) {
      const o = { area: $('#gArea').value, focus: $('#gFocus').value, vis: $('#gVis').value, traffic: R.clamp(+$('#gTraffic').value || 5, 1, 20), ais: +$('#gAis').value, sea: R.clamp(+$('#gSea').value || 0, 0, 6), rain: $('#gRain').checked, racon: $('#gRacon').checked, route: $('#gRoute').checked };
      o.seed = +$('#gSeed').value || ((Math.random() * 1e9) | 0);
      this.genOpts = o;
      const link = location.origin + location.pathname + '#gen=' + b64u.enc(new TextEncoder().encode(JSON.stringify(o)));
      if (copy && navigator.clipboard) navigator.clipboard.writeText(link).then(() => this.ui.toast('Link copied — everyone who opens it gets the same exercise'));
      history.replaceState(null, '', '#gen=' + b64u.enc(new TextEncoder().encode(JSON.stringify(o))));
      this.ui.closeModal();
      this.load(R.generateScenario(o));
    }
    async share() {
      const code = await packJSON(this.w.toScenario());
      const link = location.origin + location.pathname + '#x=' + code;
      if (navigator.clipboard) await navigator.clipboard.writeText(link).catch(() => {});
      this.ui.modal('Share this situation', `<p>Anyone who opens this link gets exactly this situation (ships, land, weather, faults) as it is now:</p><textarea style="width:100%;height:90px">${R.esc(link)}</textarea><p><small>Copied to the clipboard if your browser allows it.</small></p>`);
    }

    debrief() {
      if (this.tut && this.tut.kind === 'lesson') { this.ui.toast('Lessons are checked step by step — use the exercises for a scored debrief'); return; }
      if (this.exam.mode) { this.ui.toast('Finish or stop the questions first'); return; }
      const r = this.assess.result(); this.lastResult = r; if (!this.debriefed || this.w.scn.id !== this._dbId) this.exam.fromRun(r); this._dbId = this.w.scn.id; if (r.id === 'practical' && !this.scn.done) { this.scn.done = 1; this.exam.prac(r); } this.debriefed = true;
      const id = r.id, p = this.prog.ex[id] || { best: 0, tries: 0 };
      p.tries++; p.best = Math.max(p.best, r.score); p.last = r.score; p.date = new Date().toISOString().slice(0, 10); p.title = r.title;
      this.prog.ex[id] = p;
      if (id.startsWith('daily-')) this.prog.daily[id.slice(6)] = Math.max(this.prog.daily[id.slice(6)] || 0, r.score);
      this.saveProg();
      this.post({ type: 'debrief', result: r });
      const cls = r.score >= 85 ? '' : r.score >= 70 ? 'mid' : 'fail';
      this.ui.modal('Debrief — ' + r.title, `<div style="display:flex;gap:20px;align-items:center"><div class="score ${cls}">${r.score}</div><div><b>${r.verdict}</b><br><small>Run time ${R.fmm(r.dur / 60)} · best ${p.best} · attempt ${p.tries}</small></div></div>
        <h3>Assessment</h3><table>${r.items.map((i) => `<tr><td style="width:24px">${i.ok === true ? '✅' : i.ok === false ? '❌' : 'ℹ️'}</td><td>${R.esc(i.text)}</td><td style="text-align:right">${i.pts ? i.pts : ''}</td></tr>`).join('')}</table>
        <h3>Your actions</h3><table>${r.events.filter((e) => /order|student|alarm|instr|fault|traffic/.test(e.kind)).slice(-30).map((e) => `<tr><td>${R.fmm(e.t / 60)}</td><td>${R.esc(e.text)}</td></tr>`).join('') || '<tr><td>No actions recorded</td></tr>'}</table>
        <p class="noprint"><button data-a="restart">Try again</button> <button data-a="reportDl">Download report</button> ${r.score >= 70 ? '<button class="on" data-a="cert" data-n="ex">Certificate of completion</button>' : ''} ${r.id === 'practical' ? '<button class="on" data-a="exPrac">Next situation</button> <button data-a="exRecord">Training record</button>' : '<button data-a="exercises">More exercises</button>'}</p>`, true);
    }
    reportText(r) {
      return ['XSDAR — debrief', 'Exercise: ' + r.title, 'Date: ' + new Date().toISOString().slice(0, 16).replace('T', ' '), 'Score: ' + r.score + ' (' + r.verdict + ')', '', ...r.items.map((i) => (i.ok === true ? '[OK] ' : i.ok === false ? '[X]  ' : '[i]  ') + i.text + (i.pts ? ' (' + i.pts + ')' : '')), '', 'Log:', ...r.events.map((e) => R.fmm(e.t / 60) + '  ' + e.text)].join('\n');
    }
    progressDialog() {
      const P = this.prog, ex = Object.entries(P.ex);
      const days = Object.keys(P.daily).sort();
      let streak = 0; { const d = new Date(); for (;;) { const k = d.toISOString().slice(0, 10); if (P.daily[k] != null) { streak++; d.setDate(d.getDate() - 1); } else break; } }
      this.ui.modal('My progress', `<p>${localStorage.getItem('cad-acct') ? 'Saved on this device and in your Cadetship account.' : 'Saved on this device only. <a href="../account/">Sign in</a> to keep it.'} Radar Academy: <b>${R.LESSONS.filter((l) => P.lessons[l.id]).length} of ${R.LESSONS.length}</b> lessons · Exercises passed: <b>${ex.filter(([, v]) => v.best >= 70).length}</b> · Daily challenge streak: <b>${streak} day${streak === 1 ? '' : 's'}</b></p>
        <h3>Exercises</h3><table><tr><th>Exercise</th><th>Best</th><th>Last</th><th>Tries</th><th>Date</th></tr>${ex.map(([k, v]) => `<tr><td>${R.esc(v.title || k)}</td><td>${v.best}</td><td>${v.last}</td><td>${v.tries}</td><td>${v.date}</td></tr>`).join('') || '<tr><td colspan=5>None yet</td></tr>'}</table>
        <h3>Daily challenges</h3><p>${days.slice(-14).map((d) => `<span class="tag ${P.daily[d] >= 70 ? 'ok' : ''}">${d.slice(5)}: ${P.daily[d]}</span>`).join(' ') || 'None yet'}</p>
        <p><button data-a="academy">Radar Academy</button> <button data-a="progReset">Clear progress</button></p>`, true);
    }
    certificate(kind) {
      const name = this.prog.name || '';
      const what = kind === 'academy' ? 'the XSDAR Radar Academy — all ' + R.LESSONS.length + ' radar and ARPA lessons' : 'the radar exercise "' + (this.lastResult ? this.lastResult.title : '') + '" with a score of ' + (this.lastResult ? this.lastResult.score : '');
      const b = this.ui.modal('Certificate', `<p class="noprint">Your name for the certificate: <input id="certName" value="${R.esc(name)}" style="width:240px"> <button data-a="certPrint" onclick="window.print()">Print / save as PDF</button></p>
        <div class="cert"><small>XSDAR · CADETSHIP</small><h1>Certificate of Completion</h1><div>This is to record that</div><div class="nm" id="certNm">${R.esc(name || 'Your name')}</div><div>has completed ${R.esc(what)}</div><p><small>${new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })} · cadetship.in/radar</small></p><p><small>A self-study practice record. It is not an STCW certificate or a substitute for an approved radar / ARPA course.</small></p></div>`, true);
      $('#certName').oninput = (e) => { $('#certNm').textContent = e.target.value || 'Your name'; this.prog.name = e.target.value; this.saveProg(); };
    }
    helpDialog() {
      this.ui.modal('Help', `<h3>On the screen</h3><p>Click an echo to acquire it. Click a symbol to read its data. Right-click for more: cancel a target, set the EBL and VRM, drop a mark, move own ship off centre. Click an EBL or VRM box, then drag on the picture to set it; the mouse wheel makes fine changes. With no marker active, the wheel changes the range.</p>
        <h3>Steering the ship</h3><p>The strip at the bottom right alters course and speed at any time. <b>Steering</b> opens the telegraph, wheel and rudder indicator. <b>Control unit</b> gives you the knobs, keys and ball of a real radar.</p>
        <h3>Keys</h3><table><tr><td>+ and −</td><td>Range</td></tr><tr><td>← and →</td><td>Course 1°, with Shift 10°. In HAND, helm 5°</td></tr><tr><td>↑ and ↓</td><td>Telegraph</td></tr><tr><td>A</td><td>Acknowledge alarms</td></tr><tr><td>T</td><td>Transmit or standby</td></tr><tr><td>H, held</td><td>Heading line off</td></tr><tr><td>M</td><td>Map overlay</td></tr><tr><td>P</td><td>Pause</td></tr></table>
        <h3>What it is, and is not</h3><p>The functions follow the IMO performance standards for radar, MSC.192(79), and the usual presentation of symbols. You can measure it against them yourself under Menu, Radar, IMO performance check. It has not been type-approved. Ship handling and radar propagation are simplified. Use it for practice, never for navigation.</p><p>Made by <a href="https://cadetship.in/">Cadetship</a>.</p>`, true);
    }

    /* ---------------- instructor link ---------------- */
    link() {
      if (!window.BroadcastChannel) return;
      this.id = 'st-' + Math.random().toString(36).slice(2, 7);
      this.bc = new BroadcastChannel('truefix-radar');
      this.bc.onmessage = (e) => {
        const m = e.data || {};
        if (m.to && m.to !== this.id) return;
        if (m.type === 'hello') this.post({ type: 'state', snap: this.w.snapshot(true), station: this.stationInfo() });
        if (m.type === 'cmd') { if (m.cmd.op === 'load') this.load(m.cmd.scn); else if (m.cmd.op === 'lesson') this.startLesson(m.cmd.id); else this.w.apply(m.cmd); }
        if (m.type === 'debrief') this.debrief();
      };
    }
    post(m) { if (this.bc) { m.from = this.id; try { this.bc.postMessage(m); } catch (e) { /* ignore */ } } }
    stationInfo() {
      const st = this.st;
      return { range: R.RANGES[st.rangeIdx], orient: st.orient, motion: st.motion, tx: st.tx, band: st.band, stab: st.stab, vec: st.vecMode + st.vecMin, cpaLim: st.cpaLim, tcpaLim: st.tcpaLim, trial: st.trial.on,
        tts: this.trk.tts.map((t) => ({ num: t.num, x: t.x, y: t.y, vx: t.vx, vy: t.vy, cpa: t.cpa, tcpa: t.tcpa, danger: t.danger, lost: t.lost, ready: t.ready, oid: t.oid })),
        alarms: this.al.list().map((a) => ({ text: a.text, pri: a.pri, ack: a.ack, on: a.on })), tut: this.tut ? { title: this.tut.title, i: this.tut.i, n: this.tut.steps.length } : null, sel: this.trk.sel };
    }
  }
  window.addEventListener('DOMContentLoaded', () => { R.app = new App(); });
})();
