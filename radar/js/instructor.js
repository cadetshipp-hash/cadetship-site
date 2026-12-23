/* XSDAR — Instructor station: live plan of the exercise, ship placement and orders, weather, faults, monitoring. */
(function () {
  'use strict';
  const R = window.R;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const toast = (t) => { const d = R.el('div', { text: t }); $('#toast').append(d); setTimeout(() => d.remove(), 3000); };

  const I = {
    stations: {}, cur: null, snap: null, land: [], lines: [], route: [], sel: null, tool: '', view: { cx: 0, cy: 0, k: 40 }, trail: [], lastSeen: 0,
  };
  const bc = window.BroadcastChannel ? new BroadcastChannel('truefix-radar') : null;
  const send = (cmd) => { if (!bc) return; bc.postMessage({ type: 'cmd', cmd, to: I.cur }); };
  if (bc) {
    bc.onmessage = (e) => {
      const m = e.data || {};
      if (m.type === 'state') {
        I.stations[m.from] = Date.now();
        if (!I.cur || Date.now() - (I.stations[I.cur] || 0) > 5000) { if (I.cur !== m.from) { I.cur = m.from; I.trail = []; I.land = []; bc.postMessage({ type: 'hello' }); } }
        listStations();
        if (m.from !== I.cur) return;
        I.snap = m.snap; I.station = m.station; I.lastSeen = Date.now();
        if (m.snap.land) { I.land = m.snap.land.map((p) => Object.assign(p, { box: R.polyBox(p.pts) })); I.lines = m.snap.lines || []; I.route = m.snap.route || []; }
        const o = m.snap.own; const L = I.trail[I.trail.length - 1];
        if (!L || Math.hypot(L[0] - o.x, L[1] - o.y) > 0.05) { I.trail.push([o.x, o.y]); if (I.trail.length > 2000) I.trail.shift(); }
        if (L && Math.hypot(L[0] - o.x, L[1] - o.y) > 3) I.trail = [[o.x, o.y]];
        refreshPanels();
      }
      if (m.type === 'debrief' && m.from === I.cur) showDebrief(m.result);
    };
    bc.postMessage({ type: 'hello' });
    setInterval(() => bc.postMessage({ type: 'hello' }), 4000);
  }

  /* ---------------- chart ---------------- */
  const cv = $('#chart'), ctx = cv.getContext('2d');
  function size() { const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); I.W = r.width; I.H = r.height; }
  new ResizeObserver(size).observe(cv);
  const w2s = (x, y) => [I.W / 2 + (x - I.view.cx) * I.view.k, I.H / 2 - (y - I.view.cy) * I.view.k];
  const s2w = (px, py) => [I.view.cx + (px - I.W / 2) / I.view.k, I.view.cy - (py - I.H / 2) / I.view.k];

  function draw() {
    requestAnimationFrame(draw);
    if (!I.W) return;
    ctx.clearRect(0, 0, I.W, I.H);
    const S = I.snap;
    if (S && $('#follow').checked && !I.drag) { I.view.cx = S.own.x; I.view.cy = S.own.y; }
    // grid every 1 NM (or 5)
    const step = I.view.k > 25 ? 1 : 5;
    ctx.strokeStyle = 'rgba(80,120,150,0.15)'; ctx.lineWidth = 1;
    const [x0, y1] = s2w(0, 0), [x1, y0] = s2w(I.W, I.H);
    for (let x = Math.floor(x0 / step) * step; x < x1; x += step) { const [px] = w2s(x, 0); ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, I.H); ctx.stroke(); }
    for (let y = Math.floor(y0 / step) * step; y < y1; y += step) { const [, py] = w2s(0, y); ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(I.W, py); ctx.stroke(); }
    if (!S) { ctx.fillStyle = '#8296a8'; ctx.font = '16px Segoe UI'; ctx.textAlign = 'center'; ctx.fillText('No radar station connected — press "Open radar window" (same browser, same computer).', I.W / 2, I.H / 2); return; }
    // land
    for (const p of I.land) {
      ctx.beginPath(); p.pts.forEach((q, i) => { const [a, b] = w2s(q[0], q[1]); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }); ctx.closePath();
      ctx.fillStyle = '#3b4a2e'; ctx.fill(); ctx.strokeStyle = '#8fa56a'; ctx.stroke();
    }
    for (const L of I.lines) { ctx.strokeStyle = 'rgba(255,90,220,.7)'; ctx.setLineDash(L.style === 'tssb' ? [8, 6] : []); ctx.beginPath(); L.pts.forEach((q, i) => { const [a, b] = w2s(q[0], q[1]); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }); ctx.stroke(); ctx.setLineDash([]); }
    if (I.route.length > 1) { ctx.strokeStyle = '#ff9d2e'; ctx.setLineDash([10, 5]); ctx.beginPath(); I.route.forEach((q, i) => { const [a, b] = w2s(q[0], q[1]); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }); ctx.stroke(); ctx.setLineDash([]); }
    // rain
    for (const r of S.rain) { const [a, b] = w2s(r.x, r.y); ctx.fillStyle = `rgba(60,130,255,${0.12 + 0.25 * r.i})`; ctx.beginPath(); ctx.arc(a, b, r.r * I.view.k, 0, Math.PI * 2); ctx.fill(); }
    // buoys, SART
    ctx.font = '11px Segoe UI'; ctx.textAlign = 'left';
    for (const b of S.buoys) { const [a, c] = w2s(b.x, b.y); ctx.fillStyle = b.type === 'lat-p' ? '#ff5a5a' : b.type === 'lat-s' ? '#3bdc6a' : '#ffd23b'; ctx.beginPath(); ctx.moveTo(a, c - 7); ctx.lineTo(a - 5, c + 4); ctx.lineTo(a + 5, c + 4); ctx.fill(); ctx.fillStyle = '#cfe'; ctx.fillText((b.name || '') + (b.racon ? ' racon ' + b.racon : ''), a + 7, c); }
    for (const s of S.sart) { const [a, c] = w2s(s.x, s.y); ctx.strokeStyle = '#ff3b3b'; ctx.beginPath(); ctx.arc(a, c, 6, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = '#ff8080'; ctx.fillText('SART', a + 8, c); }
    // own trail and ship
    ctx.strokeStyle = 'rgba(255,170,60,.6)'; ctx.beginPath(); I.trail.forEach((q, i) => { const [a, b] = w2s(q[0], q[1]); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }); ctx.stroke();
    const vecMin = 6;
    const shipSym = (x, y, hdg, len, color, fill) => {
      const [a, b] = w2s(x, y), L = Math.max(10, (len / 1852) * I.view.k);
      ctx.save(); ctx.translate(a, b); ctx.rotate(hdg * R.D2R);
      ctx.beginPath(); ctx.moveTo(0, -L * 0.6); ctx.lineTo(L * 0.22, L * 0.4); ctx.lineTo(-L * 0.22, L * 0.4); ctx.closePath();
      ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    };
    const vec = (x, y, gx, gy, color) => { const [a, b] = w2s(x, y), [c, d] = w2s(x + gx * vecMin / 60, y + gy * vecMin / 60); ctx.strokeStyle = color; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
    const o = S.own;
    vec(o.x, o.y, o.gx, o.gy, '#ffb020'); shipSym(o.x, o.y, o.hdg, o.len, '#ffb020', 'rgba(255,176,32,.35)');
    { const [a, b] = w2s(o.x, o.y); ctx.fillStyle = '#ffcf70'; ctx.fillText('OWN ' + R.fb(o.hdg).slice(0, 3) + '° ' + R.f1(o.stw) + ' kn', a + 12, b + 14); }
    for (const s of S.ships) {
      const sel = s.id === I.sel;
      const d = S.stats.minRange[s.id];
      vec(s.x, s.y, s.gx || 0, s.gy || 0, sel ? '#fff' : '#74ffa8');
      shipSym(s.x, s.y, s.hdg, s.len, sel ? '#ffffff' : s.ais ? '#74ffa8' : '#39c6ff', sel ? 'rgba(255,255,255,.3)' : 'rgba(116,255,168,.15)');
      const [a, b] = w2s(s.x, s.y);
      ctx.fillStyle = sel ? '#fff' : '#bfe'; ctx.fillText(s.name + (s.ais ? '' : ' (no AIS)'), a + 12, b - 4);
      ctx.fillStyle = '#8296a8'; ctx.fillText(R.fb(s.hdg).slice(0, 3) + '° ' + R.f1(s.spd) + ' kn' + (s.cOrd != null && Math.abs(R.w180(s.cOrd - s.hdg)) > 1 ? ' → ' + Math.round(s.cOrd) + '°' : ''), a + 12, b + 9);
      const rx = s.x - o.x, ry = s.y - o.y, c = R.cpa(rx, ry, (s.gx || 0) - o.gx, (s.gy || 0) - o.gy);
      if (c.tcpa > 0 && c.tcpa < 30) { ctx.fillStyle = c.cpa < 0.5 ? '#ff6b6b' : c.cpa < 1 ? '#ffb020' : '#8296a8'; ctx.fillText('CPA ' + c.cpa.toFixed(2) + ' / ' + R.fmm(c.tcpa), a + 12, b + 22); }
    }
    // student's tracked targets
    if ($('#showTT').checked && I.station) {
      for (const t of I.station.tts) { const [a, b] = w2s(t.x, t.y); ctx.strokeStyle = t.danger ? '#ff3b3b' : t.lost ? '#ff9d2e' : 'rgba(255,255,255,.7)'; ctx.setLineDash(t.ready ? [] : [3, 3]); ctx.beginPath(); ctx.arc(a, b, 9, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = '#fff'; ctx.fillText(t.num, a - 16, b - 8); }
    }
    // scale bar
    const nm = I.view.k > 60 ? 0.5 : I.view.k > 25 ? 1 : I.view.k > 8 ? 5 : 10;
    ctx.strokeStyle = '#cfe'; ctx.beginPath(); ctx.moveTo(I.W - 30 - nm * I.view.k, I.H - 24); ctx.lineTo(I.W - 30, I.H - 24); ctx.stroke(); ctx.fillStyle = '#cfe'; ctx.textAlign = 'right'; ctx.fillText(nm + ' NM', I.W - 30, I.H - 30);
  }
  requestAnimationFrame(draw);

  // chart interaction
  let downAt = null, dragShip = null;
  cv.addEventListener('pointerdown', (e) => {
    const r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, wp = s2w(px, py);
    cv.setPointerCapture(e.pointerId);
    if (I.tool) { place(I.tool, wp); return; }
    const S = I.snap;
    if (S) {
      let best = null, bd = 14 / I.view.k;
      for (const s of S.ships) { const d = Math.hypot(s.x - wp[0], s.y - wp[1]); if (d < bd) { bd = d; best = s; } }
      if (best) { I.sel = best.id; dragShip = { id: best.id, moved: false }; renderEditor(); refreshPanels(); return; }
    }
    downAt = { px, py, cx: I.view.cx, cy: I.view.cy }; I.drag = true;
  });
  cv.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
    if (dragShip) { const wp = s2w(px, py); const s = I.snap.ships.find((q) => q.id === dragShip.id); if (s) { s.x = wp[0]; s.y = wp[1]; dragShip.moved = true; dragShip.x = wp[0]; dragShip.y = wp[1]; } return; }
    if (downAt) { I.view.cx = downAt.cx - (px - downAt.px) / I.view.k; I.view.cy = downAt.cy + (py - downAt.py) / I.view.k; if (Math.abs(px - downAt.px) + Math.abs(py - downAt.py) > 4) $('#follow').checked = false; }
  });
  cv.addEventListener('pointerup', () => {
    if (dragShip && dragShip.moved) send({ op: 'updShip', id: dragShip.id, props: { x: dragShip.x, y: dragShip.y } });
    dragShip = null; downAt = null; I.drag = false;
  });
  cv.addEventListener('wheel', (e) => { e.preventDefault(); I.view.k = R.clamp(I.view.k * (e.deltaY < 0 ? 1.15 : 1 / 1.15), 2, 400); }, { passive: false });

  function setTool(t) {
    I.tool = t; cv.classList.toggle('tool', !!t);
    $$('[data-tool]').forEach((b) => b.classList.toggle('on', b.dataset.tool === t && !!t));
    const h = $('#hint'); h.style.display = t ? 'block' : 'none';
    h.textContent = { ship: 'Click to place a vessel (it starts on 000° at 10 kn — edit it afterwards)', buoy: 'Click to place a buoy', rain: 'Click to place a rain squall', sart: 'Click to place a radar SART', own: 'Click to move own ship' }[t] || '';
  }
  $$('[data-tool]').forEach((b) => (b.onclick = () => setTool(b.dataset.tool)));
  function place(tool, wp) {
    const [x, y] = wp;
    if (tool === 'ship') { const n = 'VESSEL ' + ((I.snap ? I.snap.ships.length : 0) + 1); send({ op: 'addShip', ship: { x, y, hdg: 0, spd: 10, name: n, type: 'Cargo' } }); toast(n + ' added'); }
    if (tool === 'buoy') { const name = prompt('Buoy name', 'B' + Math.floor(Math.random() * 90 + 10)) || ''; const racon = (prompt('Racon Morse letter (blank = none)', '') || '').toUpperCase().slice(0, 1) || undefined; send({ op: 'addBuoy', buoy: { x, y, name, type: 'card', racon } }); }
    if (tool === 'rain') { const [vx, vy] = R.vel(+$('#rDir').value, +$('#rV').value); send({ op: 'addRain', rain: { x, y, r: +$('#rR').value, i: +$('#rI').value, vx, vy } }); }
    if (tool === 'sart') send({ op: 'addSart', sart: { x, y } });
    if (tool === 'own') send({ op: 'own', props: { x, y } });
    setTool('');
  }

  /* ---------------- panels ---------------- */
  $$('#tabs button').forEach((b) => (b.onclick = () => { $$('#tabs button').forEach((x) => x.classList.toggle('on', x === b)); $$('.pane').forEach((p) => (p.hidden = p.dataset.p !== b.dataset.t)); }));
  $('#preset').innerHTML = R.SCENARIOS.map((s) => `<option value="${s.id}">${R.esc(s.title)}</option>`).join('');
  $('#lesson').innerHTML = R.TUTORIALS.concat(R.LESSONS).map((l) => `<option value="${l.id}">${R.esc(l.n)}</option>`).join('');
  $('#eKind').innerHTML = Object.keys(R.SHIP_TYPES).map((t) => `<option>${t}</option>`).join('');
  $('#loadPreset').onclick = () => send({ op: 'load', scn: R.scenarioById($('#preset').value) });
  $('#restart').onclick = () => { if (I.snap) { const id = I.snap.scn.id; const s = R.scenarioById(id); if (s) send({ op: 'load', scn: s }); else toast('Restart it from the radar (MENU › Exercise)'); } };
  $('#gen').onclick = () => send({ op: 'load', scn: R.generateScenario({ area: $('#gArea').value, focus: $('#gFocus').value, vis: $('#gVis').value, traffic: +$('#gN').value || 5 }) });
  $('#pushLesson').onclick = () => send({ op: 'lesson', id: $('#lesson').value });
  $('#sendBrief').onclick = () => send({ op: 'brief', text: $('#brief').value });
  $('#sendMsg').onclick = () => { const t = $('#msg').value.trim(); if (t) { send({ op: 'msg', text: t }); $('#msg').value = ''; toast('Sent'); } };
  $('#msg').onkeydown = (e) => { if (e.key === 'Enter') $('#sendMsg').click(); };
  $('#openRadar').onclick = () => window.open('index.html', 'tfx-radar');
  $$('[data-c]').forEach((b) => (b.onclick = () => { if (b.dataset.c === 'pause') send({ op: 'pause', v: !(I.snap && I.snap.paused) }); else send({ op: 'scale', v: +b.dataset.n }); }));
  $('#stationSel').onchange = (e) => { I.cur = e.target.value; I.trail = []; I.land = []; bc && bc.postMessage({ type: 'hello' }); };
  $('#exportEx').onclick = () => {
    if (!I.snap) return;
    const S = I.snap;
    const scn = { title: S.scn.title, brief: S.scn.brief, objectives: S.scn.objectives, grade: S.scn.grade, duration: S.scn.duration, ref: S.ref, time: R.fclock(S.clock).slice(0, 5),
      own: { x: S.own.x, y: S.own.y, hdg: S.own.hdg, spd: S.own.stw, tele: S.own.tele, maxSpd: S.own.maxSpd, mode: S.own.mode, setCourse: S.own.setCourse }, env: S.env, faults: S.faults,
      land: I.land.map((p) => ({ h: p.h, pts: p.pts })), lines: I.lines, route: I.route, buoys: S.buoys, rain: S.rain, sart: S.sart,
      ships: S.ships.map((s) => { const c = Object.assign({}, s); delete c.id; delete c.gx; delete c.gy; c.sched = []; return c; }) };
    const a = R.el('a', { href: URL.createObjectURL(new Blob([JSON.stringify(scn, null, 1)], { type: 'application/json' })), download: (scn.title || 'exercise').replace(/[^\w]+/g, '-') + '.json' }); a.click();
  };
  $('#importEx').onclick = () => { const inp = R.el('input', { type: 'file', accept: '.json' }); inp.onchange = async () => { try { send({ op: 'load', scn: JSON.parse(await inp.files[0].text()) }); } catch (e) { toast('Not a valid exercise file'); } }; inp.click(); };
  $('#applyEnv').onclick = () => send({ op: 'env', props: { seaState: +$('#wSea').value, windDir: +$('#wDir').value, windSpd: +$('#wSpd').value, curDir: +$('#cDir').value, curSpd: +$('#cSpd').value, vis: $('#wVis').value, prop: $('#wProp').value } });
  $('#applyFlt').onclick = () => { const p = {}; $$('[data-f]').forEach((e) => { p[e.dataset.f] = e.type === 'checkbox' ? e.checked : +e.value; }); p.magnetron = R.clamp((p.magnetron || 100) / 100, 0.1, 1); send({ op: 'fault', props: p }); toast('Faults applied'); };
  $('#clearFlt').onclick = () => send({ op: 'fault', props: { gyroFail: false, gyroErr: 0, gpsFail: false, logFail: false, aisFail: false, magnetron: 1, radarFail: false, interference: false } });
  $('#reqDebrief').onclick = () => bc && bc.postMessage({ type: 'debrief', to: I.cur });

  $('#addEnc').onclick = () => {
    const S = I.snap; if (!S) return;
    const o = S.own, oc = o.hdg, os = o.stw; // water-referenced: current moves both ships alike, so it cancels in the relative motion
    const t = $('#eType').value, spd = +$('#eSpd').value;
    let c = $('#eCourse').value !== '' ? +$('#eCourse').value : { head: oc + 180, xs: oc - 90, xp: oc + 90, ov: oc, ob: oc, custom: oc + 135 }[t];
    let s = spd;
    if (t === 'ov' && $('#eSpd').value === '12') s = Math.max(2, os * 0.55);
    if (t === 'ob' && $('#eSpd').value === '12') s = os * 1.5;
    const cpa = +$('#eCpa').value, tcpa = +$('#eTcpa').value, want = $('#eSide').value;
    const own = { x: o.x, y: o.y, hdg: oc, spd: os };
    // choose the side so the target passes as asked
    const hx = Math.sin(oc * R.D2R), hy = Math.cos(oc * R.D2R);
    let pos = null;
    for (const side of [1, -1]) {
      const p = R.placeForCPA(own, c, s, cpa, tcpa, side);
      const [tvx, tvy] = R.vel(c, s), [ovx, ovy] = R.vel(oc, os), T = tcpa / 60;
      const rx = p[0] + tvx * T - (o.x + ovx * T), ry = p[1] + tvy * T - (o.y + ovy * T); // relative position at CPA
      const ahead = rx * hx + ry * hy > 0, port = rx * hy - ry * hx < 0;
      const ok = (t === 'head' || t === 'ov' || t === 'ob') ? (want === 'ahead' ? port : !port) : (want === 'ahead' ? ahead : !ahead);
      if (ok || !pos) pos = p;
      if (ok) break;
    }
    const kind = $('#eKind').value;
    const name = $('#eName').value.trim() || ['ARIES', 'BORA', 'CAPELLA', 'DORADO', 'ELARA', 'FORNAX', 'GEMMA', 'HYDRA'][Math.floor(Math.random() * 8)] + ' ' + Math.floor(Math.random() * 90 + 10);
    send({ op: 'addShip', ship: { x: pos[0], y: pos[1], hdg: R.w360(c), spd: s, type: kind, name, ais: $('#eAis').checked } });
    toast(name + ' added — CPA ' + cpa + ' NM in ' + tcpa + ' min');
  };

  function renderEditor() {
    const S = I.snap, el = $('#editor');
    const s = S && S.ships.find((q) => q.id === I.sel);
    if (!s) { el.innerHTML = '<h4>Selected vessel</h4><small>Click a vessel on the chart or in the list.</small>'; return; }
    el.innerHTML = `<h4>${R.esc(s.name)} <button id="delShip">Delete</button></h4>
      <div class="form">
        <label>Name</label><input id="sName" value="${R.esc(s.name)}">
        <label>Type</label><select id="sType">${Object.keys(R.SHIP_TYPES).map((t) => `<option ${t === s.type ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <label>MMSI</label><input id="sMmsi" value="${s.mmsi}">
        <label>AIS</label><span><input type="checkbox" id="sAis" ${s.ais ? 'checked' : ''}> class <select id="sCls"><option ${s.aisClass === 'A' ? 'selected' : ''}>A</option><option ${s.aisClass === 'B' ? 'selected' : ''}>B</option></select></span>
        <label>Nav status</label><select id="sStat">${R.NAV_STATUS.map((t) => `<option ${t === s.status ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <label>Behaviour</label><select id="sAct">${[['none', 'Keeps course and speed'], ['rules', 'Obeys the Rules in good time'], ['late', 'Obeys them late']].map(([v, t]) => `<option value="${v}" ${v === (s.act || 'none') ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <label>Destination</label><input id="sDest" value="${R.esc(s.dest || '')}">
        <label>Length m</label><input type="number" id="sLen" value="${s.len}">
      </div><p><button id="applyShip">Apply details</button></p>
      <h4>Orders</h4>
      <div class="form"><label>New course °</label><input type="number" id="oC" value="${Math.round(s.cOrd != null ? s.cOrd : s.hdg)}"><label>New speed kn</label><input type="number" id="oS" step="0.5" value="${(+s.sOrd || s.spd).toFixed(1)}"><label>Turn rate °/min</label><input type="number" id="oR" value="${Math.round(s.rotMax)}"><label>Execute in (min)</label><input type="number" id="oAt" value="0" title="0 = now"></div>
      <p><button id="order" class="on">Give order</button> <button id="stopShip">Stop her</button> <button id="hard">Hard turn 90° stbd</button></p>
      ${s.sched && s.sched.length ? '<small>Pending: ' + s.sched.map((q) => R.fmm((q.at - S.t) / 60) + ' → ' + (q.c != null ? Math.round(q.c) + '° ' : '') + (q.s != null ? q.s + ' kn' : '')).join(', ') + '</small>' : ''}`;
    $('#delShip').onclick = () => { send({ op: 'delShip', id: s.id }); I.sel = null; renderEditor(); };
    $('#applyShip').onclick = () => { const type = $('#sType').value, d = R.SHIP_TYPES[type]; const len = +$('#sLen').value; send({ op: 'updShip', id: s.id, props: { name: $('#sName').value, type, mmsi: $('#sMmsi').value, ais: $('#sAis').checked, aisClass: $('#sCls').value, status: $('#sStat').value, act: $('#sAct').value, dest: $('#sDest').value, len, beam: Math.round(len / 6.5), rcs: type !== s.type ? d.rcs : s.rcs, h: d.h } }); toast('Updated'); };
    $('#order').onclick = () => { const at = +$('#oAt').value; send({ op: 'order', id: s.id, c: +$('#oC').value, s: +$('#oS').value, rot: +$('#oR').value, at: at > 0 ? S.t + at * 60 : 0 }); toast('Order given'); };
    $('#stopShip').onclick = () => send({ op: 'order', id: s.id, s: 0 });
    $('#hard').onclick = () => send({ op: 'order', id: s.id, c: R.w360(s.hdg + 90), rot: 60 });
  }

  let lastList = '';
  function refreshPanels() {
    const S = I.snap; if (!S) return;
    $('#exTitle').textContent = S.scn.title;
    $('#status').textContent = R.fclock(S.clock) + ' UTC · elapsed ' + R.fmm(S.t / 60) + (S.paused ? ' · PAUSED' : '') + ' · ×' + S.scale;
    $('#pauseBtn').textContent = S.paused ? '▶' : '❚❚';
    $$('.sc').forEach((b) => b.classList.toggle('on', +b.dataset.n === S.scale));
    const list = S.ships.map((s) => `<div data-id="${s.id}" class="${s.id === I.sel ? 'sel' : ''}"><span>${R.esc(s.name)}${s.ais ? '' : ' ·radar'}</span><span>${R.fb(s.hdg).slice(0, 3)}° ${R.f1(s.spd)} kn</span></div>`).join('') || '<small>No vessels</small>';
    if (list !== lastList) { lastList = list; $('#shipList').innerHTML = list; $$('#shipList [data-id]').forEach((d) => (d.onclick = () => { I.sel = d.dataset.id; renderEditor(); refreshPanels(); })); }
    $('#rainList').innerHTML = S.rain.map((r) => `<div><span>Squall r ${r.r} NM, ${Math.round(r.i * 100)} %</span><button data-rain="${r.id}">Remove</button></div>`).join('') || '<small>None</small>';
    $$('[data-rain]').forEach((b) => (b.onclick = () => send({ op: 'delRain', id: b.dataset.rain })));
    if (!I.envFilled) { I.envFilled = true; fillEnv(); }
    if (I.snapScn !== S.scn.id + S.scn.title) { I.snapScn = S.scn.id + S.scn.title; fillEnv(); $('#brief').value = S.scn.brief || ''; I.trail = []; }
    const T = I.station;
    if (T) {
      $('#stInfo').innerHTML = `<div class="row"><span>Radar</span><b>${T.tx ? 'TRANSMIT' : 'STAND-BY'} · ${T.band}-band</b></div><div class="row"><span>Display</span><b>${T.range} NM · ${T.orient} ${T.motion} · ${T.stab}</b></div><div class="row"><span>Vectors</span><b>${T.vec.replace(/^T/, 'True ').replace(/^R/, 'Rel ')} min</b></div><div class="row"><span>CPA / TCPA limits</span><b>${T.cpaLim} NM / ${T.tcpaLim} min</b></div><div class="row"><span>Tracked targets</span><b>${T.tts.filter((t) => !t.lost).length}</b></div><div class="row"><span>Trial</span><b>${T.trial ? 'ON' : 'off'}</b></div><div class="row"><span>Steering</span><b>${S.own.mode} ${S.own.mode === 'AUTO' ? Math.round(S.own.setCourse) + '°' : 'rudder ' + Math.round(S.own.rudder) + '°'} · ${R.TELE[S.own.tele].n}</b></div>${T.tut ? `<div class="row"><span>Guide</span><b>${R.esc(T.tut.title)} ${T.tut.i + 1}/${T.tut.n}</b></div>` : ''}
        <div style="margin-top:6px">${T.alarms.slice(0, 6).map((a) => `<div class="al ${a.pri}">${a.ack ? '' : '● '}${R.esc(a.text)}</div>`).join('') || '<small>No alarms</small>'}</div>`;
      const o = S.own;
      $('#cpaTab').innerHTML = '<table><tr><th>Vessel</th><th>Now</th><th>Closest so far</th><th>Tracked</th></tr>' + S.ships.map((s) => { const d = Math.hypot(s.x - o.x, s.y - o.y), m = S.stats.minRange[s.id]; const tr = T.tts.some((t) => t.oid === s.id); return `<tr><td>${R.esc(s.name)}</td><td>${d.toFixed(2)}</td><td style="color:${m < 0.5 ? '#ff6b6b' : m < 1 ? '#ffb020' : ''}">${m != null ? m.toFixed(2) : '—'}</td><td>${tr ? '✓' : ''}</td></tr>`; }).join('') + '</table>';
    }
    $('#evlog').innerHTML = (S.events || []).slice().reverse().map((e) => `<div>${R.fmm(e.t / 60)} · ${R.esc(e.text)}</div>`).join('');
    if (I.sel && !S.ships.some((s) => s.id === I.sel)) { I.sel = null; renderEditor(); }
  }
  let lastOpts = '';
  function listStations() {
    const st = Object.keys(I.stations).filter((k) => Date.now() - I.stations[k] < 6000);
    const opts = st.map((k, i) => `<option value="${k}" ${k === I.cur ? 'selected' : ''}>Radar station ${i + 1}</option>`).join('');
    if (opts !== lastOpts) { lastOpts = opts; $('#stationSel').innerHTML = opts; }
  }
  function fillEnv() {
    const S = I.snap; if (!S) return;
    $('#wSea').value = S.env.seaState; $('#wDir').value = S.env.windDir; $('#wSpd').value = S.env.windSpd; $('#cDir').value = S.env.curDir; $('#cSpd').value = S.env.curSpd; $('#wVis').value = S.env.vis || ''; $('#wProp').value = S.env.prop || 'normal';
    $$('[data-f]').forEach((e) => { const v = S.faults[e.dataset.f]; if (e.type === 'checkbox') e.checked = !!v; else e.value = e.dataset.f === 'magnetron' ? Math.round((v == null ? 1 : v) * 100) : v || 0; });
  }
  function showDebrief(r) {
    $('#debrief').innerHTML = `<div class="row"><span>Score</span><b>${r.score} — ${R.esc(r.verdict)}</b></div>` + r.items.map((i) => `<div>${i.ok === true ? '✅' : i.ok === false ? '❌' : 'ℹ️'} ${R.esc(i.text)}</div>`).join('');
    $$('#tabs button').forEach((x) => x.classList.toggle('on', x.dataset.t === 'mon')); $$('.pane').forEach((p) => (p.hidden = p.dataset.p !== 'mon'));
  }
  setInterval(() => { if (I.snap && Date.now() - I.lastSeen > 6000) { $('#exTitle').textContent = 'Radar station not responding — is its window open?'; } }, 2000);
})();
