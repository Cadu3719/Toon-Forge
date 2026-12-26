/* Toon Forge — Intuitive Motion Points, Keyframe Tweening & Visual Easing Animator */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const _esc = s => (typeof window.esc === 'function' ? window.esc(s) : String(s ?? ''));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // One-tap easing presets with real mini SVG curves
  const EASE_ITEMS = [
    { v: 'linear:in', n: 'Linear', d: 'M3 19 L29 5' },
    { v: 'sine:inout', n: 'Smooth', d: 'M3 19 C12 19, 20 5, 29 5' },
    { v: 'cubic:in', n: 'Ease in', d: 'M3 19 C17 19, 25 14, 29 5' },
    { v: 'cubic:out', n: 'Ease out', d: 'M3 19 C7 10, 15 5, 29 5' },
    { v: 'cubic:inout', n: 'In-Out', d: 'M3 19 C16 19, 16 5, 29 5' },
    { v: 'back:out', n: 'Back', d: 'M3 19 C10 2, 22 2, 29 7' },
    { v: 'bounce:out', n: 'Bounce', d: 'M3 19 Q12 3 17 19 Q21 11 24 19 Q27 15 29 19' },
    { v: 'hold', n: 'Hold', d: 'M3 19 H17 V5 H29' },
  ];

  let nodeEditOpen = false;
  let drawMode = false;
  let showGhosts = true;
  let drawSpanLen = 12;
  let selNodeFrame = -1;
  let popEl = null;
  let dragState = null; // { kind: 'node'|'hin'|'hout'|'draw', frame, targetType, obj, pts: [] }
  let poseClip = null;

  function getActiveTarget() {
    if (typeof layers !== 'undefined' && layers[sel] && !layers[sel].lk && layers[sel].vis && !layers[sel].isNull) {
      return { type: 'layer', obj: layers[sel], id: layers[sel].id, name: layers[sel].n || _t('Layer') };
    }
    if (typeof getActiveSelFolder === 'function') {
      const fld = getActiveSelFolder();
      if (fld && !fld.lk) return { type: 'folder', obj: fld, id: fld.id, name: fld.name || _t('Folder') };
    }
    return null;
  }

  function isKfMode() {
    return typeof cfg !== 'undefined' && cfg.animMethod === 'kf';
  }

  function easeFn(tw) {
    if (tw === 'hold') return () => 0;
    if (typeof ezf === 'function') {
      try { return ezf(tw || 'sine:inout'); } catch (_) {}
    }
    return u => u;
  }

  // Evaluate 2D Cubic Bezier: P0 -> P0+out -> P1+in -> P1
  function evalCubicPoint(ax, ay, outx, outy, bx, by, inx, iny, w) {
    const c1x = ax + (outx || 0);
    const c1y = ay + (outy || 0);
    const c2x = bx + (inx || 0);
    const c2y = by + (iny || 0);
    const inv = 1 - w;
    const inv2 = inv * inv;
    const w2 = w * w;
    return {
      x: inv2 * inv * ax + 3 * inv2 * w * c1x + 3 * inv * w2 * c2x + w2 * w * bx,
      y: inv2 * inv * ay + 3 * inv2 * w * c1y + 3 * inv * w2 * c2y + w2 * w * by,
    };
  }

  function evalCubicTangentDeg(ax, ay, outx, outy, bx, by, inx, iny, w) {
    const c1x = ax + (outx || 0);
    const c1y = ay + (outy || 0);
    const c2x = bx + (inx || 0);
    const c2y = by + (iny || 0);
    const inv = 1 - w;
    const dx = 3 * inv * inv * (c1x - ax) + 6 * inv * w * (c2x - c1x) + 3 * w * w * (bx - c2x);
    const dy = 3 * inv * inv * (c1y - ay) + 6 * inv * w * (c2y - c1y) + 3 * w * w * (by - c2y);
    if (Math.hypot(dx, dy) < 0.001) return null;
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  function getSegmentBezierHandles(a, b) {
    let outx = a && isFinite(a.houtx) ? a.houtx : 0;
    let outy = a && isFinite(a.houty) ? a.houty : 0;
    let inx = b && isFinite(b.hinx) ? b.hinx : 0;
    let iny = b && isFinite(b.hiny) ? b.hiny : 0;
    if (a && !isFinite(a.houtx) && !isFinite(a.houty) && (isFinite(a.mpx) || isFinite(a.mpy))) {
      const mx = ((a.x || 0) + (b.x || 0)) * 0.5 + (a.mpx || 0);
      const my = ((a.y || 0) + (b.y || 0)) * 0.5 + (a.mpy || 0);
      outx = (2 / 3) * (mx - (a.x || 0));
      outy = (2 / 3) * (my - (a.y || 0));
      inx = (2 / 3) * (mx - (b.x || 0));
      iny = (2 / 3) * (my - (b.y || 0));
    }
    return { outx, outy, inx, iny };
  }

  function getNodeFrames(type, obj) {
    if (!obj || !Array.isArray(obj.f)) return [];
    if (!isKfMode() && Array.isArray(obj.mpNodes) && obj.mpNodes.length) {
      return [...new Set(obj.mpNodes.filter(f => Number.isInteger(f) && f >= 0 && f < obj.f.length))].sort((a, b) => a - b);
    }
    const list = [];
    for (let i = 0; i < obj.f.length; i++) {
      if (i === 0 || (obj.f[i] && !obj.f[i].nk)) list.push(i);
    }
    if (!isKfMode()) {
      const anim = [];
      for (let i = 0; i < list.length; i++) {
        const f = obj.f[list[i]];
        if (i === 0 || (f && ((f.tw && f.tw !== 'hold') || f.ptType || isFinite(f.houtx) || isFinite(f.hinx)))) {
          anim.push(list[i]);
          if (i + 1 < list.length) anim.push(list[i + 1]);
        }
      }
      return [...new Set(anim)].sort((a, b) => a - b);
    }
    return list;
  }

  function hasMotionXY(type, obj) {
    const nodes = getNodeFrames(type, obj);
    if (nodes.length < 2) return false;
    const f0 = obj.f[nodes[0]];
    for (let i = 1; i < nodes.length; i++) {
      const fi = obj.f[nodes[i]];
      if (!fi || !f0) continue;
      if (Math.hypot((fi.x || 0) - (f0.x || 0), (fi.y || 0) - (f0.y || 0)) > 1.5) return true;
      if (isFinite(fi.hinx) || isFinite(fi.houtx) || isFinite(f0.houtx)) return true;
    }
    return false;
  }

  function hasAnyMotion(type, obj) {
    const nodes = getNodeFrames(type, obj);
    if (nodes.length < 2) return false;
    if (hasMotionXY(type, obj)) return true;
    const f0 = obj.f[nodes[0]];
    for (let i = 1; i < nodes.length; i++) {
      const fi = obj.f[nodes[i]];
      if (!fi || !f0) continue;
      if (Math.abs((fi.r || 0) - (f0.r || 0)) > 0.5) return true;
      if (Math.abs((fi.sx ?? 100) - (f0.sx ?? 100)) > 0.5) return true;
      if (Math.abs((fi.sy ?? 100) - (f0.sy ?? 100)) > 0.5) return true;
      if (Math.abs((fi.op ?? 100) - (f0.op ?? 100)) > 0.5) return true;
      if (Math.abs((fi.kx || 0) - (f0.kx || 0)) > 0.5) return true;
      if (Math.abs((fi.ky || 0) - (f0.ky || 0)) > 0.5) return true;
    }
    return false;
  }

  function ensureFramesUpTo(totalNeeded) {
    const need = Math.max(1, Math.min(2000, Math.round(totalNeeded)));
    if (typeof frames !== 'undefined' && need <= frames) return;
    if (typeof growFrames === 'function') { growFrames(need); return; }
    const add = need - frames;
    const kf = isKfMode();
    for (let i = 0; i < add; i++) { durs.push(1); fk.push(0); }
    layers.forEach(l => {
      if (!l || !Array.isArray(l.f)) return;
      const last = l.f[l.f.length - 1] || D();
      for (let i = 0; i < add; i++) l.f.push(kf ? { ...last, nk: true } : { ...last });
    });
    lfolders.forEach(f => {
      if (!f || !Array.isArray(f.f) || !f.f.length) return;
      const last = f.f[f.f.length - 1];
      for (let i = 0; i < add; i++) f.f.push(kf ? { ...last, nk: true } : { ...last });
    });
    frames = need;
  }

  function getVisualOffset(type, obj, poseObj) {
    if (!obj || !poseObj || type === 'folder') return { dx: 0, dy: 0 };
    const s = typeof syms !== 'undefined' ? syms[obj.s] : null;
    if (!s || typeof mat !== 'function') return { dx: 0, dy: 0 };
    try {
      const p = mat(poseObj, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
      return { dx: p.x - (poseObj.x || 0), dy: p.y - (poseObj.y || 0) };
    } catch (_) {
      return { dx: 0, dy: 0 };
    }
  }

  function getPivotWorld(type, obj, poseObj) {
    if (!obj || !poseObj) return { x: 0, y: 0 };
    if (type === 'folder') return { x: (poseObj.x || 0) + (poseObj.ox || 0), y: (poseObj.y || 0) + (poseObj.oy || 0) };
    return { x: poseObj.x || 0, y: poseObj.y || 0 };
  }

  function interpAngles(rA, rB, w, aObj) {
    const kf = isKfMode();
    const rt = Math.max(0, Math.min(20, Math.round((aObj && aObj.rotTimes) || 0)));
    let dr;
    if (kf && !(aObj && aObj.rotDir) && !rt) dr = (rB || 0) - (rA || 0);
    else {
      dr = (((rB - rA) % 360) + 540) % 360 - 180;
      if (aObj && aObj.rotDir === 'cw') dr = (dr < 0 ? dr + 360 : dr) + rt * 360;
      else if (aObj && aObj.rotDir === 'ccw') dr = (dr > 0 ? dr - 360 : dr) - rt * 360;
      else if (rt) dr += (dr >= 0 ? 1 : -1) * rt * 360;
    }
    return (rA || 0) + dr * w;
  }

  function syncObjectInterpolation(type, obj) {
    if (!obj || !Array.isArray(obj.f)) return;
    if (isKfMode()) {
      window.invalidateOnion?.();
      window.invalidateThumbs?.();
      return;
    }
    const nodes = getNodeFrames(type, obj);
    if (nodes.length < 2) return;
    for (let idx = 0; idx < nodes.length - 1; idx++) {
      const sIdx = nodes[idx], eIdx = nodes[idx + 1];
      if (eIdx <= sIdx + 1) continue;
      const a = obj.f[sIdx], b = obj.f[eIdx];
      if (!a || !b) continue;
      if (!a.tw) a.tw = 'sine:inout';
      const total = eIdx - sIdx;
      const fn = easeFn(a.tw);
      const { outx, outy, inx, iny } = getSegmentBezierHandles(a, b);
      for (let k = sIdx + 1; k < eIdx; k++) {
        if (a.tw === 'hold') {
          const hF = { ...a };
          delete hF.nk;
          delete hF.hinx; delete hF.hiny; delete hF.houtx; delete hF.houty;
          delete hF.mpx; delete hF.mpy; delete hF.ptType; delete hF.tw;
          obj.f[k] = hF;
          continue;
        }
        const w = fn((k - sIdx) / total);
        const pt = evalCubicPoint(a.x || 0, a.y || 0, outx, outy, b.x || 0, b.y || 0, inx, iny, w);
        const curF = { ...a };
        delete curF.nk;
        delete curF.hinx; delete curF.hiny; delete curF.houtx; delete curF.houty;
        delete curF.mpx; delete curF.mpy; delete curF.ptType; delete curF.tw;
        curF.x = Math.round(pt.x * 100) / 100;
        curF.y = Math.round(pt.y * 100) / 100;
        for (const prop of ['sx', 'sy', 'kx', 'ky', 'ax', 'ay']) {
          const def = (prop === 'sx' || prop === 'sy') ? 100 : (prop === 'ax' || prop === 'ay' ? 0.5 : 0);
          const av = a[prop] == null ? def : a[prop];
          const bv = b[prop] == null ? def : b[prop];
          curF[prop] = Math.round((av + (bv - av) * w) * 1000) / 1000;
        }
        let rot = interpAngles(a.r || 0, b.r || 0, w, a);
        if (obj.orientPath) {
          const tang = evalCubicTangentDeg(a.x || 0, a.y || 0, outx, outy, b.x || 0, b.y || 0, inx, iny, w);
          if (tang != null) rot = tang + (obj.orientOff || 0);
        }
        curF.r = Math.round(rot * 100) / 100;
        if (type === 'layer') {
          for (const prop of ['p', 'op', 'sat', 'lum', 'hue', 'tint', 'ow', 'gb']) {
            const av = typeof fxd === 'function' ? fxd(a, prop) : (a[prop] || 0);
            const bv = typeof fxd === 'function' ? fxd(b, prop) : (b[prop] || 0);
            curF[prop] = Math.round((av + (bv - av) * w) * 100) / 100;
          }
        } else {
          const aOp = a.op == null ? 100 : a.op;
          const bOp = b.op == null ? 100 : b.op;
          curF.op = Math.round((aOp + (bOp - aOp) * w) * 100) / 100;
          const aOx = a.ox || 0, bOx = b.ox || 0;
          const aOy = a.oy || 0, bOy = b.oy || 0;
          curF.ox = Math.round((aOx + (bOx - aOx) * w) * 100) / 100;
          curF.oy = Math.round((aOy + (bOy - aOy) * w) * 100) / 100;
        }
        obj.f[k] = curF;
      }
    }
    window.invalidateOnion?.();
    window.invalidateThumbs?.();
  }

  // Returns the keyframe index controlling the segment starting at or before `fIdx`
  function getActiveSegStart(type, obj, fIdx) {
    const nodes = getNodeFrames(type, obj);
    if (!nodes.length) return -1;
    let start = nodes[0];
    for (const n of nodes) {
      if (n <= fIdx) start = n;
      else break;
    }
    // If on the very last node, let the user edit the incoming segment easing so it feels natural!
    if (nodes.length >= 2 && start === nodes[nodes.length - 1]) {
      return nodes[nodes.length - 2];
    }
    return start;
  }

  function getActiveSegEase(type, obj, fIdx) {
    const segStart = getActiveSegStart(type, obj, fIdx);
    if (segStart < 0 || !obj || !obj.f || !obj.f[segStart]) return 'sine:inout';
    const raw = obj.f[segStart].tw || (isKfMode() ? 'linear:in' : 'sine:inout');
    return String(raw);
  }

  function getFolderPeers(tgt) {
    if (!tgt) return [];
    if (tgt.type === 'folder') {
      const fId = tgt.obj.id;
      const kids = (typeof layers !== 'undefined' ? layers : [])
        .filter(l => l && !l.lk && l.folderId === fId)
        .map(l => ({ type: 'layer', obj: l }));
      return [tgt, ...kids];
    }
    if (tgt.obj && tgt.obj.folderId) {
      const fld = (typeof lfolders !== 'undefined' ? lfolders : []).find(f => f && f.id === tgt.obj.folderId && !f.lk);
      const kids = (typeof layers !== 'undefined' ? layers : [])
        .filter(l => l && !l.lk && l.folderId === tgt.obj.folderId)
        .map(l => ({ type: 'layer', obj: l }));
      return fld ? [{ type: 'folder', obj: fld }, ...kids] : kids;
    }
    return [tgt];
  }

  function setSegmentEase(twVal, applyToFolder = false) {
    const tgt = getActiveTarget();
    if (!tgt) return;
    if (typeof snap === 'function') snap();
    const list = applyToFolder ? getFolderPeers(tgt) : [tgt];
    list.forEach(item => {
      const segStart = getActiveSegStart(item.type, item.obj, cur || 0);
      if (segStart >= 0 && item.obj && item.obj.f && item.obj.f[segStart]) {
        item.obj.f[segStart].tw = twVal;
        if (!isKfMode()) {
          const s = new Set(Array.isArray(item.obj.mpNodes) ? item.obj.mpNodes : [segStart]);
          s.add(segStart);
          item.obj.mpNodes = [...s].sort((a, b) => a - b);
        }
        syncObjectInterpolation(item.type, item.obj);
      }
    });
    dirty++;
    window.scheduleSave?.();
    if (typeof draw === 'function') draw();
    if (typeof thumbs === 'function') thumbs();
    renderPop();
    const found = EASE_ITEMS.find(x => x.v === twVal);
    if (typeof showHud === 'function') showHud(_t(found ? found.n : 'Curve'), 900);
  }

  function toggleKeyAtCurrent(applyToFolder = false) {
    const tgt = getActiveTarget();
    if (!tgt) return;
    if (typeof snap === 'function') snap();
    const fIdx = Math.max(0, cur || 0);
    const list = applyToFolder ? getFolderPeers(tgt) : [tgt];
    const primaryNodes = getNodeFrames(tgt.type, tgt.obj);
    const removing = primaryNodes.includes(fIdx) && fIdx > 0;

    list.forEach(item => {
      if (!item.obj) return;
      ensureFramesUpTo(fIdx + 1);
      if (item.type === 'folder' && typeof ensureFolderFrames === 'function') ensureFolderFrames(item.obj);
      if (removing) {
        if (isKfMode() && item.obj.f[fIdx]) item.obj.f[fIdx].nk = true;
        if (Array.isArray(item.obj.mpNodes)) item.obj.mpNodes = item.obj.mpNodes.filter(f => f !== fIdx);
      } else {
        const curPose = item.type === 'folder' ? { ...folderPose(item.obj, ts(fIdx)) } : { ...pose(item.obj, ts(fIdx)) };
        delete curPose.nk;
        if (!curPose.tw) curPose.tw = 'sine:inout';
        item.obj.f[fIdx] = curPose;
        if (!isKfMode()) {
          const s = new Set(Array.isArray(item.obj.mpNodes) ? item.obj.mpNodes : [0]);
          s.add(fIdx);
          item.obj.mpNodes = [...s].sort((a, b) => a - b);
        }
      }
      syncObjectInterpolation(item.type, item.obj);
    });

    selNodeFrame = removing ? -1 : fIdx;
    dirty++;
    window.scheduleSave?.();
    if (typeof ui === 'function') ui();
    renderPop();
    if (typeof showHud === 'function') showHud(removing ? _t('Point removed') : `${_t('Point')} F${fIdx + 1}`, 1000);
  }

  function applyPointType(type, obj, nodeFrame, ptType) {
    if (!obj || !obj.f || !obj.f[nodeFrame]) return;
    const kf = obj.f[nodeFrame];
    kf.ptType = ptType;
    const nodes = getNodeFrames(type, obj);
    const pos = nodes.indexOf(nodeFrame);
    const prevF = pos > 0 ? obj.f[nodes[pos - 1]] : null;
    const nextF = pos >= 0 && pos < nodes.length - 1 ? obj.f[nodes[pos + 1]] : null;

    if (ptType === 'corner') return;

    if (prevF && nextF) {
      const vx = (nextF.x || 0) - (prevF.x || 0);
      const vy = (nextF.y || 0) - (prevF.y || 0);
      const len = Math.hypot(vx, vy) || 1;
      const ux = vx / len, uy = vy / len;
      const dIn = Math.hypot((kf.x || 0) - (prevF.x || 0), (kf.y || 0) - (prevF.y || 0)) * 0.3;
      const dOut = Math.hypot((nextF.x || 0) - (kf.x || 0), (nextF.y || 0) - (kf.y || 0)) * 0.3;
      const symLen = (dIn + dOut) * 0.5;
      const lenIn = ptType === 'symmetric' ? symLen : dIn;
      const lenOut = ptType === 'symmetric' ? symLen : dOut;
      kf.hinx = Math.round(-ux * lenIn * 10) / 10;
      kf.hiny = Math.round(-uy * lenIn * 10) / 10;
      kf.houtx = Math.round(ux * lenOut * 10) / 10;
      kf.houty = Math.round(uy * lenOut * 10) / 10;
    } else if (nextF) {
      kf.houtx = Math.round(((nextF.x || 0) - (kf.x || 0)) * 0.25 * 10) / 10;
      kf.houty = Math.round(((nextF.y || 0) - (kf.y || 0)) * 0.25 * 10) / 10;
    } else if (prevF) {
      kf.hinx = Math.round(((prevF.x || 0) - (kf.x || 0)) * 0.25 * 10) / 10;
      kf.hiny = Math.round(((prevF.y || 0) - (kf.y || 0)) * 0.25 * 10) / 10;
    }
  }

  // Instant "+Tween N frames": creates start key here, jumps forward N frames, creates end key, ready to move/rotate/scale head/body/anything!
  function stepForwardAndTween(stepFrames = drawSpanLen, easeOverride = null) {
    const tgt = getActiveTarget();
    if (!tgt) return toast(_t('Select a layer or folder'));
    if (typeof stopPlay === 'function') stopPlay();
    if (typeof snap === 'function') snap();

    const startF = Math.max(0, cur || 0);
    const len = clamp(Math.round(stepFrames || 12), 1, 240);
    const endF = startF + len;
    ensureFramesUpTo(endF + 1);
    if (tgt.type === 'folder' && typeof ensureFolderFrames === 'function') ensureFolderFrames(tgt.obj);

    const aPose = tgt.type === 'folder' ? { ...folderPose(tgt.obj, ts(startF)) } : { ...pose(tgt.obj, ts(startF)) };
    delete aPose.nk;
    aPose.tw = easeOverride || (aPose.tw && aPose.tw !== 'hold' ? aPose.tw : 'sine:inout');
    tgt.obj.f[startF] = aPose;

    const bPose = { ...aPose };
    delete bPose.nk;
    delete bPose.houtx; delete bPose.houty; delete bPose.hinx; delete bPose.hiny;
    bPose.ptType = 'smooth';
    tgt.obj.f[endF] = bPose;

    if (!isKfMode()) {
      const s = new Set(Array.isArray(tgt.obj.mpNodes) ? tgt.obj.mpNodes : [0]);
      s.add(startF); s.add(endF);
      tgt.obj.mpNodes = [...s].sort((a, b) => a - b);
    }

    syncObjectInterpolation(tgt.type, tgt.obj);
    selNodeFrame = endF;
    if (typeof go === 'function') go(endF - cur);
    else cur = endF;
    dirty++;
    window.scheduleSave?.();
    if (typeof ui === 'function') ui();
    renderPop();
    if (typeof showHud === 'function') showHud(`F${endF + 1} · ${_t('Move or rotate now')}`, 1800);
  }

  function applyDrawnPath(type, obj, rawPts) {
    if (!obj || !rawPts || rawPts.length < 2) return;
    if (typeof snap === 'function') snap();
    const startF = Math.max(0, cur || 0);
    const totalLen = clamp(drawSpanLen, 2, 240);
    const endF = startF + totalLen;
    ensureFramesUpTo(endF + 1);
    if (type === 'folder' && typeof ensureFolderFrames === 'function') ensureFolderFrames(obj);

    const cum = [0];
    for (let i = 1; i < rawPts.length; i++) {
      cum.push(cum[i - 1] + Math.hypot(rawPts[i].x - rawPts[i - 1].x, rawPts[i].y - rawPts[i - 1].y));
    }
    const pathDist = cum[cum.length - 1] || 1;
    const nodeCount = clamp(Math.round(Math.min(8, Math.max(2, totalLen / 4 + 1))), 2, totalLen + 1);

    const sampleAtT = frac => {
      const targetD = frac * pathDist;
      for (let i = 1; i < cum.length; i++) {
        if (cum[i] >= targetD) {
          const segD = Math.max(0.0001, cum[i] - cum[i - 1]);
          const u = (targetD - cum[i - 1]) / segD;
          return {
            x: rawPts[i - 1].x + (rawPts[i].x - rawPts[i - 1].x) * u,
            y: rawPts[i - 1].y + (rawPts[i].y - rawPts[i - 1].y) * u,
          };
        }
      }
      return rawPts[rawPts.length - 1];
    };

    const basePose = type === 'folder' ? { ...folderPose(obj, ts(startF)) } : { ...pose(obj, ts(startF)) };
    const off = getVisualOffset(type, obj, basePose);

    if (isKfMode()) {
      for (let k = startF + 1; k < endF; k++) {
        if (obj.f[k]) obj.f[k] = { ...basePose, nk: true };
      }
    }

    const createdFrames = [];
    for (let i = 0; i < nodeCount; i++) {
      const frac = i / (nodeCount - 1);
      const fIdx = Math.round(startF + frac * totalLen);
      const pt = sampleAtT(frac);
      const poseAtF = i === 0 ? { ...basePose } : (type === 'folder' ? { ...folderPose(obj, ts(fIdx)) } : { ...pose(obj, ts(fIdx)) });
      delete poseAtF.nk;
      poseAtF.x = Math.round((pt.x - off.dx) * 100) / 100;
      poseAtF.y = Math.round((pt.y - off.dy) * 100) / 100;
      poseAtF.ptType = 'symmetric';
      if (!poseAtF.tw || poseAtF.tw === 'hold') poseAtF.tw = i === 0 ? 'sine:in' : (i === nodeCount - 2 ? 'sine:out' : 'linear:in');
      obj.f[fIdx] = poseAtF;
      createdFrames.push(fIdx);
    }

    if (!isKfMode()) {
      const s = new Set(Array.isArray(obj.mpNodes) ? obj.mpNodes : []);
      createdFrames.forEach(f => s.add(f));
      obj.mpNodes = [...s].sort((a, b) => a - b);
    }

    createdFrames.forEach(f => applyPointType(type, obj, f, 'symmetric'));
    syncObjectInterpolation(type, obj);
    selNodeFrame = createdFrames[createdFrames.length - 1];
    drawMode = false;
    nodeEditOpen = true;
    dirty++;
    window.scheduleSave?.();
    if (typeof ui === 'function') ui();
    renderPop();
    if (typeof toast === 'function') toast('Motion path created ({n} points)', { n: createdFrames.length });
  }

  function splitSegmentAtFrame(type, obj, fA, fB, wx, wy) {
    const midF = Math.round((fA + fB) * 0.5);
    if (midF <= fA || midF >= fB) return false;
    if (typeof snap === 'function') snap();
    const midPose = type === 'folder' ? { ...folderPose(obj, ts(midF)) } : { ...pose(obj, ts(midF)) };
    const off = getVisualOffset(type, obj, midPose);
    delete midPose.nk;
    midPose.x = Math.round((wx - off.dx) * 100) / 100;
    midPose.y = Math.round((wy - off.dy) * 100) / 100;
    midPose.ptType = 'smooth';
    midPose.tw = (obj.f[fA] && obj.f[fA].tw) || 'sine:inout';
    obj.f[midF] = midPose;
    if (!isKfMode()) {
      const s = new Set(Array.isArray(obj.mpNodes) ? obj.mpNodes : [fA, fB]);
      s.add(midF);
      obj.mpNodes = [...s].sort((a, b) => a - b);
    }
    applyPointType(type, obj, midF, 'smooth');
    syncObjectInterpolation(type, obj);
    selNodeFrame = midF;
    nodeEditOpen = true;
    dirty++;
    window.scheduleSave?.();
    if (typeof ui === 'function') ui();
    renderPop();
    return true;
  }

  function deleteSelectedNode() {
    const tgt = getActiveTarget();
    if (!tgt || selNodeFrame <= 0) return;
    const obj = tgt.obj;
    if (!obj || !obj.f || !obj.f[selNodeFrame]) return;
    if (typeof snap === 'function') snap();
    if (isKfMode()) obj.f[selNodeFrame].nk = true;
    else if (Array.isArray(obj.mpNodes)) obj.mpNodes = obj.mpNodes.filter(f => f !== selNodeFrame);
    selNodeFrame = -1;
    syncObjectInterpolation(tgt.type, obj);
    dirty++;
    window.scheduleSave?.();
    if (typeof ui === 'function') ui();
    renderPop();
  }

  function jumpKey(dir) {
    const tgt = getActiveTarget();
    if (!tgt) return;
    const nodes = getNodeFrames(tgt.type, tgt.obj);
    if (!nodes.length) return;
    let target = cur;
    if (dir < 0) {
      const prev = nodes.filter(n => n < cur);
      target = prev.length ? prev[prev.length - 1] : nodes[0];
    } else {
      const next = nodes.filter(n => n > cur);
      target = next.length ? next[0] : nodes[nodes.length - 1];
    }
    selNodeFrame = target;
    if (typeof go === 'function') go(target - cur);
    else cur = target;
    renderPop();
    if (typeof draw === 'function') draw();
  }

  function ensurePop() {
    if (popEl) return popEl;
    const stg = document.getElementById('stage');
    if (!stg) return null;
    popEl = document.createElement('div');
    popEl.id = 'tf-mp-bar';
    popEl.className = 'tf-mp-panel off';
    stg.appendChild(popEl);
    return popEl;
  }

  function renderPop() {
    const el = ensurePop();
    if (!el) return;
    const tgt = getActiveTarget();
    if (!nodeEditOpen || !tgt) {
      el.classList.add('off');
      return;
    }
    const nodes = getNodeFrames(tgt.type, tgt.obj);
    if (selNodeFrame < 0 || !nodes.includes(selNodeFrame)) {
      selNodeFrame = nodes.includes(cur) ? cur : (nodes[nodes.length - 1] ?? 0);
    }
    const onKey = nodes.includes(cur);
    const selKf = tgt.obj.f[selNodeFrame];
    const ptType = (selKf && selKf.ptType) || 'corner';
    const orientOn = !!tgt.obj.orientPath;
    const curEase = getActiveSegEase(tgt.type, tgt.obj, cur || 0);
    const hasPeerFolder = tgt.type === 'folder' || !!(tgt.obj && tgt.obj.folderId);
    const segStart = getActiveSegStart(tgt.type, tgt.obj, cur || 0);
    const segNext = nodes.find(n => n > segStart);

    el.classList.remove('off');
    el.innerHTML =
      `<div class="tfmp-top">` +
        `<div class="tfmp-title">` +
          `<span class="tfmp-name" title="${_esc(tgt.name)}">${_esc(tgt.name)}</span>` +
          `<span class="tfmp-meta">F${(cur || 0) + 1}${segNext != null ? ` · F${segStart + 1}→F${segNext + 1}` : ''}</span>` +
        `</div>` +
        `<div class="tfmp-tacts">` +
          `<button type="button" class="tfmp-ib" id="tf-mp-prev" title="${_esc(_t('Previous keyframe'))}">‹</button>` +
          `<button type="button" class="tfmp-key${onKey ? ' on' : ''}" id="tf-mp-key">◆ ${_esc(_t(onKey ? 'Key ON' : 'Add Key'))}</button>` +
          `<button type="button" class="tfmp-ib" id="tf-mp-next" title="${_esc(_t('Next keyframe'))}">›</button>` +
          `<button type="button" class="tfmp-ib${showGhosts ? ' on' : ''}" id="tf-mp-gh" title="${_esc(_t('Ghost preview'))}">◎</button>` +
          `<button type="button" class="tfmp-ib" id="tf-mp-close" aria-label="${_esc(_t('Close'))}">✕</button>` +
        `</div>` +
      `</div>` +

      `<div class="tfmp-row">` +
        `<div class="tfmp-tween">` +
          `<button type="button" class="tfmp-go" id="tf-mp-step">+ ${_esc(_t('Tween'))}</button>` +
          `<div class="tfmp-lens">` +
            [4, 6, 8, 12, 16, 24].map(n => `<button type="button" data-mpl="${n}" class="${drawSpanLen === n ? 'on' : ''}">${n}f</button>`).join('') +
          `</div>` +
        `</div>` +
        `<div class="tfmp-dots" role="group" aria-label="${_esc(_t('Points'))}">` +
          nodes.map(n => `<button type="button" data-mpj="${n}" class="tfmp-dot${n === cur ? ' cur' : ''}${n === selNodeFrame ? ' sel' : ''}" title="F${n + 1}">◆<span>${n + 1}</span></button>`).join('') +
        `</div>` +
      `</div>` +

      `<div class="tfmp-ease-row" role="group" aria-label="${_esc(_t('Easing'))}">` +
        EASE_ITEMS.map(it =>
          `<button type="button" class="tfmp-ez${curEase === it.v ? ' on' : ''}" data-mpez="${it.v}" title="${_esc(_t(it.n))}">` +
            `<svg viewBox="0 0 32 24" aria-hidden="true"><path d="${it.d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>` +
            `<span>${_esc(_t(it.n))}</span>` +
          `</button>`
        ).join('') +
        `<button type="button" class="tfmp-ez" id="tf-mp-curv" title="${_esc(_t('Custom curve'))}">` +
          `<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M3 19 C10 2, 22 22, 29 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>` +
          `<span>${_esc(_t('Curve'))}</span>` +
        `</button>` +
      `</div>` +

      `<div class="tfmp-foot">` +
        `<div class="tfmp-fgrp">` +
          `<button type="button" class="tfmp-mini${drawMode ? ' on' : ''}" id="tf-mp-draw">✎ ${_esc(_t(drawMode ? 'Drawing path...' : 'Draw Path'))}</button>` +
          (nodes.length >= 2 ? (
            `<button type="button" class="tfmp-mini${ptType === 'corner' ? ' on' : ''}" data-mpt="corner">${_esc(_t('Corner'))}</button>` +
            `<button type="button" class="tfmp-mini${ptType === 'smooth' ? ' on' : ''}" data-mpt="smooth">${_esc(_t('Smooth'))}</button>` +
            `<button type="button" class="tfmp-mini${orientOn ? ' on' : ''}" id="tf-mp-ori">↻ ${_esc(_t('Orient'))}</button>`
          ) : '') +
        `</div>` +
        `<div class="tfmp-fgrp">` +
          (hasPeerFolder ? `<button type="button" class="tfmp-mini" id="tf-mp-fold" title="${_esc(_t('Apply curve to whole folder'))}">${_esc(_t('Whole Folder'))}</button>` : '') +
          `<button type="button" class="tfmp-mini" id="tf-mp-cp">${_esc(_t('Copy'))}</button>` +
          (poseClip ? `<button type="button" class="tfmp-mini" id="tf-mp-ps">${_esc(_t('Paste'))}</button>` : '') +
          (selNodeFrame > 0 && nodes.includes(selNodeFrame) ? `<button type="button" class="tfmp-mini danger" id="tf-mp-rm">✕ F${selNodeFrame + 1}</button>` : '') +
        `</div>` +
      `</div>`;

    el.querySelector('#tf-mp-prev').onclick = () => jumpKey(-1);
    el.querySelector('#tf-mp-next').onclick = () => jumpKey(1);
    el.querySelector('#tf-mp-key').onclick = () => toggleKeyAtCurrent(false);
    el.querySelector('#tf-mp-gh').onclick = () => { showGhosts = !showGhosts; renderPop(); window.__SMM_SYNC_OV?.(); };
    el.querySelector('#tf-mp-close').onclick = () => setActive(false);

    el.querySelector('#tf-mp-step').onclick = () => stepForwardAndTween(drawSpanLen);
    el.querySelectorAll('[data-mpl]').forEach(b => {
      b.onclick = () => { drawSpanLen = +b.dataset.mpl; renderPop(); };
    });
    el.querySelectorAll('[data-mpj]').forEach(b => {
      b.onclick = () => {
        const f = +b.dataset.mpj;
        selNodeFrame = f;
        if (typeof go === 'function') go(f - cur);
        else cur = f;
        renderPop();
        if (typeof draw === 'function') draw();
      };
    });
    el.querySelectorAll('[data-mpez]').forEach(b => {
      b.onclick = () => setSegmentEase(b.dataset.mpez, false);
    });
    const foldBtn = el.querySelector('#tf-mp-fold');
    if (foldBtn) foldBtn.onclick = () => setSegmentEase(curEase, true);

    el.querySelector('#tf-mp-curv').onclick = () => {
      if (segStart >= 0 && typeof go === 'function') go(segStart - cur);
      if (typeof window.TFBezier?.open === 'function') {
        window.TFBezier.open(curEase, spec => setSegmentEase(spec, false));
      } else if (typeof openBezGraph === 'function') {
        openBezGraph();
      }
    };
    el.querySelector('#tf-mp-draw').onclick = () => {
      drawMode = !drawMode;
      renderPop();
      if (drawMode && typeof showHud === 'function') showHud(_t('Draw the path directly on canvas!'), 2000);
    };
    el.querySelectorAll('[data-mpt]').forEach(btn => {
      btn.onclick = () => {
        applyPointType(tgt.type, tgt.obj, selNodeFrame, btn.dataset.mpt);
        syncObjectInterpolation(tgt.type, tgt.obj);
        dirty++; window.scheduleSave?.();
        if (typeof draw === 'function') draw();
        renderPop();
      };
    });
    const ori = el.querySelector('#tf-mp-ori');
    if (ori) ori.onclick = () => {
      tgt.obj.orientPath = !tgt.obj.orientPath;
      syncObjectInterpolation(tgt.type, tgt.obj);
      dirty++; window.scheduleSave?.();
      if (typeof draw === 'function') draw();
      renderPop();
    };
    el.querySelector('#tf-mp-cp').onclick = () => {
      const p = tgt.type === 'folder' ? folderPose(tgt.obj, ts(cur || 0)) : pose(tgt.obj, ts(cur || 0));
      poseClip = JSON.parse(JSON.stringify(p));
      toast(_t('Pose copied'));
      renderPop();
    };
    const psBtn = el.querySelector('#tf-mp-ps');
    if (psBtn) psBtn.onclick = () => {
      if (!poseClip) return;
      if (typeof snap === 'function') snap();
      const fIdx = Math.max(0, cur || 0);
      const np = { ...poseClip };
      delete np.nk;
      if (!np.tw) np.tw = curEase || 'sine:inout';
      tgt.obj.f[fIdx] = np;
      if (!isKfMode()) {
        const s = new Set(Array.isArray(tgt.obj.mpNodes) ? tgt.obj.mpNodes : [0]);
        s.add(fIdx);
        tgt.obj.mpNodes = [...s].sort((a, b) => a - b);
      }
      syncObjectInterpolation(tgt.type, tgt.obj);
      dirty++; window.scheduleSave?.();
      if (typeof ui === 'function') ui();
      renderPop();
      toast(_t('Pose pasted'));
    };
    const rmBtn = el.querySelector('#tf-mp-rm');
    if (rmBtn) rmBtn.onclick = deleteSelectedNode;
  }

  // Whenever user rotates/moves/scales on canvas while a keyframe node is selected in FBF mode, keep all in-between frames synced automatically!
  function syncActiveIfEdited() {
    if (isKfMode()) return;
    const tgt = getActiveTarget();
    if (!tgt) return;
    const nodes = getNodeFrames(tgt.type, tgt.obj);
    if (nodes.length < 2) return;
    if (nodes.includes(cur)) {
      syncObjectInterpolation(tgt.type, tgt.obj);
    }
  }

  function setActive(on) {
    nodeEditOpen = !!on;
    if (!nodeEditOpen) drawMode = false;
    renderPop();
    if (typeof draw === 'function') draw();
  }

  // Draw crisp Ghost preview silhouette of neighboring keyframe pose (great for head turns & arm swings!)
  function drawGhostPose(uix, tgt, poseObj, c2s, labelTxt) {
    if (!tgt || !poseObj || tgt.type !== 'layer') return;
    const s = typeof syms !== 'undefined' ? syms[tgt.obj.s] : null;
    if (!s || typeof mat !== 'function') return;
    try {
      const m = mat(poseObj, s);
      const corners = [
        m.transformPoint(new DOMPoint(0, 0)),
        m.transformPoint(new DOMPoint(s.w, 0)),
        m.transformPoint(new DOMPoint(s.w, s.h)),
        m.transformPoint(new DOMPoint(0, s.h)),
      ].map(pt => c2s(pt.x, pt.y));
      uix.save();
      uix.setLineDash([5, 4]);
      uix.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      uix.lineWidth = 1.4;
      uix.beginPath();
      corners.forEach((p, i) => (i === 0 ? uix.moveTo(p[0], p[1]) : uix.lineTo(p[0], p[1])));
      uix.closePath();
      uix.stroke();
      uix.setLineDash([]);
      const ctr = m.transformPoint(new DOMPoint(s.w / 2, s.h / 2));
      const sc = c2s(ctr.x, ctr.y);
      uix.fillStyle = 'rgba(56, 189, 248, 0.85)';
      uix.font = '700 10px "DM Sans", sans-serif';
      uix.textAlign = 'center';
      uix.fillText(labelTxt, sc[0], sc[1] - 4);
      uix.restore();
    } catch (_) {}
  }

  // Automatic Canvas Overlay
  function drawOv(uix, c2s) {
    if (!uix || !c2s) return;
    if (window.__TF_DRAW && window.__TF_DRAW.active) return;
    if (window.CAM && window.CAM.on) return;
    const tgt = getActiveTarget();
    if (!tgt) return;

    if (dragState && dragState.kind === 'draw' && dragState.pts.length > 1) {
      uix.save();
      uix.strokeStyle = '#38bdf8';
      uix.lineWidth = 3;
      uix.lineCap = 'round';
      uix.lineJoin = 'round';
      uix.beginPath();
      dragState.pts.forEach((p, idx) => {
        const sp = c2s(p.x, p.y);
        if (idx === 0) uix.moveTo(sp[0], sp[1]);
        else uix.lineTo(sp[0], sp[1]);
      });
      uix.stroke();
      uix.restore();
    }

    const nodes = getNodeFrames(tgt.type, tgt.obj);
    if (nodes.length < 2) return;

    // Show ghost silhouettes of neighboring keyframes when Motion panel is open
    if (nodeEditOpen && showGhosts && tgt.type === 'layer') {
      const prevN = nodes.filter(n => n < cur).pop();
      const nextN = nodes.find(n => n > cur);
      if (prevN != null && tgt.obj.f[prevN]) drawGhostPose(uix, tgt, tgt.obj.f[prevN], c2s, `F${prevN + 1}`);
      if (nextN != null && tgt.obj.f[nextN]) drawGhostPose(uix, tgt, tgt.obj.f[nextN], c2s, `F${nextN + 1}`);
    }

    const hasXY = hasMotionXY(tgt.type, tgt.obj);
    if (!hasXY) {
      // Rotation / Scale / In-place motion arc around the pivot so rotating heads/arms STILL shows easing dots visually!
      if (!nodeEditOpen || !hasAnyMotion(tgt.type, tgt.obj)) return;
      const segStart = getActiveSegStart(tgt.type, tgt.obj, cur || 0);
      const segEnd = nodes.find(n => n > segStart);
      if (segEnd == null) return;
      const a = tgt.obj.f[segStart], b = tgt.obj.f[segEnd];
      if (!a || !b) return;
      const piv = getPivotWorld(tgt.type, tgt.obj, tgt.type === 'folder' ? folderPose(tgt.obj, ts(cur || 0)) : pose(tgt.obj, ts(cur || 0)));
      const sp = c2s(piv.x, piv.y);
      const rad = 44;
      const rA = ((a.r || 0) - 90) * Math.PI / 180;
      const rB = ((b.r || 0) - 90) * Math.PI / 180;
      const span = Math.max(1, segEnd - segStart);
      const fn = easeFn(a.tw || 'sine:inout');
      uix.save();
      uix.strokeStyle = 'rgba(56, 189, 248, 0.5)';
      uix.lineWidth = 2;
      uix.beginPath();
      if (Math.abs(rB - rA) > 0.02) {
        uix.arc(sp[0], sp[1], rad, rA, rB, rB < rA);
        uix.stroke();
        for (let step = 0; step <= span; step++) {
          const w = fn(step / span);
          const ang = rA + (rB - rA) * w;
          uix.fillStyle = (step === 0 || step === span) ? '#facc15' : '#e0f2fe';
          uix.beginPath();
          uix.arc(sp[0] + Math.cos(ang) * rad, sp[1] + Math.sin(ang) * rad, (step === 0 || step === span) ? 4 : 2.2, 0, Math.PI * 2);
          uix.fill();
        }
      }
      uix.restore();
      return;
    }

    uix.save();
    for (let i = 0; i < nodes.length - 1; i++) {
      const fA = nodes[i], fB = nodes[i + 1];
      const a = tgt.obj.f[fA], b = tgt.obj.f[fB];
      if (!a || !b) continue;
      const offA = getVisualOffset(tgt.type, tgt.obj, a);
      const offB = getVisualOffset(tgt.type, tgt.obj, b);
      const { outx, outy, inx, iny } = getSegmentBezierHandles(a, b);
      const ax = (a.x || 0) + offA.dx, ay = (a.y || 0) + offA.dy;
      const bx = (b.x || 0) + offB.dx, by = (b.y || 0) + offB.dy;

      const s0 = c2s(ax, ay);
      const c1 = c2s(ax + outx, ay + outy);
      const c2 = c2s(bx + inx, by + iny);
      const s1 = c2s(bx, by);

      uix.strokeStyle = nodeEditOpen ? 'rgba(56, 189, 248, 0.94)' : 'rgba(56, 189, 248, 0.6)';
      uix.lineWidth = nodeEditOpen ? 2.2 : 1.7;
      uix.beginPath();
      uix.moveTo(s0[0], s0[1]);
      uix.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], s1[0], s1[1]);
      uix.stroke();

      // Spacing dots dynamically reflect the chosen easing curve!
      const spanLen = Math.max(1, fB - fA);
      const fn = easeFn(a.tw || 'sine:inout');
      if (a.tw !== 'hold') {
        for (let step = 1; step < spanLen; step++) {
          const w = fn(step / spanLen);
          const pt = evalCubicPoint(ax, ay, outx, outy, bx, by, inx, iny, w);
          const sp = c2s(pt.x, pt.y);
          uix.fillStyle = nodeEditOpen ? '#e0f2fe' : 'rgba(224, 242, 254, 0.72)';
          uix.beginPath();
          uix.arc(sp[0], sp[1], nodeEditOpen ? 2.8 : 2.0, 0, Math.PI * 2);
          uix.fill();
        }
      }
    }

    nodes.forEach(fIdx => {
      const kf = tgt.obj.f[fIdx];
      if (!kf) return;
      const off = getVisualOffset(tgt.type, tgt.obj, kf);
      const wx = (kf.x || 0) + off.dx;
      const wy = (kf.y || 0) + off.dy;
      const sp = c2s(wx, wy);
      const isSel = nodeEditOpen && fIdx === selNodeFrame;

      if (isSel) {
        const hinS = c2s(wx + (kf.hinx || 0), wy + (kf.hiny || 0));
        const houtS = c2s(wx + (kf.houtx || 0), wy + (kf.houty || 0));
        const idx = nodes.indexOf(fIdx);
        if (idx > 0) {
          uix.strokeStyle = 'rgba(250, 204, 21, 0.88)';
          uix.lineWidth = 1.6;
          uix.beginPath(); uix.moveTo(sp[0], sp[1]); uix.lineTo(hinS[0], hinS[1]); uix.stroke();
          uix.fillStyle = '#facc15';
          uix.beginPath(); uix.arc(hinS[0], hinS[1], 6, 0, Math.PI * 2); uix.fill();
          uix.strokeStyle = '#09090b'; uix.lineWidth = 1.5; uix.stroke();
        }
        if (idx < nodes.length - 1) {
          uix.strokeStyle = 'rgba(250, 204, 21, 0.88)';
          uix.lineWidth = 1.6;
          uix.beginPath(); uix.moveTo(sp[0], sp[1]); uix.lineTo(houtS[0], houtS[1]); uix.stroke();
          uix.fillStyle = '#facc15';
          uix.beginPath(); uix.arc(houtS[0], houtS[1], 6, 0, Math.PI * 2); uix.fill();
          uix.strokeStyle = '#09090b'; uix.lineWidth = 1.5; uix.stroke();
        }
      }

      uix.fillStyle = isSel ? '#38bdf8' : (fIdx === cur ? '#facc15' : '#0f172a');
      uix.strokeStyle = isSel ? '#ffffff' : '#38bdf8';
      uix.lineWidth = 2;
      uix.beginPath();
      uix.arc(sp[0], sp[1], isSel ? 7.5 : 5.2, 0, Math.PI * 2);
      uix.fill();
      uix.stroke();
      if (nodeEditOpen) {
        uix.fillStyle = '#f8fafc';
        uix.font = '700 9.5px "JetBrains Mono", monospace';
        uix.textAlign = 'center';
        uix.fillText(`F${fIdx + 1}`, sp[0], sp[1] - 11);
      }
    });
    uix.restore();
  }

  function onStageDown(wx, wy, sxPt, syPt, map, isTouch) {
    if (window.__TF_DRAW && window.__TF_DRAW.active) return false;
    const tgt = getActiveTarget();
    if (!tgt) return false;
    const c2s = map && map.c2s;
    if (!c2s) return false;

    if (nodeEditOpen && drawMode) {
      dragState = { kind: 'draw', targetType: tgt.type, obj: tgt.obj, pts: [{ x: wx, y: wy }] };
      return true;
    }

    if (!hasMotionXY(tgt.type, tgt.obj)) return false;

    const r = isTouch ? 24 : 15;
    const nodes = getNodeFrames(tgt.type, tgt.obj);

    if (nodeEditOpen && selNodeFrame >= 0 && nodes.includes(selNodeFrame)) {
      const kf = tgt.obj.f[selNodeFrame];
      const off = getVisualOffset(tgt.type, tgt.obj, kf);
      const nwx = (kf.x || 0) + off.dx;
      const nwy = (kf.y || 0) + off.dy;
      const idx = nodes.indexOf(selNodeFrame);
      if (idx > 0) {
        const hs = c2s(nwx + (kf.hinx || 0), nwy + (kf.hiny || 0));
        if (Math.hypot(hs[0] - sxPt, hs[1] - syPt) < r) {
          if (typeof snap === 'function') snap();
          dragState = { kind: 'hin', frame: selNodeFrame, targetType: tgt.type, obj: tgt.obj, off, nwx, nwy };
          return true;
        }
      }
      if (idx < nodes.length - 1) {
        const hs = c2s(nwx + (kf.houtx || 0), nwy + (kf.houty || 0));
        if (Math.hypot(hs[0] - sxPt, hs[1] - syPt) < r) {
          if (typeof snap === 'function') snap();
          dragState = { kind: 'hout', frame: selNodeFrame, targetType: tgt.type, obj: tgt.obj, off, nwx, nwy };
          return true;
        }
      }
    }

    for (const fIdx of nodes) {
      if (!nodeEditOpen && fIdx === cur) continue;
      const kf = tgt.obj.f[fIdx];
      const off = getVisualOffset(tgt.type, tgt.obj, kf);
      const sp = c2s((kf.x || 0) + off.dx, (kf.y || 0) + off.dy);
      if (Math.hypot(sp[0] - sxPt, sp[1] - syPt) < r) {
        if (typeof snap === 'function') snap();
        selNodeFrame = fIdx;
        nodeEditOpen = true;
        if (typeof go === 'function' && fIdx !== cur) go(fIdx - cur);
        dragState = { kind: 'node', frame: fIdx, targetType: tgt.type, obj: tgt.obj, off };
        renderPop();
        window.__SMM_SYNC_OV?.();
        return true;
      }
    }

    if (nodeEditOpen) {
      for (let i = 0; i < nodes.length - 1; i++) {
        const fA = nodes[i], fB = nodes[i + 1];
        if (fB - fA < 2) continue;
        const a = tgt.obj.f[fA], b = tgt.obj.f[fB];
        const offA = getVisualOffset(tgt.type, tgt.obj, a);
        const offB = getVisualOffset(tgt.type, tgt.obj, b);
        const { outx, outy, inx, iny } = getSegmentBezierHandles(a, b);
        const ax = (a.x || 0) + offA.dx, ay = (a.y || 0) + offA.dy;
        const bx = (b.x || 0) + offB.dx, by = (b.y || 0) + offB.dy;
        for (let s = 1; s < 16; s++) {
          const pt = evalCubicPoint(ax, ay, outx, outy, bx, by, inx, iny, s / 16);
          const sp = c2s(pt.x, pt.y);
          if (Math.hypot(sp[0] - sxPt, sp[1] - syPt) < 13) {
            return splitSegmentAtFrame(tgt.type, tgt.obj, fA, fB, pt.x, pt.y);
          }
        }
      }
    }

    return false;
  }

  function onStageMove(wx, wy) {
    if (!dragState) return false;
    const { kind, frame, targetType, obj } = dragState;

    if (kind === 'draw') {
      const last = dragState.pts[dragState.pts.length - 1];
      if (!last || Math.hypot(wx - last.x, wy - last.y) >= 8) {
        dragState.pts.push({ x: wx, y: wy });
        window.__SMM_SYNC_OV?.();
      }
      return true;
    }

    const kf = obj && obj.f && obj.f[frame];
    if (!kf) return false;

    if (kind === 'node') {
      kf.x = Math.round((wx - dragState.off.dx) * 100) / 100;
      kf.y = Math.round((wy - dragState.off.dy) * 100) / 100;
    } else if (kind === 'hin' || kind === 'hout') {
      const hx = Math.round((wx - dragState.nwx) * 10) / 10;
      const hy = Math.round((wy - dragState.nwy) * 10) / 10;
      const ptType = kf.ptType || 'corner';
      if (kind === 'hin') {
        kf.hinx = hx; kf.hiny = hy;
        if (ptType === 'symmetric') { kf.houtx = -hx; kf.houty = -hy; }
        else if (ptType === 'smooth') {
          const outLen = Math.hypot(kf.houtx || 0, kf.houty || 0);
          const inLen = Math.hypot(hx, hy) || 1;
          if (outLen > 0.1) {
            kf.houtx = Math.round((-hx / inLen) * outLen * 10) / 10;
            kf.houty = Math.round((-hy / inLen) * outLen * 10) / 10;
          }
        }
      } else {
        kf.houtx = hx; kf.houty = hy;
        if (ptType === 'symmetric') { kf.hinx = -hx; kf.hiny = -hy; }
        else if (ptType === 'smooth') {
          const inLen = Math.hypot(kf.hinx || 0, kf.hiny || 0);
          const outLen = Math.hypot(hx, hy) || 1;
          if (inLen > 0.1) {
            kf.hinx = Math.round((-hx / outLen) * inLen * 10) / 10;
            kf.hiny = Math.round((-hy / outLen) * inLen * 10) / 10;
          }
        }
      }
    }

    syncObjectInterpolation(targetType, obj);
    dirty++;
    if (typeof drawFast === 'function') drawFast();
    else window.__SMM_SYNC_OV?.();
    return true;
  }

  function onStageUp() {
    if (!dragState) return false;
    const d = dragState;
    dragState = null;
    if (d.kind === 'draw') {
      applyDrawnPath(d.targetType, d.obj, d.pts);
      return true;
    }
    window.scheduleSave?.();
    if (typeof ui === 'function') ui();
    renderPop();
    return true;
  }

  // Keep in-between frames automatically synced after normal Transform drags (rotating head, moving arms, scaling) in Frame mode!
  window.addEventListener('pointerup', () => {
    if (nodeEditOpen && !dragState && !isKfMode()) {
      setTimeout(() => {
        try { syncActiveIfEdited(); } catch (_) {}
      }, 20);
    }
  });

  window.TFMotionPoints = {
    openWizard: () => setActive(!nodeEditOpen),
    toggle: () => setActive(!nodeEditOpen),
    setActive,
    renderWizard: renderPop,
    quickTween: () => stepForwardAndTween(drawSpanLen),
    syncActiveIfEdited,
    isActive: () => nodeEditOpen,
    evalBezierPoint: (ax, ay, bx, by, mpx, mpy, w) => {
      const cx = (ax + bx) * 0.5 + (mpx || 0);
      const cy = (ay + by) * 0.5 + (mpy || 0);
      const inv = 1 - w;
      return { x: inv * inv * ax + 2 * inv * w * cx + w * w * bx, y: inv * inv * ay + 2 * inv * w * cy + w * w * by };
    },
    evalCubicPoint,
    evalCubicTangentDeg,
    getSegmentBezierHandles,
    drawOv,
    onStageDown,
    onStageMove,
    onStageUp,
  };
})();
