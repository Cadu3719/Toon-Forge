var NB = 0, dgBlock = 0;

function pose(l, t) {
  if (t === undefined) t = t0();
  if (!l || !l.f || !l.f.length) return { x: 0, y: 0, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, p: 0, v: 0 };
  const i = fi(t);
  if (l.len != null && i >= l.len) return { ...l.f[0], v: 0 };
  const r = pose0(l, t);
  for (let j = Math.min(i, l.f.length - 1); j >= 0; j--) {
    const f = l.f[j];
    if (f && f.sfo != null) return f.sfo === r.sf ? r : { ...r, sf: f.sfo };
    if (!f || !f.nk) break;
  }
  return r;
}

function ONL() {
  try {
    const a = [];
    const p = cfg.onp == null ? 2 : cfg.onp;
    const f = cfg.onf == null ? 1 : cfg.onf;
    for (let i = -p; i <= f; i++) if (i) a.push(i);
    return a;
  } catch (_) {
    return [-2, -1, 1];
  }
}

function kidx(l, i) {
  if (!l || !l.f || !l.f.length) return 0;
  i = Math.max(0, Math.min(i, l.f.length - 1));
  while (i > 0 && l.f[i] && l.f[i].nk) i--;
  return i;
}

function kn(l, i) {
  if (!l || !l.f) return i + 1;
  let j = i + 1;
  const n = typeof LEN === 'function' ? LEN(l) : l.f.length;
  while (j < n && j < l.f.length && l.f[j] && l.f[j].nk) j++;
  return j;
}

function isFbfMode() {
  return typeof cfg === 'undefined' || cfg.animMethod !== 'kf';
}

function ensureFrameIndependentForLayer(l) {
  if (!l || !Array.isArray(l.f) || !l.f.length) return;
  let hasNk = false;
  for (let i = 0; i < l.f.length; i++) {
    if (l.f[i] && l.f[i].nk) { hasNk = true; break; }
  }
  if (!hasNk) return;
  const snaps = l.f.map((f, i) => {
    if (!f || !f.nk) return null;
    const p = typeof pose === 'function' && typeof ts === 'function' ? { ...pose(l, ts(i)) } : { ...f };
    delete p.nk;
    return p;
  });
  for (let i = 0; i < snaps.length; i++) {
    if (snaps[i]) l.f[i] = snaps[i];
  }
}

function ensureFrameIndependentForFolder(fld) {
  if (!fld || !Array.isArray(fld.f) || !fld.f.length) return;
  let hasNk = false;
  for (let i = 0; i < fld.f.length; i++) {
    if (fld.f[i] && fld.f[i].nk) { hasNk = true; break; }
  }
  if (!hasNk) return;
  const fake = { f: fld.f, len: fld.f.length };
  const snaps = fld.f.map((f, i) => {
    if (!f || !f.nk) return null;
    const p = typeof pose0 === 'function' && typeof ts === 'function' ? { ...pose0(fake, ts(i)) } : { ...f };
    delete p.nk;
    return p;
  });
  for (let i = 0; i < snaps.length; i++) {
    if (snaps[i]) fld.f[i] = snaps[i];
  }
}

function ensureFrameIndependentAll() {
  if (!isFbfMode()) return;
  try {
    if (typeof layers !== 'undefined' && Array.isArray(layers)) {
      for (let i = 0; i < layers.length; i++) ensureFrameIndependentForLayer(layers[i]);
    }
    if (typeof lfolders !== 'undefined' && Array.isArray(lfolders)) {
      for (let i = 0; i < lfolders.length; i++) ensureFrameIndependentForFolder(lfolders[i]);
    }
  } catch (_) {}
}

function unNk() {
  if (NB) return;
  try {
    if (isFbfMode()) {
      ensureFrameIndependentAll();
      return;
    }
    const ls = typeof layers !== 'undefined' && layers[sel] ? [layers[sel]] : [];
    const ids = window.__SMM_SEL && window.__SMM_SEL.ids();
    if (ids && ids.size && typeof layers !== 'undefined') {
      layers.forEach(l => {
        if (ids.has(l.id) && !ls.includes(l)) ls.push(l);
      });
    }
    ls.forEach(l => {
      if (!l) return;
      if (!Array.isArray(l.f)) l.f = [];
      if (l.f.length <= cur) {
        const seed = l.f.length ? l.f[l.f.length - 1] : (typeof D === 'function' ? D() : { x: 0, y: 0, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, p: 0, v: 1 });
        while (l.f.length <= cur) l.f.push(l.f.length === 0 ? { ...seed } : { ...seed, nk: true });
      }
      const f = l.f[cur];
      if (!f || f.nk) {
        const p = { ...pose(l, t0()) };
        delete p.nk;
        delete p.tw;
        delete p.rotDir;
        delete p.rotTimes;
        l.f[cur] = p;
      }
    });
    if (typeof selFolderId !== 'undefined' && selFolderId && typeof lfolders !== 'undefined') {
      const fld = lfolders.find(q => q.id === selFolderId);
      if (fld) {
        if (!Array.isArray(fld.f)) fld.f = [];
        if (fld.f.length <= cur) {
          const ox = isFinite(fld.ox) ? fld.ox : (typeof W === 'number' ? W / 2 : 0);
          const oy = isFinite(fld.oy) ? fld.oy : (typeof H === 'number' ? H / 2 : 0);
          const seed = fld.f.length ? fld.f[fld.f.length - 1] : { x: ox, y: oy, ox, oy, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, op: 100 };
          while (fld.f.length <= cur) fld.f.push(fld.f.length === 0 ? { ...seed } : { ...seed, nk: true });
        }
        if (!fld.f[cur] || fld.f[cur].nk) {
          const fake = { f: fld.f, len: fld.f.length };
          const p = { ...pose0(fake, t0()) };
          delete p.nk;
          delete p.tw;
          delete p.rotDir;
          delete p.rotTimes;
          fld.f[cur] = p;
        }
      }
    }
  } catch (_) {}
}

