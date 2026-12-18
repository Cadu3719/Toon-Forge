/* Toon Forge — High-FPS Drawing Engine, 7-Tab Customizable Brush/Eraser Studio & Pixel Tools */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const STORAGE_KEY = 'tf_brushes_v1';
  const DRAW_TOOLS = new Set(['brush', 'eraser', 'dlasso', 'fill', 'grad', 'shape', 'text', 'dropper']);
  const MAX_TIP_BYTES = 10 * 1024 * 1024;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const BASE_PARAMS = {
    size: 12,
    opacity: 100,
    minSize: 20,
    minOpacity: 100,
    hardness: 88,
    spacing: 12,
    spacingJitter: 0,
    flow: 100,
    // Fade
    forceFade: false,
    fadeShape: 'linear', // linear | smooth | sharp
    startSize: 15,
    endSize: 15,
    fadeIn: 18,
    fadeOut: 18,
    startOp: 100,
    endOp: 100,
    blur: 0,
    // Shape
    tip: 'round',
    customTip: '',
    invertTip: false,
    flipTipX: false,
    flipTipY: false,
    randFlipX: false,
    randFlipY: false,
    roundness: 100,
    jitterRoundness: 0,
    angle: 0,
    followAngle: false,
    // Jitter
    scatter: 0,
    scatterAlong: 0,
    jitterSize: 0,
    jitterOp: 0,
    jitterAngle: 0,
    jitterHue: 0,
    jitterSat: 0,
    jitterLum: 0,
    count: 1,
    // Type & texture
    type: 'normal', // normal | bristle | watercolor | oil | neon | marker | smudge | pixel
    bristleCount: 6,
    bristleGap: 35,
    wetMix: 0,
    watercolorEdge: 45,
    neonGlow: 55,
    dualBrush: 'none', // none | grain | spray | dot4 | halftone | noise | star
    dualScale: 80,
    dualOp: 55,
    texture: 'none',
    customTex: '',
    texDepth: 40,
    texScale: 100,
    crisp: false,
    blend: 'source-over',
    // Dynamics
    pressSize: true,
    pressOp: false,
    pressFlow: false,
    pressHard: false,
    velSize: 0,
    velOp: 0,
    tiltAngle: false,
    tiltSize: false,
    // Settings
    stab: 3,
    stabMode: 'rt', // rt | rope | after
    ropeLen: 28,
    quickShape: true,
  };

  const PRESETS_BRUSH = [
    { id: 'dip_hard', name: 'Dip Pen (Hard)', size: 8, hardness: 96, spacing: 8, minSize: 18, forceFade: true, fadeShape: 'smooth', startSize: 10, endSize: 10, fadeIn: 16, fadeOut: 18, stab: 4 },
    { id: 'dip_soft', name: 'Dip Pen (Soft)', size: 12, hardness: 68, spacing: 10, minSize: 22, forceFade: true, fadeShape: 'smooth', startSize: 12, endSize: 12, fadeIn: 18, fadeOut: 20, stab: 4 },
    { id: 'felt_tip', name: 'Felt Tip Pen', size: 10, hardness: 92, spacing: 8, minSize: 80, forceFade: false, stab: 3 },
    { id: 'g_pen', name: 'G-Pen', size: 10, hardness: 95, spacing: 7, minSize: 8, forceFade: true, fadeShape: 'sharp', startSize: 0, endSize: 0, fadeIn: 14, fadeOut: 22, velSize: -20, stab: 5 },
    { id: 'mapping_pen', name: 'Mapping Pen', size: 5, hardness: 98, spacing: 6, minSize: 15, forceFade: true, fadeShape: 'sharp', startSize: 5, endSize: 5, fadeIn: 12, fadeOut: 16, stab: 6 },
    { id: 'brush_pen', name: 'Brush Pen', size: 18, hardness: 90, spacing: 7, minSize: 10, forceFade: true, fadeShape: 'smooth', startSize: 5, endSize: 2, fadeIn: 16, fadeOut: 28, velSize: -15, stab: 6 },
    { id: 'glass_pen', name: 'Glass Pen', size: 6, opacity: 88, hardness: 94, spacing: 6, minSize: 30, jitterOp: 12, stab: 5 },
    { id: 'pencil', name: 'Pencil (Graphite)', size: 10, opacity: 82, hardness: 70, spacing: 10, tip: 'pencil', texture: 'paper', texDepth: 55, jitterAngle: 45, jitterSize: 12, stab: 2 },
    { id: 'mech_pencil', name: 'Mechanical Pencil', size: 4, opacity: 80, hardness: 84, spacing: 9, tip: 'pencil', texture: 'paper', texDepth: 32, minSize: 60, stab: 3 },
    { id: 'rough_pencil', name: 'Rough Pencil', size: 14, opacity: 78, hardness: 62, spacing: 14, tip: 'grain', texture: 'noise', texDepth: 65, scatter: 18, jitterAngle: 80, jitterOp: 22, count: 2, stab: 1 },
    { id: 'charcoal', name: 'Charcoal', size: 28, opacity: 86, hardness: 58, spacing: 12, tip: 'charcoal', texture: 'coldpress', texDepth: 68, roundness: 76, jitterAngle: 60, jitterSize: 18, tiltSize: true, stab: 2 },
    { id: 'pastel', name: 'Soft Pastel', size: 32, opacity: 74, hardness: 52, spacing: 12, tip: 'grain', texture: 'linen', texDepth: 54, roundness: 82, jitterOp: 18, randFlipX: true, randFlipY: true, stab: 2 },
    { id: 'airbrush', name: 'Airbrush (Normal)', size: 70, opacity: 60, flow: 18, hardness: 0, tip: 'soft', spacing: 16, minSize: 60, stab: 2 },
    { id: 'airbrush_trap', name: 'Airbrush (Soft)', size: 110, opacity: 45, flow: 12, hardness: 10, tip: 'soft', spacing: 14, minSize: 75, stab: 2 },
    { id: 'marker', name: 'Alcohol Marker', size: 32, opacity: 72, hardness: 92, type: 'marker', tip: 'chisel', roundness: 38, angle: -25, spacing: 6, minSize: 85, stab: 2 },
    { id: 'flat_marker', name: 'Flat Highlighter', size: 38, opacity: 48, hardness: 96, type: 'marker', tip: 'flat', roundness: 24, angle: -30, spacing: 5, blend: 'multiply', stab: 3 },
    { id: 'watercolor', name: 'Watercolor (Real)', size: 42, opacity: 58, flow: 35, hardness: 45, type: 'watercolor', watercolorEdge: 65, texture: 'coldpress', texDepth: 42, spacing: 14, jitterOp: 14, stab: 2 },
    { id: 'watercolor_wet', name: 'Watercolor (Wet)', size: 58, opacity: 46, flow: 28, hardness: 30, type: 'watercolor', watercolorEdge: 82, wetMix: 40, blur: 18, texture: 'paper', texDepth: 28, spacing: 16, stab: 2 },
    { id: 'oil_paint', name: 'Oil Paint', size: 34, opacity: 92, flow: 76, hardness: 82, type: 'oil', bristleCount: 8, bristleGap: 24, wetMix: 32, tip: 'bristle', texture: 'canvas', texDepth: 46, spacing: 8, followAngle: true, stab: 3 },
    { id: 'acrylic', name: 'Acrylic Bristle', size: 28, opacity: 94, flow: 84, hardness: 88, type: 'bristle', bristleCount: 7, bristleGap: 36, tip: 'bristle', roundness: 55, spacing: 7, followAngle: true, jitterOp: 14, stab: 3 },
    { id: 'flat_brush', name: 'Flat Brush', size: 26, opacity: 90, hardness: 92, type: 'bristle', bristleCount: 5, bristleGap: 20, tip: 'flat', roundness: 32, angle: -18, spacing: 6, followAngle: true, stab: 3 },
    { id: 'calligraphy', name: 'Calligraphy', size: 22, hardness: 96, tip: 'callig', roundness: 26, angle: -38, spacing: 5, minSize: 35, forceFade: true, startSize: 20, endSize: 15, stab: 5 },
    { id: 'neon', name: 'Neon Glow', size: 16, opacity: 100, hardness: 92, type: 'neon', neonGlow: 75, spacing: 8, blend: 'lighter', stab: 4 },
    { id: 'smudge_soft', name: 'Smudge Blend', size: 38, opacity: 70, flow: 55, hardness: 25, type: 'smudge', wetMix: 65, tip: 'soft', spacing: 10, stab: 2, quickShape: false },
    { id: 'pixel_pen', name: 'Pixel Pen', size: 4, hardness: 100, type: 'pixel', tip: 'square', spacing: 20, crisp: true, minSize: 100, pressSize: false, stab: 0, quickShape: false },
    { id: 'dotted', name: 'Dotted Line', size: 12, hardness: 96, tip: 'round', spacing: 155, minSize: 100, pressSize: false, stab: 3 },
    { id: 'sparkle', name: 'Sparkle Scatter', size: 24, hardness: 90, tip: 'sparkle', spacing: 68, scatter: 145, jitterSize: 65, jitterOp: 40, jitterAngle: 100, count: 2, stab: 1, quickShape: false },
    { id: 'splatter', name: 'Ink Splatter', size: 36, opacity: 92, hardness: 90, tip: 'spray', spacing: 52, scatter: 120, jitterSize: 55, jitterAngle: 100, randFlipX: true, randFlipY: true, count: 2, stab: 0, quickShape: false },
    { id: 'halftone_brush', name: 'Screentone', size: 48, opacity: 85, hardness: 90, tip: 'round', texture: 'halftone', texDepth: 85, texScale: 100, spacing: 10, stab: 2 },
  ];

  const PRESETS_ERASER = [
    { id: 'er_hard', name: 'Hard Eraser', size: 28, hardness: 96, spacing: 10, minSize: 80, pressSize: false, stab: 2, quickShape: false },
    { id: 'er_fine', name: 'Precision Eraser', size: 8, hardness: 98, spacing: 8, minSize: 35, forceFade: true, startSize: 20, endSize: 20, fadeIn: 14, fadeOut: 14, stab: 4, quickShape: false },
    { id: 'er_felt', name: 'Felt Tip Eraser', size: 20, hardness: 90, spacing: 8, minSize: 65, stab: 3, quickShape: false },
    { id: 'er_soft', name: 'Soft Eraser', size: 46, hardness: 25, tip: 'soft', flow: 55, spacing: 14, minSize: 70, pressSize: false, stab: 2, quickShape: false },
    { id: 'er_air', name: 'Airbrush Eraser', size: 84, opacity: 60, flow: 18, hardness: 0, tip: 'soft', spacing: 16, minSize: 80, pressSize: false, stab: 1, quickShape: false },
    { id: 'er_knead', name: 'Kneaded Eraser', size: 36, opacity: 45, flow: 40, hardness: 40, tip: 'grain', texture: 'paper', texDepth: 45, spacing: 14, pressOp: true, stab: 2, quickShape: false },
    { id: 'er_tex', name: 'Texture Eraser', size: 42, opacity: 75, hardness: 60, tip: 'charcoal', texture: 'canvas', texDepth: 55, jitterAngle: 60, spacing: 14, stab: 2, quickShape: false },
    { id: 'er_pixel', name: 'Pixel Eraser', size: 8, hardness: 100, type: 'pixel', tip: 'square', spacing: 20, crisp: true, minSize: 100, pressSize: false, stab: 0, quickShape: false },
  ];

  const TIPS = [
    'round', 'soft', 'square', 'roundedSq', 'ellipse', 'callig', 'flat', 'chisel',
    'triangle', 'diamond', 'hex', 'star', 'sparkle', 'heart', 'dot4', 'cross',
    'grain', 'pencil', 'charcoal', 'spray', 'bristle'
  ];
  const TEXTURES = [
    ['none', 'None'], ['paper', 'Paper'], ['coldpress', 'Cold Press'], ['canvas', 'Canvas'],
    ['linen', 'Linen'], ['noise', 'Noise'], ['halftone', 'Halftone'], ['lines', 'Lines'],
    ['crosshatch', 'Crosshatch'], ['wood', 'Wood'], ['speckle', 'Speckle']
  ];
  const TIP_KEYS = new Set(['tip', 'customTip', 'invertTip', 'flipTipX', 'flipTipY', 'hardness', 'type', 'watercolorEdge', 'neonGlow', 'dualBrush', 'dualScale', 'dualOp', 'bristleCount', 'bristleGap']);
  const TABS = [
    { id: 'basic', label: 'Basic', ic: 'brush' },
    { id: 'fade', label: 'Fade', ic: 'diamond' },
    { id: 'shape', label: 'Shape', ic: 'shape' },
    { id: 'jitter', label: 'Jitter', ic: 'shuffle' },
    { id: 'type', label: 'Type', ic: 'layers' },
    { id: 'dyn', label: 'Dynamics', ic: 'curve' },
    { id: 'set', label: 'Settings', ic: 'gear' },
  ];

  // Persistent state
  let customBrushes = [];
  let historyIds = ['dip_hard', 'felt_tip', 'pencil', 'airbrush'];
  let favIds = ['dip_hard', 'g_pen', 'pencil', 'airbrush', 'er_hard', 'er_soft'];
  let overrides = {}; // id -> partial params

  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        if (Array.isArray(raw.custom)) customBrushes = raw.custom.filter(b => b && b.id && b.name).slice(0, 80);
        if (Array.isArray(raw.hist)) historyIds = raw.hist.filter(x => typeof x === 'string').slice(0, 24);
        if (Array.isArray(raw.favs)) favIds = raw.favs.filter(x => typeof x === 'string').slice(0, 80);
        if (raw.ov && typeof raw.ov === 'object') overrides = raw.ov;
      }
    } catch (_) {}
  }
  let _saveStoreT = 0;
  function flushStore() {
    clearTimeout(_saveStoreT); _saveStoreT = 0;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ custom: customBrushes, hist: historyIds, favs: favIds, ov: overrides }));
    } catch (_) {}
  }
  function saveStore() {
    clearTimeout(_saveStoreT);
    _saveStoreT = setTimeout(flushStore, 450);
  }
  addEventListener('pagehide', () => { if (_saveStoreT) flushStore(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && _saveStoreT) flushStore(); });
  loadStore();

  const state = {
    tool: null, // null when using animation tool; else in DRAW_TOOLS
    lastDrawTool: 'brush',
    color: '#111114',
    color2: '#ff4d6d',
    brushId: 'dip_hard',
    eraserId: 'er_hard',
    symmetry: 'off', // off | v | h | both
    mirrorView: false,
    fillTol: 32,
    fillContig: true,
    fillExpand: 1,
    gradType: 'linear', // linear | radial
    shapeKind: 'line', // line | rect | ellipse
    shapeMode: 'stroke', // stroke | fill | both
    shapeWidth: 6,
    textFont: 'DM Sans, sans-serif',
    textSize: 48,
    textBold: true,
    lassoMode: 'replace', // replace | add | sub
    panelOpen: false,
    panelFor: 'brush', // brush | eraser
    panelView: 'list', // list | edit
    panelListTab: 'basic', // basic | fav | custom | history
    panelEditTab: 'basic',
    panelQuery: '',
  };

  function allPresets(kind) {
    const base = kind === 'eraser' ? PRESETS_ERASER : PRESETS_BRUSH;
    const cust = customBrushes.filter(b => (b.kind || 'brush') === kind);
    return [...base, ...cust];
  }
  function findPreset(id, kind) {
    return allPresets(kind).find(b => b.id === id) || allPresets(kind)[0];
  }
  function getParams(kind = (state.tool === 'eraser' ? 'eraser' : 'brush')) {
    const id = kind === 'eraser' ? state.eraserId : state.brushId;
    const pre = findPreset(id, kind);
    const ov = overrides[pre.id] || {};
    return { ...BASE_PARAMS, ...pre, ...ov, _kind: kind, _id: pre.id };
  }
  const overrideRev = new Map();
  function bumpOverrideRev(id) { overrideRev.set(id, (overrideRev.get(id) || 0) + 1); }
  function setParam(kind, key, val) {
    const id = kind === 'eraser' ? state.eraserId : state.brushId;
    const pre = findPreset(id, kind);
    if (!overrides[pre.id]) overrides[pre.id] = {};
    overrides[pre.id][key] = val;
    bumpOverrideRev(pre.id);
    saveStore();
    if (TIP_KEYS.has(key)) tipCache.clear();
    if (key === 'customTex') texCache.delete('custom');
  }
  function resetPreset(kind) {
    const id = kind === 'eraser' ? state.eraserId : state.brushId;
    delete overrides[id];
    bumpOverrideRev(id);
    saveStore();
    tipCache.clear();
  }
  function pushHistory(id) {
    if (historyIds[0] === id) return;
    historyIds = [id, ...historyIds.filter(x => x !== id)].slice(0, 20);
    saveStore();
  }
  function toggleFav(id) {
    const i = favIds.indexOf(id);
    if (i >= 0) favIds.splice(i, 1); else favIds.unshift(id);
    saveStore();
  }

  // ---- Color helpers ----
  function hexToRgb(hex) {
    const h = String(hex || '#000000').replace('#', '').trim();
    const f = h.length === 3 ? h.split('').map(c => c + c).join('') : h.padEnd(6, '0');
    return [parseInt(f.slice(0, 2), 16) || 0, parseInt(f.slice(2, 4), 16) || 0, parseInt(f.slice(4, 6), 16) || 0];
  }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    let h = 0, s = 0;
    if (mx !== mn) {
      const d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h, s, l];
  }
  function hslToRgb(h, s, l) {
    h = ((h % 1) + 1) % 1;
    s = clamp(s, 0, 1); l = clamp(l, 0, 1);
    if (!s) { const v = Math.round(l * 255); return [v, v, v]; }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const f = t => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    return [Math.round(f(h + 1 / 3) * 255), Math.round(f(h) * 255), Math.round(f(h - 1 / 3) * 255)];
  }
  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
  }
  function jitterColor(baseHex, p) {
    if (!p.jitterHue && !p.jitterSat && !p.jitterLum) return baseHex;
    const [r, g, b] = hexToRgb(baseHex);
    let [h, s, l] = rgbToHsl(r, g, b);
    if (p.jitterHue) h += (Math.random() - 0.5) * (p.jitterHue / 100);
    if (p.jitterSat) s += (Math.random() - 0.5) * (p.jitterSat / 100);
    if (p.jitterLum) l += (Math.random() - 0.5) * (p.jitterLum / 100) * 0.6;
    const [nr, ng, nb] = hslToRgb(h, s, l);
    return rgbToHex(nr, ng, nb);
  }

  // ---- Tip & Texture generators ----
  const tipCache = new Map();
  const customTipImgs = new Map();
  function getCustomTipImg(dataUrl) {
    if (!dataUrl) return null;
    if (customTipImgs.has(dataUrl)) return customTipImgs.get(dataUrl);
    if (window.TFStorage && !window.TFStorage.isSafeImageDataUrl(dataUrl)) return null;
    const img = new Image();
    img.src = dataUrl;
    customTipImgs.set(dataUrl, img);
    return img;
  }

  function makeSeeded(seed) {
    let s = seed | 0;
    return () => { s = (Math.imul(s, 1664525) + 1013904223) | 0; return (s >>> 0) / 4294967296; };
  }

  function drawTipShape(g, tip, sz, col, hard, p) {
    const mid = sz / 2;
    const blurAmt = hard < 0.9 ? (1 - hard) * 7 : 0;
    const withSoft = fn => {
      g.save();
      g.fillStyle = col;
      if (blurAmt > 0.2) g.filter = `blur(${blurAmt.toFixed(1)}px)`;
      fn();
      g.restore();
    };
    if (tip === 'square' || tip === 'flat') {
      const hh = tip === 'flat' ? (sz - 16) * 0.42 : (sz - 16);
      withSoft(() => g.fillRect(8, mid - hh / 2, sz - 16, hh));
    } else if (tip === 'roundedSq') {
      withSoft(() => { g.beginPath(); g.roundRect(9, 9, sz - 18, sz - 18, 16); g.fill(); });
    } else if (tip === 'chisel') {
      withSoft(() => {
        g.beginPath();
        g.moveTo(14, mid - 12); g.lineTo(sz - 10, mid - 20);
        g.lineTo(sz - 14, mid + 12); g.lineTo(10, mid + 20);
        g.closePath(); g.fill();
      });
    } else if (tip === 'triangle') {
      withSoft(() => { g.beginPath(); g.moveTo(mid, 6); g.lineTo(sz - 7, sz - 9); g.lineTo(7, sz - 9); g.closePath(); g.fill(); });
    } else if (tip === 'diamond') {
      withSoft(() => { g.beginPath(); g.moveTo(mid, 5); g.lineTo(sz - 10, mid); g.lineTo(mid, sz - 5); g.lineTo(10, mid); g.closePath(); g.fill(); });
    } else if (tip === 'hex') {
      withSoft(() => {
        g.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3 - Math.PI / 6;
          const x = mid + Math.cos(a) * (mid - 6), y = mid + Math.sin(a) * (mid - 6);
          if (i) g.lineTo(x, y); else g.moveTo(x, y);
        }
        g.closePath(); g.fill();
      });
    } else if (tip === 'star') {
      withSoft(() => {
        g.beginPath();
        for (let i = 0; i < 10; i++) {
          const ang = (i * Math.PI) / 5 - Math.PI / 2;
          const rad = i % 2 === 0 ? mid - 4 : mid * 0.38;
          const x = mid + Math.cos(ang) * rad, y = mid + Math.sin(ang) * rad;
          if (i) g.lineTo(x, y); else g.moveTo(x, y);
        }
        g.closePath(); g.fill();
      });
    } else if (tip === 'sparkle') {
      withSoft(() => {
        g.beginPath();
        g.moveTo(mid, 3); g.quadraticCurveTo(mid + 3, mid - 3, sz - 3, mid);
        g.quadraticCurveTo(mid + 3, mid + 3, mid, sz - 3);
        g.quadraticCurveTo(mid - 3, mid + 3, 3, mid);
        g.quadraticCurveTo(mid - 3, mid - 3, mid, 3);
        g.closePath(); g.fill();
      });
    } else if (tip === 'heart') {
      withSoft(() => {
        g.beginPath();
        g.moveTo(mid, sz - 12);
        g.bezierCurveTo(6, sz * 0.58, 6, 16, mid, 30);
        g.bezierCurveTo(sz - 6, 16, sz - 6, sz * 0.58, mid, sz - 12);
        g.closePath(); g.fill();
      });
    } else if (tip === 'dot4') {
      withSoft(() => {
        const off = sz * 0.21, r = sz * 0.14;
        [[-off, -off], [off, -off], [-off, off], [off, off]].forEach(([dx, dy]) => {
          g.beginPath(); g.arc(mid + dx, mid + dy, r, 0, Math.PI * 2); g.fill();
        });
      });
    } else if (tip === 'cross') {
      withSoft(() => {
        const t = sz * 0.2;
        g.fillRect(mid - t / 2, 8, t, sz - 16);
        g.fillRect(8, mid - t / 2, sz - 16, t);
      });
    } else if (tip === 'bristle') {
      const rnd = makeSeeded(911);
      const n = clamp(Math.round((p.bristleCount || 6) * 10), 18, 140);
      const gap = clamp((p.bristleGap || 35) / 100, 0.05, 0.9);
      g.fillStyle = col;
      for (let i = 0; i < n; i++) {
        const y = 8 + rnd() * (sz - 16);
        const x = 10 + rnd() * (sz - 20);
        const dist = Math.hypot((x - mid) / (mid - 4), (y - mid) / (mid - 4));
        if (dist > 1) continue;
        g.globalAlpha = clamp((1 - dist * 0.5) * (0.45 + rnd() * 0.55), 0.15, 1);
        const r = Math.max(1.2, (1 - gap * 0.7) * (2.5 + rnd() * 3.8));
        g.beginPath(); g.ellipse(x, y, r * 1.5, r, 0, 0, Math.PI * 2); g.fill();
      }
      g.globalAlpha = 1;
    } else if (tip === 'spray' || tip === 'grain' || tip === 'pencil' || tip === 'charcoal') {
      const seed = tip === 'spray' ? 77 : tip === 'grain' ? 193 : tip === 'charcoal' ? 617 : 421;
      const rnd = makeSeeded(seed);
      const dots = tip === 'spray' ? 140 : tip === 'grain' ? 320 : tip === 'charcoal' ? 560 : 480;
      g.fillStyle = col;
      for (let i = 0; i < dots; i++) {
        const a = rnd() * Math.PI * 2;
        const rr = Math.sqrt(rnd()) * (mid - 3);
        const fall = 1 - rr / mid;
        if (rnd() > fall * 0.7 + 0.3) continue;
        g.globalAlpha = tip === 'pencil' ? (0.35 + rnd() * 0.65) * Math.min(1, fall + 0.35)
          : tip === 'charcoal' ? (0.45 + rnd() * 0.55) * Math.min(1, fall + 0.25)
          : (0.2 + rnd() * 0.8);
        const ds = tip === 'spray' ? (1 + rnd() * 2.5) : tip === 'charcoal' ? (1.8 + rnd() * 4.5) : (1.2 + rnd() * 3.2);
        g.fillRect(mid + Math.cos(a) * rr - ds / 2, mid + Math.sin(a) * rr - ds / 2, ds, ds);
      }
      g.globalAlpha = 1;
    } else {
      const [r, gr, b] = hexToRgb(col);
      if (p.type === 'watercolor') {
        const edge = clamp((p.watercolorEdge ?? 45) / 100, 0.05, 1);
        const rg = g.createRadialGradient(mid, mid, 2, mid, mid, mid - 2);
        rg.addColorStop(0, `rgba(${r},${gr},${b},${(0.55 - edge * 0.18).toFixed(2)})`);
        rg.addColorStop(0.72, `rgba(${r},${gr},${b},${(0.65 - edge * 0.12).toFixed(2)})`);
        rg.addColorStop(0.92, `rgba(${r},${gr},${b},${(0.72 + edge * 0.28).toFixed(2)})`);
        rg.addColorStop(1, `rgba(${r},${gr},${b},0)`);
        g.fillStyle = rg;
        g.fillRect(0, 0, sz, sz);
      } else if (hard >= 0.96) {
        g.fillStyle = col;
        g.beginPath(); g.arc(mid, mid, mid - 2, 0, Math.PI * 2); g.fill();
      } else {
        const inner = Math.max(0.01, hard * 0.92) * (mid - 2);
        const rg = g.createRadialGradient(mid, mid, inner, mid, mid, mid - 2);
        rg.addColorStop(0, `rgba(${r},${gr},${b},1)`);
        rg.addColorStop(1, `rgba(${r},${gr},${b},0)`);
        g.fillStyle = rg;
        g.fillRect(0, 0, sz, sz);
      }
    }
  }

  function getTipCanvas(p, color, hardOverride) {
    const isEr = p._kind === 'eraser';
    const col = isEr ? '#000000' : color;
    const hVal = Math.round(hardOverride != null ? hardOverride : p.hardness);
    const key = [
      p.tip, hVal, col, p.type, p.invertTip ? 1 : 0, p.flipTipX ? 1 : 0, p.flipTipY ? 1 : 0,
      p.type === 'watercolor' ? Math.round(p.watercolorEdge || 45) : '',
      p.tip === 'bristle' ? `${p.bristleCount || 6}:${p.bristleGap || 35}` : '',
      p.dualBrush && p.dualBrush !== 'none' ? `${p.dualBrush}:${p.dualScale || 80}:${p.dualOp || 55}` : '',
      p.tip === 'custom' ? (p.customTip || '').slice(0, 48) : ''
    ].join('|');
    if (tipCache.has(key)) return tipCache.get(key);
    const sz = 96;
    const c = document.createElement('canvas');
    c.width = c.height = sz;
    const g = c.getContext('2d');
    const hard = clamp(hVal / 100, 0, 1);

    if (p.flipTipX || p.flipTipY) {
      g.translate(p.flipTipX ? sz : 0, p.flipTipY ? sz : 0);
      g.scale(p.flipTipX ? -1 : 1, p.flipTipY ? -1 : 1);
    }

    if (p.tip === 'custom' && p.customTip) {
      const img = getCustomTipImg(p.customTip);
      if (img && img.complete && img.naturalWidth) {
        g.drawImage(img, 0, 0, sz, sz);
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.globalCompositeOperation = 'source-in';
        g.fillStyle = col;
        g.fillRect(0, 0, sz, sz);
        g.globalCompositeOperation = 'source-over';
      } else {
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.fillStyle = col;
        g.beginPath(); g.arc(sz / 2, sz / 2, sz / 2 - 2, 0, Math.PI * 2); g.fill();
        return c;
      }
    } else {
      drawTipShape(g, p.tip, sz, col, hard, p);
    }
    g.setTransform(1, 0, 0, 1, 0, 0);

    if (p.invertTip) {
      const im = g.getImageData(0, 0, sz, sz);
      const d = im.data, [r, gr, b] = hexToRgb(col), mid = sz / 2;
      for (let y = 0; y < sz; y++) {
        for (let x = 0; x < sz; x++) {
          const i = (y * sz + x) * 4;
          const rad = Math.hypot(x - mid, y - mid) / (mid - 2);
          const mask = rad <= 1 ? (rad > 0.85 ? (1 - rad) / 0.15 : 1) : 0;
          d[i] = r; d[i + 1] = gr; d[i + 2] = b;
          d[i + 3] = Math.round((255 - d[i + 3]) * mask);
        }
      }
      g.putImageData(im, 0, 0);
    }

    if (p.dualBrush && p.dualBrush !== 'none') {
      const dTile = getTextureTile(p.dualBrush, p.customTex);
      if (dTile) {
        g.save();
        g.globalCompositeOperation = 'destination-out';
        g.globalAlpha = clamp((p.dualOp ?? 55) / 100, 0.05, 0.95);
        const pat = g.createPattern(dTile, 'repeat');
        const sc = clamp((p.dualScale || 80) / 100, 0.25, 3);
        if (pat && pat.setTransform) pat.setTransform(new DOMMatrix().scale(sc, sc));
        g.fillStyle = pat;
        g.fillRect(0, 0, sz, sz);
        g.restore();
      } else {
        const sub = document.createElement('canvas');
        sub.width = sub.height = sz;
        drawTipShape(sub.getContext('2d'), p.dualBrush, sz, '#000', 0.9, { ...p, dualBrush: 'none' });
        g.save();
        g.globalCompositeOperation = 'destination-out';
        g.globalAlpha = clamp((p.dualOp ?? 55) / 100, 0.05, 0.95);
        const sc = clamp((p.dualScale || 80) / 100, 0.3, 2);
        g.drawImage(sub, (sz - sz * sc) / 2, (sz - sz * sc) / 2, sz * sc, sz * sc);
        g.restore();
      }
    }

    if (tipCache.size > 96) tipCache.delete(tipCache.keys().next().value);
    tipCache.set(key, c);
    return c;
  }

  const texCache = new Map();
  const customTexImgs = new Map();
  function getTextureTile(kind, customTex) {
    if (!kind || kind === 'none') return null;
    if (kind === 'custom' && customTex) {
      let img = customTexImgs.get(customTex);
      if (!img) {
        if (window.TFStorage && !window.TFStorage.isSafeImageDataUrl(customTex)) return null;
        img = new Image();
        img.src = customTex;
        customTexImgs.set(customTex, img);
      }
      if (img.complete && img.naturalWidth) return img;
      return null;
    }
    if (texCache.has(kind)) return texCache.get(kind);
    const sz = 96;
    const c = document.createElement('canvas');
    c.width = c.height = sz;
    const g = c.getContext('2d');
    const seeds = { paper: 11, coldpress: 17, canvas: 23, linen: 29, noise: 37, wood: 43, speckle: 53, grain: 61, spray: 71 };
    if (!seeds[kind] && kind !== 'halftone' && kind !== 'lines' && kind !== 'crosshatch') return null;
    const rnd = makeSeeded(seeds[kind] || 19);
    if (kind === 'halftone') {
      g.fillStyle = 'rgba(0,0,0,0.9)';
      for (let y = 4; y < sz; y += 8) {
        for (let x = 4; x < sz; x += 8) {
          g.beginPath(); g.arc(x + ((y / 8) % 2 ? 4 : 0), y, 2.2, 0, Math.PI * 2); g.fill();
        }
      }
    } else if (kind === 'lines') {
      g.fillStyle = 'rgba(0,0,0,0.72)';
      for (let y = 0; y < sz; y += 5) g.fillRect(0, y, sz, 2);
    } else if (kind === 'crosshatch') {
      g.strokeStyle = 'rgba(0,0,0,0.62)'; g.lineWidth = 1.2;
      for (let i = -sz; i < sz * 2; i += 7) {
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i + sz, sz); g.stroke();
        g.beginPath(); g.moveTo(i + sz, 0); g.lineTo(i, sz); g.stroke();
      }
    } else if (kind === 'canvas' || kind === 'linen') {
      const step = kind === 'linen' ? 3 : 4;
      for (let i = 0; i < sz; i += step) {
        g.fillStyle = `rgba(0,0,0,${kind === 'linen' ? 0.28 : 0.38})`;
        g.fillRect(i, 0, 1.5, sz);
        g.fillRect(0, i, sz, 1.5);
      }
    } else if (kind === 'wood') {
      for (let y = 0; y < sz; y += 3) {
        g.strokeStyle = `rgba(0,0,0,${(0.18 + rnd() * 0.38).toFixed(2)})`;
        g.lineWidth = 1 + rnd() * 1.4;
        g.beginPath();
        for (let x = 0; x <= sz; x += 8) {
          const wy = y + Math.sin(x * 0.08 + y * 0.2) * 2.5;
          if (x) g.lineTo(x, wy); else g.moveTo(x, wy);
        }
        g.stroke();
      }
    } else if (kind === 'coldpress') {
      for (let i = 0; i < 650; i++) {
        const x = rnd() * sz, y = rnd() * sz, r = 1.2 + rnd() * 3.4;
        g.fillStyle = `rgba(0,0,0,${(0.12 + rnd() * 0.42).toFixed(2)})`;
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
    } else if (kind === 'speckle' || kind === 'spray') {
      for (let i = 0; i < 180; i++) {
        const x = rnd() * sz, y = rnd() * sz, r = 0.8 + rnd() * 2.2;
        g.fillStyle = `rgba(0,0,0,${(0.35 + rnd() * 0.6).toFixed(2)})`;
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
    } else {
      for (let i = 0; i < (kind === 'noise' || kind === 'grain' ? 2200 : 1200); i++) {
        const x = rnd() * sz, y = rnd() * sz, a = rnd() * (kind === 'noise' || kind === 'grain' ? 0.75 : 0.45);
        g.fillStyle = `rgba(0,0,0,${a.toFixed(2)})`;
        g.fillRect(x, y, 1 + rnd() * 2, 1 + rnd() * 2);
      }
    }
    texCache.set(kind, c);
    return c;
  }

  // ---- Stroke & live overlay canvas (#drov + offscreen layer-space strokeCanvas) ----
  const drov = document.getElementById('drov');
  const dgx = drov ? drov.getContext('2d') : null;
  const strokeCanvas = document.createElement('canvas');
  const strokeCtx = strokeCanvas.getContext('2d');
  const prevClipCanvas = document.createElement('canvas');
  const prevClipCtx = prevClipCanvas.getContext('2d');
  const smudgeCanvas = document.createElement('canvas');
  const smudgeCtx = smudgeCanvas.getContext('2d', { willReadFrequently: true });
  let hoverPt = null; // { x, y } canvas coords

  function ensureStrokeSize(w, h) {
    if (strokeCanvas.width !== w || strokeCanvas.height !== h) {
      strokeCanvas.width = w; strokeCanvas.height = h;
      prevClipCanvas.width = w; prevClipCanvas.height = h;
    }
  }
  function cssBlendFor(b) {
    if (!b || b === 'source-over') return 'normal';
    if (b === 'lighter') return 'plus-lighter';
    return b;
  }
  let _drovBlend = 'normal';
  let _previewRaf = 0;
  let _previewArgs = null;
  function drawStrokePreview(info, opacity = 1, blend = 'source-over', cachedMat = null) {
    if (!dgx || !drov || !info || !info.cel) return;
    const cw = info.cel.width, ch = info.cel.height;
    let src = strokeCanvas;
    if (info.l.alphaLock) {
      prevClipCtx.setTransform(1, 0, 0, 1, 0, 0);
      prevClipCtx.clearRect(0, 0, cw, ch);
      prevClipCtx.globalCompositeOperation = 'source-over';
      prevClipCtx.drawImage(strokeCanvas, 0, 0);
      prevClipCtx.globalCompositeOperation = 'destination-in';
      prevClipCtx.drawImage(info.cel, 0, 0);
      prevClipCtx.globalCompositeOperation = 'source-over';
      src = prevClipCanvas;
    }
    dgx.setTransform(1, 0, 0, 1, 0, 0);
    dgx.clearRect(0, 0, W, H);
    dgx.save();
    dgx.globalAlpha = clamp(opacity, 0.01, 1);
    try { dgx.setTransform(cachedMat || layerMat(info.l, t0())); } catch (_) {}
    dgx.drawImage(src, 0, 0);
    dgx.restore();
    if (hasMask && maskCanvas) {
      dgx.save();
      dgx.setTransform(1, 0, 0, 1, 0, 0);
      dgx.globalCompositeOperation = 'destination-in';
      dgx.drawImage(maskCanvas, 0, 0);
      dgx.restore();
    }
    const nb = cssBlendFor(blend);
    if (_drovBlend !== nb) { _drovBlend = nb; drov.style.mixBlendMode = nb; }
  }
  function scheduleStrokePreview(info, opacity = 1, blend = 'source-over', cachedMat = null) {
    _previewArgs = [info, opacity, blend, cachedMat];
    if (_previewRaf) return;
    _previewRaf = requestAnimationFrame(() => {
      _previewRaf = 0;
      const a = _previewArgs;
      _previewArgs = null;
      if (a && act) drawStrokePreview(a[0], a[1], a[2], a[3]);
    });
  }
  function cancelStrokePreview() {
    if (_previewRaf) { cancelAnimationFrame(_previewRaf); _previewRaf = 0; }
    _previewArgs = null;
  }
  function clearDrov() {
    cancelStrokePreview();
    if (dgx) { dgx.setTransform(1, 0, 0, 1, 0, 0); dgx.clearRect(0, 0, W, H); }
    if (drov) {
      if (drov.style.opacity !== '1') drov.style.opacity = '1';
      if (_drovBlend !== 'normal') { _drovBlend = 'normal'; drov.style.mixBlendMode = 'normal'; }
    }
  }

  function syncDrovSize() {
    if (!drov) return;
    if (drov.width !== W || drov.height !== H) {
      drov.width = W; drov.height = H;
    }
    if (drov.style.width !== cv.style.width) drov.style.width = cv.style.width;
    if (drov.style.height !== cv.style.height) drov.style.height = cv.style.height;
    if (drov.style.transform !== cv.style.transform) drov.style.transform = cv.style.transform;
    const orig = cv.style.transformOrigin || 'center center';
    if (drov.style.transformOrigin !== orig) drov.style.transformOrigin = orig;
    if (maskCanvas && (maskCanvas.width !== W || maskCanvas.height !== H)) {
      maskCanvas = null; maskPoly = null; floatBuf = null; hasMask = false; syncLassoBar();
    }
  }

  function applyMirrorCss() {
    stage.classList.toggle('mirror-view', !!state.mirrorView);
  }

  // Pixel Lasso mask & floating pixel selection
  let maskCanvas = null;
  let maskPoly = null; // last outline for marching ants [[x,y],...]
  let hasMask = false;
  let floatBuf = null; // { canvas, ox, oy, dx, dy, si, fi }
  let antsOffset = 0;
  let antsRaf = 0;

  function ensureMaskCanvas() {
    if (!maskCanvas) {
      maskCanvas = document.createElement('canvas');
      maskCanvas.width = W; maskCanvas.height = H;
    }
    return maskCanvas;
  }
  function clearMask(commitFloat = true) {
    if (commitFloat && floatBuf) commitFloatBuf();
    hasMask = false;
    maskPoly = null;
    if (maskCanvas) maskCanvas.getContext('2d').clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    cancelAnimationFrame(antsRaf); antsRaf = 0;
    syncLassoBar();
    if (typeof window.renderLayersList === 'function') window.renderLayersList();
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }
  function invertMask() {
    if (!hasMask || !maskCanvas) return;
    if (floatBuf) commitFloatBuf();
    const tmp = cloneCanvas(maskCanvas);
    const mg = maskCanvas.getContext('2d');
    mg.fillStyle = '#ffffff';
    mg.fillRect(0, 0, W, H);
    mg.globalCompositeOperation = 'destination-out';
    mg.drawImage(tmp, 0, 0);
    mg.globalCompositeOperation = 'source-over';
    maskPoly = null;
    hasMask = checkMaskNonEmpty();
    syncLassoBar();
    if (typeof window.renderLayersList === 'function') window.renderLayersList();
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }
  function fillMask() {
    if (!hasMask || !maskCanvas) return;
    const info = ensureDrawLayer(true);
    if (!info) return;
    const before = cloneCanvas(info.cel);
    if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
    const tmp = mkc(info.cel.width, info.cel.height);
    const tg = tmp.getContext('2d');
    tg.fillStyle = state.color;
    tg.fillRect(0, 0, tmp.width, tmp.height);
    applyMaskToCanvas(tmp, info);
    commitOverlayToCel(info, tmp, 1, false);
    finishRasterEdit();
  }
  function startAnts() {
    if (antsRaf || !hasMask) return;
    let last = 0;
    const tick = now => {
      if (!hasMask && !floatBuf) { antsRaf = 0; return; }
      if (now - last > 140) {
        last = now;
        if (!document.hidden && !(typeof playing !== 'undefined' && playing) && !document.body.classList.contains('drawing')) {
          antsOffset = (antsOffset + 2) % 24;
          if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
        }
      }
      antsRaf = requestAnimationFrame(tick);
    };
    antsRaf = requestAnimationFrame(tick);
  }
  function checkMaskNonEmpty() {
    if (!maskCanvas) return false;
    const d = maskCanvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, maskCanvas.width, maskCanvas.height).data;
    for (let i = 3; i < d.length; i += 16) if (d[i] > 12) return true;
    return false;
  }
  function applyMaskToCanvas(targetC, info) {
    if (!hasMask || !maskCanvas) return;
    const g = targetC.getContext('2d');
    g.save();
    g.globalCompositeOperation = 'destination-in';
    if (info && info.l) {
      try { g.setTransform(layerMat(info.l, t0()).inverse()); } catch (_) { g.setTransform(1, 0, 0, 1, 0, 0); }
    } else {
      g.setTransform(1, 0, 0, 1, 0, 0);
    }
    g.drawImage(maskCanvas, 0, 0);
    g.restore();
  }

  function liftSelectionToFloat() {
    if (floatBuf) return true;
    if (!hasMask || !maskCanvas) return false;
    const info = ensureDrawLayer(false);
    if (!info) return false;
    if (info.l.alphaLock) { toast('Alpha lock is on'); return false; }
    const before = cloneCanvas(info.cel);
    if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
    const fb = document.createElement('canvas');
    fb.width = info.cel.width; fb.height = info.cel.height;
    const fg = fb.getContext('2d');
    fg.drawImage(info.cel, 0, 0);
    applyMaskToCanvas(fb, info);
    const cg = info.cel.getContext('2d');
    cg.save();
    cg.globalCompositeOperation = 'destination-out';
    try { cg.setTransform(layerMat(info.l, t0()).inverse()); } catch (_) {}
    cg.drawImage(maskCanvas, 0, 0);
    cg.restore();
    markCelDirty(info);
    floatBuf = { canvas: fb, dx: 0, dy: 0, si: info.si, fi: info.fi };
    syncDrovSize();
    clearDrov();
    dgx.drawImage(fb, 0, 0);
    draw();
    return true;
  }

  function commitFloatBuf() {
    if (!floatBuf) return;
    const fb = floatBuf;
    floatBuf = null;
    const s = syms[fb.si];
    const cel = s && s.fr[fb.fi];
    if (cel) {
      const g = cel.getContext('2d');
      g.save();
      g.drawImage(fb.canvas, fb.dx, fb.dy);
      g.restore();
      if (hasMask && maskCanvas && (fb.dx || fb.dy)) {
        const tmp = cloneCanvas(maskCanvas);
        const mg = maskCanvas.getContext('2d');
        mg.clearRect(0, 0, W, H);
        mg.drawImage(tmp, fb.dx, fb.dy);
      }
      if (maskPoly && (fb.dx || fb.dy)) {
        maskPoly = maskPoly.map(([x, y]) => [x + fb.dx, y + fb.dy]);
      }
      markCelDirty({ si: fb.si, fi: fb.fi, s, cel });
    }
    if (dgx) dgx.clearRect(0, 0, W, H);
    finishRasterEdit();
  }

  // ---- Raster Layer & Cel helpers ----
  function cloneCanvas(c) {
    const o = document.createElement('canvas');
    o.width = c.width; o.height = c.height;
    o.getContext('2d').drawImage(c, 0, 0);
    return o;
  }

  const _symThC = document.createElement('canvas');
  const _symThG = _symThC.getContext('2d');
  let _symThT = 0;
  const _symThQueue = new Map();
  function refreshSymThumb(s, cel) {
    if (!s || !cel) return;
    try {
      const tw = 96, th = Math.max(24, Math.round((96 * cel.height) / Math.max(1, cel.width)));
      if (_symThC.width !== tw || _symThC.height !== th) { _symThC.width = tw; _symThC.height = th; }
      _symThG.clearRect(0, 0, tw, th);
      _symThG.drawImage(cel, 0, 0, tw, th);
      s.th = _symThC.toDataURL('image/png');
    } catch (_) {}
  }
  function scheduleSymThumb(s, cel) {
    if (!s || !cel) return;
    _symThQueue.set(s, cel);
    clearTimeout(_symThT);
    _symThT = setTimeout(() => {
      _symThT = 0;
      _symThQueue.forEach((c, sym) => refreshSymThumb(sym, c));
      _symThQueue.clear();
      if (typeof window.updateLayerMiniThumbs === 'function') window.updateLayerMiniThumbs();
    }, 420);
  }

  function markCelDirty(info, deferThumb = true) {
    if (!info || !info.cel) return;
    if (typeof window.__TF_DIRTY_CANVAS === 'function') window.__TF_DIRTY_CANVAS(info.cel);
    else { info.cel._dirty = 1; info.cel._dataUrl = ''; }
    if (info.s) {
      if (deferThumb) scheduleSymThumb(info.s, info.cel);
      else refreshSymThumb(info.s, info.cel);
    }
  }

  function finishRasterEdit() {
    if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
    dirty++;
    scheduleSave();
    draw();
    if (typeof window.updateLayerMiniThumbs === 'function') window.updateLayerMiniThumbs();
  }

  function createDrawLayer(customName) {
    const drawCount = layers.filter(l => l.draw).length + 1;
    const name = (customName || (_t('Drawing') + ' ' + drawCount)).trim();
    const blank = mkc(W, H);
    blank._dirty = 1;
    const s = { name, w: W, h: H, draw: 1, fr: [blank], th: '', createdAt: Date.now() };
    syms.push(s);
    const si = syms.length - 1;
    const f = [];
    for (let i = 0; i < frames; i++) {
      f.push({ ...D(), x: W / 2, y: H / 2, sx: 100, sy: 100, v: 1, sf: 0, ...(i > 0 ? { nk: true } : {}) });
    }
    const nl = { id: nextLayerId++, s: si, vis: 1, lk: 0, n: name, o: 0, lp: 'SF', draw: 1, blend: 'source-over', alphaLock: 0, folderId: '', f };
    const insertAt = sel >= 0 ? sel + 1 : layers.length;
    if (typeof snap === 'function') snap(0);
    layers.splice(insertAt, 0, nl);
    sel = insertAt;
    if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
    sg();
    ui();
    return { l: nl, s, si, fi: 0, cel: blank };
  }

  function ensureCelForCurrentFrame(l) {
    const s = syms[l.s];
    if (!s) return null;
    const f = l.f[cur];
    if (!f) {
      while (l.f.length <= cur) l.f.push({ ...fp(l, l.f.length - 1), nk: true });
    }
    const kf = l.f[cur];
    if (kf.nk && cfg.animMethod !== 'kf') {
      // Promote held frame to independent cel copy so prior frames stay untouched
      if (typeof snap === 'function') snap(0);
      const prevF = fp(l, cur);
      const prevIdx = clamp(prevF.sf ?? 0, 0, Math.max(0, s.fr.length - 1));
      const src = s.fr[prevIdx] || mkc(W, H);
      const copy = cloneCanvas(src);
      copy._dirty = 1;
      const newIdx = s.fr.push(copy) - 1;
      l.f[cur] = { ...prevF, sf: newIdx };
      delete l.f[cur].nk;
    }
    const activeF = fp(l, cur);
    let fiIdx = activeF.sf ?? 0;
    if (!s.fr[fiIdx]) {
      const blank = mkc(W, H);
      blank._dirty = 1;
      fiIdx = s.fr.push(blank) - 1;
      activeF.sf = fiIdx;
    }
    return { l, s, si: l.s, fi: fiIdx, cel: s.fr[fiIdx] };
  }

  let _noDrawWarnT = 0;
  let _lastNoDrawWarnAt = 0;
  function cancelNoDrawWarn() {
    if (_noDrawWarnT) { clearTimeout(_noDrawWarnT); _noDrawWarnT = 0; }
  }
  function warnNoDraw(msg, deferForTouch) {
    cancelNoDrawWarn();
    const fire = () => {
      _noDrawWarnT = 0;
      const now = performance.now();
      if (now - _lastNoDrawWarnAt < 1400) return;
      _lastNoDrawWarnAt = now;
      toast(msg);
    };
    if (deferForTouch) {
      _noDrawWarnT = setTimeout(() => {
        if (ptrs.size > 1 || (typeof pin !== 'undefined' && pin) || (multiTap && multiTap.max > 1)) return;
        fire();
      }, 180);
    } else {
      fire();
    }
  }
  function yieldNoDraw(e) {
    ptrs.delete(e.pointerId);
    if (_pd) _pd(e);
  }

  function ensureDrawLayer(warnIfMissing = false, opts = null) {
    const defer = !!(opts && opts.defer);
    const l = layers[sel];
    if (l && l.draw) {
      if (l.lk) {
        if (warnIfMissing) warnNoDraw('This layer is locked', defer);
        return null;
      }
      if (!l.vis || fp(l, cur).v === 0) {
        if (warnIfMissing) warnNoDraw('This layer is hidden', defer);
        return null;
      }
      return ensureCelForCurrentFrame(l);
    }
    if (warnIfMissing) {
      warnNoDraw(layers.length ? 'Select or create a drawing layer first' : 'Create a drawing layer first (+ in Layers)', defer);
    }
    return null;
  }

  function toLayerPoint(l, cxPt, cyPt) {
    try {
      const q = layerMat(l, t0()).inverse().transformPoint(new DOMPoint(cxPt, cyPt));
      return [q.x, q.y];
    } catch (_) {
      return [cxPt, cyPt];
    }
  }

  // ---- Symmetry helper ----
  function symmetryPoints(x, y, w, h, mode) {
    const pts = [[x, y, 1, 1]];
    if (mode === 'v' || mode === 'both') pts.push([w - x, y, -1, 1]);
    if (mode === 'h' || mode === 'both') pts.push([x, h - y, 1, -1]);
    if (mode === 'both') pts.push([w - x, h - y, -1, -1]);
    return pts;
  }

  // ---- Stamp rendering ----
  function stampOne(ctx, p, x, y, size, op, angleRad, color, hardOv, smudgeSrc) {
    if (size <= 0.1 || op <= 0.002) return;
    if (p.crisp || p.type === 'pixel') {
      const s = Math.max(1, Math.round(size));
      const rx = Math.round(x - s / 2), ry = Math.round(y - s / 2);
      ctx.globalAlpha = op;
      ctx.fillStyle = p._kind === 'eraser' ? '#000000' : color;
      ctx.fillRect(rx, ry, s, s);
      return;
    }
    if (p.type === 'smudge' && smudgeSrc && smudgeSrc.width) {
      const rad = Math.max(2, Math.round(size));
      if (smudgeCanvas.width !== rad || smudgeCanvas.height !== rad) { smudgeCanvas.width = smudgeCanvas.height = rad; }
      smudgeCtx.save();
      smudgeCtx.clearRect(0, 0, rad, rad);
      smudgeCtx.beginPath(); smudgeCtx.arc(rad / 2, rad / 2, rad / 2, 0, Math.PI * 2); smudgeCtx.clip();
      const ox = (act && act._smX != null) ? act._smX : x;
      const oy = (act && act._smY != null) ? act._smY : y;
      smudgeCtx.drawImage(smudgeSrc, ox - rad / 2, oy - rad / 2, rad, rad, 0, 0, rad, rad);
      smudgeCtx.restore();
      ctx.save();
      ctx.globalAlpha = clamp(op * clamp((p.wetMix || 65) / 100, 0.15, 0.92), 0.02, 0.9);
      ctx.drawImage(smudgeCanvas, x - rad / 2, y - rad / 2);
      ctx.restore();
      if (act) { act._smX = x; act._smY = y; }
      return;
    }
    const effHard = (p.blur > 0 && p.hardness > 20)
      ? Math.max(0, (hardOv != null ? hardOv : p.hardness) - p.blur * 0.85)
      : hardOv;
    const tip = getTipCanvas(p, color, effHard);
    const isBristle = p.type === 'bristle' || p.type === 'oil';
    const isNeon = p.type === 'neon' && p._kind !== 'eraser';
    const neonCore = isNeon ? getTipCanvas({ tip: p.tip, type: 'normal', hardness: 96, dualBrush: 'none', invertTip: false, flipTipX: p.flipTipX, flipTipY: p.flipTipY, _kind: 'brush' }, '#ffffff', 96) : null;
    let round = clamp(p.roundness / 100, 0.08, 1);
    const ang = angleRad + (p.angle * Math.PI) / 180;
    const count = Math.max(1, Math.min(8, Math.round(p.count || 1)));
    const scatR = (p.scatter / 100) * size;
    const scatA = ((p.scatterAlong || 0) / 100) * size;
    const prevAlpha = ctx.globalAlpha;
    for (let k = 0; k < count; k++) {
      let sx = x, sy = y, sw = size;
      let rj = round;
      if (p.jitterRoundness) rj = clamp(round * (1 - Math.random() * (p.jitterRoundness / 100)), 0.08, 1);
      let sh = size * rj, sa = ang, so = op;
      if (scatR > 0) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * scatR;
        sx += Math.cos(a) * r;
        sy += Math.sin(a) * r;
      }
      if (scatA > 0) {
        const off = (Math.random() - 0.5) * 2 * scatA;
        sx += Math.cos(angleRad) * off;
        sy += Math.sin(angleRad) * off;
      }
      if (p.jitterSize) {
        const f = 1 - Math.random() * (p.jitterSize / 100);
        sw *= f; sh *= f;
      }
      if (p.jitterOp) so *= 1 - Math.random() * (p.jitterOp / 100);
      if (p.jitterAngle) sa += (Math.random() - 0.5) * Math.PI * 2 * (p.jitterAngle / 100);
      const fx = p.randFlipX && Math.random() < 0.5 ? -1 : 1;
      const fy = p.randFlipY && Math.random() < 0.5 ? -1 : 1;
      const alpha = clamp(so, 0.005, 1);
      if (!sa && fx > 0 && fy > 0 && !isBristle && !isNeon) {
        ctx.globalAlpha = alpha;
        ctx.drawImage(tip, sx - sw / 2, sy - sh / 2, sw, sh);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(sx, sy);
      if (sa) ctx.rotate(sa);
      if (fx < 0 || fy < 0) ctx.scale(fx, fy);
      if (isBristle) {
        const n = clamp(Math.round(p.bristleCount || 6), 2, 14);
        const gap = clamp((p.bristleGap || 35) / 100, 0.05, 0.9);
        const bh = Math.max(1, sh * (1 - gap * 0.65) / Math.sqrt(n) * 1.4);
        for (let b = 0; b < n; b++) {
          const off = ((b / Math.max(1, n - 1)) - 0.5) * sh * (0.65 + gap * 0.25);
          if (p.type === 'oil') ctx.globalAlpha = clamp(so * (0.65 + (b % 3) * 0.14), 0.05, 1);
          ctx.drawImage(tip, -sw / 2, off - bh / 2, sw, bh);
        }
      } else if (isNeon) {
        const glow = clamp((p.neonGlow ?? 55) / 100, 0.1, 1.5);
        ctx.shadowColor = color;
        ctx.shadowBlur = Math.max(4, sw * glow * 0.95);
        ctx.drawImage(tip, -sw / 2, -sh / 2, sw, sh);
        ctx.shadowBlur = 0;
        ctx.globalAlpha = clamp(so * 0.82, 0.05, 1);
        ctx.drawImage(neonCore, -sw * 0.3, -sh * 0.3, sw * 0.6, sh * 0.6);
      } else {
        ctx.drawImage(tip, -sw / 2, -sh / 2, sw, sh);
      }
      ctx.restore();
    }
    ctx.globalAlpha = prevAlpha;
  }

  function stampSegment(ctx, p, a, b, carry, w, h, baseColor, symMode, smudgeSrc) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const dist = Math.hypot(dx, dy);
    const baseStep = p.crisp || p.type === 'pixel' ? 1 : Math.max(0.75, (p.size * clamp(p.spacing, 4, 250)) / 100);
    const strokeAng = p.followAngle ? Math.atan2(dy, dx) : 0;
    const flowBase = clamp((p.flow ?? 100) / 100, 0.05, 1);
    const minS = clamp((p.minSize ?? 20) / 100, 0.02, 1);
    const minO = clamp((p.minOpacity ?? 100) / 100, 0.05, 1);
    const nextStep = () => p.spacingJitter ? Math.max(0.6, baseStep * (1 + (Math.random() - 0.5) * 2 * (p.spacingJitter / 100))) : baseStep;

    const evalPoint = (pt) => {
      let sMul = p.pressSize ? (minS + (1 - minS) * pt.pr) : 1;
      let oMul = p.pressOp ? (minO + (1 - minO) * pt.pr) : 1;
      const fMul = p.pressFlow ? (0.15 + 0.85 * pt.pr) : 1;
      if (p.velSize) sMul *= clamp(1 + (p.velSize / 100) * Math.min(1, pt.v / 1.8), 0.12, 1.8);
      if (p.velOp) oMul *= clamp(1 + (p.velOp / 100) * Math.min(1, pt.v / 1.8), 0.12, 1.5);
      if (p.tiltSize && pt.tm) sMul *= 1 + pt.tm * 0.9;
      const sz = Math.max(p.crisp || p.type === 'pixel' ? 1 : 0.6, p.size * sMul * pt.fm);
      const op = clamp(flowBase * fMul * oMul * pt.fo, 0.005, 1);
      const hardOv = p.pressHard ? clamp(p.hardness * (0.2 + 0.8 * pt.pr), 0, 100) : null;
      const ang = (p.tiltAngle && pt.tm > 0.08) ? pt.ta : strokeAng;
      return { sz, op, hardOv, ang };
    };

    let d = carry;
    if (dist < 0.001) {
      const { sz, op, hardOv, ang } = evalPoint(b);
      const col = p._kind === 'eraser' ? '#000' : jitterColor(baseColor, p);
      for (const [px, py, mx, my] of symmetryPoints(b.x, b.y, w, h, symMode)) {
        stampOne(ctx, p, px, py, sz, op, ang * mx * my, col, hardOv, smudgeSrc);
      }
      return nextStep();
    }

    while (d <= dist) {
      const u = d / dist;
      const pt = {
        x: a.x + dx * u,
        y: a.y + dy * u,
        pr: a.pr + (b.pr - a.pr) * u,
        v: a.v + (b.v - a.v) * u,
        fm: a.fm + (b.fm - a.fm) * u,
        fo: a.fo + (b.fo - a.fo) * u,
        tm: (a.tm || 0) + ((b.tm || 0) - (a.tm || 0)) * u,
        ta: b.ta || a.ta || 0,
      };
      const { sz, op, hardOv, ang } = evalPoint(pt);
      const col = p._kind === 'eraser' ? '#000' : jitterColor(baseColor, p);
      for (const [px, py, mx, my] of symmetryPoints(pt.x, pt.y, w, h, symMode)) {
        stampOne(ctx, p, px, py, sz, op, ang * mx * my, col, hardOv, smudgeSrc);
      }
      d += nextStep();
    }
    return d - dist;
  }

  function applyFadeModifiers(pts, p) {
    if (!p.forceFade || pts.length < 2) {
      pts.forEach(pt => { pt.fm = 1; pt.fo = 1; });
      return;
    }
    let total = 0;
    const cum = [0];
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      cum.push(total);
    }
    if (total < 1) {
      pts.forEach(pt => { pt.fm = 1; pt.fo = 1; });
      return;
    }
    const fiL = clamp((p.fadeIn || 0) / 100, 0, 0.5);
    const foL = clamp((p.fadeOut || 0) / 100, 0, 0.5);
    const sS = clamp((p.startSize ?? 15) / 100, 0.02, 1);
    const eS = clamp((p.endSize ?? 15) / 100, 0.02, 1);
    const sO = clamp((p.startOp ?? 100) / 100, 0.02, 1);
    const eO = clamp((p.endOp ?? 100) / 100, 0.02, 1);
    const shape = k => p.fadeShape === 'smooth' ? (k * k * (3 - 2 * k)) : p.fadeShape === 'sharp' ? Math.sqrt(k) : k;
    for (let i = 0; i < pts.length; i++) {
      const u = cum[i] / total;
      let fm = 1, fo = 1;
      if (fiL > 0 && u < fiL) {
        const k = shape(u / fiL);
        fm *= sS + (1 - sS) * k;
        fo *= sO + (1 - sO) * k;
      }
      if (foL > 0 && u > 1 - foL) {
        const k = shape((1 - u) / foL);
        fm *= eS + (1 - eS) * k;
        fo *= eO + (1 - eO) * k;
      }
      pts[i].fm = fm;
      pts[i].fo = fo;
    }
  }

  function smoothCatmull(pts, steps = 3) {
    if (pts.length < 3) return pts;
    const out = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let s = 1; s <= steps; s++) {
        const t = s / steps, t2 = t * t, t3 = t2 * t;
        const f = k => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
        out.push({ x: f('x'), y: f('y'), pr: p1.pr + (p2.pr - p1.pr) * t, v: p1.v + (p2.v - p1.v) * t, tm: p1.tm || 0, ta: p1.ta || 0, fm: 1, fo: 1 });
      }
    }
    return out;
  }

  function renderFullStroke(ctx, p, pts, w, h, color, symMode, smudgeSrc) {
    if (!pts.length) return;
    let list = pts.map(pt => ({ ...pt, fm: 1, fo: 1 }));
    if (p.stabMode === 'after' && p.stab > 0 && list.length > 3) {
      list = smoothCatmull(list, Math.min(6, Math.max(2, Math.round(p.stab / 2))));
    }
    applyFadeModifiers(list, p);
    let carry = 0;
    for (let i = 0; i < list.length; i++) {
      if (i === 0) carry = stampSegment(ctx, p, list[0], list[0], 0, w, h, color, symMode, smudgeSrc);
      else carry = stampSegment(ctx, p, list[i - 1], list[i], carry, w, h, color, symMode, smudgeSrc);
    }
    if (p.texture && p.texture !== 'none' && p.texDepth > 0) {
      const tile = getTextureTile(p.texture, p.customTex);
      if (tile) {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.globalAlpha = clamp(p.texDepth / 100, 0.05, 0.88);
        const pat = ctx.createPattern(tile, 'repeat');
        const sc = clamp((p.texScale || 100) / 100, 0.3, 3);
        if (pat && pat.setTransform) pat.setTransform(new DOMMatrix().scale(sc, sc));
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
    }
  }

  // ---- Hold-to-Shape detector (ToonSquid-inspired) ----
  function detectQuickShape(pts) {
    if (pts.length < 6) return null;
    const first = pts[0], last = pts[pts.length - 1];
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity, len = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
      if (i) len += Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y);
    }
    const bw = maxX - minX, bh = maxY - minY, diag = Math.hypot(bw, bh);
    if (len < 36 || diag < 24) return null;
    const endDist = Math.hypot(last.x - first.x, last.y - first.y);
    // Straight line check
    if (endDist > diag * 0.72 && len / Math.max(1, endDist) < 1.28) {
      const nx = (last.x - first.x) / endDist, ny = (last.y - first.y) / endDist;
      let maxDev = 0;
      for (const p of pts) {
        const dev = Math.abs((p.x - first.x) * ny - (p.y - first.y) * nx);
        if (dev > maxDev) maxDev = dev;
      }
      if (maxDev < Math.max(14, endDist * 0.09)) {
        return { kind: 'line', pts: [{ x: first.x, y: first.y, pr: 0.7, v: 0, fm: 1, fo: 1 }, { x: last.x, y: last.y, pr: 0.7, v: 0, fm: 1, fo: 1 }] };
      }
    }
    // Closed ellipse / circle check
    if (endDist < Math.max(36, diag * 0.42) && bw > 18 && bh > 18) {
      const cx0 = (minX + maxX) / 2, cy0 = (minY + maxY) / 2;
      let rx = bw / 2, ry = bh / 2;
      const isCircle = Math.abs(rx - ry) / Math.max(rx, ry) < 0.18;
      if (isCircle) { const r = (rx + ry) / 2; rx = r; ry = r; }
      const out = [];
      const segs = 64;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        out.push({ x: cx0 + Math.cos(a) * rx, y: cy0 + Math.sin(a) * ry, pr: 0.7, v: 0, fm: 1, fo: 1 });
      }
      return { kind: isCircle ? 'circle' : 'ellipse', pts: out };
    }
    return null;
  }

  // ---- Flood Fill (scanline BFS + gap expand + alpha lock + mask) ----
  function floodFill(info, sx, sy) {
    const { cel, l } = info;
    const w = cel.width, h = cel.height;
    const ix = Math.floor(sx), iy = Math.floor(sy);
    if (ix < 0 || iy < 0 || ix >= w || iy >= h) return;
    const g = cel.getContext('2d', { willReadFrequently: true });
    const img = g.getImageData(0, 0, w, h);
    const d = img.data;
    const mData = hasMask && maskCanvas ? maskCanvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data : null;
    const idx0 = (iy * w + ix) * 4;
    if (mData && mData[idx0 + 3] < 16) return;
    if (l.alphaLock && d[idx0 + 3] < 8) return;

    const [fr, fg, fb] = hexToRgb(state.color);
    const tr0 = d[idx0], tg0 = d[idx0 + 1], tb0 = d[idx0 + 2], ta0 = d[idx0 + 3];
    if (Math.abs(tr0 - fr) <= 2 && Math.abs(tg0 - fg) <= 2 && Math.abs(tb0 - fb) <= 2 && ta0 >= 253) return;

    const before = cloneCanvas(cel);
    if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);

    const tol = clamp(state.fillTol, 0, 160) * 1.4;
    const match = i4 => {
      if (mData && mData[i4 + 3] < 16) return false;
      if (l.alphaLock && d[i4 + 3] < 8) return false;
      return Math.abs(d[i4] - tr0) + Math.abs(d[i4 + 1] - tg0) + Math.abs(d[i4 + 2] - tb0) + Math.abs(d[i4 + 3] - ta0) <= tol * 2.2;
    };

    const filled = new Uint8Array(w * h);
    if (!state.fillContig) {
      for (let p = 0; p < w * h; p++) {
        if (match(p * 4)) filled[p] = 1;
      }
    } else {
      const stack = new Int32Array(w * h * 2);
      let sp = 0;
      stack[sp++] = ix; stack[sp++] = iy;
      while (sp > 0) {
        const y = stack[--sp], x = stack[--sp];
        let lx = x;
        while (lx >= 0 && !filled[y * w + lx] && match((y * w + lx) * 4)) lx--;
        lx++;
        let rx = x;
        while (rx < w && !filled[y * w + rx] && match((y * w + rx) * 4)) rx++;
        rx--;
        let spanUp = false, spanDn = false;
        for (let cx_ = lx; cx_ <= rx; cx_++) {
          filled[y * w + cx_] = 1;
          if (y > 0) {
            const ok = !filled[(y - 1) * w + cx_] && match(((y - 1) * w + cx_) * 4);
            if (!spanUp && ok) { stack[sp++] = cx_; stack[sp++] = y - 1; spanUp = true; }
            else if (spanUp && !ok) spanUp = false;
          }
          if (y < h - 1) {
            const ok = !filled[(y + 1) * w + cx_] && match(((y + 1) * w + cx_) * 4);
            if (!spanDn && ok) { stack[sp++] = cx_; stack[sp++] = y + 1; spanDn = true; }
            else if (spanDn && !ok) spanDn = false;
          }
        }
      }
    }

    // Optional 1px edge expansion to avoid white anti-aliasing halos
    if (state.fillExpand > 0) {
      const copy = new Uint8Array(filled);
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const p = y * w + x;
          if (copy[p]) continue;
          if (copy[p - 1] || copy[p + 1] || copy[p - w] || copy[p + w]) {
            if (l.alphaLock && d[p * 4 + 3] < 8) continue;
            if (!mData || mData[p * 4 + 3] >= 16) filled[p] = 2;
          }
        }
      }
    }

    for (let p = 0; p < w * h; p++) {
      if (!filled[p]) continue;
      const i4 = p * 4;
      if (l.alphaLock) {
        d[i4] = fr; d[i4 + 1] = fg; d[i4 + 2] = fb;
      } else if (filled[p] === 2) {
        // Blend behind existing lineart alpha so strokes stay sharp
        const ea = d[i4 + 3] / 255;
        d[i4] = Math.round(d[i4] * ea + fr * (1 - ea));
        d[i4 + 1] = Math.round(d[i4 + 1] * ea + fg * (1 - ea));
        d[i4 + 2] = Math.round(d[i4 + 2] * ea + fb * (1 - ea));
        d[i4 + 3] = 255;
      } else {
        d[i4] = fr; d[i4 + 1] = fg; d[i4 + 2] = fb; d[i4 + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    markCelDirty(info);
    finishRasterEdit();
  }

  // ---- Eyedropper ----
  function sampleStageColor(cxPt, cyPt) {
    const ix = clamp(Math.floor(cxPt), 0, Math.max(0, W - 1));
    const iy = clamp(Math.floor(cyPt), 0, Math.max(0, H - 1));
    try {
      const px = cx.getImageData(ix, iy, 1, 1).data;
      if (px[3] < 5) return '#ffffff';
      return rgbToHex(px[0], px[1], px[2]);
    } catch (_) {
      return state.color;
    }
  }

  // ---- Commit shape / gradient / stroke onto active cel ----
  function commitOverlayToCel(info, srcCanvas, opacity, isErase, blend = 'source-over') {
    const { cel, l } = info;
    const g = cel.getContext('2d');
    const op = clamp(opacity, 0.01, 1);
    const hasBlend = !isErase && blend && blend !== 'source-over';
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (isErase) {
      g.globalAlpha = op;
      g.globalCompositeOperation = 'destination-out';
      g.drawImage(srcCanvas, 0, 0);
    } else if (l.alphaLock && hasBlend) {
      const tmp = cloneCanvas(cel);
      const tg = tmp.getContext('2d');
      tg.globalAlpha = op;
      tg.globalCompositeOperation = blend;
      tg.drawImage(srcCanvas, 0, 0);
      tg.globalAlpha = 1;
      tg.globalCompositeOperation = 'destination-in';
      tg.drawImage(cel, 0, 0);
      g.clearRect(0, 0, cel.width, cel.height);
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
      g.drawImage(tmp, 0, 0);
    } else {
      g.globalAlpha = op;
      g.globalCompositeOperation = l.alphaLock ? 'source-atop' : (hasBlend ? blend : 'source-over');
      g.drawImage(srcCanvas, 0, 0);
    }
    g.restore();
    markCelDirty(info);
  }

  function renderShape(ctx, kind, mode, width, color, x0, y0, x1, y1, constrain) {
    let dx = x1 - x0, dy = y1 - y0;
    if (constrain) {
      if (kind === 'line') {
        const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
        const len = Math.hypot(dx, dy);
        dx = Math.cos(ang) * len; dy = Math.sin(ang) * len;
      } else {
        const m = Math.max(Math.abs(dx), Math.abs(dy));
        dx = Math.sign(dx || 1) * m; dy = Math.sign(dy || 1) * m;
      }
    }
    const ex = x0 + dx, ey = y0 + dy;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(1, width);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (kind === 'line') {
      ctx.moveTo(x0, y0); ctx.lineTo(ex, ey);
      ctx.stroke();
    } else if (kind === 'rect') {
      const rx = Math.min(x0, ex), ry = Math.min(y0, ey);
      const rw = Math.abs(dx), rh = Math.abs(dy);
      ctx.rect(rx, ry, rw, rh);
      if (mode === 'fill' || mode === 'both') ctx.fill();
      if (mode === 'stroke' || mode === 'both') ctx.stroke();
    } else {
      const cx0 = (x0 + ex) / 2, cy0 = (y0 + ey) / 2;
      ctx.ellipse(cx0, cy0, Math.max(0.5, Math.abs(dx) / 2), Math.max(0.5, Math.abs(dy) / 2), 0, 0, Math.PI * 2);
      if (mode === 'fill' || mode === 'both') ctx.fill();
      if (mode === 'stroke' || mode === 'both') ctx.stroke();
    }
    ctx.restore();
  }

  function renderGradient(ctx, type, c1, c2, x0, y0, x1, y1, w, h) {
    const dist = Math.hypot(x1 - x0, y1 - y0);
    if (dist < 2) return;
    const gr = type === 'radial'
      ? ctx.createRadialGradient(x0, y0, 0, x0, y0, dist)
      : ctx.createLinearGradient(x0, y0, x1, y1);
    gr.addColorStop(0, c1);
    gr.addColorStop(1, c2);
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, w, h);
  }

  // ---- Pointer gesture handling (coexists with 2-finger pinch-zoom & 2/3-finger tap undo/redo) ----
  let act = null;
  let eraseRaf = 0;
  let quickShapeTimer = 0;
  let holdDropTimer = 0;
  let loupe = null; // { x, y, color }
  let movingFloat = false;
  let pendingTextPt = null;
  let tapPrevTool = null;

  function cancelActiveAction() {
    cancelStrokePreview();
    cancelNoDrawWarn();
    clearTimeout(quickShapeTimer); quickShapeTimer = 0;
    clearTimeout(holdDropTimer); holdDropTimer = 0;
    loupe = null;
    if (!act) return;
    const a = act;
    act = null;
    document.body.classList.remove('drawing');
    if (a.kind === 'erase' && a.before && a.info && a.info.cel) {
      const g = a.info.cel.getContext('2d');
      g.save();
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, a.info.cel.width, a.info.cel.height);
      g.drawImage(a.before, 0, 0);
      g.restore();
      if (typeof window.__TF_DIRTY_CANVAS === 'function') window.__TF_DIRTY_CANVAS(a.info.cel);
      draw();
    } else if (a.kind === 'fmove' && floatBuf && a.origDx != null) {
      floatBuf.dx = a.origDx; floatBuf.dy = a.origDy;
      dgx.clearRect(0, 0, W, H);
      dgx.drawImage(floatBuf.canvas, floatBuf.dx, floatBuf.dy);
    } else if (a.kind === 'fill') {
      // cancelled before pointerup
    } else if (dgx) {
      clearDrov();
    }
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }

  function scheduleEraseDraw() {
    if (eraseRaf) return;
    eraseRaf = requestAnimationFrame(() => {
      eraseRaf = 0;
      if (typeof window.drawFast === 'function') window.drawFast();
      else draw();
    });
  }

  function readTilt(e) {
    const tx = (e.tiltX || 0), ty = (e.tiltY || 0);
    const tm = clamp(Math.hypot(tx, ty) / 60, 0, 1);
    const ta = tm > 0.02 ? Math.atan2(ty, tx) : 0;
    return { tm, ta };
  }

  stage.addEventListener('pointerleave', () => {
    if (hoverPt) { hoverPt = null; if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV(); }
  });

  const _pd = stage.onpointerdown, _pm = stage.onpointermove, _pu = stage.onpointerup;

  stage.onpointerdown = e => {
    const isDraw = !!state.tool && DRAW_TOOLS.has(state.tool) && cfg.drawMode !== 0 && !window.__SMM_VM && !E;
    if (!isDraw) { if (_pd) _pd(e); return; }
    if (cfg.stylusOnly && e.pointerType === 'touch') { if (_pd) _pd(e); return; }
    if (e.target !== stage && e.target !== cv && e.target !== drov) { if (_pd) _pd(e); return; }

    // If a second finger touches down, abort our active stroke & yield seamlessly to pinch-zoom / multi-tap!
    if (ptrs.size >= 1) {
      cancelNoDrawWarn();
      if (act && (performance.now() - act.t0 < 260 || (act.pts && act.pts.length < 16) || act.kind === 'dropper' || act.kind === 'fill')) {
        cancelActiveAction();
      } else if (act) {
        return;
      }
      if (_pd) _pd(e);
      return;
    }

    if (e.button === 1 || e.altKey || e.button === 2) { if (_pd) _pd(e); return; }
    closePopovers();
    if (state.panelOpen) setPanelOpen(false);
    if (!DK.matches && (symOpen || inspOpen)) {
      symOpen = false; inspOpen = false;
      if (typeof syncPanels === 'function') syncPanels();
      return;
    }
    stopPlay();

    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    if (e.pointerType === 'touch') {
      multiTap = { max: 1, t: performance.now(), start: new Map([[e.pointerId, [e.clientX, e.clientY]]]), moved: false };
    } else {
      multiTap = null;
    }

    if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
    const [wx, wy] = pc(e);
    const t = state.tool;

    // Eyedropper
    if (t === 'dropper') {
      const col = sampleStageColor(wx, wy);
      state.color = col;
      syncRailUI();
      loupe = { x: wx, y: wy, color: col };
      act = { kind: 'dropper', pid: e.pointerId, t0: performance.now(), sx: e.clientX, sy: e.clientY };
      showHud(col.toUpperCase());
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }

    const isTouch = e.pointerType === 'touch';
    const captureXform = l => {
      let lMat, invLMat;
      try { lMat = layerMat(l, t0()); invLMat = lMat.inverse(); } catch (_) { lMat = new DOMMatrix(); invLMat = new DOMMatrix(); }
      const sMap = typeof getStageMap === 'function' ? getStageMap() : null;
      return { lMat, invLMat, sMap };
    };

    // Text tool
    if (t === 'text') {
      const info = ensureDrawLayer(true, { defer: isTouch });
      if (!info) { yieldNoDraw(e); return; }
      ptrs.delete(e.pointerId);
      const [lx, ly] = toLayerPoint(info.l, wx, wy);
      openTextModal(lx, ly);
      return;
    }

    // Pixel Lasso move mode
    if (t === 'dlasso' && movingFloat && (floatBuf || hasMask)) {
      if (!floatBuf && !liftSelectionToFloat()) return;
      act = { kind: 'fmove', pid: e.pointerId, t0: performance.now(), sx: wx, sy: wy, origDx: floatBuf.dx, origDy: floatBuf.dy };
      document.body.classList.add('drawing');
      return;
    }

    // Pixel Lasso draw
    if (t === 'dlasso') {
      if (floatBuf) commitFloatBuf();
      act = { kind: 'dlasso', pid: e.pointerId, t0: performance.now(), pts: [[wx, wy]], sx: e.clientX, sy: e.clientY };
      document.body.classList.add('drawing');
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }

    // Fill bucket (deferred to pointerup so 2-finger tap / pinch cancels cleanly)
    if (t === 'fill') {
      const info = ensureDrawLayer(true, { defer: isTouch });
      if (!info) { yieldNoDraw(e); return; }
      const [lx, ly] = toLayerPoint(info.l, wx, wy);
      act = { kind: 'fill', pid: e.pointerId, t0: performance.now(), info, lx, ly, sx: e.clientX, sy: e.clientY, moved: false };
      return;
    }

    // Gradient
    if (t === 'grad') {
      const info = ensureDrawLayer(true, { defer: isTouch });
      if (!info) { yieldNoDraw(e); return; }
      syncDrovSize();
      ensureStrokeSize(info.cel.width, info.cel.height);
      strokeCtx.clearRect(0, 0, strokeCanvas.width, strokeCanvas.height);
      const xf = captureXform(info.l);
      const [lx, ly] = [xf.invLMat.a * wx + xf.invLMat.c * wy + xf.invLMat.e, xf.invLMat.b * wx + xf.invLMat.d * wy + xf.invLMat.f];
      act = { kind: 'grad', pid: e.pointerId, t0: performance.now(), info, ...xf, x0: lx, y0: ly, x1: lx, y1: ly, wx0: wx, wy0: wy, wx1: wx, wy1: wy };
      document.body.classList.add('drawing');
      return;
    }

    // Shape
    if (t === 'shape') {
      const info = ensureDrawLayer(true, { defer: isTouch });
      if (!info) { yieldNoDraw(e); return; }
      syncDrovSize();
      ensureStrokeSize(info.cel.width, info.cel.height);
      strokeCtx.clearRect(0, 0, strokeCanvas.width, strokeCanvas.height);
      const xf = captureXform(info.l);
      const [lx, ly] = [xf.invLMat.a * wx + xf.invLMat.c * wy + xf.invLMat.e, xf.invLMat.b * wx + xf.invLMat.d * wy + xf.invLMat.f];
      act = { kind: 'shape', pid: e.pointerId, t0: performance.now(), info, ...xf, x0: lx, y0: ly, x1: lx, y1: ly, shift: e.shiftKey };
      document.body.classList.add('drawing');
      return;
    }

    // Brush / Eraser
    const isEr = t === 'eraser';
    const info = ensureDrawLayer(true, { defer: isTouch });
    if (!info) { yieldNoDraw(e); return; }
    if (isEr && info.l.alphaLock) {
      ptrs.delete(e.pointerId);
      toast('Alpha lock is on');
      return;
    }
    const p = getParams(isEr ? 'eraser' : 'brush');
    pushHistory(p._id);
    syncDrovSize();
    const cw = info.cel.width, ch = info.cel.height;
    ensureStrokeSize(cw, ch);
    const xf = captureXform(info.l);
    const lx = xf.invLMat.a * wx + xf.invLMat.c * wy + xf.invLMat.e;
    const ly = xf.invLMat.b * wx + xf.invLMat.d * wy + xf.invLMat.f;
    const pr = e.pointerType === 'pen' ? clamp(e.pressure || 0.5, 0.05, 1) : 0.72;
    const { tm, ta } = readTilt(e);
    const pt0 = { x: lx, y: ly, pr, v: 0, tm, ta, t: performance.now(), fm: 1, fo: 1 };
    const before = cloneCanvas(info.cel);

    document.body.classList.add('drawing');
    if (isEr) {
      act = { kind: 'erase', pid: e.pointerId, t0: performance.now(), info, ...xf, p, before, pts: [pt0], last: pt0, carry: 0, moved: false, rope: { x: lx, y: ly }, raw: { x: lx, y: ly } };
      const eg = info.cel.getContext('2d');
      eg.save();
      eg.globalCompositeOperation = 'destination-out';
      eg.globalAlpha = clamp(p.opacity / 100, 0.02, 1);
      act.carry = stampSegment(eg, p, pt0, pt0, 0, cw, ch, '#000', state.symmetry);
      eg.restore();
      scheduleEraseDraw();
    } else {
      strokeCtx.setTransform(1, 0, 0, 1, 0, 0);
      strokeCtx.clearRect(0, 0, cw, ch);
      act = { kind: 'brush', pid: e.pointerId, t0: performance.now(), info, ...xf, p, before, pts: [pt0], last: pt0, carry: 0, snapped: false, moved: false, sx: e.clientX, sy: e.clientY, rope: { x: lx, y: ly }, raw: { x: lx, y: ly }, _smX: lx, _smY: ly };
      act.carry = stampSegment(strokeCtx, p, pt0, pt0, 0, cw, ch, state.color, state.symmetry, p.type === 'smudge' ? before : null);
      scheduleStrokePreview(info, (p.opacity ?? 100) / 100, p.blend, xf.lMat);
      clearTimeout(holdDropTimer);
      holdDropTimer = setTimeout(() => {
        if (!act || act.kind !== 'brush' || act.moved) return;
        clearDrov();
        const col = sampleStageColor(wx, wy);
        state.color = col;
        syncRailUI();
        loupe = { x: wx, y: wy, color: col };
        act = { kind: 'dropper', pid: e.pointerId, t0: performance.now(), sx: e.clientX, sy: e.clientY, quick: true };
        showHud(col.toUpperCase());
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      }, 520);
    }
  };

  stage.onpointermove = e => {
    if (e.pointerType !== 'touch' && cfg.drawMode !== 0 && (state.tool === 'brush' || state.tool === 'eraser') && !window.__SMM_VM && !E) {
      const [hx, hy] = pc(e);
      hoverPt = { x: hx, y: hy };
      if (!act && typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
    } else if (hoverPt && e.pointerType === 'touch') {
      hoverPt = null;
    }
    if (!act || e.pointerId !== act.pid) {
      if (ptrs.has(e.pointerId) && _pm) _pm(e);
      return;
    }
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (multiTap) {
      const s = multiTap.start.get(e.pointerId);
      if (s && Math.hypot(e.clientX - s[0], e.clientY - s[1]) > 22) multiTap.moved = true;
    }
    if (act.kind === 'fill') {
      if (Math.hypot(e.clientX - act.sx, e.clientY - act.sy) > 16) act.moved = true;
      return;
    }
    const [wx, wy] = pc(e);

    if (act.kind === 'dropper') {
      const col = sampleStageColor(wx, wy);
      state.color = col;
      loupe = { x: wx, y: wy, color: col };
      syncRailUI();
      showHud(col.toUpperCase());
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }
    if (act.kind === 'fmove' && floatBuf) {
      floatBuf.dx = Math.round(act.origDx + (wx - act.sx));
      floatBuf.dy = Math.round(act.origDy + (wy - act.sy));
      dgx.clearRect(0, 0, W, H);
      dgx.drawImage(floatBuf.canvas, floatBuf.dx, floatBuf.dy);
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }
    if (act.kind === 'dlasso') {
      const last = act.pts[act.pts.length - 1];
      if (Math.hypot(wx - last[0], wy - last[1]) >= Math.max(2, 2.5 * ks())) {
        act.pts.push([wx, wy]);
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      }
      return;
    }
    const clientToLayer = (ev, a) => {
      if (a && a.sMap && a.invLMat) {
        const m = a.sMap.inv;
        const sx = ev.clientX - a.sMap.sl, sy = ev.clientY - a.sMap.st;
        const qx = m.a * sx + m.c * sy + m.e;
        const qy = m.b * sx + m.d * sy + m.f;
        const im = a.invLMat;
        return [im.a * qx + im.c * qy + im.e, im.b * qx + im.d * qy + im.f];
      }
      const [qx, qy] = pc(ev);
      return toLayerPoint(a.info.l, qx, qy);
    };
    if (act.kind === 'grad') {
      const [lx, ly] = clientToLayer(e, act);
      act.x1 = lx; act.y1 = ly; act.wx1 = wx; act.wy1 = wy;
      const cw = act.info.cel.width, ch = act.info.cel.height;
      strokeCtx.clearRect(0, 0, cw, ch);
      renderGradient(strokeCtx, state.gradType, state.color, state.color2, act.x0, act.y0, lx, ly, cw, ch);
      scheduleStrokePreview(act.info, 1, 'source-over', act.lMat);
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }
    if (act.kind === 'shape') {
      const [lx, ly] = clientToLayer(e, act);
      act.x1 = lx; act.y1 = ly; act.shift = e.shiftKey;
      const cw = act.info.cel.width, ch = act.info.cel.height;
      strokeCtx.clearRect(0, 0, cw, ch);
      renderShape(strokeCtx, state.shapeKind, state.shapeMode, state.shapeWidth, state.color, act.x0, act.y0, lx, ly, e.shiftKey);
      scheduleStrokePreview(act.info, 1, 'source-over', act.lMat);
      return;
    }

    // Brush / Eraser coalesced points
    if (Math.hypot(e.clientX - (act.sx || e.clientX), e.clientY - (act.sy || e.clientY)) > 4) {
      act.moved = true;
      clearTimeout(holdDropTimer);
    }
    const cw = act.info.cel.width, ch = act.info.cel.height;
    if (act.snapped) {
      const [lx, ly] = clientToLayer(e, act);
      if (act.snapKind === 'line' && act.snapPts) {
        act.snapPts[1].x = lx; act.snapPts[1].y = ly;
        strokeCtx.clearRect(0, 0, cw, ch);
        renderFullStroke(strokeCtx, act.p, act.snapPts, cw, ch, state.color, state.symmetry, act.p.type === 'smudge' ? act.before : null);
        scheduleStrokePreview(act.info, (act.p.opacity ?? 100) / 100, act.p.blend, act.lMat);
      }
      return;
    }

    const evs = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];
    const events = evs && evs.length ? evs : [e];
    const p = act.p;
    const isEr = act.kind === 'erase';
    const stabAlpha = p.stabMode === 'rt' && p.stab > 0 ? clamp(1 - p.stab * 0.042, 0.12, 1) : 1;
    const ropeR = p.stabMode === 'rope' ? Math.max(4, (p.ropeLen || 28) * (typeof ks === 'function' ? ks() : 1)) : 0;
    const targetCtx = isEr ? act.info.cel.getContext('2d') : strokeCtx;
    const smudgeSrc = (!isEr && p.type === 'smudge') ? act.before : null;
    const isCrisp = !!(p.crisp || p.type === 'pixel');
    const minDist = isCrisp ? 0.8 : 0.4;
    if (isEr) {
      targetCtx.save();
      targetCtx.globalCompositeOperation = 'destination-out';
    }
    let addedPts = 0;
    for (const ce of events) {
      const [lx, ly] = clientToLayer(ce, act);
      act.raw = { x: lx, y: ly };
      const now = ce.timeStamp || performance.now();
      const prev = act.last;
      let sx, sy;
      if (p.stabMode === 'rope') {
        const rdx = lx - act.rope.x, rdy = ly - act.rope.y, rd = Math.hypot(rdx, rdy);
        if (rd <= ropeR) continue;
        sx = lx - (rdx / rd) * ropeR;
        sy = ly - (rdy / rd) * ropeR;
        act.rope.x = sx; act.rope.y = sy;
      } else {
        sx = prev.x + (lx - prev.x) * stabAlpha;
        sy = prev.y + (ly - prev.y) * stabAlpha;
      }
      const dist = Math.hypot(sx - prev.x, sy - prev.y);
      if (dist < minDist) continue;
      const dt = Math.max(1, now - prev.t);
      const v = prev.v * 0.65 + (dist / dt) * 0.35;
      const pr = ce.pointerType === 'pen' ? clamp(ce.pressure || 0.5, 0.05, 1) : 0.72;
      const { tm, ta } = readTilt(ce);
      const np = { x: sx, y: sy, pr, v, tm, ta, t: now, fm: 1, fo: 1 };
      if (isEr) targetCtx.globalAlpha = clamp(p.opacity / 100, 0.02, 1);
      act.carry = stampSegment(targetCtx, p, prev, np, act.carry, cw, ch, isEr ? '#000' : state.color, state.symmetry, smudgeSrc);
      act.pts.push(np);
      act.last = np;
      addedPts++;
    }
    if (isEr) {
      targetCtx.restore();
      if (addedPts) scheduleEraseDraw();
    } else if (addedPts) {
      scheduleStrokePreview(act.info, (p.opacity ?? 100) / 100, p.blend, act.lMat);
      if (p.quickShape && !isCrisp && act.pts.length >= 6) {
        clearTimeout(quickShapeTimer);
        quickShapeTimer = setTimeout(() => {
          if (!act || act.kind !== 'brush' || act.snapped) return;
          const found = detectQuickShape(act.pts);
          if (!found) return;
          act.snapped = true;
          act.snapKind = found.kind;
          act.snapPts = found.pts;
          strokeCtx.clearRect(0, 0, cw, ch);
          renderFullStroke(strokeCtx, act.p, found.pts, cw, ch, state.color, state.symmetry, null);
          drawStrokePreview(act.info, (act.p.opacity ?? 100) / 100, act.p.blend, act.lMat);
          showHud(_t(found.kind === 'line' ? 'Snapped: Line' : found.kind === 'circle' ? 'Snapped: Circle' : 'Snapped: Ellipse'), 1100);
        }, 480);
      }
    }
    if ((p.stabMode === 'rope' || hoverPt) && typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  };

  stage.onpointerup = stage.onpointercancel = e => {
    clearTimeout(quickShapeTimer); quickShapeTimer = 0;
    clearTimeout(holdDropTimer); holdDropTimer = 0;
    if (!act || e.pointerId !== act.pid) {
      if (_pu) _pu(e);
      return;
    }
    ptrs.delete(e.pointerId);
    const a = act;
    act = null;
    document.body.classList.remove('drawing');

    if (e.type === 'pointercancel') {
      act = a;
      cancelActiveAction();
      return;
    }

    if (a.kind === 'dropper') {
      loupe = null;
      hideHud(600);
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      if (!a.quick && tapPrevTool && DRAW_TOOLS.has(tapPrevTool)) {
        setTool(tapPrevTool);
        tapPrevTool = null;
      }
      return;
    }

    if (a.kind === 'fill') {
      if (!a.moved && (!multiTap || multiTap.max <= 1)) {
        floodFill(a.info, a.lx, a.ly);
      }
      return;
    }

    if (a.kind === 'fmove') {
      return;
    }

    if (a.kind === 'dlasso') {
      const tap = a.pts.length < 4 && Math.hypot(e.clientX - a.sx, e.clientY - a.sy) < 8;
      if (tap) {
        if (state.lassoMode === 'replace') clearMask();
      } else {
        const mc = ensureMaskCanvas();
        const mg = mc.getContext('2d');
        mg.save();
        if (state.lassoMode === 'replace') {
          mg.clearRect(0, 0, W, H);
          mg.globalCompositeOperation = 'source-over';
        } else if (state.lassoMode === 'add') {
          mg.globalCompositeOperation = 'source-over';
        } else {
          mg.globalCompositeOperation = 'destination-out';
        }
        mg.fillStyle = '#ffffff';
        mg.beginPath();
        a.pts.forEach(([px, py], i) => { if (i) mg.lineTo(px, py); else mg.moveTo(px, py); });
        mg.closePath();
        mg.fill();
        mg.restore();
        hasMask = checkMaskNonEmpty();
        maskPoly = hasMask && state.lassoMode === 'replace' ? a.pts : (hasMask ? a.pts : null);
        syncLassoBar();
        if (typeof window.renderLayersList === 'function') window.renderLayersList();
        if (hasMask) startAnts();
      }
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }

    if (a.kind === 'grad') {
      if (Math.hypot(a.x1 - a.x0, a.y1 - a.y0) >= 3) {
        const before = cloneCanvas(a.info.cel);
        if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(a.info.si, a.info.fi, before);
        applyMaskToCanvas(strokeCanvas, a.info);
        commitOverlayToCel(a.info, strokeCanvas, 1, false);
        finishRasterEdit();
      }
      clearDrov();
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }

    if (a.kind === 'shape') {
      if (Math.hypot(a.x1 - a.x0, a.y1 - a.y0) >= 2) {
        const before = cloneCanvas(a.info.cel);
        if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(a.info.si, a.info.fi, before);
        applyMaskToCanvas(strokeCanvas, a.info);
        commitOverlayToCel(a.info, strokeCanvas, 1, false);
        finishRasterEdit();
      }
      clearDrov();
      return;
    }

    if (a.kind === 'erase') {
      if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(a.info.si, a.info.fi, a.before);
      if (hasMask && maskCanvas) {
        const inv = document.createElement('canvas');
        inv.width = a.info.cel.width; inv.height = a.info.cel.height;
        const ig = inv.getContext('2d');
        ig.drawImage(a.before, 0, 0);
        ig.globalCompositeOperation = 'destination-out';
        try { ig.setTransform(layerMat(a.info.l, t0()).inverse()); } catch (_) {}
        ig.drawImage(maskCanvas, 0, 0);
        a.info.cel.getContext('2d').drawImage(inv, 0, 0);
      }
      markCelDirty(a.info);
      finishRasterEdit();
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }

    if (a.kind === 'brush') {
      if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(a.info.si, a.info.fi, a.before);
      const p = a.p;
      const cw = a.info.cel.width, ch = a.info.cel.height;
      const needRerender = !a.snapped && (p.forceFade || (p.stabMode === 'after' && p.stab > 0) || (p.texture && p.texture !== 'none' && p.texDepth > 0));
      if (needRerender) {
        strokeCtx.clearRect(0, 0, cw, ch);
        renderFullStroke(strokeCtx, p, a.pts, cw, ch, state.color, state.symmetry, p.type === 'smudge' ? a.before : null);
      }
      applyMaskToCanvas(strokeCanvas, a.info);
      commitOverlayToCel(a.info, strokeCanvas, (p.opacity ?? 100) / 100, false, p.blend);
      clearDrov();
      finishRasterEdit();
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
    }
  };

  // ---- HiDPI Overlay Rendering (symmetry lines, lasso ants, gradient handle, eyedropper loupe) ----
  function drawOv(ctx, c2s, map) {
    if (cfg.drawMode === 0) return;
    // Symmetry guide lines
    if (state.symmetry !== 'off' && state.tool && (state.tool === 'brush' || state.tool === 'eraser')) {
      ctx.save();
      ctx.strokeStyle = 'rgba(34, 184, 166, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      if (state.symmetry === 'v' || state.symmetry === 'both') {
        const [x0, y0] = c2s(W / 2, 0);
        const [x1, y1] = c2s(W / 2, H);
        ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
      }
      if (state.symmetry === 'h' || state.symmetry === 'both') {
        const [x0, y0] = c2s(0, H / 2);
        const [x1, y1] = c2s(W, H / 2);
        ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Active pixel lasso drawing or marching ants outline
    const poly = (act && act.kind === 'dlasso' && act.pts.length > 1) ? act.pts : maskPoly;
    if (poly && poly.length > 1) {
      const dx = floatBuf ? floatBuf.dx : 0;
      const dy = floatBuf ? floatBuf.dy : 0;
      ctx.save();
      ctx.beginPath();
      poly.forEach(([px, py], i) => {
        const [sx, sy] = c2s(px + dx, py + dy);
        if (i) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy);
      });
      ctx.closePath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#000000';
      ctx.setLineDash([]);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#ffffff';
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = -antsOffset;
      ctx.stroke();
      ctx.restore();
    } else if (hasMask && maskCanvas) {
      // Tint indicator when selection came from add/sub/invert
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.drawImage(maskCanvas, map.ox, map.oy, W * map.sx, H * map.sy);
      ctx.restore();
    }

    // Gradient drag line
    if (act && act.kind === 'grad') {
      const [x0, y0] = c2s(act.wx0, act.wy0);
      const [x1, y1] = c2s(act.wx1, act.wy1);
      ctx.save();
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,0.65)';
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.lineWidth = 1.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      [[x0, y0, state.color], [x1, y1, state.color2]].forEach(([x, y, col]) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
      });
      ctx.restore();
    }

    // Lazy-rope stabilizer guide line
    if (act && (act.kind === 'brush' || act.kind === 'erase') && act.p && act.p.stabMode === 'rope' && act.rope && act.raw && act.info) {
      try {
        const m = act.lMat || layerMat(act.info.l, t0());
        const rp = m.transformPoint(new DOMPoint(act.rope.x, act.rope.y));
        const cp = m.transformPoint(new DOMPoint(act.raw.x, act.raw.y));
        const [rx, ry] = c2s(rp.x, rp.y);
        const [cx_, cy_] = c2s(cp.x, cp.y);
        ctx.save();
        ctx.strokeStyle = 'rgba(255,77,109,0.85)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(cx_, cy_); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(rx, ry, 3, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } catch (_) {}
    }

    // Live circular brush cursor on desktop/pen
    if (hoverPt && !loupe && (state.tool === 'brush' || state.tool === 'eraser') && !window.__SMM_VM && !E) {
      const p = getParams(state.tool === 'eraser' ? 'eraser' : 'brush');
      const [sx, sy] = c2s(hoverPt.x, hoverPt.y);
      const r = Math.max(2, (p.size * map.sx) / 2);
      ctx.save();
      ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.stroke();
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.stroke();
      ctx.restore();
    }

    // Eyedropper loupe
    if (loupe) {
      const [sx, sy] = c2s(loupe.x, loupe.y);
      const ly = Math.max(46, sy - 54);
      ctx.save();
      ctx.fillStyle = loupe.color;
      ctx.beginPath(); ctx.arc(sx, ly, 24, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.stroke();
      ctx.restore();
    }
  }

  // ---- Text Modal ----
  let txtMounted = false;
  function openTextModal(lx, ly) {
    pendingTextPt = { x: lx, y: ly };
    const host = document.getElementById('txtmd');
    if (!host) return;
    if (!txtMounted) {
      txtMounted = true;
      host.innerHTML =
        `<div class="card card-sm">` +
          `<div class="mhead"><h2>${esc(_t('Add text'))}</h2><button type="button" class="ibtn sm" id="txt-x" aria-label="${esc(_t('Close'))}" data-ic="x"></button></div>` +
          `<div class="txt-form">` +
            `<textarea id="txt-inp" rows="2" placeholder="${esc(_t('Type text...'))}" maxlength="300"></textarea>` +
            `<label class="row"><span>${esc(_t('Font'))}</span><select id="txt-font">` +
              `<option value="DM Sans, sans-serif">Sans</option>` +
              `<option value="Plus Jakarta Sans, sans-serif">Rounded</option>` +
              `<option value="Georgia, serif">Serif</option>` +
              `<option value="JetBrains Mono, monospace">Mono</option>` +
              `<option value="Impact, sans-serif">Display</option>` +
            `</select></label>` +
            `<label class="row"><span>${esc(_t('Size'))}</span><input type="number" id="txt-sz" min="10" max="300" value="48" class="num-sm"></label>` +
            `<label class="row"><span>${esc(_t('Bold'))}</span><input type="checkbox" id="txt-bold" class="sw" checked></label>` +
          `</div>` +
          `<div class="mfoot">` +
            `<button type="button" class="btn-ghost" id="txt-cancel">${esc(_t('Cancel'))}</button>` +
            `<button type="button" class="btn-primary" id="txt-ok">${esc(_t('Place text'))}</button>` +
          `</div>` +
        `</div>`;
      renderIcons(host);
      const close = () => { host.classList.add('off'); pendingTextPt = null; };
      document.getElementById('txt-x').onclick = close;
      document.getElementById('txt-cancel').onclick = close;
      host.addEventListener('click', e => { if (e.target === host) close(); });
      document.getElementById('txt-ok').onclick = () => {
        const val = (document.getElementById('txt-inp').value || '').trim();
        if (!val || !pendingTextPt) { close(); return; }
        state.textFont = document.getElementById('txt-font').value;
        state.textSize = clamp(+(document.getElementById('txt-sz').value) || 48, 10, 300);
        state.textBold = !!document.getElementById('txt-bold').checked;
        const info = ensureDrawLayer(true);
        if (info) {
          const before = cloneCanvas(info.cel);
          if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
          const tmp = mkc(W, H);
          const tg = tmp.getContext('2d');
          tg.fillStyle = state.color;
          tg.font = `${state.textBold ? '700 ' : ''}${state.textSize}px ${state.textFont}`;
          tg.textAlign = 'center';
          tg.textBaseline = 'middle';
          const lines = val.split('\n');
          const lh = state.textSize * 1.18;
          const startY = pendingTextPt.y - ((lines.length - 1) * lh) / 2;
          lines.forEach((ln, i) => tg.fillText(ln, pendingTextPt.x, startY + i * lh));
          applyMaskToCanvas(tmp);
          commitOverlayToCel(info, tmp, 1, false);
          finishRasterEdit();
        }
        close();
      };
    }
    document.getElementById('txt-inp').value = '';
    document.getElementById('txt-font').value = state.textFont;
    document.getElementById('txt-sz').value = String(state.textSize);
    document.getElementById('txt-bold').checked = state.textBold;
    host.classList.remove('off');
    setTimeout(() => document.getElementById('txt-inp')?.focus(), 40);
  }

  // ---- Pixel Lasso Floating Bar ----
  function syncLassoBar() {
    const bar = document.getElementById('dlasso-bar');
    if (!bar) return;
    const show = cfg.drawMode !== 0 && (state.tool === 'dlasso' || hasMask || !!floatBuf) && !window.__SMM_VM;
    bar.classList.toggle('off', !show);
    if (!show) return;
    bar.innerHTML =
      `<button type="button" class="fbtn${state.lassoMode === 'replace' && !movingFloat ? ' on' : ''}" data-dl="replace">${esc(_t('New'))}</button>` +
      `<button type="button" class="fbtn${state.lassoMode === 'add' && !movingFloat ? ' on' : ''}" data-dl="add">${esc(_t('+ Add'))}</button>` +
      `<button type="button" class="fbtn${state.lassoMode === 'sub' && !movingFloat ? ' on' : ''}" data-dl="sub">${esc(_t('− Sub'))}</button>` +
      `<button type="button" class="fbtn${movingFloat ? ' accent' : ''}" data-dl="move"${hasMask || floatBuf ? '' : ' disabled'}>${esc(_t('Move'))}</button>` +
      `<button type="button" class="fbtn" data-dl="inv"${hasMask ? '' : ' disabled'}>${esc(_t('Invert'))}</button>` +
      `<button type="button" class="fbtn" data-dl="fill"${hasMask ? '' : ' disabled'}>${esc(_t('Fill'))}</button>` +
      `<button type="button" class="fbtn" data-dl="del"${hasMask || floatBuf ? '' : ' disabled'}>${esc(_t('Delete'))}</button>` +
      `<button type="button" class="fbtn accent" data-dl="done">${esc(_t('Done'))}</button>`;
  }

  function bindLassoBar() {
    const bar = document.getElementById('dlasso-bar');
    if (!bar || bar._bound) return;
    bar._bound = true;
    bar.onclick = e => {
      const b = e.target.closest('[data-dl]');
      if (!b || b.disabled) return;
      const a = b.dataset.dl;
      if (a === 'replace' || a === 'add' || a === 'sub') {
        if (floatBuf) commitFloatBuf();
        movingFloat = false;
        state.lassoMode = a;
        syncLassoBar();
      } else if (a === 'move') {
        if (movingFloat) {
          commitFloatBuf();
          movingFloat = false;
        } else if (liftSelectionToFloat()) {
          movingFloat = true;
        }
        syncLassoBar();
      } else if (a === 'inv') {
        invertMask();
      } else if (a === 'fill') {
        fillMask();
      } else if (a === 'del') {
        if (floatBuf) {
          floatBuf = null;
          movingFloat = false;
          clearDrov();
          clearMask(false);
          finishRasterEdit();
          return;
        }
        if (!hasMask || !maskCanvas) return;
        const info = ensureDrawLayer(false);
        if (!info) return;
        if (info.l.alphaLock) return toast('Alpha lock is on');
        const before = cloneCanvas(info.cel);
        if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
        const cg = info.cel.getContext('2d');
        cg.save();
        cg.globalCompositeOperation = 'destination-out';
        try { cg.setTransform(layerMat(info.l, t0()).inverse()); } catch (_) {}
        cg.drawImage(maskCanvas, 0, 0);
        cg.restore();
        markCelDirty(info);
        finishRasterEdit();
      } else if (a === 'done') {
        movingFloat = false;
        clearMask(true);
      }
    };
  }

  // ---- Contextual Sub-bar (#dsub) for Fill / Gradient / Shape ----
  function syncSubBar() {
    const bar = document.getElementById('dsub');
    if (!bar) return;
    const t = cfg.drawMode === 0 ? null : state.tool;
    if (t === 'fill') {
      bar.classList.remove('off');
      bar.innerHTML =
        `<label class="dsub-rng"><span>${esc(_t('Tolerance'))}</span><input type="range" id="ds-ftol" min="0" max="120" value="${state.fillTol}"><b>${state.fillTol}</b></label>` +
        `<button type="button" class="fbtn${state.fillContig ? ' on' : ''}" id="ds-fcon">${esc(_t('Contiguous'))}</button>` +
        `<button type="button" class="fbtn${state.fillExpand ? ' on' : ''}" id="ds-fexp">${esc(_t('Expand'))}</button>`;
      document.getElementById('ds-ftol').oninput = e => { state.fillTol = +e.target.value; e.target.nextElementSibling.textContent = String(state.fillTol); };
      document.getElementById('ds-fcon').onclick = () => { state.fillContig = !state.fillContig; syncSubBar(); };
      document.getElementById('ds-fexp').onclick = () => { state.fillExpand = state.fillExpand ? 0 : 1; syncSubBar(); };
    } else if (t === 'grad') {
      bar.classList.remove('off');
      bar.innerHTML =
        `<button type="button" class="fbtn${state.gradType === 'linear' ? ' on' : ''}" data-gt="linear">${esc(_t('Linear'))}</button>` +
        `<button type="button" class="fbtn${state.gradType === 'radial' ? ' on' : ''}" data-gt="radial">${esc(_t('Radial'))}</button>` +
        `<button type="button" class="dsub-sw" id="ds-gc1" title="${esc(_t('Start color'))}"></button>` +
        `<button type="button" class="fbtn" id="ds-gsw" aria-label="${esc(_t('Swap'))}" data-ic="swap"></button>` +
        `<button type="button" class="dsub-sw" id="ds-gc2" title="${esc(_t('End color'))}"></button>`;
      renderIcons(bar);
      document.getElementById('ds-gc1').style.background = state.color;
      document.getElementById('ds-gc2').style.background = state.color2;
      bar.querySelectorAll('[data-gt]').forEach(b => { b.onclick = () => { state.gradType = b.dataset.gt; syncSubBar(); }; });
      document.getElementById('ds-gc1').onclick = () => pickColor(1);
      document.getElementById('ds-gc2').onclick = () => pickColor(2);
      document.getElementById('ds-gsw').onclick = () => { [state.color, state.color2] = [state.color2, state.color]; syncRailUI(); syncSubBar(); };
    } else if (t === 'shape') {
      bar.classList.remove('off');
      bar.innerHTML =
        `<button type="button" class="fbtn${state.shapeKind === 'line' ? ' on' : ''}" data-sk="line">${esc(_t('Line'))}</button>` +
        `<button type="button" class="fbtn${state.shapeKind === 'rect' ? ' on' : ''}" data-sk="rect">${esc(_t('Rect'))}</button>` +
        `<button type="button" class="fbtn${state.shapeKind === 'ellipse' ? ' on' : ''}" data-sk="ellipse">${esc(_t('Ellipse'))}</button>` +
        `<button type="button" class="fbtn${state.shapeMode !== 'stroke' ? ' on' : ''}" id="ds-sm">${esc(_t(state.shapeMode === 'fill' ? 'Fill' : state.shapeMode === 'both' ? 'Both' : 'Stroke'))}</button>` +
        `<label class="dsub-rng"><span>${esc(_t('Width'))}</span><input type="range" id="ds-sw" min="1" max="80" value="${state.shapeWidth}"><b>${state.shapeWidth}</b></label>`;
      bar.querySelectorAll('[data-sk]').forEach(b => { b.onclick = () => { state.shapeKind = b.dataset.sk; syncSubBar(); }; });
      document.getElementById('ds-sm').onclick = () => {
        state.shapeMode = state.shapeMode === 'stroke' ? 'fill' : state.shapeMode === 'fill' ? 'both' : 'stroke';
        syncSubBar();
      };
      document.getElementById('ds-sw').oninput = e => { state.shapeWidth = +e.target.value; e.target.nextElementSibling.textContent = String(state.shapeWidth); };
    } else {
      bar.classList.add('off');
      bar.innerHTML = '';
    }
  }

  // ---- Color Picker Reuse ----
  function pickColor(slot = 1) {
    const curCol = slot === 2 ? state.color2 : state.color;
    if (typeof window.openColorPicker === 'function') {
      window.openColorPicker({
        color: curCol,
        allowTransparent: false,
        onApply: hex => {
          if (slot === 2) state.color2 = hex; else state.color = hex;
          syncRailUI();
          syncSubBar();
          if (state.panelOpen) renderPanelPreview();
        },
      });
    }
  }

  // ---- Draw Quick Rail (#draw-rail) ----
  function syncRailUI() {
    const sw = document.getElementById('dr-col');
    if (sw) sw.style.background = state.color;
    const szBtn = document.getElementById('dr-size-v');
    const p = getParams(state.tool === 'eraser' ? 'eraser' : 'brush');
    if (szBtn) szBtn.textContent = Math.round(p.size) + 'px';
    const dot = document.getElementById('dr-size-dot');
    if (dot) {
      const d = clamp(Math.round(Math.sqrt(p.size) * 2.1), 4, 18);
      dot.style.width = d + 'px';
      dot.style.height = d + 'px';
    }
    const swap = document.getElementById('dr-swap');
    if (swap) swap.classList.toggle('on', state.tool === 'eraser');
    const sym = document.getElementById('dr-sym');
    if (sym) sym.classList.toggle('on', state.symmetry !== 'off');
    const mir = document.getElementById('dr-mir');
    if (mir) mir.classList.toggle('on', !!state.mirrorView);
    const rail = document.getElementById('draw-rail');
    if (rail) rail.hidden = cfg.drawMode === 0 || !!window.__SMM_VM || !!E;
    if (typeof window.syncRail === 'function') {
      // Avoid recursive loop — highlight dock buttons directly
      document.querySelectorAll('#tdock button[data-rt]').forEach(b => {
        if (state.tool) b.classList.toggle('on', b.dataset.rt === state.tool);
      });
    }
  }

  function bindDrawRail() {
    const col = document.getElementById('dr-col');
    if (col) col.onclick = () => pickColor(1);
    const sz = document.getElementById('dr-size');
    if (sz) sz.onclick = () => openPanel(state.tool === 'eraser' ? 'eraser' : 'brush');
    const swap = document.getElementById('dr-swap');
    if (swap) swap.onclick = () => {
      const next = state.tool === 'eraser' ? 'brush' : 'eraser';
      setRailTool(next);
    };
    const sym = document.getElementById('dr-sym');
    if (sym) sym.onclick = () => {
      const order = ['off', 'v', 'h', 'both'];
      state.symmetry = order[(order.indexOf(state.symmetry) + 1) % order.length];
      syncRailUI();
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      const lbl = { off: 'Symmetry off', v: 'Vertical symmetry', h: 'Horizontal symmetry', both: 'Quad symmetry' }[state.symmetry];
      toast(lbl);
    };
    const mir = document.getElementById('dr-mir');
    if (mir) mir.onclick = () => {
      state.mirrorView = !state.mirrorView;
      applyMirrorCss();
      syncRailUI();
      toast(state.mirrorView ? 'Mirrored view on' : 'Mirrored view off');
    };
  }

  // ---- 7-Tab Brush & Eraser Studio Panel (#brush-panel) ----
  const _pvTmp = document.createElement('canvas');
  const _pvTmpG = _pvTmp.getContext('2d');
  const _pvCache = new Map();
  let _pvBatchRaf = 0;
  let _mainPvRaf = 0;
  function cancelPreviewBatch() {
    if (_pvBatchRaf) { cancelAnimationFrame(_pvBatchRaf); _pvBatchRaf = 0; }
  }
  function drawSCurvePreview(canvas, presetObj, color, useCache = false) {
    const w = canvas.width, h = canvas.height;
    const g = canvas.getContext('2d');
    g.clearRect(0, 0, w, h);
    const id = presetObj.id || presetObj._id || '';
    const cacheKey = useCache && id ? `${id}|${color}|${w}x${h}|${overrideRev.get(id) || 0}|${presetObj._cRev || 0}` : '';
    if (cacheKey && _pvCache.has(cacheKey)) {
      g.drawImage(_pvCache.get(cacheKey), 0, 0);
      return;
    }
    const p = { ...BASE_PARAMS, ...presetObj, ...(overrides[id] || {}) };
    p._kind = presetObj.kind || (id.startsWith('er_') ? 'eraser' : 'brush');
    const maxPreviewSz = h * 0.42;
    const pp = { ...p, size: clamp(p.size * (h / 76), 2, maxPreviewSz), _kind: 'brush' };
    const pts = [];
    const N = 34;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const x = w * (0.08 + u * 0.84);
      const y = h * (0.52 - Math.sin(u * Math.PI * 2 - 0.15) * 0.24);
      const pr = Math.sin(u * Math.PI);
      pts.push({ x, y, pr: clamp(0.15 + pr * 0.85, 0.05, 1), v: 0.4, fm: 1, fo: 1 });
    }
    if (_pvTmp.width !== w || _pvTmp.height !== h) { _pvTmp.width = w; _pvTmp.height = h; }
    _pvTmpG.clearRect(0, 0, w, h);
    renderFullStroke(_pvTmpG, pp, pts, w, h, color, 'off');
    g.globalAlpha = clamp((p.opacity ?? 100) / 100, 0.12, 1);
    g.drawImage(_pvTmp, 0, 0);
    g.globalAlpha = 1;
    if (cacheKey) {
      const snapC = document.createElement('canvas');
      snapC.width = w; snapC.height = h;
      snapC.getContext('2d').drawImage(canvas, 0, 0);
      if (_pvCache.size >= 96) _pvCache.delete(_pvCache.keys().next().value);
      _pvCache.set(cacheKey, snapC);
    }
  }

  function renderPanelPreview() {
    if (_mainPvRaf) { cancelAnimationFrame(_mainPvRaf); _mainPvRaf = 0; }
    const pv = document.getElementById('bp-pv');
    if (!pv) return;
    const p = getParams(state.panelFor);
    const isLight = document.documentElement.dataset.theme === 'light';
    const col = state.panelFor === 'eraser' ? (isLight ? '#4b5563' : '#d4d4d8') : (state.color || '#111114');
    drawSCurvePreview(pv, p, col, false);
    const nm = document.getElementById('bp-pv-name');
    if (nm) nm.textContent = _t(p.name);
  }
  function schedulePanelPreview() {
    if (_mainPvRaf) return;
    _mainPvRaf = requestAnimationFrame(() => {
      _mainPvRaf = 0;
      if (state.panelOpen) renderPanelPreview();
    });
  }

  function sliderRow(key, label, min, max, step, val, unit = '') {
    const fmt = step < 1 ? Number(val).toFixed(1) : String(Math.round(val));
    return `<div class="bp-srow">` +
      `<div class="bp-shead"><span>${esc(_t(label))}</span><b data-bv="${key}">${fmt}${unit}</b></div>` +
      `<div class="bp-sctrl">` +
        `<button type="button" class="bp-step" data-bs="${key}" data-d="${-step}" aria-label="${esc(_t('Decrease'))}">−</button>` +
        `<input type="range" data-br="${key}" min="${min}" max="${max}" step="${step}" value="${val}">` +
        `<button type="button" class="bp-step" data-bs="${key}" data-d="${step}" aria-label="${esc(_t('Increase'))}">+</button>` +
      `</div></div>`;
  }

  function toggleRow(key, label, val) {
    return `<label class="bp-trow"><span>${esc(_t(label))}</span><input type="checkbox" class="sw" data-bt="${key}"${val ? ' checked' : ''}></label>`;
  }

  function renderEditTabBody() {
    const p = getParams(state.panelFor);
    const t = state.panelEditTab;
    const isEr = state.panelFor === 'eraser';
    if (t === 'basic') {
      return sliderRow('size', 'Thickness', 1, 500, 1, p.size, ' px') +
        sliderRow('opacity', 'Opacity', 1, 100, 1, p.opacity, '%') +
        sliderRow('minSize', 'Min thickness', 0, 100, 1, p.minSize, '%') +
        sliderRow('minOpacity', 'Min opacity', 0, 100, 1, p.minOpacity, '%') +
        sliderRow('hardness', 'Hardness', 0, 100, 1, p.hardness, '%') +
        sliderRow('spacing', 'Spacing', 4, 250, 1, p.spacing, '%') +
        sliderRow('spacingJitter', 'Spacing jitter', 0, 100, 1, p.spacingJitter || 0, '%') +
        sliderRow('flow', 'Flow', 5, 100, 1, p.flow, '%');
    }
    if (t === 'fade') {
      return toggleRow('forceFade', 'Force fade', !!p.forceFade) +
        `<div class="bp-trow"><span>${esc(_t('Fade shape'))}</span><div class="set-seg">` +
          [['linear', 'Linear'], ['smooth', 'Smooth'], ['sharp', 'Sharp']].map(([k, l]) =>
            `<button type="button" class="${(p.fadeShape || 'linear') === k ? 'on' : ''}" data-fshape="${k}">${esc(_t(l))}</button>`
          ).join('') +
        `</div></div>` +
        sliderRow('startSize', 'Start thickness', 0, 100, 1, p.startSize, '%') +
        sliderRow('endSize', 'End thickness', 0, 100, 1, p.endSize, '%') +
        sliderRow('fadeIn', 'Length of start', 0, 50, 1, p.fadeIn, '%') +
        sliderRow('fadeOut', 'Length of end', 0, 50, 1, p.fadeOut, '%') +
        sliderRow('startOp', 'Start opacity', 0, 100, 1, p.startOp, '%') +
        sliderRow('endOp', 'End opacity', 0, 100, 1, p.endOp, '%') +
        sliderRow('blur', 'Blur amount', 0, 100, 1, p.blur, '%');
    }
    if (t === 'shape') {
      return `<div class="bp-sec">${esc(_t('Brush pattern'))}</div>` +
        `<div class="bp-tips">` +
          TIPS.map(tp => `<button type="button" class="bp-tip${p.tip === tp ? ' on' : ''}" data-tip="${tp}">${esc(_t(tp[0].toUpperCase() + tp.slice(1)))}</button>`).join('') +
          `<button type="button" class="bp-tip${p.tip === 'custom' ? ' on' : ''}" id="bp-tip-up">+ ${esc(_t('Custom PNG'))}</button>` +
        `</div>` +
        sliderRow('roundness', 'Roundness', 10, 100, 1, p.roundness, '%') +
        sliderRow('jitterRoundness', 'Roundness jitter', 0, 100, 1, p.jitterRoundness || 0, '%') +
        sliderRow('angle', 'Angle', -180, 180, 1, p.angle, '°') +
        toggleRow('followAngle', 'Follow stroke angle', !!p.followAngle) +
        toggleRow('invertTip', 'Invert pattern', !!p.invertTip) +
        toggleRow('flipTipX', 'Flip tip horizontally', !!p.flipTipX) +
        toggleRow('flipTipY', 'Flip tip vertically', !!p.flipTipY) +
        toggleRow('randFlipX', 'Random flip X', !!p.randFlipX) +
        toggleRow('randFlipY', 'Random flip Y', !!p.randFlipY);
    }
    if (t === 'jitter') {
      return sliderRow('scatter', 'Position jitter', 0, 250, 1, p.scatter, '%') +
        sliderRow('scatterAlong', 'Scatter along stroke', 0, 200, 1, p.scatterAlong || 0, '%') +
        sliderRow('jitterSize', 'Thickness jitter', 0, 100, 1, p.jitterSize, '%') +
        sliderRow('jitterOp', 'Opacity jitter', 0, 100, 1, p.jitterOp, '%') +
        sliderRow('jitterAngle', 'Angle jitter', 0, 100, 1, p.jitterAngle, '%') +
        (!isEr ? (
          sliderRow('jitterHue', 'Hue jitter', 0, 100, 1, p.jitterHue, '%') +
          sliderRow('jitterSat', 'Saturation jitter', 0, 100, 1, p.jitterSat, '%') +
          sliderRow('jitterLum', 'Brightness jitter', 0, 100, 1, p.jitterLum, '%')
        ) : '') +
        sliderRow('count', 'Stamps per point', 1, 8, 1, p.count, '');
    }
    if (t === 'type') {
      const types = isEr
        ? [['normal', 'Normal'], ['bristle', 'Bristle'], ['pixel', 'Pixel']]
        : [['normal', 'Normal'], ['bristle', 'Bristle'], ['watercolor', 'Watercolor'], ['oil', 'Oil'], ['neon', 'Neon'], ['marker', 'Marker'], ['smudge', 'Smudge'], ['pixel', 'Pixel']];
      const duals = [['none', 'None'], ['grain', 'Grain'], ['spray', 'Spray'], ['dot4', 'Dots'], ['halftone', 'Halftone'], ['noise', 'Noise'], ['star', 'Star']];
      const blends = [['source-over', 'Normal'], ['multiply', 'Multiply'], ['screen', 'Screen'], ['overlay', 'Overlay'], ['darken', 'Darken'], ['lighten', 'Lighten'], ['lighter', 'Add'], ['color-dodge', 'Color Dodge'], ['color-burn', 'Color Burn'], ['hard-light', 'Hard Light'], ['soft-light', 'Soft Light'], ['difference', 'Difference']];
      return `<div class="bp-sec">${esc(_t('Brush type'))}</div>` +
        `<div class="bp-tips">${types.map(([k, lbl]) => `<button type="button" class="bp-tip${p.type === k ? ' on' : ''}" data-btype="${k}">${esc(_t(lbl))}</button>`).join('')}</div>` +
        ((p.type === 'bristle' || p.type === 'oil' || p.tip === 'bristle') ? (
          sliderRow('bristleCount', 'Bristle count', 2, 14, 1, p.bristleCount || 6, '') +
          sliderRow('bristleGap', 'Bristle gap', 5, 90, 1, p.bristleGap || 35, '%')
        ) : '') +
        (p.type === 'watercolor' ? sliderRow('watercolorEdge', 'Edge pigment', 0, 100, 1, p.watercolorEdge ?? 45, '%') : '') +
        ((p.type === 'oil' || p.type === 'smudge' || p.type === 'watercolor') ? sliderRow('wetMix', 'Wet mix', 0, 100, 1, p.wetMix || 0, '%') : '') +
        (p.type === 'neon' ? sliderRow('neonGlow', 'Glow strength', 10, 150, 5, p.neonGlow ?? 55, '%') : '') +
        `<div class="bp-sec">${esc(_t('Dual brush'))}</div>` +
        `<div class="bp-tips">${duals.map(([k, lbl]) => `<button type="button" class="bp-tip${(p.dualBrush || 'none') === k ? ' on' : ''}" data-bdual="${k}">${esc(_t(lbl))}</button>`).join('')}</div>` +
        ((p.dualBrush && p.dualBrush !== 'none') ? (
          sliderRow('dualScale', 'Dual scale', 25, 250, 5, p.dualScale || 80, '%') +
          sliderRow('dualOp', 'Dual strength', 5, 95, 1, p.dualOp || 55, '%')
        ) : '') +
        `<div class="bp-sec">${esc(_t('Texture'))}</div>` +
        `<div class="bp-tips">` +
          TEXTURES.map(([k, lbl]) => `<button type="button" class="bp-tip${p.texture === k ? ' on' : ''}" data-btex="${k}">${esc(_t(lbl))}</button>`).join('') +
          `<button type="button" class="bp-tip${p.texture === 'custom' ? ' on' : ''}" id="bp-tex-up">+ ${esc(_t('Custom PNG'))}</button>` +
        `</div>` +
        sliderRow('texDepth', 'Texture depth', 0, 100, 1, p.texDepth, '%') +
        sliderRow('texScale', 'Texture scale', 30, 300, 5, p.texScale, '%') +
        (!isEr ? `<label class="bp-trow"><span>${esc(_t('Stroke blend'))}</span><select id="bp-blend">${blends.map(([k, l]) => `<option value="${k}"${(p.blend || 'source-over') === k ? ' selected' : ''}>${esc(_t(l))}</option>`).join('')}</select></label>` : '') +
        toggleRow('crisp', 'Crisp pixel edge', !!p.crisp);
    }
    if (t === 'dyn') {
      return toggleRow('pressSize', 'Pressure changes thickness', !!p.pressSize) +
        toggleRow('pressOp', 'Pressure changes opacity', !!p.pressOp) +
        toggleRow('pressFlow', 'Pressure changes flow', !!p.pressFlow) +
        toggleRow('pressHard', 'Pressure changes hardness', !!p.pressHard) +
        sliderRow('velSize', 'Speed to thickness', -100, 100, 5, p.velSize, '%') +
        sliderRow('velOp', 'Speed to opacity', -100, 100, 5, p.velOp, '%') +
        toggleRow('tiltAngle', 'Stylus tilt angle', !!p.tiltAngle) +
        toggleRow('tiltSize', 'Stylus tilt thickness', !!p.tiltSize);
    }
    // Settings tab
    const ext = isEr ? '.tooneraser' : '.toonblush';
    return sliderRow('stab', 'Stabilizer', 0, 20, 1, p.stab, '') +
      `<div class="bp-trow"><span>${esc(_t('Stabilizer method'))}</span><div class="set-seg">` +
        `<button type="button" class="${p.stabMode === 'rt' ? 'on' : ''}" data-smode="rt">${esc(_t('Real time'))}</button>` +
        `<button type="button" class="${p.stabMode === 'rope' ? 'on' : ''}" data-smode="rope">${esc(_t('Rope'))}</button>` +
        `<button type="button" class="${p.stabMode === 'after' ? 'on' : ''}" data-smode="after">${esc(_t('After'))}</button>` +
      `</div></div>` +
      (p.stabMode === 'rope' ? sliderRow('ropeLen', 'Rope length', 6, 120, 2, p.ropeLen || 28, ' px') : '') +
      toggleRow('quickShape', 'Hold to snap shape', !!p.quickShape) +
      `<div class="bp-trow"><span>${esc(_t('Symmetry'))}</span><div class="set-seg">` +
        [['off', 'Off'], ['v', 'V'], ['h', 'H'], ['both', '4×']].map(([k, l]) =>
          `<button type="button" class="${state.symmetry === k ? 'on' : ''}" data-bsym="${k}">${esc(_t(l))}</button>`
        ).join('') +
      `</div></div>` +
      `<div class="bp-acts">` +
        `<button type="button" class="btn-soft" id="bp-save-cust">+ ${esc(_t('Save as custom'))}</button>` +
        `<button type="button" class="btn-soft" id="bp-exp-btn">${esc(_t('Export'))} ${ext}</button>` +
        `<button type="button" class="btn-soft" id="bp-imp-btn">${esc(_t('Import'))}</button>` +
        `<button type="button" class="btn-ghost danger-txt" id="bp-reset">${esc(_t('Reset brush'))}</button>` +
      `</div>`;
  }

  function renderBrushListItems(host, kind, activeId) {
    cancelPreviewBatch();
    const listEl = host.querySelector('#bp-list');
    if (!listEl) return;
    const q = state.panelQuery.trim().toLowerCase();
    const all = allPresets(kind);
    let list = [];
    if (state.panelListTab === 'fav') list = all.filter(b => favIds.includes(b.id));
    else if (state.panelListTab === 'custom') list = customBrushes.filter(b => (b.kind || 'brush') === kind);
    else if (state.panelListTab === 'history') list = historyIds.map(id => all.find(b => b.id === id)).filter(Boolean);
    else list = kind === 'eraser' ? PRESETS_ERASER : PRESETS_BRUSH;
    if (q) list = all.filter(b => b.name.toLowerCase().includes(q) || _t(b.name).toLowerCase().includes(q));

    listEl.innerHTML = list.length ? list.map(b => {
      const active = b.id === activeId;
      const isCust = b.id.startsWith('cust_');
      const isFav = favIds.includes(b.id);
      return `<div class="bp-row${active ? ' on' : ''}" data-bid="${esc(b.id)}">` +
        `<div class="bp-row-l"><span class="bp-rname">${esc(isCust ? b.name : _t(b.name))}</span><canvas class="bp-rcan" width="240" height="44" data-bpc="${esc(b.id)}"></canvas></div>` +
        `<div class="bp-row-r">` +
          `<button type="button" class="ibtn sm bp-fav${isFav ? ' on' : ''}" data-bfav="${esc(b.id)}" aria-label="${esc(_t('Favorite'))}" data-ic="star"></button>` +
          (isCust ? `<button type="button" class="ibtn sm" data-bren="${esc(b.id)}" aria-label="${esc(_t('Rename'))}" data-ic="edit"></button>` : '') +
          `<button type="button" class="ibtn sm" data-bexp="${esc(b.id)}" aria-label="${esc(_t('Export'))}" data-ic="download"></button>` +
          (isCust ? `<button type="button" class="ibtn sm danger" data-bdel="${esc(b.id)}" aria-label="${esc(_t('Delete'))}" data-ic="trash"></button>` : `<button type="button" class="ibtn sm" data-bdup="${esc(b.id)}" aria-label="${esc(_t('Duplicate'))}" data-ic="copy"></button>`) +
          `<button type="button" class="ibtn sm" data-bedit="${esc(b.id)}" aria-label="${esc(_t('Customize'))}" data-ic="caretright"></button>` +
        `</div></div>`;
    }).join('') : `<p class="empty-note">${esc(_t('No brushes yet. Customize any brush and tap Save as custom.'))}</p>`;

    renderIcons(listEl);

    const byId = new Map(all.map(b => [b.id, b]));
    const isLight = document.documentElement.dataset.theme === 'light';
    const col = isLight ? '#141416' : '#f4f4f6';
    const cans = [...listEl.querySelectorAll('canvas[data-bpc]')];
    let idx = 0;
    const step = () => {
      _pvBatchRaf = 0;
      if (!state.panelOpen || state.panelView !== 'list') return;
      let drawn = 0;
      while (idx < cans.length && drawn < 5) {
        const c = cans[idx++];
        const b = byId.get(c.dataset.bpc);
        if (!b) continue;
        const ck = `${b.id}|${col}|${c.width}x${c.height}|${overrideRev.get(b.id) || 0}|${b._cRev || 0}`;
        const hit = _pvCache.has(ck);
        drawSCurvePreview(c, b, col, true);
        if (!hit) drawn++;
      }
      if (idx < cans.length) _pvBatchRaf = requestAnimationFrame(step);
    };
    step();

    listEl.onclick = e => {
      const favBtn = e.target.closest('[data-bfav]');
      if (favBtn) {
        e.stopPropagation();
        toggleFav(favBtn.dataset.bfav);
        if (state.panelListTab === 'fav') renderBrushListItems(host, kind, getParams(kind)._id);
        else favBtn.classList.toggle('on', favIds.includes(favBtn.dataset.bfav));
        return;
      }
      const expBtn = e.target.closest('[data-bexp]');
      if (expBtn) {
        e.stopPropagation();
        const obj = findPreset(expBtn.dataset.bexp, kind);
        if (obj) exportActiveBrush({ ...BASE_PARAMS, ...obj, ...(overrides[obj.id] || {}) }, kind);
        return;
      }
      const dupBtn = e.target.closest('[data-bdup]');
      if (dupBtn) {
        e.stopPropagation();
        const obj = findPreset(dupBtn.dataset.bdup, kind);
        if (obj) saveCurrentAsCustom({ ...BASE_PARAMS, ...obj, ...(overrides[obj.id] || {}) });
        return;
      }
      const renBtn = e.target.closest('[data-bren]');
      if (renBtn) {
        e.stopPropagation();
        const obj = customBrushes.find(x => x.id === renBtn.dataset.bren);
        if (!obj) return;
        if (typeof window.openRn === 'function') {
          window.openRn('custom', -1, nv => {
            const nm = String(nv || '').trim().slice(0, 60);
            if (nm) { obj.name = nm; obj._cRev = (obj._cRev || 0) + 1; saveStore(); renderBrushListItems(host, kind, getParams(kind)._id); }
          }, _t('Rename brush'), obj.name);
        }
        return;
      }
      const editBtn = e.target.closest('[data-bedit]');
      if (editBtn) {
        e.stopPropagation();
        const id = editBtn.dataset.bedit;
        if (kind === 'eraser') state.eraserId = id; else state.brushId = id;
        state.panelView = 'edit';
        renderPanel();
        return;
      }
      const delBtn = e.target.closest('[data-bdel]');
      if (delBtn) {
        e.stopPropagation();
        const id = delBtn.dataset.bdel;
        customBrushes = customBrushes.filter(x => x.id !== id);
        delete overrides[id];
        favIds = favIds.filter(x => x !== id);
        if (state.brushId === id) state.brushId = 'dip_hard';
        if (state.eraserId === id) state.eraserId = 'er_hard';
        saveStore();
        syncRailUI();
        renderPanel();
        toast('Brush deleted');
        return;
      }
      const row = e.target.closest('.bp-row[data-bid]');
      if (!row) return;
      const id = row.dataset.bid;
      if (kind === 'eraser') state.eraserId = id; else state.brushId = id;
      pushHistory(id);
      syncRailUI();
      const np = getParams(kind);
      host.querySelectorAll('input[data-br="size"]').forEach(el => { el.value = String(np.size); });
      host.querySelectorAll('b[data-bv="size"]').forEach(el => { el.textContent = Math.round(np.size) + ' px'; });
      host.querySelectorAll('input[data-br="opacity"]').forEach(el => { el.value = String(np.opacity); });
      host.querySelectorAll('b[data-bv="opacity"]').forEach(el => { el.textContent = Math.round(np.opacity) + '%'; });
      renderPanelPreview();
      if (state.panelListTab === 'history') renderBrushListItems(host, kind, id);
      else listEl.querySelectorAll('.bp-row[data-bid]').forEach(r => r.classList.toggle('on', r.dataset.bid === id));
    };
  }

  function renderPanel() {
    const host = document.getElementById('brush-panel');
    if (!host) return;
    host.classList.toggle('off', !state.panelOpen);
    if (!state.panelOpen) { cancelPreviewBatch(); return; }
    if (!host.hasAttribute('data-notr')) host.setAttribute('data-notr', '');

    const kind = state.panelFor;
    const p = getParams(kind);
    const title = kind === 'eraser' ? _t('Eraser') : _t('Brush');
    const isEdit = state.panelView === 'edit';

    let bodyHtml = '';
    if (!isEdit) {
      bodyHtml =
        `<div class="bp-ltabs">` +
          `<button type="button" class="${state.panelListTab === 'basic' ? 'on' : ''}" data-plt="basic">${esc(_t('Basic'))}</button>` +
          `<button type="button" class="${state.panelListTab === 'fav' ? 'on' : ''}" data-plt="fav">${esc(_t('Favorites'))}</button>` +
          `<button type="button" class="${state.panelListTab === 'custom' ? 'on' : ''}" data-plt="custom">${esc(_t('Custom'))}</button>` +
          `<button type="button" class="${state.panelListTab === 'history' ? 'on' : ''}" data-plt="history">${esc(_t('History'))}</button>` +
        `</div>` +
        `<div class="bp-search"><input type="search" id="bp-q" placeholder="${esc(_t('Search brushes...'))}" value="${esc(state.panelQuery)}"></div>` +
        `<div class="bp-list" id="bp-list"></div>`;
    } else {
      bodyHtml =
        `<div class="bp-etabs" role="tablist">` +
          TABS.map(tb => `<button type="button" role="tab" class="${state.panelEditTab === tb.id ? 'on' : ''}" data-pet="${tb.id}"><span data-ic="${tb.ic}"></span><em>${esc(_t(tb.label))}</em></button>`).join('') +
        `</div>` +
        `<div class="bp-ebody" id="bp-ebody">${renderEditTabBody()}</div>`;
    }

    host.innerHTML =
      `<div class="bp-sheet">` +
        `<div class="bp-head">` +
          (isEdit ? `<button type="button" class="ibtn sm" id="bp-back" aria-label="${esc(_t('Back'))}" data-ic="back"></button>` : `<span class="bp-sp"></span>`) +
          `<h3>${esc(title)}</h3>` +
          `<div class="bp-head-r">` +
            (!isEdit ? `<button type="button" class="ibtn sm" id="bp-imp" aria-label="${esc(_t('Import'))}" title="${esc(_t('Import'))} (.toonblush / .tooneraser)" data-ic="upload"></button>` : `<button type="button" class="ibtn sm" id="bp-exp-hd" aria-label="${esc(_t('Export'))}" data-ic="download"></button>`) +
            (!isEdit ? `<button type="button" class="ibtn sm" id="bp-add" aria-label="${esc(_t('New custom brush'))}" title="${esc(_t('New custom brush'))}" data-ic="plus"></button>` : '') +
            `<button type="button" class="ibtn sm" id="bp-x" aria-label="${esc(_t('Close'))}" data-ic="x"></button>` +
          `</div>` +
        `</div>` +
        `<div class="bp-pv-wrap">` +
          `<canvas id="bp-pv" width="420" height="84"></canvas>` +
          `<span class="bp-pv-name" id="bp-pv-name">${esc(_t(p.name))}</span>` +
        `</div>` +
        bodyHtml +
        `<div class="bp-foot">` +
          sliderRow('size', 'Thickness', 1, 500, 1, p.size, ' px') +
          sliderRow('opacity', 'Opacity', 1, 100, 1, p.opacity, '%') +
        `</div>` +
      `</div>`;

    renderIcons(host);
    renderPanelPreview();

    if (!isEdit) {
      renderBrushListItems(host, kind, p._id);
      const qInp = document.getElementById('bp-q');
      if (qInp) qInp.oninput = e => {
        state.panelQuery = e.target.value;
        renderBrushListItems(host, kind, getParams(kind)._id);
      };
      host.querySelectorAll('[data-plt]').forEach(b => {
        b.onclick = () => {
          state.panelListTab = b.dataset.plt;
          host.querySelectorAll('[data-plt]').forEach(x => x.classList.toggle('on', x.dataset.plt === state.panelListTab));
          renderBrushListItems(host, kind, getParams(kind)._id);
        };
      });
      const addB = document.getElementById('bp-add');
      if (addB) addB.onclick = () => saveCurrentAsCustom();
      const impB = document.getElementById('bp-imp');
      if (impB) impB.onclick = () => document.getElementById('brfi')?.click();
    } else {
      document.getElementById('bp-back').onclick = () => { state.panelView = 'list'; renderPanel(); };
      const expHd = document.getElementById('bp-exp-hd');
      if (expHd) expHd.onclick = () => exportActiveBrush(getParams(kind), kind);
      host.querySelectorAll('[data-pet]').forEach(b => { b.onclick = () => { state.panelEditTab = b.dataset.pet; renderPanel(); }; });
      host.querySelectorAll('[data-fshape]').forEach(b => { b.onclick = () => { setParam(kind, 'fadeShape', b.dataset.fshape); renderPanel(); }; });
      host.querySelectorAll('[data-tip]').forEach(b => { b.onclick = () => { setParam(kind, 'tip', b.dataset.tip); renderPanel(); }; });
      host.querySelectorAll('[data-bdual]').forEach(b => { b.onclick = () => { setParam(kind, 'dualBrush', b.dataset.bdual); renderPanel(); }; });
      host.querySelectorAll('[data-btype]').forEach(b => {
        b.onclick = () => {
          const v = b.dataset.btype;
          setParam(kind, 'type', v);
          if (v === 'pixel') { setParam(kind, 'crisp', true); setParam(kind, 'tip', 'square'); }
          else setParam(kind, 'crisp', false);
          renderPanel();
        };
      });
      host.querySelectorAll('[data-btex]').forEach(b => { b.onclick = () => { setParam(kind, 'texture', b.dataset.btex); renderPanel(); }; });
      const blendSel = document.getElementById('bp-blend');
      if (blendSel) blendSel.onchange = e => { setParam(kind, 'blend', e.target.value); };
      host.querySelectorAll('[data-smode]').forEach(b => { b.onclick = () => { setParam(kind, 'stabMode', b.dataset.smode); renderPanel(); }; });
      host.querySelectorAll('[data-bsym]').forEach(b => {
        b.onclick = () => {
          state.symmetry = b.dataset.bsym;
          syncRailUI();
          if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
          renderPanel();
        };
      });
      const upTip = document.getElementById('bp-tip-up');
      if (upTip) upTip.onclick = () => document.getElementById('tipfi')?.click();
      const upTex = document.getElementById('bp-tex-up');
      if (upTex) upTex.onclick = () => document.getElementById('texfi')?.click();
      const sc = document.getElementById('bp-save-cust');
      if (sc) sc.onclick = () => saveCurrentAsCustom();
      const eb = document.getElementById('bp-exp-btn');
      if (eb) eb.onclick = () => exportActiveBrush(getParams(kind), kind);
      const ib = document.getElementById('bp-imp-btn');
      if (ib) ib.onclick = () => document.getElementById('brfi')?.click();
      const rst = document.getElementById('bp-reset');
      if (rst) rst.onclick = () => { resetPreset(kind); syncRailUI(); renderPanel(); toast('Brush reset'); };
    }

    // Bind sliders, steppers & toggles (both body & footer, staying in sync)
    const applySliderVal = (key, rawVal, unit) => {
      const inp = host.querySelector(`input[data-br="${key}"]`);
      const min = inp ? +inp.min : 0, max = inp ? +inp.max : 100;
      const step = inp ? (+inp.step || 1) : 1;
      const v = clamp(Number(rawVal), min, max);
      setParam(kind, key, v);
      host.querySelectorAll(`input[data-br="${key}"]`).forEach(el => { el.value = String(v); });
      const fmt = step < 1 ? v.toFixed(1) : String(Math.round(v));
      host.querySelectorAll(`b[data-bv="${key}"]`).forEach(el => { el.textContent = fmt + unit; });
      schedulePanelPreview();
      if (key === 'size' || key === 'opacity') syncRailUI();
    };
    host.querySelectorAll('input[data-br]').forEach(inp => {
      const key = inp.dataset.br;
      const lbl = host.querySelector(`b[data-bv="${key}"]`);
      const unit = lbl ? (lbl.textContent.replace(/^-?[\d.]+/, '')) : '';
      inp.oninput = () => applySliderVal(key, inp.value, unit);
    });
    host.querySelectorAll('button[data-bs]').forEach(btn => {
      btn.onclick = () => {
        const key = btn.dataset.bs;
        const d = +btn.dataset.d || 1;
        const curV = Number(getParams(kind)[key]) || 0;
        const lbl = host.querySelector(`b[data-bv="${key}"]`);
        const unit = lbl ? (lbl.textContent.replace(/^-?[\d.]+/, '')) : '';
        applySliderVal(key, curV + d, unit);
      };
    });
    host.querySelectorAll('input[data-bt]').forEach(cb => {
      cb.onchange = () => { setParam(kind, cb.dataset.bt, !!cb.checked); renderPanelPreview(); };
    });

    document.getElementById('bp-x').onclick = () => setPanelOpen(false);
    host.onclick = e => { if (e.target === host) setPanelOpen(false); };
  }

  function saveCurrentAsCustom(sourceObj) {
    const kind = state.panelFor;
    const p = sourceObj || getParams(kind);
    const id = 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
    const baseName = String(p.name || (kind === 'eraser' ? 'Eraser' : 'Brush')).replace(/\s*\(\d+\)$/, '');
    const name = `${baseName} (${customBrushes.length + 1})`;
    const copy = { ...p, id, name, kind };
    delete copy._kind; delete copy._id;
    customBrushes.unshift(copy);
    if (customBrushes.length > 80) customBrushes.pop();
    if (kind === 'eraser') state.eraserId = id; else state.brushId = id;
    saveStore();
    state.panelListTab = 'custom';
    renderPanel();
    toast('Saved to Custom brushes');
  }

  async function exportActiveBrush(brushObj, kind) {
    const k = kind === 'eraser' ? 'eraser' : (brushObj && brushObj._kind === 'eraser' ? 'eraser' : state.panelFor);
    const obj = brushObj || getParams(k);
    const ext = k === 'eraser' ? '.tooneraser' : '.toonblush';
    const rawName = String(obj.name || (k === 'eraser' ? 'eraser' : 'brush')).replace(/[^\w\- ]+/g, '').trim() || 'brush';
    const fname = rawName + ext;
    try {
      const json = window.TFStorage && window.TFStorage.serializeBrushFile
        ? window.TFStorage.serializeBrushFile(obj, k)
        : JSON.stringify({ format: 'toon-forge-brush', kind: k, v: 1, brush: obj });
      if (window.TFStorage && window.TFStorage.saveFile) {
        await window.TFStorage.saveFile(fname, new Blob([json], { type: 'application/json' }), 'brush');
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
        a.download = fname; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      }
      toast(_t('Exported') + ': ' + fname);
    } catch (err) {
      toast((err && err.message) || 'Export failed');
    }
  }

  async function importBrushFile(file) {
    if (!file) return;
    const nm = String(file.name || '').toLowerCase();
    if (!/\.(toonblush|tooneraser|toonbrush)$/.test(nm)) {
      return toast('Use a .toonblush or .tooneraser file');
    }
    if (file.size > 2 * 1024 * 1024) return toast('Brush file is too large (max 2 MB)');
    try {
      const text = await file.text();
      const fallbackKind = nm.endsWith('.tooneraser') ? 'eraser' : 'brush';
      const parsed = window.TFStorage && window.TFStorage.safeParseBrushFile
        ? window.TFStorage.safeParseBrushFile(text, fallbackKind)
        : { kind: fallbackKind, brush: JSON.parse(text) };
      const kind = parsed.kind === 'eraser' ? 'eraser' : 'brush';
      const id = 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
      const entry = { ...BASE_PARAMS, ...parsed.brush, id, kind };
      entry.name = String(entry.name || file.name.replace(/\.[^.]+$/, '') || 'Imported').slice(0, 60);
      delete entry._kind; delete entry._id;
      customBrushes.unshift(entry);
      if (customBrushes.length > 80) customBrushes.pop();
      if (kind === 'eraser') state.eraserId = id; else state.brushId = id;
      state.panelFor = kind;
      state.panelListTab = 'custom';
      state.panelView = 'list';
      saveStore();
      syncRailUI();
      if (state.panelOpen) renderPanel();
      toast(_t('Imported') + ': ' + entry.name);
    } catch (err) {
      toast((err && err.message) || 'Invalid brush file');
    }
  }

  const brFi = document.getElementById('brfi');
  if (brFi) {
    brFi.onchange = e => {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      files.forEach(f => importBrushFile(f));
    };
  }

  // Custom brush tip PNG upload
  const tipFi = document.getElementById('tipfi');
  if (tipFi) {
    tipFi.onchange = e => {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f) return;
      if (f.size > MAX_TIP_BYTES) return toast('Image exceeds 10 MB limit');
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement('canvas');
          c.width = c.height = 128;
          const g = c.getContext('2d');
          const k = Math.min(128 / img.naturalWidth, 128 / img.naturalHeight);
          const dw = img.naturalWidth * k, dh = img.naturalHeight * k;
          g.drawImage(img, (128 - dw) / 2, (128 - dh) / 2, dw, dh);
          const url = c.toDataURL('image/png');
          setParam(state.panelFor, 'customTip', url);
          setParam(state.panelFor, 'tip', 'custom');
          customTipImgs.delete(url);
          getCustomTipImg(url);
          setTimeout(() => { renderPanel(); toast('Custom brush tip applied'); }, 40);
        };
        img.src = r.result;
      };
      r.readAsDataURL(f);
    };
  }

  // Custom brush texture PNG upload
  const texFi = document.getElementById('texfi');
  if (texFi) {
    texFi.onchange = e => {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f) return;
      if (f.size > MAX_TIP_BYTES) return toast('Image exceeds 10 MB limit');
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement('canvas');
          c.width = c.height = 256;
          const g = c.getContext('2d');
          g.drawImage(img, 0, 0, 256, 256);
          const url = c.toDataURL('image/png');
          setParam(state.panelFor, 'customTex', url);
          setParam(state.panelFor, 'texture', 'custom');
          customTexImgs.delete(url);
          getTextureTile('custom', url);
          setTimeout(() => { renderPanel(); toast('Custom texture applied'); }, 40);
        };
        img.src = r.result;
      };
      r.readAsDataURL(f);
    };
  }

  function openPanel(kind, openEdit = false) {
    if (cfg.drawMode === 0) return;
    state.panelFor = kind === 'eraser' ? 'eraser' : 'brush';
    state.panelView = openEdit ? 'edit' : 'list';
    state.panelOpen = true;
    renderPanel();
  }
  function setPanelOpen(on) {
    state.panelOpen = !!on;
    renderPanel();
  }

  // ---- Tool activation ----
  function setTool(nextTool) {
    if (floatBuf && nextTool !== 'dlasso') { commitFloatBuf(); movingFloat = false; }
    if (!nextTool || !DRAW_TOOLS.has(nextTool) || cfg.drawMode === 0) {
      state.tool = null;
      setPanelOpen(false);
      document.body.classList.remove('draw-active');
      syncSubBar();
      syncLassoBar();
      syncRailUI();
      if (typeof window.syncSelBar === 'function') window.syncSelBar();
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }
    if (nextTool === state.tool && (nextTool === 'brush' || nextTool === 'eraser')) {
      openPanel(nextTool);
      return;
    }
    if (nextTool === 'dropper' && state.tool && state.tool !== 'dropper') {
      tapPrevTool = state.tool;
    }
    state.tool = nextTool;
    if (nextTool !== 'dropper') state.lastDrawTool = nextTool;
    document.body.classList.add('draw-active');
    syncDrovSize();
    syncSubBar();
    syncLassoBar();
    syncRailUI();
    if (typeof window.syncSelBar === 'function') window.syncSelBar();
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }

  // ---- Public Raster Layer Operations (used by ibisPaint-style Layers right strip) ----
  function clearActiveLayer() {
    const info = ensureDrawLayer(false);
    if (!info) return toast('Select a drawing layer first');
    if (info.l.alphaLock) return toast('Alpha lock is on');
    const before = cloneCanvas(info.cel);
    if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
    const g = info.cel.getContext('2d');
    if (hasMask && maskCanvas) {
      g.save(); g.globalCompositeOperation = 'destination-out';
      try { g.setTransform(layerMat(info.l, t0()).inverse()); } catch (_) {}
      g.drawImage(maskCanvas, 0, 0); g.restore();
    } else {
      g.clearRect(0, 0, info.cel.width, info.cel.height);
    }
    markCelDirty(info);
    finishRasterEdit();
    toast('Layer cleared');
  }

  function fillActiveLayer() {
    const info = ensureDrawLayer(false);
    if (!info) return toast('Select a drawing layer first');
    const before = cloneCanvas(info.cel);
    if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
    const tmp = mkc(info.cel.width, info.cel.height);
    const tg = tmp.getContext('2d');
    tg.fillStyle = state.color;
    tg.fillRect(0, 0, tmp.width, tmp.height);
    applyMaskToCanvas(tmp, info);
    commitOverlayToCel(info, tmp, 1, false);
    finishRasterEdit();
    toast('Layer filled');
  }

  function selectLayerOpacity(idx = sel) {
    const l = layers[idx];
    if (!l || l.isNull) return toast('Select a layer first');
    const mc = ensureMaskCanvas();
    const mg = mc.getContext('2d');
    mg.setTransform(1, 0, 0, 1, 0, 0);
    mg.clearRect(0, 0, W, H);
    const prevBK = BK; BK = null;
    try { paintLayer(mg, l, t0()); } finally { BK = prevBK; }
    mg.globalCompositeOperation = 'source-in';
    mg.fillStyle = '#ffffff';
    mg.fillRect(0, 0, W, H);
    mg.globalCompositeOperation = 'source-over';
    maskPoly = null;
    hasMask = checkMaskNonEmpty();
    syncLassoBar();
    if (typeof window.renderLayersList === 'function') window.renderLayersList();
    if (hasMask) { startAnts(); toast('Selected layer opacity'); }
    else toast('Layer is empty');
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }

  function rasterizeLayer(idx = sel) {
    const l = layers[idx];
    if (!l || l.isNull) return null;
    if (l.draw) return l;
    if (typeof snap === 'function') snap(0);
    const out = mkc(W, H);
    const og = out.getContext('2d');
    const prevBK = BK; BK = null;
    try { paintLayer(og, l, t0()); } finally { BK = prevBK; }
    out._dirty = 1;
    const s = { name: l.n, w: W, h: H, draw: 1, fr: [out], th: '', createdAt: Date.now() };
    refreshSymThumb(s, out);
    syms.push(s);
    const si = syms.length - 1;
    const f = [];
    for (let i = 0; i < frames; i++) f.push({ ...D(), x: W / 2, y: H / 2, v: 1, sf: 0, ...(i > 0 ? { nk: true } : {}) });
    l.s = si; l.draw = 1; l.lp = 'SF'; l.o = 0; l.f = f;
    delete l.shape; delete l.border; delete l.shadow; delete l.fill; delete l.effects;
    if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
    sg(); ui();
    toast('Layer rasterized');
    return l;
  }

  function convertLayerToPart(idx = sel) {
    const l = layers[idx];
    if (!l || l.isNull) return toast('Select a layer first');
    const tmp = mkc(W, H);
    const tg = tmp.getContext('2d');
    const prevBK = BK; BK = null;
    try { paintLayer(tg, l, t0()); } finally { BK = prevBK; }
    const d = tg.getImageData(0, 0, W, H).data;
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (d[(y * W + x) * 4 + 3] > 6) {
          if (x < x0) x0 = x; if (x > x1) x1 = x;
          if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
      }
    }
    if (x1 < x0) return toast('Layer is empty');
    const pw = x1 - x0 + 1, ph = y1 - y0 + 1;
    const cropped = mkc(pw, ph);
    cropped.getContext('2d').drawImage(tmp, x0, y0, pw, ph, 0, 0, pw, ph);
    cropped._dirty = 1;
    const ns = { name: l.n + ' (' + _t('Part') + ')', w: pw, h: ph, fr: [cropped], th: '', createdAt: Date.now(), folder: '' };
    refreshSymThumb(ns, cropped);
    if (typeof snap === 'function') snap(0);
    syms.push(ns);
    dirty++; scheduleSave(); sg();
    toast('Saved to Parts');
  }

  function mergeFolder(folderId) {
    if (!folderId || typeof lfolders === 'undefined') return;
    const fiIdx = lfolders.findIndex(f => f.id === folderId);
    if (fiIdx < 0) return;
    const fld = lfolders[fiIdx];
    const members = layers.map((l, i) => ({ l, i })).filter(x => x.l.folderId === folderId);
    if (!members.length) { lfolders.splice(fiIdx, 1); ui(); return; }
    if (typeof snap === 'function') snap(0);
    const out = mkc(W, H);
    const og = out.getContext('2d');
    const prevBK = BK; BK = null;
    try {
      members.forEach(({ l }) => { if (l.vis && !l.isNull) paintLayer(og, l, t0()); });
    } finally { BK = prevBK; }
    out._dirty = 1;
    const s = { name: fld.n, w: W, h: H, draw: 1, fr: [out], th: '', createdAt: Date.now() };
    refreshSymThumb(s, out);
    syms.push(s);
    const si = syms.length - 1;
    const f = [];
    for (let i = 0; i < frames; i++) f.push({ ...D(), x: W / 2, y: H / 2, v: 1, sf: 0, ...(i > 0 ? { nk: true } : {}) });
    const nl = { id: nextLayerId++, s: si, vis: fld.vis !== 0 ? 1 : 0, lk: 0, n: fld.n, o: 0, lp: 'SF', draw: 1, blend: fld.blend || 'source-over', alphaLock: 0, folderId: '', f };
    const insertAt = members[0].i;
    layers = layers.filter(l => l.folderId !== folderId);
    layers.splice(Math.min(insertAt, layers.length), 0, nl);
    lfolders.splice(fiIdx, 1);
    sel = Math.min(insertAt, layers.length - 1);
    if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
    if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
    sg(); ui();
    toast('Folder merged');
  }

  function flattenAll() {
    if (layers.length <= 1) return;
    if (typeof snap === 'function') snap(0);
    const out = mkc(W, H);
    const og = out.getContext('2d');
    const prevBK = BK; BK = null;
    const prevExp = window.__TF_EXPORTING;
    window.__TF_EXPORTING = true;
    try { render(og, t0(), { skipBg: true }); }
    catch (_) { layers.forEach(l => { if (l.vis && !l.isNull && !l.guide) paintLayer(og, l, t0()); }); }
    finally { BK = prevBK; window.__TF_EXPORTING = prevExp; }
    out._dirty = 1;
    const s = { name: _t('Flattened'), w: W, h: H, draw: 1, fr: [out], th: '', createdAt: Date.now() };
    refreshSymThumb(s, out);
    syms.push(s);
    const si = syms.length - 1;
    const f = [];
    for (let i = 0; i < frames; i++) f.push({ ...D(), x: W / 2, y: H / 2, v: 1, sf: 0, ...(i > 0 ? { nk: true } : {}) });
    layers = [{ id: nextLayerId++, s: si, vis: 1, lk: 0, n: _t('Flattened'), o: 0, lp: 'SF', draw: 1, blend: 'source-over', alphaLock: 0, folderId: '', f }];
    if (typeof lfolders !== 'undefined') lfolders.length = 0;
    sel = 0;
    if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
    if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
    sg(); ui();
    toast('All layers flattened');
  }

  function invertActiveLayer() {
    const info = ensureDrawLayer(false);
    if (!info) return toast('Select a drawing layer first');
    const before = cloneCanvas(info.cel);
    if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
    const g = info.cel.getContext('2d', { willReadFrequently: true });
    const im = g.getImageData(0, 0, info.cel.width, info.cel.height);
    const d = im.data;
    for (let i = 0; i < d.length; i += 4) {
      if (!d[i + 3]) continue;
      d[i] = 255 - d[i]; d[i + 1] = 255 - d[i + 1]; d[i + 2] = 255 - d[i + 2];
    }
    g.putImageData(im, 0, 0);
    markCelDirty(info);
    finishRasterEdit();
    toast('Colors inverted');
  }

  function mergeLayerDown() {
    if (sel <= 0 || !layers[sel] || !layers[sel - 1]) return toast('No layer below to merge');
    const top = layers[sel], bot = layers[sel - 1];
    if (top.ed || bot.ed) return toast('Finish editing the part first');
    snap(0);
    const out = mkc(W, H);
    const og = out.getContext('2d');
    const prevBK = BK;
    BK = null;
    try {
      paintLayer(og, bot, t0());
      paintLayer(og, top, t0());
    } finally {
      BK = prevBK;
    }
    out._dirty = 1;
    const s = { name: bot.n, w: W, h: H, draw: 1, fr: [out], th: '', createdAt: Date.now() };
    refreshSymThumb(s, out);
    syms.push(s);
    const si = syms.length - 1;
    const f = [];
    for (let i = 0; i < frames; i++) f.push({ ...D(), x: W / 2, y: H / 2, v: 1, sf: 0, ...(i > 0 ? { nk: true } : {}) });
    const nl = { id: nextLayerId++, s: si, vis: 1, lk: 0, n: bot.n, o: 0, lp: 'SF', draw: 1, blend: bot.blend || 'source-over', alphaLock: 0, folderId: bot.folderId || '', f };
    layers.splice(sel - 1, 2, nl);
    sel = sel - 1;
    if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
    sg(); ui();
    toast('Layers merged');
  }

  function duplicateDrawCel(l, fromFrame, kind) {
    const s = syms[l.s];
    if (!s || !l.draw) return 0;
    const blank = mkc(W, H);
    blank._dirty = 1;
    if (kind === 1) {
      const srcIdx = clamp(fp(l, fromFrame).sf ?? 0, 0, Math.max(0, s.fr.length - 1));
      if (s.fr[srcIdx]) blank.getContext('2d').drawImage(s.fr[srcIdx], 0, 0);
    }
    return s.fr.push(blank) - 1;
  }

  // Bind UI & keyboard helpers
  bindDrawRail();
  bindLassoBar();
  syncRailUI();
  syncDrovSize();

  const startDrawBtn = document.getElementById('h-draw');
  if (startDrawBtn) {
    startDrawBtn.onclick = () => {
      if (cfg.drawMode === 0) { cfg.drawMode = 1; applyCfg(); syncCfg(); }
      createDrawLayer();
      setRailTool('brush');
    };
  }

  window.__TF_DRAW = {
    TOOLS: DRAW_TOOLS,
    get active() { return !!(state.tool && cfg.drawMode !== 0); },
    get tool() { return state.tool; },
    get color() { return state.color; },
    get panelOpen() { return state.panelOpen; },
    get hasMask() { return hasMask; },
    setTool,
    openPanel,
    closePanel: () => setPanelOpen(false),
    createDrawLayer,
    duplicateDrawCel,
    clearActiveLayer,
    fillActiveLayer,
    invertActiveLayer,
    selectLayerOpacity,
    rasterizeLayer,
    convertLayerToPart,
    mergeLayerDown,
    mergeFolder,
    flattenAll,
    clearMask,
    invertMask,
    fillMask,
    importBrushFile,
    exportActiveBrush,
    syncDrov: syncDrovSize,
    syncUI: () => { syncRailUI(); syncSubBar(); syncLassoBar(); applyMirrorCss(); },
    drawOv,
    refreshLang: () => { syncSubBar(); syncLassoBar(); if (state.panelOpen) renderPanel(); },
  };
})();
