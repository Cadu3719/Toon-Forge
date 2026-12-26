/* Toon Forge — Draggable Floating Window Manager & Quick Transform Window */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const wins = new Map();
  let topZ = 48;
  const POS_KEY = 'tf_fwin_pos_v1';

  function loadPositions() {
    try { return JSON.parse(localStorage.getItem(POS_KEY) || '{}') || {}; }
    catch (_) { return {}; }
  }
  function savePositions(map) {
    try { localStorage.setItem(POS_KEY, JSON.stringify(map)); } catch (_) {}
  }

  function clampWinPos(el, x, y) {
    const r = el.getBoundingClientRect();
    const w = Math.max(180, r.width || 300);
    const h = Math.max(44, r.height || 180);
    const maxX = Math.max(8, window.innerWidth - Math.min(w, window.innerWidth - 16) - 6);
    const maxY = Math.max(8, window.innerHeight - Math.min(h, 120) - 6);
    return {
      x: Math.round(Math.max(6, Math.min(maxX, x))),
      y: Math.round(Math.max(6, Math.min(maxY, y))),
    };
  }

  function bringToFront(el) {
    topZ += 1;
    el.style.zIndex = String(topZ);
  }

  function createWindow(opts) {
    const { id, title, width, defaultX, defaultY, onClose } = opts;
    if (wins.has(id)) return wins.get(id);

    const el = document.createElement('section');
    el.className = 'tf-fwin off';
    el.id = `fwin-${id}`;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', title || id);
    if (width) el.style.width = `min(${width}px, calc(100vw - 16px))`;

    el.innerHTML =
      `<header class="tf-fwin-hd">` +
        `<span class="tf-fwin-grip" aria-hidden="true">⋮⋮</span>` +
        `<span class="tf-fwin-title">${typeof window.esc === 'function' ? window.esc(title || id) : (title || id)}</span>` +
        `<div class="tf-fwin-acts">` +
          `<button type="button" data-fw="col" title="${_t('Collapse')}" aria-label="${_t('Collapse')}">▾</button>` +
          `<button type="button" data-fw="close" title="${_t('Close')}" aria-label="${_t('Close')}">✕</button>` +
        `</div>` +
      `</header>` +
      `<div class="tf-fwin-body"></div>`;

    document.body.appendChild(el);

    const hd = el.querySelector('.tf-fwin-hd');
    const body = el.querySelector('.tf-fwin-body');
    const titleEl = el.querySelector('.tf-fwin-title');
    const colBtn = el.querySelector('[data-fw="col"]');
    const closeBtn = el.querySelector('[data-fw="close"]');

    const saved = loadPositions()[id];
    const startX = saved && typeof saved.x === 'number' ? saved.x : (defaultX ?? Math.max(12, window.innerWidth - 360));
    const startY = saved && typeof saved.y === 'number' ? saved.y : (defaultY ?? 64);
    el.style.left = `${startX}px`;
    el.style.top = `${startY}px`;

    let dragState = null;
    hd.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      bringToFront(el);
      const r = el.getBoundingClientRect();
      dragState = {
        pid: e.pointerId,
        dx: e.clientX - r.left,
        dy: e.clientY - r.top,
      };
      try { hd.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    });

    hd.addEventListener('pointermove', e => {
      if (!dragState || e.pointerId !== dragState.pid) return;
      const pos = clampWinPos(el, e.clientX - dragState.dx, e.clientY - dragState.dy);
      el.style.left = `${pos.x}px`;
      el.style.top = `${pos.y}px`;
    });

    const endDrag = e => {
      if (!dragState || e.pointerId !== dragState.pid) return;
      dragState = null;
      const r = el.getBoundingClientRect();
      const map = loadPositions();
      map[id] = { x: Math.round(r.left), y: Math.round(r.top) };
      savePositions(map);
    };
    hd.addEventListener('pointerup', endDrag);
    hd.addEventListener('pointercancel', endDrag);

    el.addEventListener('pointerdown', () => bringToFront(el));

    colBtn.onclick = () => {
      const col = el.classList.toggle('collapsed');
      colBtn.textContent = col ? '▸' : '▾';
      const r = el.getBoundingClientRect();
      const pos = clampWinPos(el, r.left, r.top);
      el.style.left = `${pos.x}px`;
      el.style.top = `${pos.y}px`;
    };

    const api = {
      id,
      el,
      body,
      setTitle(t) { titleEl.textContent = t; },
      open(x, y) {
        el.classList.remove('off');
        bringToFront(el);
        requestAnimationFrame(() => {
          const r = el.getBoundingClientRect();
          const pos = clampWinPos(el, x != null ? x : r.left, y != null ? y : r.top);
          el.style.left = `${pos.x}px`;
          el.style.top = `${pos.y}px`;
        });
      },
      close() {
        el.classList.add('off');
        if (typeof onClose === 'function') onClose();
      },
      toggle() {
        if (el.classList.contains('off')) api.open();
        else api.close();
      },
      isOpen() { return !el.classList.contains('off'); },
    };

    closeBtn.onclick = () => api.close();
    wins.set(id, api);
    return api;
  }

  window.addEventListener('resize', () => {
    wins.forEach(w => {
      if (!w.isOpen()) return;
      const r = w.el.getBoundingClientRect();
      const pos = clampWinPos(w.el, r.left, r.top);
      w.el.style.left = `${pos.x}px`;
      w.el.style.top = `${pos.y}px`;
    });
  }, { passive: true });

  // Floating Quick Transform Window (compact alternative to full docked side sheet)
  let xformWin = null;
  function renderQuickXform() {
    if (!xformWin || !xformWin.isOpen()) return;
    const l = typeof layers !== 'undefined' ? layers[sel] : null;
    const fld = !l && typeof getActiveSelFolder === 'function' ? getActiveSelFolder() : null;
    const b = xformWin.body;
    if (!l && !fld) {
      b.innerHTML = `<p class="tf-note">${_t('Select a layer or folder to transform.')}</p>`;
      return;
    }
    const p = l ? pose(l, t0()) : folderPose(fld, t0());
    const nm = l ? l.n : fld.name;
    const R = v => Math.round((+v || 0) * 100) / 100;
    b.innerHTML =
      `<div class="tf-sec">` +
        `<div class="tf-sec-title"><span>${typeof esc === 'function' ? esc(nm) : nm}</span><span class="tf-val">${_t('Frame')} ${cur + 1}</span></div>` +
        `<label class="tf-row"><span>X</span><input type="number" step="0.5" data-qx="x" value="${R(p.x)}"><span>Y</span><input type="number" step="0.5" data-qx="y" value="${R(p.y)}"></label>` +
        `<label class="tf-row"><span>${_t('Rotation')}</span><input type="range" min="-360" max="360" step="0.5" data-qx="r" value="${R(p.r)}"><input type="number" step="0.1" data-qx="r" value="${R(p.r)}"></label>` +
        `<label class="tf-row"><span>${_t('Scale X')}</span><input type="range" min="-300" max="300" step="1" data-qx="sx" value="${R(p.sx == null ? 100 : p.sx)}"><input type="number" step="0.5" data-qx="sx" value="${R(p.sx == null ? 100 : p.sx)}"></label>` +
        `<label class="tf-row"><span>${_t('Scale Y')}</span><input type="range" min="-300" max="300" step="1" data-qx="sy" value="${R(p.sy == null ? 100 : p.sy)}"><input type="number" step="0.5" data-qx="sy" value="${R(p.sy == null ? 100 : p.sy)}"></label>` +
        `<label class="tf-row"><span>${_t('Opacity')}</span><input type="range" min="0" max="100" step="1" data-qx="op" value="${Math.round(p.op == null ? 100 : p.op)}"><span class="tf-val">${Math.round(p.op == null ? 100 : p.op)}%</span></label>` +
      `</div>` +
      `<div class="tf-grid-3">` +
        `<button type="button" class="tf-chip" data-qact="fliph">${_t('Flip H')}</button>` +
        `<button type="button" class="tf-chip" data-qact="flipv">${_t('Flip V')}</button>` +
        `<button type="button" class="tf-chip" data-qact="ctr">${_t('Center')}</button>` +
        `<button type="button" class="tf-chip" data-qact="piv">${_t('Move pivot')}</button>` +
        `<button type="button" class="tf-chip acc" data-qact="mp">${_t('Motion Path')}</button>` +
        `<button type="button" class="tf-chip" data-qact="full">${_t('Full panel')}</button>` +
      `</div>`;

    b.querySelectorAll('[data-qx]').forEach(inp => {
      inp.oninput = () => {
        const k = inp.dataset.qx;
        const val = parseFloat(inp.value);
        if (!Number.isFinite(val)) return;
        if (!inp._snapped) { if (typeof snap === 'function') snap(); inp._snapped = true; }
        if (l) {
          const kf = fp(l, cur);
          if (kf) {
            delete kf.nk;
            kf[k] = val;
          }
        } else if (fld) {
          if (typeof ensureFolderFrames === 'function') ensureFolderFrames(fld);
          const kf = fld.f[cur];
          if (kf) {
            delete kf.nk;
            kf[k] = val;
          }
        }
        b.querySelectorAll(`[data-qx="${k}"]`).forEach(other => { if (other !== inp) other.value = val; });
        if (k === 'op') {
          const sp = inp.closest('.tf-row')?.querySelector('.tf-val');
          if (sp) sp.textContent = `${Math.round(val)}%`;
        }
        if (typeof drawFast === 'function') drawFast();
      };
      inp.onchange = () => { inp._snapped = false; if (typeof draw === 'function') draw(); };
    });

    b.onclick = e => {
      const btn = e.target.closest('[data-qact]');
      if (!btn) return;
      const a = btn.dataset.qact;
      if (a === 'fliph') typeof flipH === 'function' && flipH();
      else if (a === 'flipv') typeof flipV === 'function' && flipV();
      else if (a === 'ctr') typeof centerSel === 'function' && centerSel();
      else if (a === 'piv') { window.__TF_SET_PIVOT_MODE?.(true); }
      else if (a === 'mp') { window.TFMotionPoints?.openWizard?.(); }
      else if (a === 'full') { xformWin.close(); typeof openInsp === 'function' && openInsp('adj'); }
      renderQuickXform();
    };
  }

  function openQuickTransform() {
    if (!xformWin) {
      xformWin = createWindow({ id: 'xform', title: _t('Floating transform'), width: 318, defaultX: 16, defaultY: 72 });
    }
    xformWin.open();
    renderQuickXform();
  }

  window.TFFloat = {
    create: createWindow,
    get: id => wins.get(id) || null,
    closeAll() { wins.forEach(w => w.close()); },
    openQuickTransform,
    syncQuickTransform: renderQuickXform,
  };
})();
