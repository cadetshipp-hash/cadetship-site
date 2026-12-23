/* XSDAR — phones and small tablets held sideways: the picture fills the height, every control moves into tabs beside it. */
(function () {
  'use strict';
  const R = window.R, U = R.UI.prototype, $ = (s) => document.querySelector(s), Q = window.matchMedia('(orientation: landscape) and (max-height: 540px)');
  U.initPhone = function () {
    const wrap = $('#ppiWrap'), low = $('.low'), side = $('#side'), ctl = $('[data-pane="ctl"]'), dat = $('[data-pane="data"]'), tut = $('#tutor');
    const ov = [...wrap.querySelectorAll('.ov')], top = $('.top'), cols = [...top.children];
    const go = () => {
      const on = Q.matches; if (this.isPhone === on) return; const first = this.isPhone == null; this.isPhone = on;
      document.documentElement.classList.toggle('phone', on);
      if (on) { ctl.append(...ov); dat.append(...cols); side.insertBefore(tut, low); } else if (!first) { wrap.append(...ov, tut); top.append(...cols); }
      if (on || !first) this.showTab(on ? 'ctl' : 'ppi2');
      this.app.ppi.size = 0; this.app.ppi.resize(); this._cs = null;
    };
    Q.addEventListener('change', go); go();
    this.bindTouch();
  };
  /* touch on the picture: tap = click, press and hold = menu, pinch = range */
  U.bindTouch = function () {
    const host = $('#ppiHost'), P = new Map(); let t0 = null, hold = 0, span = 0;
    const stop = (e) => { e.stopImmediatePropagation(); e.preventDefault(); };
    host.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' || !e.isTrusted) return; P.set(e.pointerId, [e.clientX, e.clientY]);
      if (P.size === 2) { stop(e); clearTimeout(hold); t0 = null; const [a, b] = [...P.values()]; span = Math.hypot(a[0] - b[0], a[1] - b[1]); return; }
      if (this.st.active) return; // dragging an EBL or VRM works directly
      stop(e); t0 = [e.clientX, e.clientY]; const [x, y] = t0;
      hold = setTimeout(() => { t0 = null; if (navigator.vibrate) navigator.vibrate(15); this.ppi.oc.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: x, clientY: y })); }, 520);
    }, true);
    host.addEventListener('pointermove', (e) => {
      if (!P.has(e.pointerId)) return; P.set(e.pointerId, [e.clientX, e.clientY]);
      if (P.size === 2) { stop(e); const [a, b] = [...P.values()], s = Math.hypot(a[0] - b[0], a[1] - b[1]); if (s > span * 1.35) { this.action('rng-'); span = s; } else if (s < span / 1.35) { this.action('rng+'); span = s; } return; }
      if (t0 && Math.hypot(e.clientX - t0[0], e.clientY - t0[1]) > 12) { clearTimeout(hold); t0 = null; }
    }, true);
    const up = (e) => {
      if (!P.delete(e.pointerId)) return; clearTimeout(hold); if (!t0) return; stop(e); const o = { bubbles: true, clientX: t0[0], clientY: t0[1], button: 0, pointerId: 1, pointerType: 'mouse' }; t0 = null;
      this.touch = true; for (const k of ['pointermove', 'pointerdown', 'pointerup']) this.ppi.oc.dispatchEvent(new PointerEvent(k, o)); this.touch = false; this.refresh(true);
    };
    host.addEventListener('pointerup', up, true); host.addEventListener('pointercancel', (e) => { P.delete(e.pointerId); clearTimeout(hold); t0 = null; }, true);
  };
})();
