(() => {
  'use strict';

  // Standard W3C Gamepad mapping indices:
  // 0: A / Cross, 1: B / Circle, 2: X / Square, 3: Y / Triangle
  // 4: LB / L1, 5: RB / R1, 6: LT / L2, 7: RT / R2
  // 8: Back / Select, 9: Start / Menu, 10: L3, 11: R3
  // 12: D-Up, 13: D-Down, 14: D-Left, 15: D-Right
  // Axes: 0: LS-X, 1: LS-Y, 2: RS-X, 3: RS-Y

  const DEADZONE = 0.14;
  const REPEAT_DELAY = 340;
  const REPEAT_RATE = 95;

  let _raf = 0;
  let _lastT = 0;
  let _connectedCount = 0;
  let _active = false;
  let _vis = false;
  let _cx = Math.round(innerWidth * 0.5);
  let _cy = Math.round(innerHeight * 0.5);
  let _cursorEl = null;
  let _drawingDown = false;
  let _drawTarget = null;
  let _prevBtns = [];
  let _repTime = {};
  let _lastToastId = '';
  let _hideTimer = 0;

  const isEnabled = () => {
    try {
      const raw = localStorage.getItem('animcfg');
      if (raw) {
        const c = JSON.parse(raw);
        if (c && c.gamepad === 0) return false;
      }
    } catch (_) {}
    return true;
  };

  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);

  function ensureCursor() {
    if (_cursorEl) return _cursorEl;
    const el = document.createElement('div');
    el.id = 'gp-cursor';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<span class="gpc-ring"></span><span class="gpc-dot"></span>';
    document.body.appendChild(el);
    _cursorEl = el;
    return el;
  }

  function showCursor() {
    const el = ensureCursor();
    if (!_vis) {
      _vis = true;
      el.classList.add('vis');
    }
    el.style.transform = `translate3d(${Math.round(_cx)}px, ${Math.round(_cy)}px, 0)`;
    if (_hideTimer) clearTimeout(_hideTimer);
    _hideTimer = setTimeout(() => {
      if (!_drawingDown && _cursorEl) {
        _vis = false;
        _cursorEl.classList.remove('vis');
      }
    }, 6000);
  }

  function hideCursor() {
    if (_hideTimer) { clearTimeout(_hideTimer); _hideTimer = 0; }
    if (_cursorEl) {
      _vis = false;
      _cursorEl.classList.remove('vis', 'down', 'on-cv');
    }
  }

  function rumble(gp, dur = 28, weak = 0.2, strong = 0.08) {
    if (!gp || !gp.vibrationActuator) return;
    try {
      const raw = localStorage.getItem('animcfg');
      if (raw && JSON.parse(raw).perfMode) return;
      if (typeof gp.vibrationActuator.playEffect === 'function') {
        gp.vibrationActuator.playEffect('dual-rumble', {
          startDelay: 0,
          duration: dur,
          weakMagnitude: weak,
          strongMagnitude: strong,
        }).catch(() => {});
      }
    } catch (_) {}
  }

  function dz(v) {
    if (Math.abs(v) < DEADZONE) return 0;
    const s = (Math.abs(v) - DEADZONE) / (1 - DEADZONE);
    return Math.sign(v) * s * s; // quadratic curve for fine precision + fast travel
  }

  function btnVal(gp, i) {
    const b = gp.buttons && gp.buttons[i];
    if (!b) return 0;
    return typeof b.value === 'number' ? b.value : (b.pressed ? 1 : 0);
  }

  function isDown(gp, i) {
    const b = gp.buttons && gp.buttons[i];
    return !!(b && (b.pressed || b.value > 0.45));
  }

  function justPressed(gp, i) {
    return isDown(gp, i) && !_prevBtns[i];
  }

  function stepRepeat(gp, i, dtMs) {
    if (!isDown(gp, i)) { _repTime[i] = 0; return false; }
    if (!_prevBtns[i]) { _repTime[i] = REPEAT_DELAY; return true; }
    _repTime[i] = (_repTime[i] || REPEAT_DELAY) - dtMs;
    if (_repTime[i] <= 0) {
      _repTime[i] = REPEAT_RATE;
      return true;
    }
    return false;
  }

  function hitElement(x, y) {
    if (_cursorEl) _cursorEl.style.display = 'none';
    const el = document.elementFromPoint(x, y);
    if (_cursorEl) _cursorEl.style.display = '';
    return el;
  }

  function isCanvasSurface(el) {
    if (!el) return false;
    return el.id === 'cv' || el.id === 'drov' || el.id === 'uix' || el.id === 'stage' || (el.closest && !!el.closest('#stage') && !el.closest('#tl, #rail, #insp, #sym, #tb, .pop, .md:not(.off)'));
  }

  function findScrollable(el) {
    let cur = el;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      const st = getComputedStyle(cur);
      const oy = st.overflowY;
      if ((oy === 'auto' || oy === 'scroll') && cur.scrollHeight > cur.clientHeight + 4) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function dispatchPointer(type, target, x, y, pressure) {
    if (!target) return;
    try {
      const ev = new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId: 91,
        pointerType: pressure !== undefined ? 'pen' : 'mouse',
        isPrimary: true,
        clientX: x,
        clientY: y,
        screenX: x,
        screenY: y,
        button: 0,
        buttons: type === 'pointerup' ? 0 : 1,
        pressure: type === 'pointerup' ? 0 : (typeof pressure === 'number' ? Math.max(0.08, Math.min(1, pressure)) : 0.5),
      });
      target.dispatchEvent(ev);
    } catch (_) {}
  }

  function clickAtCursor(el, gp) {
    if (!el) return;
    const target = el.closest('button, a, label, [role="button"], [role="tab"], select, input, .hcard, .proj-card, .sc, .pf-row, .lr, .fcard, .v2-pal, .av-mode-btn, .av-acc-dot, .tl-cell, .lay-item') || el;
    if (!target) return;
    if (target.tagName === 'INPUT' && target.type === 'range') {
      const rect = target.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (_cx - rect.left) / Math.max(1, rect.width)));
      const min = parseFloat(target.min || '0');
      const max = parseFloat(target.max || '100');
      const step = parseFloat(target.step || '1') || 1;
      const val = Math.round((min + ratio * (max - min)) / step) * step;
      target.value = String(Math.max(min, Math.min(max, val)));
      target.dispatchEvent(new Event('input', { bubbles: true }));
      target.dispatchEvent(new Event('change', { bubbles: true }));
      rumble(gp, 18, 0.15, 0.05);
      return;
    }
    if (target.tagName === 'SELECT' || (target.tagName === 'INPUT' && target.type !== 'checkbox' && target.type !== 'radio')) {
      target.focus();
      target.click();
      return;
    }
    target.focus?.({ preventScroll: true });
    target.click();
    rumble(gp, 20, 0.14, 0.05);
  }

  function updateBadge() {
    const badge = document.getElementById('set-gp-badge');
    if (badge) {
      badge.textContent = _connectedCount > 0 ? _t('Connected') : _t('None detected');
      badge.classList.toggle('is-on', _connectedCount > 0);
    }
  }

  function activeGamepads() {
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return [];
    const list = navigator.getGamepads() || [];
    const out = [];
    for (let i = 0; i < list.length; i++) {
      if (list[i] && list[i].connected) out.push(list[i]);
    }
    return out;
  }

  function tick(now) {
    _raf = 0;
    if (!isEnabled() || document.visibilityState !== 'visible') {
      if (_drawingDown) {
        dispatchPointer('pointerup', _drawTarget, _cx, _cy, 0);
        _drawingDown = false;
        _drawTarget = null;
      }
      _active = false;
      hideCursor();
      return;
    }
    const gps = activeGamepads();
    if (!gps.length) {
      _connectedCount = 0;
      _active = false;
      updateBadge();
      hideCursor();
      return;
    }
    _connectedCount = gps.length;
    const gp = gps[0];
    const dt = _lastT ? Math.min(0.05, (now - _lastT) / 1000) : 0.016;
    const dtMs = dt * 1000;
    _lastT = now;

    const api = window.__SMM_GP || null;
    const l2 = isDown(gp, 6);
    const r2Val = btnVal(gp, 7);
    const r2 = r2Val > 0.18;

    // 1. Left Stick -> Cursor movement
    const lx = dz(gp.axes[0] || 0);
    const ly = dz(gp.axes[1] || 0);
    let moved = false;
    if (lx || ly) {
      const speed = l2 ? 420 : 860; // slower precision while holding L2
      _cx = Math.max(2, Math.min(innerWidth - 2, _cx + lx * speed * dt));
      _cy = Math.max(2, Math.min(innerHeight - 2, _cy + ly * speed * dt));
      moved = true;
      showCursor();
    }

    const under = hitElement(_cx, _cy);
    const onCv = isCanvasSurface(under) && !(api && api.isBlocked && api.isBlocked());
    if (_cursorEl) _cursorEl.classList.toggle('on-cv', onCv);

    // 2. Drawing / Pointer Drag via R2 (analog trigger) or A while on Canvas
    const aDown = isDown(gp, 0);
    const wantDraw = onCv && (r2 || aDown);
    if (wantDraw) {
      showCursor();
      const press = r2 ? r2Val : 0.72;
      if (!_drawingDown) {
        _drawTarget = under || document.getElementById('cv');
        _drawingDown = true;
        if (_cursorEl) _cursorEl.classList.add('down');
        dispatchPointer('pointerdown', _drawTarget, _cx, _cy, press);
      } else if (moved || r2) {
        dispatchPointer('pointermove', _drawTarget, _cx, _cy, press);
      }
    } else if (_drawingDown) {
      dispatchPointer('pointerup', _drawTarget, _cx, _cy, 0);
      _drawingDown = false;
      _drawTarget = null;
      if (_cursorEl) _cursorEl.classList.remove('down');
    }

    // 3. UI Click with A (when not drawing on canvas)
    if (!onCv && justPressed(gp, 0)) {
      showCursor();
      if (_cursorEl) _cursorEl.classList.add('down');
      clickAtCursor(under, gp);
      setTimeout(() => { if (!_drawingDown && _cursorEl) _cursorEl.classList.remove('down'); }, 120);
    }

    // 4. Right Stick -> Scroll UI or Pan/Zoom/Rotate Canvas
    const rx = dz(gp.axes[2] || 0);
    const ry = dz(gp.axes[3] || 0);
    if (rx || ry) {
      const sc = !onCv ? findScrollable(under) : null;
      if (sc && !l2) {
        sc.scrollTop += ry * 780 * dt;
        sc.scrollLeft += rx * 520 * dt;
      } else if (api && !(api.isBlocked && api.isBlocked())) {
        if (l2) {
          if (Math.abs(ry) > 0.05) api.zoom(1 - ry * 1.45 * dt);
          if (Math.abs(rx) > 0.08) api.rotate(rx * 110 * dt);
        } else {
          api.pan(-rx * 680 * dt, -ry * 680 * dt);
        }
      }
    }

    // 5. Face buttons, D-pad, Bumpers & Sticks
    const blocked = api && api.isBlocked && api.isBlocked();

    // B (btn 1): Escape / close top modal, or L2+B Onion Skin
    if (justPressed(gp, 1)) {
      if (l2 && !blocked && api) {
        api.toggleOnion();
        rumble(gp, 20, 0.14, 0.04);
      } else if (api) {
        api.closeTop();
        rumble(gp, 18, 0.12, 0.04);
      }
    }

    // X (btn 2): Swap Brush / Eraser, or L2+X New Blank Frame
    if (justPressed(gp, 2) && !blocked && api) {
      if (l2) api.blankFrame();
      else api.swapBrush();
      rumble(gp, 22, 0.16, 0.05);
    }

    // Y (btn 3): Play / Pause, or L2+Y Parts
    if (justPressed(gp, 3) && api) {
      if (l2 && !blocked) api.toggleParts();
      else if (!blocked) api.playPause();
      rumble(gp, 25, 0.2, 0.08);
    }

    // LB / L1 (btn 4): Undo (or L2+L1 Zoom out)
    if (stepRepeat(gp, 4, dtMs) && !blocked && api) {
      if (l2) api.zoom(0.86);
      else { api.undo(); rumble(gp, 18, 0.12, 0.04); }
    }

    // RB / R1 (btn 5): Redo (or L2+R1 Zoom in)
    if (stepRepeat(gp, 5, dtMs) && !blocked && api) {
      if (l2) api.zoom(1.16);
      else { api.redo(); rumble(gp, 18, 0.12, 0.04); }
    }

    // D-Pad Left/Right (btns 14/15): Slider step if hovering range, else Prev/Next frame
    const activeRange = under && under.tagName === 'INPUT' && under.type === 'range' ? under : null;
    if (stepRepeat(gp, 14, dtMs)) {
      if (activeRange) {
        const s = parseFloat(activeRange.step || '1') || 1;
        activeRange.value = String(Math.max(parseFloat(activeRange.min || '0'), parseFloat(activeRange.value) - s));
        activeRange.dispatchEvent(new Event('input', { bubbles: true }));
        activeRange.dispatchEvent(new Event('change', { bubbles: true }));
      } else if (!blocked && api) {
        api.prevFrame();
      }
    }
    if (stepRepeat(gp, 15, dtMs)) {
      if (activeRange) {
        const s = parseFloat(activeRange.step || '1') || 1;
        activeRange.value = String(Math.min(parseFloat(activeRange.max || '100'), parseFloat(activeRange.value) + s));
        activeRange.dispatchEvent(new Event('input', { bubbles: true }));
        activeRange.dispatchEvent(new Event('change', { bubbles: true }));
      } else if (!blocked && api) {
        api.nextFrame();
      }
    }

    // D-Pad Up/Down (btns 12/13): L2+Up/Down brush size, else Layer Up/Down or scroll menu
    if (stepRepeat(gp, 12, dtMs)) {
      if (l2 && !blocked && api) api.stepBrush(1);
      else if (!onCv && findScrollable(under)) findScrollable(under).scrollTop -= 90;
      else if (!blocked && api) api.nextLayer();
    }
    if (stepRepeat(gp, 13, dtMs)) {
      if (l2 && !blocked && api) api.stepBrush(-1);
      else if (!onCv && findScrollable(under)) findScrollable(under).scrollTop += 90;
      else if (!blocked && api) api.prevLayer();
    }

    // L3 (btn 10): Fit canvas (or L2+L3 Reset rotation)
    if (justPressed(gp, 10) && !blocked && api) {
      if (l2) api.resetRot();
      else api.fit();
      rumble(gp, 24, 0.2, 0.06);
    }

    // R3 (btn 11): Toggle Zen Mode
    if (justPressed(gp, 11) && !blocked && api) {
      api.zen();
      rumble(gp, 24, 0.2, 0.06);
    }

    // Select / Share (btn 8): Parts (or L2+Select Layers)
    if (justPressed(gp, 8) && !blocked && api) {
      if (l2) api.openLayers();
      else api.toggleParts();
    }

    // Start / Menu (btn 9): Settings
    if (justPressed(gp, 9) && api) {
      api.toggleSettings();
      rumble(gp, 22, 0.16, 0.06);
    }

    // Record button state snapshot
    for (let i = 0; i < 17; i++) _prevBtns[i] = isDown(gp, i);

    _raf = requestAnimationFrame(tick);
  }

  function sync() {
    const gps = activeGamepads();
    _connectedCount = gps.length;
    updateBadge();
    if (_connectedCount > 0 && isEnabled() && document.visibilityState === 'visible') {
      if (!_active) {
        _active = true;
        _lastT = 0;
        if (!_raf) _raf = requestAnimationFrame(tick);
      }
    } else {
      _active = false;
      if (_raf) { cancelAnimationFrame(_raf); _raf = 0; }
      hideCursor();
    }
  }

  addEventListener('gamepadconnected', e => {
    sync();
    const gp = e.gamepad;
    const id = (gp && gp.id) ? gp.id : '';
    if (isEnabled() && id !== _lastToastId) {
      _lastToastId = id;
      if (typeof window.toast === 'function') window.toast(_t('Controller connected'));
      rumble(gp, 45, 0.28, 0.12);
    }
  });
  addEventListener('gamepaddisconnected', () => {
    _lastToastId = '';
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  addEventListener('pointerdown', e => {
    if (e.pointerId !== 91 && _vis) hideCursor();
  }, { passive: true });

  window.__SMM_GP_MOD = { sync };
  sync();
})();
