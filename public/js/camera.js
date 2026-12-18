/* Virtual Camera (pure vector HiDPI overlay) & Timeline Resize Handle */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);

  const CAM = { on: 0, kf: {} };
  window.CAM = CAM;
  const pcx = $('#pc').getContext('2d');

  function at(t) {
    const k = Object.keys(CAM.kf).map(Number).sort((a, b) => a - b);
    if (!k.length) return { x: W / 2, y: H / 2, z: 1 };
    if (t <= ts(k[0])) return { ...CAM.kf[k[0]] };
    const last = k[k.length - 1];
    if (t >= ts(last)) return { ...CAM.kf[last] };
    for (let j = 0; j < k.length - 1; j++) {
      const a = ts(k[j]), b = ts(k[j + 1]);
      if (t >= a && t <= b) {
        const u = (t - a) / (b - a || 1);
        const A = CAM.kf[k[j]], B = CAM.kf[k[j + 1]];
        return { x: A.x + (B.x - A.x) * u, y: A.y + (B.y - A.y) * u, z: A.z + (B.z - A.z) * u };
      }
    }
    return { x: W / 2, y: H / 2, z: 1 };
  }
  const camMat = c => new DOMMatrix().translate(W / 2, H / 2).scale(c.z).translate(-c.x, -c.y);

  let useCam = 0, curT = 0;
  const _r = render;
  render = function (c, t, bg) {
    useCam = c === pcx && Object.keys(CAM.kf).length > 0;
    curT = t;
    try { return _r(c, t, bg); } finally { useCam = 0; }
  };
  const _p = paintLayer;
  paintLayer = function (c, l, t) {
    if (!useCam) return _p(c, l, t);
    const o = BK, m = camMat(at(curT));
    BK = o ? { ...o, m: o.m.multiply(m) } : { m, w: W, h: H };
    try { _p(c, l, t); } finally { BK = o; }
  };

  const geo = () => {
    const c = at(ts(cur)), w = W / c.z, h = H / c.z;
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

  function drawOv(ctx, c2s) {
    if (!CAM.on || E) return;
    const g = geo();
    const [x0, y0] = c2s(g.c.x - g.w / 2, g.c.y - g.h / 2);
    const [x1, y1] = c2s(g.c.x + g.w / 2, g.c.y + g.h / 2);
    const rw = x1 - x0, rh = y1 - y0;
    const [cx_, cy_] = c2s(g.c.x, g.c.y);
    const col = cfg.c3 || '#22b8a6';
    const arm = Math.max(10, Math.min(24, Math.min(rw, rh) * 0.16, (cfg.hs || 10) * 1.9));

    ctx.save();
    ctx.fillStyle = 'rgba(34,184,166,0.08)';
    ctx.fillRect(x0, y0, rw, rh);

    // Outer casing + frame stroke
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = 'rgba(0,0,0,0.68)';
    ctx.strokeRect(x0, y0, rw, rh);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = col;
    ctx.strokeRect(x0, y0, rw, rh);

    // Rule-of-thirds subtle guides when wide enough
    if (rw > 110 && rh > 80) {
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

    // Corner L-brackets
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';
    const corners = [
      [x0, y0, 1, 1],
      [x1, y0, -1, 1],
      [x1, y1, -1, -1],
      [x0, y1, 1, -1],
    ];
    for (const [bx, by, fx, fy] of corners) {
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

    // Center crosshair reticle
    const rr = Math.max(8, (cfg.hs || 10) * 0.9);
    ctx.beginPath();
    ctx.arc(cx_, cy_, rr, 0, Math.PI * 2);
    ctx.moveTo(cx_ - rr - 6, cy_); ctx.lineTo(cx_ - 3, cy_);
    ctx.moveTo(cx_ + 3, cy_); ctx.lineTo(cx_ + rr + 6, cy_);
    ctx.moveTo(cx_, cy_ - rr - 6); ctx.lineTo(cx_, cy_ - 3);
    ctx.moveTo(cx_, cy_ + 3); ctx.lineTo(cx_, cy_ + rr + 6);
    ctx.lineWidth = 3.4;
    ctx.strokeStyle = 'rgba(0,0,0,0.78)';
    ctx.stroke();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = col;
    ctx.stroke();

    // Small crisp zoom readout inside top-left bracket
    const tag = `CAM ${Math.round(g.c.z * 100)}%`;
    ctx.font = '600 11px "JetBrains Mono", monospace';
    const tw = ctx.measureText(tag).width;
    ctx.fillStyle = 'rgba(18,18,22,0.82)';
    ctx.fillRect(x0 + 6, y0 + 6, tw + 10, 18);
    ctx.fillStyle = col;
    ctx.textBaseline = 'middle';
    ctx.fillText(tag, x0 + 11, y0 + 15);
    ctx.restore();
  }

  // Camera floating bar (#cbar)
  const cbar = $('#cbar');
  function buildCamBar() {
    if (!cbar) return;
    cbar.innerHTML =
      `<span class="cb-lbl">${esc(_t('Camera'))}</span>` +
      `<button class="fbtn" id="cb-kf" title="${esc(_t('Set camera keyframe here'))}">${esc(_t('Set key'))}</button>` +
      `<button class="fbtn" id="cb-rm" title="${esc(_t('Remove camera keyframe here'))}">${esc(_t('Remove'))}</button>` +
      `<button class="fbtn" id="cb-rst" title="${esc(_t('Reset camera to center'))}">${esc(_t('Reset'))}</button>` +
      `<button class="fbtn accent" id="cb-done">${esc(_t('Done'))}</button>`;
    if ($('#cb-kf')) $('#cb-kf').onclick = camKf;
    if ($('#cb-rm')) $('#cb-rm').onclick = camRm;
    if ($('#cb-rst')) $('#cb-rst').onclick = camRst;
    if ($('#cb-done')) $('#cb-done').onclick = () => setCam(0);
  }
  function syncCamBar() {
    if (cbar) cbar.classList.toggle('off', !CAM.on);
    const rtc = $('#rt-cam');
    if (rtc) rtc.classList.toggle('on', !!CAM.on);
    if (typeof syncRail === 'function') syncRail();
    if (typeof window.syncSelBar === 'function') window.syncSelBar();
  }
  function setCam(on) {
    if (on && cfg.simple) return toast('Unavailable in Simple mode');
    CAM.on = on ? 1 : 0;
    syncCamBar();
    if (CAM.on) toast('Camera: drag center to pan, corners to zoom');
    draw();
    thumbs();
  }
  const camKf = () => {
    if (cfg.simple) return;
    CAM.kf[cur] = at(ts(cur));
    dirty++;
    if (typeof window.scheduleSave === 'function') window.scheduleSave();
    toast('Camera keyframe set on frame {n}', { n: cur + 1 });
    draw();
    thumbs();
  };
  const camRm = () => {
    if (cfg.simple) return;
    delete CAM.kf[cur];
    dirty++;
    if (typeof window.scheduleSave === 'function') window.scheduleSave();
    toast('Camera keyframe removed');
    draw();
    thumbs();
  };
  const camRst = () => {
    CAM.kf[cur] = { x: W / 2, y: H / 2, z: 1 };
    dirty++;
    if (typeof window.scheduleSave === 'function') window.scheduleSave();
    draw();
    thumbs();
    toast('Camera centered');
  };
  buildCamBar();

  window.__SMM_CAM = {
    set: setCam,
    toggle: () => setCam(!CAM.on),
    keyframe: camKf,
    remove: camRm,
    reset: camRst,
    drawOv,
    refreshLang: buildCamBar,
  };

  let camDr = null;
  const stagePt = e => (typeof pc === 'function' ? pc(e) : [0, 0]);
  stage.addEventListener('pointerdown', e => {
    if (!CAM.on || (e.target !== stage && e.target !== cv && e.target !== $('#drov'))) return;
    if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
    const [x, y] = stagePt(e), g = geo(), R = 36 * ((cfg.hs || 10) / 10) * ks();
    if (Math.hypot(x - g.c.x, y - g.c.y) < R) camDr = { m: 'move', dx: x - g.c.x, dy: y - g.c.y };
    else {
      for (const p of Object.values(g.pts)) {
        if (Math.hypot(x - p[0], y - p[1]) < R) { camDr = { m: 'zoom' }; break; }
      }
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
    const [x, y] = stagePt(e), c = at(ts(cur));
    if (camDr.m === 'move') { c.x = x - camDr.dx; c.y = y - camDr.dy; }
    else c.z = Math.min(10, Math.max(0.1, W / (2 * Math.max(8, Math.abs(x - c.x)))));
    CAM.kf[cur] = c;
    dirty++;
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }, true);
  const camUp = e => {
    if (!camDr) return;
    e.stopImmediatePropagation();
    camDr = null;
    if (typeof window.scheduleSave === 'function') window.scheduleSave();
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
      if (nx && nx > ts(f) + 1) {
        h += `<div class="tw2" data-cfr="${f}" style="left:${x + u}px;top:${y}px;width:${(nx - ts(f) - 1) * u}px"></div>`;
      }
      h += `<div class="kf" data-cfr="${f}" style="left:${x}px;top:${y}px;width:${u}px"></div>`;
    });
    if (!ks_.length) h += `<div class="kf e" data-cfr="0" style="left:${NW}px;top:${y}px;width:${u}px"></div>`;
    tl.insertAdjacentHTML('beforeend', h);
  }
  const _th = thumbs;
  thumbs = function () {
    _th.apply(this, arguments);
    try { camRow(); } catch (_) {}
  };
  window.thumbs = thumbs;

  $('#fs').addEventListener('click', e => {
    const c = e.target.closest('[data-cam],[data-cfr]');
    const l = e.target.closest('[data-ly]');
    if (c) {
      e.stopPropagation();
      CAM.on = 1;
      syncCamBar();
      if (c.dataset.cfr != null) cur = Math.max(0, Math.min(frames - 1, +c.dataset.cfr));
      ui();
      thumbs();
    } else if (l && CAM.on) {
      CAM.on = 0;
      syncCamBar();
      draw();
      thumbs();
    }
  }, true);

  // Simple mode, single-line timeline, base color & vertical timeline resize handle
  function applySimple() {
    document.documentElement.classList.toggle('simple', !!cfg.simple);
    if (cfg.simple) {
      if (CAM.on) { CAM.on = 0; syncCamBar(); }
      if (window.__SMM_SEL && window.__SMM_SEL.active) window.__SMM_SEL.set(0);
    }
    draw();
    thumbs();
  }
  if ($('#asm')) $('#asm').addEventListener('change', e => { cfg.simple = e.target.checked ? 1 : 0; applyCfg(); applySimple(); });
  if ($('#atlo')) $('#atlo').addEventListener('change', e => { cfg.tlo = e.target.checked ? 1 : 0; applyCfg(); thumbs(); });
  if ($('#abase')) $('#abase').addEventListener('input', e => { cfg.base = e.target.value; applyCfg(); });

  // #tlh works in BOTH cards mode (--tl-ch 54..170px) and sheet mode (92px..62vh)
  const tlh = $('#tlh'), fs0 = $('#fs'), tlbar = $('#tlbar');
  if (tlh && fs0 && tlbar) {
    let y0 = 0, h0 = 0, mode = '', on = false;
    tlh.addEventListener('pointerdown', e => {
      on = true;
      y0 = e.clientY;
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
      saveCfg();
      fit();
      draw();
    };
    tlh.addEventListener('pointerup', endH);
    tlh.addEventListener('pointercancel', endH);
  }

  // Menu bar integration
  if (typeof MN !== 'undefined' && MN.Animation) {
    MN.Animation.push(
      ['Camera', 'C', () => setCam(!CAM.on), () => !!CAM.on],
      ['Set camera keyframe', '', camKf],
      ['Remove camera keyframe', '', camRm],
    );
  }

  applySimple();
  syncCamBar();
  thumbs();
})();
