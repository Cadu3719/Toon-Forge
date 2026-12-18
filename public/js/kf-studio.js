/* Toon Forge — Alight Motion-inspired Keyframe Studio Dock, Add Sheet & Vector Shapes */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const _esc = s => (typeof window.esc === 'function'
    ? window.esc(s)
    : String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])));
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const _ic = k => (typeof window.icHTML === 'function' ? window.icHTML(k) : (typeof icHTML === 'function' ? icHTML(k) : ''));

  const BLENDS = [
    ['source-over', 'Normal'], ['multiply', 'Multiply'], ['color-burn', 'Color Burn'], ['darken', 'Darken'],
    ['screen', 'Screen'], ['color-dodge', 'Color Dodge'], ['lighter', 'Add'], ['lighten', 'Lighten'],
    ['overlay', 'Overlay'], ['soft-light', 'Soft Light'], ['hard-light', 'Hard Light'],
    ['difference', 'Difference'], ['exclusion', 'Exclusion'],
    ['hue', 'Hue'], ['saturation', 'Saturation'], ['color', 'Color'], ['luminosity', 'Luminosity'],
  ];

  // 18 Vector Shapes (normalized -0.45..0.45)
  const SHAPES = [
    { id: 'circle', n: 'Circle' },
    { id: 'rrect', n: 'Rounded' },
    { id: 'square', n: 'Square' },
    { id: 'triangle', n: 'Triangle' },
    { id: 'star', n: 'Star' },
    { id: 'pentagon', n: 'Pentagon' },
    { id: 'hexagon', n: 'Hexagon' },
    { id: 'heart', n: 'Heart' },
    { id: 'arrow', n: 'Arrow' },
    { id: 'cloud', n: 'Cloud' },
    { id: 'drop', n: 'Drop' },
    { id: 'moon', n: 'Moon' },
    { id: 'bubble', n: 'Bubble' },
    { id: 'ring', n: 'Ring' },
    { id: 'plus', n: 'Plus' },
    { id: 'cross', n: 'Cross' },
    { id: 'diamond', n: 'Diamond' },
    { id: 'house', n: 'House' },
  ];

  function polyPts(n, rot = -Math.PI / 2, r = 0.44) {
    const a = [];
    for (let i = 0; i < n; i++) {
      const th = rot + (i / n) * Math.PI * 2;
      a.push([Math.cos(th) * r, Math.sin(th) * r]);
    }
    return a;
  }

  function defaultShapePts(kind) {
    if (kind === 'square') return [[-0.42, -0.42], [0.42, -0.42], [0.42, 0.42], [-0.42, 0.42]];
    if (kind === 'rrect') {
      const a = [], rx = 0.42, ry = 0.34, c = 0.1;
      a.push([-rx + c, -ry], [rx - c, -ry], [rx, -ry + c], [rx, ry - c], [rx - c, ry], [-rx + c, ry], [-rx, ry - c], [-rx, -ry + c]);
      return a;
    }
    if (kind === 'triangle') return [[0, -0.44], [0.44, 0.38], [-0.44, 0.38]];
    if (kind === 'diamond') return [[0, -0.45], [0.38, 0], [0, 0.45], [-0.38, 0]];
    if (kind === 'pentagon') return polyPts(5);
    if (kind === 'hexagon') return polyPts(6, 0);
    if (kind === 'circle') return polyPts(16, 0, 0.43);
    if (kind === 'star') {
      const a = [];
      for (let i = 0; i < 10; i++) {
        const th = -Math.PI / 2 + (i / 10) * Math.PI * 2;
        const r = i % 2 === 0 ? 0.45 : 0.2;
        a.push([Math.cos(th) * r, Math.sin(th) * r]);
      }
      return a;
    }
    if (kind === 'arrow') return [[-0.44, -0.15], [0.08, -0.15], [0.08, -0.36], [0.46, 0], [0.08, 0.36], [0.08, 0.15], [-0.44, 0.15]];
    if (kind === 'plus') return [[-0.14, -0.44], [0.14, -0.44], [0.14, -0.14], [0.44, -0.14], [0.44, 0.14], [0.14, 0.14], [0.14, 0.44], [-0.14, 0.44], [-0.14, 0.14], [-0.44, 0.14], [-0.44, -0.14], [-0.14, -0.14]];
    if (kind === 'cross') return defaultShapePts('plus').map(([x, y]) => [(x - y) * 0.707, (x + y) * 0.707]);
    if (kind === 'house') return [[0, -0.44], [0.22, -0.26], [0.22, -0.4], [0.34, -0.4], [0.34, -0.16], [0.46, -0.06], [0.36, -0.06], [0.36, 0.42], [0.14, 0.42], [0.14, 0.12], [-0.14, 0.12], [-0.14, 0.42], [-0.36, 0.42], [-0.36, -0.06], [-0.46, -0.06]];
    if (kind === 'heart') {
      const a = [];
      for (let i = 0; i < 20; i++) {
        const t = (i / 20) * Math.PI * 2;
        const x = 16 * Math.pow(Math.sin(t), 3) / 38;
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 38;
        a.push([x, y]);
      }
      return a;
    }
    if (kind === 'drop') {
      return [[0, -0.45], [0.22, -0.12], [0.34, 0.12], [0.28, 0.32], [0.12, 0.44], [0, 0.46], [-0.12, 0.44], [-0.28, 0.32], [-0.34, 0.12], [-0.22, -0.12]];
    }
    if (kind === 'bubble') return [[-0.4, -0.34], [0.4, -0.34], [0.44, -0.24], [0.44, 0.12], [0.38, 0.2], [0.02, 0.2], [-0.2, 0.4], [-0.16, 0.2], [-0.38, 0.2], [-0.44, 0.12], [-0.44, -0.24]];
    if (kind === 'cloud') return [[-0.3, 0.24], [0.32, 0.24], [0.44, 0.16], [0.44, 0], [0.32, -0.1], [0.26, -0.28], [0.08, -0.32], [-0.06, -0.22], [-0.24, -0.24], [-0.38, -0.12], [-0.44, 0.06]];
    if (kind === 'moon') {
      const a = [];
      for (let i = 0; i <= 10; i++) {
        const th = -Math.PI * 0.65 + (i / 10) * Math.PI * 1.3;
        a.push([Math.cos(th) * 0.42 - 0.04, Math.sin(th) * 0.42]);
      }
      for (let i = 10; i >= 0; i--) {
        const th = -Math.PI * 0.55 + (i / 10) * Math.PI * 1.1;
        a.push([Math.cos(th) * 0.32 + 0.12, Math.sin(th) * 0.32]);
      }
      return a;
    }
    return polyPts(16, 0, 0.43);
  }

  function traceShape(g, sh, w, h) {
    const cx = w / 2, cy = h / 2, s = Math.min(w, h);
    g.beginPath();
    if (sh.kind === 'ring' && !sh.pts) {
      g.arc(cx, cy, s * 0.42, 0, Math.PI * 2);
      g.arc(cx, cy, s * 0.24, 0, Math.PI * 2, true);
      g.closePath();
      return;
    }
    if (sh.kind === 'circle' && !sh.pts) {
      g.ellipse(cx, cy, w * 0.43, h * 0.43, 0, 0, Math.PI * 2);
      return;
    }
    if (sh.kind === 'rrect' && !sh.pts) {
      const rw = w * 0.84, rh = h * 0.68, rx = cx - rw / 2, ry = cy - rh / 2, r = Math.min(rw, rh) * 0.2;
      if (g.roundRect) g.roundRect(rx, ry, rw, rh, r);
      else g.rect(rx, ry, rw, rh);
      return;
    }
    const pts = Array.isArray(sh.pts) && sh.pts.length >= 3 ? sh.pts : defaultShapePts(sh.kind);
    pts.forEach(([px, py], i) => {
      const x = cx + px * w, y = cy + py * h;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    });
    g.closePath();
  }

  function shapeIconSvg(kind) {
    const pts = defaultShapePts(kind);
    if (kind === 'ring') {
      return `<svg viewBox="0 0 40 40" class="kfa-svg" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" stroke-width="6"/></svg>`;
    }
    if (kind === 'circle') {
      return `<svg viewBox="0 0 40 40" class="kfa-svg" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="currentColor"/></svg>`;
    }
    if (kind === 'rrect') {
      return `<svg viewBox="0 0 40 40" class="kfa-svg" aria-hidden="true"><rect x="4" y="8" width="32" height="24" rx="6" fill="currentColor"/></svg>`;
    }
    const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${(20 + x * 36).toFixed(1)} ${(20 + y * 36).toFixed(1)}`).join('') + 'Z';
    return `<svg viewBox="0 0 40 40" class="kfa-svg" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`;
  }

  function rebuildShapeCanvas(l) {
    if (!l || !l.shape || typeof syms === 'undefined') return;
    const s = syms[l.s];
    if (!s) return;
    const w = Math.max(16, Math.round(l.shape.w || s.w || 280));
    const h = Math.max(16, Math.round(l.shape.h || s.h || 280));
    let c = s.fr[0];
    if (!(c instanceof HTMLCanvasElement) || c.width !== w || c.height !== h) {
      c = document.createElement('canvas');
      c.width = w; c.height = h;
      s.fr[0] = c;
    }
    s.w = w; s.h = h;
    const g = c.getContext('2d');
    g.clearRect(0, 0, w, h);
    const fill = l.fill || { mode: 'solid', color: '#ff4d6d', color2: '#6366f1', angle: 90, alpha: 1 };
    if (fill.mode !== 'none') {
      g.save();
      g.globalAlpha = clamp(fill.alpha == null ? 1 : fill.alpha, 0, 1);
      traceShape(g, l.shape, w, h);
      if (fill.mode === 'grad') {
        const a = (fill.angle || 0) * Math.PI / 180;
        const r = Math.hypot(w, h) * 0.5;
        const gd = g.createLinearGradient(w / 2 - Math.cos(a) * r, h / 2 - Math.sin(a) * r, w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r);
        gd.addColorStop(0, fill.color || '#ff4d6d');
        gd.addColorStop(1, fill.color2 || '#6366f1');
        g.fillStyle = gd;
      } else if (fill.mode === 'radial') {
        const gd = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, Math.max(w, h) * 0.5);
        gd.addColorStop(0, fill.color || '#ff4d6d');
        gd.addColorStop(1, fill.color2 || '#6366f1');
        g.fillStyle = gd;
      } else {
        g.fillStyle = fill.color || '#ff4d6d';
      }
      g.fill(l.shape.kind === 'ring' ? 'evenodd' : 'nonzero');
      g.restore();
    }
    c._dirty = 1;
    c._rev = (c._rev || 0) + 1;
    try {
      const th = document.createElement('canvas');
      th.width = 96; th.height = 96;
      const k = Math.min(84 / w, 84 / h);
      th.getContext('2d').drawImage(c, (96 - w * k) / 2, (96 - h * k) / 2, w * k, h * k);
      s.th = th.toDataURL('image/png');
    } catch (_) {}
  }

  function rebuildAllShapes() {
    if (typeof layers === 'undefined') return;
    layers.forEach(l => { if (l && l.shape) rebuildShapeCanvas(l); });
  }

  function createShapeLayer(kind) {
    if (typeof layers === 'undefined' || typeof syms === 'undefined') return;
    const def = SHAPES.find(x => x.id === kind) || SHAPES[0];
    snap(0);
    const side = Math.round(clamp(Math.min(W, H) * 0.42, 120, 480));
    const c = document.createElement('canvas');
    c.width = side; c.height = side;
    const s = { name: _t(def.n), w: side, h: side, draw: 0, shape: 1, fr: [c], th: '', createdAt: Date.now() };
    syms.push(s);
    const si = syms.length - 1;
    const f = [];
    for (let i = 0; i < frames; i++) f.push({ ...D(), x: W / 2, y: H / 2, v: 1, ...(i > 0 ? { nk: true } : {}) });
    const l = {
      id: nextLayerId++,
      s: si,
      vis: 1,
      lk: 0,
      n: `${_t(def.n)} ${layers.length + 1}`,
      o: 0,
      lp: 'SF',
      draw: 0,
      blend: 'source-over',
      alphaLock: 0,
      folderId: '',
      shape: { kind: def.id, w: side, h: side },
      fill: { mode: 'solid', color: cfg.c1 || '#ff4d6d', color2: '#6366f1', angle: 90, alpha: 1 },
      f,
    };
    rebuildShapeCanvas(l);
    layers.push(l);
    sel = layers.length - 1;
    if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
    if (window.__TF_DRAW && window.__TF_DRAW.active) window.__TF_DRAW.setTool(null);
    sg();
    ui();
    toast(_t('Shape added'));
  }

  // ---- Dock State ----
  let isOpen = false;
  let view = 'home'; // home | xform | border | color | blend | effects | presets | points | speed
  let xChan = 'move'; // move | rot | scale | skew
  let scaleLinked = true;
  let bTab = 'stroke'; // stroke | shadow
  let selPtIdx = 0;
  let dragPtIdx = -1;
  let copiedXform = null;

  function activeTarget() {
    if (typeof layers !== 'undefined' && layers[sel]) return { kind: 'layer', item: layers[sel] };
    const sf = typeof window.__TF_GET_SEL_FOLDER === 'function' ? window.__TF_GET_SEL_FOLDER() : null;
    if (sf && sf.group) return { kind: 'group', item: sf };
    return null;
  }

  function ensureTargetFrame(tgt) {
    if (tgt.kind === 'layer') {
      const l = tgt.item;
      if (!l.f[cur]) l.f[cur] = { ...pose(l, t0()), v: 1 };
      return l.f[cur];
    }
    const fld = tgt.item;
    if (!Array.isArray(fld.f)) fld.f = [];
    while (fld.f.length <= cur) {
      fld.f.push(fld.f.length === 0 ? { x: W / 2, y: H / 2, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, op: 100, v: 1 } : { ...fld.f[fld.f.length - 1], nk: true });
    }
    return fld.f[cur];
  }

  function targetPose(tgt) {
    if (tgt.kind === 'layer') return pose(tgt.item, t0());
    if (typeof window.__TF_FOLDER_POSE === 'function') return window.__TF_FOLDER_POSE(tgt.item, t0());
    return { x: W / 2, y: H / 2, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, op: 100, v: 1 };
  }

  function commitMut(tgt, fn, doSnap = false) {
    if (doSnap && typeof snap === 'function') snap(0);
    if (tgt.kind === 'layer' && typeof unNk === 'function') unNk();
    const f = ensureTargetFrame(tgt);
    if (tgt.kind === 'group' && f.nk) {
      Object.assign(f, targetPose(tgt));
      delete f.nk;
    }
    fn(f, tgt.item);
    if (typeof draw === 'function') draw();
    if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
  }

  function finishMut() {
    if (typeof ui === 'function') ui();
  }

  function open(nextView) {
    if (nextView) view = nextView;
    const tgt = activeTarget();
    if (!tgt) {
      if (typeof toast === 'function') toast(_t('Select a layer or animation group first'));
      return;
    }
    isOpen = true;
    document.body.classList.add('kf-dock-open');
    renderDock();
  }

  function close() {
    isOpen = false;
    dragPtIdx = -1;
    document.body.classList.remove('kf-dock-open');
    const el = document.getElementById('kf-dock');
    if (el) el.classList.add('off');
    if (typeof drawOverlay === 'function') drawOverlay();
  }

  function toggle() {
    if (isOpen) close(); else open('home');
  }

  function sync() {
    if (!isOpen) return;
    if (!activeTarget()) { close(); return; }
    renderDock();
  }

  function hasKeyAtCur(tgt) {
    const f = tgt.item.f && tgt.item.f[cur];
    return !!(f && !f.nk);
  }

  function toggleKeyAtCur(tgt) {
    snap(0);
    const f = ensureTargetFrame(tgt);
    if (!f.nk && cur > 0) {
      f.nk = true;
      toast(_t('Keyframe removed'));
    } else {
      Object.assign(f, targetPose(tgt));
      delete f.nk;
      toast(_t('Keyframe added'));
    }
    finishMut();
  }

  function jumpKey(tgt, dir) {
    const arr = tgt.item.f || [];
    for (let i = cur + dir; i >= 0 && i < arr.length; i += dir) {
      if (arr[i] && !arr[i].nk) {
        if (typeof go === 'function') go(i - cur);
        return;
      }
    }
  }

  function openCurveForCur(tgt) {
    if (!window.TFBezier) return;
    const f = ensureTargetFrame(tgt);
    window.TFBezier.open(f.tw || 'bez:0.42,0,0.58,1', val => {
      commitMut(tgt, fr => { fr.tw = val; }, true);
      finishMut();
    });
  }

  function renderDock() {
    const host = document.getElementById('kf-dock');
    if (!host) return;
    const tgt = activeTarget();
    if (!isOpen || !tgt) { host.classList.add('off'); return; }
    host.classList.remove('off');

    const isL = tgt.kind === 'layer';
    const item = tgt.item;
    const name = isL ? (item.n || 'Layer') : (item.name || 'Group');
    const p = targetPose(tgt);
    const onKey = hasKeyAtCur(tgt);

    if (view === 'home') {
      const spd = isL ? (item.speed || 1) : 1;
      const fxCnt = isL && Array.isArray(item.effects) ? item.effects.length : 0;
      const tiles = [
        isL ? `<button type="button" class="kfd-tile" data-kv="color"><span class="kfd-tic">${_ic('bucket')}</span><b>${_esc(_t('Color & Fill'))}</b></button>` : '',
        isL ? `<button type="button" class="kfd-tile" data-kv="border"><span class="kfd-tic">${_ic('border')}</span><b>${_esc(_t('Border & Shadow'))}</b></button>` : '',
        `<button type="button" class="kfd-tile is-hi" data-kv="xform"><span class="kfd-tic">${_ic('move')}</span><b>${_esc(_t('Move & Transform'))}</b></button>`,
        `<button type="button" class="kfd-tile" data-kv="blend"><span class="kfd-tic">${_ic('mask')}</span><b>${_esc(_t('Blend & Opacity'))}</b></button>`,
        isL ? `<button type="button" class="kfd-tile" data-kv="effects"><span class="kfd-tic">${_ic('fx')}</span><b>${_esc(_t('Effects'))}${fxCnt ? ` (${fxCnt})` : ''}</b></button>` : '',
        isL ? `<button type="button" class="kfd-tile" data-kv="presets"><span class="kfd-tic">${_ic('curve')}</span><b>${_esc(_t('Presets'))}</b></button>` : '',
        isL && item.shape ? `<button type="button" class="kfd-tile" data-kv="points"><span class="kfd-tic">${_ic('points')}</span><b>${_esc(_t('Edit Points'))}</b></button>` : '',
      ].filter(Boolean).join('');

      host.innerHTML =
        `<div class="kfd-bar">` +
          `<div class="kfd-who"><span class="kfd-dot"></span><b>${_esc(name)}</b></div>` +
          `<div class="kfd-bar-acts">` +
            (isL ? `<button type="button" class="ibtn sm" data-ka="speed" title="${_esc(_t('Speed'))}">${spd}x</button>` : '') +
            (isL ? `<button type="button" class="ibtn sm" data-ka="triml" title="${_esc(_t('Trim start'))}">${_ic('triml')}</button>` : '') +
            (isL ? `<button type="button" class="ibtn sm" data-ka="split" title="${_esc(_t('Split layer'))}">${_ic('split')}</button>` : '') +
            (isL ? `<button type="button" class="ibtn sm" data-ka="trimr" title="${_esc(_t('Trim end'))}">${_ic('trimr')}</button>` : '') +
            `<button type="button" class="ibtn sm" data-ka="vis" title="${_esc(_t('Show or hide'))}">${_ic(item.vis === 0 ? 'eyeoff' : 'eye')}</button>` +
            `<button type="button" class="ibtn sm" data-ka="close" aria-label="${_esc(_t('Close'))}">${_ic('x')}</button>` +
          `</div>` +
        `</div>` +
        `<div class="kfd-grid">${tiles}</div>`;
    } else if (view === 'xform') {
      let center = '';
      if (xChan === 'move') {
        center =
          `<div class="kfx-vals"><span>X <b>${Math.round(p.x)}</b></span><span>Y <b>${Math.round(p.y)}</b></span></div>` +
          `<div class="kfx-pad" id="kfx-pad"><span>${_esc(_t('Drag here to move'))}</span></div>`;
      } else if (xChan === 'rot') {
        const ang = Math.round((p.r || 0) * 100) / 100;
        center =
          `<div class="kfx-vals"><span>${_esc(_t('Angle'))} <b>${ang}°</b></span></div>` +
          `<div class="kfx-dial" id="kfx-dial" style="--ang:${ang}deg"><span class="kfx-dial-knob"></span><span class="kfx-dial-v">${ang}°</span></div>`;
      } else if (xChan === 'scale') {
        center =
          `<div class="kfx-vals">` +
            `<span>W <b>${Math.round(p.sx)}%</b></span>` +
            `<button type="button" class="ibtn sm${scaleLinked ? ' on' : ''}" id="kfx-link" title="${_esc(_t('Link scale'))}">${_ic(scaleLinked ? 'link' : 'unlink')}</button>` +
            `<span>H <b>${Math.round(p.sy)}%</b></span>` +
          `</div>` +
          `<div class="kfx-ticks" id="kfx-ticks" data-mode="scale"><i class="kfx-needle"></i></div>`;
      } else {
        center =
          `<div class="kfx-vals"><span>X <b>${Math.round(p.kx || 0)}°</b></span><span>Y <b>${Math.round(p.ky || 0)}°</b></span></div>` +
          `<div class="kfx-ticks" id="kfx-ticks" data-mode="skewx"><i class="kfx-needle"></i><em>X</em></div>` +
          `<div class="kfx-ticks" id="kfx-ticks2" data-mode="skewy"><i class="kfx-needle"></i><em>Y</em></div>`;
      }
      host.innerHTML =
        `<div class="kfx-shell">` +
          `<div class="kfx-rail">` +
            `<button type="button" class="ibtn sm" data-kv="home" title="${_esc(_t('Back'))}">${_ic('back')}</button>` +
            `<button type="button" class="ibtn sm${onKey ? ' on' : ''}" data-ka="key" title="${_esc(_t('Add or remove keyframe'))}">${_ic('diamond')}</button>` +
            `<button type="button" class="ibtn sm" data-ka="curve" title="${_esc(_t('Motion curve'))}">${_ic('curve')}</button>` +
            `<button type="button" class="ibtn sm" data-ka="prevk" title="${_esc(_t('Previous keyframe'))}">◀</button>` +
            `<button type="button" class="ibtn sm" data-ka="nextk" title="${_esc(_t('Next keyframe'))}">▶</button>` +
            `<button type="button" class="ibtn sm" data-ka="xreset" title="${_esc(_t('Reset'))}">${_ic('refresh')}</button>` +
          `</div>` +
          `<div class="kfx-main">${center}</div>` +
          `<div class="kfx-rail">` +
            `<button type="button" class="ibtn sm${xChan === 'move' ? ' on' : ''}" data-xc="move" title="${_esc(_t('Move'))}">${_ic('move')}</button>` +
            `<button type="button" class="ibtn sm${xChan === 'rot' ? ' on' : ''}" data-xc="rot" title="${_esc(_t('Rotate'))}">${_ic('rot')}</button>` +
            `<button type="button" class="ibtn sm${xChan === 'scale' ? ' on' : ''}" data-xc="scale" title="${_esc(_t('Scale'))}">${_ic('size')}</button>` +
            `<button type="button" class="ibtn sm${xChan === 'skew' ? ' on' : ''}" data-xc="skew" title="${_esc(_t('Skew'))}">${_ic('skew')}</button>` +
            `<button type="button" class="ibtn sm" data-ka="xcopy" title="${_esc(_t('Copy'))}">${_ic('copy')}</button>` +
            `<button type="button" class="ibtn sm" data-ka="xpaste" title="${_esc(_t('Paste'))}"${copiedXform ? '' : ' disabled'}>${_ic('paste')}</button>` +
          `</div>` +
        `</div>`;
    } else if (view === 'border' && isL) {
      const b = item.border || { on: false, color: '#000000', width: 4, cap: 'round', join: 'round', pos: 'out' };
      const sh = item.shadow || { on: false, color: '#000000', blur: 12, x: 4, y: 6, alpha: 0.55 };
      const body = bTab === 'stroke'
        ? `<div class="kfd-srow">` +
            `<input type="color" id="kfb-col" value="${_esc(b.color)}">` +
            `<b>${_esc(_t('Stroke'))}</b>` +
            `<input type="checkbox" class="sw" id="kfb-on"${b.on ? ' checked' : ''}>` +
          `</div>` +
          `<label class="kfd-rrow"><span>${_esc(_t('Width'))} <small id="kfb-wv">${b.width}px</small></span>` +
          `<input type="range" id="kfb-w" min="0" max="80" step="0.5" value="${b.width}"></label>` +
          `<div class="kfd-chips">` +
            ['butt', 'round', 'square'].map(cp => `<button type="button" class="qchip${b.cap === cp ? ' on' : ''}" data-bcap="${cp}">${_esc(_t(cp))}</button>`).join('') +
            ['miter', 'round', 'bevel'].map(jn => `<button type="button" class="qchip${b.join === jn ? ' on' : ''}" data-bjoin="${jn}">${_esc(_t(jn))}</button>`).join('') +
          `</div>`
        : `<div class="kfd-srow">` +
            `<input type="color" id="kfs-col" value="${_esc(sh.color)}">` +
            `<b>${_esc(_t('Shadow'))}</b>` +
            `<input type="checkbox" class="sw" id="kfs-on"${sh.on ? ' checked' : ''}>` +
          `</div>` +
          `<label class="kfd-rrow"><span>${_esc(_t('Blur'))} <small id="kfs-bv">${sh.blur}px</small></span><input type="range" id="kfs-b" min="0" max="80" value="${sh.blur}"></label>` +
          `<label class="kfd-rrow"><span>X <small id="kfs-xv">${sh.x}</small></span><input type="range" id="kfs-x" min="-120" max="120" value="${sh.x}"></label>` +
          `<label class="kfd-rrow"><span>Y <small id="kfs-yv">${sh.y}</small></span><input type="range" id="kfs-y" min="-120" max="120" value="${sh.y}"></label>` +
          `<label class="kfd-rrow"><span>${_esc(_t('Opacity'))} <small id="kfs-av">${Math.round(sh.alpha * 100)}%</small></span><input type="range" id="kfs-a" min="0" max="100" value="${Math.round(sh.alpha * 100)}"></label>`;
      host.innerHTML =
        `<div class="kfx-shell">` +
          `<div class="kfx-rail"><button type="button" class="ibtn sm" data-kv="home">${_ic('back')}</button></div>` +
          `<div class="kfx-main kfd-scroll">${body}</div>` +
          `<div class="kfx-rail">` +
            `<button type="button" class="ibtn sm${bTab === 'stroke' ? ' on' : ''}" data-bt="stroke" title="${_esc(_t('Stroke'))}">${_ic('border')}</button>` +
            `<button type="button" class="ibtn sm${bTab === 'shadow' ? ' on' : ''}" data-bt="shadow" title="${_esc(_t('Shadow'))}">${_ic('mask')}</button>` +
          `</div>` +
        `</div>`;
    } else if (view === 'color' && isL) {
      const fl = item.fill || { mode: 'solid', color: cfg.c1 || '#ff4d6d', color2: '#6366f1', angle: 90, alpha: 1 };
      host.innerHTML =
        `<div class="kfx-shell">` +
          `<div class="kfx-rail"><button type="button" class="ibtn sm" data-kv="home">${_ic('back')}</button></div>` +
          `<div class="kfx-main kfd-scroll">` +
            `<div class="kfd-chips">` +
              [['none', 'None'], ['solid', 'Solid'], ['grad', 'Gradient'], ['radial', 'Radial']].map(([m, n]) =>
                `<button type="button" class="qchip${fl.mode === m ? ' on' : ''}" data-fm="${m}">${_esc(_t(n))}</button>`
              ).join('') +
            `</div>` +
            `<div class="kfd-srow"><span>${_esc(_t('Color'))}</span><input type="color" id="kfc-c1" value="${_esc(fl.color)}">` +
              (fl.mode === 'grad' || fl.mode === 'radial' ? `<input type="color" id="kfc-c2" value="${_esc(fl.color2)}">` : '') +
            `</div>` +
            (fl.mode === 'grad' ? `<label class="kfd-rrow"><span>${_esc(_t('Angle'))} <small id="kfc-av">${fl.angle}°</small></span><input type="range" id="kfc-ang" min="-180" max="180" value="${fl.angle}"></label>` : '') +
            `<label class="kfd-rrow"><span>${_esc(_t('Opacity'))} <small id="kfc-opv">${Math.round(fl.alpha * 100)}%</small></span><input type="range" id="kfc-op" min="0" max="100" value="${Math.round(fl.alpha * 100)}"></label>` +
          `</div>` +
        `</div>`;
    } else if (view === 'blend') {
      const curB = item.blend || 'source-over';
      const curOp = isL ? (p.op == null ? 100 : p.op) : (item.op == null ? 100 : item.op);
      host.innerHTML =
        `<div class="kfx-shell">` +
          `<div class="kfx-rail"><button type="button" class="ibtn sm" data-kv="home">${_ic('back')}</button></div>` +
          `<div class="kfx-main kfd-scroll">` +
            `<label class="kfd-rrow"><span>${_esc(_t('Opacity'))} <small id="kfbl-ov">${Math.round(curOp)}%</small></span>` +
              `<input type="range" id="kfbl-op" min="0" max="100" value="${Math.round(curOp)}"></label>` +
            `<label class="kfd-rrow"><span>${_esc(_t('Blend mode'))}</span>` +
              `<select id="kfbl-sel">${BLENDS.map(([v, n]) => `<option value="${v}"${curB === v ? ' selected' : ''}>${_esc(_t(n))}</option>`).join('')}</select></label>` +
          `</div>` +
        `</div>`;
    } else if (view === 'effects' && isL) {
      host.innerHTML =
        `<div class="kfx-shell">` +
          `<div class="kfx-rail"><button type="button" class="ibtn sm" data-kv="home">${_ic('back')}</button></div>` +
          `<div class="kfx-main kfd-scroll">` +
            `<button type="button" class="btn-primary sm full mb-sm" id="kfe-add">${_ic('plus')} ${_esc(_t('Add effect'))}</button>` +
            `<div id="kfe-stack">${window.TFFX ? window.TFFX.renderStackHTML(item) : ''}</div>` +
          `</div>` +
        `</div>`;
    } else if (view === 'presets' && isL) {
      const list = window.TFFX ? window.TFFX.MOTION_PRESETS : [];
      host.innerHTML =
        `<div class="kfx-shell">` +
          `<div class="kfx-rail"><button type="button" class="ibtn sm" data-kv="home">${_ic('back')}</button></div>` +
          `<div class="kfx-main kfd-scroll">` +
            `<div class="kfp-grid">${list.map(pr => `<button type="button" class="qchip" data-mp="${_esc(pr.id)}">${_esc(_t(pr.n))}</button>`).join('')}</div>` +
          `</div>` +
        `</div>`;
    } else if (view === 'points' && isL && item.shape) {
      if (!Array.isArray(item.shape.pts)) item.shape.pts = defaultShapePts(item.shape.kind);
      selPtIdx = clamp(selPtIdx, 0, item.shape.pts.length - 1);
      host.innerHTML =
        `<div class="kfx-shell">` +
          `<div class="kfx-rail">` +
            `<button type="button" class="ibtn sm" data-kv="home">${_ic('back')}</button>` +
            `<button type="button" class="ibtn sm" data-pa="add" title="${_esc(_t('Add point'))}">${_ic('plus')}</button>` +
            `<button type="button" class="ibtn sm danger" data-pa="del" title="${_esc(_t('Delete point'))}">${_ic('trash')}</button>` +
            `<button type="button" class="ibtn sm" data-pa="reset" title="${_esc(_t('Reset'))}">${_ic('refresh')}</button>` +
          `</div>` +
          `<div class="kfx-main">` +
            `<div class="kfx-vals"><span>${_esc(_t('Point'))} <b>${selPtIdx + 1}/${item.shape.pts.length}</b></span>` +
              `<button type="button" class="ibtn sm" data-pa="prev">◀</button>` +
              `<button type="button" class="ibtn sm" data-pa="next">▶</button>` +
            `</div>` +
            `<div class="kfx-pad" id="kfp-pad"><span>${_esc(_t('Drag points on canvas or here'))}</span></div>` +
          `</div>` +
        `</div>`;
    } else if (view === 'speed' && isL) {
      const spd = item.speed || 1;
      host.innerHTML =
        `<div class="kfx-shell">` +
          `<div class="kfx-rail"><button type="button" class="ibtn sm" data-kv="home">${_ic('back')}</button></div>` +
          `<div class="kfx-main kfd-scroll">` +
            `<label class="kfd-rrow"><span>${_esc(_t('Speed'))} <small id="kfsp-v">${spd}x</small></span>` +
              `<input type="range" id="kfsp-r" min="0.25" max="4" step="0.05" value="${spd}"></label>` +
            `<div class="kfd-chips">${[0.25, 0.5, 1, 1.5, 2, 3, 4].map(v => `<button type="button" class="qchip${Math.abs(spd - v) < 0.02 ? ' on' : ''}" data-sp="${v}">${v}x</button>`).join('')}</div>` +
          `</div>` +
        `</div>`;
    }

    bindDockEvents(host, tgt);
    if (typeof drawOverlay === 'function') drawOverlay();
  }

  function applyMotionPreset(l, id) {
    const pr = window.TFFX && window.TFFX.MOTION_PRESETS.find(x => x.id === id);
    if (!pr || !l) return;
    snap(0);
    if (pr.fx) {
      window.TFFX.addEffectToLayer(l, pr.fx.id);
      const last = l.effects[l.effects.length - 1];
      if (last) last.p = { ...last.p, ...pr.fx.p };
      finishMut();
      toast(_t(pr.n));
      return;
    }
    const endIdx = cur + pr.dur;
    while (frames <= endIdx) {
      frames++;
      durs.push(1);
      fk.push(0);
      layers.forEach(ly => {
        const last = ly.f[ly.f.length - 1] || D();
        ly.f.push({ ...last, nk: true });
      });
    }
    const base = { ...pose(l, t0()) };
    const mkF = spec => {
      const f = { ...base };
      delete f.nk;
      if (spec.op != null) f.op = spec.op;
      if (spec.sx != null) f.sx = spec.sx;
      if (spec.sy != null) f.sy = spec.sy;
      if (spec.dx != null) f.x = base.x + spec.dx;
      if (spec.dy != null) f.y = base.y + spec.dy;
      return f;
    };
    const f0 = mkF(pr.from);
    f0.tw = pr.tw || 'bez:0.42,0,0.58,1';
    l.f[cur] = f0;
    l.f[endIdx] = mkF(pr.to);
    finishMut();
    toast(_t(pr.n));
  }

  function bindDockEvents(host, tgt) {
    const isL = tgt.kind === 'layer';
    const item = tgt.item;

    host.onclick = e => {
      const kv = e.target.closest('[data-kv]');
      if (kv) { view = kv.dataset.kv; renderDock(); return; }
      const xc = e.target.closest('[data-xc]');
      if (xc) { xChan = xc.dataset.xc; renderDock(); return; }
      const bt = e.target.closest('[data-bt]');
      if (bt) { bTab = bt.dataset.bt; renderDock(); return; }
      const ka = e.target.closest('[data-ka]');
      if (ka) {
        const a = ka.dataset.ka;
        if (a === 'close') close();
        else if (a === 'speed') { view = 'speed'; renderDock(); }
        else if (a === 'vis') { snap(0); item.vis = item.vis === 0 ? 1 : 0; finishMut(); }
        else if (a === 'key') toggleKeyAtCur(tgt);
        else if (a === 'prevk') jumpKey(tgt, -1);
        else if (a === 'nextk') jumpKey(tgt, 1);
        else if (a === 'curve') openCurveForCur(tgt);
        else if (a === 'xreset') {
          commitMut(tgt, f => {
            if (xChan === 'move') { f.x = W / 2; f.y = H / 2; }
            else if (xChan === 'rot') f.r = 0;
            else if (xChan === 'scale') { f.sx = 100; f.sy = 100; }
            else { f.kx = 0; f.ky = 0; }
          }, true);
          finishMut();
        } else if (a === 'xcopy') {
          const p = targetPose(tgt);
          copiedXform = { x: p.x, y: p.y, r: p.r, sx: p.sx, sy: p.sy, kx: p.kx || 0, ky: p.ky || 0 };
          renderDock();
          toast(_t('Copied'));
        } else if (a === 'xpaste' && copiedXform) {
          commitMut(tgt, f => Object.assign(f, copiedXform), true);
          finishMut();
        } else if (a === 'triml' && isL) {
          snap(0);
          item.inF = cur;
          if (item.outF != null && item.outF < cur) item.outF = cur;
          finishMut();
          toast(_t('Start trimmed'));
        } else if (a === 'trimr' && isL) {
          snap(0);
          item.outF = cur;
          if (item.inF != null && item.inF > cur) item.inF = cur;
          finishMut();
          toast(_t('End trimmed'));
        } else if (a === 'split' && isL) {
          if (cur <= 0 || cur >= frames) { toast(_t('Move playhead inside clip to split')); return; }
          snap(0);
          const clone = JSON.parse(JSON.stringify(item));
          clone.id = nextLayerId++;
          clone.n = item.n + ' (2)';
          clone.inF = cur;
          item.outF = Math.max(item.inF || 0, cur - 1);
          layers.splice(sel + 1, 0, clone);
          sel = sel + 1;
          finishMut();
          toast(_t('Layer split'));
        }
        return;
      }
      if (isL && e.target.closest('[data-bcap]')) {
        snap(0);
        item.border = { on: true, color: '#000000', width: 4, cap: 'round', join: 'round', pos: 'out', ...(item.border || {}), cap: e.target.closest('[data-bcap]').dataset.bcap };
        finishMut();
      } else if (isL && e.target.closest('[data-bjoin]')) {
        snap(0);
        item.border = { on: true, color: '#000000', width: 4, cap: 'round', join: 'round', pos: 'out', ...(item.border || {}), join: e.target.closest('[data-bjoin]').dataset.bjoin };
        finishMut();
      } else if (isL && e.target.closest('[data-fm]')) {
        snap(0);
        item.fill = { mode: 'solid', color: cfg.c1 || '#ff4d6d', color2: '#6366f1', angle: 90, alpha: 1, ...(item.fill || {}), mode: e.target.closest('[data-fm]').dataset.fm };
        applyFillToLayer(item);
        finishMut();
      } else if (isL && e.target.closest('[data-mp]')) {
        applyMotionPreset(item, e.target.closest('[data-mp]').dataset.mp);
      } else if (isL && e.target.closest('[data-sp]')) {
        snap(0);
        item.speed = +e.target.closest('[data-sp]').dataset.sp;
        finishMut();
      } else if (isL && item.shape && e.target.closest('[data-pa]')) {
        const pa = e.target.closest('[data-pa]').dataset.pa;
        const pts = item.shape.pts;
        if (pa === 'prev') selPtIdx = (selPtIdx - 1 + pts.length) % pts.length;
        else if (pa === 'next') selPtIdx = (selPtIdx + 1) % pts.length;
        else if (pa === 'add' && pts.length < 64) {
          snap(0);
          const a = pts[selPtIdx], b = pts[(selPtIdx + 1) % pts.length];
          pts.splice(selPtIdx + 1, 0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
          selPtIdx++;
          rebuildShapeCanvas(item);
        } else if (pa === 'del' && pts.length > 3) {
          snap(0);
          pts.splice(selPtIdx, 1);
          selPtIdx = clamp(selPtIdx, 0, pts.length - 1);
          rebuildShapeCanvas(item);
        } else if (pa === 'reset') {
          snap(0);
          item.shape.pts = defaultShapePts(item.shape.kind);
          selPtIdx = 0;
          rebuildShapeCanvas(item);
        }
        finishMut();
      }
    };

    const linkBtn = host.querySelector('#kfx-link');
    if (linkBtn) linkBtn.onclick = e => { e.stopPropagation(); scaleLinked = !scaleLinked; renderDock(); };

    // Touch move pad
    const pad = host.querySelector('#kfx-pad');
    if (pad) {
      let sx = 0, sy = 0, bx = 0, by = 0, on = false;
      pad.onpointerdown = e => {
        e.preventDefault(); on = true; sx = e.clientX; sy = e.clientY;
        const p = targetPose(tgt); bx = p.x; by = p.y;
        snap(0);
        try { pad.setPointerCapture(e.pointerId); } catch (_) {}
      };
      pad.onpointermove = e => {
        if (!on) return;
        const k = typeof ks === 'function' ? ks() : 1;
        const nx = Math.round(bx + (e.clientX - sx) * k);
        const ny = Math.round(by + (e.clientY - sy) * k);
        commitMut(tgt, f => { f.x = nx; f.y = ny; });
        const bs = host.querySelectorAll('.kfx-vals b');
        if (bs[0]) bs[0].textContent = nx;
        if (bs[1]) bs[1].textContent = ny;
      };
      pad.onpointerup = pad.onpointercancel = () => { if (on) { on = false; finishMut(); } };
    }

    // Rotate circular dial
    const dial = host.querySelector('#kfx-dial');
    if (dial) {
      let on = false, baseA = 0, startA = 0;
      const ptrA = e => {
        const r = dial.getBoundingClientRect();
        return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
      };
      dial.onpointerdown = e => {
        e.preventDefault(); on = true; startA = ptrA(e); baseA = targetPose(tgt).r || 0;
        snap(0);
        try { dial.setPointerCapture(e.pointerId); } catch (_) {}
      };
      dial.onpointermove = e => {
        if (!on) return;
        let da = ptrA(e) - startA;
        while (da > 180) da -= 360;
        while (da < -180) da += 360;
        let nr = Math.round((baseA + da) * 100) / 100;
        if (Math.abs(nr % 45) < 1) nr = Math.round(nr / 45) * 45;
        commitMut(tgt, f => { f.r = nr; });
        dial.style.setProperty('--ang', nr + 'deg');
        const dv = dial.querySelector('.kfx-dial-v'); if (dv) dv.textContent = nr + '°';
        const b = host.querySelector('.kfx-vals b'); if (b) b.textContent = nr + '°';
      };
      dial.onpointerup = dial.onpointercancel = () => { if (on) { on = false; finishMut(); } };
    }

    // Tick scrubbers (scale / skew)
    host.querySelectorAll('.kfx-ticks').forEach(tk => {
      let on = false, sx = 0, b1 = 0, b2 = 0;
      const mode = tk.dataset.mode;
      tk.onpointerdown = e => {
        e.preventDefault(); on = true; sx = e.clientX;
        const p = targetPose(tgt);
        b1 = mode === 'scale' ? p.sx : (mode === 'skewx' ? (p.kx || 0) : (p.ky || 0));
        b2 = p.sy;
        snap(0);
        try { tk.setPointerCapture(e.pointerId); } catch (_) {}
      };
      tk.onpointermove = e => {
        if (!on) return;
        const dx = e.clientX - sx;
        tk.style.backgroundPositionX = dx + 'px';
        const bs = host.querySelectorAll('.kfx-vals b');
        if (mode === 'scale') {
          const nsx = Math.round(clamp(b1 + dx * 0.8, -500, 500));
          const nsy = scaleLinked ? Math.round(clamp(b2 * (nsx / (b1 || 1)), -500, 500)) : b2;
          commitMut(tgt, f => { f.sx = nsx; if (scaleLinked) f.sy = nsy; });
          if (bs[0]) bs[0].textContent = nsx + '%';
          if (bs[1]) bs[1].textContent = nsy + '%';
        } else if (mode === 'skewx') {
          const nv = Math.round(clamp(b1 + dx * 0.35, -60, 60));
          commitMut(tgt, f => { f.kx = nv; });
          if (bs[0]) bs[0].textContent = nv + '°';
        } else {
          const nv = Math.round(clamp(b1 + dx * 0.35, -60, 60));
          commitMut(tgt, f => { f.ky = nv; });
          if (bs[1]) bs[1].textContent = nv + '°';
        }
      };
      tk.onpointerup = tk.onpointercancel = () => { if (on) { on = false; finishMut(); } };
    });

    // Point nudge pad
    const ppad = host.querySelector('#kfp-pad');
    if (ppad && isL && item.shape) {
      let on = false, sx = 0, sy = 0, bx = 0, by = 0;
      ppad.onpointerdown = e => {
        e.preventDefault(); on = true; sx = e.clientX; sy = e.clientY;
        const pt = item.shape.pts[selPtIdx]; bx = pt[0]; by = pt[1];
        snap(0);
        try { ppad.setPointerCapture(e.pointerId); } catch (_) {}
      };
      ppad.onpointermove = e => {
        if (!on) return;
        item.shape.pts[selPtIdx] = [
          clamp(bx + (e.clientX - sx) / Math.max(80, item.shape.w), -1.2, 1.2),
          clamp(by + (e.clientY - sy) / Math.max(80, item.shape.h), -1.2, 1.2),
        ];
        rebuildShapeCanvas(item);
        draw();
      };
      ppad.onpointerup = ppad.onpointercancel = () => { if (on) { on = false; finishMut(); } };
    }

    // Border & Shadow inputs
    const bindRng = (id, fn) => { const el = host.querySelector(id); if (el) { el.oninput = fn; el.onchange = () => finishMut(); } };
    if (isL && view === 'border') {
      const bon = host.querySelector('#kfb-on');
      if (bon) bon.onchange = () => { snap(0); item.border = { on: bon.checked, color: '#000000', width: 4, cap: 'round', join: 'round', pos: 'out', ...(item.border || {}), on: bon.checked }; finishMut(); };
      bindRng('#kfb-col', e => { item.border = { on: true, width: 4, cap: 'round', join: 'round', pos: 'out', ...(item.border || {}), color: e.target.value }; draw(); });
      bindRng('#kfb-w', e => {
        item.border = { on: true, color: '#000000', cap: 'round', join: 'round', pos: 'out', ...(item.border || {}), width: +e.target.value, on: true };
        const v = host.querySelector('#kfb-wv'); if (v) v.textContent = e.target.value + 'px';
        draw();
      });
      const son = host.querySelector('#kfs-on');
      if (son) son.onchange = () => { snap(0); item.shadow = { on: son.checked, color: '#000000', blur: 12, x: 4, y: 6, alpha: 0.55, ...(item.shadow || {}), on: son.checked }; finishMut(); };
      bindRng('#kfs-col', e => { item.shadow = { on: true, blur: 12, x: 4, y: 6, alpha: 0.55, ...(item.shadow || {}), color: e.target.value }; draw(); });
      bindRng('#kfs-b', e => { item.shadow = { on: true, color: '#000000', x: 4, y: 6, alpha: 0.55, ...(item.shadow || {}), blur: +e.target.value }; const v = host.querySelector('#kfs-bv'); if (v) v.textContent = e.target.value + 'px'; draw(); });
      bindRng('#kfs-x', e => { item.shadow = { on: true, color: '#000000', blur: 12, y: 6, alpha: 0.55, ...(item.shadow || {}), x: +e.target.value }; const v = host.querySelector('#kfs-xv'); if (v) v.textContent = e.target.value; draw(); });
      bindRng('#kfs-y', e => { item.shadow = { on: true, color: '#000000', blur: 12, x: 4, alpha: 0.55, ...(item.shadow || {}), y: +e.target.value }; const v = host.querySelector('#kfs-yv'); if (v) v.textContent = e.target.value; draw(); });
      bindRng('#kfs-a', e => { item.shadow = { on: true, color: '#000000', blur: 12, x: 4, y: 6, ...(item.shadow || {}), alpha: +e.target.value / 100 }; const v = host.querySelector('#kfs-av'); if (v) v.textContent = e.target.value + '%'; draw(); });
    }

    // Color & Fill inputs
    if (isL && view === 'color') {
      const upd = () => { applyFillToLayer(item); draw(); };
      bindRng('#kfc-c1', e => { item.fill = { mode: 'solid', color2: '#6366f1', angle: 90, alpha: 1, ...(item.fill || {}), color: e.target.value }; upd(); });
      bindRng('#kfc-c2', e => { item.fill = { mode: 'grad', color: '#ff4d6d', angle: 90, alpha: 1, ...(item.fill || {}), color2: e.target.value }; upd(); });
      bindRng('#kfc-ang', e => { item.fill = { mode: 'grad', color: '#ff4d6d', color2: '#6366f1', alpha: 1, ...(item.fill || {}), angle: +e.target.value }; const v = host.querySelector('#kfc-av'); if (v) v.textContent = e.target.value + '°'; upd(); });
      bindRng('#kfc-op', e => { item.fill = { mode: 'solid', color: '#ff4d6d', color2: '#6366f1', angle: 90, ...(item.fill || {}), alpha: +e.target.value / 100 }; const v = host.querySelector('#kfc-opv'); if (v) v.textContent = e.target.value + '%'; upd(); });
    }

    // Blend & Opacity
    if (view === 'blend') {
      bindRng('#kfbl-op', e => {
        const val = +e.target.value;
        const v = host.querySelector('#kfbl-ov'); if (v) v.textContent = val + '%';
        if (isL) commitMut(tgt, f => { f.op = val; });
        else { item.op = val; draw(); }
      });
      const selEl = host.querySelector('#kfbl-sel');
      if (selEl) selEl.onchange = () => { snap(0); item.blend = selEl.value; finishMut(); };
    }

    // Effects stack
    if (isL && view === 'effects' && window.TFFX) {
      const addB = host.querySelector('#kfe-add');
      if (addB) addB.onclick = () => window.TFFX.openBrowser(id => { snap(0); window.TFFX.addEffectToLayer(item, id); finishMut(); renderDock(); });
      window.TFFX.bindStack(host.querySelector('#kfe-stack'), item, rerender => {
        draw();
        if (rerender) { finishMut(); renderDock(); }
      });
    }

    // Speed
    if (isL && view === 'speed') {
      bindRng('#kfsp-r', e => {
        item.speed = +e.target.value;
        const v = host.querySelector('#kfsp-v'); if (v) v.textContent = item.speed.toFixed(2) + 'x';
        draw();
      });
    }
  }

  function applyFillToLayer(l) {
    if (!l || !l.fill) return;
    if (l.shape) { rebuildShapeCanvas(l); return; }
    // For non-shape layers, map solid color fill to colorize effect cleanly
    if (!Array.isArray(l.effects)) l.effects = [];
    const idx = l.effects.findIndex(e => e.id === 'colorize');
    if (l.fill.mode === 'none' || l.fill.alpha <= 0) {
      if (idx >= 0) l.effects.splice(idx, 1);
    } else if (idx >= 0) {
      l.effects[idx].on = true;
      l.effects[idx].p = { col: l.fill.color, amt: Math.round(l.fill.alpha * 100) };
    } else {
      l.effects.push({ id: 'colorize', on: true, p: { col: l.fill.color, amt: Math.round(l.fill.alpha * 100) } });
    }
  }

  // ---- Stage overlay & dragging for Edit Points ----
  function drawOv(uix, c2s) {
    if (!isOpen || view !== 'points') return;
    const l = typeof layers !== 'undefined' ? layers[sel] : null;
    if (!l || !l.shape || !Array.isArray(l.shape.pts)) return;
    const m = layerMat(l, t0());
    const w = l.shape.w || 240, h = l.shape.h || 240;
    const screenPts = l.shape.pts.map(([px, py]) => {
      const q = m.transformPoint(new DOMPoint(w / 2 + px * w, h / 2 + py * h));
      return c2s(q.x, q.y);
    });
    uix.save();
    uix.strokeStyle = cfg.c1 || '#ff4d6d';
    uix.lineWidth = 1.6;
    uix.beginPath();
    screenPts.forEach(([x, y], i) => { if (i === 0) uix.moveTo(x, y); else uix.lineTo(x, y); });
    uix.closePath();
    uix.stroke();
    screenPts.forEach(([x, y], i) => {
      uix.fillStyle = i === selPtIdx ? (cfg.c1 || '#ff4d6d') : '#ffffff';
      uix.strokeStyle = '#111114';
      uix.lineWidth = 2;
      uix.beginPath(); uix.arc(x, y, i === selPtIdx ? 7 : 5.5, 0, Math.PI * 2); uix.fill(); uix.stroke();
    });
    uix.restore();
  }

  function onStageDown(cx, cy) {
    if (!isOpen || view !== 'points') return false;
    const l = typeof layers !== 'undefined' ? layers[sel] : null;
    if (!l || !l.shape || !Array.isArray(l.shape.pts)) return false;
    const m = layerMat(l, t0());
    const w = l.shape.w || 240, h = l.shape.h || 240;
    const tol = (typeof ks === 'function' ? ks() : 1) * 20;
    let best = -1, bd = tol;
    l.shape.pts.forEach(([px, py], i) => {
      const q = m.transformPoint(new DOMPoint(w / 2 + px * w, h / 2 + py * h));
      const d = Math.hypot(q.x - cx, q.y - cy);
      if (d < bd) { bd = d; best = i; }
    });
    if (best < 0) return false;
    selPtIdx = best;
    dragPtIdx = best;
    snap(0);
    renderDock();
    return true;
  }

  function onStageMove(cx, cy) {
    if (dragPtIdx < 0) return false;
    const l = typeof layers !== 'undefined' ? layers[sel] : null;
    if (!l || !l.shape || !l.shape.pts[dragPtIdx]) { dragPtIdx = -1; return false; }
    try {
      const inv = layerMat(l, t0()).inverse();
      const q = inv.transformPoint(new DOMPoint(cx, cy));
      const w = l.shape.w || 240, h = l.shape.h || 240;
      l.shape.pts[dragPtIdx] = [clamp((q.x - w / 2) / w, -1.5, 1.5), clamp((q.y - h / 2) / h, -1.5, 1.5)];
      rebuildShapeCanvas(l);
      draw();
    } catch (_) {}
    return true;
  }

  function onStageUp() {
    if (dragPtIdx < 0) return false;
    dragPtIdx = -1;
    finishMut();
    return true;
  }

  // ---- Add Sheet (#kf-addsheet) ----
  let addMounted = false;
  let addTab = 'shape';

  function ensureAddSheet() {
    const host = document.getElementById('kf-addsheet');
    if (!host || addMounted) return host;
    addMounted = true;
    host.innerHTML =
      `<div class="bsheet kfa-sheet">` +
        `<div class="bs-grip" aria-hidden="true"></div>` +
        `<div class="bs-head">` +
          `<h3>${_esc(_t('Add to stage'))}</h3>` +
          `<button type="button" class="ibtn sm" id="kfa-x" aria-label="${_esc(_t('Close'))}" data-ic="x"></button>` +
        `</div>` +
        `<div class="kfa-body" id="kfa-body"></div>` +
        `<div class="kfa-tabs" id="kfa-tabs">` +
          `<button type="button" data-at="shape" class="on">${_ic('shape')}<span>${_esc(_t('Shape'))}</span></button>` +
          `<button type="button" data-at="media">${_ic('image')}<span>${_esc(_t('Media'))}</span></button>` +
          `<button type="button" data-at="audio">${_ic('music')}<span>${_esc(_t('Audio'))}</span></button>` +
          `<button type="button" data-at="obj">${_ic('group')}<span>${_esc(_t('Object'))}</span></button>` +
          `<button type="button" data-at="draw">${_ic('brush')}<span>${_esc(_t('Draw'))}</span></button>` +
        `</div>` +
      `</div>`;
    if (typeof renderIcons === 'function') renderIcons(host);
    document.getElementById('kfa-x').onclick = closeAddSheet;
    host.addEventListener('click', e => { if (e.target === host) closeAddSheet(); });
    document.getElementById('kfa-tabs').onclick = e => {
      const b = e.target.closest('[data-at]');
      if (!b) return;
      addTab = b.dataset.at;
      renderAddSheet();
    };
    document.getElementById('kfa-body').onclick = e => {
      const sh = e.target.closest('[data-sh]');
      if (sh) { closeAddSheet(); createShapeLayer(sh.dataset.sh); return; }
      const ac = e.target.closest('[data-ac]');
      if (!ac) return;
      const k = ac.dataset.ac;
      closeAddSheet();
      if (k === 'png') {
        if (typeof window.__TF_IMPORT_PNG === 'function') window.__TF_IMPORT_PNG('sym', true);
        else document.getElementById('h-imp')?.click();
      } else if (k === 'seq') {
        if (typeof window.__TF_IMPORT_PNG === 'function') window.__TF_IMPORT_PNG('anim', true);
        else document.getElementById('na')?.click();
      }
      else if (k === 'audio') window.__TF_AUDIO?.open?.();
      else if (k === 'cam') document.getElementById('rt-cam')?.click();
      else if (k === 'null') window.__TF_ADD_NULL?.();
      else if (k === 'group') window.__TF_ADD_GROUP?.();
      else if (k === 'draw') {
        if (cfg.drawMode === 0) { cfg.drawMode = 1; applyCfg(); syncCfg(); }
        window.__TF_DRAW?.createDrawLayer?.();
        window.__TF_DRAW?.setTool?.('brush');
      } else if (k === 'text') {
        if (cfg.drawMode === 0) { cfg.drawMode = 1; applyCfg(); syncCfg(); }
        window.__TF_DRAW?.createDrawLayer?.();
        window.__TF_DRAW?.setTool?.('text');
      }
    };
    return host;
  }

  function renderAddSheet() {
    document.querySelectorAll('#kfa-tabs button').forEach(b => b.classList.toggle('on', b.dataset.at === addTab));
    const body = document.getElementById('kfa-body');
    if (!body) return;
    if (addTab === 'shape') {
      body.innerHTML = `<div class="kfa-shapes">${SHAPES.map(s =>
        `<button type="button" class="kfa-sh" data-sh="${_esc(s.id)}" title="${_esc(_t(s.n))}">${shapeIconSvg(s.id)}</button>`
      ).join('')}</div>`;
    } else if (addTab === 'media') {
      body.innerHTML = `<div class="kfa-list">` +
        `<button type="button" class="kfa-row" data-ac="png">${_ic('image')}<span>${_esc(_t('Import PNG'))}</span></button>` +
        `<button type="button" class="kfa-row" data-ac="seq">${_ic('film')}<span>${_esc(_t('Import PNG sequence'))}</span></button>` +
      `</div>`;
    } else if (addTab === 'audio') {
      body.innerHTML = `<div class="kfa-list">` +
        `<button type="button" class="kfa-row" data-ac="audio">${_ic('music')}<span>${_esc(_t('Open audio editor'))}</span></button>` +
      `</div>`;
    } else if (addTab === 'obj') {
      body.innerHTML = `<div class="kfa-list">` +
        `<button type="button" class="kfa-row" data-ac="null">${_ic('nullobj')}<span>${_esc(_t('Null object'))}</span></button>` +
        `<button type="button" class="kfa-row" data-ac="group">${_ic('group')}<span>${_esc(_t('Empty animation group'))}</span></button>` +
        `<button type="button" class="kfa-row" data-ac="cam">${_ic('cam')}<span>${_esc(_t('Camera'))}</span></button>` +
      `</div>`;
    } else {
      body.innerHTML = `<div class="kfa-list">` +
        `<button type="button" class="kfa-row" data-ac="draw">${_ic('brush')}<span>${_esc(_t('Freehand drawing'))}</span></button>` +
        `<button type="button" class="kfa-row" data-ac="text">${_ic('text')}<span>${_esc(_t('Text'))}</span></button>` +
      `</div>`;
    }
  }

  function openAddSheet(tab) {
    if (tab) addTab = tab;
    const host = ensureAddSheet();
    if (!host) return;
    renderAddSheet();
    host.classList.remove('off');
  }

  function closeAddSheet() {
    const host = document.getElementById('kf-addsheet');
    if (host) host.classList.add('off');
  }

  window.TFKF = {
    get open() { return isOpen; },
    get editingPoints() { return isOpen && view === 'points'; },
    show: open,
    close,
    toggle,
    toggleDock: toggle,
    sync,
    openAddSheet,
    closeAddSheet,
    createShapeLayer,
    rebuildShapeCanvas,
    rebuildAllShapes,
    drawOv,
    onStageDown,
    onStageMove,
    onStageUp,
    refreshLang: () => { if (isOpen) renderDock(); if (addMounted) renderAddSheet(); },
  };
})();
