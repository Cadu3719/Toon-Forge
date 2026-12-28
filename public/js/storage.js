/* Toon Forge — .forgue / .toonpack validation & Documents folder storage (Capacitor + FS Access + Download fallback) */
(() => {
  const ROOT_DIR = 'Toon Forge';
  const PROJ_DIR = ROOT_DIR + '/Projects';
  const MOVIE_DIR = ROOT_DIR + '/Films';
  const BRUSH_DIR = ROOT_DIR + '/Brushes';
  const GRAD_DIR = ROOT_DIR + '/Gradients';
  const FONT_DIR = ROOT_DIR + '/Fonts';
  const DOC_SUBS = ['Projects', 'Films', 'Brushes', 'Gradients', 'Fonts'];
  const APP_DIR = 'com.karmazone.toonforge';
  const APP_SUBS = ['fonts', 'brushes', 'gradients', 'projects'];
  const HANDLE_KEY = 'tf_dir_handle';
  const MAX_FORGE_BYTES = 80 * 1024 * 1024;
  const MAX_BRUSH_BYTES = 8 * 1024 * 1024;
  const MAX_EMBED_AUDIO_LEN = 36 * 1024 * 1024;
  const MAX_SIDE = 4096;
  const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
  const SAFE_IMG_RE = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i;
  const SAFE_AUD_RE = /^data:audio\/(mpeg|mp3|ogg|wav|x-wav|webm|mp4|aac|flac);base64,[A-Za-z0-9+/=\s]+$/i;
  const SAFE_HEX_RE = /^#[0-9a-f]{3,8}$/i;
  const SAFE_FX_ID_RE = /^[a-z0-9_]{1,32}$/;
  const SAFE_BLENDS = new Set([
    'source-over', 'multiply', 'color-burn', 'darken',
    'screen', 'color-dodge', 'lighter', 'lighten',
    'overlay', 'soft-light', 'hard-light',
    'difference', 'exclusion',
    'hue', 'saturation', 'color', 'luminosity',
  ]);
  const SAFE_LOOPS = new Set(['LP', 'PO', 'SF', 'LR', 'PP', 'PR']);

  let _dirHandle = null;
  let _handleLoaded = false;
  let _capDirsReady = false;
  let _appDirsReady = false;
  let _fsDbPromise = null;

  function _t(s, v) {
    return typeof window.tr === 'function' ? window.tr(s, v) : s;
  }

  function safeFileName(raw, fallback = 'Animation') {
    let s = String(raw ?? '').replace(/[\x00-\x1f\x7f]/g, '');
    // Split off only the final base segment if any path separator slipped in
    s = s.replace(/[\\/]+/g, ' ');
    // Strip path traversal dots & reserved filesystem characters
    s = s.replace(/\.{2,}/g, '.').replace(/[<>:"|?*]/g, '');
    s = s.replace(/\s+/g, '_').replace(/^[._\s-]+/, '').replace(/[._\s]+$/, '');
    if (!s || /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(s)) {
      s = String(fallback || 'Animation');
    }
    if (s.length > 80) {
      const dot = s.lastIndexOf('.');
      if (dot > 0 && s.length - dot <= 14) {
        const ext = s.slice(dot);
        s = s.slice(0, Math.max(1, 80 - ext.length)) + ext;
      } else {
        s = s.slice(0, 80);
      }
    }
    return s;
  }

  function safeJsonParse(text) {
    if (typeof text !== 'string' || !text.trim()) throw new Error('Empty JSON');
    const cleaned = text.replace(/^\uFEFF/, '');
    return JSON.parse(cleaned, (key, value) => {
      if (FORBIDDEN_KEYS.has(key)) return undefined;
      return value;
    });
  }

  function clampNum(v, min, max, def) {
    const n = Number(v);
    if (!Number.isFinite(n)) return def;
    return Math.max(min, Math.min(max, n));
  }

  function cleanStr(v, maxLen = 120, def = '') {
    if (typeof v !== 'string') return def;
    return v.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').slice(0, maxLen);
  }

  function sanitizePlainObj(src, depth = 0, maxDepth = 12) {
    if (depth > maxDepth || src === null || typeof src !== 'object') return src;
    if (Array.isArray(src)) return src.map(x => sanitizePlainObj(x, depth + 1, maxDepth));
    const plain = {};
    for (const k of Object.keys(src)) {
      if (FORBIDDEN_KEYS.has(k)) continue;
      plain[k] = sanitizePlainObj(src[k], depth + 1, maxDepth);
    }
    return plain;
  }

  function isSafeImageDataUrl(u) {
    return typeof u === 'string' && u.length > 22 && SAFE_IMG_RE.test(u);
  }

  function isSafeAudioDataUrl(u) {
    return typeof u === 'string' && u.length > 22 && u.length <= MAX_EMBED_AUDIO_LEN && SAFE_AUD_RE.test(u);
  }

  function validateForgeProject(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error(_t('Invalid project file'));
    }
    const o = sanitizePlainObj(raw, 0, 14);
    const hasCore = Array.isArray(o.syms) || Array.isArray(o.layers) || typeof o.W === 'number' || o.format === 'toon-forge' || o.format === 'tooneditor' || o.format === 'toon-forgue' || (o.visState && typeof o.visState === 'object');
    if (!hasCore) throw new Error(_t('Invalid project file'));

    const W = Math.round(clampNum(o.W, 16, MAX_SIDE, 720));
    const H = Math.round(clampNum(o.H, 16, MAX_SIDE, 480));
    const fps = Math.round(clampNum(o.fps, 1, 60, 12));
    const frames = Math.round(clampNum(o.frames, 1, 10000, 1));

    const durs = Array.isArray(o.durs) && o.durs.length === frames
      ? o.durs.map(d => Math.round(clampNum(d, 1, 999, 1)))
      : Array(frames).fill(1);

    const fk = Array.isArray(o.fk) && o.fk.length === frames
      ? o.fk.map(v => (typeof v === 'string' ? cleanStr(v, 48, '') : (typeof v === 'number' ? clampNum(v, 0, 20, 0) : 0)))
      : Array(frames).fill(0);

    const rawSyms = Array.isArray(o.syms) ? o.syms.slice(0, 2000) : [];
    const symMap = new Map();
    const syms = [];
    rawSyms.forEach((s, oldIdx) => {
      if (!s || typeof s !== 'object' || !Array.isArray(s.fr)) return;
      const fr = s.fr.filter(isSafeImageDataUrl).slice(0, 2000);
      if (!fr.length) return;
      symMap.set(oldIdx, syms.length);
      syms.push({
        name: cleanStr(s.name, 100, 'Part ' + (syms.length + 1)),
        w: Math.round(clampNum(s.w, 1, MAX_SIDE, W)),
        h: Math.round(clampNum(s.h, 1, MAX_SIDE, H)),
        fold: cleanStr(s.fold, 80, ''),
        draw: s.draw ? 1 : 0,
        ...(s.isNull ? { isNull: 1 } : {}),
        fr,
      });
    });

    const rawFolders = Array.isArray(o.folders) ? o.folders.slice(0, 500) : [];
    const folders = [...new Set(rawFolders.map(x => cleanStr(x, 80, '').trim()).filter(Boolean))];

    const cleanHex = (v, fb = '#000000') => (typeof v === 'string' && SAFE_HEX_RE.test(v.trim()) ? v.trim() : fb);

    const sanitizeEffects = rawFx => {
      if (!Array.isArray(rawFx)) return undefined;
      const out = [];
      for (const fx of rawFx.slice(0, 12)) {
        if (!fx || typeof fx !== 'object') continue;
        const id = typeof fx.id === 'string' ? fx.id.trim() : '';
        if (!SAFE_FX_ID_RE.test(id)) continue;
        const p = {};
        if (fx.p && typeof fx.p === 'object' && !Array.isArray(fx.p)) {
          let pc = 0;
          for (const [pk, pv] of Object.entries(fx.p)) {
            if (pc >= 16 || FORBIDDEN_KEYS.has(pk) || !/^[a-zA-Z0-9_]{1,24}$/.test(pk)) continue;
            if (typeof pv === 'number' && Number.isFinite(pv)) p[pk] = clampNum(pv, -10000, 10000, 0);
            else if (typeof pv === 'boolean') p[pk] = pv;
            else if (typeof pv === 'string') p[pk] = cleanStr(pv, 48, '');
            pc++;
          }
        }
        out.push({ id, on: fx.on === false ? false : true, p });
      }
      return out.length ? out : undefined;
    };

    const sanitizeShape = rawSh => {
      if (!rawSh || typeof rawSh !== 'object') return undefined;
      const kind = cleanStr(rawSh.kind, 24, 'rect');
      const w = Math.round(clampNum(rawSh.w, 8, MAX_SIDE, 240));
      const h = Math.round(clampNum(rawSh.h, 8, MAX_SIDE, 240));
      let pts = undefined;
      if (Array.isArray(rawSh.pts)) {
        const cleanPts = [];
        for (const pt of rawSh.pts.slice(0, 64)) {
          if (Array.isArray(pt) && pt.length >= 2) {
            cleanPts.push([clampNum(pt[0], -2, 2, 0), clampNum(pt[1], -2, 2, 0)]);
          } else if (pt && typeof pt === 'object') {
            cleanPts.push([clampNum(pt.x, -2, 2, 0), clampNum(pt.y, -2, 2, 0)]);
          }
        }
        if (cleanPts.length >= 3) pts = cleanPts;
      }
      return { kind, w, h, ...(pts ? { pts } : {}) };
    };

    const rawLF = Array.isArray(o.lfolders) ? o.lfolders.slice(0, 500) : [];
    const lfolders = rawLF
      .filter(f => f && typeof f === 'object')
      .map((f, idx) => {
        const out = {
          id: cleanStr(f.id, 60, '') || ('lf_' + (idx + 1)),
          name: cleanStr(f.name, 80, 'Folder ' + (idx + 1)) || ('Folder ' + (idx + 1)),
          vis: f.vis === 0 ? 0 : 1,
          op: Math.round(clampNum(f.op, 0, 100, 100)),
          blend: SAFE_BLENDS.has(f.blend) ? f.blend : 'source-over',
          lk: f.lk ? 1 : 0,
          group: f.group ? 1 : 0,
          folded: !!f.folded,
          order: Number.isFinite(Number(f.order)) ? Number(f.order) : idx,
          ...(typeof f.parentId === 'string' && f.parentId ? { parentId: cleanStr(f.parentId, 60, '') } : {}),
        };
        if (Number.isFinite(Number(f.ox))) out.ox = Number(f.ox);
        if (Number.isFinite(Number(f.oy))) out.oy = Number(f.oy);
        if (Array.isArray(f.f)) {
          out.f = f.f.slice(0, 10000).map(kf => (kf && typeof kf === 'object' ? sanitizePlainObj(kf, 1) : {}));
        }
        if (Array.isArray(f.mpSpans)) {
          out.mpSpans = f.mpSpans.slice(0, 200).filter(sp => sp && typeof sp === 'object').map(sp => ({
            id: cleanStr(sp.id, 60, ''),
            s: Math.round(clampNum(sp.s, 0, frames - 1, 0)),
            e: Math.round(clampNum(sp.e, 0, frames - 1, 0)),
            tw: cleanStr(sp.tw, 40, 'sine:inout'),
            mpx: clampNum(sp.mpx, -20000, 20000, 0),
            mpy: clampNum(sp.mpy, -20000, 20000, 0),
          }));
        }
        if (f.orientPath) out.orientPath = true;
        if (Number.isFinite(Number(f.orientOff))) out.orientOff = clampNum(f.orientOff, -360, 360, 0);
        if (Array.isArray(f.mpNodes)) {
          out.mpNodes = [...new Set(f.mpNodes.slice(0, 500).map(n => Math.round(clampNum(n, 0, frames - 1, 0))))].sort((a, b) => a - b);
        }
        return out;
      });
    const validLfIds = new Set(lfolders.map(f => f.id));
    const lfById = new Map(lfolders.map(f => [f.id, f]));
    lfolders.forEach(f => {
      if (!f.parentId || f.parentId === f.id || !validLfIds.has(f.parentId)) {
        delete f.parentId;
        return;
      }
      // Guard against circular folder nesting
      const seenP = new Set([f.id]);
      let curP = f.parentId;
      while (curP) {
        if (seenP.has(curP)) { delete f.parentId; break; }
        seenP.add(curP);
        const pf = lfById.get(curP);
        curP = pf && pf.parentId ? pf.parentId : '';
      }
    });

    const rawLayers = Array.isArray(o.layers) ? o.layers.slice(0, 1000) : [];
    const layers = [];
    for (const l of rawLayers) {
      if (!l || typeof l !== 'object') continue;
      const mappedS = symMap.get(Number(l.s));
      if (mappedS === undefined) continue;
      const fList = Array.isArray(l.f) ? l.f.slice(0, 10000).map(f => (f && typeof f === 'object' ? sanitizePlainObj(f, 1) : {})) : [];
      const nl = {
        id: Math.round(clampNum(l.id, 1, 1e9, layers.length + 1)),
        s: mappedS,
        vis: l.vis === 0 ? 0 : 1,
        lk: l.lk ? 1 : 0,
        n: cleanStr(l.n, 100, 'Layer ' + (layers.length + 1)),
        o: Math.round(clampNum(l.o, -10000, 10000, 0)),
        lp: SAFE_LOOPS.has(l.lp) ? l.lp : 'LP',
        len: l.len != null ? Math.round(clampNum(l.len, 1, 10000, fList.length || 1)) : undefined,
        draw: l.draw ? 1 : 0,
        blend: SAFE_BLENDS.has(l.blend) ? l.blend : 'source-over',
        alphaLock: l.alphaLock ? 1 : 0,
        folderId: l.folderId && validLfIds.has(String(l.folderId)) ? String(l.folderId) : '',
        pivotTo: l.pivotTo,
        clipTo: l.clipTo,
        f: fList,
      };
      if (l.isNull) nl.isNull = 1;
      if (l.guide) nl.guide = 1;
      if (l.outline) nl.outline = 1;
      if (typeof l.outCol === 'string' && SAFE_HEX_RE.test(l.outCol.trim())) nl.outCol = l.outCol.trim();
      if (l.inF != null) nl.inF = Math.round(clampNum(l.inF, 0, Math.max(0, frames - 1), 0));
      if (l.outF != null) nl.outF = Math.round(clampNum(l.outF, nl.inF || 0, Math.max(0, frames - 1), Math.max(0, frames - 1)));
      if (l.speed != null) nl.speed = clampNum(l.speed, 0.1, 8, 1);
      const effects = sanitizeEffects(l.effects);
      if (effects) nl.effects = effects;
      if (l.border && typeof l.border === 'object') {
        nl.border = {
          on: !!l.border.on,
          color: cleanHex(l.border.color, '#000000'),
          width: clampNum(l.border.width, 0, 200, 4),
          cap: ['butt', 'round', 'square'].includes(l.border.cap) ? l.border.cap : 'round',
          join: ['miter', 'round', 'bevel'].includes(l.border.join) ? l.border.join : 'round',
          pos: ['center', 'out', 'in'].includes(l.border.pos) ? l.border.pos : 'out',
        };
      }
      if (l.shadow && typeof l.shadow === 'object') {
        nl.shadow = {
          on: !!l.shadow.on,
          color: cleanHex(l.shadow.color, '#000000'),
          blur: clampNum(l.shadow.blur, 0, 200, 12),
          x: clampNum(l.shadow.x, -500, 500, 4),
          y: clampNum(l.shadow.y, -500, 500, 6),
          alpha: clampNum(l.shadow.alpha, 0, 1, 0.55),
        };
      }
      if (l.textMeta && typeof l.textMeta === 'object' && !Array.isArray(l.textMeta)) {
        const tm = l.textMeta;
        nl.textMeta = {
          text: cleanStr(tm.text, 800, ''),
          font: cleanStr(tm.font, 160, 'sans-serif') || 'sans-serif',
          fontLabel: cleanStr(tm.fontLabel, 80, ''),
          size: clampNum(tm.size, 10, 300, 48),
          color: cleanHex(tm.color, '#000000'),
          bold: !!tm.bold,
          italic: !!tm.italic,
          align: ['left', 'center', 'right'].includes(tm.align) ? tm.align : 'center',
          dir: tm.dir === 'v' ? 'v' : 'h',
          strokeW: clampNum(tm.strokeW, 0, 30, 0),
          strokeCol: cleanHex(tm.strokeCol, '#ffffff'),
          borderW: clampNum(tm.borderW, 0, 24, 0),
          borderCol: cleanHex(tm.borderCol, '#000000'),
          bgCol: tm.bgCol === 'transparent' || !tm.bgCol ? 'transparent' : cleanHex(tm.bgCol, 'transparent'),
          bgPadX: clampNum(tm.bgPadX, 0, 100, 12),
          bgPadY: clampNum(tm.bgPadY, 0, 100, 8),
          letterSp: clampNum(tm.letterSp, -10, 300, 0),
          lineH: clampNum(tm.lineH, 50, 300, 120),
        };
      }
      if (l.fill && typeof l.fill === 'object') {
        nl.fill = {
          mode: ['solid', 'grad', 'radial', 'none'].includes(l.fill.mode) ? l.fill.mode : 'solid',
          color: cleanHex(l.fill.color, '#ff4d6d'),
          color2: cleanHex(l.fill.color2, '#6366f1'),
          angle: clampNum(l.fill.angle, -360, 360, 90),
          alpha: clampNum(l.fill.alpha, 0, 1, 1),
        };
      }
      const shape = sanitizeShape(l.shape);
      if (shape) nl.shape = shape;
      if (l.orientPath) nl.orientPath = true;
      if (Number.isFinite(Number(l.orientOff))) nl.orientOff = clampNum(l.orientOff, -360, 360, 0);
      if (Array.isArray(l.mpNodes)) {
        nl.mpNodes = [...new Set(l.mpNodes.slice(0, 500).map(n => Math.round(clampNum(n, 0, frames - 1, 0))))].sort((a, b) => a - b);
      }
      if (typeof l.pngCharId === 'string' && l.pngCharId.trim()) nl.pngCharId = cleanStr(l.pngCharId.trim(), 80, '');
      if (typeof l.animBgId === 'string' && l.animBgId.trim()) nl.animBgId = cleanStr(l.animBgId.trim(), 80, '');
      layers.push(nl);
    }

    const an = Array.isArray(o.an)
      ? o.an.slice(0, 500)
          .filter(a => a && typeof a === 'object')
          .map(a => {
            const s = Math.round(clampNum(a.s, 0, frames - 1, 0));
            const e = Math.round(clampNum(a.e, s, frames - 1, s));
            const item = { n: cleanStr(a.n, 80, 'Anim'), s, e, fps: Math.round(clampNum(a.fps, 1, 60, fps)) };
            const grp = cleanStr(a.group, 60, '').trim();
            if (grp) item.group = grp;
            if (typeof a.color === 'string' && SAFE_HEX_RE.test(a.color.trim())) item.color = a.color.trim();
            return item;
          })
      : [];

    const audioTracks = Array.isArray(o.audioTracks)
      ? o.audioTracks.slice(0, 32)
          .filter(t => t && typeof t === 'object')
          .map((t, idx) => ({
            id: cleanStr(t.id, 60, '') || ('at_' + (idx + 1)),
            name: cleanStr(t.name, 60, 'Track ' + (idx + 1)),
            muted: !!t.muted,
            locked: !!t.locked,
            vol: clampNum(t.vol, 0, 1, 1),
          }))
      : null;

    const audioClips = Array.isArray(o.audioClips)
      ? o.audioClips.slice(0, 256)
          .filter(c => c && typeof c === 'object')
          .map((c, idx) => {
            const dur = clampNum(c.dur, 0.05, 7200, 1);
            const trimIn = clampNum(c.trimIn, 0, dur - 0.05, 0);
            const trimOut = clampNum(c.trimOut, trimIn + 0.05, dur, dur);
            const out = {
              id: cleanStr(c.id, 60, '') || ('ac_' + (idx + 1)),
              assetId: cleanStr(c.assetId, 80, ''),
              trackId: cleanStr(c.trackId, 60, 'at_1'),
              name: cleanStr(c.name, 80, 'Audio'),
              start: clampNum(c.start, 0, 7200, 0),
              dur,
              trimIn,
              trimOut,
              vol: clampNum(c.vol, 0, 2, 1),
              fadeIn: clampNum(c.fadeIn, 0, 60, 0),
              fadeOut: clampNum(c.fadeOut, 0, 60, 0),
              loop: !!c.loop,
              peaks: Array.isArray(c.peaks) ? c.peaks.slice(0, 600).map(p => clampNum(p, 0, 1, 0)) : [],
            };
            return out;
          })
      : [];

    const audioAssets = {};
    if (o.audioAssets && typeof o.audioAssets === 'object' && !Array.isArray(o.audioAssets)) {
      let count = 0;
      for (const [k, v] of Object.entries(o.audioAssets)) {
        if (count >= 64) break;
        const safeK = cleanStr(k, 80, '');
        if (!safeK) continue;
        if (isSafeAudioDataUrl(v)) {
          audioAssets[safeK] = v;
          count++;
        }
      }
    }

    const bgPat = ['solid', 'transparent', 'paper', 'grid', 'dots', 'studio', 'dark', 'image'].includes(o.bgPat)
      ? o.bgPat : 'solid';
    const bgc = typeof o.bgc === 'string' && /^#[0-9a-f]{3,8}$/i.test(o.bgc.trim()) ? o.bgc.trim() : '#ffffff';
    const bgImg = isSafeImageDataUrl(o.bgImg) ? o.bgImg : '';

    let loopRange = null;
    if (Array.isArray(o.loopRange) && o.loopRange.length === 2) {
      const ls = Math.round(clampNum(o.loopRange[0], 0, Math.max(0, frames - 1), 0));
      const le = Math.round(clampNum(o.loopRange[1], ls, Math.max(0, frames - 1), Math.max(0, frames - 1)));
      if (le > ls) loopRange = [ls, le];
    }

    return {
      format: 'toon-forge',
      v: 4,
      pid: cleanStr(o.pid, 80, ''),
      pn: cleanStr(o.pn, 80, 'Animation') || 'Animation',
      t: clampNum(o.t, 0, Date.now() + 86400000, Date.now()),
      W, H, fps, frames, durs, fk, an,
      cur: Math.round(clampNum(o.cur, 0, frames - 1, 0)),
      sel: Math.round(clampNum(o.sel, -1, layers.length - 1, -1)),
      nid: Math.round(clampNum(o.nid, 1, 1e9, layers.length + 1)),
      bgc,
      bgt: o.bgt ? 1 : 0,
      bgPat,
      bgImg,
      ...(o.animMethod === 'kf' || o.animMethod === 'fbf' || o.animMethod === 'vis' ? { animMethod: o.animMethod } : {}),
      ...(o.visState && typeof o.visState === 'object' && !Array.isArray(o.visState) ? { visState: sanitizePlainObj(o.visState, 0, 12) } : {}),
      loopRange,
      cam: o.cam && typeof o.cam === 'object' && !Array.isArray(o.cam) ? sanitizePlainObj(o.cam, 4) : {},
      bgAnim: Array.isArray(o.bgAnim) ? o.bgAnim.slice(0, 24).map(it => {
        const ab = sanitizePlainObj(it, 2);
        if (ab.gifDataUrl && !isSafeImageDataUrl(ab.gifDataUrl)) ab.gifDataUrl = '';
        if (ab.imgDataUrl && !isSafeImageDataUrl(ab.imgDataUrl)) ab.imgDataUrl = '';
        return ab;
      }) : (o.bgAnim && typeof o.bgAnim === 'object' ? (() => {
        const ab = sanitizePlainObj(o.bgAnim, 2);
        if (ab.gifDataUrl && !isSafeImageDataUrl(ab.gifDataUrl)) ab.gifDataUrl = '';
        if (ab.imgDataUrl && !isSafeImageDataUrl(ab.imgDataUrl)) ab.imgDataUrl = '';
        return ab;
      })() : undefined),
      pngChars: Array.isArray(o.pngChars) ? o.pngChars.slice(0, 32).map(ch => {
        const sc = sanitizePlainObj(ch, 2);
        const cleanSt = st => {
          if (!st || typeof st !== 'object') return { frames: [], fps: 8 };
          return {
            fps: clampNum(st.fps, 1, 60, 8),
            frames: Array.isArray(st.frames) ? st.frames.filter(isSafeImageDataUrl).slice(0, 120) : [],
          };
        };
        if (sc.states && typeof sc.states === 'object') {
          for (const k of ['idle', 'talk', 'blink', 'talkBlink']) sc.states[k] = cleanSt(sc.states[k]);
        }
        if (Array.isArray(sc.custom)) {
          sc.custom = sc.custom.slice(0, 64).map(ex => ({
            id: cleanStr(ex.id, 60, ''),
            name: cleanStr(ex.name, 60, 'Pose'),
            key: cleanStr(ex.key, 8, ''),
            ...cleanSt(ex),
          }));
        }
        return sc;
      }) : undefined,
      folders,
      lfolders,
      layers,
      syms,
      audioTracks,
      audioClips,
      audioAssets,
    };
  }

  function safeParseForge(text) {
    if (typeof text === 'string' && text.length > MAX_FORGE_BYTES * 1.45) {
      throw new Error(_t('Project file is too large (max 80 MB)'));
    }
    return validateForgeProject(safeJsonParse(text));
  }

  // ---- .toonpack unified brush / eraser / gradient validation & serialization ----
  const BRUSH_NUM_SPECS = {
    size: [1, 500, 10], opacity: [1, 100, 100], minSize: [0, 100, 10], minOpacity: [0, 100, 100],
    hardness: [0, 100, 90], spacing: [1, 300, 8], spacingJitter: [0, 200, 0], flow: [1, 100, 100],
    startSize: [0, 100, 0], endSize: [0, 100, 0], fadeIn: [0, 100, 25], fadeOut: [0, 100, 25],
    startOp: [0, 100, 100], endOp: [0, 100, 100], blur: [0, 40, 0],
    roundness: [5, 100, 100], jitterRoundness: [0, 100, 0], angle: [-180, 180, 0], jitterAngle: [0, 360, 0],
    scatter: [0, 500, 0], scatterAlong: [0, 500, 0], jitterSize: [0, 100, 0], jitterOp: [0, 100, 0],
    jitterHue: [0, 180, 0], jitterSat: [0, 100, 0], jitterLum: [0, 100, 0], count: [1, 32, 1],
    bristleCount: [2, 48, 10], bristleGap: [0, 100, 35], wetMix: [0, 100, 0],
    watercolorEdge: [0, 100, 0], neonGlow: [0, 100, 0],
    dualScale: [10, 400, 100], dualOp: [0, 100, 60],
    texDepth: [0, 100, 0], texScale: [10, 400, 100],
    pressSize: [0, 100, 0], pressOp: [0, 100, 0], pressFlow: [0, 100, 0], pressHard: [0, 100, 0],
    velSize: [-100, 100, 0], velOp: [-100, 100, 0], tiltSize: [0, 100, 0],
    stab: [0, 20, 4], ropeLen: [0, 120, 18],
  };
  const BRUSH_BOOL_KEYS = [
    'forceFade', 'invertTip', 'flipTipX', 'flipTipY', 'randFlipX', 'randFlipY',
    'followAngle', 'crisp', 'tiltAngle', 'quickShape',
  ];
  const BRUSH_ENUMS = {
    fadeShape: new Set(['linear', 'sharp', 'round']),
    tip: new Set([
      'round', 'soft', 'square', 'rounded', 'ellipse', 'callig', 'flat',
      'triangle', 'diamond', 'grain', 'pencil', 'charcoal', 'crayon',
      'star', 'heart', 'leaf', 'spray', 'splatter', 'bristle', 'halftone', 'ring', 'custom',
    ]),
    type: new Set(['normal', 'bristle', 'watercolor', 'oil', 'neon', 'marker', 'smudge', 'pixel']),
    dualBrush: new Set(['none', 'speckle', 'hatch', 'grain', 'soft']),
    texture: new Set(['none', 'paper', 'watercolor', 'canvas', 'noise', 'crosshatch', 'halftone', 'lines', 'dots', 'grunge', 'custom']),
    blend: new Set(['source-over', 'multiply', 'screen', 'overlay', 'lighter', 'behind']),
    stabMode: new Set(['rt', 'rope', 'after']),
  };

  function sanitizeBrushObj(raw, kind) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error(_t('Invalid brush file'));
    }
    const src = sanitizePlainObj(raw, 0);
    const out = {};
    const defName = kind === 'eraser' ? 'Custom Eraser' : 'Custom Brush';
    out.name = cleanStr(src.name, 60, defName).trim() || defName;
    if (typeof src.cat === 'string') out.cat = cleanStr(src.cat, 32, 'Custom');
    for (const [k, [mn, mx, def]] of Object.entries(BRUSH_NUM_SPECS)) {
      if (src[k] !== undefined) out[k] = clampNum(src[k], mn, mx, def);
    }
    for (const k of BRUSH_BOOL_KEYS) {
      if (src[k] !== undefined) out[k] = !!src[k];
    }
    for (const [k, allowed] of Object.entries(BRUSH_ENUMS)) {
      if (typeof src[k] === 'string' && allowed.has(src[k])) out[k] = src[k];
    }
    if (typeof src.customTip === 'string' && src.customTip) {
      if (src.customTip.length <= 600000 && isSafeImageDataUrl(src.customTip)) {
        out.customTip = src.customTip;
      } else {
        out.customTip = '';
        if (out.tip === 'custom') out.tip = 'round';
      }
    }
    if (typeof src.customTex === 'string' && src.customTex) {
      if (src.customTex.length <= 600000 && isSafeImageDataUrl(src.customTex)) {
        out.customTex = src.customTex;
      } else {
        out.customTex = '';
        if (out.texture === 'custom') out.texture = 'none';
      }
    }
    return out;
  }

  function sanitizeGradientObj(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error(_t('Invalid pack file'));
    }
    const src = sanitizePlainObj(raw, 0, 6);
    const stops = Array.isArray(src.stops)
      ? src.stops.slice(0, 16)
          .filter(s => s && typeof s === 'object')
          .map(s => {
            const rawPos = s.pos !== undefined ? s.pos : s.p;
            const rawCol = typeof s.color === 'string' ? s.color : (typeof s.c === 'string' ? s.c : '');
            return {
              pos: clampNum(rawPos, 0, 1, 0),
              color: rawCol && SAFE_HEX_RE.test(rawCol.trim()) ? rawCol.trim() : '#000000',
            };
          })
          .sort((a, b) => a.pos - b.pos)
      : [];
    if (stops.length < 2) throw new Error(_t('Invalid pack file'));
    return {
      name: cleanStr(src.name, 60, 'Gradient').trim() || 'Gradient',
      stops,
      curve: ['linear', 'bezier', 'smooth', 'easeIn', 'easeOut', 'step'].includes(src.curve) ? src.curve : 'linear',
      extend: ['clamp', 'repeat', 'reflect', 'mirror', 'none'].includes(src.extend) ? src.extend : 'clamp',
      mid: clampNum(src.mid, 5, 95, 50),
      contrast: clampNum(src.contrast, 0, 100, 0),
    };
  }

  function safeParseBrushFile(text, fallbackKind = 'brush') {
    if (typeof text !== 'string' || !text.trim()) throw new Error(_t('Invalid brush file'));
    if (text.length > MAX_BRUSH_BYTES * 1.4) throw new Error(_t('Brush file is too large (max 8 MB)'));
    const parsed = safeJsonParse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error(_t('Invalid brush file'));
    }
    const isEnv = parsed.format === 'toon-forge-brush' || (parsed.brush && typeof parsed.brush === 'object');
    const rawKind = (parsed.kind || (isEnv && parsed.brush.kind) || fallbackKind || 'brush');
    const kind = rawKind === 'eraser' ? 'eraser' : 'brush';
    const payload = isEnv ? parsed.brush : parsed;
    const brush = sanitizeBrushObj(payload, kind);
    return { format: 'toon-forge-brush', kind, v: 1, brush };
  }

  function serializeBrushFile(brushObj, kind = 'brush') {
    const k = kind === 'eraser' ? 'eraser' : 'brush';
    const cleaned = sanitizeBrushObj(brushObj, k);
    return JSON.stringify({ format: 'toon-pack', v: 1, kind: k, name: cleaned.name, [k === 'eraser' ? 'erasers' : 'brushes']: [cleaned] });
  }

  function serializeToonPack(pack) {
    const src = pack && typeof pack === 'object' ? pack : {};
    const brushes = Array.isArray(src.brushes) ? src.brushes.slice(0, 128).map(b => sanitizeBrushObj(b, 'brush')) : [];
    const erasers = Array.isArray(src.erasers) ? src.erasers.slice(0, 128).map(e => sanitizeBrushObj(e, 'eraser')) : [];
    const gradients = Array.isArray(src.gradients) ? src.gradients.slice(0, 128).map(g => sanitizeGradientObj(g)) : [];
    let kind = ['brush', 'eraser', 'gradient', 'pack'].includes(src.kind) ? src.kind : 'pack';
    if (kind === 'pack') {
      if (brushes.length === 1 && !erasers.length && !gradients.length) kind = 'brush';
      else if (erasers.length === 1 && !brushes.length && !gradients.length) kind = 'eraser';
      else if (gradients.length === 1 && !brushes.length && !erasers.length) kind = 'gradient';
    }
    const defName = (brushes[0] && brushes[0].name) || (erasers[0] && erasers[0].name) || (gradients[0] && gradients[0].name) || 'ToonPack';
    return JSON.stringify({
      format: 'toon-pack',
      v: 1,
      kind,
      name: cleanStr(src.name || defName, 60, 'ToonPack').trim() || 'ToonPack',
      ...(brushes.length ? { brushes } : {}),
      ...(erasers.length ? { erasers } : {}),
      ...(gradients.length ? { gradients } : {}),
    });
  }

  function safeParseToonPack(text, fallbackKind = 'brush') {
    if (typeof text !== 'string' || !text.trim()) throw new Error(_t('Invalid pack file'));
    if (text.length > MAX_BRUSH_BYTES * 1.5) throw new Error(_t('Pack file is too large (max 8 MB)'));
    const parsed = safeJsonParse(text);
    const out = { format: 'toon-pack', v: 1, kind: 'pack', name: 'ToonPack', brushes: [], erasers: [], gradients: [] };
    if (Array.isArray(parsed)) {
      for (const item of parsed.slice(0, 128)) {
        try { out.gradients.push(sanitizeGradientObj(item)); } catch (_) {}
      }
      if (!out.gradients.length) throw new Error(_t('Invalid pack file'));
      out.kind = out.gradients.length === 1 ? 'gradient' : 'pack';
      return out;
    }
    if (!parsed || typeof parsed !== 'object') throw new Error(_t('Invalid pack file'));
    if (parsed.format === 'toon-pack' || Array.isArray(parsed.brushes) || Array.isArray(parsed.erasers) || Array.isArray(parsed.gradients)) {
      if (Array.isArray(parsed.brushes)) {
        for (const b of parsed.brushes.slice(0, 128)) {
          try { out.brushes.push(sanitizeBrushObj(b, 'brush')); } catch (_) {}
        }
      }
      if (Array.isArray(parsed.erasers)) {
        for (const e of parsed.erasers.slice(0, 128)) {
          try { out.erasers.push(sanitizeBrushObj(e, 'eraser')); } catch (_) {}
        }
      }
      if (Array.isArray(parsed.gradients)) {
        for (const g of parsed.gradients.slice(0, 128)) {
          try { out.gradients.push(sanitizeGradientObj(g)); } catch (_) {}
        }
      }
      if (!out.brushes.length && !out.erasers.length && !out.gradients.length) {
        throw new Error(_t('Invalid pack file'));
      }
      out.name = cleanStr(parsed.name, 60, 'ToonPack').trim() || 'ToonPack';
      out.kind = ['brush', 'eraser', 'gradient', 'pack'].includes(parsed.kind) ? parsed.kind : 'pack';
      return out;
    }
    if (parsed.format === 'toonforge-gradient' || Array.isArray(parsed.stops)) {
      out.gradients.push(sanitizeGradientObj(parsed));
      out.kind = 'gradient';
      out.name = out.gradients[0].name;
      return out;
    }
    const leg = safeParseBrushFile(text, fallbackKind);
    if (leg.kind === 'eraser') out.erasers.push(leg.brush);
    else out.brushes.push(leg.brush);
    out.kind = leg.kind;
    out.name = leg.brush.name;
    return out;
  }

  // IndexedDB handle store (separate simple db for directory handle)
  function openHandleDb() {
    if (_fsDbPromise) return _fsDbPromise;
    _fsDbPromise = new Promise((ok, no) => {
      try {
        const r = indexedDB.open('tf_storage', 1);
        r.onupgradeneeded = () => {
          if (!r.result.objectStoreNames.contains('kv')) r.result.createObjectStore('kv');
        };
        r.onsuccess = () => ok(r.result);
        r.onerror = () => no(r.error);
      } catch (e) { no(e); }
    }).catch(e => { _fsDbPromise = null; throw e; });
    return _fsDbPromise;
  }

  async function loadDirHandle() {
    if (_handleLoaded) return _dirHandle;
    _handleLoaded = true;
    try {
      const db = await openHandleDb();
      _dirHandle = await new Promise(ok => {
        const tx = db.transaction('kv', 'readonly');
        const q = tx.objectStore('kv').get(HANDLE_KEY);
        q.onsuccess = () => ok(q.result || null);
        q.onerror = () => ok(null);
      });
    } catch (_) {
      _dirHandle = null;
    }
    return _dirHandle;
  }

  async function storeDirHandle(h) {
    _dirHandle = h;
    _handleLoaded = true;
    try {
      const db = await openHandleDb();
      await new Promise(ok => {
        const tx = db.transaction('kv', 'readwrite');
        if (h) tx.objectStore('kv').put(h, HANDLE_KEY);
        else tx.objectStore('kv').delete(HANDLE_KEY);
        tx.oncomplete = () => ok();
        tx.onerror = () => ok();
      });
    } catch (_) {}
  }

  function getNativeBridge() {
    try {
      const nb = window.ToonForgeNative;
      return (nb && typeof nb.beginSave === 'function' && typeof nb.finishSave === 'function') ? nb : null;
    } catch (_) {
      return null;
    }
  }

  function getCapFs() {
    try {
      const cap = window.Capacitor;
      if (!cap || typeof cap.isNativePlatform !== 'function' || !cap.isNativePlatform()) return null;
      return (cap.Plugins && cap.Plugins.Filesystem) || null;
    } catch (_) {
      return null;
    }
  }

  function getCapShare() {
    try {
      const cap = window.Capacitor;
      if (!cap || typeof cap.isNativePlatform !== 'function' || !cap.isNativePlatform()) return null;
      return (cap.Plugins && cap.Plugins.Share) || null;
    } catch (_) {
      return null;
    }
  }

  function requestAndroidPermissions(openAllFilesIfNeeded = false) {
    const nb = getNativeBridge();
    if (nb && typeof nb.requestPermissions === 'function') {
      try {
        nb.requestPermissions(!!openAllFilesIfNeeded);
        return true;
      } catch (_) {}
    }
    return false;
  }

  async function saveViaNativeBridge(subName, safeName, blob, targetMime) {
    const nb = getNativeBridge();
    if (!nb) return null;
    const token = 's_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
    try {
      if (!nb.beginSave(token, subName, safeName, targetMime || 'application/octet-stream')) {
        return null;
      }
      const CHUNK_BYTES = 192 * 1024; // 192 KB raw -> ~256 KB base64 (safe for Android WebView bridge)
      const buf = await blob.arrayBuffer();
      const bytes = new Uint8Array(buf);
      for (let off = 0; off < bytes.length; off += CHUNK_BYTES) {
        const slice = bytes.subarray(off, Math.min(bytes.length, off + CHUNK_BYTES));
        let bin = '';
        for (let i = 0; i < slice.length; i += 0x8000) {
          bin += String.fromCharCode.apply(null, slice.subarray(i, Math.min(slice.length, i + 0x8000)));
        }
        const b64 = btoa(bin);
        if (!nb.writeChunk(token, b64)) {
          try { nb.abortSave(token); } catch (_) {}
          return null;
        }
      }
      const rawRes = nb.finishSave(token);
      const parsed = typeof rawRes === 'string' ? JSON.parse(rawRes) : rawRes;
      if (parsed && parsed.ok) {
        return {
          blob,
          savedTo: 'documents',
          path: parsed.path || ('Documents/' + ROOT_DIR + '/' + subName + '/' + safeName),
          filename: parsed.filename || safeName,
          via: parsed.via || 'native',
          uri: parsed.uri || '',
        };
      }
      console.warn('ToonForgeNative save failed:', parsed);
      return null;
    } catch (err) {
      try { nb.abortSave(token); } catch (_) {}
      console.warn('ToonForgeNative chunked save error:', err);
      return null;
    }
  }

  async function ensureCapDirs(fs) {
    const nb = getNativeBridge();
    if (nb && typeof nb.ensureFolders === 'function') {
      try {
        const r = JSON.parse(nb.ensureFolders() || '{}');
        if (r && r.ok) {
          _capDirsReady = true;
          return true;
        }
      } catch (_) {}
    }
    if (!fs) return false;
    if (_capDirsReady) return true;
    try {
      if (typeof fs.checkPermissions === 'function' && typeof fs.requestPermissions === 'function') {
        const st = await fs.checkPermissions().catch(() => null);
        if (st && st.publicStorage !== 'granted') {
          await fs.requestPermissions().catch(() => null);
        }
      }
      const mkdirSafe = async relPath => {
        try {
          await fs.mkdir({ path: relPath, directory: 'DOCUMENTS', recursive: true });
          return true;
        } catch (err) {
          const msg = String((err && err.message) || err || '');
          return /exist/i.test(msg);
        }
      };
      await mkdirSafe(ROOT_DIR);
      let okCount = 0;
      for (const sub of DOC_SUBS) {
        if (await mkdirSafe(ROOT_DIR + '/' + sub)) okCount++;
      }
      _capDirsReady = okCount === DOC_SUBS.length;
      return okCount > 0;
    } catch (_) {
      return false;
    }
  }

  async function ensureAppDirs(fs) {
    if (_appDirsReady || !fs) return _appDirsReady;
    try {
      for (const sub of APP_SUBS) {
        await fs.mkdir({ path: APP_DIR + '/' + sub, directory: 'DATA', recursive: true }).catch(() => {});
      }
      _appDirsReady = true;
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeAppSub(sub) {
    const s = String(sub || '').toLowerCase().trim();
    return APP_SUBS.includes(s) ? s : 'projects';
  }

  async function writeAppFile(sub, filename, data, isBase64 = false) {
    const fs = getCapFs();
    if (!fs || data == null) return { ok: false, native: false };
    try {
      await ensureAppDirs(fs);
      const sDir = safeAppSub(sub);
      const safeName = safeFileName(filename, 'item.dat');
      const relPath = APP_DIR + '/' + sDir + '/' + safeName;
      if (isBase64) {
        await fs.writeFile({ path: relPath, data: String(data), directory: 'DATA', recursive: true });
      } else {
        const text = typeof data === 'string' ? data : JSON.stringify(data);
        await fs.writeFile({ path: relPath, data: text, directory: 'DATA', encoding: 'utf8', recursive: true });
      }
      return { ok: true, native: true, path: relPath, filename: safeName };
    } catch (err) {
      console.warn('App data writeFile failed:', err);
      return { ok: false, native: true };
    }
  }

  async function readAppFile(sub, filename, asBase64 = false) {
    const fs = getCapFs();
    if (!fs) return null;
    try {
      const sDir = safeAppSub(sub);
      const safeName = safeFileName(filename, '');
      if (!safeName) return null;
      const relPath = APP_DIR + '/' + sDir + '/' + safeName;
      const opts = asBase64 ? { path: relPath, directory: 'DATA' } : { path: relPath, directory: 'DATA', encoding: 'utf8' };
      const res = await fs.readFile(opts);
      return res && res.data != null ? res.data : null;
    } catch (_) {
      return null;
    }
  }

  async function deleteAppFile(sub, filename) {
    const fs = getCapFs();
    if (!fs) return false;
    try {
      const sDir = safeAppSub(sub);
      const safeName = safeFileName(filename, '');
      if (!safeName) return false;
      await fs.deleteFile({ path: APP_DIR + '/' + sDir + '/' + safeName, directory: 'DATA' });
      return true;
    } catch (_) {
      return false;
    }
  }

  async function listAppDir(sub) {
    const fs = getCapFs();
    if (!fs) return [];
    try {
      await ensureAppDirs(fs);
      const sDir = safeAppSub(sub);
      const res = await fs.readdir({ path: APP_DIR + '/' + sDir, directory: 'DATA' });
      const files = res && Array.isArray(res.files) ? res.files : [];
      return files.map(f => (typeof f === 'string' ? f : (f && f.name ? f.name : ''))).filter(Boolean);
    } catch (_) {
      return [];
    }
  }

  function blobToBase64(blob) {
    return new Promise((ok, no) => {
      const r = new FileReader();
      r.onload = () => {
        const s = String(r.result || '');
        const idx = s.indexOf(',');
        ok(idx >= 0 ? s.slice(idx + 1) : s);
      };
      r.onerror = () => no(r.error || new Error('Read failed'));
      r.readAsDataURL(blob);
    });
  }

  const CUSTOM_EXT_RE = /\.(forgue|forge|toonpack|toonblush|tooneraser|toonbrush|forgegrad|tooneditor|toonvisualizer)$/i;

  function mimeFor(filename, data) {
    const low = String(filename || '').toLowerCase();
    // Always use application/octet-stream for custom app extensions so Android/WebView DownloadManager never renames them to .json
    if (CUSTOM_EXT_RE.test(low)) return 'application/octet-stream';
    if (data instanceof Blob && data.type) return data.type;
    if (low.endsWith('.json')) return 'application/json;charset=utf-8';
    if (low.endsWith('.ttf')) return 'font/ttf';
    if (low.endsWith('.otf')) return 'font/otf';
    if (low.endsWith('.woff2')) return 'font/woff2';
    if (low.endsWith('.woff')) return 'font/woff';
    if (low.endsWith('.mp4')) return 'video/mp4';
    if (low.endsWith('.webm')) return 'video/webm';
    if (low.endsWith('.png')) return 'image/png';
    if (low.endsWith('.gif')) return 'image/gif';
    if (low.endsWith('.zip')) return 'application/zip';
    if (low.endsWith('.xml')) return 'application/xml;charset=utf-8';
    if (low.endsWith('.txt')) return 'text/plain;charset=utf-8';
    return 'application/octet-stream';
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function pickFolder() {
    const nb = getNativeBridge();
    if (nb) {
      let openedSettings = false;
      try {
        const hadAll = typeof nb.hasAllFilesAccess === 'function' ? !!nb.hasAllFilesAccess() : true;
        nb.requestPermissions(!hadAll);
        openedSettings = !hadAll;
      } catch (_) {}
      let ok = false;
      try {
        const r = JSON.parse(nb.ensureFolders() || '{}');
        ok = !!(r && r.ok);
      } catch (_) {}
      return { ok: ok || openedSettings, native: true, openedSettings, name: 'Documents/' + ROOT_DIR };
    }
    if (getCapFs()) {
      const ok = await ensureCapDirs(getCapFs());
      return { ok, native: true, name: 'Documents/' + ROOT_DIR };
    }
    if (typeof window.showDirectoryPicker !== 'function') {
      return { ok: false, reason: 'unsupported' };
    }
    try {
      const handle = await window.showDirectoryPicker({
        id: 'toon-forge-documents',
        mode: 'readwrite',
        startIn: 'documents',
      });
      const root = await handle.getDirectoryHandle(ROOT_DIR, { create: true });
      for (const sub of DOC_SUBS) {
        await root.getDirectoryHandle(sub, { create: true });
      }
      await storeDirHandle(handle);
      return { ok: true, name: handle.name + '/' + ROOT_DIR };
    } catch (err) {
      if (err && err.name === 'AbortError') return { ok: false, reason: 'cancelled' };
      return { ok: false, reason: 'blocked' };
    }
  }

  async function clearFolder() {
    await storeDirHandle(null);
  }

  async function writeToHandle(handle, subName, safeName, blob, allowPrompt) {
    try {
      let perm = await handle.queryPermission({ mode: 'readwrite' });
      if (perm !== 'granted' && allowPrompt) {
        perm = await handle.requestPermission({ mode: 'readwrite' });
      }
      if (perm !== 'granted') return false;
      const root = await handle.getDirectoryHandle(ROOT_DIR, { create: true });
      const sub = await root.getDirectoryHandle(subName, { create: true });
      const fh = await sub.getFileHandle(safeName, { create: true });
      const w = await fh.createWritable();
      await w.write(blob);
      await w.close();
      return true;
    } catch (_) {
      return false;
    }
  }

  async function saveFile(filename, data, kind = 'movie', opts = {}) {
    if (data == null) throw new Error(_t('Generated file is empty.'));
    const isProj = kind === 'project';
    const isBrush = kind === 'brush';
    const isGrad = kind === 'gradient';
    const isFont = kind === 'font';
    const subName = isProj ? 'Projects' : (isBrush ? 'Brushes' : (isGrad ? 'Gradients' : (isFont ? 'Fonts' : 'Films')));
    const subDir = isProj ? PROJ_DIR : (isBrush ? BRUSH_DIR : (isGrad ? GRAD_DIR : (isFont ? FONT_DIR : MOVIE_DIR)));
    const safeName = safeFileName(filename, isProj ? 'Animation.forgue' : (isBrush ? 'Pack.toonpack' : (isGrad ? 'Gradient.toonpack' : (isFont ? 'Font.ttf' : 'Animation'))));
    const targetMime = mimeFor(safeName, data);
    const blob = data instanceof Blob
      ? (CUSTOM_EXT_RE.test(safeName) && data.type !== 'application/octet-stream' ? new Blob([data], { type: 'application/octet-stream' }) : data)
      : new Blob([data], { type: targetMime });
    if (!blob.size) throw new Error(_t('Generated file is empty.'));

    // 0. Native Android direct File + MediaStore bridge (works on Android 10–15 even under Scoped Storage!)
    const nb = getNativeBridge();
    if (nb) {
      if (!opts.silent && !opts.noDownload) {
        try {
          if (typeof nb.hasStoragePermission === 'function' && !nb.hasStoragePermission()) {
            nb.requestPermissions(false);
          }
        } catch (_) {}
      }
      const nativeRes = await saveViaNativeBridge(subName, safeName, blob, targetMime);
      if (nativeRes) return nativeRes;
    }

    // 1. Native Android/iOS APK via Capacitor Filesystem
    const fs = getCapFs();
    if (fs) {
      const useUtf8 = (isProj || isBrush || isGrad) && typeof data === 'string' && data.length < 4 * 1024 * 1024;
      const payload = useUtf8 ? data : await blobToBase64(blob);
      const writeOpts = (pathVal, directory) => (
        useUtf8
          ? { path: pathVal, data: payload, directory, encoding: 'utf8', recursive: true }
          : { path: pathVal, data: payload, directory, recursive: true }
      );
      const stampName = (() => {
        const dot = safeName.lastIndexOf('.');
        const d = new Date();
        const tag = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}_${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}${String(d.getSeconds()).padStart(2, '0')}`;
        return dot > 0 ? `${safeName.slice(0, dot)}_${tag}${safeName.slice(dot)}` : `${safeName}_${tag}`;
      })();

      // 1a. Try public Documents/Toon Forge/... (with timestamp retry if an older install owns the filename)
      let lastErr = null;
      await ensureCapDirs(fs);
      for (const tryName of [safeName, stampName]) {
        const relPath = subDir + '/' + tryName;
        try {
          await fs.writeFile(writeOpts(relPath, 'DOCUMENTS'));
          return { blob, savedTo: 'documents', path: 'Documents/' + relPath, filename: tryName };
        } catch (err) {
          lastErr = err;
          console.warn('Capacitor DOCUMENTS writeFile failed:', tryName, err);
        }
      }

      // 1b. Android 13/14+ Scoped Storage fallback: save to app-specific EXTERNAL folder (always writable, visible in Android/data)
      let savedFallback = null;
      for (const dirName of ['EXTERNAL', 'DATA']) {
        const relPath = subDir + '/' + safeName;
        try {
          const wr = await fs.writeFile(writeOpts(relPath, dirName));
          savedFallback = {
            blob,
            savedTo: dirName === 'EXTERNAL' ? 'external' : 'data',
            path: dirName === 'EXTERNAL' ? `Android/data/${APP_DIR}/files/${relPath}` : `${APP_DIR}/${relPath}`,
            uri: wr && wr.uri ? wr.uri : '',
            filename: safeName,
          };
          break;
        } catch (err) {
          lastErr = err;
          console.warn(`Capacitor ${dirName} writeFile failed:`, err);
        }
      }

      // 1c. For explicit user exports/saves, open native Android Share/Save sheet so user can place it in Downloads/Gallery/Drive
      const sharePlugin = getCapShare();
      if (sharePlugin && !opts.silent && !opts.noDownload) {
        try {
          const cachePath = safeName;
          const wr = await fs.writeFile(writeOpts(cachePath, 'CACHE'));
          if (wr && wr.uri) {
            await sharePlugin.share({
              title: safeName,
              url: wr.uri,
              dialogTitle: _t('Save or share file'),
            });
            return {
              blob,
              savedTo: savedFallback ? savedFallback.savedTo : 'share',
              path: savedFallback ? savedFallback.path : safeName,
              filename: safeName,
              shared: true,
            };
          }
        } catch (shareErr) {
          const msg = String((shareErr && shareErr.message) || shareErr || '');
          if (/cancel/i.test(msg) && savedFallback) return savedFallback;
          console.warn('Capacitor Share fallback failed:', shareErr);
        }
      }

      if (savedFallback) return savedFallback;
      if (opts.noDownload) return { blob, savedTo: 'none', path: '', filename: safeName };
      throw new Error((lastErr && lastErr.message) || _t('Storage permission denied'));
    }

    // 2. Linked folder via File System Access API
    const handle = await loadDirHandle();
    if (handle) {
      const wrote = await writeToHandle(handle, subName, safeName, blob, !!opts.prompt && !opts.silent);
      if (wrote) {
        return { blob, savedTo: 'folder', path: subDir + '/' + safeName, filename: safeName };
      }
    }

    // 3. Browser / Desktop download fallback
    if (!opts.noDownload) {
      triggerDownload(blob, safeName);
      return { blob, savedTo: 'download', path: safeName, filename: safeName };
    }
    return { blob, savedTo: 'none', path: '', filename: safeName };
  }

  async function shareFile(filename, data) {
    if (data == null) return { ok: false, reason: 'empty' };
    const safeName = safeFileName(filename, 'Animation');
    const targetMime = mimeFor(safeName, data);
    const blob = data instanceof Blob ? data : new Blob([data], { type: targetMime });
    const fs = getCapFs();
    const sharePlugin = getCapShare();
    if (fs && sharePlugin) {
      try {
        const b64 = await blobToBase64(blob);
        const wr = await fs.writeFile({ path: safeName, data: b64, directory: 'CACHE', recursive: true });
        if (wr && wr.uri) {
          await sharePlugin.share({ title: safeName, url: wr.uri, dialogTitle: _t('Save or share file') });
          return { ok: true, native: true };
        }
      } catch (err) {
        const msg = String((err && err.message) || err || '');
        if (/cancel/i.test(msg)) return { ok: false, reason: 'cancelled' };
        return { ok: false, reason: msg || 'error' };
      }
    }
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        const file = new File([blob], safeName, { type: blob.type || targetMime });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title: safeName, files: [file] });
          return { ok: true };
        }
        return { ok: false, reason: 'unsupported' };
      } catch (err) {
        if (err && err.name === 'AbortError') return { ok: false, reason: 'cancelled' };
        return { ok: false, reason: 'error' };
      }
    }
    return { ok: false, reason: 'unsupported' };
  }

  let _mirrorQueue = new Map();
  let _mirrorTimer = 0;
  function mirrorProject(baseName, jsonText) {
    if (!jsonText) return;
    const fn = safeFileName((baseName || 'Animation') + '.forgue', 'Animation.forgue');
    _mirrorQueue.set(fn, jsonText);
    clearTimeout(_mirrorTimer);
    _mirrorTimer = setTimeout(async () => {
      const nb = getNativeBridge();
      const fs = getCapFs();
      const handle = !nb && !fs ? await loadDirHandle() : null;
      if (!nb && !fs && !handle) return;
      const items = [..._mirrorQueue.entries()];
      _mirrorQueue.clear();
      for (const [f, txt] of items) {
        try { await saveFile(f, txt, 'project', { silent: true, noDownload: true }); } catch (_) {}
        if (fs && txt.length < 4 * 1024 * 1024) {
          try { await writeAppFile('projects', f, txt, false); } catch (_) {}
        }
      }
    }, 600);
  }

  async function getFolderLabel() {
    if (getNativeBridge() || getCapFs()) return 'Documents/' + ROOT_DIR;
    const h = await loadDirHandle();
    if (h) return h.name + '/' + ROOT_DIR;
    return _t('Browser downloads (tap to pick folder)');
  }

  function getAppDirLabel() {
    return (getNativeBridge() || getCapFs()) ? (APP_DIR + ' (Android Data)') : (APP_DIR + ' (Browser IndexedDB)');
  }

  async function ensureFolders() {
    const nb = getNativeBridge();
    if (nb && typeof nb.ensureFolders === 'function') {
      try {
        const r = JSON.parse(nb.ensureFolders() || '{}');
        return { ok: !!(r && r.ok), native: true, path: 'Documents/' + ROOT_DIR, subs: DOC_SUBS.slice() };
      } catch (_) {}
    }
    const fs = getCapFs();
    if (fs) {
      const ok = await ensureCapDirs(fs);
      return { ok, native: true, path: 'Documents/' + ROOT_DIR, subs: DOC_SUBS.slice() };
    }
    const h = await loadDirHandle();
    if (h) {
      try {
        const perm = await h.queryPermission({ mode: 'readwrite' });
        if (perm === 'granted') {
          const root = await h.getDirectoryHandle(ROOT_DIR, { create: true });
          for (const sub of DOC_SUBS) {
            await root.getDirectoryHandle(sub, { create: true });
          }
          return { ok: true, native: false, path: h.name + '/' + ROOT_DIR, subs: DOC_SUBS.slice() };
        }
      } catch (_) {}
    }
    return { ok: false, native: false, path: '', subs: DOC_SUBS.slice() };
  }

  // Warm cached folder handle and ensure Documents/Toon Forge subfolders exist on native Android
  setTimeout(() => {
    loadDirHandle().catch(() => {});
    const nb = getNativeBridge();
    if (nb && typeof nb.ensureFolders === 'function') {
      try { nb.ensureFolders(); } catch (_) {}
    }
    const fs = getCapFs();
    if (fs) ensureCapDirs(fs).catch(() => {});
  }, 200);

  window.TFStorage = {
    ROOT_DIR,
    PROJ_DIR,
    MOVIE_DIR,
    BRUSH_DIR,
    GRAD_DIR,
    FONT_DIR,
    DOC_SUBS,
    APP_DIR,
    APP_SUBS,
    MAX_FORGE_BYTES,
    MAX_BRUSH_BYTES,
    SAFE_BLENDS,
    safeFileName,
    safeJsonParse,
    safeParseForge,
    validateForgeProject,
    sanitizeBrushObj,
    sanitizeGradientObj,
    safeParseBrushFile,
    serializeBrushFile,
    serializeToonPack,
    safeParseToonPack,
    isSafeImageDataUrl,
    isSafeAudioDataUrl,
    isNative: () => !!(getNativeBridge() || getCapFs()),
    canPickFolder: () => typeof window.showDirectoryPicker === 'function',
    pickFolder,
    clearFolder,
    ensureFolders,
    requestAndroidPermissions,
    getFolderLabel,
    getAppDirLabel,
    writeAppFile,
    readAppFile,
    deleteAppFile,
    listAppDir,
    saveFile,
    shareFile,
    mirrorProject,
    triggerDownload,
  };
})();
