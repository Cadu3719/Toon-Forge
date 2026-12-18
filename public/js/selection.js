/* Multi-select Tool (Freehand Lasso + Box Marquee, HiDPI Overlay) */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  let selMode = 0, mode = 'lasso', add = 0, ms = new Set(), sd = null;

  const sp = document.createElement('div');
  sp.id = 'sp';
  sp.className = 'off';
  function buildBar() {
    sp.innerHTML = '<span id="spn"></span>' + [
      ['mode', mode === 'lasso' ? _t('Lasso') : _t('Box')],
      ['add', _t('+ Add')],
      ['all', _t('All')],
      ['none', _t('Clear')],
      ['inv', _t('Invert')],
      ['dup', _t('Duplicate')],
      ['flat', _t('Flatten')],
      ['vis', _t('Hide')],
      ['up', _t('Front')],
      ['dn', _t('Back')],
      ['del', _t('Delete')],
      ['done', _t('Done'), 1],
    ].map(([a, label, acc]) => `<button data-a="${a}"${acc ? ' class="accent"' : ''}>${esc(label)}</button>`).join('');
    info();
  }
  $('#stage').appendChild(sp);

  const quad = (l, t = t0()) => {
    const s = syms[l.s], m = layerMat(l, t);
    return [[0, 0], [s.w, 0], [s.w, s.h], [0, s.h]].map(([u, v]) => m.transformPoint(new DOMPoint(u, v)));
  };
  const ok = l => l && !l.ed && !l.lk && l.vis && (!l.folderId || !window.__TF_LF_HIDDEN || !window.__TF_LF_HIDDEN(l.folderId)) && syms[l.s] && pose(l).v !== 0;
  const tc = document.createElement('canvas');
  tc.width = tc.height = 1;
  const tg = tc.getContext('2d', { willReadFrequently: true });

  const solid = (l, x, y) => {
    const s = syms[l.s];
    if (!s || !s.fr || !s.fr.length) return 0;
    try {
      const inv = layerMat(l, t0()).inverse();
      const q = inv.transformPoint(new DOMPoint(x, y));
      if (q.x < 0 || q.y < 0 || q.x >= s.w || q.y >= s.h) return 0;
      tg.clearRect(0, 0, 1, 1);
      tg.drawImage(s.fr[Math.min(sk(l, t0()), s.fr.length - 1)], -Math.floor(q.x), -Math.floor(q.y));
      return tg.getImageData(0, 0, 1, 1).data[3] > 12;
    } catch (_) {
      return 1;
    }
  };

  const hit = (x, y, padScr = 0) => {
    if (typeof hitLayerAt === 'function') {
      const i = hitLayerAt(x, y, padScr);
      if (i >= 0 && ok(layers[i])) return i;
    }
    for (let i = layers.length - 1; i >= 0; i--) {
      if (ok(layers[i]) && solid(layers[i], x, y)) return i;
    }
    return -1;
  };

  // Ray-casting point-in-polygon (poly = [[x,y], ...])
  function pip(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / ((yj - yi) || 1e-12) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function segHit(ax, ay, bx, by, cx_, cy_, dx, dy) {
    const ccw = (px, py, qx, qy, rx, ry) => (ry - py) * (qx - px) > (qy - py) * (rx - px);
    return (ccw(ax, ay, cx_, cy_, dx, dy) !== ccw(bx, by, cx_, cy_, dx, dy)) &&
      (ccw(ax, ay, bx, by, cx_, cy_) !== ccw(ax, ay, bx, by, dx, dy));
  }

  function polyIntersectsQuad(poly, q) {
    if (poly.length < 3) return false;
    const qp = q.map(p => [p.x, p.y]);
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const [px, py] of poly) {
      if (px < minX) minX = px;
      if (py < minY) minY = py;
      if (px > maxX) maxX = px;
      if (py > maxY) maxY = py;
    }
    const qxs = qp.map(p => p[0]), qys = qp.map(p => p[1]);
    if (Math.max(...qxs) < minX || Math.min(...qxs) > maxX || Math.max(...qys) < minY || Math.min(...qys) > maxY) return false;
    // Any quad corner or center inside lasso
    const cx_ = (qxs[0] + qxs[1] + qxs[2] + qxs[3]) / 4;
    const cy_ = (qys[0] + qys[1] + qys[2] + qys[3]) / 4;
    if (pip(cx_, cy_, poly)) return true;
    for (const [qx, qy] of qp) if (pip(qx, qy, poly)) return true;
    // Any lasso vertex inside quad
    for (const [px, py] of poly) if (pip(px, py, qp)) return true;
    // Any edge intersection
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      for (let j = 0; j < 4; j++) {
        const c = qp[j], d = qp[(j + 1) % 4];
        if (segHit(a[0], a[1], b[0], b[1], c[0], c[1], d[0], d[1])) return true;
      }
    }
    return false;
  }

  function info() {
    const spn = $('#spn');
    if (spn) spn.textContent = ms.size + ' ' + _t('sel.');
    const bsel = $('#bsel');
    if (bsel) bsel.classList.toggle('on', !!selMode);
    const rts = $('#rt-sel');
    if (rts) rts.classList.toggle('on', !!selMode);
    sp.classList.toggle('off', !selMode);
    const ab = sp.querySelector('[data-a=add]');
    if (ab) ab.classList.toggle('on', !!add);
    const mb = sp.querySelector('[data-a=mode]');
    if (mb) {
      mb.textContent = mode === 'lasso' ? _t('Lasso') : _t('Box');
      mb.title = _t('Switch between Lasso and Box');
    }
  }

  const syncOv = () => {
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  };

  function setActive(on) {
    const next = on ? 1 : 0;
    if (next === selMode) { info(); return; }
    selMode = next;
    if (!selMode) { ms.clear(); sd = null; }
    info();
    if (typeof syncRail === 'function') syncRail();
    if (typeof window.syncSelBar === 'function') window.syncSelBar();
    draw();
  }

  function drawOv(ctx, c2s) {
    if (!selMode) return;
    ctx.save();
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const acc = cfg.c1 || '#ff4d6d';
    layers.forEach(l => {
      if (!ms.has(l.id) || !syms[l.s] || pose(l).v === 0) return;
      ctx.beginPath();
      quad(l).forEach((p, i) => {
        const [sx, sy] = c2s(p.x, p.y);
        if (i) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy);
      });
      ctx.closePath();
      ctx.setLineDash([7, 5]);
      ctx.lineWidth = 3.4;
      ctx.strokeStyle = 'rgba(0,0,0,0.72)';
      ctx.stroke();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = acc;
      ctx.stroke();
    });

    if (sd && sd.k === 'mq') {
      const [x0, y0] = c2s(sd.x, sd.y);
      const [x1, y1] = c2s(sd.x1, sd.y1);
      const a = Math.min(x0, x1), b = Math.min(y0, y1);
      const w = Math.abs(x1 - x0), h = Math.abs(y1 - y0);
      ctx.setLineDash([6, 4]);
      ctx.fillStyle = 'rgba(34,184,166,0.16)';
      ctx.fillRect(a, b, w, h);
      ctx.lineWidth = 2.8;
      ctx.strokeStyle = 'rgba(0,0,0,0.65)';
      ctx.strokeRect(a, b, w, h);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = cfg.c3 || '#22b8a6';
      ctx.strokeRect(a, b, w, h);
    } else if (sd && sd.k === 'las' && sd.pts.length > 1) {
      ctx.beginPath();
      sd.pts.forEach(([px, py], i) => {
        const [sx, sy] = c2s(px, py);
        if (i) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy);
      });
      ctx.closePath();
      ctx.fillStyle = 'rgba(34,184,166,0.16)';
      ctx.fill();
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0,0,0,0.68)';
      ctx.stroke();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = cfg.c3 || '#22b8a6';
      ctx.stroke();
    }
    ctx.restore();
  }

  window.__SMM_SEL = {
    get active() { return selMode; },
    get mode() { return mode; },
    set: setActive,
    setMode: m => { mode = m === 'box' ? 'box' : 'lasso'; info(); },
    ids: () => ms,
    clear: () => { ms.clear(); sd = null; info(); draw(); },
    isDragging: () => !!sd,
    drawOv,
    refreshLang: buildBar,
    pip,
  };

  const _pd = stage.onpointerdown, _pm = stage.onpointermove, _pu = stage.onpointerup;
  stage.onpointerdown = e => {
    if (sd && ptrs.size) { sd = null; syncOv(); }
    if (selMode && !(window.__TF_DRAW && window.__TF_DRAW.active) && e.button === 0 && (e.target === stage || e.target === cv || e.target === $('#drov')) && !ptrs.size) {
      if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      const padScr = e.pointerType === 'touch' ? 10 : 3;
      const [x, y] = pc(e), i = hit(x, y, padScr);
      const multi = add || e.shiftKey;
      const snapTargets = () => [...ms]
        .map(id => layers.find(q => q.id === id))
        .filter(q => q && !q.ed && !q.lk && !pose(q).pv)
        .map(q => {
          const f = fp(q, cur);
          const [lx, ly] = lc(q, x, y);
          return [q, f.x, f.y, lx, ly];
        });
      if (i >= 0 && ms.has(layers[i].id)) {
        // Dragging already-selected piece moves selection
        sel = i;
        sd = { k: 'mv', x, y, i, was: true, multi, m: 0, o: snapTargets() };
      } else if (i >= 0 && mode === 'box') {
        const l = layers[i];
        if (!multi) ms.clear();
        ms.add(l.id);
        sel = i;
        sd = { k: 'mv', x, y, i, was: false, multi, m: 0, o: snapTargets() };
      } else if (mode === 'lasso') {
        // Start lasso path (if released as a short tap on an unselected piece, select that piece)
        sd = { k: 'las', x, y, pts: [[x, y]], multi, tapIdx: i, sx: e.clientX, sy: e.clientY };
      } else {
        sd = { k: 'mq', x, y, x1: x, y1: y, multi, tapIdx: i };
      }
      info();
      syncOv();
      return;
    }
    if (_pd) _pd(e);
  };

  stage.onpointermove = e => {
    if (sd && ptrs.size === 1 && ptrs.has(e.pointerId)) {
      const [x, y] = pc(e);
      if (sd.k === 'mv') {
        if (!sd.m && Math.hypot(x - sd.x, y - sd.y) > 4 * ks()) {
          sd.m = 1;
          snap();
          // Re-read materialized keyframes after snap()/unNk()
          sd.o = sd.o.map(([q, , , lx, ly]) => {
            const f = fp(q, cur);
            return [q, f.x, f.y, lx, ly];
          });
        }
        if (sd.m) {
          sd.o.forEach(([q, a, b, lx0, ly0]) => {
            const f = fp(q, cur);
            const [lx, ly] = lc(q, x, y);
            f.x = a + (lx - lx0);
            f.y = b + (ly - ly0);
          });
          sync();
          draw();
        }
      } else if (sd.k === 'las') {
        const last = sd.pts[sd.pts.length - 1];
        if (Math.hypot(x - last[0], y - last[1]) >= 2.5 * ks()) {
          sd.pts.push([x, y]);
          syncOv();
        }
      } else {
        sd.x1 = x;
        sd.y1 = y;
        syncOv();
      }
      return;
    }
    if (_pm) _pm(e);
  };

  stage.onpointerup = stage.onpointercancel = e => {
    if (sd && ptrs.has(e.pointerId)) {
      ptrs.delete(e.pointerId);
      const s = sd;
      sd = null;
      if (s.k === 'mq') {
        const r = [Math.min(s.x, s.x1), Math.min(s.y, s.y1), Math.max(s.x, s.x1), Math.max(s.y, s.y1)];
        const tap = Math.hypot(s.x1 - s.x, s.y1 - s.y) < 6 * ks();
        if (!s.multi) ms.clear();
        if (!tap) {
          layers.forEach(l => {
            if (!ok(l)) return;
            const q = quad(l), xs = q.map(p => p.x), ys = q.map(p => p.y);
            if (Math.max(...xs) >= r[0] && Math.min(...xs) <= r[2] && Math.max(...ys) >= r[1] && Math.min(...ys) <= r[3]) {
              ms.add(l.id);
            }
          });
        }
      } else if (s.k === 'las') {
        const tap = s.pts.length < 4 && Math.hypot(e.clientX - s.sx, e.clientY - s.sy) < 8;
        if (!s.multi) ms.clear();
        if (tap) {
          if (s.tapIdx >= 0 && layers[s.tapIdx]) {
            ms.add(layers[s.tapIdx].id);
            sel = s.tapIdx;
          }
        } else {
          layers.forEach(l => {
            if (!ok(l)) return;
            if (polyIntersectsQuad(s.pts, quad(l))) ms.add(l.id);
          });
          if (ms.size) {
            const firstId = [...ms][ms.size - 1];
            const idx = layers.findIndex(l => l.id === firstId);
            if (idx >= 0) sel = idx;
          }
        }
      } else if (!s.m && s.was && s.multi && layers[s.i]) {
        ms.delete(layers[s.i].id);
      }
      info();
      draw();
      ui();
      return;
    }
    if (_pu) _pu(e);
  };

  const S = () => layers.filter(l => ms.has(l.id) && !l.ed);
  const sw = (i, j) => { [layers[i], layers[j]] = [layers[j], layers[i]]; };

  const act = {
    mode: () => {
      mode = mode === 'lasso' ? 'box' : 'lasso';
      toast(mode === 'lasso' ? _t('Lasso mode: draw around pieces') : _t('Box mode: drag a rectangle'));
    },
    add: () => { add ^= 1; },
    done: () => { setActive(0); },
    all: () => layers.forEach(l => { if (ok(l)) ms.add(l.id); }),
    none: () => ms.clear(),
    inv: () => layers.forEach(l => { if (ok(l)) ms.has(l.id) ? ms.delete(l.id) : ms.add(l.id); }),
    dup: () => {
      const a = S();
      if (!a.length) return;
      snap();
      const cl = a.map(l => {
        const c = JSON.parse(JSON.stringify(l));
        c.id = nextLayerId++;
        c.n = l.n + ' ' + _t('copy');
        return c;
      });
      const top = Math.max(...a.map(l => layers.indexOf(l)));
      layers.splice(top + 1, 0, ...cl);
      ms = new Set(cl.map(c => c.id));
      sel = top + cl.length;
    },
    del: () => {
      if (!S().length) return;
      snap();
      layers = layers.filter(l => l.ed || !ms.has(l.id));
      layers.forEach(l => l.f.forEach(f => {
        if (f.pv && ms.has(f.pv)) f.pv = 0;
        if (f.cl && ms.has(f.cl)) f.cl = 0;
      }));
      ms.clear();
      sel = Math.min(sel, layers.length - 1);
    },
    vis: () => {
      const a = S();
      if (!a.length) return;
      snap();
      const on = a.some(l => l.vis);
      a.forEach(l => { l.vis = on ? 0 : 1; });
    },
    up: () => {
      snap();
      for (let i = layers.length - 2; i >= 0; i--) {
        if (ms.has(layers[i].id) && !ms.has(layers[i + 1].id)) sw(i, i + 1);
      }
    },
    dn: () => {
      snap();
      for (let i = 1; i < layers.length; i++) {
        if (ms.has(layers[i].id) && !ms.has(layers[i - 1].id)) sw(i, i - 1);
      }
    },
    flat: () => {
      const a = S().filter(l => l.vis);
      if (!a.length) return toast('Select pieces to flatten');
      const n = frames;
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (let j = 0; j < n; j++) {
        a.forEach(l => {
          if (pose(l, ts(j)).v === 0) return;
          quad(l, ts(j)).forEach(p => {
            x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y);
            x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y);
          });
        });
      }
      if (x1 < x0) return toast('Nothing visible to flatten');
      x0 = Math.floor(x0 - 24); y0 = Math.floor(y0 - 24);
      const w = Math.ceil(x1 - x0 + 24), h = Math.ceil(y1 - y0 + 24);
      if (w * h > 16e6) return toast('Selection too large to flatten');
      snap();
      const fr = [], ks_ = [], ix = [], vs = [];
      try {
        for (let j = 0; j < n; j++) {
          const t = ts(j), v = a.some(l => pose(l, t).v !== 0);
          vs.push(v);
          if (!v) { ix.push(0); continue; }
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          const g = c.getContext('2d');
          BK = { m: new DOMMatrix().translate(-x0, -y0) };
          a.forEach(l => paintLayer(g, l, t));
          const u = c.toDataURL();
          let q = ks_.indexOf(u);
          if (q < 0) { ks_.push(u); fr.push(c); q = fr.length - 1; }
          ix.push(q);
        }
      } finally {
        BK = null;
      }
      if (!fr.length) return;
      const sy = { name: _t('flattened') + ' ' + (syms.length + 1), w, h, fr, th: ks_[0], createdAt: Date.now() };
      syms.push(sy);
      const nl = {
        id: nextLayerId++, s: syms.length - 1, vis: 1, n: sy.name, o: 0,
        lp: fr.length > 1 ? 'SF' : 'LP',
        f: ix.map((q, j) => ({ ...D(), x: x0 + w / 2, y: y0 + h / 2, v: vs[j] ? 1 : 0, sf: q })),
      };
      const last = a[a.length - 1];
      layers = layers.flatMap(l => l === last ? [nl] : a.includes(l) ? [] : [l]);
      ms = new Set([nl.id]);
      sel = layers.indexOf(nl);
      sg();
      toast('Flattened into 1 piece ({n} unique frame(s))', { n: fr.length });
    },
  };

  sp.onclick = e => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const fn = act[b.dataset.a];
    if (fn) fn();
    info();
    draw();
    ui();
  };

  const bsel = $('#bsel');
  if (bsel) bsel.onclick = () => setActive(!selMode);
  buildBar();
})();
