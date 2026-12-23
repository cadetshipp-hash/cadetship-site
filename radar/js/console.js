/* XSDAR — the radar console: screen layout, live read-outs, steering station and operation unit.
   Generic ship's radar; no maker's name or logo. Controls carry data-a (action), readings data-v (value). */
(function () {
  'use strict';
  const R = window.R, D2R = R.D2R, U = R.UI.prototype;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const v = (k, t) => `<span data-v="${k}">${t || ''}</span>`;
  const b = (a, t, x) => `<button data-a="${a}" ${x || ''}>${t}</button>`;
  const dd = (a, k, x) => `<button class="dd" data-a="${a}" ${x || ''}>${v(k)}</button>`;
  const ico = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const I = {
    sun: ico('<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'),
    full: ico('<rect x="3" y="4" width="18" height="13" rx="1"/><path d="M8 21h8M8 8v5h8"/>'),
    cap: ico('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c3 2.6 9 2.6 12 0v-4.500M22 9v6"/>'),
    two: ico('<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.400"/><path d="M2.500 20c0-7 11-7 11 0M15.500 14c4 0 6 2 6 6"/>'),
    q: ico('<circle cx="12" cy="12" r="9.500"/><path d="M9.300 9.500a2.700 2.700 0 1 1 4 2.400c-.9.500-1.300 1-1.300 2.100M12 17.300v.2"/>'),
    cam: ico('<path d="M3 8h4l2-3h6l2 3h4v11H3z" fill="currentColor" stroke="none"/><circle cx="12" cy="13" r="3.600" fill="#444" stroke="none"/>'),
    era: ico('<path d="M4 14l9-9 7 7-7 7H8z"/><path d="M9 9l7 7"/>'),
    pen: ico('<path d="M4 20l1.500-5L16 4.500 19.500 8 9 18.500z"/>'),
    cur: ico('<path d="M5 3l12 9-5.500 1L15 20l-3 1-3-7-4 4z" fill="currentColor"/>'),
    spk: ico('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 9c1.500 2 1.500 4 0 6"/>'),
    inf: ico('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.2"/>'),
    plus: ico('<path d="M12 4v16M4 12h16"/>'),
  };
  const slider = (k, l, man) => `<div class="sl"><span class="l">${l}</span><div class="bar" data-bar="${k}"><div class="track"><i></i><em data-v="bar-${k}"></em></div></div>${man ? `<button class="man" data-a="auto-${k}">${v('mode-' + k)}</button>` : ''}</div>`;
  const TELE = () => R.TELE.map((t, i) => `<div class="notch ${i < R.TELE_STOP ? 'ast' : i > R.TELE_STOP ? 'ahd' : 'stp'}" data-a="tele" data-n="${i}">${t.k === 'D.SLOW' ? 'DEAD SLOW' : t.k}</div>`).reverse().join('');
  const KEYS = [['tx', 'TX<br>STBY'], ['rng-', 'RANGE<br>−'], ['rng+', 'RANGE<br>+'], ['hloff', 'HL<br>OFF'], ['ack', 'ALARM<br>ACK', 'red'], ['orient', 'AZI<br>MODE'], ['motion', 'TM<br>RM'], ['offcent', 'OFF<br>CENT'], ['vecMode', 'VECT<br>T / R'], ['trails', 'TRAILS'], ['ebl0', 'EBL<br>1'], ['ebl1', 'EBL<br>2'], ['vrm0', 'VRM<br>1'], ['vrm1', 'VRM<br>2'], ['mark', 'MARK'], ['palette', 'DAY<br>NIGHT'], ['pi', 'PI'], ['trial', 'TRIAL'], ['az0', 'AZ<br>1'], ['menu', 'MENU']];

  U.build = function () {
    const wrap = $('#ppiWrap'), add = (c, h) => wrap.append(R.el('div', { class: 'ov ' + c, html: h }));
    add('tl', `<div class="r"><div class="rng" data-h="range">${v('range')}<small> NM</small></div>${dd('motion', 'motion')}${dd('orient', 'orient')}${dd('stab', 'stab')}</div>
      <div class="r"><div class="io">${b('rng-', 'In')}${b('rng+', 'Out')}</div><div class="c">${b('rings', v('ringsBtn'), 'class="ringb"')}${b('offcent', 'Off Center')}</div></div>`);
    add('tr', `<button class="disp" data-a="brill">${I.sun}DISP Brightness ${v('brill')}</button>
      <div class="tx"><div class="tune" data-a="auto-tune"><span>Tune</span><b data-v="tuneState"></b><div class="bar tunebar" data-bar="tune"><div class="track"><i></i><em data-v="bar-tune"></em></div></div></div>
      <div class="r">${b('tx', v('txBtn'))}${b('pulse', v('pulse'))}</div><div class="r">${b('ir', 'IR ' + v('ir'))}<button class="blk" data-a="band">${v('band')}</button></div></div>`);
    add('tool', `${b('map', 'Map <br>' + v('map'))}${b('hloff', 'HL <br>Off')}${b('az0', 'AZ 1')}${b('az1', 'AZ 2')}${b('shot', I.cam, 'title="Save a picture of the radar screen"')}${b('erase', I.era, 'title="Clear all marks"')}${b('mark', I.pen, 'title="Event mark"')}${b('acqmode', I.cur + '<small>ACQ</small>', 'title="Cursor: click an echo to acquire it"')}${b('labels', 'Data <br>' + v('labels'))}${b('menu', '<u>Menu</u>', 'class="rnd"')}`);
    add('bl', `<div class="r"><span class="tag">PROC</span></div><div class="r">${b('enh', v('proc'))}</div>${slider('gain', 'Gain')}${slider('sea', 'Sea', 1)}${slider('rain', 'Rain', 1)}`);
    add('br', `<div class="cu" data-h="cursor"><div>${v('cBrg')}</div><div>${v('cRng')}</div><div>${v('cLat')}</div><div>${v('cLon')}</div><div>TTG ${v('cTtg')}</div></div>
      <div class="r">${b('trial', 'Trial')}${b('pi', 'PI')}</div>
      <div class="grid"><button class="plus" data-a="offset" title="Floating EBL2 / VRM2 origin">${I.plus}</button><span class="l">EBL</span><div class="mk o" data-a="ebl0">${v('ebl0')}</div><div class="mk" data-a="ebl1">${v('ebl1')}</div><button class="un" data-a="eblrel">${v('eblU')}</button>
      <span></span><span class="l">VRM</span><div class="mk o" data-a="vrm0">${v('vrm0')}</div><div class="mk" data-a="vrm1">${v('vrm1')}</div><span class="un">NM</span></div>`);

    wrap.append(R.el('div', { class: 'pk', html: `<button class="a" data-a="rng-">In</button><button class="b" data-a="rng+">Out</button><div class="c">${v('range')} NM<br>${v('orient')} ${v('motion')}</div><button class="d" data-a="fullscreen" title="Full screen">${I.full}</button>` }));
    $('#side').innerHTML = `
      <div class="top">
        <div class="lc">
          <div class="tb2" data-tabs="vec"><button data-tab="vec" class="on">Vector/Past POSN</button><button data-tab="ais">AIS</button></div>
          <div class="vp" data-pane="vec">
            <div class="r">${b('vecMode', v('vecMode'), 'class="sq"')}<button class="cell" data-a="vecMin">${v('vecMin')}</button><span class="l">min</span>${dd('ppInt', 'ppInt')}</div>
            <div class="r"><span class="l w">Limit</span><button class="cell" data-a="cpaLim">${v('cpaLim')}</button><span class="l">NM</span><button class="cell" data-a="tcpaLim">${v('tcpaLim')}</button><span class="l">min</span></div>
            <div class="r"><span class="l w">Trails</span><button class="cell" data-a="trails">${v('trails')}</button>${dd('trailMin', 'trailMin', 'data-h="trails"')}${b('trailClr', 'CLR', 'data-h="trails"')}</div>
          </div>
          <div class="vp" data-pane="ais" hidden>
            <div class="r"><span class="l w">AIS</span>${b('aisOn', v('aisOn'))}${b('aisList', 'List')}</div>
            <div class="r"><span class="l w">TT</span>${b('ttOn', v('ttOn'))}${b('ttList', 'List')}</div>
            <div class="r"><span class="l w">Filter</span>${dd('aisFilter', 'aisFilter')}</div>
          </div>
          <div class="info"><div id="tb0" data-h="target"></div><div id="tb1" data-h="target"></div></div>
        </div>
        <div class="rc">
          <div class="mt"><button class="on" data-a="radartab">RADAR</button>${b('contab', 'CON')}${b('sysmenu', 'TRAIN')}${b('help', 'HELP')}</div>
          <div class="tick" data-a="ack" data-h="ack">${I.inf}<span data-v="tick"></span></div>
          <div class="cnt">${b('ack', 'ACK')}<button data-a="alarmList" class="or">${v('nAlarm')}</button><button data-a="alarmList" class="ye">${v('nWarn')}</button>${b('alarmList', 'List')}${b('sound', I.spk, 'title="Buzzer on / off"')}</div>
          <div class="ics">${b('palette', I.sun)}${b('fullscreen', I.full, 'title="Full screen"')}${b('academy', I.cap, 'title="Radar Academy"')}${b('instructor', I.two, 'title="Instructor station" class="hide-exam"')}${b('whatsthis', I.q, 'title="What\'s this?"')}</div>
          <div class="dt"><span>UTC</span>${v('utcDate')}${v('utc')}</div>
          <div class="own"><div data-h="hdg"><span>HDG</span><i data-v="hdgSrc"></i><b data-v="hdg"></b><s>°</s></div><div data-h="spd"><span>STW</span><i>Log</i><b data-v="spd"></b><s>kn</s></div><div data-h="cog"><span>COG</span><i data-v="gpsSrc"></i><b data-v="cog"></b><s>°</s></div><div data-h="cog"><span>SOG</span><i></i><b data-v="sog"></b><s>kn</s></div></div>
          <div class="ps" data-h="posn"><div class="h"><span>POSN(Main)</span>${v('fix')}</div><div><i data-v="posSrc"></i><b data-v="lat"></b></div><div><i>WGS-84</i><b data-v="lon"></b></div></div>
          <div class="ps sm"><div data-h="setdrift"><i>Set / Drift</i><b data-v="setdrift"></b></div><div data-h="route"><i>Next WPT</i><b data-v="route"></b></div><div data-h="route"><i>XTD</i><b data-v="xtd"></b></div></div>
        </div>
      </div>
      <div class="low">
        <div class="tb2 bar2" data-tabs="low"><button data-tab="ctl" class="po">Radar</button><button data-tab="data" class="po">Data</button><button data-tab="ppi2" class="on np">2nd PPI</button><button data-tab="con">Steering</button><button data-tab="unit" class="np">Control unit</button><button data-tab="task">Exercise</button><button data-tab="assess">Assess</button></div>
        <div class="lp ctl" data-pane="ctl" hidden></div><div class="lp dat" data-pane="data" hidden></div><div class="lp task" data-pane="assess" id="assess" hidden></div>
        <div class="lp" data-pane="ppi2"><div id="ppi2"></div><div class="ov tl"><div class="r"><div class="rng">${v('range2')}<small> NM</small></div>${dd('orient2', 'orient2')}</div><div class="io">${b('r2-', 'In')}${b('r2+', 'Out')}</div></div></div>
        <div class="lp con" data-pane="con" hidden>
          <div class="tel"><h5>Engine telegraph</h5><div class="lev" id="lev"><div class="nt">${TELE()}</div><div class="slot"><div class="hand"></div><div class="ans"></div></div></div><div class="rp"><b data-v="rpm"></b> rpm</div><small data-v="teleState"></small></div>
          <div class="ste"><canvas id="tape"></canvas><canvas id="rudder" data-h="rudder"></canvas>
            <div class="modes">${['HAND', 'AUTO', 'NFU'].map((m) => b('mode', m, `data-n="${m}"`)).join('')}</div>
            <div class="show"><div data-show="AUTO" class="ap">${[-10, -1].map((n) => b('crs', '−' + -n, `data-n="${n}"`)).join('')}<b data-v="setCourse"></b>${[1, 10].map((n) => b('crs', '+' + n, `data-n="${n}"`)).join('')}</div>
            <div data-show="HAND" class="helm">${[-35, -20, -10, -5, 5, 10, 20, 35].map((n) => b('helm', (Math.abs(n) === 35 ? 'HARD ' : '') + (n < 0 ? 'P' : 'S') + (Math.abs(n) === 35 ? '' : -n > 0 ? -n : n), `data-n="${n}"`)).join('')}${b('helm', 'MIDSHIPS', 'data-n="0" class="mid"')}</div>
            <div data-show="NFU" class="ap"><button data-hold="-1" data-h="mode">◀ PORT</button><button data-hold="1" data-h="mode">STBD ▶</button></div></div>
            <canvas id="wheel" data-h="wheel"></canvas></div>
        </div>
        <div class="lp unit" data-pane="unit" hidden><div class="case">
          <div class="keys">${KEYS.map(([a, t, c]) => b(a, t, c ? `class="${c}"` : '')).join('')}</div>
          <div class="mid2"><div class="kn">${[['gain', 'GAIN'], ['sea', 'SEA'], ['rain', 'RAIN']].map(([k, t]) => `<div class="knob" data-k="${k}" data-h="${k}"><span></span><em>${t}</em></div>`).join('')}</div>
          <div class="kn big"><div class="knob" data-k="ebl" data-h="ebl"><span></span><em>EBL</em></div><div class="ball" id="ball"><span></span></div><div class="knob" data-k="vrm" data-h="vrm"><span></span><em>VRM</em></div></div>
          <div class="tk">${b('kacq', 'ACQ', 'data-h="target"')}${b('kdata', 'TGT DATA', 'data-h="target"')}${b('kcncl', 'TGT CNCL', 'data-h="target"')}</div>
          <p>Turn a knob by dragging it or with the mouse wheel. Roll the ball to move the cross on the screen, then press ACQ.</p></div></div></div>
        <div class="lp task" data-pane="task" hidden>
          <h4 data-v="exTitle"></h4><p data-v="exBrief"></p>
          <div class="r"><span class="l">Elapsed</span><b data-v="elapsed"></b></div>
          <div class="r spd">${b('pause', v('pauseBtn'))}${[1, 2, 4, 8].map((n) => b('scale', '×' + n, `data-n="${n}" class="sc"`)).join('')}</div>
          <div class="r">${b('tutorOpen', 'Step-by-step guide')}${b('brief', 'Full brief')}${b('restart', 'Restart')}</div>
          <div class="r">${b('debrief', 'Finish and debrief', 'class="go"')}</div>
          <div class="r">${b('exercises', 'Exercises')}${b('daily', 'Daily')}${b('generator', 'Generator')}${b('academy', 'Academy')}${b('progress', 'Progress')}</div></div>
        <div class="strip"><button data-a="contab" class="sm">${v('steerMode')}</button>${b('crs', '−10', 'data-n="-10"')}${b('crs', '−1', 'data-n="-1"')}<b data-v="miniCrs"></b>${b('crs', '+1', 'data-n="1"')}${b('crs', '+10', 'data-n="10"')}<i></i>${b('teledn', '▼')}<b class="te" data-v="miniTele"></b>${b('teleup', '▲')}<i></i><b data-v="miniRud"></b></div>
      </div>`;
    $$('[data-tabs]').forEach((bar) => bar.addEventListener('click', (e) => { const t = e.target.closest('[data-tab]'); if (t) this.showTab(t.dataset.tab); }));
    this.bindUnit();
  };
  U.showTab = function (t) {
    const btn = $(`[data-tabs] [data-tab="${t}"]`); if (!btn) return;
    $$('[data-tab]', btn.parentNode).forEach((x) => { const on = x === btn; x.classList.toggle('on', on); const p = $(`#side [data-pane="${x.dataset.tab}"]`); if (p) p.hidden = !on; });
    if (t === 'ppi2' && this.app.ppi2) this.app.ppi2.resize();
    if (t === 'assess' && this.app.exam && !this.app.exam.q) this.app.exam.draw();
    this._cs = null;
  };
  /* bring a control into view if it sits on a hidden tab */
  U.reveal = function (el) { for (let p = el.closest('[data-pane]'); p; p = p.parentNode.closest('[data-pane]')) if (p.hidden) this.showTab(p.dataset.pane); };

  U.bindUnit = function () {
    const st = this.st, turn = (k, d) => {
      const cl = (x) => Math.round(R.clamp(x, 0, 100) * 10) / 10;
      if (k === 'gain') st.gain = cl(st.gain + d); if (k === 'sea') { if (st.autoSea) { st.sea = Math.round(R.radarParams(st, this.w).sea); st.autoSea = false; } st.sea = cl(st.sea + d); } if (k === 'rain') { st.autoRain = false; st.rain = cl(st.rain + d); }
      const i = st.active && st.active.startsWith(k) ? +st.active.slice(3) : 0;
      if (k === 'ebl') { st.ebl[i].on = true; st.ebl[i].brg = +R.w360(st.ebl[i].brg + d * 0.5).toFixed(1); }
      if (k === 'vrm') { st.vrm[i].on = true; st.vrm[i].rng = Math.max(0, +(st.vrm[i].rng + (d * R.RANGES[st.rangeIdx]) / 200).toFixed(3)); }
      this.app.save();
    };
    for (const kn of $$('.knob')) {
      const f = $('span', kn); let a0 = null, rot = 0;
      const ang = (e) => { const r = f.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) / D2R; };
      const go = (d) => { rot += d; f.style.transform = `rotate(${rot}deg)`; turn(kn.dataset.k, d / 3); };
      kn.addEventListener('pointerdown', (e) => { if (this.app.wt) return; a0 = ang(e); kn.setPointerCapture(e.pointerId); });
      kn.addEventListener('pointermove', (e) => { if (a0 == null) return; const a = ang(e); go(R.w180(a - a0)); a0 = a; });
      kn.addEventListener('pointerup', () => { a0 = null; });
      kn.addEventListener('wheel', (e) => { e.preventDefault(); go(e.deltaY < 0 ? 6 : -6); }, { passive: false });
    }
    const ball = $('#ball'); let p = null, bx = 0, by = 0;
    ball.addEventListener('pointerdown', (e) => { p = [e.clientX, e.clientY]; ball.setPointerCapture(e.pointerId); });
    ball.addEventListener('pointermove', (e) => {
      if (!p) return; const q = this.ppi, dx = e.clientX - p[0], dy = e.clientY - p[1]; p = [e.clientX, e.clientY]; bx += dx; by += dy;
      $('span', ball).style.backgroundPosition = `${bx}px ${by}px`;
      const s = this.cursor ? q.w2s(...this.cursor) : [q.osx, q.osy], X = s[0] + dx * 1.6, Y = s[1] + dy * 1.6; if (q.inCircle(X, Y, 2)) this.cursor = q.s2w(X, Y);
    });
    ball.addEventListener('pointerup', () => { p = null; });
    const lev = $('#lev'); let on = false; const set = (e) => { const r = $('.nt', lev).getBoundingClientRect(), n = R.TELE.length, i = n - 1 - R.clamp(Math.floor(((e.clientY - r.top) / r.height) * n), 0, n - 1); if (i !== this.w.own.tele) this.action('tele', i); };
    $('.slot', lev).addEventListener('pointerdown', (e) => { on = true; e.currentTarget.setPointerCapture(e.pointerId); set(e); }); $('.slot', lev).addEventListener('pointermove', (e) => { if (on) set(e); }); $('.slot', lev).addEventListener('pointerup', () => { on = false; });
  };

  /* ---------- live read-outs ---------- */
  U.set = function (k, val, cls) {
    const m = this._v || (this._v = {}); if (!m[k]) m[k] = $$('[data-v="' + k + '"]');
    for (const e of m[k]) { if (e.textContent !== String(val)) e.textContent = val; if (cls !== undefined) { e.classList.toggle('bad', cls === 'bad'); e.classList.toggle('warnc', cls === 'warnc'); } }
  };
  U.on = function (a, x, c) { const m = this._a || (this._a = {}); for (const e of m[a] || (m[a] = $$(`[data-a="${a}"]`))) e.classList.toggle(c || 'on', !!x); };
  U.refresh = function (force) {
    const now = performance.now(); if (this.ppi) this.ppi.cur = this.cursor;
    if (!force && now - (this._lr || 0) < 150) return; this._lr = now;
    const st = this.st, w = this.w, s = w.sensors(), o = w.own, trk = this.trk, S = (k, x, c) => this.set(k, x, c), rg = (i) => { const q = R.RANGES[i]; return q; }, rp = R.radarParams(st, w), OR = { NUP: 'N UP', HUP: 'H UP', CUP: 'C UP' };
    S('range', rg(st.rangeIdx)); S('motion', st.motion); S('orient', OR[st.orient]); S('stab', st.stab); S('ringsBtn', st.rings ? 'Rings ' + R.RINGS[st.rangeIdx] + ' NM' : 'Rings Off'); this.on('rings', st.rings);
    S('band', st.band + '-BAND'); S('pulse', { SP: 'SP', MP: 'MP', LP: 'LP' }[rp.pulse] + (st.pulse === 'AUTO' ? ' A' : '')); S('ir', st.ir ? 'On' : 'Off'); S('map', st.map ? 'On' : 'Off'); this.on('map', st.map); S('labels', st.showLabels ? 'On' : 'Off'); this.on('labels', st.showLabels); S('proc', st.enh ? 'Enhance' : st.avg ? 'Correlate' : 'Standard'); this.on('enh', st.enh || st.avg);
    S('brill', st.brill < 1 ? Math.round(st.brill * 100) : ''); S('txBtn', st.tx ? 'Transmit' : 'Standby'); this.on('tx', st.tx && st.warm > 0, 'act');
    const tq = st.tuneAuto ? 1 : Math.exp(-(((st.tune - 60) / 22) ** 2)); S('tuneState', st.warm > 0 ? 'Preheat' : tq > 0.85 ? 'Tuning OK' : 'Tuning NG', tq > 0.85 ? '' : 'warnc'); $('.tunebar').hidden = st.tuneAuto;
    for (const [k, val, au] of [['gain', st.gain], ['sea', rp.sea, st.autoSea], ['rain', rp.rain, st.autoRain], ['tune', st.tune]]) { $(`.bar[data-bar="${k}"] i`).style.width = val + '%'; S('bar-' + k, Math.round(val)); S('mode-' + k, au ? 'AUTO' : 'MAN'); if (au !== undefined) this.on('auto-' + k, au); }
    for (let i = 0; i < 2; i++) { const E = st.ebl[i], V = st.vrm[i]; S('ebl' + i, E.on ? R.fb(E.brg) : '---.-'); S('vrm' + i, V.on ? R.f2(V.rng) : '-.--'); for (const [k, x] of [['ebl', E], ['vrm', V]]) { this.on(k + i, !x.on, 'off'); this.on(k + i, st.active === k + i, 'act'); } this.on('az' + i, st.az[i].on); }
    S('eblU', st.ebl[0].rel ? '°R' : '°T'); this.on('offset', st.eblOffset); this.on('offcent', st.offX || st.offY || st.pending === 'offcent'); this.on('mark', st.pending === 'mark'); this.on('acqmode', !st.pending && !st.active); this.on('pi', st.pi.some((p) => p.on)); this.on('trial', st.trial.on); this.on('whatsthis', this.app.wt); this.on('sound', !st.sound, 'off');
    S('vecMode', st.vecMode); S('vecMin', st.vecMin); S('ppInt', st.ppInt ? (st.ppInt < 60 ? st.ppInt + ' s' : st.ppInt / 60 + ' min') : 'Off'); S('cpaLim', st.cpaLim.toFixed(1)); S('tcpaLim', st.tcpaLim); S('trails', st.trails === 'OFF' ? '–' : st.trails); S('trailMin', st.trails === 'OFF' ? 'Off' : st.trailMin + ' min');
    S('ttOn', st.ttOn ? 'On' : 'Off'); S('aisOn', st.aisOn ? 'On' : 'Off'); this.on('ttOn', st.ttOn); this.on('aisOn', st.aisOn); S('aisFilter', st.aisFilter ? st.aisFilter + ' NM' : 'Off');
    // own ship
    S('hdg', s.gyroOk ? R.fb(s.hdg) : '---.-', s.gyroOk ? '' : 'bad'); S('hdgSrc', s.gyroOk ? 'Gyro' : 'FAIL'); S('spd', s.logOk ? R.f1(s.stw) : '--.-'); S('cog', R.fb(s.cog)); S('sog', R.f1(s.sog)); S('gpsSrc', s.gpsOk ? 'GPS' : 'DR'); S('fix', s.gpsOk ? 'DGPS' : 'NO FIX', s.gpsOk ? '' : 'bad'); S('posSrc', s.gpsOk ? 'GPS 1' : 'DR');
    const ll = R.toLL(w.ref, s.x, s.y); S('lat', R.fmtLat(ll.lat), s.gpsOk ? '' : 'warnc'); S('lon', R.fmtLon(ll.lon), s.gpsOk ? '' : 'warnc');
    const d = this.ppi && this.ppi.sens ? this.ppi.setDrift() : [0, 0], dr = Math.hypot(...d); S('setdrift', dr < 0.05 ? '---°  0.0 kn' : R.fb(R.brg(...d)).slice(0, 3) + '°  ' + R.f1(dr) + ' kn');
    const t = w.now(); S('utcDate', new Date(t).toISOString().slice(0, 10)); S('utc', R.fclock(t));
    const x = R.routeXtd(w, s.x, s.y); S('route', x ? R.fb(x.brg).slice(0, 3) + '°  ' + R.f2(x.rng) + ' NM' : '---'); S('xtd', x ? Math.abs(x.xtd).toFixed(2) + ' NM ' + (Math.abs(x.xtd) < 0.005 ? '' : x.xtd > 0 ? 'S' : 'P') : '---', x && Math.abs(x.xtd) > 0.3 ? 'warnc' : '');
    if (this.cursor) { const [a, c] = [this.cursor[0] - s.x, this.cursor[1] - s.y], r = Math.hypot(a, c), l = R.toLL(w.ref, ...this.cursor); S('cBrg', R.fb(R.brg(a, c)) + ' °T'); S('cRng', R.f2(r) + ' NM'); S('cLat', R.fmtLat(l.lat)); S('cLon', R.fmtLon(l.lon)); S('cTtg', s.sog > 0.3 ? R.fmm((r / s.sog) * 60) : '--:--'); }
    else { S('cBrg', '---.- °T'); S('cRng', '-.-- NM'); S('cLat', '--°--.---'); S('cLon', '---°--.---'); S('cTtg', '--:--'); }
    // alarms
    const al = this.al.list(), act = al.filter((q) => q.on), na = act.filter((q) => q.pri === 'alarm').length, un = act.filter((q) => !q.ack); S('nAlarm', na); S('nWarn', act.length - na); $('.cnt .or').classList.toggle('z', !na); $('.cnt .ye').classList.toggle('z', act.length === na);
    const tk = un[0] || act[0]; S('tick', tk ? tk.text : 'No alerts'); const te = $('.tick'); te.classList.toggle('un', !!un.length); te.classList.toggle('al', !!tk && tk.pri === 'alarm'); te.classList.toggle('wa', !!tk && tk.pri !== 'alarm');
    this.targetBlock($('#tb0'), trk.sel[0]); this.targetBlock($('#tb1'), trk.sel[1]);
    // steering and engine
    const deg3 = (q) => String(Math.round(R.w360(q)) % 360).padStart(3, '0') + '°';
    S('rpm', Math.round(o.rpm)); S('teleState', o.tele === o.teleAck ? R.TELE[o.teleAck].n : 'Ordered: ' + R.TELE[o.tele].n); S('miniTele', R.TELE[o.tele].n); S('steerMode', o.mode); S('setCourse', deg3(o.setCourse)); S('miniCrs', o.mode === 'AUTO' ? deg3(o.setCourse) : '- - -'); S('miniRud', 'RUD ' + Math.abs(o.rudder).toFixed(0) + '°' + (Math.abs(o.rudder) < 0.5 ? '' : o.rudder > 0 ? ' S' : ' P'));
    $$('.notch').forEach((n) => { n.classList.toggle('ord', +n.dataset.n === o.tele); }); const N = R.TELE.length, pc = (i) => ((N - 1 - i + 0.5) / N) * 100 + '%'; $('.hand').style.top = pc(o.tele); $('.ans').style.top = pc(o.teleAck);
    $$('[data-a="mode"]').forEach((q) => q.classList.toggle('on', q.dataset.n === o.mode)); $$('[data-show]').forEach((e) => { e.hidden = e.dataset.show !== o.mode; });
    S('elapsed', R.fmm(w.t / 60) + (w.scn.duration ? '  of ' + w.scn.duration + ' min' : '')); S('exTitle', w.scn.title); S('exBrief', w.scn.brief || ''); S('pauseBtn', w.paused ? 'Run' : 'Pause'); $$('.sc').forEach((q) => q.classList.toggle('on', +q.dataset.n === w.scale));
    const p2 = this.app.ppi2; if (p2) { S('range2', rg(p2.st.rangeIdx)); S('orient2', OR[p2.st.orient]); }
    this.drawConning();
  };
  U.targetBlock = function (el, key) {
    const d = this.trk.byKey(key); let h;
    if (!d) h = el.id === 'tb0' ? '<div class="none">No target selected.<br>Click an echo or a symbol on the PPI.</div>' : '';
    else {
      const tt = d.tt, a = d.ais, t = a && (!tt || this.st.assoc) ? a : tt, A = t === a, rdy = A || tt.ready, [vx, vy] = A ? R.vel(a.cog, a.sog) : [tt.vx, tt.vy], bad = t.danger ? 'bad' : '', E = R.esc;
      const row = (k, x, u, c) => `<div class="${c || ''}"><span>${k}</span><b>${x}</b><i>${u || ''}</i></div>`;
      h = `<div class="th"><b>${a && tt ? 'AIS+TT ' + tt.num : a ? 'AIS' : 'TT ' + tt.num}</b><span>${a ? b('tact', a.act ? 'Sleep' : 'Act', `data-n="${a.sid}"`) : ''}${tt ? b('tcancel', 'CNCL', `data-n="${tt.num}"`) : ''}${b('tunsel', '✕', `data-n="${key}"`)}</span></div>`;
      if (a) h += `<div class="nm">${E(a.name || a.mmsi)}</div>`;
      h += row('BRG', R.fb(t.brg), '°T') + row('RNG', R.f2(t.rng), 'NM') + row('COG', rdy ? R.fb(R.brg(vx, vy)) : '---.-', '°T') + row('SOG', rdy ? R.f1(Math.hypot(vx, vy)) : '--.-', 'kn') + row('CPA', rdy ? R.f2(t.cpa) : '-.--', 'NM', bad) + row('TCPA', rdy ? R.fmm(t.tcpa) : '--:--', '', bad) + row('BCR', rdy && t.bcr != null ? R.f2(t.bcr) : '-.--', 'NM') + row('BCT', rdy && t.bct != null ? R.fmm(t.bct) : '--:--', '');
      if (this.st.trial.on && rdy) { const c = t.cpaT < this.st.cpaLim && t.tcpaT > 0 ? 'bad' : 'warnc'; h += row('T-CPA', R.f2(t.cpaT), 'NM', c) + row('T-TCPA', R.fmm(t.tcpaT), '', c); }
      if (a) h += `<small>MMSI ${a.mmsi} &nbsp;${E(a.callsign || '')}<br>${E(a.type || '')}, HDG ${String(a.hdg).padStart(3, '0')}°<br>${E(a.status || '')}<br>To ${E(a.dest || 'not given')}</small>`;
      else h += `<small>${tt.lost ? 'Lost target' : !tt.ready ? 'Acquiring: vector after 1 min' : !tt.stable ? 'Trend only: accurate after 3 min' : 'Tracking steady'}</small>`;
    }
    if (el._h !== h) { el._h = h; el.innerHTML = h; }
  };

  /* ---------- steering station instruments ---------- */
  U.cv = function (id, w, h) { // canvas sized to its box, drawn in w x h units
    const c = $(id), r = c.getBoundingClientRect(); if (!r.width) return null; const d = Math.min(devicePixelRatio || 1, 2), W = Math.round(r.width * d), H = Math.round(r.height * d);
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } const g = c.getContext('2d'); g.setTransform(W / w, 0, 0, H / h, 0, 0); g.clearRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; return g;
  };
  U.drawConning = function () {
    const o = this.w.own, f = (p) => `700 ${p}px Verdana, "DejaVu Sans", sans-serif`; let g = this.cv('#tape', 340, 64);
    if (g) { const H = this.w.sensors().hdg; g.fillStyle = '#0c0c0c'; g.fillRect(0, 0, 340, 64); g.strokeStyle = g.fillStyle = '#d6d6d6'; g.font = f(11);
      for (let q = Math.floor(H) - 36; q <= H + 36; q++) { const x = 170 + (q - H) * 4.9, z = q % 10 === 0; if (x < 0 || x > 340) continue; g.fillRect(x - 0.5, 64 - (z ? 20 : q % 5 ? 7 : 13), 1.2, 20); if (z) g.fillText(String(R.w360(q)).padStart(3, '0'), x, 36); }
      if (o.mode === 'AUTO') { const x = 170 + R.clamp(R.w180(o.setCourse - H) * 4.9, -165, 165); g.fillStyle = '#e0a040'; g.beginPath(); g.moveTo(x, 50); g.lineTo(x - 6, 62); g.lineTo(x + 6, 62); g.fill(); }
      g.fillStyle = '#000'; g.strokeStyle = '#8a8a8a'; g.fillRect(132, 3, 76, 22); g.strokeRect(132, 3, 76, 22); g.fillStyle = '#fff'; g.font = f(16); g.fillText(R.fb(H) + '°', 170, 15); g.fillStyle = '#ff5a3c'; g.fillRect(169, 26, 2, 38); }
    if ((g = this.cv('#rudder', 340, 132))) {
      const cx = 170, cy = 14, r = 84, A = (q) => ((90 - (q / 35) * 62) * Math.PI) / 180, P = (q, k) => [cx + Math.cos(A(q)) * k, cy + Math.sin(A(q)) * k];
      const arc = (a, c2, col) => { g.strokeStyle = col; g.lineWidth = 9; g.beginPath(); g.arc(cx, cy, r, A(c2), A(a)); g.stroke(); }; arc(-35, 0, '#a02a22'); arc(0, 35, '#1f8a43');
      g.lineWidth = 1.4; g.strokeStyle = g.fillStyle = '#d6d6d6'; g.font = f(9.5); for (let q = -35; q <= 35; q += 5) { const z = q % 10 === 0 || Math.abs(q) === 35; g.beginPath(); g.moveTo(...P(q, r - 5)); g.lineTo(...P(q, r - (z ? 14 : 10))); g.stroke(); if (z && Math.abs(q) !== 30) g.fillText(Math.abs(q), ...P(q, r + 13)); }
      g.fillStyle = '#e0a040'; const T = P(o.rudderOrder, r - 6); g.beginPath(); g.moveTo(...T); g.lineTo(...P(o.rudderOrder - 3, r - 20)); g.lineTo(...P(o.rudderOrder + 3, r - 20)); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(...P(o.rudder, r - 8)); g.stroke(); g.fillStyle = '#ddd'; g.beginPath(); g.arc(cx, cy, 5, 0, 7); g.fill(); g.font = f(10); g.fillText('RUDDER', 40, 14); g.font = f(17); g.fillText(Math.abs(o.rudder).toFixed(0) + '°' + (Math.abs(o.rudder) < 0.5 ? '' : o.rudder > 0 ? ' S' : ' P'), 40, 34);
      const rot = o.rot * 60; g.font = f(10); g.fillText('ROT', 300, 14); g.font = f(17); g.fillText(Math.abs(rot).toFixed(0) + (Math.abs(rot) < 0.5 ? '' : rot > 0 ? ' S' : ' P'), 300, 34); g.font = f(8.5); g.fillText('°/min', 300, 50);
      g.fillStyle = '#1a1a1a'; g.fillRect(40, 119, 260, 9); g.fillStyle = rot < 0 ? '#c43b30' : '#27a552'; g.fillRect(170, 119, R.clamp(rot / 60, -1, 1) * 130, 9); g.fillStyle = '#ddd'; for (const q of [-60, -30, 0, 30, 60]) g.fillRect(170 + (q / 60) * 130 - 0.7, 116, 1.4, 14); }
    if ((g = this.cv('#wheel', 200, 200))) {
      g.translate(100, 100); g.rotate(o.wheel * 4 * D2R); const hand = o.mode === 'HAND', gr = g.createRadialGradient(0, 0, 66, 0, 0, 94); gr.addColorStop(0, '#111'); gr.addColorStop(0.45, hand ? '#5a5a5a' : '#3a3a3a'); gr.addColorStop(1, '#0c0c0c');
      g.strokeStyle = gr; g.lineWidth = 20; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.stroke(); g.lineWidth = 15; g.strokeStyle = '#2c2c2c'; for (const a of [0, 120, 240]) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(a * D2R) * 74, Math.cos(a * D2R) * 74); g.stroke(); }
      g.fillStyle = '#383838'; g.beginPath(); g.arc(0, 0, 25, 0, 7); g.fill(); g.strokeStyle = '#555'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = hand ? '#ffce3a' : '#8a7a40'; g.fillRect(-3, -91, 6, 18); }
  };
  U.applyPalette = function () { $('#app').className = 'pal-' + this.st.palette + (this.app.wt ? ' wt-on' : ''); if (this.ppi) this.ppi.clear(); if (this.app.ppi2) this.app.ppi2.clear(); };

  /* actions that belong to the console */
  const base = U.action;
  U.action = function (a, n, el, ev) {
    const st = this.st, w = this.w, p2 = this.app.ppi2 && this.app.ppi2.st, F = this.app.flags, at = () => this.cursor && this.trk.pick(...this.cursor, 16 / this.ppi.scale);
    if (F) F[a] = true;
    switch (a) {
      case 'trails': st.trails = { T: 'R', R: 'OFF', OFF: 'T' }[st.trails]; this.ppi.fresh = true; break;
      case 'enh': if (st.enh) { st.enh = false; st.avg = true; this.toast('Correlation: only echoes seen on the last scan too are shown'); } else if (st.avg) st.avg = false; else st.enh = true; break;
      case 'stab': st.stab = st.stab === 'GND' ? 'SEA' : st.stab === 'SEA' && st.refTT ? 'REF' : 'GND'; break;
      case 'trailMin': if (st.trails === 'OFF') st.trails = 'T'; st.trailMin = [1, 3, 6, 12, 30][([1, 3, 6, 12, 30].indexOf(st.trailMin) + 1) % 5]; this.ppi.fresh = true; break;
      case 'trailClr': this.ppi.clearTrails(); break;
      case 'labels': st.showLabels = !st.showLabels; break;
      case 'erase': st.marks = []; this.toast('Marks cleared'); break;
      case 'acqmode': st.pending = null; st.active = null; this.toast('Click an echo to acquire it, or a symbol to read its data'); break;
      case 'eblrel': { const h = w.sensors().hdg; for (const e of st.ebl) { e.brg = +R.w360(e.brg + (e.rel ? h : -h)).toFixed(1); e.rel = !e.rel; } break; }
      case 'sound': st.sound = !st.sound; R.audio.on = st.sound; this.toast('Buzzer ' + (st.sound ? 'on' : 'off')); break;
      case 'terms': this.termsDialog(); return; case 'term': this.termPage(n); return; case 'rig': R.rigDialog(this); return;
      case 'radartab': this.showTab(this.isPhone ? 'ctl' : 'ppi2'); break;
      case 'assess': this.closeModal(); this.app.exam.draw(); this.showTab('assess'); break;
      case 'contab': this.showTab('con'); break;
      case 'teleup': return this.action('tele', Math.min(R.TELE.length - 1, w.own.tele + 1));
      case 'teledn': return this.action('tele', Math.max(0, w.own.tele - 1));
      case 'crs': if (w.own.mode !== 'AUTO') { w.apply({ op: 'mode', v: 'AUTO' }); this.toast('Steering to AUTO'); } w.apply({ op: 'course', v: Math.round(w.own.setCourse) + +n }); break;
      case 'r2+': case 'r2-': p2.rangeIdx = R.clamp(p2.rangeIdx + (a === 'r2+' ? 1 : -1), 0, R.RANGES.length - 1); break;
      case 'orient2': p2.orient = p2.orient === 'NUP' ? 'HUP' : 'NUP'; break;
      case 'kacq': { const h = at(); if (h && h.kind === 'ais' && !h.ais.tt) { const t = this.trk.acquireAt(h.ais.px, h.ais.py); this.trk.select(t ? 'tt:' + t.num : h.key); } else if (h) this.trk.select(h.key); else { const t = this.cursor && this.trk.acquireAt(...this.cursor); if (t) this.trk.select('tt:' + t.num); else this.toast('Put the cross on an echo first'); } break; }
      case 'kdata': { const h = at(); if (h) this.trk.select(h.key); else this.toast('Put the cross on a target symbol first'); break; }
      case 'kcncl': { const h = at(); if (h && h.kind === 'tt') this.trk.cancel(h.tt.num); else if (h && h.ais.tt) this.trk.cancel(h.ais.tt); else this.toast('Put the cross on a tracked target first'); break; }
      case 'shot': { const q = this.ppi, c = R.el('canvas'); c.width = c.height = q.oc.width; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.width); g.drawImage(q.vc, 0, 0, c.width, c.width); g.drawImage(q.oc, 0, 0); R.el('a', { href: c.toDataURL('image/png'), download: 'xsdar-' + new Date(w.now()).toISOString().slice(0, 16).replace(/[:T]/g, '') + '.png' }).click(); break; }
      default: return base.call(this, a, n, el, ev);
    }
    this.app.save(); this.refresh(true);
  };
  U.sysMenu = function () {
    this.modal('Training', `<div class="cards">
      <div class="card"><b>Radar Academy</b><p>${R.TUTORIALS.length} tutorials to watch and ${R.LESSONS.length} hands-on lessons. Start here if the radar is new to you.</p>${b('academy', 'Open lessons', 'class="on"')}</div>
      <div class="card"><b>Radar explained</b><p>${R.TERMS.length} terms with moving pictures: hardware, types, limits, every number and what it is for.</p><div class="grp">${b('terms', 'Open the chapters', 'class="on"')}${b('rig', 'Inside the radar')}</div></div>
      <div class="card"><b>Assessment</b><p>Endless questions and situations, kept as a record against the STCW radar and ARPA competence.</p>${b('assess', 'Assess me', 'class="on"')}</div>
      <div class="card"><b>Exercises</b><p>Head-on, crossing, overtaking, fog, traffic lanes, pilotage and search and rescue, each scored.</p>${b('exercises', 'Open library')}</div>
      <div class="card"><b>Daily challenge</b><p>The same new situation for everyone today.</p>${b('daily', "Take today's")}</div>
      <div class="card"><b>Generator</b><p>Build a random passage with land, buoys, racons and traffic.</p>${b('generator', 'Build one')}</div>
      <div class="card"><b>Results</b><p>Score this exercise, or see your progress and certificates.</p><div class="grp">${b('debrief', 'Debrief')}${b('progress', 'My progress')}</div></div>
      <div class="card"><b>Instructor</b><p>Opens in a second window on this computer: place ships, weather and faults.</p>${b('instructor', 'Open station')}</div></div>
      <p style="margin-top:1.6rem"><a href="https://cadetship.in/">cadetship.in</a></p>`, true);
  };
})();
