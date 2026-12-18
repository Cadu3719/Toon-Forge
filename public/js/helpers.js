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
      const f = l.f[cur];
      if (f && f.nk) {
        const p = { ...pose(l, t0()) };
        delete p.nk;
        l.f[cur] = p;
      }
    });
    if (typeof selFolderId !== 'undefined' && selFolderId && typeof lfolders !== 'undefined') {
      const fld = lfolders.find(q => q.id === selFolderId);
      if (fld && Array.isArray(fld.f) && fld.f[cur] && fld.f[cur].nk) {
        const fake = { f: fld.f, len: fld.f.length };
        const p = { ...pose0(fake, t0()) };
        delete p.nk;
        fld.f[cur] = p;
      }
    }
  } catch (_) {}
}

