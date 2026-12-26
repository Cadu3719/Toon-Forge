/* Virtual Camera & Visual Multi-Track Camera Editor (Stage Preview, Focus/Zoom/Tilt Tracks, Live Scrubbing) */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const uid = () => 'cev_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);

  const CAM = {
    on: 0,
    kf: {},
    events: [], // [{ id, frame, type: 'move'|'zoom'|'tilt', dur, ease, x, y, z, r, targetType, targetId }]
    cfg: { passepartout: 1, previewOnStage: 0 },
  };
  window.CAM = CAM;
  const pcx = $('#pc') ? $('#pc').getContext('2d') : null;

  const CURVES = [
    ['sine:inout', 'Smooth'],
    ['cubic:out', 'Ease out'],
    ['cubic:in', 'Ease in'],
    ['expo:out', 'Fast out'],
    ['linear:in', 'Linear'],
    ['back:out', 'Back'],
    ['hold', 'Snap / Cut'],
  ];

  function evalEase(tw, u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    if (!tw || tw === 'linear:in') return u;
    if (tw === 'hold') return 0;
    if (tw === 'expo:out') return 1 - Math.pow(2, -10 * u);
    if (typeof ezf === 'function') {
      try { return ezf(tw)(u); } catch (_) {}
    }
    return 1 - Math.pow(1 - u, 3);
  }

  function resolveTargetPoint(targetType, targetId, t) {
    if (!targetType || !targetId) return null;
    if (targetType === 'layer' && typeof layers !== 'undefined') {
      const l = layers.find(x => x && String(x.id) === String(targetId));
      if (l) {
        const p = typeof pose === 'function' ? pose(l, t) : (l.f && l.f[0]);
        const s = typeof syms !== 'undefined' ? syms[l.s] : null;
        if (p && s && typeof mat === 'function') {
          try {
            const pt = mat(p, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
            return { x: pt.x, y: pt.y };
          } catch (_) {}
        }
        if (p) return { x: p.x ?? W / 2, y: p.y ?? H / 2 };
      }
    }
    if (targetType === 'folder' && typeof lfolders !== 'undefined' && typeof folderPose === 'function') {
      const fld = lfolders.find(x => x && String(x.id) === String(targetId));
      if (fld) {
        const fp0 = folderPose(fld, t);
        return { x: fp0.x ?? W / 2, y: fp0.y ?? H / 2 };
      }
    }
    return null;
  }

  function baseAt(t) {
    const k = Object.keys(CAM.kf).map(Number).sort((a, b) => a - b);
    let state;
    if (!k.length) {
      state = { x: W / 2, y: H / 2, z: 1, r: 0, tw: 'sine:inout' };
    } else if (t <= ts(k[0])) {
      const f0 = CAM.kf[k[0]];
      state = { x: f0.x ?? W / 2, y: f0.y ?? H / 2, z: f0.z ?? 1, r: f0.r || 0, tw: f0.tw || 'sine:inout' };
    } else {
      const last = k[k.length - 1];
      if (t >= ts(last)) {
        const fl = CAM.kf[last];
        state = { x: fl.x ?? W / 2, y: fl.y ?? H / 2, z: fl.z ?? 1, r: fl.r || 0, tw: fl.tw || 'sine:inout' };
      } else {
        state = { x: W / 2, y: H / 2, z: 1, r: 0, tw: 'sine:inout' };
        for (let j = 0; j < k.length - 1; j++) {
          const a = ts(k[j]), b = ts(k[j + 1]);
          if (t >= a && t <= b) {
            const u = clamp((t - a) / (b - a || 1), 0, 1);
            const A = CAM.kf[k[j]], B = CAM.kf[k[j + 1]];
            const tw = A.tw || 'sine:inout';
            const w = evalEase(tw, u);
            state = {
              x: (A.x ?? W / 2) + ((B.x ?? W / 2) - (A.x ?? W / 2)) * w,
              y: (A.y ?? H / 2) + ((B.y ?? H / 2) - (A.y ?? H / 2)) * w,
              z: (A.z ?? 1) + ((B.z ?? 1) - (A.z ?? 1)) * w,
              r: (A.r || 0) + ((B.r || 0) - (A.r || 0)) * w,
              tw,
            };
            break;
          }
        }
      }
    }

    const evs = (Array.isArray(CAM.events) ? CAM.events : [])
      .filter(ev => ev && (ev.type === 'move' || ev.type === 'zoom' || ev.type === 'tilt') && ev.frame != null)
      .slice()
      .sort((a, b) => a.frame - b.frame);

    for (const ev of evs) {
      const tStart = ts(ev.frame);
      if (t < tStart) continue;
      const durFrames = Math.max(0, Math.round(ev.dur || 0));
      const tEnd = durFrames > 0 ? ts(Math.min(frames - 1, ev.frame + durFrames)) : tStart;
      const spanT = Math.max(0, tEnd - tStart);
      const u = spanT <= 0 ? 1 : clamp((t - tStart) / spanT, 0, 1);
      const w = ev.ease === 'hold' ? (u >= 1 ? 1 : 0) : evalEase(ev.ease || 'cubic:out', u);

      if (ev.type === 'move') {
        const tgt = resolveTargetPoint(ev.targetType, ev.targetId, t);
        const tx = tgt ? tgt.x : (ev.x ?? state.x);
        const ty = tgt ? tgt.y : (ev.y ?? state.y);
        state.x = state.x + (tx - state.x) * w;
        state.y = state.y + (ty - state.y) * w;
      } else if (ev.type === 'zoom') {
        const tz = clamp(ev.z ?? state.z, 0.15, 8);
        state.z = state.z + (tz - state.z) * w;
      } else if (ev.type === 'tilt') {
        const trVal = clamp(ev.r ?? state.r, -180, 180);
        state.r = state.r + (trVal - state.r) * w;
      }
    }

    return state;
  }

  function at(t) {
    return baseAt(t);
  }

  const hasCamData = () =>
    Object.keys(CAM.kf).length > 0 ||
    (Array.isArray(CAM.events) && CAM.events.some(e => e && (e.type === 'move' || e.type === 'zoom' || e.type === 'tilt')));

  const camMat = c =>
    new DOMMatrix()
      .translate(W / 2, H / 2)
      .rotate(c.r || 0)
      .scale(c.z || 1)
      .translate(-(c.x ?? W / 2), -(c.y ?? H / 2));

  let useCam = 0, curT = 0;
  let forceCameraOutput = false;
  const _r = render;
  render = function (c, t, bg) {
    const isMain = typeof cx !== 'undefined' && c === cx;
    const isExp = !!(window.__TF_EXPORTING && !window.__TF_ATLAS_PACKING && bg !== 0);
    const isStagePrev = isMain && !!(CAM.cfg && CAM.cfg.previewOnStage) && !CAM.on;
    useCam = hasCamData() && (forceCameraOutput || c === pcx || isExp || isStagePrev) ? 1 : 0;
    curT = t;
    try {
      return _r(c, t, bg);
    } finally {
      useCam = 0;
    }
  };

  const _p = paintLayer;
  paintLayer = function (c, l, t, isMaskChild, skipFolderOp) {
    if (!useCam) return _p(c, l, t, isMaskChild, skipFolderOp);
    const o = BK;
    const m = camMat(at(curT));
    BK = o ? { ...o, m: o.m.multiply(m) } : { m, w: W, h: H };
    try {
      _p(c, l, t, isMaskChild, skipFolderOp);
    } finally {
      BK = o;
    }
  };

  const geo = () => {
    const c = at(ts(cur));
    const z = Math.max(0.05, c.z || 1);
    const w = W / z, h = H / z;
    return {
      c, w, h,
      pts: {
        tl: [c.x - w / 2, c.y - h / 2],
        tr: [c.x + w / 2, c.y - h / 2],
        br: [c.x + w / 2, c.y + h / 2],
        bl: [c.x - w / 2, c.y + h / 2],
      },
    };
  };

  function drawCameraOverlayBox(ctx, c2s, showGrid = true, dimOutside = true) {
    const g = geo();
    const [x0, y0] = c2s(g.c.x - g.w / 2, g.c.y - g.h / 2);
    const [x1, y1] = c2s(g.c.x + g.w / 2, g.c.y + g.h / 2);
    const rw = x1 - x0, rh = y1 - y0;
    const [cx_, cy_] = c2s(g.c.x, g.c.y);
    const col = (typeof cfg !== 'undefined' && cfg.c3) || '#22b8a6';
    const arm = Math.max(10, Math.min(24, Math.min(rw, rh) * 0.16, ((typeof cfg !== 'undefined' && cfg.hs) || 10) * 1.9));
    const cw = ctx.canvas.width || 2000;
    const ch = ctx.canvas.height || 2000;

    ctx.save();
    if (g.c.r) {
      ctx.translate(cx_, cy_);
      ctx.rotate((-g.c.r * Math.PI) / 180);
      ctx.translate(-cx_, -cy_);
    }

    if (dimOutside) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.46)';
      ctx.beginPath();
      ctx.rect(0, 0, cw, ch);
      ctx.rect(x0, y0, rw, rh);
      ctx.fill('evenodd');
    } else {
      ctx.fillStyle = 'rgba(34,184,166,0.06)';
      ctx.fillRect(x0, y0, rw, rh);
    }

    ctx.lineWidth = 3.2;
    ctx.strokeStyle = 'rgba(0,0,0,0.72)';
    ctx.strokeRect(x0, y0, rw, rh);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = col;
    ctx.strokeRect(x0, y0, rw, rh);

    if (showGrid && rw > 90 && rh > 65) {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0 + rw / 3, y0); ctx.lineTo(x0 + rw / 3, y1);
      ctx.moveTo(x0 + (2 * rw) / 3, y0); ctx.lineTo(x0 + (2 * rw) / 3, y1);
      ctx.moveTo(x0, y0 + rh / 3); ctx.lineTo(x1, y0 + rh / 3);
      ctx.moveTo(x0, y0 + (2 * rh) / 3); ctx.lineTo(x1, y0 + (2 * rh) / 3);
      ctx.stroke();
      ctx.restore();
    }

    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';
    for (const [bx, by, fx, fy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]]) {
      ctx.beginPath();
      ctx.moveTo(bx, by + fy * arm);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + fx * arm, by);
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(0,0,0,0.78)';
      ctx.stroke();
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = col;
      ctx.stroke();
    }

    const rr = Math.max(8, ((typeof cfg !== 'undefined' && cfg.hs) || 10) * 0.9);
    ctx.beginPath();
    ctx.arc(cx_, cy_, rr, 0, Math.PI * 2);
    ctx.moveTo(cx_ - rr - 6, cy_); ctx.lineTo(cx_ - 3, cy_);
    ctx.moveTo(cx_ + 3, cy_); ctx.lineTo(cx_ + rr + 6, cy_);
    ctx.moveTo(cx_, cy_ - rr - 6); ctx.lineTo(cx_, cy_ - 3);
    ctx.moveTo(cx_, cy_ + 3); ctx.lineTo(cx_, cy_ + rr + 6);
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = 'rgba(0,0,0,0.78)';
    ctx.stroke();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = col;
    ctx.stroke();

    const tag = `CAM ${Math.round(g.c.z * 100)}%${Math.abs(g.c.r || 0) >= 0.5 ? ` · ${Math.round(g.c.r)}°` : ''}`;
    ctx.font = '600 11px "JetBrains Mono", monospace';
    const tw = ctx.measureText(tag).width;
    ctx.fillStyle = 'rgba(18,18,22,0.86)';
    ctx.fillRect(x0 + 6, y0 + 6, tw + 10, 18);
    ctx.fillStyle = col;
    ctx.textBaseline = 'middle';
    ctx.fillText(tag, x0 + 11, y0 + 15);
    ctx.restore();
  }

  function drawOv(ctx, c2s) {
    if (!CAM.on || E) return;
    drawCameraOverlayBox(ctx, c2s, true, CAM.cfg.passepartout !== 0);
  }

  function listFocusTargets() {
    const out = [{ val: 'center', label: _t('Stage center') }];
    if (typeof lfolders !== 'undefined' && Array.isArray(lfolders)) {
      lfolders.forEach(f => {
        if (f && f.name) out.push({ val: 'folder:' + f.id, label: _t('Folder') + ': ' + f.name });
      });
    }
    if (typeof layers !== 'undefined' && Array.isArray(layers)) {
      layers.forEach(l => {
        if (l && l.vis && !l.isNull) out.push({ val: 'layer:' + l.id, label: l.n });
      });
    }
    return out;
  }

  function ensureCamKeyAt(frameIdx) {
    if (!CAM.kf[frameIdx]) {
      const curPose = baseAt(ts(frameIdx));
      CAM.kf[frameIdx] = { x: curPose.x, y: curPose.y, z: curPose.z, r: curPose.r || 0, tw: curPose.tw || 'cubic:out' };
    }
    return CAM.kf[frameIdx];
  }

  // ===== Full Visual Multi-Track Camera Editor (#tf-cam-editor) =====
  let edHost = null;
  let edOpen = false;
  let edPlay = false;
  let edPlayTimer = 0;
  let edPxPerF = 24;
  let edShowGrid = true;
  let edOutputView = false;
  let edViewZoom = 1;
  let selEventId = null;

  function ensureEventsList() {
    if (!Array.isArray(CAM.events)) CAM.events = [];
    return CAM.events;
  }

  function getSelectedEvent() {
    const evs = ensureEventsList();
    return evs.find(e => e && e.id === selEventId) || null;
  }

  function addCamEvent(type, atFrame = cur, opts = {}) {
    if (typeof cfg !== 'undefined' && cfg.simple) return null;
    ensureEventsList();
    const fr = clamp(Math.round(atFrame), 0, Math.max(0, frames - 1));
    const st = baseAt(ts(fr));
    const ev = {
      id: uid(),
      frame: fr,
      type: type === 'zoom' ? 'zoom' : (type === 'tilt' ? 'tilt' : 'move'),
      dur: clamp(opts.dur != null ? opts.dur : 8, 0, Math.max(0, frames - 1)),
      ease: opts.ease || 'cubic:out',
      x: opts.x != null ? opts.x : Math.round(st.x * 10) / 10,
      y: opts.y != null ? opts.y : Math.round(st.y * 10) / 10,
      z: opts.z != null ? opts.z : (type === 'zoom' ? Math.round(clamp(st.z * 1.25, 0.25, 4) * 100) / 100 : st.z),
      r: opts.r != null ? opts.r : (type === 'tilt' ? 8 : (st.r || 0)),
      targetType: opts.targetType || '',
      targetId: opts.targetId || '',
    };
    CAM.events.push(ev);
    CAM.events.sort((a, b) => a.frame - b.frame);
    selEventId = ev.id;
    dirty++;
    if (typeof window.scheduleSave === 'function') window.scheduleSave();
    return ev;
  }

  function targetNameForEv(ev) {
    if (!ev) return '';
    if (ev.type === 'zoom') return `${Math.round((ev.z || 1) * 100)}%`;
    if (ev.type === 'tilt') return `${Math.round(ev.r || 0)}°`;
    if (ev.targetType && ev.targetId) {
      const tgt = listFocusTargets().find(t => t.val === `${ev.targetType}:${ev.targetId}`);
      if (tgt) return tgt.label;
    }
    if (Math.abs((ev.x ?? W / 2) - W / 2) < 4 && Math.abs((ev.y ?? H / 2) - H / 2) < 4) return _t('Stage center');
    return `${Math.round(ev.x ?? W / 2)}, ${Math.round(ev.y ?? H / 2)}`;
  }

  function findActiveOrNearestMove(frameIdx) {
    const evs = ensureEventsList().filter(e => e && e.type === 'move');
    return evs.find(e => e.id === selEventId) || evs.find(e => frameIdx >= e.frame && frameIdx <= e.frame + Math.max(0, e.dur || 0)) || null;
  }

  function getEditorStageMap(cvEl) {
    const cw = cvEl.width || 640;
    const ch = cvEl.height || 360;
    const pad = edOutputView ? 12 : 48;
    const k = Math.min(Math.max(10, cw - pad * 2) / Math.max(1, W), Math.max(10, ch - pad * 2) / Math.max(1, H)) * edViewZoom;
    const ox = cw / 2 - (W * k) / 2;
    const oy = ch / 2 - (H * k) / 2;
    return {
      k, ox, oy, cw, ch,
      c2s: (x, y) => [ox + x * k, oy + y * k],
      s2c: (sx, sy) => [(sx - ox) / k, (sy - oy) / k],
    };
  }

  let stageRaf = 0;
  function drawEditorStage() {
    if (!edOpen || !edHost) return;
    const cvEl = edHost.querySelector('#tfce-cv');
    const wrap = edHost.querySelector('#tfce-stage-wrap');
    if (!cvEl || !wrap || !W || !H) return;
    const rw = Math.max(240, wrap.clientWidth - 16);
    const rh = Math.max(160, wrap.clientHeight - 16);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const tw = Math.round(rw * dpr);
    const th = Math.round(rh * dpr);
    if (cvEl.width !== tw || cvEl.height !== th) {
      cvEl.width = tw;
      cvEl.height = th;
      cvEl.style.width = rw + 'px';
      cvEl.style.height = rh + 'px';
    }
    const g = cvEl.getContext('2d');
    const m = getEditorStageMap(cvEl);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, tw, th);

    // Checkerboard dark backdrop
    g.fillStyle = '#0c0d11';
    g.fillRect(0, 0, tw, th);

    // Render full scene at cur frame
    const prevBK = BK;
    const prevForce = forceCameraOutput;
    BK = { m: new DOMMatrix().translate(m.ox, m.oy).scale(m.k, m.k), w: tw, h: th };
    forceCameraOutput = edOutputView;
    try {
      g.save();
      if (edOutputView) {
        g.beginPath();
        g.rect(m.ox, m.oy, W * m.k, H * m.k);
        g.clip();
      }
      render(g, ts(cur), cfg.bgt ? 0 : 2);
      g.restore();
    } finally {
      forceCameraOutput = prevForce;
      BK = prevBK;
    }

    // Draw stage boundary border & overlay framing box when in Editor view
    g.save();
    g.strokeStyle = 'rgba(255,255,255,0.18)';
    g.lineWidth = 1.2 * dpr;
    g.strokeRect(m.ox, m.oy, W * m.k, H * m.k);

    if (!edOutputView) {
      drawCameraOverlayBox(g, m.c2s, edShowGrid, CAM.cfg.passepartout !== 0);

      // Draw subtle focus target pins for active layers/folders so clicking targets on stage is effortless
      const tCur = ts(cur);
      listFocusTargets().slice(1, 14).forEach(tgt => {
        const [tp, id] = tgt.val.split(':');
        const pt = resolveTargetPoint(tp, id, tCur);
        if (!pt) return;
        const [px, py] = m.c2s(pt.x, pt.y);
        g.fillStyle = 'rgba(250, 204, 21, 0.85)';
        g.strokeStyle = '#09090b';
        g.lineWidth = 1.6 * dpr;
        g.beginPath();
        g.arc(px, py, 4.5 * dpr, 0, Math.PI * 2);
        g.fill();
        g.stroke();
      });
    }
    g.restore();

    // Sync HUD badges
    const state = baseAt(ts(cur));
    const stEl = edHost.querySelector('#tfce-status');
    if (stEl) {
      const sec = (ts(cur) / Math.max(1, fps || 12)).toFixed(2);
      stEl.textContent = `F${cur + 1}/${frames} · ${sec}s · ${Math.round(state.z * 100)}%`;
    }
    const ph = edHost.querySelector('#tfce-ph');
    if (ph) ph.style.left = Math.round(cur * edPxPerF) + 'px';
  }

  function schedEditorStage() {
    if (stageRaf) return;
    stageRaf = requestAnimationFrame(() => {
      stageRaf = 0;
      drawEditorStage();
    });
  }

  function buildEaseMiniSvg(tw) {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      const y = clamp(evalEase(tw, u), -0.25, 1.25);
      pts.push(`${(4 + u * 36).toFixed(1)},${(22 - y * 18).toFixed(1)}`);
    }
    return `<svg viewBox="0 0 44 26" width="44" height="26" class="tfce-esvg"><path d="M 4 22 L 40 4" stroke="rgba(255,255,255,0.14)" stroke-width="1" fill="none"/><polyline points="${pts.join(' ')}" stroke="var(--c1)" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  }

  function renderEditorTimeline() {
    if (!edOpen || !edHost) return;
    const sc = edHost.querySelector('#tfce-tl-scroll');
    const inner = edHost.querySelector('#tfce-tl-inner');
    if (!inner) return;

    const totalW = Math.max((sc ? sc.clientWidth : 400), frames * edPxPerF + 64);
    const evs = ensureEventsList().filter(e => e && (e.type === 'move' || e.type === 'zoom' || e.type === 'tilt'));
    const tracksDef = [
      { id: 'move', label: _t('Move Camera'), color: '#22b8a6' },
      { id: 'zoom', label: _t('Zoom Camera'), color: '#38bdf8' },
      { id: 'tilt', label: _t('Tilt'), color: '#f59e0b' },
    ];

    const tickStep = edPxPerF < 16 ? 5 : (edPxPerF < 28 ? 2 : 1);
    let rulerH = `<div class="tfce-ruler" id="tfce-ruler" style="width:${totalW}px">`;
    for (let f = 0; f < frames; f += tickStep) {
      rulerH += `<span class="tfce-tick" style="left:${Math.round(f * edPxPerF)}px">F${f + 1}</span>`;
    }
    rulerH += `</div>`;

    const tracksH = tracksDef.map(td => {
      const list = evs.filter(e => e.type === td.id);
      const strips = list.map(ev => {
        const left = Math.round(ev.frame * edPxPerF);
        const spanF = Math.max(1, ev.dur || 1);
        const width = Math.max(Math.max(26, edPxPerF - 2), Math.round(spanF * edPxPerF));
        const on = ev.id === selEventId;
        const lbl = targetNameForEv(ev);
        return `<div class="tfce-ev${on ? ' on' : ''}" data-evid="${ev.id}" style="left:${left}px;width:${width}px;--evc:${td.color}">` +
          `<span class="tfce-ev-lbl">${esc(lbl)} · ${ev.dur || 0}f</span>` +
          `<i class="tfce-ev-grip" data-evgrip="${ev.id}" title="${esc(_t('Duration (frames)'))}"></i>` +
        `</div>`;
      }).join('');
      return `<div class="tfce-lane" data-elane="${td.id}" style="width:${totalW}px">${strips}</div>`;
    }).join('');

    // Legacy keyframe markers strip in ruler
    const kfDots = Object.keys(CAM.kf || {}).map(Number).filter(f => f >= 0 && f < frames).map(f =>
      `<span class="tfce-kfd" style="left:${Math.round(f * edPxPerF + edPxPerF * 0.4)}px" title="Key F${f + 1}">◆</span>`
    ).join('');

    inner.style.width = totalW + 'px';
    inner.innerHTML =
      rulerH +
      `<div class="tfce-kfbar">${kfDots}</div>` +
      tracksH +
      `<div class="tfce-ph" id="tfce-ph" style="left:${Math.round(cur * edPxPerF)}px"><div class="tfce-ph-head" id="tfce-ph-head"></div></div>`;
  }

  function renderEditorSide() {
    if (!edOpen || !edHost) return;
    const side = edHost.querySelector('#tfce-side');
    if (!side) return;
    const st = baseAt(ts(cur));
    const ev = getSelectedEvent();
    const targets = listFocusTargets();
    const isKfAtCur = !!CAM.kf[cur];

    side.innerHTML =
      `<div class="tf-sec">` +
        `<div class="tf-sec-title"><span>${esc(_t('Focus on'))} · F${cur + 1}</span><span class="tf-val">${Math.round(st.z * 100)}%</span></div>` +
        `<div class="tfce-tchips">` +
          targets.map(t => `<button type="button" class="tf-chip" data-cfoc="${esc(t.val)}">${esc(t.label)}</button>`).join('') +
        `</div>` +
        `<div class="tf-grid-4">` +
          [0.5, 0.75, 1, 1.5, 2].map(zv =>
            `<button type="button" class="tf-chip${Math.abs(st.z - zv) < 0.05 ? ' on' : ''}" data-czp="${zv}">${zv}×</button>`
          ).join('') +
        `</div>` +
        `<label class="tf-row"><span>${esc(_t('Zoom'))}</span><input type="range" id="tfce-z" min="25" max="400" step="5" value="${Math.round(st.z * 100)}"><span class="tf-val">${Math.round(st.z * 100)}%</span></label>` +
        `<label class="tf-row"><span>${esc(_t('Tilt'))}</span><input type="range" id="tfce-r" min="-45" max="45" step="0.5" value="${Math.round((st.r || 0) * 10) / 10}"><span class="tf-val">${Math.round(st.r || 0)}°</span></label>` +
        `<div class="tf-grid-2">` +
          `<button type="button" class="tf-chip${isKfAtCur ? ' on' : ''}" id="tfce-kset">${esc(_t(isKfAtCur ? 'Update keyframe' : 'Set keyframe'))}</button>` +
          `<button type="button" class="tf-chip" id="tfce-krm">${esc(_t('Remove key'))}</button>` +
        `</div>` +
      `</div>` +
      (ev ? (
        `<div class="tf-sec tfce-evbox">` +
          `<div class="tf-sec-title">` +
            `<span>${esc(ev.type === 'zoom' ? _t('Zoom Camera') : (ev.type === 'tilt' ? _t('Tilt') : _t('Move Camera')))} · F${ev.frame + 1}</span>` +
            `<button type="button" class="tf-chip danger" id="tfce-evdel" style="height:24px;padding:0 8px">✕</button>` +
          `</div>` +
          `<label class="tf-row"><span>${esc(_t('Frame'))}</span><input type="number" id="tfce-evf" min="1" max="${frames}" value="${ev.frame + 1}"></label>` +
          `<label class="tf-row"><span>${esc(_t('Duration (frames)'))}</span><input type="range" id="tfce-evdur-r" min="0" max="${Math.max(24, frames)}" value="${ev.dur || 0}"><input type="number" id="tfce-evdur" min="0" max="240" value="${ev.dur || 0}" style="width:54px"></label>` +
          `<div class="tf-row"><span>${esc(_t('Ease Curve'))}</span>${buildEaseMiniSvg(ev.ease || 'cubic:out')}<select id="tfce-evease" style="flex:1">${CURVES.map(([v, lb]) => `<option value="${v}"${(ev.ease || 'cubic:out') === v ? ' selected' : ''}>${esc(_t(lb))}</option>`).join('')}</select></div>` +
          (ev.type === 'move' ? (
            `<label class="tf-row"><span>${esc(_t('Focus target'))}</span><select id="tfce-evtgt">` +
              `<option value="">${esc(_t('Custom X / Y'))}</option>` +
              `<option value="center"${ev.targetType === 'center' ? ' selected' : ''}>${esc(_t('Stage center'))}</option>` +
              targets.slice(1).map(t => `<option value="${esc(t.val)}"${ev.targetType && ev.targetType + ':' + ev.targetId === t.val ? ' selected' : ''}>${esc(t.label)}</option>`).join('') +
            `</select></label>` +
            (!ev.targetId && ev.targetType !== 'center'
              ? `<div class="tf-grid-2"><label class="tf-row"><span>X</span><input type="number" id="tfce-evx" value="${Math.round(ev.x ?? W / 2)}"></label><label class="tf-row"><span>Y</span><input type="number" id="tfce-evy" value="${Math.round(ev.y ?? H / 2)}"></label></div>`
              : '')
          ) : ev.type === 'zoom' ? (
            `<label class="tf-row"><span>${esc(_t('Target Zoom'))}</span><input type="range" id="tfce-evz" min="25" max="400" step="5" value="${Math.round((ev.z || 1) * 100)}"><span class="tf-val">${Math.round((ev.z || 1) * 100)}%</span></label>`
          ) : (
            `<label class="tf-row"><span>${esc(_t('Tilt'))}</span><input type="range" id="tfce-evr" min="-45" max="45" step="0.5" value="${Math.round((ev.r || 0) * 10) / 10}"><span class="tf-val">${Math.round(ev.r || 0)}°</span></label>`
          )) +
        `</div>`
      ) : (
        `<div class="tf-sec">` +
          `<div class="tf-sec-title"><span>${esc(_t('Camera Events'))}</span></div>` +
          `<p class="tf-note">${esc(_t('Add smooth camera pans or zoom transitions over any duration.'))}</p>` +
          `<div class="tf-grid-3">` +
            `<button type="button" class="tf-chip acc" data-cadd="move">+ ${_t('Move')}</button>` +
            `<button type="button" class="tf-chip acc" data-cadd="zoom">+ ${_t('Zoom')}</button>` +
            `<button type="button" class="tf-chip acc" data-cadd="tilt">+ ${_t('Tilt')}</button>` +
          `</div>` +
        `</div>`
      ));

    // Focus target click
    side.querySelectorAll('[data-cfoc]').forEach(btn => {
      btn.onclick = () => {
        const val = btn.dataset.cfoc;
        const activeEv = ev && ev.type === 'move' ? ev : findActiveOrNearestMove(cur);
        if (activeEv) {
          if (val === 'center') {
            activeEv.targetType = 'center'; activeEv.targetId = ''; activeEv.x = W / 2; activeEv.y = H / 2;
          } else {
            const [tp, id] = val.split(':');
            activeEv.targetType = tp; activeEv.targetId = id;
            const pt = resolveTargetPoint(tp, id, ts(cur));
            if (pt) { activeEv.x = pt.x; activeEv.y = pt.y; }
          }
          selEventId = activeEv.id;
        } else {
          const kf = ensureCamKeyAt(cur);
          if (val === 'center') { kf.x = W / 2; kf.y = H / 2; }
          else {
            const [tp, id] = val.split(':');
            const pt = resolveTargetPoint(tp, id, ts(cur));
            if (pt) { kf.x = pt.x; kf.y = pt.y; }
          }
        }
        dirty++; window.scheduleSave?.();
        schedEditorStage(); renderEditorTimeline(); renderEditorSide();
      };
    });

    side.querySelectorAll('[data-czp]').forEach(btn => {
      btn.onclick = () => {
        const zv = parseFloat(btn.dataset.czp);
        if (ev && ev.type === 'zoom') ev.z = zv;
        else ensureCamKeyAt(cur).z = zv;
        dirty++; window.scheduleSave?.();
        schedEditorStage(); renderEditorTimeline(); renderEditorSide();
      };
    });

    const rz = side.querySelector('#tfce-z');
    if (rz) {
      rz.oninput = () => {
        const v = clamp(parseFloat(rz.value) / 100, 0.25, 4);
        if (ev && ev.type === 'zoom') ev.z = v;
        else ensureCamKeyAt(cur).z = v;
        rz.nextElementSibling.textContent = `${Math.round(v * 100)}%`;
        dirty++; schedEditorStage();
      };
      rz.onchange = () => { window.scheduleSave?.(); renderEditorTimeline(); };
    }
    const rr = side.querySelector('#tfce-r');
    if (rr) {
      rr.oninput = () => {
        const v = clamp(parseFloat(rr.value) || 0, -45, 45);
        if (ev && ev.type === 'tilt') ev.r = v;
        else ensureCamKeyAt(cur).r = v;
        rr.nextElementSibling.textContent = `${Math.round(v)}°`;
        dirty++; schedEditorStage();
      };
      rr.onchange = () => { window.scheduleSave?.(); renderEditorTimeline(); };
    }

    const kset = side.querySelector('#tfce-kset');
    if (kset) kset.onclick = () => { camKf(); schedEditorStage(); renderEditorTimeline(); renderEditorSide(); };
    const krm = side.querySelector('#tfce-krm');
    if (krm) krm.onclick = () => { camRm(); schedEditorStage(); renderEditorTimeline(); renderEditorSide(); };

    side.querySelectorAll('[data-cadd]').forEach(btn => {
      btn.onclick = () => {
        addCamEvent(btn.dataset.cadd, cur);
        schedEditorStage(); renderEditorTimeline(); renderEditorSide();
      };
    });

    if (ev) {
      side.querySelector('#tfce-evdel').onclick = () => {
        CAM.events = ensureEventsList().filter(x => x.id !== ev.id);
        selEventId = null;
        dirty++; window.scheduleSave?.();
        schedEditorStage(); renderEditorTimeline(); renderEditorSide();
      };
      const evf = side.querySelector('#tfce-evf');
      if (evf) evf.onchange = () => {
        ev.frame = clamp((parseInt(evf.value, 10) || 1) - 1, 0, Math.max(0, frames - 1));
        dirty++; window.scheduleSave?.();
        schedEditorStage(); renderEditorTimeline(); renderEditorSide();
      };
      const syncDur = val => {
        ev.dur = clamp(parseInt(val, 10) || 0, 0, 240);
        const rEl = side.querySelector('#tfce-evdur-r');
        const nEl = side.querySelector('#tfce-evdur');
        if (rEl) rEl.value = String(ev.dur);
        if (nEl) nEl.value = String(ev.dur);
        dirty++; schedEditorStage(); renderEditorTimeline();
      };
      const dr = side.querySelector('#tfce-evdur-r');
      const dn = side.querySelector('#tfce-evdur');
      if (dr) { dr.oninput = () => syncDur(dr.value); dr.onchange = () => window.scheduleSave?.(); }
      if (dn) { dn.oninput = () => syncDur(dn.value); dn.onchange = () => window.scheduleSave?.(); }

      const ee = side.querySelector('#tfce-evease');
      if (ee) ee.onchange = () => {
        ev.ease = ee.value;
        dirty++; window.scheduleSave?.();
        schedEditorStage(); renderEditorSide();
      };
      const et = side.querySelector('#tfce-evtgt');
      if (et) et.onchange = () => {
        if (!et.value) { ev.targetType = ''; ev.targetId = ''; }
        else if (et.value === 'center') { ev.targetType = 'center'; ev.targetId = ''; ev.x = W / 2; ev.y = H / 2; }
        else { const [tp, id] = et.value.split(':'); ev.targetType = tp; ev.targetId = id; }
        dirty++; window.scheduleSave?.();
        schedEditorStage(); renderEditorTimeline(); renderEditorSide();
      };
      const ex = side.querySelector('#tfce-evx');
      if (ex) ex.oninput = () => { ev.x = parseFloat(ex.value) || 0; dirty++; schedEditorStage(); renderEditorTimeline(); };
      const ey = side.querySelector('#tfce-evy');
      if (ey) ey.oninput = () => { ev.y = parseFloat(ey.value) || 0; dirty++; schedEditorStage(); renderEditorTimeline(); };
      const ez = side.querySelector('#tfce-evz');
      if (ez) ez.oninput = () => {
        ev.z = clamp((parseFloat(ez.value) || 100) / 100, 0.2, 5);
        ez.nextElementSibling.textContent = `${Math.round(ev.z * 100)}%`;
        dirty++; schedEditorStage(); renderEditorTimeline();
      };
      const er = side.querySelector('#tfce-evr');
      if (er) er.oninput = () => {
        ev.r = clamp(parseFloat(er.value) || 0, -45, 45);
        er.nextElementSibling.textContent = `${Math.round(ev.r)}°`;
        dirty++; schedEditorStage(); renderEditorTimeline();
      };
    }
  }

  function stopEditorPlay() {
    if (!edPlay) return;
    edPlay = false;
    clearInterval(edPlayTimer);
    edPlayTimer = 0;
    const pb = edHost && edHost.querySelector('#tfce-play');
    if (pb && typeof icHTML === 'function') pb.innerHTML = icHTML('play');
  }

  function toggleEditorPlay() {
    if (edPlay) { stopEditorPlay(); return; }
    edPlay = true;
    const pb = edHost && edHost.querySelector('#tfce-play');
    if (pb && typeof icHTML === 'function') pb.innerHTML = icHTML('pause');
    const ms = Math.max(16, Math.round(1000 / Math.max(1, fps || 12)));
    edPlayTimer = setInterval(() => {
      if (!edOpen) { stopEditorPlay(); return; }
      cur = (cur + 1) % Math.max(1, frames);
      schedEditorStage();
      renderEditorSide();
    }, ms);
  }

  function ensureCamEditor() {
    if (edHost) return edHost;
    edHost = document.createElement('section');
    edHost.id = 'tf-cam-editor';
    edHost.className = 'tfce-root off';
    edHost.setAttribute('role', 'dialog');
    edHost.setAttribute('aria-modal', 'true');
    edHost.setAttribute('aria-label', _t('Camera'));

    edHost.innerHTML =
      `<header class="tfce-head">` +
        `<div class="tfce-hl">` +
          `<button type="button" class="ibtn sm" id="tfce-close" aria-label="${esc(_t('Done'))}" data-ic="check"></button>` +
          `<h3>${esc(_t('Camera'))}</h3>` +
          `<span class="tfce-status" id="tfce-status">F1</span>` +
        `</div>` +
        `<div class="tfce-hc">` +
          `<button type="button" class="ibtn sm" id="tfce-prev" aria-label="${esc(_t('Previous frame'))}" data-ic="prevf"></button>` +
          `<button type="button" class="btn-primary tfce-play" id="tfce-play" aria-label="${esc(_t('Play or pause'))}" data-ic="play"></button>` +
          `<button type="button" class="ibtn sm" id="tfce-next" aria-label="${esc(_t('Next frame'))}" data-ic="nextf"></button>` +
        `</div>` +
        `<div class="tfce-hr">` +
          `<button type="button" class="tf-chip" id="tfce-outbtn">${esc(_t('Preview'))}</button>` +
          `<button type="button" class="tf-chip on" id="tfce-gridbtn">${esc(_t('Grid'))}</button>` +
          `<button type="button" class="tf-chip" id="tfce-rst">${esc(_t('Reset'))}</button>` +
          `<button type="button" class="btn-primary sm" id="tfce-done">${esc(_t('Done'))}</button>` +
        `</div>` +
      `</header>` +
      `<div class="tfce-main">` +
        `<div class="tfce-stage-wrap" id="tfce-stage-wrap">` +
          `<canvas id="tfce-cv"></canvas>` +
          `<div class="tfce-stage-hint">${esc(_t('Drag inside the box to pan, or drag a corner to zoom.'))}</div>` +
        `</div>` +
        `<aside class="tfce-side" id="tfce-side"></aside>` +
      `</div>` +
      `<div class="tfce-tl">` +
        `<div class="tfce-tl-bar">` +
          `<div class="tfce-tl-bl">` +
            `<button type="button" class="tf-chip acc" data-caddt="move">+ ${esc(_t('Move Camera'))}</button>` +
            `<button type="button" class="tf-chip acc" data-caddt="zoom">+ ${esc(_t('Zoom Camera'))}</button>` +
            `<button type="button" class="tf-chip" data-caddt="tilt">+ ${esc(_t('Tilt'))}</button>` +
          `</div>` +
          `<div class="tfce-tl-br">` +
            `<button type="button" class="ibtn sm" id="tfce-zm">−</button>` +
            `<button type="button" class="ibtn sm" id="tfce-zp">+</button>` +
          `</div>` +
        `</div>` +
        `<div class="tfce-tl-grid">` +
          `<div class="tfce-heads">` +
            `<div class="tfce-rh-sp">${esc(_t('Timeline'))}</div>` +
            `<div class="tfce-th" style="--evc:#22b8a6"><span>${esc(_t('Move'))}</span></div>` +
            `<div class="tfce-th" style="--evc:#38bdf8"><span>${esc(_t('Zoom'))}</span></div>` +
            `<div class="tfce-th" style="--evc:#f59e0b"><span>${esc(_t('Tilt'))}</span></div>` +
          `</div>` +
          `<div class="tfce-tl-scroll" id="tfce-tl-scroll"><div class="tfce-tl-inner" id="tfce-tl-inner"></div></div>` +
        `</div>` +
      `</div>`;

    document.body.appendChild(edHost);
    if (typeof renderIcons === 'function') renderIcons(edHost);

    edHost.querySelector('#tfce-close').onclick = closeCamEditor;
    edHost.querySelector('#tfce-done').onclick = closeCamEditor;
    edHost.querySelector('#tfce-play').onclick = toggleEditorPlay;
    edHost.querySelector('#tfce-prev').onclick = () => {
      stopEditorPlay();
      cur = Math.max(0, cur - 1);
      schedEditorStage(); renderEditorSide();
    };
    edHost.querySelector('#tfce-next').onclick = () => {
      stopEditorPlay();
      cur = Math.min(Math.max(0, frames - 1), cur + 1);
      schedEditorStage(); renderEditorSide();
    };
    edHost.querySelector('#tfce-outbtn').onclick = e => {
      edOutputView = !edOutputView;
      e.currentTarget.classList.toggle('on', edOutputView);
      schedEditorStage();
    };
    edHost.querySelector('#tfce-gridbtn').onclick = e => {
      edShowGrid = !edShowGrid;
      e.currentTarget.classList.toggle('on', edShowGrid);
      schedEditorStage();
    };
    edHost.querySelector('#tfce-rst').onclick = () => {
      camRst();
      schedEditorStage(); renderEditorTimeline(); renderEditorSide();
    };
    edHost.querySelector('#tfce-zm').onclick = () => { edPxPerF = clamp(edPxPerF - 5, 10, 64); renderEditorTimeline(); };
    edHost.querySelector('#tfce-zp').onclick = () => { edPxPerF = clamp(edPxPerF + 5, 10, 64); renderEditorTimeline(); };

    edHost.querySelectorAll('[data-caddt]').forEach(btn => {
      btn.onclick = () => {
        addCamEvent(btn.dataset.caddt, cur);
        schedEditorStage(); renderEditorTimeline(); renderEditorSide();
      };
    });

    // Stage interactive pan/zoom drag inside Camera Editor
    const cvEl = edHost.querySelector('#tfce-cv');
    let stDrag = null;
    cvEl.addEventListener('pointerdown', e => {
      if (edOutputView) return;
      stopEditorPlay();
      const r = cvEl.getBoundingClientRect();
      const dpr = cvEl.width / Math.max(1, r.width);
      const sx = (e.clientX - r.left) * dpr;
      const sy = (e.clientY - r.top) * dpr;
      const m = getEditorStageMap(cvEl);
      const [wx, wy] = m.s2c(sx, sy);
      const g = geo();
      const hitR = 42 / Math.max(0.1, m.k);
      for (const pt of Object.values(g.pts)) {
        if (Math.hypot(wx - pt[0], wy - pt[1]) < hitR) {
          stDrag = { mode: 'zoom', pid: e.pointerId };
          break;
        }
      }
      if (!stDrag) {
        stDrag = { mode: 'move', pid: e.pointerId, dx: g.c.x - wx, dy: g.c.y - wy };
      }
      try { cvEl.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    });
    cvEl.addEventListener('pointermove', e => {
      if (!stDrag || e.pointerId !== stDrag.pid) return;
      const r = cvEl.getBoundingClientRect();
      const dpr = cvEl.width / Math.max(1, r.width);
      const [wx, wy] = getEditorStageMap(cvEl).s2c((e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr);
      const evSel = getSelectedEvent();
      if (stDrag.mode === 'move') {
        const nx = Math.round((wx + stDrag.dx) * 10) / 10;
        const ny = Math.round((wy + stDrag.dy) * 10) / 10;
        if (evSel && evSel.type === 'move' && Math.abs(cur - (evSel.frame + (evSel.dur || 0))) <= 1) {
          evSel.targetType = ''; evSel.targetId = ''; evSel.x = nx; evSel.y = ny;
        } else {
          const kf = ensureCamKeyAt(cur);
          kf.x = nx; kf.y = ny;
        }
      } else {
        const cNow = baseAt(ts(cur));
        const nz = Math.round(clamp(W / (2 * Math.max(12, Math.abs(wx - cNow.x))), 0.25, 4) * 100) / 100;
        if (evSel && evSel.type === 'zoom' && Math.abs(cur - (evSel.frame + (evSel.dur || 0))) <= 1) {
          evSel.z = nz;
        } else {
          ensureCamKeyAt(cur).z = nz;
        }
      }
      dirty++;
      schedEditorStage();
      renderEditorSide();
    });
    const endStDrag = e => {
      if (!stDrag || e.pointerId !== stDrag.pid) return;
      stDrag = null;
      window.scheduleSave?.();
      renderEditorTimeline();
    };
    cvEl.addEventListener('pointerup', endStDrag);
    cvEl.addEventListener('pointercancel', endStDrag);

    // Timeline scrubbing + event drag/resize interactions
    const tlScroll = edHost.querySelector('#tfce-tl-scroll');
    let tlDg = null;
    const frameAtClientX = clientX => {
      const inner = edHost.querySelector('#tfce-tl-inner');
      const r = inner.getBoundingClientRect();
      return clamp(Math.floor((clientX - r.left) / edPxPerF), 0, Math.max(0, frames - 1));
    };

    tlScroll.addEventListener('pointerdown', e => {
      if (e.target.closest('#tfce-ph-head') || e.target.closest('#tfce-ruler') || e.target.closest('.tfce-kfbar')) {
        e.preventDefault();
        stopEditorPlay();
        cur = frameAtClientX(e.clientX);
        schedEditorStage(); renderEditorSide();
        tlDg = { mode: 'scrub', pid: e.pointerId };
        try { tlScroll.setPointerCapture(e.pointerId); } catch (_) {}
        return;
      }

      const grip = e.target.closest('.tfce-ev-grip[data-evgrip]');
      if (grip) {
        e.preventDefault();
        stopEditorPlay();
        const ev = ensureEventsList().find(x => x.id === grip.dataset.evgrip);
        if (!ev) return;
        selEventId = ev.id;
        tlDg = { mode: 'resize', pid: e.pointerId, ev, sx: e.clientX, origDur: ev.dur || 0 };
        try { tlScroll.setPointerCapture(e.pointerId); } catch (_) {}
        renderEditorTimeline(); renderEditorSide();
        return;
      }

      const evEl = e.target.closest('.tfce-ev[data-evid]');
      if (evEl) {
        e.preventDefault();
        stopEditorPlay();
        const ev = ensureEventsList().find(x => x.id === evEl.dataset.evid);
        if (!ev) return;
        selEventId = ev.id;
        cur = clamp(ev.frame, 0, Math.max(0, frames - 1));
        tlDg = { mode: 'move_ev', pid: e.pointerId, ev, sx: e.clientX, origF: ev.frame };
        try { tlScroll.setPointerCapture(e.pointerId); } catch (_) {}
        schedEditorStage(); renderEditorTimeline(); renderEditorSide();
        return;
      }

      const lane = e.target.closest('.tfce-lane[data-elane]');
      if (lane) {
        e.preventDefault();
        stopEditorPlay();
        const fHit = frameAtClientX(e.clientX);
        cur = fHit;
        if (selEventId) selEventId = null;
        schedEditorStage(); renderEditorTimeline(); renderEditorSide();
        tlDg = { mode: 'scrub', pid: e.pointerId };
        try { tlScroll.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    tlScroll.addEventListener('pointermove', e => {
      if (!tlDg || e.pointerId !== tlDg.pid) return;
      if (tlDg.mode === 'scrub') {
        const nf = frameAtClientX(e.clientX);
        if (nf !== cur) {
          cur = nf;
          schedEditorStage(); renderEditorSide();
        } else {
          const ph = edHost.querySelector('#tfce-ph');
          if (ph) ph.style.left = Math.round(cur * edPxPerF) + 'px';
        }
        return;
      }
      const df = Math.round((e.clientX - tlDg.sx) / edPxPerF);
      if (tlDg.mode === 'move_ev') {
        const nf = clamp(tlDg.origF + df, 0, Math.max(0, frames - 1));
        if (nf !== tlDg.ev.frame) {
          tlDg.ev.frame = nf;
          cur = nf;
          dirty++; schedEditorStage(); renderEditorTimeline(); renderEditorSide();
        }
      } else if (tlDg.mode === 'resize') {
        const nd = clamp(tlDg.origDur + df, 0, Math.max(1, frames - tlDg.ev.frame));
        if (nd !== tlDg.ev.dur) {
          tlDg.ev.dur = nd;
          dirty++; schedEditorStage(); renderEditorTimeline(); renderEditorSide();
        }
      }
    });

    const endTlDg = e => {
      if (!tlDg || e.pointerId !== tlDg.pid) return;
      if (tlDg.mode !== 'scrub') window.scheduleSave?.();
      tlDg = null;
    };
    tlScroll.addEventListener('pointerup', endTlDg);
    tlScroll.addEventListener('pointercancel', endTlDg);

    new ResizeObserver(() => { if (edOpen) schedEditorStage(); }).observe(edHost.querySelector('#tfce-stage-wrap'));
    return edHost;
  }

  function openCamEditor() {
    if (typeof cfg !== 'undefined' && cfg.simple) return toast('Unavailable in Simple mode');
    if (typeof stopPlay === 'function') stopPlay();
    const host = ensureCamEditor();
    edOpen = true;
    CAM.on = 1;
    syncCamBar();
    host.classList.remove('off');
    if (!selEventId && ensureEventsList().length) selEventId = CAM.events[0].id;
    requestAnimationFrame(() => {
      drawEditorStage();
      renderEditorTimeline();
      renderEditorSide();
    });
  }

  function closeCamEditor() {
    stopEditorPlay();
    edOpen = false;
    if (edHost) edHost.classList.add('off');
    CAM.on = 0;
    syncCamBar();
    if (typeof ui === 'function') ui();
    if (typeof draw === 'function') draw();
    if (typeof thumbs === 'function') thumbs();
  }

  // ===== Stage Quick Bar (#cbar) =====
  const cbar = $('#cbar');
  function buildCamBar() {
    if (!cbar) return;
    cbar.innerHTML =
      `<span class="cb-lbl">${esc(_t('Camera'))}</span>` +
      `<button class="fbtn" id="cb-kf">${esc(_t('Set key'))}</button>` +
      `<button class="fbtn accent" id="cb-ev">${esc(_t('Camera Editor'))}</button>` +
      `<button class="fbtn" id="cb-rm">${esc(_t('Remove'))}</button>` +
      `<button class="fbtn" id="cb-rst">${esc(_t('Reset'))}</button>` +
      `<button class="fbtn" id="cb-done">${esc(_t('Done'))}</button>`;
    if ($('#cb-kf')) $('#cb-kf').onclick = camKf;
    if ($('#cb-ev')) $('#cb-ev').onclick = openCamEditor;
    if ($('#cb-rm')) $('#cb-rm').onclick = camRm;
    if ($('#cb-rst')) $('#cb-rst').onclick = camRst;
    if ($('#cb-done')) $('#cb-done').onclick = () => setCam(0);
  }
  function syncCamBar() {
    if (cbar) cbar.classList.toggle('off', !CAM.on || edOpen);
    const rtc = $('#rt-cam');
    if (rtc) rtc.classList.toggle('on', !!CAM.on);
    if (typeof syncRail === 'function') syncRail();
    if (typeof window.syncSelBar === 'function') window.syncSelBar();
  }
  function setCam(on) {
    if (on && cfg.simple) return toast('Unavailable in Simple mode');
    if (on) {
      openCamEditor();
      return;
    }
    closeCamEditor();
  }
  const camKf = () => {
    if (cfg.simple) return;
    const base = baseAt(ts(cur));
    CAM.kf[cur] = { x: base.x, y: base.y, z: base.z, r: base.r || 0, tw: base.tw || 'cubic:out' };
    dirty++;
    window.scheduleSave?.();
    toast('Camera keyframe set on frame {n}', { n: cur + 1 });
    draw(); thumbs();
  };
  const camRm = () => {
    if (cfg.simple) return;
    delete CAM.kf[cur];
    dirty++;
    window.scheduleSave?.();
    toast('Camera keyframe removed');
    draw(); thumbs();
  };
  const camRst = () => {
    CAM.kf[cur] = { x: W / 2, y: H / 2, z: 1, r: 0, tw: 'cubic:out' };
    dirty++;
    window.scheduleSave?.();
    draw(); thumbs();
    toast('Camera centered');
  };
  buildCamBar();

  window.__SMM_CAM = {
    set: setCam,
    toggle: () => setCam(!CAM.on && !edOpen),
    openStudio: openCamEditor,
    syncStudio: () => { if (edOpen) { schedEditorStage(); renderEditorTimeline(); renderEditorSide(); } },
    keyframe: camKf,
    remove: camRm,
    reset: camRst,
    drawOv,
    refreshLang: () => { buildCamBar(); if (edOpen) { renderEditorTimeline(); renderEditorSide(); } },
  };

  let camDr = null;
  const stagePt = e => (typeof pc === 'function' ? pc(e) : [0, 0]);
  stage.addEventListener('pointerdown', e => {
    if (!CAM.on || edOpen || (e.target !== stage && e.target !== cv && e.target !== $('#drov'))) return;
    if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
    const [x, y] = stagePt(e), g = geo(), R = 36 * ((cfg.hs || 10) / 10) * ks();
    for (const p of Object.values(g.pts)) {
      if (Math.hypot(x - p[0], y - p[1]) < R) { camDr = { m: 'zoom' }; break; }
    }
    if (!camDr) {
      const inBox = x >= g.c.x - g.w / 2 && x <= g.c.x + g.w / 2 && y >= g.c.y - g.h / 2 && y <= g.c.y + g.h / 2;
      if (inBox || Math.hypot(x - g.c.x, y - g.c.y) < R) camDr = { m: 'move', dx: g.c.x - x, dy: g.c.y - y };
    }
    if (camDr) {
      e.stopImmediatePropagation();
      e.preventDefault();
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    }
  }, true);
  stage.addEventListener('pointermove', e => {
    if (!camDr) return;
    e.stopImmediatePropagation();
    const [x, y] = stagePt(e), c = ensureCamKeyAt(cur);
    if (camDr.m === 'move') { c.x = x + camDr.dx; c.y = y + camDr.dy; }
    else c.z = Math.min(8, Math.max(0.15, W / (2 * Math.max(8, Math.abs(x - c.x)))));
    dirty++;
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }, true);
  const camUp = e => {
    if (!camDr) return;
    e.stopImmediatePropagation();
    camDr = null;
    window.scheduleSave?.();
    thumbs();
  };
  stage.addEventListener('pointerup', camUp, true);
  stage.addEventListener('pointercancel', camUp, true);

  // Camera row in sheet dopesheet
  function camRow() {
    if (cfg.simple) return;
    const box = $('#fs'), tl = box && box.querySelector('#tlc');
    if (!tl || !box._u) return;
    const { NW, RH, LH } = window.TL_CONST || { NW: 116, RH: 24, LH: 28 };
    const u = box._u;
    const rowCount = Math.max(1, (box._rw || layers).length);
    const y = RH + rowCount * LH;
    const shift = (q, prop) => tl.querySelectorAll(q).forEach(g => {
      g.style[prop] = (parseFloat(g.style[prop] || '0') + LH) + 'px';
    });
    tl.style.height = (parseFloat(tl.style.height || '0') + LH) + 'px';
    shift('.gb', 'top');
    shift('.ph2', 'height');
    shift('.cb', 'height');

    const lb = document.createElement('div');
    lb.className = 'ln' + (CAM.on ? ' on' : '');
    lb.dataset.cam = '1';
    lb.textContent = _t('Camera');
    const ls = tl.querySelectorAll('.ln');
    ls.length ? ls[ls.length - 1].after(lb) : tl.append(lb);

    let h = `<div class="rw" style="left:${NW}px;top:${y}px;width:${ts(frames) * u}px"></div>`;
    const ks_ = Object.keys(CAM.kf).map(Number).sort((a, b) => a - b);
    ks_.forEach((f, i) => {
      const x = NW + ts(f) * u;
      const nx = i < ks_.length - 1 ? ts(ks_[i + 1]) : 0;
      if (nx && nx > ts(f) + 1) h += `<div class="tw2" data-cfr="${f}" style="left:${x + u}px;top:${y}px;width:${(nx - ts(f) - 1) * u}px"></div>`;
      h += `<div class="kf" data-cfr="${f}" style="left:${x}px;top:${y}px;width:${u}px"></div>`;
    });
    if (!ks_.length) h += `<div class="kf e" data-cfr="0" style="left:${NW}px;top:${y}px;width:${u}px"></div>`;

    (CAM.events || []).filter(e => e && (e.type === 'move' || e.type === 'zoom' || e.type === 'tilt')).forEach(ev => {
      const x = NW + ts(ev.frame) * u;
      const endT = ts(Math.min(frames - 1, ev.frame + Math.max(1, ev.dur || 1)));
      const spanW = Math.max(u * 0.85, (endT - ts(ev.frame)) * u);
      const col = ev.type === 'zoom' ? '#38bdf8' : (ev.type === 'tilt' ? '#f59e0b' : '#22b8a6');
      h += `<div class="kf ev" data-cevid="${ev.id}" data-cfr="${ev.frame}" title="${ev.type.toUpperCase()} (${ev.dur || 0}f)" style="left:${x}px;top:${y + 3}px;height:${LH - 6}px;width:${spanW}px;background:${col};opacity:0.78;border-radius:4px"></div>`;
    });
    tl.insertAdjacentHTML('beforeend', h);
  }
  const _th = thumbs;
  thumbs = function () {
    _th.apply(this, arguments);
    try { camRow(); } catch (_) {}
  };
  window.thumbs = thumbs;

  $('#fs').addEventListener('click', e => {
    const c = e.target.closest('[data-cam],[data-cfr],[data-cevid]');
    const l = e.target.closest('[data-ly]');
    if (c) {
      e.stopPropagation();
      if (c.dataset.cevid) selEventId = c.dataset.cevid;
      if (c.dataset.cfr != null) cur = Math.max(0, Math.min(frames - 1, +c.dataset.cfr));
      openCamEditor();
      ui(); thumbs();
    } else if (l && CAM.on && !edOpen) {
      CAM.on = 0;
      syncCamBar();
      draw(); thumbs();
    }
  }, true);

  function applySimple() {
    document.documentElement.classList.toggle('simple', !!cfg.simple);
    if (cfg.simple && (CAM.on || edOpen)) closeCamEditor();
    draw(); thumbs();
  }
  if ($('#asm')) $('#asm').addEventListener('change', e => { cfg.simple = e.target.checked ? 1 : 0; applyCfg(); applySimple(); });
  if ($('#atlo')) $('#atlo').addEventListener('change', e => { cfg.tlo = e.target.checked ? 1 : 0; applyCfg(); thumbs(); });
  if ($('#abase')) $('#abase').addEventListener('input', e => { cfg.base = e.target.value; applyCfg(); });

  const tlh = $('#tlh'), fs0 = $('#fs'), tlbar = $('#tlbar');
  if (tlh && fs0 && tlbar) {
    let y0 = 0, h0 = 0, mode = '', on = false;
    tlh.addEventListener('pointerdown', e => {
      on = true; y0 = e.clientY;
      mode = fs0.classList.contains('fl') ? 'sheet' : 'cards';
      h0 = mode === 'sheet' ? fs0.offsetHeight : (cfg.tlch || 66);
      try { tlh.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    });
    tlh.addEventListener('pointermove', e => {
      if (!on) return;
      const dy = y0 - e.clientY;
      if (mode === 'sheet') {
        const clamped = Math.max(92, Math.min(Math.round(innerHeight * 0.62), h0 + dy));
        fs0.style.setProperty('height', clamped + 'px', 'important');
      } else {
        const clamped = Math.max(48, Math.min(168, Math.round(h0 + dy)));
        cfg.tlch = clamped;
        document.documentElement.style.setProperty('--tl-ch', clamped + 'px');
      }
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
    });
    const endH = () => {
      if (!on) return;
      on = false;
      if (mode === 'sheet') cfg.tlh = fs0.offsetHeight;
      saveCfg(); fit(); draw();
    };
    tlh.addEventListener('pointerup', endH);
    tlh.addEventListener('pointercancel', endH);
  }

  CAM.at = at;
  CAM.getData = () => {
    const out = {};
    const ks_ = Object.keys(CAM.kf || {});
    if (ks_.length) out.kf = JSON.parse(JSON.stringify(CAM.kf));
    const evs = (Array.isArray(CAM.events) ? CAM.events : []).filter(e => e && (e.type === 'move' || e.type === 'zoom' || e.type === 'tilt'));
    if (evs.length) out.events = JSON.parse(JSON.stringify(evs));
    out.cfg = { ...(CAM.cfg || {}) };
    return out;
  };
  CAM.loadData = d => {
    CAM.kf = (d && d.kf && typeof d.kf === 'object' && !Array.isArray(d.kf)) ? JSON.parse(JSON.stringify(d.kf)) : {};
    CAM.events = (d && Array.isArray(d.events)) ? JSON.parse(JSON.stringify(d.events.filter(e => e && (e.type === 'move' || e.type === 'zoom' || e.type === 'tilt')))) : [];
    CAM.cfg = { passepartout: 1, previewOnStage: 0, ...((d && d.cfg) || {}) };
    selEventId = CAM.events[0] ? CAM.events[0].id : null;
    if (typeof draw === 'function') draw();
    if (typeof thumbs === 'function') thumbs();
    if (edOpen) { schedEditorStage(); renderEditorTimeline(); renderEditorSide(); }
  };
  CAM.openStudio = openCamEditor;
  CAM.syncStudio = () => { if (edOpen) { schedEditorStage(); renderEditorTimeline(); renderEditorSide(); } };
  CAM.refreshStudio = () => { if (edOpen) { schedEditorStage(); renderEditorTimeline(); renderEditorSide(); } };

  applySimple();
  syncCamBar();
  thumbs();
})();
