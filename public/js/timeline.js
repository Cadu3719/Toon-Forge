(() => {
  const NW = 116, RH = 24, LH = 28;
  window.TL_CONST = { NW, RH, LH };
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);

  let tlU = 28;
  let frameClip = null;
  let thumbGen = 0;
  let thumbRaf = 0;
  let lastCardsKey = '';
  let lastTap = null;
  let lastLy = null;
  let scrubOn = false;
  let dg = null;
  let exRe = 0;
  let vm = 0, vmS = -1, vmP = 0, vmT = 0;
  const vmPtr = new Map();

  // ---- Per-layer tween select inside #ezlwrap ----
  function renderEzl() {
    const ezlWrap = $('#ezlwrap');
    if (!ezlWrap) return;
    const prevVal = $('#ezl') ? $('#ezl').value : '__g';
    ezlWrap.innerHTML = `<label class="row"><span>${esc(_t('This layer only'))}</span><select id="ezl" title="${esc(_t('Tween for selected layer only'))}"></select></label>`;
    const ezl = $('#ezl');
    const src = $('#ez');
    if (src) ezl.innerHTML = `<option value="__g">${esc(_t('Use frame curve'))}</option>` + src.innerHTML;
    ezl.value = prevVal;
    ezl.onchange = e => {
      const l = layers[sel];
      if (!l) return;
      snap(0);
      const f = fp(l, cur);
      if (e.target.value === '__g') delete f.tw;
      else f.tw = e.target.value;
      ui();
    };
  }
  renderEzl();

  // ---- Timeline mode (cards vs sheet) ----
  function getMode() {
    if (E) return 'cards';
    return cfg.tlMode === 'sheet' ? 'sheet' : 'cards';
  }
  function syncModeUI() {
    const m = getMode();
    const bar = $('#tlbar');
    if (bar) {
      bar.classList.toggle('cards-mode', m === 'cards');
      bar.classList.toggle('sheet-mode', m === 'sheet');
    }
    const tlm = $('#tlmode');
    if (tlm) {
      const nextIsSheet = m === 'cards';
      tlm.classList.toggle('on', m === 'sheet');
      tlm.title = _t(nextIsSheet ? 'Switch to layer timeline' : 'Switch to frame thumbnails');
      tlm.innerHTML = `<span data-ic="${nextIsSheet ? 'layers' : 'cards'}">${icHTML(nextIsSheet ? 'layers' : 'cards')}</span><span class="tlm-lbl">${esc(_t(nextIsSheet ? 'Layers' : 'Frames'))}</span>`;
    }
    const dv = $('#dv');
    if (dv) dv.textContent = m === 'cards' ? `×${durs[cur] || 1}` : _t('time');
  }
  function setTlMode(m) {
    cfg.tlMode = m === 'sheet' ? 'sheet' : 'cards';
    lastCardsKey = '';
    saveCfg();
    syncModeUI();
    thumbs();
    setTimeout(() => { fit(); draw(); }, 15);
  }
  window.setTlMode = setTlMode;
  const tlmBtn = $('#tlmode');
  if (tlmBtn) {
    tlmBtn.onclick = () => setTlMode(getMode() === 'cards' ? 'sheet' : 'cards');
  }

  // ---- Tickify & independent layer lengths (preserves legacy dopesheet compatibility) ----
  LEN = l => (l && l.len != null ? Math.min(l.len, frames) : frames);
  window.LEN = LEN;

  function growFrames(k) {
    const fbf = typeof isFbfMode === 'function' && isFbfMode();
    layers.forEach(m => {
      while (m.f.length < frames + k) {
        const last = m.f[m.f.length - 1] || D();
        const nf = { ...last };
        if (!fbf) nf.nk = true;
        else delete nf.nk;
        m.f.push(nf);
      }
    });
    if (typeof lfolders !== 'undefined') {
      lfolders.forEach(fld => {
        if (typeof folderHasXform === 'function' && folderHasXform(fld) && Array.isArray(fld.f)) {
          while (fld.f.length < frames + k) {
            const last = fld.f[fld.f.length - 1] || { x: 0, y: 0, r: 0, sx: 100, sy: 100 };
            const nf = { ...last };
            if (!fbf) nf.nk = true;
            else delete nf.nk;
            fld.f.push(nf);
          }
        }
      });
    }
    for (let i = 0; i < k; i++) { durs.push(1); fk.push(0); }
    frames += k;
  }

  function insTick(l, at, obj) {
    const n = LEN(l);
    layers.forEach(m => { if (m.len == null) m.len = frames; });
    l.f.splice(at, 0, obj);
    l.len = n + 1;
    if (n < frames) l.f.pop();
    else growFrames(1);
  }

  function fitFrames() {
    if (!layers.length) return;
    const m = Math.max(1, ...layers.map(LEN));
    if (m < frames) {
      layers.forEach(x => { x.f.length = m; });
      durs = durs.slice(0, m);
      fk = fk.slice(0, m);
      frames = m;
      an = an.map(a => ({ ...a, e: Math.min(a.e, m - 1) })).filter(a => a.s <= a.e);
      cur = Math.min(cur, m - 1);
    }
  }

  function tickify() {
    if (E || !layers.length || !durs.some(d => d > 1)) return;
    const T = ts(frames);
    const st = [...Array(frames)].map((_, i) => ts(i));
    layers.forEach(l => {
      const nf = [];
      for (let i = 0; i < frames; i++) {
        const base = l.f[Math.min(i, l.f.length - 1)] || D();
        for (let k = 0; k < durs[i]; k++) {
          nf.push(k === 0
            ? (base.nk ? { ...base } : { ...base, tw: base.tw != null ? base.tw : (fk[i] || '') })
            : { ...base, nk: true });
        }
      }
      if (l.len != null) {
        if (l.len < frames && l.f.slice(l.len).some(x => x && x.v)) delete l.len;
        else l.len = l.len < frames ? st[l.len] : T;
      }
      l.f = nf;
    });
    an = an.map(a => ({ ...a, s: st[a.s], e: (a.e + 1 < frames ? st[a.e + 1] : T) - 1 }));
    cur = st[Math.min(cur, frames - 1)];
    durs = Array(T).fill(1);
    fk = Array(T).fill(0);
    frames = T;
    ui();
  }
  window.tickify = tickify;

  const setProj0 = setProj;
  setProj = function () {
    const r = setProj0.apply(this, arguments);
    try { tickify(); } catch (e) { console.error(e); }
    return r;
  };

  function sfSet(l, i) {
    const f = l && l.f[cur];
    if (!f) return;
    if (f.nk) f.sfo = i;
    else { f.sf = i; delete f.sfo; }
  }
  window.sfSet = sfSet;

  // ---- Frame & keyframe actions ----
  function addFL(kind) {
    if (E || getMode() === 'cards') {
      if (!layers.length) return toast('Import and place a part first');
      addF(kind);
      return;
    }
    const l = layers[sel];
    if (!l) return toast('Select a layer first');
    snap(0);
    const k = { ...fp(l, cur), ...(kind === 2 ? { v: 0 } : {}) };
    delete k.nk;
    delete k.sfo;
    if (l.draw && cfg.animMethod !== 'kf' && window.__TF_DRAW && typeof window.__TF_DRAW.duplicateDrawCel === 'function') {
      k.sf = window.__TF_DRAW.duplicateDrawCel(l, cur, kind === 1 ? 1 : 0);
      k.v = kind === 2 ? 0 : 1;
    }
    insTick(l, cur + 1, k);
    cur++;
    ui();
  }
  window.addFL = addFL;

  if ($('#akf')) {
    $('#akf').onclick = () => {
      if (typeof window.toggleKeyframeNow === 'function') {
        window.toggleKeyframeNow();
        return;
      }
      if (!layers.length) return toast('Add a part first');
      const l = layers[sel];
      if (!l) return toast('Select a layer first');
      if (l.f[cur] && l.f[cur].nk) {
        snap();
        ui();
        toast('Keyframe created');
      } else if (cur > 0) {
        clearKey(sel, cur);
      } else {
        addFL(0);
      }
    };
  }
  if ($('#acurve')) {
    $('#acurve').onclick = () => {
      if (!layers.length && !selFolderId) return toast('Add a part first');
      if (window.TFBezier && typeof window.TFBezier.open === 'function') {
        window.TFBezier.open(ezk(fk[cur]), val => { snap(0); fk[cur] = val; ui(); });
      }
    };
  }
  if ($('#tl-min')) {
    const syncTlMin = () => {
      const col = document.body.classList.contains('tl-collapsed');
      const b = $('#tl-min');
      if (!b) return;
      b.textContent = col ? '▴' : '▾';
      b.setAttribute('aria-pressed', col ? 'true' : 'false');
      b.setAttribute('aria-label', _t(col ? 'Expand timeline' : 'Collapse timeline'));
      b.classList.toggle('on', col);
    };
    $('#tl-min').onclick = () => {
      document.body.classList.toggle('tl-collapsed');
      syncTlMin();
      setTimeout(() => {
        if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
        fit(); applyZ(); draw(true);
      }, 30);
    };
    syncTlMin();
  }

  function addTick() {
    if (!layers.length) return;
    if (getMode() === 'cards') {
      // Insert a hold tick across all layers (keeps pose 1 frame longer)
      snap(0);
      layers.forEach(l => {
        const base = fp(l, cur);
        l.f.splice(cur + 1, 0, { ...base, nk: true });
        if (l.len != null) l.len++;
      });
      durs.splice(cur + 1, 0, 1);
      fk.splice(cur + 1, 0, 0);
      an = an.map(a => ({ ...a, s: a.s > cur ? a.s + 1 : a.s, e: a.e >= cur ? a.e + 1 : a.e }));
      frames++;
      cur++;
      ui();
      return;
    }
    const l = layers[sel];
    if (!l) return;
    snap(0);
    insTick(l, cur + 1, { ...fp(l, cur), nk: true });
    cur++;
    ui();
  }
  window.addTick = addTick;

  function subTick() {
    if (!layers.length) return;
    if (getMode() === 'cards') {
      if (frames < 2) return toast('At least 1 frame is required');
      delFrame(cur);
      return;
    }
    const l = layers[sel];
    if (!l || cur >= LEN(l) || LEN(l) < 2) return toast('Nothing to remove here');
    const f = l.f[cur];
    if (!f || !f.nk) return toast('This frame has a keyframe. Double-tap it to remove the keyframe first.');
    snap(0);
    const n = LEN(l);
    layers.forEach(m => { if (m.len == null) m.len = frames; });
    l.f.splice(cur, 1);
    l.f.push({ ...(l.f[l.f.length - 1] || D()), nk: true });
    l.len = n - 1;
    fitFrames();
    ui();
  }
  window.subTick = subTick;

  function duplicateFrame(at = cur) {
    if (!layers.length) return toast('Import and place a part first');
    snap(0);
    layers.forEach(l => {
      const f = { ...pose(l, ts(at)) };
      delete f.nk;
      if (l.draw && window.__TF_DRAW && typeof window.__TF_DRAW.duplicateDrawCel === 'function') {
        f.sf = window.__TF_DRAW.duplicateDrawCel(l, at, 1);
      }
      l.f.splice(at + 1, 0, f);
      if (l.len != null) l.len++;
    });
    if (typeof lfolders !== 'undefined') {
      lfolders.forEach(fld => {
        if (typeof folderHasXform === 'function' && folderHasXform(fld) && Array.isArray(fld.f)) {
          const fp0 = { ...(fld.f[Math.min(at, fld.f.length - 1)] || { x: 0, y: 0, r: 0, sx: 100, sy: 100 }) };
          delete fp0.nk;
          fld.f.splice(at + 1, 0, fp0);
        }
      });
    }
    durs.splice(at + 1, 0, 1);
    fk.splice(at + 1, 0, 0);
    an = an.map(a => ({ ...a, s: a.s > at ? a.s + 1 : a.s, e: a.e >= at ? a.e + 1 : a.e }));
    const L0 = edL();
    if (L0 && syms[L0.s]) {
      const src = syms[L0.s].fr[at];
      const o = mkc(syms[L0.s].w, syms[L0.s].h);
      if (src) o.getContext('2d').drawImage(src, 0, 0);
      syms[L0.s].fr.splice(at + 1, 0, o);
    }
    frames++;
    cur = at + 1;
    ui();
    toast('Frame duplicated');
  }
  window.duplicateFrame = duplicateFrame;

  function insertFrameBefore(at = cur) {
    if (!layers.length) return;
    snap(0);
    layers.forEach(l => {
      const f = { ...pose(l, ts(at)) };
      delete f.nk;
      if (l.draw && window.__TF_DRAW && typeof window.__TF_DRAW.duplicateDrawCel === 'function') {
        f.sf = window.__TF_DRAW.duplicateDrawCel(l, at, 0);
      }
      l.f.splice(at, 0, f);
      if (l.len != null) l.len++;
    });
    if (typeof lfolders !== 'undefined') {
      lfolders.forEach(fld => {
        if (typeof folderHasXform === 'function' && folderHasXform(fld) && Array.isArray(fld.f)) {
          const fp0 = { ...(fld.f[Math.min(at, fld.f.length - 1)] || { x: 0, y: 0, r: 0, sx: 100, sy: 100 }) };
          delete fp0.nk;
          fld.f.splice(at, 0, fp0);
        }
      });
    }
    durs.splice(at, 0, 1);
    fk.splice(at, 0, 0);
    an = an.map(a => ({ ...a, s: a.s >= at ? a.s + 1 : a.s, e: a.e >= at ? a.e + 1 : a.e }));
    const L0 = edL();
    if (L0 && syms[L0.s]) {
      const src = syms[L0.s].fr[at];
      const o = mkc(syms[L0.s].w, syms[L0.s].h);
      if (src) o.getContext('2d').drawImage(src, 0, 0);
      syms[L0.s].fr.splice(at, 0, o);
    }
    frames++;
    cur = at;
    ui();
  }
  window.insertFrameBefore = insertFrameBefore;

  function copyFrame(at = cur) {
    if (!layers.length) return;
    frameClip = layers.map(l => ({ id: l.id, f: { ...pose(l, ts(at)) } }));
    frameClip.forEach(x => { delete x.f.nk; });
    toast('Frame copied');
  }
  window.copyFrame = copyFrame;

  function pasteFrame(at = cur) {
    if (!frameClip || !layers.length) return toast('No frame copied');
    snap(0);
    frameClip.forEach(({ id, f }) => {
      const l = layers.find(q => q.id === id);
      if (l && at < l.f.length) l.f[at] = { ...f };
    });
    ui();
    toast('Frame pasted');
  }
  window.pasteFrame = pasteFrame;

  function clearKey(li, i) {
    const l = layers[li];
    if (!l || !l.f[i]) return;
    if (i === 0) return toast('The first frame must remain a keyframe');
    if (l.f[i].nk) return toast('This frame is already a hold');
    snap(0);
    l.f[i] = { ...l.f[i], nk: true };
    ui();
    toast('Keyframe removed from this layer');
  }

  function moveKey(li, from, to) {
    moveKey.at = from;
    const l = layers[li];
    if (!l || from === to || to < 0 || from < 0) return false;
    let n = LEN(l);
    if (from >= n || !l.f[from] || l.f[from].nk) return false;
    NB = 1; snap(0); NB = 0;
    while (LEN(l) <= to) {
      const m = LEN(l);
      insTick(l, m, { ...fp(l, m - 1), nk: true });
    }
    n = LEN(l);
    const segs = [];
    for (let t = 0; t < n; t++) {
      const o = l.f[t];
      if (!o.nk) segs.push({ s: t, a: [o] });
      else if (segs.length) segs[segs.length - 1].a.push(o);
    }
    const A = segs.find(x => x.s === from);
    if (!A) return false;
    const B = segs.find(x => x.s === to);
    if (B) { B.s = from; toast('Keyframes swapped'); }
    else if (from === 0) segs.push({ s: 0, a: [{ ...A.a[0] }] });
    A.s = to;
    segs.sort((x, y) => x.s - y.s);
    const out = [];
    segs.forEach((x, i) => {
      const e = i < segs.length - 1 ? segs[i + 1].s : n;
      const len = e - x.s;
      const a = x.a.slice(0, len);
      while (a.length < len) a.push({ ...a[a.length - 1], nk: true });
      a[0] = { ...a[0] };
      delete a[0].nk;
      for (let j = 1; j < a.length; j++) if (!a[j].nk) a[j] = { ...a[j], nk: true };
      out.push(...a);
    });
    l.f.splice(0, n, ...out);
    moveKey.at = to;
    return true;
  }

  function delKeyL(li, i) {
    const l = layers[li];
    if (!l) return;
    const n = LEN(l), f = l.f[i];
    if (i >= n || !f || f.nk) return;
    let e = i + 1;
    while (e < n && l.f[e] && l.f[e].nk) e++;
    let nkCount = 0;
    for (let t = 0; t < n; t++) if (!l.f[t].nk) nkCount++;
    if (nkCount < 2) return toast('Layer needs at least one keyframe');
    snap(0);
    if (i > 0) {
      const h = { ...fp(l, i - 1), nk: true };
      for (let t = i; t < e; t++) l.f[t] = { ...h };
    } else {
      const g = l.f[e];
      for (let t = 0; t < e; t++) {
        const o = { ...g };
        if (t) o.nk = true; else delete o.nk;
        delete o.sfo;
        l.f[t] = o;
      }
      l.f[e] = { ...g, nk: true };
    }
    sel = li;
    cur = Math.min(i, LEN(l) - 1);
    ui();
    toast('Keyframe deleted');
  }

  const delFrameOrig = delFrame;
  delFrame = function (i) {
    if (dgBlock) return;
    if (getMode() === 'sheet' && lastLy != null && layers[lastLy]) {
      const l = layers[lastLy];
      if (i < LEN(l) && l.f[i]) {
        if (l.f[i].nk) { sel = lastLy; cur = i; return subTick(); }
        return delKeyL(lastLy, i);
      }
    }
    return delFrameOrig(i);
  };
  document.addEventListener('pointerdown', e => {
    const t = e.target.closest && e.target.closest('#fs.fl [data-ly]');
    lastLy = t ? +t.dataset.ly : null;
  }, true);
  document.addEventListener('keydown', () => { lastLy = null; }, true);

  // Move key buttons in sheet mode
  for (const [id, d] of [['#ml', -1], ['#mr', 1]]) {
    const el = $(id);
    if (!el) continue;
    el.addEventListener('click', e => {
      if (getMode() !== 'sheet') return;
      e.stopImmediatePropagation();
      e.preventDefault();
      const l = layers[sel];
      if (!l || !l.f[cur] || l.f[cur].nk) return toast('Select a keyframe to move');
      if (moveKey(sel, cur, cur + d)) { cur = moveKey.at; ui(); }
    }, true);
  }

  // ---- Active frame popover (cards mode) ----
  let fpopIdx = -1;
  function openFramePop(i, anchor) {
    closePopovers();
    fpopIdx = i;
    const pop = $('#fpop');
    const lr = typeof window.getLoopRange === 'function' ? window.getLoopRange() : null;
    const er = typeof window.getEmfRange === 'function' ? window.getEmfRange() : null;
    const hasL = !!layers[sel];
    pop.innerHTML = [
      ['dup', 'Duplicate frame'],
      ['insb', 'Insert before'],
      ['insa', 'Insert after'],
      ['emp', 'Empty frame'],
      ['sep'],
      ['inskf', 'Insert keyframe (F6)', false, !hasL],
      ['clrkf', 'Clear keyframe (Shift+F6)', false, !hasL || i === 0],
      ['blkkf', 'Blank keyframe (F7)', false, !hasL],
      ['sep'],
      ['cp', 'Copy frame'],
      ['ps', 'Paste frame', false, !frameClip],
      ['sep'],
      ['hold', 'Add hold (+1)'],
      ...((durs[i] || 1) > 1 ? [['shold', 'Remove hold (−1)']] : []),
      ['ml', 'Move backward', false, i <= 0],
      ['mr', 'Move forward', false, i >= frames - 1],
      ['sep'],
      ['bake1', 'Bake keyframes (1s)', false, frames < 2],
      ['bake2', 'Bake keyframes (2s)', false, frames < 2],
      ['bake3', 'Bake keyframes (3s)', false, frames < 3],
      ['revf', 'Reverse frames', false, frames < 2],
      ['sep'],
      ['lps', 'Set loop start'],
      ['lpe', 'Set loop end'],
      ...(lr ? [['lpc', 'Clear loop range']] : []),
      ['emf', er ? 'Stop editing multiple frames' : 'Edit multiple frames'],
      ['sep'],
      ['del', 'Delete frame', true, frames < 2],
    ].map(it => it[0] === 'sep'
      ? '<div class="pop-sep"></div>'
      : `<button class="pmi${it[2] ? ' danger' : ''}" data-fa="${it[0]}"${it[3] ? ' disabled style="opacity:.4;pointer-events:none"' : ''}>${esc(_t(it[1]))}</button>`
    ).join('');
    placePopover(pop, anchor, true);
  }
  $('#fpop').onclick = e => {
    const b = e.target.closest('[data-fa]');
    if (!b || fpopIdx < 0) return;
    const a = b.dataset.fa, i = fpopIdx;
    closePopovers();
    cur = i;
    if (a === 'dup') duplicateFrame(i);
    else if (a === 'insb') insertFrameBefore(i);
    else if (a === 'insa') addFL(0);
    else if (a === 'emp') addFL(2);
    else if (a === 'inskf') {
      const l = layers[sel];
      if (!l || !l.f[i]) return;
      snap(0);
      l.f[i] = { ...pose(l, ts(i)) };
      delete l.f[i].nk;
      ui();
      toast('Keyframe created');
    } else if (a === 'clrkf') clearKey(sel, i);
    else if (a === 'blkkf') {
      const l = layers[sel];
      if (!l || !l.f[i]) return;
      snap(0);
      const nf = { ...pose(l, ts(i)), v: 0 };
      delete nf.nk;
      if (l.draw && window.__TF_DRAW && typeof window.__TF_DRAW.duplicateDrawCel === 'function') {
        nf.sf = window.__TF_DRAW.duplicateDrawCel(l, i, 1);
      }
      l.f[i] = nf;
      ui();
      toast('Blank keyframe created');
    }
    else if (a === 'cp') copyFrame(i);
    else if (a === 'ps') pasteFrame(i);
    else if (a === 'hold') addTick();
    else if (a === 'shold') dd(-1);
    else if (a === 'ml') mv(-1);
    else if (a === 'mr') mv(1);
    else if (a === 'bake1') window.bakeKeyframes?.(1);
    else if (a === 'bake2') window.bakeKeyframes?.(2);
    else if (a === 'bake3') window.bakeKeyframes?.(3);
    else if (a === 'revf') window.reverseFrames?.();
    else if (a === 'lps') window.setLoopFromCur?.('start');
    else if (a === 'lpe') window.setLoopFromCur?.('end');
    else if (a === 'lpc') window.setLoopFromCur?.('clear');
    else if (a === 'emf') window.toggleEmfRange?.();
    else if (a === 'del') delFrame(i);
  };

  // ---- Render thumbnails: Cards mode (direct scaled 160x90 render + structural cache) ----
  function paintCardThumb(i) {
    if (!W || !H) return;
    const c = document.querySelector(`#fs.fc-mode canvas[data-tc="${i}"]`);
    if (!c) return;
    const g = c.getContext('2d');
    const tw = c.width, th = c.height;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, tw, th);
    const k = Math.min(tw / W, th / H);
    const dw = W * k, dh = H * k;
    const ox = (tw - dw) / 2, oy = (th - dh) / 2;
    const isTr = !!(cfg.bgt || cfg.bgPat === 'transparent');
    g.save();
    g.beginPath();
    g.rect(ox, oy, dw, dh);
    g.clip();
    const prevBK = BK;
    BK = { m: new DOMMatrix().translate(ox, oy).scale(k, k), w: tw, h: th };
    try {
      if (!isTr) {
        g.save();
        g.translate(ox, oy);
        drawCanvasBg(g, dw, dh, { opaque: true });
        g.restore();
      }
      render(g, ts(i), 0);
    } finally {
      BK = prevBK;
    }
    g.restore();
  }
  window.paintActiveThumb = () => {
    if (getMode() === 'cards') paintCardThumb(cur);
  };
  window.invalidateThumbs = () => { lastCardsKey = ''; };

  function renderCards(box) {
    const isTr = !!(cfg.bgt || cfg.bgPat === 'transparent');
    const twFlags = [];
    for (let i = 0; i < frames - 1; i++) {
      const hasTw = !!fk[i] || layers.some(l => {
        const ka = kidx(l, i);
        return ka === i && l.f[ka] && !!l.f[ka].tw;
      });
      if (hasTw) twFlags.push(i);
    }
    const key = [
      frames, durs.join(','), twFlags.join(','),
      an.map(a => `${a.n}:${a.s}`).join('|'),
      isTr ? 1 : 0, cfg.bgPat || '', cfg.bgc || '', W, H,
    ].join('#');

    if (box.classList.contains('fc-mode') && key === lastCardsKey && box.querySelectorAll('.fcard').length === frames) {
      box.querySelectorAll('.fcard.on').forEach(el => el.classList.remove('on'));
      const active = box.querySelector(`.fcard[data-fr="${cur}"]`);
      if (active) {
        active.classList.add('on');
        const l = active.offsetLeft, r = l + active.offsetWidth;
        if (l < box.scrollLeft + 24 || r > box.scrollLeft + box.clientWidth - 24) {
          box.scrollLeft = Math.max(0, l - box.clientWidth / 2 + active.offsetWidth / 2);
        }
      }
      paintCardThumb(cur);
      return;
    }

    lastCardsKey = key;
    box.className = 'fc-mode';
    box.style.removeProperty('height');
    box._u = 0;
    const gen = ++thumbGen;
    cancelAnimationFrame(thumbRaf);
    const twSet = new Set(twFlags);

    const parts = [];
    for (let i = 0; i < frames; i++) {
      const hasTw = twSet.has(i);
      const grp = an.find(a => a.s === i);
      const dur = durs[i] || 1;
      parts.push(
        `<div class="fcard${i === cur ? ' on' : ''}" data-fr="${i}" role="button" tabindex="0" aria-label="${esc(_t('Frame {n}', { n: i + 1 }))}">` +
        `<div class="fcard-box${isTr ? ' trans' : ''}">` +
        `<canvas width="160" height="90" data-tc="${i}"></canvas>` +
        `<span class="fcard-num">${i + 1}</span>` +
        (grp ? `<span class="fcard-grp" data-ga="${an.indexOf(grp)}">${esc(grp.n)}</span>` : '') +
        (dur > 1 ? `<span class="fcard-dur">×${dur}</span>` : '') +
        `</div>` +
        (hasTw ? `<span class="fcard-tw" title="${esc(_t('Active tween'))}">→</span>` : '') +
        `</div>`
      );
    }
    parts.push(`<button class="fcard-add" id="fcadd" aria-label="${esc(_t('Add new frame'))}" title="${esc(_t('New frame (N)'))}">+</button>`);
    box.innerHTML = parts.join('');

    paintCardThumb(cur);
    const queue = [];
    for (let d = 1; d < frames; d++) {
      if (cur - d >= 0) queue.push(cur - d);
      if (cur + d < frames) queue.push(cur + d);
    }
    const pump = () => {
      if (gen !== thumbGen) return;
      for (let k = 0; k < 4 && queue.length; k++) paintCardThumb(queue.shift());
      if (queue.length) thumbRaf = requestAnimationFrame(pump);
    };
    if (queue.length) thumbRaf = requestAnimationFrame(pump);

    const active = box.querySelector('.fcard.on');
    if (active) {
      const l = active.offsetLeft, r = l + active.offsetWidth;
      if (l < box.scrollLeft + 24 || r > box.scrollLeft + box.clientWidth - 24) {
        box.scrollLeft = Math.max(0, l - box.clientWidth / 2 + active.offsetWidth / 2);
      }
    }
  }

  function fmtTimecode(tick) {
    const rate = Math.max(1, Math.round(fps || 12));
    const ff = ((tick % rate) + rate) % rate;
    const secTot = Math.floor(Math.max(0, tick) / rate);
    const ss = secTot % 60;
    const mm = Math.floor(secTot / 60);
    const p2 = v => String(v).padStart(2, '0');
    return `${p2(mm)}:${p2(ss)}:${p2(ff)}`;
  }

  function kfLayerTone(l) {
    if (l.isNull) return '#f59e0b';
    if (l.shape) return '#38bdf8';
    if (l.folderId && typeof lfolders !== 'undefined' && lfolders.some(f => f.id === l.folderId && f.group)) return '#a855f7';
    if (l.draw) return 'var(--c1)';
    return '#10b981';
  }

  // ---- Render dopesheet: Sheet mode ----
  function renderSheet(box) {
    lastCardsKey = '';
    const isKf = cfg.animMethod === 'kf';
    box.className = 'fl' + (isKf ? ' kf-sheet' : '');
    if (cfg.tlh) box.style.setProperty('height', cfg.tlh + 'px', 'important');
    else box.style.removeProperty('height');
    const u = tlU;
    box._u = u;
    box.style.setProperty('--u', u + 'px');

    const RW = (cfg.tlo && layers[sel]) ? [sel] : [...layers.keys()].reverse();
    box._rw = RW;
    const n = RW.length;
    const totalW = NW + Math.max(ts(frames), 12) * u + 80;
    const bodyH = RH + Math.max(1, n) * LH;
    const grpH = an.length ? 26 : 0;
    const totalH = bodyH + grpH + 12;
    const lr = typeof window.getLoopRange === 'function' ? window.getLoopRange() : null;
    const er = typeof window.getEmfRange === 'function' ? window.getEmfRange() : null;
    const selFld = typeof window.__TF_GET_SEL_FOLDER === 'function' ? window.__TF_GET_SEL_FOLDER() : null;

    let h = `<div id="tlc" style="position:relative;width:${totalW}px;height:${totalH}px">`;
    h += `<div class="corner"><button data-tz="-1" aria-label="${esc(_t('Zoom out'))}">−</button><button data-tz="1" aria-label="${esc(_t('Zoom in'))}">+</button></div>`;
    for (let r = 0; r < n; r++) {
      const li = RW[r], l = layers[li];
      const dot = isKf ? `<i class="ln-dot" style="background:${kfLayerTone(l)}"></i>` : '';
      const tag = l.isNull ? '∅ ' : (l.guide ? 'G ' : '');
      h += `<div class="ln${li === sel && !selFld ? ' on' : ''}${l.guide ? ' is-guide' : ''}" data-ly="${li}" title="${esc(l.n)}">${dot}<span>${esc(tag + l.n)}</span></div>`;
    }
    if (!n) h += `<div class="ln" style="color:var(--mut);font-style:italic">${esc(_t('No layers'))}</div>`;

    // Ruler
    const step = isKf ? (u < 18 ? 10 : u < 28 ? 5 : 3) : (u < 18 ? 5 : u < 24 ? 2 : 1);
    h += `<div class="rl" style="left:${NW}px;width:${totalW - NW}px">`;
    for (let f = 0; f < frames; f++) {
      const tk = ts(f), x = tk * u, w = (durs[f] || 1) * u;
      const showLbl = f === 0 || (f + 1) % step === 0;
      const lbl = showLbl ? (isKf ? fmtTimecode(tk) : (f + 1)) : '';
      h += `<div class="rt${isKf ? ' rt-tc' : ''}" data-rtk="${f}" style="left:${x}px;width:${w}px">${lbl}</div>`;
    }
    if (lr) {
      const lx = ts(Math.max(0, Math.min(frames - 1, lr.start))) * u;
      const lw = Math.max(u, (ts(Math.min(frames, lr.end + 1)) - ts(Math.max(0, lr.start))) * u);
      h += `<div class="tl-loop-rng" style="left:${lx}px;width:${lw}px" title="${esc(_t('Loop range'))}"></div>`;
    }
    if (er) {
      const ex = ts(Math.max(0, Math.min(frames - 1, er.start))) * u;
      const ew = Math.max(u, (ts(Math.min(frames, er.end + 1)) - ts(Math.max(0, er.start))) * u);
      h += `<div class="tl-emf-rng" style="left:${ex}px;width:${ew}px" title="${esc(_t('Edit multiple frames'))}"></div>`;
    }
    h += `</div>`;

    // Body loop / EMF background bands
    if (lr) {
      const lx = NW + ts(Math.max(0, Math.min(frames - 1, lr.start))) * u;
      const lw = Math.max(u, (ts(Math.min(frames, lr.end + 1)) - ts(Math.max(0, lr.start))) * u);
      h += `<div class="tl-loop-band" style="left:${lx}px;top:${RH}px;width:${lw}px;height:${bodyH - RH}px"></div>`;
    }
    if (er) {
      const ex = NW + ts(Math.max(0, Math.min(frames - 1, er.start))) * u;
      const ew = Math.max(u, (ts(Math.min(frames, er.end + 1)) - ts(Math.max(0, er.start))) * u);
      h += `<div class="tl-emf-band" style="left:${ex}px;top:${RH}px;width:${ew}px;height:${bodyH - RH}px"></div>`;
    }

    // Layer rows & cells
    for (let r = 0; r < n; r++) {
      const li = RW[r], l = layers[li], y = RH + r * LH, lenL = LEN(l);
      const inF = Math.max(0, l.inF != null ? l.inF : 0);
      const outF = Math.min(lenL - 1, l.outF != null && l.outF >= 0 ? l.outF : lenL - 1);
      h += `<div class="rw" style="left:${NW}px;top:${y}px;width:${ts(frames) * u}px"></div>`;
      if (isKf && outF >= inF) {
        const bx = NW + ts(inF) * u;
        const bw = Math.max(u, (ts(outF + 1) - ts(inF)) * u);
        h += `<div class="kf-bar${li === sel && !selFld ? ' on' : ''}" data-ly="${li}" style="left:${bx}px;top:${y + 3}px;width:${bw}px;height:${LH - 6}px;--kbc:${kfLayerTone(l)}"><span>${esc(l.n)}</span></div>`;
      } else if (!isKf && (inF > 0 || outF < lenL - 1)) {
        if (inF > 0) h += `<div class="kf-out" style="left:${NW}px;top:${y}px;width:${ts(inF) * u}px;height:${LH}px"></div>`;
        if (outF < lenL - 1) h += `<div class="kf-out" style="left:${NW + ts(outF + 1) * u}px;top:${y}px;width:${(ts(lenL) - ts(outF + 1)) * u}px;height:${LH}px"></div>`;
      }
      for (let f = 0; f < lenL; f++) {
        const d = durs[f] || 1;
        const x = NW + ts(f) * u;
        const ka = kidx(l, f);
        const a = l.f[ka];
        const key = ka === f;
        const tw = !!((a && (a.tw != null ? a.tw : fk[ka])) && kn(l, ka) < lenL);
        const w0 = key ? d - 1 : d;
        const x0 = key ? x + u : x;
        const outSpan = f < inF || f > outF;
        if (!isKf && w0 > 0) {
          h += `<div class="${tw ? 'tw2' : 'hd'}" data-ly="${li}" data-fr="${f}" style="left:${x0}px;top:${y}px;width:${w0 * u}px"></div>`;
        } else if (isKf && !key) {
          h += `<div class="kf-hit" data-ly="${li}" data-fr="${f}" style="left:${x}px;top:${y}px;width:${d * u}px;height:${LH}px"></div>`;
        }
        if (key) {
          const empty = a && a.v === 0;
          h += `<div class="kf${empty ? ' e' : ''}${isKf ? ' is-d' : ''}${outSpan ? ' is-dim' : ''}" data-ly="${li}" data-fr="${f}" style="left:${x}px;top:${y}px;width:${u}px"></div>`;
          const j = kn(l, f);
          const Lspan = (j < lenL ? ts(j) : ts(lenL)) - ts(f);
          if (!isKf && Lspan > 2) {
            h += `<div class="hl" style="left:${NW + (ts(f) + 1) * u}px;top:${y}px;width:${(Lspan - 1) * u}px">${Lspan}</div>`;
          }
        }
        if (l.f[f] && l.f[f].sfo != null) {
          h += `<div class="so" style="left:${x + u / 2 - 3}px;top:${y + LH - 9}px"></div>`;
        }
      }
    }

    // Animation group bars
    an.forEach((a, i) => {
      const colStyle = a.color && /^#[0-9a-f]{6}$/i.test(a.color) ? `;background:color-mix(in srgb,${a.color} 28%,var(--p2));border-color:${a.color}` : '';
      h += `<div class="gb" data-ga="${i}" style="left:${NW + ts(a.s) * u}px;top:${bodyH + 4}px;width:${Math.max(24, (ts(a.e + 1) - ts(a.s)) * u - 2)}px${colStyle}">${esc(a.n)} · ${a.fps}</div>`;
    });

    // Current frame column & playhead
    const cxPos = NW + t0() * u;
    const cw = (durs[cur] || 1) * u;
    h += `<div class="cb" style="left:${cxPos}px;top:${RH}px;width:${cw}px;height:${bodyH - RH}px"></div>`;
    const selRow = !selFld ? RW.indexOf(sel) : -1;
    if (selRow >= 0) {
      h += `<div class="cs" style="left:${cxPos}px;top:${RH + selRow * LH}px;width:${cw}px"></div>`;
    }
    h += `<div class="ph2" style="left:${cxPos + u / 2 - 1}px;height:${bodyH}px">${isKf ? `<span class="ph2-tc">${fmtTimecode(t0())}</span>` : ''}</div>`;
    h += `</div>`;
    box.innerHTML = h;
  }

  thumbs = function () {
    const box = $('#fs');
    if (!box) return;
    syncModeUI();
    if (cfg.animMethod === 'kf' && window.TFKF && typeof window.TFKF.renderTimeline === 'function') {
      window.TFKF.renderTimeline();
      return;
    }
    if (getMode() === 'sheet') renderSheet(box);
    else renderCards(box);
  };
  window.thumbs = thumbs;

  // Fast playhead update during inline playback
  window.syncPlayhead = () => {
    if (cfg.animMethod === 'kf' && window.TFKF && typeof window.TFKF.syncPlayhead === 'function') {
      window.TFKF.syncPlayhead();
      return;
    }
    const box = $('#fs');
    if (!box) return;
    if (getMode() === 'cards') {
      box.querySelectorAll('.fcard.on').forEach(el => el.classList.remove('on'));
      const c = box.querySelector(`.fcard[data-fr="${cur}"]`);
      if (c) {
        c.classList.add('on');
        const l = c.offsetLeft, r = l + c.offsetWidth;
        if (l < box.scrollLeft || r > box.scrollLeft + box.clientWidth) {
          box.scrollLeft = Math.max(0, l - box.clientWidth / 2 + c.offsetWidth / 2);
        }
      }
    } else if (box._u) {
      const u = box._u, x = NW + t0() * u;
      const ph = box.querySelector('.ph2');
      const cb = box.querySelector('.cb');
      const cs = box.querySelector('.cs');
      if (ph) {
        ph.style.left = (x + u / 2 - 1) + 'px';
        const tc = ph.querySelector('.ph2-tc');
        if (tc) tc.textContent = fmtTimecode(t0());
      }
      if (cb) cb.style.left = x + 'px';
      if (cs) cs.style.left = x + 'px';
    }
  };

  // ---- Timeline pointer & click interactions ----
  const box = $('#fs');
  function frameFromClientX(clientX) {
    const tlc = box.querySelector('#tlc');
    if (!tlc || !box._u) return cur;
    const x = clientX - tlc.getBoundingClientRect().left - NW;
    return Math.max(0, Math.min(frames - 1, fi(Math.floor(x / box._u))));
  }

  if (typeof window.TFBindHold === 'function') {
    window.TFBindHold(box, '.fcard[data-fr]', (card, anchor) => {
      if (dgBlock) return;
      stopPlay();
      const i = +card.dataset.fr;
      if (Number.isFinite(i)) openFramePop(i, anchor);
    }, { anchorAtPointer: true, id: 'fcard' });
  }

  box.addEventListener('click', e => {
    if (dgBlock) return;
    const addBtn = e.target.closest('#fcadd');
    if (addBtn) { addFL(0); return; }

    const tz = e.target.closest('[data-tz]');
    if (tz) {
      tlU = Math.max(14, Math.min(64, tlU + (+tz.dataset.tz) * 4));
      thumbs();
      return;
    }

    if (e.target.closest('[data-ga]')) return; // handled by app.js

    const card = e.target.closest('.fcard[data-fr]');
    if (card) {
      stopPlay();
      const i = +card.dataset.fr;
      if (i === cur) openFramePop(i, card);
      else {
        cur = i; ui();
      }
      return;
    }

    const rtk = e.target.closest('[data-rtk]');
    if (rtk) {
      stopPlay();
      cur = +rtk.dataset.rtk;
      ui();
      return;
    }

    const cell = e.target.closest('#fs.fl [data-ly]');
    if (cell) {
      stopPlay();
      const li = +cell.dataset.ly;
      const fr = cell.dataset.fr != null ? +cell.dataset.fr : cur;
      const now = Date.now();
      if (cell.dataset.fr != null && lastTap && lastTap.li === li && lastTap.fr === fr && now - lastTap.t < 380) {
        lastTap = null;
        const l = layers[li];
        if (l && l.f[fr]) {
          if (l.f[fr].nk) {
            sel = li; cur = fr;
            snap();
            ui();
            toast('Keyframe created');
          } else if (fr > 0) {
            clearKey(li, fr);
          }
        }
        return;
      }
      lastTap = cell.dataset.fr != null ? { li, fr, t: now } : null;
      if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
      sel = li;
      cur = fr;
      ui();
    }
  });

  // Ruler scrubbing & keyframe dragging in sheet mode
  let ghost = null;
  function clearGhost() { if (ghost) { ghost.remove(); ghost = null; } }
  box.addEventListener('pointerdown', e => {
    if (getMode() !== 'sheet') return;
    if (e.target.closest('.rl')) {
      stopPlay();
      scrubOn = true;
      cur = frameFromClientX(e.clientX);
      ui();
      try { box.setPointerCapture(e.pointerId); } catch (_) {}
      return;
    }
    const kf = e.target.closest('.kf[data-ly][data-fr]');
    if (kf && !kf.dataset.cfr) {
      const li = +kf.dataset.ly, i = +kf.dataset.fr;
      const startDrag = () => {
        if (!dg) return;
        dg.on = true;
        dgBlock = 1;
        const tlc = box.querySelector('#tlc');
        if (tlc && box._rw) {
          const r = box._rw.indexOf(li);
          ghost = document.createElement('div');
          ghost.className = 'dgt';
          ghost.style.width = box._u + 'px';
          ghost.style.top = (RH + r * LH) + 'px';
          ghost.style.left = (NW + ts(i) * box._u) + 'px';
          tlc.appendChild(ghost);
        }
      };
      dg = { li, i, to: i, x: e.clientX, y: e.clientY, on: false, pid: e.pointerId, mouse: e.pointerType === 'mouse' };
      if (!dg.mouse) dg.t = setTimeout(startDrag, 300);
      dg.start = startDrag;
    }
  });

  box.addEventListener('pointermove', e => {
    if (scrubOn) {
      const nf = frameFromClientX(e.clientX);
      if (nf !== cur) { cur = nf; ui(); }
      return;
    }
    if (!dg || e.pointerId !== dg.pid) return;
    const dist = Math.hypot(e.clientX - dg.x, e.clientY - dg.y);
    if (!dg.on) {
      if (dg.mouse && dist > 6) {
        dg.start();
        try { box.setPointerCapture(e.pointerId); } catch (_) {}
      } else if (!dg.mouse && dist > 8) {
        clearTimeout(dg.t); dg = null;
      }
      return;
    }
    const tlc = box.querySelector('#tlc');
    if (!tlc || !box._u) return;
    const to = Math.max(0, Math.floor((e.clientX - tlc.getBoundingClientRect().left - NW) / box._u));
    dg.to = to;
    if (ghost) ghost.style.left = (NW + to * box._u) + 'px';
  });

  const endPtr = e => {
    if (scrubOn) { scrubOn = false; return; }
    if (!dg) return;
    clearTimeout(dg.t);
    const d = dg; dg = null;
    clearGhost();
    if (d.on) {
      setTimeout(() => { dgBlock = 0; }, 50);
      if (e.type === 'pointerup' && d.to !== d.i) {
        if (moveKey(d.li, d.i, d.to)) { sel = d.li; cur = moveKey.at; ui(); }
      }
    }
  };
  box.addEventListener('pointerup', endPtr);
  box.addEventListener('pointercancel', endPtr);

  box.addEventListener('wheel', e => {
    if (getMode() === 'sheet' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      tlU = Math.max(14, Math.min(64, tlU + (e.deltaY < 0 ? 4 : -4)));
      thumbs();
    }
  }, { passive: false });

  // ---- Infinite canvas overlay ----
  const ov = document.createElement('canvas');
  ov.id = 'ov';
  stage.insertBefore(ov, cv);
  const ovx = ov.getContext('2d');

  function ovDraw() {
    if (!cfg.inf || E) { ov.style.display = 'none'; return; }
    ov.style.display = '';
    const s = Math.min(1, 2048 / (3 * Math.max(W, H)));
    const w = Math.max(1, Math.round(3 * W * s));
    const h = Math.max(1, Math.round(3 * H * s));
    if (ov.width !== w || ov.height !== h) { ov.width = w; ov.height = h; }
    ovx.setTransform(1, 0, 0, 1, 0, 0);
    ovx.clearRect(0, 0, w, h);
    const oldBK = BK;
    BK = { m: new DOMMatrix().translate(W * s, H * s).scale(s), w, h };
    try { render(ovx, t0(), 0); } finally { BK = oldBK; }
    const cw = parseFloat(cv.style.width) || W;
    const ch = parseFloat(cv.style.height) || H;
    ov.style.width = (cw * 3) + 'px';
    ov.style.height = (ch * 3) + 'px';
    ov.style.transform = cv.style.transform;
    ov.style.opacity = cfg.fad === 0 ? '1' : '0.4';
  }
  window.__SMM_OV_DRAW = ovDraw;
  const d0 = draw;
  draw = function () { ovDraw(); return d0.apply(this, arguments); };

  // Canvas settings & reframe hooks
  $('#inf').onchange = e => {
    cfg.inf = e.target.checked ? 1 : 0;
    if ($('#fad-row')) $('#fad-row').hidden = !cfg.inf;
    applyCfg();
  };
  $('#fad').onchange = e => { cfg.fad = e.target.checked ? 1 : 0; applyCfg(); };
  function applyReframe(dx, dy) {
    if (!dx && !dy) return;
    snap(0);
    layers.forEach(l => l.f.forEach(f => { if (!f.pv) { f.x += dx; f.y += dy; } }));
    ui();
    toast('Layers moved ({dx}, {dy})', { dx, dy });
  }
  $('#xra').onclick = () => { applyReframe(+$('#rx2').value || 0, +$('#ry2').value || 0); };

  // View / Reframe mode
  const vmb = document.createElement('div');
  vmb.className = 'vmb';
  vmb.innerHTML = `<span id="vmt" style="font-size:12px;font-weight:600;padding:0 6px">View mode</span>` +
    `<button id="vmp" class="btn-soft sm">▶</button>` +
    `<button id="vmx" class="btn-primary sm">Exit</button>`;
  document.body.appendChild(vmb);

  function vmStep() {
    if (!vm || !vmP) return;
    cur = cur + 1 >= frames ? 0 : cur + 1;
    draw();
    vmT = setTimeout(vmStep, Math.max(16, Math.round(1000 / (fps || 12))));
  }
  function vmSet(m) {
    clearTimeout(vmT); vmP = 0;
    if (m && !vm) { vmS = sel; sel = -1; }
    if (!m && vm) {
      sel = vmS;
      if (exRe) { exRe = 0; openExport(); }
    }
    vm = m;
    window.__SMM_VM = vm;
    vmPtr.clear();
    vmb.classList.toggle('show', !!m);
    $('#vmp').style.display = m === 1 ? '' : 'none';
    $('#vmp').textContent = '▶';
    $('#vmt').textContent = _t(m === 2 ? 'Drag to reframe all' : 'View mode (read-only)');
    $('#vmx').textContent = _t('Exit');
    draw();
  }
  window.vmSet = vmSet;
  $('#vmp').onclick = () => { vmP ^= 1; $('#vmp').textContent = vmP ? '⏸' : '▶'; clearTimeout(vmT); if (vmP) vmT = setTimeout(vmStep, 0); };
  $('#vmx').onclick = () => vmSet(0);
  $('#xrd').onclick = () => { exRe = 1; $('#sheet').classList.add('off'); stopExPrev(); vmSet(2); };

  stage.addEventListener('pointerdown', e => {
    if (!vm || (e.target !== stage && e.target !== cv && e.target !== $('#drov'))) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
    vmPtr.set(e.pointerId, [e.clientX, e.clientY]);
    try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    if (vm === 2 && vmPtr.size === 1) { NB = 1; snap(0); NB = 0; }
  }, true);
  stage.addEventListener('pointermove', e => {
    if (!vm || !vmPtr.has(e.pointerId)) return;
    e.stopImmediatePropagation();
    const o = vmPtr.get(e.pointerId), n = [e.clientX, e.clientY];
    if (vm === 2) {
      const m = typeof getStageMap === 'function' ? getStageMap() : null;
      let dx, dy;
      if (m) {
        const p0 = m.s2c(o[0] - m.sl, o[1] - m.st);
        const p1 = m.s2c(n[0] - m.sl, n[1] - m.st);
        dx = p1[0] - p0[0]; dy = p1[1] - p0[1];
      } else {
        const k = (cv.getBoundingClientRect().width || W) / W;
        dx = (n[0] - o[0]) / k; dy = (n[1] - o[1]) / k;
      }
      layers.forEach(l => l.f.forEach(f => { if (!f.pv) { f.x += dx; f.y += dy; } }));
      draw();
    } else if (vmPtr.size === 2) {
      const q = [...vmPtr.entries()].find(([i]) => i !== e.pointerId)[1];
      const a = Math.hypot(o[0] - q[0], o[1] - q[1]), b = Math.hypot(n[0] - q[0], n[1] - q[1]);
      if (a) Z.z = clampZ(Z.z * b / a);
      applyZ();
    } else {
      const mir = stage.classList.contains('mirror-view') ? -1 : 1;
      Z.x += mir * (n[0] - o[0]); Z.y += n[1] - o[1]; applyZ();
    }
    vmPtr.set(e.pointerId, n);
  }, true);
  const vmUp = e => { if (!vm) return; e.stopImmediatePropagation(); vmPtr.delete(e.pointerId); };
  stage.addEventListener('pointerup', vmUp, true);
  stage.addEventListener('pointercancel', vmUp, true);

  // ---- Studio Hub, IndexedDB v4 (animlib: projects + movies + playlist + audio clips), Pickers & PWA ----
  let _adbPromise = null;
  const STORES = ['p', 'm', 't', 'ac'];
  const ensureStores = db => {
    STORES.forEach(st => { if (!db.objectStoreNames.contains(st)) db.createObjectStore(st, { keyPath: 'id' }); });
  };
  const wireDb = db => {
    db.onversionchange = () => { try { db.close(); } catch (_) {} _adbPromise = null; };
    db.onclose = () => { _adbPromise = null; };
    return db;
  };
  const openAt = ver => new Promise((ok, no) => {
    const r = ver != null ? indexedDB.open('animlib', ver) : indexedDB.open('animlib');
    r.onupgradeneeded = () => ensureStores(r.result);
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
    r.onblocked = () => console.warn('animlib upgrade blocked by another tab');
  });
  const adb = () => {
    if (_adbPromise) return _adbPromise;
    _adbPromise = (async () => {
      try {
        return wireDb(await openAt(4));
      } catch (err) {
        if (err && err.name === 'VersionError') {
          const curDb = await openAt(null);
          if (STORES.every(st => curDb.objectStoreNames.contains(st))) return wireDb(curDb);
          const nextV = (curDb.version || 4) + 1;
          try { curDb.close(); } catch (_) {}
          return wireDb(await openAt(nextV));
        }
        _adbPromise = null;
        throw err;
      }
    })().catch(err => { _adbPromise = null; throw err; });
    return _adbPromise;
  };
  const aio = async (store, mode, fn) => {
    const db = await adb();
    return new Promise((ok, no) => {
      try {
        const tx = db.transaction(store, mode);
        let res;
        const q = fn(tx.objectStore(store));
        q.onsuccess = () => { res = q.result; };
        q.onerror = () => no(q.error);
        tx.oncomplete = () => ok(res);
        tx.onerror = () => no(tx.error || q.error);
        tx.onabort = () => no(tx.error || new Error('Transaction aborted'));
      } catch (e) { no(e); }
    });
  };
  const getAllWithRetry = async (store, tries = 3) => {
    let lastErr = null;
    for (let i = 0; i < tries; i++) {
      try {
        const res = await aio(store, 'readonly', s => s.getAll());
        return { ok: true, items: Array.isArray(res) ? res : [] };
      } catch (err) {
        lastErr = err;
        // Reset cached handle in case the connection closed/upgraded during cold start
        _adbPromise = null;
        if (i < tries - 1) await new Promise(r => setTimeout(r, 60 * (i + 1)));
      }
    }
    return { ok: false, items: [], error: lastErr };
  };
  window.__TF_AIO = aio;
  const pio = (mode, fn) => aio('p', mode, fn);
  const mio = (mode, fn) => aio('m', mode, fn);
  const tio = (mode, fn) => aio('t', mode, fn);

  const fmtDur = sec => {
    const s = Math.max(0, Math.round(+sec || 0));
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, '0')}`;
  };
  const fmtBytes = b => {
    const n = +b || 0;
    if (n >= 1048576) return (n / 1048576).toFixed(1) + ' MB';
    return Math.max(1, Math.round(n / 1024)) + ' KB';
  };
  const uid = pfx => `${pfx}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

  function makeThumb(maxW = 360, fast = false) {
    if (!W || !H) return { url: '', trans: false };
    const isTr = !!(cfg.bgt || cfg.bgPat === 'transparent');
    const sc = Math.min(1, maxW / Math.max(1, W));
    const tw = Math.max(16, Math.round(W * sc));
    const th = Math.max(16, Math.round(H * sc));
    const t = mkc(tw, th);
    const tg = t.getContext('2d');
    if (fast && !onion && !cfg.grid && !playing && cur === 0 && cv && cv.width === W && cv.height === H) {
      tg.drawImage(cv, 0, 0, tw, th);
      return { url: t.toDataURL('image/png'), trans: isTr };
    }
    const prevBK = BK;
    BK = { m: new DOMMatrix().scale(tw / W, th / H), w: tw, h: th };
    try {
      tg.setTransform(1, 0, 0, 1, 0, 0);
      tg.clearRect(0, 0, tw, th);
      render(tg, 0, isTr ? 0 : 2);
    } finally {
      BK = prevBK;
    }
    return { url: t.toDataURL('image/png'), trans: isTr };
  }

  let _pjSaveP = null;
  async function pjPut(silent = false) {
    if (_pjSaveP) {
      if (silent) return null;
      try { await _pjSaveP; } catch (_) {}
    }
    const run = (async () => {
      const wasDirty = dirty;
      try {
        if (!currentProjId) currentProjId = uid('p');
        const existing = await pio('readonly', s => s.get(currentProjId)).catch(() => null);
        let thumb = { url: (existing && existing.th) || '', trans: !!(existing && existing.trans) };
        if (!silent || !thumb.url) {
          try { thumb = makeThumb(360, silent); } catch (_) {}
        }
        const data = projData();
        data.pid = currentProjId;
        const countValidFr = d => (d && Array.isArray(d.syms))
          ? d.syms.reduce((n, s) => n + ((s && Array.isArray(s.fr)) ? s.fr.filter(u => typeof u === 'string' && u.length > 22 && u.startsWith('data:image/')).length : 0), 0)
          : 0;
        const prevValid = existing && existing.data ? countValidFr(existing.data) : 0;
        const nextValid = countValidFr(data);
        const hasBrokenLive = data.syms.some((s, idx) => syms[idx] && !syms[idx].isNull && syms[idx].fr && syms[idx].fr.length > 0 && (!s.fr || s.fr.filter(u => typeof u === 'string' && u.length > 22).length === 0));
        if (existing && (hasBrokenLive || (prevValid > 0 && syms.length > 0 && nextValid === 0))) {
          console.warn('pjPut aborted: prevented saving empty/corrupted frame over valid project');
          if (!silent) toast('Save paused to protect your project');
          return null;
        }
        const now = Date.now();
        if (existing && existing.data && prevValid > 0 && (!silent || !existing._lastBakAt || now - existing._lastBakAt > 25000)) {
          const bakRec = { ...existing, id: currentProjId + '__bak', _bak: 1, t: now };
          pio('readwrite', s => s.put(bakRec)).catch(() => {});
          existing._lastBakAt = now;
        }
        const totalTicks = tot();
        const rec = {
          id: currentProjId,
          pn: (cfg.pn || 'Animation').trim() || 'Animation',
          t: now,
          _lastBakAt: (existing && existing._lastBakAt) || 0,
          createdAt: existing && existing.createdAt ? existing.createdAt : now,
          order: existing && typeof existing.order === 'number' ? existing.order : now,
          th: thumb.url,
          trans: thumb.trans,
          frames: totalTicks,
          durSec: totalTicks / (fps || 12),
          fps: fps || 12,
          W,
          H,
          data,
        };
        await pio('readwrite', s => s.put(rec));
        if (dirty === wasDirty) dirty = 0;
        if (!silent && window.TFStorage && typeof window.TFStorage.mirrorProject === 'function') {
          try { await window.TFStorage.mirrorProject(rec.pn, JSON.stringify(data)); } catch (_) {}
        }
        if (document.body.classList.contains('hub-open') && hubTab === 'proj') renderHub();
        if (!silent) toast('Project saved');
        return rec;
      } catch (err) {
        console.error('pjPut failed:', err);
        if (!silent || (err && err.name === 'QuotaExceededError')) {
          toast('Could not save project (storage full or blocked)');
        }
        return null;
      }
    })();
    _pjSaveP = run;
    try { return await run; } finally { if (_pjSaveP === run) _pjSaveP = null; }
  }
  window.pjPut = pjPut;

  async function movPut(entry) {
    try {
      let thumb = { url: entry.th || '', trans: !!entry.trans };
      if (!thumb.url) {
        try { thumb = makeThumb(360); } catch (_) {}
      }
      const rec = {
        id: uid('m'),
        name: (entry.name || cfg.pn || 'Animation').trim() || 'Animation',
        filename: entry.filename || 'animation',
        fmt: entry.fmt || 'FILE',
        mime: entry.blob ? (entry.blob.type || '') : '',
        blob: entry.blob,
        th: thumb.url,
        trans: thumb.trans,
        durSec: entry.durSec || 0,
        fps: entry.fps || fps || 12,
        frames: entry.frames || tot(),
        W: entry.W || W,
        H: entry.H || H,
        size: entry.blob ? entry.blob.size : 0,
        createdAt: Date.now(),
      };
      await mio('readwrite', s => s.put(rec));
      return rec;
    } catch (err) {
      console.error('movPut failed:', err);
      if (err && err.name === 'QuotaExceededError') toast('Storage full — could not keep a copy in Movies');
      return null;
    }
  }
  window.movPut = movPut;

  // Custom inline confirm dialog (no window.confirm)
  let _confResolve = null;
  function confirmDialog(title, msg, yesLabel = 'Delete') {
    return new Promise(ok => {
      if (_confResolve) { _confResolve(false); _confResolve = null; }
      _confResolve = ok;
      $('#conf-t').textContent = _t(title || 'Confirm');
      $('#conf-msg').textContent = msg || '';
      $('#conf-yes').textContent = _t(yesLabel || 'Delete');
      $('#confmd').classList.remove('off');
    });
  }
  window.confirmDialog = confirmDialog;
  const endConf = val => {
    $('#confmd').classList.add('off');
    if (_confResolve) { const r = _confResolve; _confResolve = null; r(val); }
  };
  $('#conf-no').onclick = () => endConf(false);
  $('#conf-yes').onclick = () => endConf(true);
  $('#confmd').addEventListener('click', e => { if (e.target === $('#confmd')) endConf(false); });

  // Swipe-down to dismiss bottom sheets
  function attachSheetSwipe(bgId) {
    const bg = $('#' + bgId);
    const sh = bg && bg.querySelector('.bsheet');
    if (!bg || !sh) return;
    let sy = 0, dy = 0, on = false;
    sh.addEventListener('pointerdown', e => {
      if (e.target.closest('input, button, select') && !e.target.closest('.bs-grip, .bs-head')) return;
      if (sh.scrollTop > 0) return;
      sy = e.clientY; dy = 0; on = true;
      sh.style.transition = 'none';
    });
    sh.addEventListener('pointermove', e => {
      if (!on) return;
      dy = Math.max(0, e.clientY - sy);
      if (dy > 4) sh.style.transform = `translateY(${dy}px)`;
    });
    const up = () => {
      if (!on) return;
      on = false;
      sh.style.transition = '';
      sh.style.transform = '';
      if (dy > 72) bg.classList.add('off');
    };
    sh.addEventListener('pointerup', up);
    sh.addEventListener('pointercancel', up);
    bg.addEventListener('click', e => { if (e.target === bg) bg.classList.add('off'); });
  }
  attachSheetSwipe('hub-sort-sheet');
  attachSheetSwipe('bgpat-sheet');

  // ---- Home Hub (Projects & Movies) ----
  let hubTab = 'proj';
  let hubQuery = '';
  let hubProjCache = [];
  let hubMovCache = [];

  function setHubTab(t) {
    hubTab = t === 'mov' ? 'mov' : 'proj';
    $$('.hub-tabs button[data-ht]').forEach(b => {
      const a = b.dataset.ht === hubTab;
      b.classList.toggle('on', a);
      b.setAttribute('aria-selected', a ? 'true' : 'false');
    });
    $('#hub-pgrid').hidden = hubTab !== 'proj';
    $('#hub-mgrid').hidden = hubTab !== 'mov';
    if ($('#hub-opts-btn')) $('#hub-opts-btn').style.visibility = '';
    closePopovers();
    renderHub();
  }

  async function openHub(tab) {
    stopPlay();
    closePopovers();
    document.body.classList.add('hub-open');
    $('#hub').classList.remove('off');
    if (tab) hubTab = tab === 'mov' ? 'mov' : 'proj';
    $$('.hub-tabs button[data-ht]').forEach(b => {
      const a = b.dataset.ht === hubTab;
      b.classList.toggle('on', a);
      b.setAttribute('aria-selected', a ? 'true' : 'false');
    });
    $('#hub-pgrid').hidden = hubTab !== 'proj';
    $('#hub-mgrid').hidden = hubTab !== 'mov';
    if ($('#hub-opts-btn')) $('#hub-opts-btn').style.visibility = '';
    if (typeof window.syncSetLabels === 'function') window.syncSetLabels();
    await renderHub();
  }
  let _pushedGuard = false;
  let _exitingProj = false;
  window.openHub = openHub;
  window.openPj = async () => {
    if (_exitingProj) return;
    const leaving = !document.body.classList.contains('hub-open');
    if (!leaving) {
      if (document.body.classList.contains('vis-open') && window.TFVisualizer && typeof window.TFVisualizer.closeWithDoor === 'function') {
        await window.TFVisualizer.closeWithDoor();
        return;
      }
      openHub('proj');
      return;
    }
    _exitingProj = true;
    stopPlay();
    const pFile = ((typeof cfg === 'object' && cfg && cfg.pn) ? String(cfg.pn).trim().slice(0, 28) : 'project') + '.forgue';
    const door = window.TFDoor
      ? await window.TFDoor.close('Saving project...', pFile)
      : { progress() {}, async open() {} };
    try {
      if (!E && (layers.length || syms.length || currentProjId)) {
        door.progress(0.35, 'Saving project...', pFile);
        await pjPut(true);
      }
      door.progress(0.75, 'Loading projects...', 'hub.db');
      await openHub('proj');
      if (window.TFDoor && typeof window.TFDoor.waitHubReady === 'function') await window.TFDoor.waitHubReady();
      await door.open({ label: 'Ready', file: 'hub.db' });
    } catch (_) {
      await door.open({ immediate: true });
      await openHub('proj');
    } finally {
      _exitingProj = false;
    }
  };

  function closeHub(skipPaint = false) {
    closePopovers();
    $('#hub-sort-sheet').classList.add('off');
    $('#hub').classList.add('off');
    document.body.classList.remove('hub-open');
    if (window.TFKF && typeof window.TFKF.syncChrome === 'function') window.TFKF.syncChrome();
    if (typeof window.syncSetLabels === 'function') window.syncSetLabels();
    if (!_pushedGuard) {
      try { history.pushState({ smm: 'ed' }, ''); _pushedGuard = true; } catch (_) {}
    }
    if (skipPaint) return;
    const ws = document.getElementById('workspace');
    if (ws) void ws.offsetWidth;
    if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
    fit(); applyZ(); thumbs(); draw(true);
  }
  window.closeHub = closeHub;

  function sortItems(list, mode, dir) {
    const d = dir === 1 ? 1 : -1;
    return [...list].sort((a, b) => {
      if (mode === 'custom') return (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0);
      if (mode === 'name') return d * String(a.pn || a.name || '').localeCompare(String(b.pn || b.name || ''), undefined, { numeric: true, sensitivity: 'base' });
      if (mode === 'created') return d * ((a.createdAt || a.t || 0) - (b.createdAt || b.t || 0));
      return d * ((a.t || a.createdAt || 0) - (b.t || b.createdAt || 0));
    });
  }

  let _hubRenderSeq = 0;
  async function renderHub() {
    const mySeq = ++_hubRenderSeq;
    const q = hubQuery.trim().toLowerCase();
    if (hubTab === 'proj') {
      const read = await getAllWithRetry('p', 3);
      if (mySeq !== _hubRenderSeq) return;
      const g = $('#hub-pgrid');
      if (!read.ok) {
        // Keep previously loaded items on transient read error instead of wiping the grid
        if (hubProjCache.length) return;
      }
      const a = read.ok
        ? read.items.filter(p => p && !p._bak && !String(p.id || '').endsWith('__bak'))
        : [];
      if (read.ok) hubProjCache = a;
      const sort = cfg.hubProjSort || 'updated';
      const dir = cfg.hubProjDir === 1 ? 1 : -1;
      const showDet = cfg.hubProjDetails !== 0;
      let list = sortItems(read.ok ? a : hubProjCache, sort, dir);
      if (q) list = list.filter(p => String(p.pn || '').toLowerCase().includes(q));
      if (!list.length) {
        const emptyHtml = q
          ? `<div class="hub-empty"><div class="hub-empty-ic" data-ic="search"></div><h3>${esc(_t('No projects found'))}</h3><p>${esc(_t('No results for "{q}".', { q: hubQuery }))}</p></div>`
          : `<div class="hub-empty"><div class="hub-empty-ic" data-ic="layers"></div><h3>${esc(_t('No projects yet'))}</h3><p>${esc(_t('Tap the + button below to create your first animation with PNG parts.'))}</p></div>`;
        if (g._lastHtml !== emptyHtml) {
          g._lastHtml = emptyHtml;
          g.innerHTML = emptyHtml;
          renderIcons(g);
        }
        if (read.ok) g.dataset.ready = '1';
        return;
      }
      const isCustom = sort === 'custom' && !q;
      const html = list.map((p, idx) => {
        const isVis = p.animMethod === 'vis' || (p.data && p.data.animMethod === 'vis');
        const dur = fmtDur(p.durSec ?? ((p.frames || 1) / (p.fps || 12)));
        const cover = isVis || (p.data && p.data.bgPat === 'image') ? ' cover' : '';
        const trCls = !isVis && p.trans ? ' trans' : '';
        const safeTh = p.th && /^data:image\/(png|jpeg|webp);base64,/i.test(p.th) ? p.th : '';
        return `<div class="hcard" style="--i:${idx}" data-hp="${esc(p.id)}" role="button" tabindex="0">` +
          `<div class="hcard-thumb${trCls}${cover}">` +
          (safeTh ? `<img src="${safeTh}" decoding="async" alt="${esc(p.pn || _t('Project'))}">` : '') +
          (isVis ? `<span class="hcard-fmt">${esc(_t('Video').toUpperCase())}</span>` : '') +
          (showDet ? `<span class="hcard-meta"><span class="hm-d">${dur}</span><span class="hm-f">${isVis ? `${(p.visState?.bpm || p.data?.visState?.bpm || 126)} BPM` : `${p.fps || 12} fps`}</span></span>` : '') +
          `</div>` +
          `<div class="hcard-name" title="${esc(p.pn || 'Animation')}">${esc(p.pn || 'Animation')}</div>` +
          (isCustom ? `<div class="hcard-ord"><button type="button" data-hord="${idx}:-1" ${idx === 0 ? 'disabled' : ''} aria-label="${esc(_t('Move backward'))}">←</button><button type="button" data-hord="${idx}:1" ${idx === list.length - 1 ? 'disabled' : ''} aria-label="${esc(_t('Move forward'))}">→</button></div>` : '') +
          `</div>`;
      }).join('');
      if (g._lastHtml !== html) {
        g._lastHtml = html;
        g.innerHTML = html;
        renderIcons(g);
      }
      g.dataset.ready = '1';
    } else if (hubTab === 'mov') {
      const read = await getAllWithRetry('m', 3);
      if (mySeq !== _hubRenderSeq) return;
      const g = $('#hub-mgrid');
      if (!read.ok && hubMovCache.length) return;
      const a = read.ok ? read.items : hubMovCache;
      if (read.ok) hubMovCache = a;
      const sort = cfg.hubMovieSort || 'created';
      const dir = cfg.hubMovieDir === 1 ? 1 : -1;
      const showDet = cfg.hubMovieDetails !== 0;
      let list = sortItems(a, sort, dir);
      if (q) list = list.filter(m => String(m.name || m.filename || '').toLowerCase().includes(q));
      if (!list.length) {
        const emptyHtml = q
          ? `<div class="hub-empty"><div class="hub-empty-ic" data-ic="search"></div><h3>${esc(_t('No movies found'))}</h3><p>${esc(_t('No results for "{q}".', { q: hubQuery }))}</p></div>`
          : `<div class="hub-empty"><div class="hub-empty-ic" data-ic="film"></div><h3>${esc(_t('No exported movies yet'))}</h3><p>${esc(_t('Exported GIFs, WebM videos, and animation packages will appear here ready to preview or share.'))}</p></div>`;
        if (g._lastHtml !== emptyHtml) {
          g._lastHtml = emptyHtml;
          g.innerHTML = emptyHtml;
          renderIcons(g);
        }
        if (read.ok) g.dataset.ready = '1';
        return;
      }
      const html = list.map((m, idx) => {
        const dur = fmtDur(m.durSec || 0);
        const trCls = m.trans ? ' trans' : '';
        const isPlayable = m.fmt === 'GIF' || m.fmt === 'WEBM' || m.fmt === 'MP4';
        const safeTh = m.th && /^data:image\/(png|jpeg|webp);base64,/i.test(m.th) ? m.th : '';
        return `<div class="hcard" style="--i:${idx}" data-hm="${esc(m.id)}" role="button" tabindex="0">` +
          `<div class="hcard-thumb${trCls}">` +
          (safeTh ? `<img src="${safeTh}" decoding="async" alt="${esc(m.name || _t('Movie'))}">` : '') +
          `<span class="hcard-fmt">${esc(m.fmt || 'FILE')}</span>` +
          (isPlayable ? `<span class="hcard-play" data-ic="play" aria-hidden="true"></span>` : '') +
          (showDet ? `<span class="hcard-meta"><span class="hm-d">${dur}</span><span class="hm-f">${m.fps || 12} fps</span></span>` : '') +
          `</div>` +
          `<div class="hcard-name" title="${esc(m.name || m.filename || _t('Movie'))}">${esc(m.name || m.filename || _t('Movie'))}</div>` +
          `</div>`;
      }).join('');
      if (g._lastHtml !== html) {
        g._lastHtml = html;
        g.innerHTML = html;
        renderIcons(g);
      }
      g.dataset.ready = '1';
    }
  }
  window.renderHub = renderHub;

  $$('.hub-tabs button[data-ht]').forEach(b => { b.onclick = () => setHubTab(b.dataset.ht); });
  $('#hub-brand').onclick = () => $('#hub-scroll').scrollTo({ top: 0, behavior: 'smooth' });
  $('#hub-home-btn').onclick = () => { setHubTab('proj'); $('#hub-scroll').scrollTo({ top: 0, behavior: 'smooth' }); };
  $('#hub-add-btn').onclick = () => openNpFlow('new', null);
  $('#hub-set-btn').onclick = () => {
    syncCfg();
    if (typeof window.__SMM_MUS_SYNC_SET === 'function') window.__SMM_MUS_SYNC_SET();
    $('#set').classList.remove('off');
  };

  // Hub search
  $('#hub-search-btn').onclick = () => {
    const bar = $('#hub-search-bar');
    const open = bar.hidden;
    bar.hidden = !open;
    if (open) { setTimeout(() => $('#hub-search').focus(), 20); }
    else { hubQuery = ''; $('#hub-search').value = ''; renderHub(); }
  };
  $('#hub-search').oninput = e => { hubQuery = e.target.value; renderHub(); };
  $('#hub-search-x').onclick = () => {
    hubQuery = '';
    $('#hub-search').value = '';
    $('#hub-search-bar').hidden = true;
    renderHub();
  };

  // Hub direct file open
  if ($('#hub-open-btn')) $('#hub-open-btn').onclick = () => $('#fpj')?.click();

  // Hub card actions
  let activeHc = null;
  function openHubCardMenu(kind, id, anchor) {
    const pop = $('#hcpop');
    const key = kind + ':' + id;
    if (activeHc === key && !pop.classList.contains('off')) { pop.classList.add('off'); activeHc = null; return; }
    closePopovers();
    activeHc = key;
    const items = kind === 'proj'
      ? [
          ['open', 'Open'],
          ['cfg', 'Settings'],
          ['rn', 'Rename'],
          ['dup', 'Duplicate'],
          ['exp', 'Export'],
          ['expf', 'Export project (.forgue)'],
          ['sep'],
          ['del', 'Delete', true],
        ]
      : [
          ['view', 'Preview'],
          ['dl', 'Download'],
          ...(navigator.share ? [['share', 'Share']] : []),
          ['sep'],
          ['del', 'Delete', true],
        ];
    pop.innerHTML = items.map(it => it[0] === 'sep'
      ? '<div class="pop-sep"></div>'
      : `<button type="button" class="pmi${it[2] ? ' danger' : ''}" data-hca="${it[0]}">${esc(_t(it[1]))}</button>`
    ).join('');
    placePopover(pop, anchor, false);
  }

  function visAspectFromDims(w, h) {
    const r = (w || 16) / Math.max(1, h || 9);
    if (Math.abs(r - 9 / 16) < 0.08) return '9:16';
    if (Math.abs(r - 1) < 0.08) return '1:1';
    if (Math.abs(r - 4 / 3) < 0.08) return '4:3';
    return '16:9';
  }

  async function saveVisProjectRecord(pid, vState, thUrl, durSec, silent = true) {
    if (!pid) return null;
    try {
      const existing = await pio('readonly', s => s.get(pid)).catch(() => null);
      const now = Date.now();
      const aspect = vState?.aspect || '16:9';
      const [rw, rh] = aspect === '9:16' ? [1080, 1920] : aspect === '1:1' ? [1080, 1080] : aspect === '4:3' ? [1440, 1080] : [1920, 1080];
      const cleanName = (vState?.name || existing?.pn || 'Video').trim() || 'Video';
      const data = {
        ...(existing?.data && typeof existing.data === 'object' ? existing.data : {}),
        format: 'toon-forge',
        v: 4,
        pid,
        pn: cleanName,
        t: now,
        W: rw,
        H: rh,
        fps: existing?.fps || 30,
        frames: 1,
        durs: [1],
        fk: [0],
        an: [],
        syms: [],
        layers: [],
        lfolders: [],
        folders: [],
        animMethod: 'vis',
        visState: JSON.parse(JSON.stringify(vState || {})),
      };
      const rec = {
        id: pid,
        pn: cleanName,
        animMethod: 'vis',
        visState: data.visState,
        t: now,
        createdAt: existing?.createdAt || now,
        order: existing && typeof existing.order === 'number' ? existing.order : now,
        th: thUrl || existing?.th || '',
        trans: false,
        frames: 1,
        durSec: Math.max(1, durSec || existing?.durSec || 16),
        fps: data.fps,
        W: rw,
        H: rh,
        data,
      };
      await pio('readwrite', s => s.put(rec));
      if (!silent && window.TFStorage && typeof window.TFStorage.mirrorProject === 'function') {
        try { await window.TFStorage.mirrorProject(cleanName, JSON.stringify(data)); } catch (_) {}
      }
      if (document.body.classList.contains('hub-open') && hubTab === 'proj') renderHub();
      return rec;
    } catch (_) { return null; }
  }
  window.saveVisProjectRecord = saveVisProjectRecord;

  async function openProjectById(id) {
    const door = window.TFDoor
      ? await window.TFDoor.close('Opening project...', 'project.forgue')
      : { progress() {}, async open() {} };
    try {
      const p = await pio('readonly', s => s.get(id));
      const pFile = ((p && p.pn) ? String(p.pn).trim().slice(0, 28) : 'project') + '.forgue';
      if (p && (p.animMethod === 'vis' || (p.data && p.data.animMethod === 'vis'))) {
        if (window.TFVisualizer && typeof window.TFVisualizer.openProject === 'function') {
          door.progress(0.65, 'Preparing canvas...', 'visualizer.js');
          await window.TFVisualizer.openProject({
            id: p.id,
            name: p.pn || 'Video',
            visState: p.visState || p.data?.visState || null,
            aspect: visAspectFromDims(p.W, p.H),
            onSave: (vState, th, durSec, showToast) => saveVisProjectRecord(p.id, vState, th, durSec, !showToast),
            onClose: () => { if (document.body.classList.contains('hub-open')) renderHub(); },
          });
          if (window.TFDoor && typeof window.TFDoor.waitFrames === 'function') await window.TFDoor.waitFrames(2);
          await door.open({ label: 'Ready', file: pFile });
          return;
        }
      }
      if (!p || !p.data) {
        const bak = await pio('readonly', s => s.get(id + '__bak')).catch(() => null);
        if (bak && bak.data) {
          await loadProj(bak.data, id, door.progress);
          closeHub(true);
          if (window.TFDoor && typeof window.TFDoor.waitEditorReady === 'function') await window.TFDoor.waitEditorReady();
          await door.open({ label: 'Ready', file: pFile });
          toast('Project restored from backup');
          return;
        }
        await door.open({ immediate: true });
        return toast('Project not found');
      }
      try {
        await loadProj(p.data, p.id, door.progress);
        closeHub(true);
        if (window.TFDoor && typeof window.TFDoor.waitEditorReady === 'function') await window.TFDoor.waitEditorReady();
        await door.open({ label: 'Ready', file: pFile });
      } catch (openErr) {
        const bak = await pio('readonly', s => s.get(id + '__bak')).catch(() => null);
        if (bak && bak.data) {
          await loadProj(bak.data, id, door.progress);
          closeHub(true);
          if (window.TFDoor && typeof window.TFDoor.waitEditorReady === 'function') await window.TFDoor.waitEditorReady();
          await door.open({ label: 'Ready', file: pFile });
          toast('Project restored from backup');
          return;
        }
        throw openErr;
      }
    } catch (_) {
      await door.open({ immediate: true });
      toast('Could not open project');
    }
  }

  $('#hub-scroll').onclick = async e => {
    const mb = e.target.closest('[data-hcm]');
    if (mb) {
      e.stopPropagation();
      const raw = mb.dataset.hcm || '';
      const sep = raw.indexOf(':');
      openHubCardMenu(raw.slice(0, sep), raw.slice(sep + 1), mb);
      return;
    }
    const ob = e.target.closest('[data-hord]');
    if (ob) {
      e.stopPropagation();
      const [iStr, dStr] = ob.dataset.hord.split(':');
      const idx = +iStr, delta = +dStr, target = idx + delta;
      const list = sortItems(hubProjCache, 'custom', 1);
      if (target < 0 || target >= list.length) return;
      const base = Date.now();
      list.forEach((p, k) => { p.order = base + k * 10; });
      const tmp = list[idx].order;
      list[idx].order = list[target].order;
      list[target].order = tmp;
      try {
        await Promise.all(list.map(p => pio('readwrite', s => s.put(p))));
        renderHub();
      } catch (_) {}
      return;
    }
    const pc = e.target.closest('[data-hp]');
    if (pc) { openProjectById(pc.dataset.hp); return; }
    const mc = e.target.closest('[data-hm]');
    if (mc) { openMovieViewer(mc.dataset.hm); }
  };
  if (typeof window.TFBindHold === 'function') {
    window.TFBindHold($('#hub-scroll'), '.hcard[data-hp], .hcard[data-hm]', (card, anchor) => {
      if (card.dataset.hp) openHubCardMenu('proj', card.dataset.hp, anchor);
      else if (card.dataset.hm) openHubCardMenu('mov', card.dataset.hm, anchor);
    }, { ignore: 'button', anchorAtPointer: true, id: 'hcard' });
  }
  $('#hub-scroll').addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-hp], [data-hm]');
    if (!card || e.target.closest('button')) return;
    e.preventDefault();
    if (card.dataset.hp) openProjectById(card.dataset.hp);
    else if (card.dataset.hm) openMovieViewer(card.dataset.hm);
  });

  $('#hcpop').onclick = async e => {
    const b = e.target.closest('[data-hca]');
    if (!b || !activeHc) return;
    const act = b.dataset.hca;
    const sep = activeHc.indexOf(':');
    const kind = activeHc.slice(0, sep), id = activeHc.slice(sep + 1);
    $('#hcpop').classList.add('off');
    activeHc = null;
    try {
      if (kind === 'proj') {
        const p = await pio('readonly', s => s.get(id));
        if (!p) return;
        if (act === 'open') {
          await openProjectById(id);
        } else if (act === 'cfg') {
          openNpFlow('resize', id);
        } else if (act === 'rn') {
          openRn('custom', -1, async newName => {
            p.pn = newName;
            p.t = Date.now();
            if (p.data) p.data.pn = newName;
            await pio('readwrite', s => s.put(p));
            if (currentProjId === p.id) { cfg.pn = newName; if ($('#pname')) $('#pname').value = newName; }
            renderHub();
            toast('Project renamed');
          }, _t('Rename project'), p.pn || 'Animation');
        } else if (act === 'dup') {
          const nid = uid('p');
          const now = Date.now();
          const copyName = `${p.pn || _t('Project')} (${_t('copy')})`;
          const copy = {
            ...p,
            id: nid,
            pn: copyName,
            t: now,
            createdAt: now,
            order: now,
            data: p.data ? { ...p.data, pid: nid, pn: copyName } : null,
          };
          await pio('readwrite', s => s.put(copy));
          renderHub();
          toast('Project duplicated');
        } else if (act === 'exp') {
          await openProjectById(id);
          setTimeout(() => { if (p.animMethod !== 'vis') openExport(); }, 80);
        } else if (act === 'expf') {
          const baseName = String(p.pn || 'Animation').replace(/[^\w\-]+/g, '_') || 'Animation';
          let payload = p.data && typeof p.data === 'object' ? JSON.parse(JSON.stringify(p.data)) : null;
          if (!payload && p.visState) {
            payload = { format: 'toon-forge', v: 4, pid: p.id, pn: p.pn || 'Video', W: p.W || 1920, H: p.H || 1080, fps: p.fps || 30, animMethod: 'vis', visState: p.visState };
          }
          if (payload) {
            if (payload.animMethod === 'vis' && window.TFVisualizer && typeof window.TFVisualizer.packForgeVisState === 'function') {
              payload.visState = await window.TFVisualizer.packForgeVisState(payload.visState || p.visState);
            }
            const json = JSON.stringify(payload);
            if (window.TFStorage && typeof window.TFStorage.saveFile === 'function') {
              await window.TFStorage.saveFile(baseName + '.forgue', json, 'project');
            } else {
              const a = document.createElement('a');
              a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
              a.download = baseName + '.forgue';
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 1500);
            }
            toast('Project exported (.forgue)');
          }
        } else if (act === 'del') {
          const ok = await confirmDialog(_t('Delete project?'), _t('Delete "{name}"? This cannot be undone.', { name: p.pn || _t('Project') }), _t('Delete'));
          if (!ok) return;
          await pio('readwrite', s => s.delete(id));
          pio('readwrite', s => s.delete(id + '__bak')).catch(() => {});
          if (currentProjId === id) currentProjId = null;
          renderHub();
          toast('Project deleted');
        }
      } else {
        const m = await mio('readonly', s => s.get(id));
        if (!m) return;
        if (act === 'view') openMovieViewer(id);
        else if (act === 'dl') downloadMovie(m);
        else if (act === 'share') shareMovie(m);
        else if (act === 'del') {
          const ok = await confirmDialog(_t('Delete movie?'), _t('Remove "{name}" from Movies?', { name: m.name || m.filename }), _t('Delete'));
          if (!ok) return;
          await mio('readwrite', s => s.delete(id));
          renderHub();
          toast('Movie deleted');
        }
      }
    } catch (_) { toast('Action failed'); }
  };

  // ---- Sort & View Options Bottom Sheet ----
  const PROJ_SORTS = [
    { k: 'custom', ic: 'sort', lbl: 'Custom' },
    { k: 'created', ic: 'calendar', lbl: 'Date created' },
    { k: 'name', ic: 'az', lbl: 'Name' },
    { k: 'updated', ic: 'clock', lbl: 'Last modified' },
  ];
  const MOV_SORTS = [
    { k: 'name', ic: 'az', lbl: 'Name' },
    { k: 'created', ic: 'clock', lbl: 'Export date' },
  ];

  function renderSortSheet() {
    const isProj = hubTab === 'proj';
    $('#hs-det-lbl').textContent = _t(isProj ? 'Project details' : 'Movie details');
    $('#hs-det').checked = isProj ? cfg.hubProjDetails !== 0 : cfg.hubMovieDetails !== 0;
    const opts = isProj ? PROJ_SORTS : MOV_SORTS;
    const curSort = isProj ? (cfg.hubProjSort || 'updated') : (cfg.hubMovieSort || 'created');
    const curDir = isProj ? (cfg.hubProjDir === 1 ? 1 : -1) : (cfg.hubMovieDir === 1 ? 1 : -1);
    const seg = $('#hs-seg');
    seg.innerHTML = opts.map(o => {
      const l = _t(o.lbl);
      return `<button type="button" role="radio" aria-checked="${o.k === curSort}" class="${o.k === curSort ? 'on' : ''}" data-hss="${o.k}" title="${esc(l)}" aria-label="${esc(l)}" data-ic="${o.ic}"></button>`;
    }).join('');
    renderIcons(seg);
    const found = opts.find(o => o.k === curSort) || opts[0];
    let suffix = '';
    if (curSort === 'name') suffix = curDir === 1 ? ' (A → Z)' : ' (Z → A)';
    else if (curSort !== 'custom') suffix = _t(curDir === -1 ? ' (newest)' : ' (oldest)');
    $('#hs-cur').textContent = _t(found.lbl) + suffix;
  }
  $('#hub-opts-btn').onclick = () => {
    closePopovers();
    renderSortSheet();
    $('#hub-sort-sheet').classList.remove('off');
  };
  $('#hs-det').onchange = e => {
    if (hubTab === 'proj') cfg.hubProjDetails = e.target.checked ? 1 : 0;
    else cfg.hubMovieDetails = e.target.checked ? 1 : 0;
    saveCfg();
    renderHub();
  };
  $('#hs-seg').onclick = e => {
    const b = e.target.closest('[data-hss]');
    if (!b) return;
    const k = b.dataset.hss;
    if (hubTab === 'proj') {
      if (cfg.hubProjSort === k && k !== 'custom') cfg.hubProjDir = cfg.hubProjDir === 1 ? -1 : 1;
      else { cfg.hubProjSort = k; cfg.hubProjDir = k === 'name' ? 1 : -1; }
    } else {
      if (cfg.hubMovieSort === k) cfg.hubMovieDir = cfg.hubMovieDir === 1 ? -1 : 1;
      else { cfg.hubMovieSort = k; cfg.hubMovieDir = k === 'name' ? 1 : -1; }
    }
    saveCfg();
    renderSortSheet();
    renderHub();
  };

  // ---- Movie Viewer Modal ----
  let activeMovie = null;
  let activeMovieUrl = null;
  function closeMovieViewer() {
    $('#mview').classList.add('off');
    $('#mv-stage').innerHTML = '';
    if (activeMovieUrl) { URL.revokeObjectURL(activeMovieUrl); activeMovieUrl = null; }
    activeMovie = null;
  }
  window.closeMovieViewer = closeMovieViewer;
  $('#mv-x').onclick = closeMovieViewer;

  function downloadMovie(m) {
    if (!m || !m.blob) return toast('File unavailable');
    const fn = m.filename || ((m.name || 'animation') + '.' + (m.fmt || 'bin').toLowerCase());
    saveExport(fn, m.blob)
      .then(b => {
        if (b && b._tfPath && (b._tfSavedTo === 'documents' || b._tfSavedTo === 'external' || b._tfSavedTo === 'folder' || b._tfSavedTo === 'data')) {
          toast('Saved to {path}', { path: b._tfPath });
        } else if (b && b._tfSavedTo === 'share') {
          toast('Opened save/share menu');
        } else {
          toast('Download started');
        }
      })
      .catch(err => toast('Save failed: {msg}', { msg: (err && err.message) || tr('error') }));
  }
  async function shareMovie(m) {
    if (!m || !m.blob) return toast('File unavailable');
    const fn = m.filename || ((m.name || 'animation') + '.' + (m.fmt || 'bin').toLowerCase());
    if (window.TFStorage && typeof window.TFStorage.shareFile === 'function') {
      const res = await window.TFStorage.shareFile(fn, m.blob);
      if (res && res.ok) return;
      if (res && res.reason === 'cancelled') return;
      if (res && res.reason === 'unsupported') return toast('Sharing is not available in this browser');
      return toast('Could not share file');
    }
    if (!navigator.share) return toast('Sharing is not available in this browser');
    try {
      const file = new File([m.blob], fn, { type: m.mime || m.blob.type || 'application/octet-stream' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ title: m.name || 'Toon Forge', files: [file] });
      } else {
        toast('This browser cannot share this file type');
      }
    } catch (err) {
      if (err && err.name !== 'AbortError') toast('Could not share file');
    }
  }

  async function openMovieViewer(id) {
    try {
      const m = await mio('readonly', s => s.get(id));
      if (!m) return toast('Movie not found');
      closeMovieViewer();
      activeMovie = m;
      $('#mv-title').textContent = m.name || m.filename || _t('Movie');
      const st = $('#mv-stage');
      if (m.blob) {
        activeMovieUrl = URL.createObjectURL(m.blob);
        if (m.fmt === 'WEBM' || (m.mime && m.mime.startsWith('video/'))) {
          st.innerHTML = `<video src="${activeMovieUrl}" controls autoplay loop playsinline></video>`;
        } else if (m.fmt === 'GIF' || m.fmt === 'PNG' || (m.mime && m.mime.startsWith('image/'))) {
          st.innerHTML = `<img src="${activeMovieUrl}" alt="${esc(m.name || _t('Export'))}">`;
        } else {
          st.innerHTML = m.th ? `<img src="${m.th}" alt="${esc(m.name || _t('Export'))}">` : '';
        }
      } else if (m.th) {
        st.innerHTML = `<img src="${m.th}" alt="">`;
      }
      const dateStr = new Date(m.createdAt || Date.now()).toLocaleDateString();
      $('#mv-meta').textContent = `${m.fmt || 'FILE'} · ${m.W || 0}×${m.H || 0} · ${fmtDur(m.durSec || 0)} (${m.fps || 12} fps) · ${fmtBytes(m.size)} · ${dateStr}`;
      const canSh = !!(navigator.share && m.blob && (!navigator.canShare || (() => {
        try { return navigator.canShare({ files: [new File([m.blob], m.filename || 'a', { type: m.mime || 'application/octet-stream' })] }); } catch (_) { return false; }
      })()));
      $('#mv-share').hidden = !canSh;
      $('#mview').classList.remove('off');
    } catch (_) { toast('Could not open movie'); }
  }
  $('#mv-dl').onclick = () => { if (activeMovie) downloadMovie(activeMovie); };
  $('#mv-share').onclick = () => { if (activeMovie) shareMovie(activeMovie); };
  $('#mv-del').onclick = async () => {
    if (!activeMovie) return;
    const m = activeMovie;
    const ok = await confirmDialog(_t('Delete movie?'), _t('Remove "{name}" from Movies?', { name: m.name || m.filename }), _t('Delete'));
    if (!ok) return;
    await mio('readwrite', s => s.delete(m.id));
    closeMovieViewer();
    renderHub();
    toast('Movie deleted');
  };

  // ---- Canvas Size Presets & Picker (#szpick) ----
  const SIZE_PRESETS = [
    { name: 'YouTube (1080p)', w: 1920, h: 1080 },
    { name: 'YouTube (720p)', w: 1280, h: 720 },
    { name: 'Instagram (16×9)', w: 1080, h: 608 },
    { name: 'Instagram (1×1)', w: 1080, h: 1080 },
    { name: 'Instagram (4×5)', w: 1080, h: 1350 },
    { name: 'TikTok (1080p)', w: 1080, h: 1920 },
    { name: 'TikTok (720p)', w: 720, h: 1280 },
    { name: 'Classic (4×3)', w: 1024, h: 768 },
    { name: 'Spritemap (720×480)', w: 720, h: 480 },
    { name: 'Sprite (512×512)', w: 512, h: 512 },
    { name: 'Sprite (256×256)', w: 256, h: 256 },
  ];
  const sizeLabel = (w, h) => {
    const p = SIZE_PRESETS.find(x => x.w === w && x.h === h);
    return p ? _t(p.name) : `${w}×${h} px`;
  };

  // ---- Background Presets & New Project Flow (#np) ----
  const BG_PRESETS = [
    { pat: 'solid', color: '#ffffff', trans: false, label: 'White' },
    { pat: 'solid', color: '#000000', trans: false, label: 'Black' },
  ];

  let npDraft = { mode: 'new', projId: null, w: 1280, h: 720, fps: 12, bgPat: 'solid', bgc: '#ffffff', bgt: false, bgImg: '', bgImgEl: null, animMethod: 'fbf' };

  function loadDraftImg(url) {
    if (!url) { npDraft.bgImgEl = null; return Promise.resolve(); }
    return new Promise(ok => {
      const i = new Image();
      i.onload = () => { npDraft.bgImgEl = i; ok(); };
      i.onerror = () => { npDraft.bgImgEl = null; ok(); };
      i.src = url;
    });
  }

  function renderNpPreview() {
    const c = $('#np-bgcv');
    if (c) {
      drawCanvasBg(c.getContext('2d'), c.width, c.height, {
        pat: npDraft.bgPat, color: npDraft.bgc, trans: npDraft.bgt, img: npDraft.bgImgEl, opaque: false,
      });
    }
    const preset = BG_PRESETS.find(p => p.pat === npDraft.bgPat && (p.pat !== 'solid' || p.color.toLowerCase() === npDraft.bgc.toLowerCase()));
    let lbl = preset ? _t(preset.label) : '';
    if (!lbl) {
      if (npDraft.bgt || npDraft.bgPat === 'transparent') lbl = _t('Transparent');
      else if (npDraft.bgPat === 'image') lbl = _t('Custom image');
      else lbl = _t('Solid color · {hex}', { hex: String(npDraft.bgc || '#FFFFFF').toUpperCase() });
    }
    $('#np-bglbl').textContent = lbl;
    const isBwPreset = !npDraft.bgt && npDraft.bgPat === 'solid' && ['#ffffff', '#000000'].includes(String(npDraft.bgc || '').toLowerCase());
    $('#np-bg-pat').classList.toggle('on', isBwPreset);
    $('#np-bg-col').classList.toggle('on', !npDraft.bgt && npDraft.bgPat === 'solid' && !isBwPreset);
    $('#np-bg-img').classList.toggle('on', !npDraft.bgt && npDraft.bgPat === 'image');
    $('#np-bg-tr').classList.toggle('on', !!npDraft.bgt);
    $('#np-sz-val').textContent = sizeLabel(npDraft.w, npDraft.h);
    $('#np-fps-val').textContent = `${npDraft.fps} FPS`;
    $('#npw').value = npDraft.w;
    $('#nph').value = npDraft.h;
    ensureFpsOpt($('#npf'), npDraft.fps, false);
    const rBox = $('#np-ratios');
    if (rBox) {
      const curR = (npDraft.w || 1) / (npDraft.h || 1);
      const map = { '16:9': 16 / 9, '9:16': 9 / 16, '4:5': 4 / 5, '1:1': 1, '4:3': 4 / 3 };
      let matched = '';
      for (const [k, v] of Object.entries(map)) {
        if (Math.abs(curR - v) < 0.025) { matched = k; break; }
      }
      rBox.querySelectorAll('[data-ratio]').forEach(btn => {
        btn.classList.toggle('on', btn.dataset.ratio === (matched || 'custom'));
      });
    }
    const amBox = $('#np-am');
    if (amBox) {
      const am = npDraft.animMethod === 'kf' ? 'kf' : (npDraft.animMethod === 'vis' ? 'vis' : 'fbf');
      amBox.querySelectorAll('[data-npam]').forEach(btn => {
        const on = btn.dataset.npam === am;
        btn.classList.toggle('on', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      const hintEl = $('#np-am-hint');
      if (hintEl) {
        const hints = {
          fbf: 'Best for hand-drawn animation, expressive motion, and frame-by-frame effects.',
          kf: 'Best for rigging characters with parts, smooth tweens, and faster animation.',
          vis: 'Best for video editing, music visualizers, audio waves, and beat-synced cuts.',
        };
        hintEl.textContent = _t(hints[am] || hints.fbf);
      }
    }
    const hasName = $('#npn').value.trim().length > 0;
    $('#npc').disabled = !hasName;
  }

  async function openNpFlow(mode = 'new', projId = null) {
    npMode = mode === 'resize' ? 'resize' : 'new';
    let src = null;
    if (npMode === 'resize' && projId && projId !== currentProjId) {
      try {
        const rec = await pio('readonly', s => s.get(projId));
        if (rec && rec.data) src = rec.data;
      } catch (_) {}
    }
    if (npMode === 'resize' && src) {
      npDraft = {
        mode: 'resize', projId,
        w: src.W || 1280, h: src.H || 720, fps: src.fps || 12,
        bgPat: src.bgPat || 'solid', bgc: src.bgc || '#ffffff',
        bgt: !!(src.bgt || src.bgPat === 'transparent'),
        bgImg: src.bgImg || '', bgImgEl: null,
        animMethod: (src.animMethod === 'kf' || src.animMethod === 'fbf' || src.animMethod === 'vis') ? src.animMethod : (cfg.animMethod === 'kf' ? 'kf' : 'fbf'),
      };
      await loadDraftImg(npDraft.bgImg);
      $('#npn').value = src.pn || 'Animation';
    } else if (npMode === 'resize') {
      npDraft = {
        mode: 'resize', projId: currentProjId,
        w: W, h: H, fps: fps || 12,
        bgPat: cfg.bgPat || 'solid', bgc: cfg.bgc || '#ffffff',
        bgt: !!(cfg.bgt || cfg.bgPat === 'transparent'),
        bgImg: cfg.bgImg || '', bgImgEl: bgImgEl,
        animMethod: cfg.animMethod === 'kf' ? 'kf' : 'fbf',
      };
      $('#npn').value = cfg.pn || 'Animation';
    } else {
      npDraft = {
        mode: 'new', projId: null,
        w: 1280, h: 720, fps: 12,
        bgPat: 'solid', bgc: '#ffffff', bgt: false, bgImg: '', bgImgEl: null,
        animMethod: cfg.animMethod === 'kf' ? 'kf' : 'fbf',
      };
      $('#npn').value = '';
    }
    $('#npt').textContent = _t(npMode === 'resize' ? 'Project settings' : 'New project');
    $('#npc').textContent = _t(npMode === 'resize' ? 'SAVE CHANGES' : 'CREATE PROJECT');
    renderNpPreview();
    $('#np').classList.remove('off');
    if (npMode === 'new') setTimeout(() => $('#npn').focus(), 80);
  }
  window.__SMM_OPEN_NP = openNpFlow;

  $('#npn').oninput = () => { $('#npc').disabled = !$('#npn').value.trim().length; };
  $('#npn').addEventListener('keydown', e => { if (e.key === 'Enter' && !$('#npc').disabled) $('#npc').click(); });

  // Background preset sheet
  $('#np-bg-pat').onclick = () => {
    const grid = $('#bgpat-grid');
    grid.innerHTML = BG_PRESETS.map((p, i) => {
      const on = npDraft.bgPat === p.pat && (p.pat !== 'solid' || (!npDraft.bgt && npDraft.bgc.toLowerCase() === p.color.toLowerCase()));
      return `<button type="button" class="bgp-item${on ? ' on' : ''}" data-bgp="${i}"><canvas width="120" height="90"></canvas><span>${esc(_t(p.label))}</span></button>`;
    }).join('');
    grid.querySelectorAll('.bgp-item').forEach((el, i) => {
      const p = BG_PRESETS[i];
      const cv2 = el.querySelector('canvas');
      drawCanvasBg(cv2.getContext('2d'), cv2.width, cv2.height, { pat: p.pat, color: p.color, trans: p.trans, opaque: false });
    });
    $('#bgpat-sheet').classList.remove('off');
  };
  $('#bgpat-x').onclick = () => $('#bgpat-sheet').classList.add('off');
  $('#bgpat-grid').onclick = e => {
    const b = e.target.closest('[data-bgp]');
    if (!b) return;
    const p = BG_PRESETS[+b.dataset.bgp];
    if (!p) return;
    npDraft.bgPat = p.pat;
    npDraft.bgc = p.color;
    npDraft.bgt = p.trans;
    $('#bgpat-sheet').classList.add('off');
    renderNpPreview();
  };

  $('#np-bg-col').onclick = () => {
    openColorPicker({
      color: npDraft.bgc || '#ffffff',
      transparent: npDraft.bgt,
      allowTransparent: true,
      onApply: (hex, isTr) => {
        npDraft.bgt = isTr;
        if (isTr) { npDraft.bgPat = 'transparent'; }
        else { npDraft.bgc = hex; npDraft.bgPat = 'solid'; }
        renderNpPreview();
      },
    });
  };
  $('#np-bg-img').onclick = () => $('#bgfi').click();
  $('#bgfi').onchange = async e => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    try {
      const img = await loadC(f);
      const maxDim = 1600;
      const sc = Math.min(1, maxDim / Math.max(img.width, img.height));
      const c = mkc(Math.max(1, Math.round(img.width * sc)), Math.max(1, Math.round(img.height * sc)));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      const url = c.toDataURL('image/jpeg', 0.88);
      npDraft.bgImg = url;
      npDraft.bgPat = 'image';
      npDraft.bgt = false;
      await loadDraftImg(url);
      renderNpPreview();
    } catch (_) { toast('Could not load that image'); }
  };
  $('#np-bg-tr').onclick = () => {
    npDraft.bgt = !npDraft.bgt;
    if (npDraft.bgt) npDraft.bgPat = 'transparent';
    else if (npDraft.bgPat === 'transparent') npDraft.bgPat = 'solid';
    renderNpPreview();
  };
  if ($('#np-ratios')) {
    const RATIO_DIMS = {
      '16:9': [1920, 1080],
      '9:16': [1080, 1920],
      '4:5': [1080, 1350],
      '1:1': [1080, 1080],
      '4:3': [1440, 1080],
    };
    $('#np-ratios').onclick = e => {
      const b = e.target.closest('[data-ratio]');
      if (!b) return;
      const key = b.dataset.ratio;
      if (key === 'custom') {
        $('#np-open-sz')?.click();
        return;
      }
      const dims = RATIO_DIMS[key];
      if (!dims) return;
      npDraft.w = dims[0];
      npDraft.h = dims[1];
      renderNpPreview();
    };
  }
  if ($('#np-am')) {
    $('#np-am').onclick = e => {
      const b = e.target.closest('[data-npam]');
      if (!b) return;
      const m = b.dataset.npam;
      npDraft.animMethod = m === 'kf' ? 'kf' : (m === 'vis' ? 'vis' : 'fbf');
      renderNpPreview();
    };
  }

  // Submit New / Edit Project
  $('#npc').onclick = async () => {
    const newName = $('#npn').value.trim();
    if (!newName) return;
    const w = Math.max(64, Math.min(4096, Math.round(npDraft.w || 1280)));
    const h = Math.max(64, Math.min(4096, Math.round(npDraft.h || 720)));
    const newFps = Math.max(1, Math.min(60, Math.round(npDraft.fps || 12)));
    const isHub = document.body.classList.contains('hub-open');

    if (npDraft.mode === 'resize' && npDraft.projId && (isHub || npDraft.projId !== currentProjId)) {
      try {
        const rec = await pio('readonly', s => s.get(npDraft.projId));
        if (rec && rec.data) {
          const dx = (w - (rec.data.W || w)) / 2;
          const dy = (h - (rec.data.H || h)) / 2;
          if (dx || dy) {
            (rec.data.layers || []).forEach(l => (l.f || []).forEach(f => { if (f && !f.pv) { f.x += dx; f.y += dy; } }));
          }
          rec.data.W = w; rec.data.H = h; rec.data.fps = newFps; rec.data.pn = newName;
          rec.data.bgPat = npDraft.bgPat; rec.data.bgc = npDraft.bgc;
          rec.data.bgt = npDraft.bgt ? 1 : 0; rec.data.bgImg = npDraft.bgPat === 'image' ? npDraft.bgImg : '';
          rec.data.animMethod = npDraft.animMethod === 'kf' ? 'kf' : (npDraft.animMethod === 'vis' ? 'vis' : 'fbf');
          rec.animMethod = rec.data.animMethod;
          if (rec.data.animMethod === 'vis' && rec.data.visState) {
            rec.data.visState.name = newName;
            rec.data.visState.aspect = visAspectFromDims(w, h);
            rec.visState = rec.data.visState;
          }
          rec.pn = newName; rec.W = w; rec.H = h; rec.fps = newFps;
          rec.durSec = rec.data.animMethod === 'vis' ? (rec.durSec || 16) : (rec.frames || 1) / newFps;
          rec.trans = rec.data.animMethod === 'vis' ? false : !!npDraft.bgt;
          rec.t = Date.now();
          if (!(rec.data.layers || []).length) {
            const sc = Math.min(1, 360 / w);
            const tc = mkc(Math.max(16, Math.round(w * sc)), Math.max(16, Math.round(h * sc)));
            drawCanvasBg(tc.getContext('2d'), tc.width, tc.height, { pat: npDraft.bgPat, color: npDraft.bgc, trans: npDraft.bgt, img: npDraft.bgImgEl, opaque: false });
            rec.th = tc.toDataURL('image/png');
          }
          await pio('readwrite', s => s.put(rec));
          $('#np').classList.add('off');
          renderHub();
          toast('Project updated');
          return;
        }
      } catch (_) {}
    }

    if (npDraft.mode === 'resize') {
      const dx = (w - W) / 2, dy = (h - H) / 2;
      if (dx || dy) {
        snap(0);
        layers.forEach(l => l.f.forEach(f => { if (!f.pv) { f.x += dx; f.y += dy; } }));
      }
      fps = newFps;
      cfg.pn = newName;
      cfg.bgPat = npDraft.bgPat;
      cfg.bgc = npDraft.bgc;
      cfg.bgt = npDraft.bgt ? 1 : 0;
      await setBgImg(npDraft.bgPat === 'image' ? npDraft.bgImg : '');
      setCanvas(w, h);
      dirty++;
      const nextAm = npDraft.animMethod === 'kf' ? 'kf' : 'fbf';
      if (nextAm !== cfg.animMethod && typeof setAnimMethod === 'function') {
        setAnimMethod(nextAm, true);
      } else {
        cfg.animMethod = nextAm;
        applyCfg(); syncCfg(); ui();
      }
      if (!layers.length && typeof window.ensureFbfStarterLayer === 'function') {
        window.ensureFbfStarterLayer(true, false);
      }
      thumbs();
      await pjPut(true);
      $('#np').classList.add('off');
      toast('Project updated ({w}×{h} · {fps} fps)', { w, h, fps: newFps });
    } else {
      if (npDraft.animMethod === 'vis') {
        const pid = uid('p');
        const asp = visAspectFromDims(w, h);
        const bgCol = (!npDraft.bgt && npDraft.bgPat === 'solid' && npDraft.bgc) ? npDraft.bgc : '#ffffff';
        const initState = window.TFVisualizer && typeof window.TFVisualizer.createInitialState === 'function'
          ? window.TFVisualizer.createInitialState(newName, asp, { bgColor: bgCol })
          : { name: newName, aspect: asp, bpm: 120, beatZoom: 0, bgColor: bgCol, camKf: [], layers: [] };
        await saveVisProjectRecord(pid, initState, '', 16, false);
        $('#np').classList.add('off');
        $('#set').classList.add('off');
        if (window.TFVisualizer && typeof window.TFVisualizer.openProject === 'function') {
          window.TFVisualizer.openProject({
            id: pid,
            name: newName,
            visState: initState,
            aspect: asp,
            isNew: true,
            onSave: (vState, th, durSec, showToast) => saveVisProjectRecord(pid, vState, th, durSec, !showToast),
            onClose: () => { if (document.body.classList.contains('hub-open')) renderHub(); },
          });
        }
        return;
      }
      if (!isHub && !E && (layers.length || syms.length || currentProjId)) await pjPut(true);
      stopPlay();
      currentProjId = uid('p');
      const initAm = npDraft.animMethod === 'kf' ? 'kf' : 'fbf';
      const initFrames = initAm === 'kf' ? Math.min(120, Math.max(36, Math.round(newFps * 3))) : 1;
      syms = []; folders = []; lfolders = []; layers = [];
      frames = initFrames; durs = Array(initFrames).fill(1); fk = Array(initFrames).fill(0); an = [];
      cur = 0; sel = -1; hist = []; redo = []; E = null; dirty = 1; lastCardsKey = '';
      if (window.CAM) window.CAM.kf = {};
      if (window.__TF_AUDIO && typeof window.__TF_AUDIO.reset === 'function') window.__TF_AUDIO.reset();
      if (window.__TF_DRAW && typeof window.__TF_DRAW.clearMask === 'function') window.__TF_DRAW.clearMask(false);
      if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
      fps = newFps;
      cfg.pn = newName;
      cfg.bgPat = npDraft.bgPat;
      cfg.bgc = npDraft.bgc;
      cfg.bgt = npDraft.bgt ? 1 : 0;
      await setBgImg(npDraft.bgPat === 'image' ? npDraft.bgImg : '');
      document.body.classList.remove('ed');
      setCanvas(w, h);
      if (typeof setAnimMethod === 'function') setAnimMethod(initAm, true);
      else { cfg.animMethod = initAm; applyCfg(); syncCfg(); ui(); }
      if (typeof window.ensureFbfStarterLayer === 'function') {
        window.ensureFbfStarterLayer(true, true);
      }
      sg(); thumbs();
      await pjPut(true);
      $('#np').classList.add('off');
      $('#set').classList.add('off');
      closeHub();
    }
  };

  // Size Picker interactions
  let szLocked = false, szRatio = 16 / 9;
  function renderSizeList() {
    const w = +$('#sz-w').value || npDraft.w;
    const h = +$('#sz-h').value || npDraft.h;
    const list = $('#sz-list');
    list.innerHTML = SIZE_PRESETS.map((p, i) => {
      const on = p.w === w && p.h === h;
      return `<button type="button" class="sz-item${on ? ' on' : ''}" data-szp="${i}">` +
        `<span class="sz-item-t"><b>${esc(_t(p.name))}</b><small>${p.w} × ${p.h} px</small></span>` +
        `<span class="sz-chk" data-ic="check"></span>` +
        `</button>`;
    }).join('');
    renderIcons(list);
  }
  function syncSzLock() {
    const b = $('#sz-lock');
    b.classList.toggle('on', szLocked);
    b.dataset.ic = szLocked ? 'link' : 'unlink';
    b.innerHTML = icHTML(b.dataset.ic);
  }
  $('#np-open-sz').onclick = () => {
    $('#sz-w').value = npDraft.w;
    $('#sz-h').value = npDraft.h;
    szRatio = npDraft.w / Math.max(1, npDraft.h);
    syncSzLock();
    renderSizeList();
    $('#szpick').classList.remove('off');
  };
  $('#sz-w').oninput = () => {
    const w = Math.max(1, +$('#sz-w').value || 1);
    if (szLocked) $('#sz-h').value = Math.max(64, Math.min(4096, Math.round(w / szRatio)));
    renderSizeList();
  };
  $('#sz-h').oninput = () => {
    const h = Math.max(1, +$('#sz-h').value || 1);
    if (szLocked) $('#sz-w').value = Math.max(64, Math.min(4096, Math.round(h * szRatio)));
    renderSizeList();
  };
  $('#sz-lock').onclick = () => {
    szLocked = !szLocked;
    if (szLocked) szRatio = Math.max(1, +$('#sz-w').value || 1) / Math.max(1, +$('#sz-h').value || 1);
    syncSzLock();
  };
  $('#sz-swap').onclick = () => {
    const tw = $('#sz-w').value;
    $('#sz-w').value = $('#sz-h').value;
    $('#sz-h').value = tw;
    szRatio = Math.max(1, +$('#sz-w').value || 1) / Math.max(1, +$('#sz-h').value || 1);
    renderSizeList();
  };
  $('#sz-list').onclick = e => {
    const b = e.target.closest('[data-szp]');
    if (!b) return;
    const p = SIZE_PRESETS[+b.dataset.szp];
    if (!p) return;
    $('#sz-w').value = p.w;
    $('#sz-h').value = p.h;
    szRatio = p.w / p.h;
    renderSizeList();
  };
  $('#sz-back').onclick = () => {
    npDraft.w = Math.max(64, Math.min(4096, Math.round(+$('#sz-w').value || npDraft.w)));
    npDraft.h = Math.max(64, Math.min(4096, Math.round(+$('#sz-h').value || npDraft.h)));
    $('#szpick').classList.add('off');
    renderNpPreview();
  };

  // ---- FPS Picker with Live Bouncing Ball (#fpspick) ----
  const FPS_ROW_H = 52;
  let fpsRaf = 0, fpsLastStep = 0, fpsPhase = 0, fpsVal = 12, fpsBuilt = false;
  function buildFpsWheel() {
    if (fpsBuilt) return;
    fpsBuilt = true;
    const wh = $('#fps-wheel');
    let html = '';
    for (let i = 1; i <= 60; i++) {
      html += `<button type="button" class="fps-opt" role="option" data-fv="${i}">${i}</button>`;
    }
    wh.innerHTML = html;
    wh.addEventListener('scroll', () => {
      const idx = Math.max(1, Math.min(60, Math.round(wh.scrollTop / FPS_ROW_H) + 1));
      if (idx !== fpsVal) setFpsVal(idx, false);
    }, { passive: true });
    wh.onclick = e => {
      const b = e.target.closest('[data-fv]');
      if (!b) return;
      const v = +b.dataset.fv;
      setFpsVal(v, true);
    };
  }
  function setFpsVal(v, scroll) {
    fpsVal = Math.max(1, Math.min(60, v));
    $('#fps-desc').textContent = fpsVal === 1
      ? _t('You need 1 frame to make 1 second')
      : _t('You need {n} frames to make 1 second', { n: fpsVal });
    const wh = $('#fps-wheel');
    wh.querySelectorAll('.fps-opt').forEach(el => {
      const on = +el.dataset.fv === fpsVal;
      el.classList.toggle('on', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (scroll) wh.scrollTo({ top: (fpsVal - 1) * FPS_ROW_H, behavior: 'smooth' });
  }
  // Original calibrated timing dial (140 deg arc, 15 ticks, rotating 4-point sprocket, 2 ghost trails, hinged diamond bob)
  function drawTimingDial(phase) {
    const c = $('#fps-cv');
    if (!c) return;
    const g = c.getContext('2d');
    const cw = c.width, ch = c.height;
    g.clearRect(0, 0, cw, ch);
    const isLight = document.documentElement.dataset.theme === 'light';
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--c1').trim() || '#ff4d6d';
    const ink = isLight ? 'rgba(20,20,24,0.88)' : 'rgba(244,244,246,0.92)';
    const mut = isLight ? 'rgba(20,20,24,0.28)' : 'rgba(244,244,246,0.28)';
    const arcBg = isLight ? 'rgba(20,20,24,0.12)' : 'rgba(244,244,246,0.12)';
    const ghostCol = isLight ? 'rgba(15,140,129,0.34)' : 'rgba(34,184,166,0.36)';

    const px = cw / 2;
    const py = 54;
    const rad = Math.min(cw * 0.42, ch - 82);
    const halfSpan = (70 * Math.PI) / 180; // 140 deg total
    const baseAngle = Math.PI / 2;

    g.save();
    g.lineCap = 'round';
    g.lineJoin = 'round';

    // Outer calibrated 140 deg arc track
    g.strokeStyle = arcBg;
    g.lineWidth = 3;
    g.beginPath();
    g.arc(px, py, rad, baseAngle - halfSpan, baseAngle + halfSpan);
    g.stroke();

    // 15 graduated ticks
    const tickCount = 15;
    for (let i = 0; i < tickCount; i++) {
      const f = i / (tickCount - 1);
      const a = baseAngle - halfSpan + f * halfSpan * 2;
      const major = i % 7 === 0;
      const mid = i % 2 === 0;
      const len = major ? 15 : mid ? 10 : 6;
      g.strokeStyle = major ? accent : mut;
      g.lineWidth = major ? 2.4 : 1.5;
      g.beginPath();
      g.moveTo(px + Math.cos(a) * (rad - len), py + Math.sin(a) * (rad - len));
      g.lineTo(px + Math.cos(a) * (rad + 2), py + Math.sin(a) * (rad + 2));
      g.stroke();
    }

    const angleAt = ph => baseAngle + Math.sin(ph * Math.PI * 2) * halfSpan;
    const drawBob = (a, color, alpha, hollow) => {
      const bx = px + Math.cos(a) * rad;
      const by = py + Math.sin(a) * rad;
      g.save();
      g.globalAlpha = alpha;
      g.strokeStyle = color;
      g.lineWidth = hollow ? 1.8 : 2.6;
      g.beginPath();
      g.moveTo(px + Math.cos(a) * 14, py + Math.sin(a) * 14);
      g.lineTo(bx - Math.cos(a) * 12, by - Math.sin(a) * 12);
      g.stroke();
      g.translate(bx, by);
      g.rotate(a - baseAngle);
      g.beginPath();
      g.moveTo(0, -14);
      g.lineTo(10, 0);
      g.lineTo(0, 14);
      g.lineTo(-10, 0);
      g.closePath();
      if (hollow) {
        g.strokeStyle = color;
        g.lineWidth = 2;
        g.stroke();
      } else {
        g.fillStyle = accent;
        g.fill();
        g.strokeStyle = ink;
        g.lineWidth = 2;
        g.stroke();
        g.beginPath();
        g.arc(0, 0, 3.6, 0, Math.PI * 2);
        g.fillStyle = isLight ? '#ffffff' : '#1d1d1f';
        g.fill();
      }
      g.restore();
    };

    // 2 onion-skin ghost trails stepped by current FPS
    const dtPhase = 1 / Math.max(1, fpsVal);
    drawBob(angleAt(phase - dtPhase * 2), ghostCol, 0.45, true);
    drawBob(angleAt(phase - dtPhase), ghostCol, 0.78, true);

    // Active pendulum arm & hinged diamond bob
    const curA = angleAt(phase);
    drawBob(curA, ink, 1, false);

    // Rotating 4-point sprocket at pivot
    g.save();
    g.translate(px, py);
    g.rotate(phase * Math.PI * 2);
    g.fillStyle = isLight ? '#ffffff' : '#1d1d1f';
    g.strokeStyle = ink;
    g.lineWidth = 2.2;
    g.beginPath();
    g.arc(0, 0, 11, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = accent;
    for (let k = 0; k < 4; k++) {
      const sa = (k * Math.PI) / 2;
      g.beginPath();
      g.arc(Math.cos(sa) * 11, Math.sin(sa) * 11, 2.8, 0, Math.PI * 2);
      g.fill();
    }
    g.beginPath();
    g.arc(0, 0, 4, 0, Math.PI * 2);
    g.strokeStyle = accent;
    g.lineWidth = 2;
    g.stroke();
    g.restore();

    // Subtle readout
    g.fillStyle = mut;
    g.font = '600 12px "JetBrains Mono", ui-monospace, monospace';
    g.textAlign = 'center';
    g.fillText(`${fpsVal} FPS`, px, py - 24);
    g.restore();
  }
  function startFpsAnim() {
    stopFpsAnim();
    fpsLastStep = performance.now();
    drawTimingDial(fpsPhase);
    const loop = now => {
      const interval = 1000 / Math.max(1, fpsVal);
      if (now - fpsLastStep >= interval) {
        const steps = Math.max(1, Math.min(4, Math.floor((now - fpsLastStep) / interval)));
        fpsLastStep += steps * interval;
        fpsPhase = (fpsPhase + steps / Math.max(1, fpsVal)) % 1;
        drawTimingDial(fpsPhase);
      }
      fpsRaf = requestAnimationFrame(loop);
    };
    fpsRaf = requestAnimationFrame(loop);
  }
  function stopFpsAnim() {
    if (fpsRaf) { cancelAnimationFrame(fpsRaf); fpsRaf = 0; }
  }
  window.stopFpsAnim = stopFpsAnim;

  $('#np-open-fps').onclick = () => {
    buildFpsWheel();
    fpsVal = Math.max(1, Math.min(60, npDraft.fps || 12));
    setFpsVal(fpsVal, false);
    $('#fpspick').classList.remove('off');
    requestAnimationFrame(() => {
      $('#fps-wheel').scrollTop = (fpsVal - 1) * FPS_ROW_H;
      startFpsAnim();
    });
  };
  $('#fps-back').onclick = () => {
    stopFpsAnim();
    npDraft.fps = fpsVal;
    $('#fpspick').classList.add('off');
    renderNpPreview();
  };

  // ---- HSV Color Wheel Picker (#cpick) ----
  function hsvToRgb(h, s, v) {
    h = ((h % 360) + 360) % 360;
    const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
  }
  function hsvToHex(h, s, v) {
    return '#' + hsvToRgb(h, s, v).map(n => n.toString(16).padStart(2, '0')).join('');
  }
  function hexToHsv(hex) {
    const clean = String(hex || '#ffffff').trim().replace(/^#/, '');
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean.padEnd(6, '0').slice(0, 6);
    const r = (parseInt(full.slice(0, 2), 16) || 0) / 255;
    const g = (parseInt(full.slice(2, 4), 16) || 0) / 255;
    const b = (parseInt(full.slice(4, 6), 16) || 0) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    let h = 0;
    if (d > 1e-6) {
      if (mx === r) h = 60 * (((g - b) / d) % 6);
      else if (mx === g) h = 60 * ((b - r) / d + 2);
      else h = 60 * ((r - g) / d + 4);
    }
    if (h < 0) h += 360;
    return [h, mx > 1e-6 ? d / mx : 0, mx];
  }

  let cpState = { h: 0, s: 0, v: 1, trans: false, allowTrans: true, drag: null, onApply: null };
  let _ringCanvas = null;
  function getWheelGeo(size) {
    const cx0 = size / 2, cy0 = size / 2;
    const rOut = size * 0.47, rIn = size * 0.36;
    const sqHalf = Math.floor(rIn * 0.68);
    return { cx0, cy0, rOut, rIn, sqHalf, sqX: cx0 - sqHalf, sqY: cy0 - sqHalf, sqS: sqHalf * 2 };
  }
  function getHueRing(size) {
    if (_ringCanvas && _ringCanvas.width === size) return _ringCanvas;
    const c = mkc(size, size), g = c.getContext('2d');
    const { cx0, cy0, rOut, rIn } = getWheelGeo(size);
    const mid = (rOut + rIn) / 2;
    const thick = rOut - rIn;
    g.lineWidth = thick;
    for (let deg = 0; deg < 360; deg++) {
      const a0 = (deg - 90.8) * Math.PI / 180;
      const a1 = (deg - 88.8) * Math.PI / 180;
      g.strokeStyle = `hsl(${deg},100%,50%)`;
      g.beginPath();
      g.arc(cx0, cy0, mid, a0, a1);
      g.stroke();
    }
    g.strokeStyle = 'rgba(128,128,128,0.4)';
    g.lineWidth = 2;
    g.beginPath(); g.arc(cx0, cy0, rOut, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(cx0, cy0, rIn, 0, Math.PI * 2); g.stroke();
    _ringCanvas = c;
    return c;
  }
  function drawColorWheel() {
    const c = $('#cp-cv');
    if (!c) return;
    const sz = c.width;
    const g = c.getContext('2d');
    const { cx0, cy0, rOut, rIn, sqX, sqY, sqS } = getWheelGeo(sz);
    g.clearRect(0, 0, sz, sz);
    g.drawImage(getHueRing(sz), 0, 0);

    // Hue marker line
    const ha = (cpState.h - 90) * Math.PI / 180;
    g.save();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(cx0 + Math.cos(ha) * (rIn - 2), cy0 + Math.sin(ha) * (rIn - 2));
    g.lineTo(cx0 + Math.cos(ha) * (rOut + 2), cy0 + Math.sin(ha) * (rOut + 2));
    g.stroke();
    g.strokeStyle = '#141416';
    g.lineWidth = 2.5;
    g.stroke();
    g.restore();

    // SV square
    const pure = hsvToHex(cpState.h, 1, 1);
    g.fillStyle = pure;
    g.fillRect(sqX, sqY, sqS, sqS);
    const gw = g.createLinearGradient(sqX, 0, sqX + sqS, 0);
    gw.addColorStop(0, '#ffffff');
    gw.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gw;
    g.fillRect(sqX, sqY, sqS, sqS);
    const gb = g.createLinearGradient(0, sqY, 0, sqY + sqS);
    gb.addColorStop(0, 'rgba(0,0,0,0)');
    gb.addColorStop(1, '#000000');
    g.fillStyle = gb;
    g.fillRect(sqX, sqY, sqS, sqS);
    g.strokeStyle = 'rgba(128,128,128,0.5)';
    g.lineWidth = 2;
    g.strokeRect(sqX, sqY, sqS, sqS);

    // SV thumb
    const tx = sqX + cpState.s * sqS;
    const ty = sqY + (1 - cpState.v) * sqS;
    const hex = hsvToHex(cpState.h, cpState.s, cpState.v);
    g.save();
    g.beginPath(); g.arc(tx, ty, 15, 0, Math.PI * 2);
    g.fillStyle = hex; g.fill();
    g.lineWidth = 5; g.strokeStyle = '#ffffff'; g.stroke();
    g.lineWidth = 2; g.strokeStyle = 'rgba(0,0,0,0.55)'; g.stroke();
    g.restore();

    // Sync swatch & hex input
    const sw = $('#cp-swatch');
    sw.classList.toggle('is-tr', cpState.trans);
    sw.style.setProperty('--sw-col', hex);
    const hi = $('#cp-hex');
    if (document.activeElement !== hi) hi.value = hex.toUpperCase();
    $('#cp-tr').hidden = !cpState.allowTrans;
    $('#cp-tr').classList.toggle('on', cpState.trans);
  }
  function cpHit(e, start) {
    const c = $('#cp-cv');
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) * (c.width / Math.max(1, r.width));
    const y = (e.clientY - r.top) * (c.height / Math.max(1, r.height));
    const { cx0, cy0, rIn, sqX, sqY, sqS } = getWheelGeo(c.width);
    if (start) {
      if (x >= sqX - 10 && x <= sqX + sqS + 10 && y >= sqY - 10 && y <= sqY + sqS + 10) cpState.drag = 'sv';
      else if (Math.hypot(x - cx0, y - cy0) >= rIn - 16) cpState.drag = 'h';
      else cpState.drag = null;
    }
    if (cpState.drag === 'h') {
      let deg = Math.atan2(y - cy0, x - cx0) * 180 / Math.PI + 90;
      if (deg < 0) deg += 360;
      cpState.h = deg;
      cpState.trans = false;
      drawColorWheel();
    } else if (cpState.drag === 'sv') {
      cpState.s = Math.max(0, Math.min(1, (x - sqX) / sqS));
      cpState.v = Math.max(0, Math.min(1, 1 - (y - sqY) / sqS));
      cpState.trans = false;
      drawColorWheel();
    }
  }
  $('#cp-cv').addEventListener('pointerdown', e => {
    e.preventDefault();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
    cpHit(e, true);
  });
  $('#cp-cv').addEventListener('pointermove', e => { if (cpState.drag) cpHit(e, false); });
  const cpUp = () => { cpState.drag = null; };
  $('#cp-cv').addEventListener('pointerup', cpUp);
  $('#cp-cv').addEventListener('pointercancel', cpUp);
  $('#cp-hex').oninput = e => {
    const raw = e.target.value.trim();
    if (/^#?[0-9a-fA-F]{6}$/.test(raw)) {
      const hex = raw.startsWith('#') ? raw : '#' + raw;
      const [h, s, v] = hexToHsv(hex);
      cpState.h = h; cpState.s = s; cpState.v = v; cpState.trans = false;
      drawColorWheel();
    }
  };
  $('#cp-tr').onclick = () => { cpState.trans = !cpState.trans; drawColorWheel(); };
  $('#cp-x').onclick = () => $('#cpick').classList.add('off');
  $('#cp-ok').onclick = () => {
    const hex = hsvToHex(cpState.h, cpState.s, cpState.v);
    const cb = cpState.onApply;
    const isTr = cpState.allowTrans && cpState.trans;
    $('#cpick').classList.add('off');
    if (cb) cb(hex, isTr);
  };
  function openColorPicker(opts = {}) {
    const [h, s, v] = hexToHsv(opts.color || '#ffffff');
    cpState.h = h; cpState.s = s; cpState.v = v;
    cpState.allowTrans = opts.allowTransparent !== false;
    cpState.trans = cpState.allowTrans && !!opts.transparent;
    cpState.drag = null;
    cpState.onApply = opts.onApply || null;
    drawColorWheel();
    $('#cpick').classList.remove('off');
  }
  window.openColorPicker = openColorPicker;

  // ---- Appearance Screen (#appview) ----
  const AV_ACCENTS = [
    { hex: '#e5486d', name: 'Rose' },
    { hex: '#dc2646', name: 'Crimson' },
    { hex: '#ea713b', name: 'Apricot' },
    { hex: '#e29a21', name: 'Amber' },
    { hex: '#65a34e', name: 'Sage' },
    { hex: '#1fa878', name: 'Emerald' },
    { hex: '#199fa8', name: 'Teal' },
    { hex: '#2b82e8', name: 'Azure' },
    { hex: '#5c66e6', name: 'Indigo' },
    { hex: '#8b5cf6', name: 'Iris' },
    { hex: '#c64ba8', name: 'Plum' },
  ];
  function applyAccentHex(hex) {
    const [h, s, v] = hexToHsv(hex);
    cfg.rainbowAcc = 0;
    cfg.c1 = hex;
    cfg.c2 = hsvToHex(h, Math.max(0, s * 0.78), Math.min(1, v + 0.1));
    cfg.c4 = hsvToHex(h, Math.min(1, s * 1.05), Math.max(0.25, v * 0.88));
    applyCfg();
    syncCfg();
    syncAppearanceUI();
  }
  const accState = { open: false, h: 350, s: 0.7, v: 1, anchor: null, targetInput: null, onPick: null, onDone: null, isAccent: true };
  function syncSurfaceUI() {
    const baseHex = String(cfg.base || '').toLowerCase();
    const bDot = $('#av-bg-dot');
    const bTxt = $('#av-bg-hex');
    if (bDot) bDot.style.background = baseHex || 'var(--bg)';
    if (bTxt) {
      const defBg = document.documentElement.dataset.theme === 'light' ? '#F2F3F6' : (document.documentElement.dataset.theme === 'black' ? '#000000' : '#242427');
      bTxt.textContent = baseHex ? baseHex.toUpperCase() : defBg;
    }
    const panelHex = String(cfg.panel || '').toLowerCase();
    const pDot = $('#av-panel-dot');
    const pTxt = $('#av-panel-hex');
    if (pDot) pDot.style.background = panelHex || 'var(--p1)';
    if (pTxt) {
      const defP = document.documentElement.dataset.theme === 'light' ? '#FFFFFF' : (document.documentElement.dataset.theme === 'black' ? '#050506' : '#1D1D1F');
      pTxt.textContent = panelHex ? panelHex.toUpperCase() : defP;
    }
    const foldHex = String(cfg.c3 || '#2d9b8f').toLowerCase();
    const fDot = $('#av-fold-dot');
    const fTxt = $('#av-fold-hex');
    if (fDot) fDot.style.background = foldHex;
    if (fTxt) fTxt.textContent = foldHex.toUpperCase();
    const rst = $('#av-surf-reset');
    if (rst) {
      const defB = document.documentElement.dataset.theme === 'light' ? '#eaeaea' : '#141414';
      const defP = document.documentElement.dataset.theme === 'light' ? '#ffffff' : '#1f1f1f';
      const isDefault = (!baseHex || baseHex === defB) && (!panelHex || panelHex === defP) && foldHex === '#2d9b8f';
      rst.hidden = isDefault;
    }
  }
  function syncAppearanceUI() {
    const rawM = cfg.m || 'gray';
    const curM = rawM === 'dark' ? 'black' : (rawM === 'auto' ? (document.documentElement.dataset.theme === 'light' ? 'light' : 'black') : rawM);
    $$('#av-modes [data-avm]').forEach(b => b.classList.toggle('on', b.dataset.avm === curM));
    const cusPanel = $('#av-custom-panel');
    if (cusPanel) cusPanel.hidden = curM !== 'custom';
    const isRbAcc = !!cfg.rainbowAcc;
    const rbAccChk = $('#av-rainbow-acc');
    if (rbAccChk) rbAccChk.checked = isRbAcc;
    const curHex = String(cfg.c1 || '#e5486d').toLowerCase();
    const isPreset = AV_ACCENTS.some(a => a.hex === curHex);
    const wrap = $('#av-accents');
    if (accState.open && wrap.children.length === AV_ACCENTS.length + 1) {
      wrap.querySelectorAll('[data-avc]').forEach(b => {
        const v = b.dataset.avc;
        if (v === 'custom') {
          const showCus = !isRbAcc && !isPreset;
          b.style.background = showCus ? curHex : '';
          const want = showCus ? '1' : '0';
          if (b.dataset.ck !== want) {
            b.dataset.ck = want;
            b.innerHTML = `<span class="${showCus ? 'av-sw-chk' : ''}" data-ic="${showCus ? 'check' : 'plus'}"></span>`;
            renderIcons(b);
          }
        } else {
          const want = !isRbAcc && curHex === v ? '1' : '0';
          if (b.dataset.ck !== want) {
            b.dataset.ck = want;
            b.innerHTML = want === '1' ? `<span class="av-sw-chk" data-ic="check"></span>` : '';
            if (want === '1') renderIcons(b);
          }
        }
      });
      syncSurfaceUI();
      return;
    }
    const showCus = !isRbAcc && !isPreset;
    wrap.innerHTML = AV_ACCENTS.map(a => {
      const nm = _t(a.name);
      const ck = !isRbAcc && curHex === a.hex;
      return `<button type="button" class="av-sw" data-avc="${a.hex}" data-ck="${ck ? '1' : '0'}" style="background:${a.hex}" aria-label="${esc(nm)}" title="${esc(nm)}">` +
        (ck ? `<span class="av-sw-chk" data-ic="check"></span>` : '') +
        `</button>`;
    }).join('') +
      `<button type="button" class="av-sw custom" data-avc="custom" data-ck="${showCus ? '1' : '0'}" aria-label="${esc(_t('Custom color'))}" title="${esc(_t('Custom color'))}"${showCus ? ` style="background:${curHex}"` : ''}>` +
      `<span class="${showCus ? 'av-sw-chk' : ''}" data-ic="${showCus ? 'check' : 'plus'}"></span>` +
      `</button>`;
    renderIcons(wrap);
    syncSurfaceUI();
  }
  window.__SMM_SYNC_HUB_THEME = syncAppearanceUI;

  // Compact anchored chromatic color picker (#accpop) — global across entire app
  function normalizeHex(raw, fallback = '#ff4d6d') {
    const s = String(raw || '').trim();
    if (/^#?[0-9a-fA-F]{6}$/.test(s)) return (s.startsWith('#') ? s : '#' + s).toLowerCase();
    if (/^#?[0-9a-fA-F]{3}$/.test(s)) {
      const t = s.startsWith('#') ? s.slice(1) : s;
      return ('#' + t[0] + t[0] + t[1] + t[1] + t[2] + t[2]).toLowerCase();
    }
    return fallback;
  }
  function renderAccHue() {
    const cvh = $('#accpop-hue');
    if (!cvh) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(120, Math.round(cvh.clientWidth || 212));
    const h = Math.max(10, Math.round(cvh.clientHeight || 14));
    if (cvh.width !== Math.round(w * dpr) || cvh.height !== Math.round(h * dpr)) {
      cvh.width = Math.round(w * dpr);
      cvh.height = Math.round(h * dpr);
    }
    const g = cvh.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0, '#ff0000');
    gr.addColorStop(1 / 6, '#ffff00');
    gr.addColorStop(2 / 6, '#00ff00');
    gr.addColorStop(3 / 6, '#00ffff');
    gr.addColorStop(4 / 6, '#0000ff');
    gr.addColorStop(5 / 6, '#ff00ff');
    gr.addColorStop(1, '#ff0000');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }
  function renderAccSV() {
    const cvs = $('#accpop-sv');
    if (!cvs) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(120, Math.round(cvs.clientWidth || 212));
    const h = Math.max(90, Math.round(cvs.clientHeight || 154));
    if (cvs.width !== Math.round(w * dpr) || cvs.height !== Math.round(h * dpr)) {
      cvs.width = Math.round(w * dpr);
      cvs.height = Math.round(h * dpr);
    }
    const g = cvs.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gh = g.createLinearGradient(0, 0, w, 0);
    gh.addColorStop(0, '#ffffff');
    gh.addColorStop(1, hsvToHex(accState.h, 1, 1));
    g.fillStyle = gh;
    g.fillRect(0, 0, w, h);
    const gv = g.createLinearGradient(0, 0, 0, h);
    gv.addColorStop(0, 'rgba(0,0,0,0)');
    gv.addColorStop(1, '#000000');
    g.fillStyle = gv;
    g.fillRect(0, 0, w, h);
  }
  function updateAccKnobs() {
    const hex = hsvToHex(accState.h, accState.s, accState.v);
    const k = $('#accpop-knob');
    if (k) {
      k.style.left = `${(accState.s * 100).toFixed(2)}%`;
      k.style.top = `${((1 - accState.v) * 100).toFixed(2)}%`;
      k.style.background = hex;
    }
    const hk = $('#accpop-hknob');
    if (hk) {
      hk.style.left = `${((accState.h / 360) * 100).toFixed(2)}%`;
      hk.style.background = hsvToHex(accState.h, 1, 1);
    }
    const sw = $('#accpop-sw');
    if (sw) sw.style.background = hex;
    const hexEl = $('#accpop-hex');
    if (hexEl && document.activeElement !== hexEl) hexEl.value = hex.toUpperCase();
  }
  function emitAccColor(hex) {
    if (accState.isAccent) {
      applyAccentHex(hex);
      return;
    }
    if (accState.targetInput) {
      accState.targetInput.value = hex;
      accState.targetInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (typeof accState.onPick === 'function') accState.onPick(hex);
  }
  function placeAccPop(anchor) {
    const pop = $('#accpop');
    if (!pop) return;
    const btn = anchor || accState.anchor || $('#av-accents [data-avc="custom"]');
    const pw = pop.offsetWidth || 236;
    const ph = pop.offsetHeight || 242;
    const r = btn && btn.getBoundingClientRect ? btn.getBoundingClientRect() : null;
    if (!r || (!r.width && !r.height)) {
      pop.classList.remove('is-above');
      pop.classList.add('is-centered');
      pop.style.left = `${Math.max(10, Math.round((innerWidth - pw) / 2))}px`;
      pop.style.top = `${Math.max(10, Math.round((innerHeight - ph) / 2))}px`;
      return;
    }
    pop.classList.remove('is-centered');
    const gap = 12;
    const above = (innerHeight - r.bottom < ph + gap + 12) && (r.top > ph + gap + 8);
    pop.classList.toggle('is-above', above);
    const top = above ? Math.max(8, r.top - ph - gap) : Math.min(innerHeight - ph - 8, r.bottom + gap);
    const left = Math.max(10, Math.min(innerWidth - pw - 10, r.left + r.width / 2 - pw / 2));
    const ax = Math.max(18, Math.min(pw - 18, r.left + r.width / 2 - left));
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.setProperty('--ax', `${Math.round(ax)}px`);
  }
  function closeAccPop(skipCommit) {
    if (!accState.open) return;
    const wasAccent = accState.isAccent;
    const inp = accState.targetInput;
    const doneCb = accState.onDone;
    const hex = hsvToHex(accState.h, accState.s, accState.v);
    accState.open = false;
    accState.anchor = null;
    accState.targetInput = null;
    accState.onPick = null;
    accState.onDone = null;
    const pop = $('#accpop');
    if (pop) pop.classList.add('off');
    if (!wasAccent && !skipCommit) {
      if (inp) inp.dispatchEvent(new Event('change', { bubbles: true }));
      if (typeof doneCb === 'function') doneCb(hex);
    }
    if (wasAccent) syncAppearanceUI();
  }
  window.closeAccPop = closeAccPop;
  function openAccPop(anchor) {
    const pop = $('#accpop');
    if (!pop) return;
    if (accState.open && accState.isAccent) { closeAccPop(); return; }
    if (accState.open) closeAccPop();
    const [h, s, v] = hexToHsv(normalizeHex(cfg.c1, '#e5486d'));
    accState.isAccent = true;
    accState.anchor = anchor || null;
    accState.targetInput = null;
    accState.onPick = null;
    accState.onDone = null;
    accState.h = h; accState.s = s; accState.v = v;
    accState.open = true;
    renderIcons(pop);
    pop.classList.remove('off');
    placeAccPop(accState.anchor);
    renderAccHue();
    renderAccSV();
    updateAccKnobs();
  }
  function openColorPop(anchor, colorHex, onPick, onDone, targetInput) {
    const pop = $('#accpop');
    if (!pop) return;
    if (accState.open && !accState.isAccent && targetInput && accState.targetInput === targetInput) {
      closeAccPop();
      return;
    }
    if (accState.open) closeAccPop();
    const safeHex = normalizeHex(colorHex || (targetInput && targetInput.value), '#ffffff');
    const [h, s, v] = hexToHsv(safeHex);
    accState.isAccent = false;
    accState.anchor = anchor || targetInput || null;
    accState.targetInput = targetInput || null;
    accState.onPick = typeof onPick === 'function' ? onPick : null;
    accState.onDone = typeof onDone === 'function' ? onDone : null;
    accState.h = h; accState.s = s; accState.v = v;
    accState.open = true;
    renderIcons(pop);
    pop.classList.remove('off');
    placeAccPop(accState.anchor);
    renderAccHue();
    renderAccSV();
    updateAccKnobs();
  }
  window.openColorPop = openColorPop;
  const accSvWrap = $('#accpop') ? $('#accpop').querySelector('.accpop-sv-wrap') : null;
  const accHueWrap = $('#accpop') ? $('#accpop').querySelector('.accpop-hue-wrap') : null;
  if (accSvWrap) {
    const pickSV = e => {
      const r = accSvWrap.getBoundingClientRect();
      if (!r.width || !r.height) return;
      accState.s = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      accState.v = Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height));
      updateAccKnobs();
      emitAccColor(hsvToHex(accState.h, accState.s, accState.v));
    };
    let svPid = null;
    accSvWrap.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      svPid = e.pointerId;
      try { accSvWrap.setPointerCapture(e.pointerId); } catch (_) {}
      pickSV(e);
    });
    accSvWrap.addEventListener('pointermove', e => { if (svPid === e.pointerId) pickSV(e); });
    const endSV = e => { if (svPid === e.pointerId) { svPid = null; try { accSvWrap.releasePointerCapture(e.pointerId); } catch (_) {} } };
    accSvWrap.addEventListener('pointerup', endSV);
    accSvWrap.addEventListener('pointercancel', endSV);
  }
  if (accHueWrap) {
    const pickH = e => {
      const r = accHueWrap.getBoundingClientRect();
      if (!r.width) return;
      accState.h = Math.max(0, Math.min(359.5, ((e.clientX - r.left) / r.width) * 360));
      renderAccSV();
      updateAccKnobs();
      emitAccColor(hsvToHex(accState.h, accState.s, accState.v));
    };
    let hPid = null;
    accHueWrap.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      hPid = e.pointerId;
      try { accHueWrap.setPointerCapture(e.pointerId); } catch (_) {}
      pickH(e);
    });
    accHueWrap.addEventListener('pointermove', e => { if (hPid === e.pointerId) pickH(e); });
    const endH = e => { if (hPid === e.pointerId) { hPid = null; try { accHueWrap.releasePointerCapture(e.pointerId); } catch (_) {} } };
    accHueWrap.addEventListener('pointerup', endH);
    accHueWrap.addEventListener('pointercancel', endH);
  }
  const accHexEl = $('#accpop-hex');
  if (accHexEl) {
    accHexEl.oninput = e => {
      const raw = e.target.value.trim();
      if (/^#?[0-9a-fA-F]{6}$/.test(raw)) {
        const hex = normalizeHex(raw);
        const [h, s, v] = hexToHsv(hex);
        accState.h = h; accState.s = s; accState.v = v;
        renderAccSV();
        updateAccKnobs();
        emitAccColor(hex);
      }
    };
    accHexEl.onkeydown = e => {
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); closeAccPop(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeAccPop(true); }
    };
  }
  const accOkBtn = $('#accpop-ok');
  if (accOkBtn) accOkBtn.onclick = () => closeAccPop();
  const accWheelBtn = $('#accpop-wheel');
  if (accWheelBtn) {
    accWheelBtn.onclick = () => {
      const curHex = hsvToHex(accState.h, accState.s, accState.v);
      const wasAccent = accState.isAccent;
      const inp = accState.targetInput;
      const pickCb = accState.onPick;
      const doneCb = accState.onDone;
      closeAccPop(true);
      openColorPicker({
        color: curHex,
        allowTransparent: false,
        onApply: pickedHex => {
          const safe = normalizeHex(pickedHex, curHex);
          if (wasAccent) {
            applyAccentHex(safe);
            return;
          }
          if (inp) {
            inp.value = safe;
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            inp.dispatchEvent(new Event('change', { bubbles: true }));
          }
          if (typeof pickCb === 'function') pickCb(safe);
          if (typeof doneCb === 'function') doneCb(safe);
        }
      });
    };
  }
  // Intercept every native <input type="color"> across the whole app
  document.addEventListener('click', e => {
    const inp = e.target && e.target.closest ? e.target.closest('input[type="color"]') : null;
    if (!inp || inp.dataset.nativeColor === '1' || inp.disabled) return;
    e.preventDefault();
    e.stopPropagation();
    try { inp.blur(); } catch (_) {}
    openColorPop(inp, inp.value || '#ffffff', null, null, inp);
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && accState.open) { e.preventDefault(); e.stopPropagation(); closeAccPop(); }
  });
  const avBody = $('#appview') ? $('#appview').querySelector('.av-body') : null;
  if (avBody) avBody.addEventListener('scroll', () => { if (accState.open) closeAccPop(); }, { passive: true });
  addEventListener('resize', () => { if (accState.open) placeAccPop(accState.anchor); });

  function openAppView() {
    closeAccPop();
    if (typeof window.recheckAutoTheme === 'function') window.recheckAutoTheme();
    syncAppearanceUI();
    $('#appview').classList.remove('off');
  }
  window.openAppView = openAppView;
  $('#av-back').onclick = () => { closeAccPop(); $('#appview').classList.add('off'); };
  $('#av-modes').onclick = e => {
    const b = e.target.closest('[data-avm]');
    if (!b) return;
    const mode = b.dataset.avm;
    cfg.m = mode;
    if (mode === 'custom') {
      if (!cfg.base && !cfg.panel) {
        const isL = document.documentElement.dataset.theme === 'light';
        cfg.base = isL ? '#eaeaea' : '#141414';
        cfg.panel = isL ? '#ffffff' : '#1f1f1f';
      }
    } else {
      cfg.base = '';
      cfg.panel = '';
    }
    applyCfg();
    syncCfg();
    syncAppearanceUI();
  };
  $('#av-accents').onclick = e => {
    const b = e.target.closest('[data-avc]');
    if (!b) return;
    e.stopPropagation();
    if (b.dataset.avc === 'custom') {
      openAccPop(b);
    } else {
      closeAccPop();
      applyAccentHex(b.dataset.avc);
    }
  };
  if ($('#av-rainbow-acc')) {
    $('#av-rainbow-acc').onchange = e => {
      closeAccPop(true);
      cfg.rainbowAcc = e.target.checked ? 1 : 0;
      applyCfg();
      syncAppearanceUI();
    };
  }
  if ($('#av-bg-btn')) {
    $('#av-bg-btn').onclick = e => {
      e.stopPropagation();
      const fallback = document.documentElement.dataset.theme === 'light' ? '#f2f3f6' : (document.documentElement.dataset.theme === 'black' ? '#000000' : '#242427');
      openColorPop($('#av-bg-btn'), cfg.base || fallback, hex => {
        cfg.m = 'custom';
        cfg.base = hex;
        applyCfg();
        syncAppearanceUI();
      });
    };
  }
  if ($('#av-panel-btn')) {
    $('#av-panel-btn').onclick = e => {
      e.stopPropagation();
      const fallback = document.documentElement.dataset.theme === 'light' ? '#ffffff' : (document.documentElement.dataset.theme === 'black' ? '#050506' : '#1d1d1f');
      openColorPop($('#av-panel-btn'), cfg.panel || fallback, hex => {
        cfg.m = 'custom';
        cfg.panel = hex;
        applyCfg();
        syncAppearanceUI();
      });
    };
  }
  if ($('#av-fold-btn')) {
    $('#av-fold-btn').onclick = e => {
      e.stopPropagation();
      openColorPop($('#av-fold-btn'), cfg.c3 || '#2d9b8f', hex => {
        cfg.c3 = hex;
        applyCfg();
        syncSurfaceUI();
      });
    };
  }
  if ($('#av-surf-reset')) {
    $('#av-surf-reset').onclick = () => {
      closeAccPop();
      const isL = document.documentElement.dataset.theme === 'light';
      cfg.base = isL ? '#eaeaea' : '#141414';
      cfg.panel = isL ? '#ffffff' : '#1f1f1f';
      cfg.c3 = '#2d9b8f';
      applyCfg();
      syncCfg();
      syncAppearanceUI();
      toast('Surfaces reset');
    };
  }

  // ---- Desktop Panel Resizers (#sym-res, #insp-res) ----
  function bindPanelResizer(handleSel, side, cssVar, cfgKey, defW) {
    const h = $(handleSel);
    if (!h) return;
    let dg = null;
    h.addEventListener('pointerdown', e => {
      if (e.button && e.button !== 0) return;
      e.preventDefault();
      const curW = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(cssVar)) || defW;
      dg = { pid: e.pointerId, sx: e.clientX, sw: curW };
      h.classList.add('on');
      try { h.setPointerCapture(e.pointerId); } catch (_) {}
    });
    h.addEventListener('pointermove', e => {
      if (!dg || e.pointerId !== dg.pid) return;
      const dx = e.clientX - dg.sx;
      const nw = Math.max(200, Math.min(460, Math.round(dg.sw + (side === 'left' ? dx : -dx))));
      document.documentElement.style.setProperty(cssVar, nw + 'px');
      cfg[cfgKey] = nw;
      fit();
      applyZ();
    });
    const end = e => {
      if (!dg || e.pointerId !== dg.pid) return;
      dg = null;
      h.classList.remove('on');
      saveCfg();
      fit();
      applyZ();
    };
    h.addEventListener('pointerup', end);
    h.addEventListener('pointercancel', end);
    h.addEventListener('dblclick', () => {
      delete cfg[cfgKey];
      document.documentElement.style.setProperty(cssVar, defW + 'px');
      saveCfg();
      fit();
      applyZ();
    });
  }
  bindPanelResizer('#sym-res', 'left', '--sym-w', 'symW', 248);
  bindPanelResizer('#insp-res', 'right', '--insp-w', 'inspW', 288);

  // ---- Music Playlist Controller (#musmd) ----
  const PL_MAX_BYTES = 40 * 1024 * 1024;
  const plAudio = new Audio();
  plAudio.preload = 'metadata';
  let plTracks = [];
  let plCurId = null;
  let plObjUrl = null;
  let plShuffle = false;
  let plRepeat = 'off'; // 'off' | 'all' | 'one'
  let plPlaying = false;
  let plLoaded = false;

  const fmtTime = sec => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const s = Math.floor(sec);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  const EMBED_PREFIXES = [
    'https://www.youtube-nocookie.com/embed/',
    'https://open.spotify.com/embed/',
    'https://w.soundcloud.com/player/?url=',
    'https://player.vimeo.com/video/',
    'https://geo.dailymotion.com/player.html?video=',
  ];
  function isAllowedEmbedUrl(raw) {
    const s = String(raw || '');
    return EMBED_PREFIXES.some(p => s.startsWith(p));
  }
  function isPrivateHost(rawHost) {
    const h = String(rawHost || '').toLowerCase().replace(/^\[|\]$/g, '');
    if (!h) return true;
    if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h === '0.0.0.0') return true;
    if (h === '::1' || h === '::' || h.startsWith('fc') || h.startsWith('fd') || h.startsWith('fe80:')) return true;
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
    if (m) {
      const [a, b] = [+m[1], +m[2]];
      if (a === 127 || a === 10 || a === 0) return true;
      if (a === 169 && b === 254) return true;
      if (a === 192 && b === 168) return true;
      if (a === 172 && b >= 16 && b <= 31) return true;
      if (a === 100 && b >= 64 && b <= 127) return true;
    }
    return false;
  }
  function parseTrackUrl(raw) {
    const str = String(raw || '').trim();
    if (!str || str.length > 2048) return null;
    let u;
    try { u = new URL(str); } catch (_) { return null; }
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    if (u.username || u.password || !u.hostname) return null;
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    if (isPrivateHost(host)) return null;

    // YouTube / youtu.be
    if (host === 'youtu.be' || host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com' || host === 'youtube-nocookie.com') {
      let id = '';
      if (host === 'youtu.be') {
        id = (u.pathname.split('/').filter(Boolean)[0] || '');
      } else if (u.searchParams.get('v')) {
        id = u.searchParams.get('v');
      } else {
        const m = /^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})(?:\/|$)/.exec(u.pathname);
        if (m) id = m[1];
      }
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
      return {
        kind: 'embed',
        provider: 'YouTube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
        height: 200,
        title: `YouTube (${id})`,
      };
    }

    // Spotify
    if (host === 'open.spotify.com') {
      const m = /^\/(?:intl-[a-z]{2}\/)?(track|album|playlist|episode|show)\/([A-Za-z0-9]{22})(?:\/|$)/.exec(u.pathname);
      if (!m) return null;
      const [, type, id] = m;
      return {
        kind: 'embed',
        provider: 'Spotify',
        embedUrl: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator`,
        height: type === 'track' ? 152 : 280,
        title: `Spotify ${type}`,
      };
    }

    // SoundCloud
    if (host === 'soundcloud.com' || host === 'm.soundcloud.com') {
      const segs = u.pathname.split('/').filter(Boolean);
      if (!segs.length) return null;
      const cleanUrl = `https://soundcloud.com/${segs.map(encodeURIComponent).join('/')}`;
      let label = segs[segs.length - 1];
      try { label = decodeURIComponent(label); } catch (_) {}
      label = label.replace(/[-_]+/g, ' ').trim() || 'SoundCloud';
      return {
        kind: 'embed',
        provider: 'SoundCloud',
        embedUrl: `https://w.soundcloud.com/player/?url=${encodeURIComponent(cleanUrl)}&color=%23ff4d6d&auto_play=false&visual=false`,
        height: 166,
        title: label.slice(0, 64),
      };
    }

    // Vimeo
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const m = /^(?:\/video)?\/(\d{4,12})(?:\/|$)/.exec(u.pathname);
      if (!m) return null;
      return {
        kind: 'embed',
        provider: 'Vimeo',
        embedUrl: `https://player.vimeo.com/video/${m[1]}?dnt=1`,
        height: 200,
        title: `Vimeo (${m[1]})`,
      };
    }

    // Dailymotion
    if (host === 'dailymotion.com' || host === 'dai.ly' || host === 'geo.dailymotion.com') {
      let id = u.searchParams.get('video') || '';
      if (!id) {
        const m = /^\/(?:(?:embed\/)?video\/)?([A-Za-z0-9]{4,12})(?:_|\/|$)/.exec(u.pathname);
        if (m) id = m[1];
      }
      if (!/^[A-Za-z0-9]{4,12}$/.test(id)) return null;
      return {
        kind: 'embed',
        provider: 'Dailymotion',
        embedUrl: `https://geo.dailymotion.com/player.html?video=${id}`,
        height: 200,
        title: `Dailymotion (${id})`,
      };
    }

    const lastSeg = (u.pathname.split('/').filter(Boolean).pop() || host);
    let label = lastSeg;
    try { label = decodeURIComponent(lastSeg); } catch (_) {}
    label = label.replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[-_]+/g, ' ').trim() || host;
    return {
      kind: 'url',
      provider: 'Audio URL',
      url: u.href,
      title: label.slice(0, 64),
    };
  }
  window.__SMM_PARSE_TRACK_URL = parseTrackUrl;

  function plCurTrack() {
    return plTracks.find(t => t.id === plCurId) || null;
  }
  function plRevoke() {
    if (plObjUrl) { URL.revokeObjectURL(plObjUrl); plObjUrl = null; }
  }
  function clearPlEmbed() {
    const host = $('#pl-embed');
    if (host) {
      while (host.firstChild) host.removeChild(host.firstChild);
      host.hidden = true;
    }
    const warn = $('#pl-adwarn');
    if (warn) warn.hidden = true;
  }
  function mountPlEmbed(t) {
    const host = $('#pl-embed');
    if (!host || !t || !isAllowedEmbedUrl(t.embedUrl)) { clearPlEmbed(); return; }
    while (host.firstChild) host.removeChild(host.firstChild);
    const ifr = document.createElement('iframe');
    ifr.src = t.embedUrl;
    ifr.title = String(t.title || t.provider || 'Player');
    ifr.height = String(Math.max(120, Math.min(360, +t.height || 180)));
    ifr.loading = 'lazy';
    ifr.referrerPolicy = 'strict-origin-when-cross-origin';
    ifr.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-presentation allow-popups');
    ifr.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
    ifr.setAttribute('frameborder', '0');
    ifr.style.width = '100%';
    ifr.style.border = '0';
    ifr.style.borderRadius = '8px';
    host.appendChild(ifr);
    host.hidden = false;
    const warn = $('#pl-adwarn');
    if (warn) warn.hidden = false;
  }
  function setMusicVolume(v) {
    const vol = Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0.3));
    plAudio.volume = vol;
    const pct = Math.round(vol * 100);
    if ($('#pl-vol')) $('#pl-vol').value = String(pct);
    if ($('#pl-vol-v')) $('#pl-vol-v').textContent = `${pct}%`;
    if ($('#avol')) $('#avol').value = String(pct);
    if ($('#set-vol-v')) $('#set-vol-v').textContent = `${pct}%`;
    syncSetAudio();
  }
  let plLastVol = 0.3;
  function syncSetAudio() {
    const curT = plCurTrack();
    const hasTracks = plTracks.length > 0;
    const tEl = $('#set-au-title');
    if (tEl) tEl.textContent = curT ? curT.title : _t('No track loaded');
    const subEl = $('#set-mus-sub');
    if (subEl) {
      if (plPlaying && curT) subEl.textContent = _t('Playing: {name}', { name: curT.title });
      else if (!hasTracks) subEl.textContent = _t('Tap Playlist to add audio');
      else if (plTracks.length === 1) subEl.textContent = _t('1 track');
      else subEl.textContent = _t('{n} tracks', { n: plTracks.length });
    }
    const pb = $('#set-au-play');
    if (pb) {
      const ic = plPlaying ? 'pause' : 'play';
      if (pb.dataset.ic !== ic) { pb.dataset.ic = ic; pb.innerHTML = icHTML(ic); }
      const lbl = _t(ic === 'pause' ? 'Pause' : 'Play');
      pb.setAttribute('aria-label', lbl);
      pb.title = lbl;
      pb.disabled = !hasTracks;
    }
    if ($('#set-au-prev')) $('#set-au-prev').disabled = plTracks.length < 2;
    if ($('#set-au-next')) $('#set-au-next').disabled = plTracks.length < 2;
    const mb = $('#set-au-mute');
    if (mb) {
      const muted = (cfg.vol ?? 0.3) <= 0.001;
      const mic = muted ? 'volumeoff' : 'volume';
      if (mb.dataset.ic !== mic) { mb.dataset.ic = mic; mb.innerHTML = icHTML(mic); }
      const mlbl = _t(muted ? 'Unmute' : 'Mute');
      mb.setAttribute('aria-label', mlbl);
      mb.title = mlbl;
    }
  }
  window.__SMM_MUS_SYNC_SET = async () => {
    if (!plLoaded) await loadPlaylist();
    else syncSetAudio();
  };
  if ($('#set-au-play')) $('#set-au-play').onclick = async () => {
    if (!plLoaded) await loadPlaylist();
    if (!plTracks.length) { openMusicModal(); return; }
    if ($('#pl-play')) $('#pl-play').click();
  };
  if ($('#set-au-prev')) $('#set-au-prev').onclick = () => plStep(-1, false);
  if ($('#set-au-next')) $('#set-au-next').onclick = () => plStep(1, false);
  if ($('#set-au-mute')) $('#set-au-mute').onclick = () => {
    const cur = cfg.vol ?? 0.3;
    if (cur > 0.001) { plLastVol = cur; cfg.vol = 0; }
    else { cfg.vol = plLastVol > 0.01 ? plLastVol : 0.3; }
    setMusicVolume(cfg.vol);
    saveCfg();
  };
  window.setMusicVolume = setMusicVolume;
  window.__SMM_MUS_PLAYING = () => plPlaying;
  window.__SMM_MUS_LABEL = () => {
    const curT = plCurTrack();
    if (plPlaying && curT) return _t('Playing: {name}', { name: curT.title });
    if (!plTracks.length) return _t('Empty');
    if (plTracks.length === 1) return _t('1 track');
    return _t('{n} tracks', { n: plTracks.length });
  };

  function plBadgeLabel(t) {
    if (!t) return '';
    if (t.kind === 'blob') return _t('Local');
    if (t.kind === 'embed') return t.provider || _t('Embed');
    return _t('Audio URL');
  }

  function renderPlaylist() {
    const list = $('#pl-list');
    const curT = plCurTrack();
    const isEmb = !!(curT && curT.kind === 'embed');
    if ($('#pl-now-t')) $('#pl-now-t').textContent = curT ? curT.title : _t('No track selected');
    if ($('#pl-badge')) {
      $('#pl-badge').textContent = curT ? plBadgeLabel(curT) : '';
      $('#pl-badge').classList.remove('danger-txt');
    }
    if ($('#pl-seek-row')) $('#pl-seek-row').hidden = isEmb;
    if ($('#pl-adwarn')) $('#pl-adwarn').hidden = !isEmb;
    if (!isEmb && $('#pl-embed')) $('#pl-embed').hidden = true;
    const pb = $('#pl-play');
    if (pb) {
      const ic = plPlaying ? 'pause' : 'play';
      pb.dataset.ic = ic;
      pb.innerHTML = icHTML(ic);
      const lbl = _t(ic === 'pause' ? 'Pause' : 'Play');
      pb.setAttribute('aria-label', lbl);
      pb.title = lbl;
    }
    const sb = $('#pl-shuf');
    if (sb) {
      sb.classList.toggle('on', plShuffle);
      sb.setAttribute('aria-pressed', String(plShuffle));
    }
    const rb = $('#pl-rep');
    if (rb) {
      rb.classList.toggle('on', plRepeat !== 'off');
      const ric = plRepeat === 'one' ? 'repeat1' : 'repeat';
      rb.dataset.ic = ric;
      rb.innerHTML = icHTML(ric);
      const rlbl = _t(plRepeat === 'one' ? 'Repeat one' : plRepeat === 'all' ? 'Repeat all' : 'Repeat off');
      rb.setAttribute('aria-label', rlbl);
      rb.title = rlbl;
    }
    if (typeof syncSetLabels === 'function') syncSetLabels();
    syncSetAudio();
    if (!list) return;
    if (!plTracks.length) {
      list.innerHTML = `<p class="empty-note">${esc(_t('Your playlist is empty. Upload audio or paste a link above.'))}</p>`;
      return;
    }
    list.innerHTML = plTracks.map((t, i) => {
      const on = t.id === plCurId;
      return `<div class="pl-item${on ? ' on' : ''}" data-pli="${esc(t.id)}">` +
        `<button type="button" class="pl-item-t" data-plact="play" title="${esc(t.title)}">${esc(t.title)}</button>` +
        `<span class="pl-badge">${esc(plBadgeLabel(t))}</span>` +
        `<div class="pl-item-acts">` +
          `<button type="button" class="ibtn sm" data-plact="up" aria-label="${esc(_t('Move up'))}" data-ic="caretup"${i === 0 ? ' disabled' : ''}></button>` +
          `<button type="button" class="ibtn sm" data-plact="dn" aria-label="${esc(_t('Move down'))}" data-ic="caretdown"${i === plTracks.length - 1 ? ' disabled' : ''}></button>` +
          `<button type="button" class="ibtn sm" data-plact="rn" aria-label="${esc(_t('Rename'))}" data-ic="edit"></button>` +
          `<button type="button" class="ibtn sm" data-plact="del" aria-label="${esc(_t('Delete'))}" data-ic="trash"></button>` +
        `</div></div>`;
    }).join('');
    renderIcons(list);
  }

  async function plSelect(id, autoPlay) {
    const t = plTracks.find(x => x.id === id);
    if (!t) return;
    plCurId = t.id;
    plAudio.pause();
    plAudio.removeAttribute('src');
    plAudio.load();
    plRevoke();
    plPlaying = false;
    if ($('#pl-seek')) $('#pl-seek').value = '0';
    if ($('#pl-cur')) $('#pl-cur').textContent = '0:00';
    if ($('#pl-dur')) $('#pl-dur').textContent = '0:00';

    if (t.kind === 'embed') {
      if (isAllowedEmbedUrl(t.embedUrl)) {
        mountPlEmbed(t);
        if (autoPlay) toast('Use the embedded player controls above');
      } else {
        clearPlEmbed();
        if (autoPlay) toast('Could not play this track');
      }
      renderPlaylist();
      return;
    }

    clearPlEmbed();
    try {
      let src = '';
      if (t.kind === 'blob') {
        let blob = t.blob;
        if (!blob) {
          const rec = await tio('readonly', s => s.get(t.id));
          blob = rec && rec.blob;
        }
        if (!blob) throw new Error('missing');
        plObjUrl = URL.createObjectURL(blob);
        src = plObjUrl;
      } else if (t.kind === 'url') {
        const u = new URL(t.url);
        if ((u.protocol !== 'https:' && u.protocol !== 'http:') || isPrivateHost(u.hostname)) throw new Error('bad');
        src = u.href;
      }
      if (!src) throw new Error('empty');
      plAudio.src = src;
      plAudio.volume = Math.max(0, Math.min(1, cfg.vol ?? 0.3));
      if (autoPlay) {
        await plAudio.play();
        plPlaying = true;
      }
    } catch (_) {
      plPlaying = false;
      if (autoPlay) toast('Could not play this track');
    }
    renderPlaylist();
  }

  function plStep(delta, fromEnd) {
    if (!plTracks.length) return;
    const curIdx = plTracks.findIndex(t => t.id === plCurId);
    if (fromEnd && plRepeat === 'one' && curIdx >= 0 && plTracks[curIdx].kind !== 'embed') {
      plAudio.currentTime = 0;
      plAudio.play().then(() => { plPlaying = true; renderPlaylist(); }).catch(() => {});
      return;
    }
    const pool = fromEnd ? plTracks.map((t, i) => (t.kind !== 'embed' ? i : -1)).filter(i => i >= 0) : plTracks.map((_, i) => i);
    if (!pool.length) {
      plPlaying = false;
      renderPlaylist();
      return;
    }
    let nextIdx;
    if (plShuffle && pool.length > 1) {
      const others = pool.filter(i => i !== curIdx);
      nextIdx = others[Math.floor(Math.random() * others.length)];
    } else if (curIdx < 0) {
      nextIdx = pool[0];
    } else {
      const step = delta < 0 ? -1 : 1;
      let idx = curIdx, found = -1, wrapped = false;
      for (let tries = 0; tries < plTracks.length; tries++) {
        idx += step;
        if (idx >= plTracks.length) { idx = 0; wrapped = true; }
        else if (idx < 0) { idx = plTracks.length - 1; wrapped = true; }
        if (!fromEnd || plTracks[idx].kind !== 'embed') { found = idx; break; }
      }
      if (found < 0 || (fromEnd && wrapped && plRepeat !== 'all')) {
        plPlaying = false;
        renderPlaylist();
        return;
      }
      nextIdx = found;
    }
    plSelect(plTracks[nextIdx].id, true);
  }

  plAudio.addEventListener('timeupdate', () => {
    const d = plAudio.duration;
    if (Number.isFinite(d) && d > 0) {
      if ($('#pl-seek')) $('#pl-seek').value = String(Math.round((plAudio.currentTime / d) * 100));
      if ($('#pl-cur')) $('#pl-cur').textContent = fmtTime(plAudio.currentTime);
      if ($('#pl-dur')) $('#pl-dur').textContent = fmtTime(d);
    }
  });
  plAudio.addEventListener('loadedmetadata', () => {
    if ($('#pl-dur') && Number.isFinite(plAudio.duration)) $('#pl-dur').textContent = fmtTime(plAudio.duration);
  });
  plAudio.addEventListener('play', () => { plPlaying = true; renderPlaylist(); });
  plAudio.addEventListener('pause', () => { if (!plAudio.ended) { plPlaying = false; renderPlaylist(); } });
  plAudio.addEventListener('ended', () => plStep(1, true));
  plAudio.addEventListener('error', () => {
    if (plPlaying) { plPlaying = false; toast('Could not play this track'); renderPlaylist(); }
  });

  async function loadPlaylist() {
    try {
      const rawRows = (await tio('readonly', s => s.getAll())) || [];
      const rows = [];
      for (const r of rawRows) {
        if (!r || r.kind === 'builtin' || r.id === 'tr_builtin') {
          if (r && r.id) tio('readwrite', s => s.delete(r.id)).catch(() => {});
          continue;
        }
        rows.push(r);
      }
      rows.sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || (a.createdAt ?? 0) - (b.createdAt ?? 0));
      plTracks = rows;
      if (plCurId && !plTracks.some(t => t.id === plCurId)) {
        plCurId = null;
        clearPlEmbed();
      }
      plLoaded = true;
    } catch (_) {
      plTracks = [];
    }
    setMusicVolume(cfg.vol ?? 0.3);
    renderPlaylist();
  }

  async function openMusicModal() {
    if (!plLoaded) await loadPlaylist();
    else renderPlaylist();
    setMusicVolume(cfg.vol ?? 0.3);
    $('#musmd').classList.remove('off');
  }
  window.openMusicModal = openMusicModal;

  if ($('#mus-x')) $('#mus-x').onclick = () => $('#musmd').classList.add('off');
  if ($('#pl-play')) $('#pl-play').onclick = () => {
    const curT = plCurTrack();
    if (!curT) {
      if (plTracks[0]) plSelect(plTracks[0].id, true);
      return;
    }
    if (curT.kind === 'embed') {
      toast('Use the embedded player controls above');
      return;
    }
    if (plAudio.paused) {
      if (!plAudio.src) plSelect(curT.id, true);
      else plAudio.play().catch(() => toast('Could not play this track'));
    } else {
      plAudio.pause();
    }
  };
  if ($('#pl-prev')) $('#pl-prev').onclick = () => plStep(-1, false);
  if ($('#pl-next')) $('#pl-next').onclick = () => plStep(1, false);
  if ($('#pl-shuf')) $('#pl-shuf').onclick = () => { plShuffle = !plShuffle; renderPlaylist(); };
  if ($('#pl-rep')) $('#pl-rep').onclick = () => {
    plRepeat = plRepeat === 'off' ? 'all' : plRepeat === 'all' ? 'one' : 'off';
    renderPlaylist();
  };
  if ($('#pl-seek')) $('#pl-seek').oninput = e => {
    const d = plAudio.duration;
    if (Number.isFinite(d) && d > 0) plAudio.currentTime = (+e.target.value / 100) * d;
  };
  if ($('#pl-vol')) $('#pl-vol').oninput = e => {
    cfg.vol = Math.max(0, Math.min(1, +e.target.value / 100));
    setMusicVolume(cfg.vol);
    saveCfg();
  };
  if ($('#pl-add-url')) $('#pl-add-url').onclick = async () => {
    const inp = $('#pl-url');
    const parsed = parseTrackUrl(inp ? inp.value : '');
    if (!parsed) return toast('Paste a valid http(s) link from YouTube, Spotify, SoundCloud, or a direct audio file');
    const rec = parsed.kind === 'embed'
      ? {
          id: uid('tr'),
          title: parsed.title,
          kind: 'embed',
          provider: parsed.provider,
          embedUrl: parsed.embedUrl,
          height: parsed.height || 180,
          order: Date.now(),
          createdAt: Date.now(),
        }
      : {
          id: uid('tr'),
          title: parsed.title,
          kind: 'url',
          provider: 'Audio URL',
          url: parsed.url,
          order: Date.now(),
          createdAt: Date.now(),
        };
    try {
      await tio('readwrite', s => s.put(rec));
      if (inp) inp.value = '';
      plTracks.push(rec);
      renderPlaylist();
      toast(parsed.kind === 'embed' ? 'Track added — external platforms may show ads' : 'Track added');
      if (!plCurId) plSelect(rec.id, false);
    } catch (_) { toast('Action failed'); }
  };
  if ($('#pl-url')) $('#pl-url').addEventListener('keydown', e => {
    if (e.key === 'Enter' && $('#pl-add-url')) $('#pl-add-url').click();
  });
  if ($('#pl-up')) $('#pl-up').onclick = () => { if ($('#plfi')) $('#plfi').click(); };
  if ($('#plfi')) $('#plfi').onchange = async e => {
    const files = [...(e.target.files || [])];
    e.target.value = '';
    if (!files.length) return;
    let added = 0;
    for (const f of files) {
      if (f.size > PL_MAX_BYTES) { toast('File exceeds 40 MB limit'); continue; }
      try {
        const title = (f.name || 'Audio').replace(/\.[^.]+$/, '').trim().slice(0, 64) || 'Audio';
        const rec = {
          id: uid('tr'),
          title,
          kind: 'blob',
          mime: f.type || 'audio/mpeg',
          blob: f,
          order: Date.now() + added,
          createdAt: Date.now(),
        };
        await tio('readwrite', s => s.put(rec));
        plTracks.push(rec);
        added++;
      } catch (_) { toast('Could not add audio file'); }
    }
    if (added) {
      renderPlaylist();
      toast('Track added');
      if (!plCurId && plTracks.length) plSelect(plTracks[plTracks.length - added].id, false);
    }
  };
  if ($('#pl-list')) $('#pl-list').onclick = async e => {
    const btn = e.target.closest('[data-plact]');
    const row = e.target.closest('[data-pli]');
    if (!btn || !row) return;
    const id = row.dataset.pli;
    const idx = plTracks.findIndex(t => t.id === id);
    if (idx < 0) return;
    const act = btn.dataset.plact;
    const t = plTracks[idx];
    if (act === 'play') {
      if (t.id === plCurId && t.kind !== 'embed' && !plAudio.paused) plAudio.pause();
      else plSelect(t.id, true);
    } else if (act === 'up' || act === 'dn') {
      const ni = idx + (act === 'up' ? -1 : 1);
      if (ni < 0 || ni >= plTracks.length) return;
      [plTracks[idx], plTracks[ni]] = [plTracks[ni], plTracks[idx]];
      const base = Date.now();
      plTracks.forEach((x, k) => { x.order = base + k * 10; });
      try { await Promise.all(plTracks.map(x => tio('readwrite', s => s.put(x)))); } catch (_) {}
      renderPlaylist();
    } else if (act === 'rn') {
      openRn('custom', -1, async nm => {
        t.title = nm.slice(0, 64);
        try { await tio('readwrite', s => s.put(t)); } catch (_) {}
        renderPlaylist();
        toast('Track renamed');
      }, _t('Rename track'), t.title);
    } else if (act === 'del') {
      try { await tio('readwrite', s => s.delete(id)); } catch (_) {}
      plTracks.splice(idx, 1);
      if (plCurId === id) {
        plAudio.pause();
        plAudio.removeAttribute('src');
        plAudio.load();
        plRevoke();
        clearPlEmbed();
        plCurId = null;
        plPlaying = false;
        if ($('#pl-seek')) $('#pl-seek').value = '0';
        if ($('#pl-cur')) $('#pl-cur').textContent = '0:00';
        if ($('#pl-dur')) $('#pl-dur').textContent = '0:00';
      }
      renderPlaylist();
      toast('Track removed');
    }
  };

  // ---- Offline status & Service Worker ----
  addEventListener('offline', () => toast('You are offline — local projects stay saved'));
  addEventListener('online', () => toast('Back online'));

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    fetch('/sw.js', { method: 'HEAD', cache: 'no-store' }).then(res => {
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      if (res.ok && ct.includes('javascript')) navigator.serviceWorker.register('/sw.js').catch(() => {});
    }).catch(() => {});
  }

  // ---- Top overlay close & Android back-button guard ----
  function closeTopOverlay() {
    if (window.__TF_DRAW && window.__TF_DRAW.panelOpen) { window.__TF_DRAW.closePanel(); return true; }
    if ($('#txtmd') && !$('#txtmd').classList.contains('off')) { $('#txtmd').classList.add('off'); return true; }
    if ($('#bezmd') && !$('#bezmd').classList.contains('off')) { if (window.TFBezier) window.TFBezier.close(); else $('#bezmd').classList.add('off'); return true; }
    if ($('#auded') && !$('#auded').classList.contains('off')) { if (window.__TF_AUDIO) window.__TF_AUDIO.close(); else $('#auded').classList.add('off'); return true; }
    if (!$('#confmd').classList.contains('off')) { endConf(false); return true; }
    if (!$('#rn').classList.contains('off')) { $('#rnx').click(); return true; }
    if (accState.open) { closeAccPop(); return true; }
    const subs = ['#cpick', '#fpspick', '#szpick', '#appview'];
    for (const s of subs) {
      const el = $(s);
      if (el && !el.classList.contains('off')) {
        el.classList.add('off');
        if (s === '#fpspick') stopFpsAnim();
        if (s === '#appview') closeAccPop();
        return true;
      }
    }
    const sheets = ['#bgpat-sheet', '#hub-sort-sheet'];
    for (const s of sheets) {
      const el = $(s);
      if (el && !el.classList.contains('off')) { el.classList.add('off'); return true; }
    }
    for (const m of ['#musmd', '#kbdmd']) {
      const el = $(m);
      if (el && !el.classList.contains('off')) { el.classList.add('off'); return true; }
    }
    if (!$('#np').classList.contains('off')) { $('#np').classList.add('off'); return true; }
    if (!$('#set').classList.contains('off')) { $('#set').classList.add('off'); return true; }
    if (!$('#mview').classList.contains('off')) { closeMovieViewer(); return true; }
    return false;
  }
  window.closeTopOverlay = closeTopOverlay;

  // Handle mobile/browser back button cleanly without closing the app
  addEventListener('popstate', () => {
    _pushedGuard = false;
    if (closeTopOverlay()) {
      try { history.pushState({ smm: 'ov' }, ''); _pushedGuard = true; } catch (_) {}
      return;
    }
    if (!document.body.classList.contains('hub-open')) {
      window.openPj();
    }
  });

  // Legacy autosave migration (animador.auto -> animlib.p)
  async function migrateLegacyAuto() {
    try {
      if (localStorage.getItem('tf_legacy_migrated') === '1') return false;
    } catch (_) {}
    try {
      const o = await idb('get', 'auto');
      let recovered = false;
      if (o && ((Array.isArray(o.layers) && o.layers.length) || (Array.isArray(o.syms) && o.syms.length))) {
        const all = ((await pio('readonly', s => s.getAll())) || []).filter(p => p && !p._bak && !String(p.id || '').endsWith('__bak'));
        const pid = o.pid || ('p_auto_' + (o.t || Date.now()));
        if (!all.some(p => p.id === pid)) {
          await pio('readwrite', s => s.put({
            id: pid,
            pn: (o.pn || _t('Recovered project')).trim(),
            t: o.t || Date.now(),
            createdAt: o.t || Date.now(),
            order: o.t || Date.now(),
            th: '',
            trans: !!o.bgt,
            frames: o.frames || 1,
            durSec: (o.frames || 1) / (o.fps || 12),
            fps: o.fps || 12,
            W: o.W || 720,
            H: o.H || 480,
            data: { ...o, pid },
          }));
          recovered = true;
        }
        await idb('put', 'auto', null);
      }
      try { localStorage.setItem('tf_legacy_migrated', '1'); } catch (_) {}
      return recovered;
    } catch (_) {}
    return false;
  }

  let _hubBooting = false;
  window.__SMM_ON_LANG = () => {
    syncModeUI();
    if (!_hubBooting) renderHub();
    syncAppearanceUI();
    renderPlaylist();
    if ($('#hub-sort-sheet') && !$('#hub-sort-sheet').classList.contains('off')) renderSortSheet();
    if ($('#np') && !$('#np').classList.contains('off')) {
      $('#npt').textContent = _t(npMode === 'resize' ? 'Project settings' : 'New project');
      $('#npc').textContent = _t(npMode === 'resize' ? 'SAVE CHANGES' : 'CREATE PROJECT');
      renderNpPreview();
    }
    if ($('#fpspick') && !$('#fpspick').classList.contains('off')) setFpsVal(fpsVal, false);
    if ($('#szpick') && !$('#szpick').classList.contains('off')) renderSizeList();
    if (typeof renderEzl === 'function') renderEzl();
    if (window.__TF_DRAW && typeof window.__TF_DRAW.refreshLang === 'function') window.__TF_DRAW.refreshLang();
    if (window.__TF_AUDIO && typeof window.__TF_AUDIO.refreshLang === 'function') window.__TF_AUDIO.refreshLang();
    if (window.TFBezier && typeof window.TFBezier.refreshLang === 'function') window.TFBezier.refreshLang();
    if (window.TFVisualizer && typeof window.TFVisualizer.refreshLang === 'function') window.TFVisualizer.refreshLang();
  };

  // Init — apply saved language BEFORE the single boot renderHub() so IndexedDB is read only once
  try { tickify(); } catch (e) { console.error(e); }
  syncModeUI();
  renderIcons();
  syncAppearanceUI();
  loadPlaylist();
  _hubBooting = true;
  if (cfg.lang && cfg.lang !== 'en' && typeof window.setLang === 'function') window.setLang(cfg.lang);
  _hubBooting = false;
  window.__TF_BOOT_READY = renderHub().catch(() => {});
  setTimeout(() => {
    migrateLegacyAuto().then(recovered => { if (recovered) renderHub(); }).catch(() => {});
  }, 400);
  thumbs();
})();