// Shared delegated long-press (touch/mouse hold) + desktop right-click helper
(function () {
  const bound = new WeakMap();
  const makePtAnchor = (x, y) => ({
    getBoundingClientRect: () => ({ left: x, right: x, top: y, bottom: y, width: 0, height: 0 }),
  });

  window.TFBindHold = function TFBindHold(root, selector, onHold, opts) {
    if (!root || !selector || typeof onHold !== 'function') return;
    let set = bound.get(root);
    if (!set) { set = new Set(); bound.set(root, set); }
    const key = selector + '::' + ((opts && opts.id) || '');
    if (set.has(key)) return;
    set.add(key);

    const delay = (opts && opts.delay) || 420;
    const moveTol = (opts && opts.moveTol) || 9;
    const ignore = opts && opts.ignore !== undefined ? opts.ignore : 'input, select, textarea, a';
    const filter = opts && typeof opts.filter === 'function' ? opts.filter : null;
    const anchorAtPointer = !!(opts && opts.anchorAtPointer);
    const allowCtx = !opts || opts.contextMenu !== false;

    let timer = 0, visTimer = 0, activeEl = null, pid = -1, sx = 0, sy = 0, suppressUntil = 0;

    const clear = () => {
      if (timer) { clearTimeout(timer); timer = 0; }
      if (visTimer) { clearTimeout(visTimer); visTimer = 0; }
      if (activeEl) { activeEl.classList.remove('lp-hold'); activeEl = null; }
      pid = -1;
    };

    const matchEl = e => {
      const t = e.target;
      if (!t || typeof t.closest !== 'function') return null;
      const el = t.closest(selector);
      if (!el || !root.contains(el)) return null;
      if (ignore) {
        const ig = t.closest(ignore);
        if (ig && ig !== el && el.contains(ig)) return null;
      }
      if (filter && !filter(el, e)) return null;
      return el;
    };

    root.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.isPrimary === false) { clear(); return; }
      const el = matchEl(e);
      if (!el) return;
      clear();
      activeEl = el;
      pid = e.pointerId;
      sx = e.clientX;
      sy = e.clientY;
      visTimer = setTimeout(() => {
        if (activeEl === el) el.classList.add('lp-hold');
      }, 130);
      timer = setTimeout(() => {
        const targetEl = activeEl;
        clear();
        if (!targetEl || !targetEl.isConnected) return;
        suppressUntil = Date.now() + 550;
        window.__TF_LP_UNTIL = suppressUntil;
        try { if (typeof navigator.vibrate === 'function') navigator.vibrate(12); } catch (_) {}
        onHold(targetEl, anchorAtPointer ? makePtAnchor(sx, sy) : targetEl, e);
      }, delay);
    }, true);

    const onMove = e => {
      if (pid < 0 || e.pointerId !== pid) return;
      if (Math.hypot(e.clientX - sx, e.clientY - sy) > moveTol) clear();
    };
    const onEnd = e => {
      if (pid >= 0 && e.pointerId === pid) clear();
    };
    root.addEventListener('pointermove', onMove, { passive: true, capture: true });
    root.addEventListener('pointerup', onEnd, true);
    root.addEventListener('pointercancel', onEnd, true);
    root.addEventListener('scroll', clear, { passive: true, capture: true });

    root.addEventListener('click', e => {
      if (Date.now() < suppressUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    if (allowCtx) {
      root.addEventListener('contextmenu', e => {
        const el = matchEl(e);
        if (!el) return;
        e.preventDefault();
        e.stopPropagation();
        clear();
        if (Date.now() < suppressUntil) return;
        suppressUntil = Date.now() + 260;
        window.__TF_LP_UNTIL = suppressUntil;
        onHold(el, makePtAnchor(e.clientX, e.clientY), e);
      });
    }
  };
})();


