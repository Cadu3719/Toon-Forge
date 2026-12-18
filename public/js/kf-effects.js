/* Toon Forge — Keyframe Effects Engine, Procedural Previews & Motion Presets */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const _esc = s => (typeof window.esc === 'function'
    ? window.esc(s)
    : String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])));
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

  const CATS = [
    { id: 'all', n: 'All' },
    { id: 'color', n: 'Color & Light' },
    { id: 'edge', n: 'Draw & Edge' },
    { id: 'blur', n: 'Blur' },
    { id: 'warp', n: 'Distortion' },
    { id: 'move', n: 'Move & Transform' },
    { id: 'opac', n: 'Opacity' },
    { id: 'repeat', n: 'Repeat' },
    { id: 'matte', n: 'Matte & Mask' },
    { id: 'd3', n: '3D' },
    { id: 'proc', n: 'Procedural' },
    { id: 'other', n: 'Other' },
  ];

  const R = (k, n, min, max, def, step = 1, unit = '') => ({ k, n, type: 'range', min, max, def, step, unit });
  const C = (k, n, def) => ({ k, n, type: 'color', def });
  const B = (k, n, def) => ({ k, n, type: 'bool', def: !!def });
  const S = (k, n, opts, def) => ({ k, n, type: 'select', opts, def });

  const CATALOG = [
    // Color & Light (12)
    { id: 'exposure', n: 'Exposure / Gamma', cat: 'color', kind: 'pixel', params: [R('exp', 'Exposure', -2, 2, 0.4, 0.05), R('gam', 'Gamma', 0.2, 3, 1, 0.05)] },
    { id: 'bright_con', n: 'Brightness & Contrast', cat: 'color', kind: 'pixel', params: [R('br', 'Brightness', -100, 100, 15, 1, '%'), R('cn', 'Contrast', -100, 150, 20, 1, '%')] },
    { id: 'hue_shift', n: 'Hue Shift', cat: 'color', kind: 'pixel', params: [R('deg', 'Hue', -180, 180, 60, 1, '°')] },
    { id: 'sat_vib', n: 'Saturation', cat: 'color', kind: 'pixel', params: [R('sat', 'Saturation', -100, 200, 40, 1, '%')] },
    { id: 'colorize', n: 'Colorize / Tint', cat: 'color', kind: 'pixel', params: [C('col', 'Color', '#ff4d6d'), R('amt', 'Strength', 0, 100, 65, 1, '%')] },
    { id: 'invert', n: 'Invert Colors', cat: 'color', kind: 'pixel', params: [R('amt', 'Amount', 0, 100, 100, 1, '%')] },
    { id: 'desat', n: 'Grayscale', cat: 'color', kind: 'pixel', params: [R('amt', 'Amount', 0, 100, 100, 1, '%')] },
    { id: 'sepia', n: 'Sepia', cat: 'color', kind: 'pixel', params: [R('amt', 'Amount', 0, 100, 85, 1, '%')] },
    { id: 'threshold', n: 'Threshold', cat: 'color', kind: 'pixel', params: [R('th', 'Level', 0, 255, 128), C('lo', 'Dark', '#000000'), C('hi', 'Light', '#ffffff')] },
    { id: 'posterize', n: 'Posterize', cat: 'color', kind: 'pixel', params: [R('lvl', 'Levels', 2, 16, 4)] },
    { id: 'temp', n: 'Temperature', cat: 'color', kind: 'pixel', params: [R('t', 'Warmth', -100, 100, 35, 1)] },
    { id: 'vignette', n: 'Vignette', cat: 'color', kind: 'pixel', params: [R('sz', 'Size', 10, 100, 65, 1, '%'), R('str', 'Strength', 0, 100, 60, 1, '%'), C('col', 'Color', '#000000')] },

    // Draw & Edge (5)
    { id: 'glow', n: 'Glow', cat: 'edge', kind: 'pixel', params: [R('rad', 'Radius', 1, 60, 18, 1, 'px'), R('str', 'Intensity', 1, 4, 2, 1), C('col', 'Color', '#ff4d6d')] },
    { id: 'outline', n: 'Outer Stroke', cat: 'edge', kind: 'pixel', params: [R('w', 'Width', 1, 40, 6, 1, 'px'), C('col', 'Color', '#ffffff')] },
    { id: 'shadow', n: 'Drop Shadow', cat: 'edge', kind: 'pixel', params: [R('x', 'Offset X', -120, 120, 8, 1, 'px'), R('y', 'Offset Y', -120, 120, 10, 1, 'px'), R('blur', 'Blur', 0, 60, 14, 1, 'px'), R('op', 'Opacity', 0, 100, 60, 1, '%'), C('col', 'Color', '#000000')] },
    { id: 'inner_glow', n: 'Inner Glow', cat: 'edge', kind: 'pixel', params: [R('rad', 'Radius', 2, 50, 16, 1, 'px'), C('col', 'Color', '#38bdf8'), R('op', 'Opacity', 0, 100, 80, 1, '%')] },
    { id: 'edges', n: 'Edge Detect', cat: 'edge', kind: 'pixel', params: [R('gain', 'Strength', 0.5, 5, 2, 0.25), C('col', 'Line color', '#ffffff'), B('keep', 'Over image', false)] },

    // Blur (4)
    { id: 'gblur', n: 'Gaussian Blur', cat: 'blur', kind: 'pixel', params: [R('rad', 'Radius', 0, 48, 8, 0.5, 'px')] },
    { id: 'dblur', n: 'Directional Blur', cat: 'blur', kind: 'pixel', params: [R('len', 'Strength', 1, 60, 18, 1, 'px'), R('ang', 'Angle', -180, 180, 0, 1, '°')] },
    { id: 'zblur', n: 'Zoom Blur', cat: 'blur', kind: 'pixel', params: [R('str', 'Strength', 0.02, 0.45, 0.16, 0.01)] },
    { id: 'pixelate', n: 'Pixelate / Mosaic', cat: 'blur', kind: 'pixel', params: [R('sz', 'Block size', 2, 64, 10, 1, 'px')] },

    // Distortion / Warp (7)
    { id: 'wave', n: 'Wave Warp', cat: 'warp', kind: 'pixel', time: true, params: [R('amp', 'Magnitude', 0, 60, 10, 1, 'px'), R('freq', 'Frequency', 0.5, 20, 4, 0.5), R('spd', 'Speed', -10, 10, 2, 0.5), B('vert', 'Vertical', false)] },
    { id: 'bulge', n: 'Pinch / Bulge', cat: 'warp', kind: 'pixel', params: [R('str', 'Strength', -0.9, 0.9, 0.45, 0.05), R('rad', 'Radius', 0.2, 1, 0.8, 0.05)] },
    { id: 'swirl', n: 'Swirl', cat: 'warp', kind: 'pixel', params: [R('ang', 'Angle', -360, 360, 90, 5, '°'), R('rad', 'Radius', 0.2, 1, 0.85, 0.05)] },
    { id: 'squeeze', n: 'Squeeze / Stretch', cat: 'warp', kind: 'pixel', params: [R('amt', 'Amount', -0.7, 0.7, 0.25, 0.05)] },
    { id: 'rgb_split', n: 'RGB Split', cat: 'warp', kind: 'pixel', params: [R('dist', 'Distance', 0, 40, 8, 1, 'px'), R('ang', 'Angle', -180, 180, 0, 1, '°')] },
    { id: 'glitch', n: 'Glitch Shift', cat: 'warp', kind: 'pixel', time: true, params: [R('amt', 'Strength', 0, 50, 16, 1, 'px'), R('sl', 'Slices', 2, 24, 8), R('spd', 'Speed', 0, 24, 8)] },
    { id: 'scanlines', n: 'Scanlines', cat: 'warp', kind: 'pixel', params: [R('gap', 'Spacing', 2, 16, 4, 1, 'px'), R('op', 'Opacity', 5, 85, 38, 1, '%')] },

    // Move & Transform (6 procedural pose modifiers)
    { id: 'osc', n: 'Oscillate', cat: 'move', kind: 'pose', params: [R('ang', 'Angle', -180, 180, 90, 1, '°'), R('freq', 'Frequency', 0.1, 10, 1.5, 0.1, 'Hz'), R('mag', 'Magnitude', 0, 200, 24, 1, 'px')] },
    { id: 'swing', n: 'Swing', cat: 'move', kind: 'pose', params: [R('freq', 'Frequency', 0.1, 8, 1.2, 0.1, 'Hz'), R('ang', 'Angle', 0, 90, 15, 1, '°')] },
    { id: 'pulse', n: 'Pulse Size', cat: 'move', kind: 'pose', params: [R('freq', 'Frequency', 0.1, 10, 2, 0.1, 'Hz'), R('amt', 'Amount', 0, 80, 12, 1, '%')] },
    { id: 'wiggle', n: 'Random Wiggle', cat: 'move', kind: 'pose', params: [R('freq', 'Speed', 0.5, 20, 5, 0.5), R('pos', 'Position', 0, 120, 14, 1, 'px'), R('rot', 'Rotation', 0, 45, 4, 1, '°')] },
    { id: 'spin', n: 'Auto Spin', cat: 'move', kind: 'pose', params: [R('dps', 'Deg / sec', -720, 720, 90, 5, '°')] },
    { id: 'shake', n: 'Shake', cat: 'move', kind: 'pose', params: [R('freq', 'Speed', 1, 30, 14, 1), R('mag', 'Strength', 0, 80, 12, 1, 'px'), R('rot', 'Tilt', 0, 20, 2, 0.5, '°')] },

    // Opacity / Visibility (3)
    { id: 'blink', n: 'Blink', cat: 'opac', kind: 'pose', params: [R('freq', 'Frequency', 0.5, 20, 4, 0.5, 'Hz')] },
    { id: 'fade_io', n: 'Fade In / Out', cat: 'opac', kind: 'pose', params: [R('fin', 'Fade in (f)', 0, 60, 6), R('fout', 'Fade out (f)', 0, 60, 6)] },
    { id: 'flicker', n: 'Flicker', cat: 'opac', kind: 'pose', params: [R('amt', 'Strength', 0, 95, 40, 1, '%'), R('spd', 'Speed', 1, 30, 12)] },

    // Repeat (4)
    { id: 'rep_lin', n: 'Linear Repeat', cat: 'repeat', kind: 'pixel', params: [R('cnt', 'Count', 2, 10, 4), R('dx', 'Offset X', -120, 120, 26, 1, 'px'), R('dy', 'Offset Y', -120, 120, 0, 1, 'px'), R('fade', 'Fade', 0, 90, 35, 1, '%')] },
    { id: 'rep_rad', n: 'Radial Repeat', cat: 'repeat', kind: 'pixel', params: [R('cnt', 'Count', 3, 12, 6), R('rad', 'Radius', 0, 120, 32, 1, 'px'), R('sc', 'Scale', 20, 120, 60, 1, '%')] },
    { id: 'mirror', n: 'Mirror', cat: 'repeat', kind: 'pixel', params: [S('axis', 'Axis', [['x', 'Horizontal'], ['y', 'Vertical'], ['xy', 'Quad']], 'x')] },
    { id: 'tile', n: 'Tile Grid', cat: 'repeat', kind: 'pixel', params: [R('n', 'Tiles', 2, 6, 2)] },

    // Matte & Mask (4)
    { id: 'chroma', n: 'Chroma Key', cat: 'matte', kind: 'pixel', params: [C('col', 'Key color', '#00ff00'), R('tol', 'Threshold', 5, 180, 70), R('fth', 'Feather', 0, 60, 16)] },
    { id: 'luma', n: 'Luma Key', cat: 'matte', kind: 'pixel', params: [R('th', 'Cutoff', 0, 255, 40), B('inv', 'Remove bright', false)] },
    { id: 'wipe', n: 'Wipe Crop', cat: 'matte', kind: 'pixel', params: [R('pct', 'Progress', 0, 100, 35, 1, '%'), S('dir', 'Side', [['l', 'Left'], ['r', 'Right'], ['t', 'Top'], ['b', 'Bottom']], 'r')] },
    { id: 'iris', n: 'Circle Iris', cat: 'matte', kind: 'pixel', params: [R('rad', 'Radius', 0, 100, 75, 1, '%'), R('soft', 'Softness', 0, 40, 6, 1, '%')] },

    // 3D (2.5D) (2)
    { id: 'flip3d', n: 'Flip Layer (3D)', cat: 'd3', kind: 'pose', params: [R('ang', 'Angle', -180, 180, 35, 1, '°'), S('axis', 'Axis', [['y', 'Horizontal'], ['x', 'Vertical']], 'y')] },
    { id: 'extrude', n: 'Long Shadow', cat: 'd3', kind: 'pixel', params: [R('len', 'Length', 2, 60, 16, 1, 'px'), R('ang', 'Angle', -180, 180, 45, 1, '°'), C('col', 'Color', '#111827'), R('op', 'Opacity', 10, 100, 55, 1, '%')] },

    // Procedural (3)
    { id: 'halftone', n: 'Halftone Dots', cat: 'proc', kind: 'pixel', params: [R('sz', 'Dot size', 3, 20, 6, 1, 'px')] },
    { id: 'grain', n: 'Film Grain', cat: 'proc', kind: 'pixel', time: true, params: [R('amt', 'Amount', 0, 100, 28, 1, '%'), B('mono', 'Monochrome', true)] },
    { id: 'duotone', n: 'Duotone', cat: 'proc', kind: 'pixel', params: [C('lo', 'Shadows', '#1e1b4b'), C('hi', 'Highlights', '#f43f5e')] },

    // Other (4)
    { id: 'echo', n: 'Echo Trail', cat: 'other', kind: 'echo', params: [R('cnt', 'Copies', 1, 8, 3), R('gap', 'Frame gap', 1, 6, 1), R('dec', 'Fade', 10, 85, 45, 1, '%')] },
    { id: 'tquant', n: 'Posterize Time', cat: 'other', kind: 'time', params: [R('step', 'Hold frames', 2, 12, 2)] },
    { id: 'fill_behind', n: 'Solid Backdrop', cat: 'other', kind: 'pixel', params: [C('col', 'Color', '#ffffff'), R('pad', 'Padding', 0, 40, 12, 1, 'px'), R('op', 'Opacity', 10, 100, 90, 1, '%')] },
    { id: 'old_film', n: 'Old Film', cat: 'other', kind: 'pixel', time: true, params: [R('amt', 'Strength', 0, 100, 60, 1, '%')] },
  ];

  const BY_ID = new Map(CATALOG.map(e => [e.id, e]));

  function defParams(id) {
    const def = BY_ID.get(id);
    if (!def) return {};
    const p = {};
    def.params.forEach(pr => { p[pr.k] = pr.def; });
    return p;
  }

  function hexRgb(hex) {
    const s = String(hex || '#000000').replace('#', '');
    const f = s.length === 3 ? s.split('').map(c => c + c).join('') : s.padEnd(6, '0');
    return [parseInt(f.slice(0, 2), 16) || 0, parseInt(f.slice(2, 4), 16) || 0, parseInt(f.slice(4, 6), 16) || 0];
  }

  function hash1(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }
  function noise1(x) {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return hash1(i) * (1 - u) + hash1(i + 1) * u;
  }

  function evalPoseMods(l, t, fps, totalFrames) {
    const out = { dx: 0, dy: 0, dr: 0, dsx: 1, dsy: 1, opMul: 1 };
    if (!l || !Array.isArray(l.effects) || !l.effects.length) return out;
    const sec = t / Math.max(1, fps || 12);
    const seed = (l.id || 1) * 13.7;
    const inF = l.inF != null ? l.inF : 0;
    const outF = l.outF != null ? l.outF : Math.max(0, (totalFrames || 1) - 1);
    for (const fx of l.effects) {
      if (!fx || fx.on === false) continue;
      const def = BY_ID.get(fx.id);
      if (!def || def.kind !== 'pose') continue;
      const p = { ...defParams(fx.id), ...(fx.p || {}) };
      if (fx.id === 'osc') {
        const a = p.ang * Math.PI / 180;
        const v = Math.sin(sec * p.freq * Math.PI * 2) * p.mag;
        out.dx += Math.cos(a) * v;
        out.dy += Math.sin(a) * v;
      } else if (fx.id === 'swing') {
        out.dr += Math.sin(sec * p.freq * Math.PI * 2) * p.ang;
      } else if (fx.id === 'pulse') {
        const k = 1 + Math.sin(sec * p.freq * Math.PI * 2) * (p.amt / 100);
        out.dsx *= k;
        out.dsy *= k;
      } else if (fx.id === 'wiggle') {
        const tt = sec * p.freq + seed;
        out.dx += (noise1(tt) * 2 - 1) * p.pos;
        out.dy += (noise1(tt + 41.3) * 2 - 1) * p.pos;
        out.dr += (noise1(tt + 97.1) * 2 - 1) * p.rot;
      } else if (fx.id === 'spin') {
        out.dr += sec * p.dps;
      } else if (fx.id === 'shake') {
        const tt = Math.floor(sec * p.freq) + seed;
        out.dx += (hash1(tt) * 2 - 1) * p.mag;
        out.dy += (hash1(tt + 19.4) * 2 - 1) * p.mag;
        out.dr += (hash1(tt + 53.8) * 2 - 1) * p.rot;
      } else if (fx.id === 'blink') {
        if (Math.sin(sec * p.freq * Math.PI * 2) < 0) out.opMul = 0;
      } else if (fx.id === 'fade_io') {
        if (p.fin > 0) out.opMul *= clamp((t - inF) / p.fin, 0, 1);
        if (p.fout > 0) out.opMul *= clamp((outF - t) / p.fout, 0, 1);
      } else if (fx.id === 'flicker') {
        const tt = Math.floor(sec * p.spd) + seed;
        out.opMul *= 1 - hash1(tt) * (p.amt / 100);
      } else if (fx.id === 'flip3d') {
        const c = Math.cos(p.ang * Math.PI / 180);
        if (p.axis === 'x') out.dsy *= c; else out.dsx *= c;
      }
    }
    return out;
  }

  function getEffectiveTime(l, t) {
    let tt = t;
    if (l && l.speed && l.speed !== 1) tt = t * l.speed;
    if (l && Array.isArray(l.effects)) {
      const tq = l.effects.find(e => e && e.on !== false && e.id === 'tquant');
      if (tq) {
        const st = Math.max(2, Math.round((tq.p && tq.p.step) || 2));
        tt = Math.floor(tt / st) * st;
      }
    }
    return tt;
  }

  function getEchoInfo(l) {
    if (!l || !Array.isArray(l.effects)) return null;
    const ec = l.effects.find(e => e && e.on !== false && e.id === 'echo');
    if (!ec) return null;
    const p = { ...defParams('echo'), ...(ec.p || {}) };
    return { count: clamp(Math.round(p.cnt), 1, 8), gap: clamp(Math.round(p.gap), 1, 6), decay: clamp(p.dec / 100, 0.1, 0.9) };
  }

  function hasVisualFx(l) {
    if (!l) return false;
    if (l.border && l.border.on && l.border.width > 0) return true;
    if (l.shadow && l.shadow.on && l.shadow.alpha > 0) return true;
    if (Array.isArray(l.effects) && l.effects.some(e => e && e.on !== false && BY_ID.get(e.id)?.kind === 'pixel')) return true;
    return false;
  }

  function mk(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }

  function silhouette(src, col) {
    const s = mk(src.width, src.height);
    const g = s.getContext('2d');
    g.drawImage(src, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = col;
    g.fillRect(0, 0, s.width, s.height);
    return s;
  }

  function mapPixels(src, fn) {
    const w = src.width, h = src.height;
    const c = mk(w, h);
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(src, 0, 0);
    const im = g.getImageData(0, 0, w, h);
    fn(im.data, w, h);
    g.putImageData(im, 0, 0);
    return c;
  }

  function runOnePixelFx(cur, padX, padY, id, p, sec, seed) {
    const w = cur.width, h = cur.height;
    if (id === 'exposure') {
      const mul = Math.pow(2, p.exp);
      const ig = 1 / Math.max(0.1, p.gam);
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            d[i] = clamp(Math.pow(clamp(d[i] / 255 * mul, 0, 4), ig) * 255, 0, 255);
            d[i + 1] = clamp(Math.pow(clamp(d[i + 1] / 255 * mul, 0, 4), ig) * 255, 0, 255);
            d[i + 2] = clamp(Math.pow(clamp(d[i + 2] / 255 * mul, 0, 4), ig) * 255, 0, 255);
          }
        }), padX, padY,
      };
    }
    if (id === 'bright_con') {
      const b = p.br * 2.55;
      const cf = (100 + p.cn) / 100;
      const c2 = cf * cf;
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            d[i] = clamp(((d[i] - 128) * c2 + 128) + b, 0, 255);
            d[i + 1] = clamp(((d[i + 1] - 128) * c2 + 128) + b, 0, 255);
            d[i + 2] = clamp(((d[i + 2] - 128) * c2 + 128) + b, 0, 255);
          }
        }), padX, padY,
      };
    }
    if (id === 'hue_shift') {
      const hr = p.deg * Math.PI / 180, co = Math.cos(hr), si = Math.sin(hr);
      const m0 = 0.213 + co * 0.787 - si * 0.213, m1 = 0.715 - co * 0.715 - si * 0.715, m2 = 0.072 - co * 0.072 + si * 0.928;
      const m3 = 0.213 - co * 0.213 + si * 0.143, m4 = 0.715 + co * 0.285 + si * 0.140, m5 = 0.072 - co * 0.072 - si * 0.283;
      const m6 = 0.213 - co * 0.213 - si * 0.787, m7 = 0.715 - co * 0.715 + si * 0.715, m8 = 0.072 + co * 0.928 + si * 0.072;
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            const r = d[i], g = d[i + 1], b = d[i + 2];
            d[i] = clamp(m0 * r + m1 * g + m2 * b, 0, 255);
            d[i + 1] = clamp(m3 * r + m4 * g + m5 * b, 0, 255);
            d[i + 2] = clamp(m6 * r + m7 * g + m8 * b, 0, 255);
          }
        }), padX, padY,
      };
    }
    if (id === 'sat_vib' || id === 'desat') {
      const sa = id === 'desat' ? 1 - p.amt / 100 : 1 + p.sat / 100;
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            d[i] = clamp(y + (d[i] - y) * sa, 0, 255);
            d[i + 1] = clamp(y + (d[i + 1] - y) * sa, 0, 255);
            d[i + 2] = clamp(y + (d[i + 2] - y) * sa, 0, 255);
          }
        }), padX, padY,
      };
    }
    if (id === 'colorize') {
      const [tr, tg, tb] = hexRgb(p.col);
      const a = p.amt / 100;
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            d[i] += (tr - d[i]) * a;
            d[i + 1] += (tg - d[i + 1]) * a;
            d[i + 2] += (tb - d[i + 2]) * a;
          }
        }), padX, padY,
      };
    }
    if (id === 'invert') {
      const a = p.amt / 100;
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            d[i] += (255 - 2 * d[i]) * a;
            d[i + 1] += (255 - 2 * d[i + 1]) * a;
            d[i + 2] += (255 - 2 * d[i + 2]) * a;
          }
        }), padX, padY,
      };
    }
    if (id === 'sepia' || id === 'old_film') {
      const a = p.amt / 100;
      const gAmt = id === 'old_film' ? a * 48 : 0;
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            const r = d[i], g = d[i + 1], b = d[i + 2];
            let nr = r * 0.393 + g * 0.769 + b * 0.189;
            let ng = r * 0.349 + g * 0.686 + b * 0.168;
            let nb = r * 0.272 + g * 0.534 + b * 0.131;
            if (gAmt) {
              const n = (hash1(i * 0.13 + Math.floor(sec * 18) * 71.3) - 0.5) * gAmt;
              nr += n; ng += n; nb += n;
            }
            d[i] = clamp(r + (nr - r) * a, 0, 255);
            d[i + 1] = clamp(g + (ng - g) * a, 0, 255);
            d[i + 2] = clamp(b + (nb - b) * a, 0, 255);
          }
        }), padX, padY,
      };
    }
    if (id === 'threshold') {
      const lo = hexRgb(p.lo), hi = hexRgb(p.hi);
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            const t = y >= p.th ? hi : lo;
            d[i] = t[0]; d[i + 1] = t[1]; d[i + 2] = t[2];
          }
        }), padX, padY,
      };
    }
    if (id === 'posterize') {
      const st = 255 / Math.max(1, Math.round(p.lvl) - 1);
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            d[i] = Math.round(d[i] / st) * st;
            d[i + 1] = Math.round(d[i + 1] / st) * st;
            d[i + 2] = Math.round(d[i + 2] / st) * st;
          }
        }), padX, padY,
      };
    }
    if (id === 'temp') {
      const k = p.t * 0.65;
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            d[i] = clamp(d[i] + k, 0, 255);
            d[i + 2] = clamp(d[i + 2] - k, 0, 255);
          }
        }), padX, padY,
      };
    }
    if (id === 'duotone') {
      const lo = hexRgb(p.lo), hi = hexRgb(p.hi);
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            const y = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
            d[i] = lo[0] + (hi[0] - lo[0]) * y;
            d[i + 1] = lo[1] + (hi[1] - lo[1]) * y;
            d[i + 2] = lo[2] + (hi[2] - lo[2]) * y;
          }
        }), padX, padY,
      };
    }
    if (id === 'vignette') {
      const c = mk(w, h), g = c.getContext('2d');
      g.drawImage(cur, 0, 0);
      g.globalCompositeOperation = 'source-atop';
      const [r, gr, b] = hexRgb(p.col);
      const R0 = Math.max(w, h) * 0.5 * (p.sz / 100);
      const R1 = Math.max(w, h) * 0.72;
      const gd = g.createRadialGradient(w / 2, h / 2, Math.min(R0, R1 * 0.9), w / 2, h / 2, R1);
      gd.addColorStop(0, `rgba(${r},${gr},${b},0)`);
      gd.addColorStop(1, `rgba(${r},${gr},${b},${(p.str / 100).toFixed(2)})`);
      g.fillStyle = gd;
      g.fillRect(0, 0, w, h);
      return { c, padX, padY };
    }
    if (id === 'glow') {
      const pad = Math.ceil(p.rad * 2) + 2;
      const c = mk(w + pad * 2, h + pad * 2), g = c.getContext('2d');
      const sil = silhouette(cur, p.col);
      g.shadowColor = p.col; g.shadowBlur = p.rad;
      const reps = clamp(Math.round(p.str), 1, 4);
      for (let i = 0; i < reps; i++) g.drawImage(sil, pad, pad);
      g.shadowBlur = 0;
      g.drawImage(cur, pad, pad);
      return { c, padX: padX + pad, padY: padY + pad };
    }
    if (id === 'outline') {
      const ow = Math.ceil(p.w);
      const pad = ow + 2;
      const c = mk(w + pad * 2, h + pad * 2), g = c.getContext('2d');
      const sil = silhouette(cur, p.col);
      const steps = clamp(Math.ceil(ow * 5), 16, 64);
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        g.drawImage(sil, pad + Math.cos(a) * p.w, pad + Math.sin(a) * p.w);
      }
      g.drawImage(cur, pad, pad);
      return { c, padX: padX + pad, padY: padY + pad };
    }
    if (id === 'shadow') {
      const pad = Math.ceil(Math.max(Math.abs(p.x), Math.abs(p.y)) + p.blur * 2) + 4;
      const c = mk(w + pad * 2, h + pad * 2), g = c.getContext('2d');
      const sil = silhouette(cur, p.col);
      g.save();
      g.globalAlpha = clamp(p.op / 100, 0, 1);
      g.shadowColor = p.col; g.shadowBlur = p.blur;
      g.shadowOffsetX = p.x; g.shadowOffsetY = p.y;
      g.drawImage(sil, pad, pad);
      g.restore();
      g.drawImage(cur, pad, pad);
      return { c, padX: padX + pad, padY: padY + pad };
    }
    if (id === 'inner_glow') {
      const inv = mk(w, h), ig = inv.getContext('2d');
      ig.fillStyle = p.col;
      ig.fillRect(0, 0, w, h);
      ig.globalCompositeOperation = 'destination-out';
      ig.drawImage(cur, 0, 0);
      const c = mk(w, h), g = c.getContext('2d');
      g.drawImage(cur, 0, 0);
      g.save();
      g.globalCompositeOperation = 'source-atop';
      g.globalAlpha = p.op / 100;
      g.shadowColor = p.col;
      g.shadowBlur = p.rad;
      g.drawImage(inv, 0, 0);
      g.restore();
      return { c, padX, padY };
    }
    if (id === 'edges') {
      const [cr, cg, cb] = hexRgb(p.col);
      const c = mk(w, h), g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(cur, 0, 0);
      const srcIm = g.getImageData(0, 0, w, h).data;
      const outIm = g.createImageData(w, h), d = outIm.data;
      const lum = (x, y) => {
        const i = (clamp(y, 0, h - 1) * w + clamp(x, 0, w - 1)) * 4;
        return (0.299 * srcIm[i] + 0.587 * srcIm[i + 1] + 0.114 * srcIm[i + 2]) * (srcIm[i + 3] / 255);
      };
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          if (!srcIm[i + 3]) continue;
          const gx = -lum(x - 1, y - 1) + lum(x + 1, y - 1) - 2 * lum(x - 1, y) + 2 * lum(x + 1, y) - lum(x - 1, y + 1) + lum(x + 1, y + 1);
          const gy = -lum(x - 1, y - 1) - 2 * lum(x, y - 1) - lum(x + 1, y - 1) + lum(x - 1, y + 1) + 2 * lum(x, y + 1) + lum(x + 1, y + 1);
          const m = clamp(Math.hypot(gx, gy) * p.gain * 0.5 / 255, 0, 1);
          if (p.keep) {
            d[i] = srcIm[i] + (cr - srcIm[i]) * m;
            d[i + 1] = srcIm[i + 1] + (cg - srcIm[i + 1]) * m;
            d[i + 2] = srcIm[i + 2] + (cb - srcIm[i + 2]) * m;
            d[i + 3] = srcIm[i + 3];
          } else {
            d[i] = cr; d[i + 1] = cg; d[i + 2] = cb; d[i + 3] = Math.round(m * srcIm[i + 3]);
          }
        }
      }
      g.putImageData(outIm, 0, 0);
      return { c, padX, padY };
    }
    if (id === 'gblur') {
      const pad = Math.ceil(p.rad * 2.5);
      const c = mk(w + pad * 2, h + pad * 2), g = c.getContext('2d');
      if ('filter' in g) {
        g.filter = `blur(${p.rad}px)`;
        g.drawImage(cur, pad, pad);
        g.filter = 'none';
      } else {
        g.drawImage(cur, pad, pad);
      }
      return { c, padX: padX + pad, padY: padY + pad };
    }
    if (id === 'dblur') {
      const pad = Math.ceil(p.len);
      const c = mk(w + pad * 2, h + pad * 2), g = c.getContext('2d');
      const a = p.ang * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
      const n = clamp(Math.ceil(p.len / 2.5), 4, 18);
      g.globalAlpha = 1 / n;
      for (let i = 0; i < n; i++) {
        const f = (i / (n - 1) - 0.5) * 2 * p.len;
        g.drawImage(cur, pad + dx * f, pad + dy * f);
      }
      g.globalAlpha = 1;
      return { c, padX: padX + pad, padY: padY + pad };
    }
    if (id === 'zblur') {
      const c = mk(w, h), g = c.getContext('2d');
      const n = 10;
      g.globalAlpha = 1 / n;
      for (let i = 0; i < n; i++) {
        const s = 1 + (i / (n - 1)) * p.str;
        g.save();
        g.translate(w / 2, h / 2);
        g.scale(s, s);
        g.drawImage(cur, -w / 2, -h / 2);
        g.restore();
      }
      g.globalAlpha = 1;
      return { c, padX, padY };
    }
    if (id === 'pixelate') {
      const sz = Math.max(2, Math.round(p.sz));
      const sw = Math.max(1, Math.ceil(w / sz)), sh = Math.max(1, Math.ceil(h / sz));
      const tmp = mk(sw, sh), tg = tmp.getContext('2d');
      tg.imageSmoothingEnabled = false;
      tg.drawImage(cur, 0, 0, sw, sh);
      const c = mk(w, h), g = c.getContext('2d');
      g.imageSmoothingEnabled = false;
      g.drawImage(tmp, 0, 0, w, h);
      return { c, padX, padY };
    }
    if (id === 'wave') {
      const pad = Math.ceil(p.amp) + 2;
      const c = mk(w + (p.vert ? 0 : pad * 2), h + (p.vert ? pad * 2 : 0));
      const g = c.getContext('2d');
      const ph = sec * p.spd * Math.PI * 2;
      if (p.vert) {
        const step = Math.max(1, Math.floor(w / 240));
        for (let x = 0; x < w; x += step) {
          const dy = Math.sin((x / w) * p.freq * Math.PI * 2 + ph) * p.amp;
          g.drawImage(cur, x, 0, step, h, x, pad + dy, step, h);
        }
        return { c, padX, padY: padY + pad };
      }
      const step = Math.max(1, Math.floor(h / 240));
      for (let y = 0; y < h; y += step) {
        const dx = Math.sin((y / h) * p.freq * Math.PI * 2 + ph) * p.amp;
        g.drawImage(cur, 0, y, w, step, pad + dx, y, w, step);
      }
      return { c, padX: padX + pad, padY };
    }
    if (id === 'bulge' || id === 'swirl' || id === 'squeeze') {
      const c = mk(w, h), g = c.getContext('2d', { willReadFrequently: true });
      const sg = cur.getContext('2d', { willReadFrequently: true });
      const sd = sg.getImageData(0, 0, w, h).data;
      const oi = g.createImageData(w, h), od = oi.data;
      const cx = w / 2, cy = h / 2, rm = Math.min(w, h) * 0.5 * (p.rad || 1);
      const swA = (p.ang || 0) * Math.PI / 180;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          let sx = x, sy = y;
          const dx = x - cx, dy = y - cy;
          const dist = Math.hypot(dx, dy);
          if (id === 'squeeze') {
            const k = 1 + p.amt * (1 - Math.abs(dy / Math.max(1, cy)));
            sx = cx + dx * k;
            sy = cy + dy / Math.max(0.25, k);
          } else if (dist < rm && rm > 1) {
            const rn = dist / rm;
            if (id === 'bulge') {
              const f = p.str >= 0 ? Math.pow(rn, 1 - p.str * 0.8) : Math.pow(rn, 1 / (1 + p.str * 0.7));
              const k = f / Math.max(1e-4, rn);
              sx = cx + dx * k; sy = cy + dy * k;
            } else {
              const a = Math.atan2(dy, dx) + swA * (1 - rn) * (1 - rn);
              sx = cx + Math.cos(a) * dist; sy = cy + Math.sin(a) * dist;
            }
          }
          const ix = Math.round(sx), iy = Math.round(sy);
          if (ix >= 0 && ix < w && iy >= 0 && iy < h) {
            const si = (iy * w + ix) * 4, di = (y * w + x) * 4;
            od[di] = sd[si]; od[di + 1] = sd[si + 1]; od[di + 2] = sd[si + 2]; od[di + 3] = sd[si + 3];
          }
        }
      }
      g.putImageData(oi, 0, 0);
      return { c, padX, padY };
    }
    if (id === 'rgb_split') {
      const pad = Math.ceil(p.dist) + 2;
      const dx = Math.round(Math.cos(p.ang * Math.PI / 180) * p.dist);
      const dy = Math.round(Math.sin(p.ang * Math.PI / 180) * p.dist);
      const nw = w + pad * 2, nh = h + pad * 2;
      const c = mk(nw, nh), g = c.getContext('2d', { willReadFrequently: true });
      const sd = cur.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
      const oi = g.createImageData(nw, nh), od = oi.data;
      const pick = (x, y, ch) => {
        const ix = x - pad, iy = y - pad;
        if (ix < 0 || ix >= w || iy < 0 || iy >= h) return 0;
        return sd[(iy * w + ix) * 4 + ch];
      };
      for (let y = 0; y < nh; y++) {
        for (let x = 0; x < nw; x++) {
          const i = (y * nw + x) * 4;
          const ar = pick(x - dx, y - dy, 3), ag = pick(x, y, 3), ab = pick(x + dx, y + dy, 3);
          const a = Math.max(ar, ag, ab);
          if (!a) continue;
          od[i] = pick(x - dx, y - dy, 0);
          od[i + 1] = pick(x, y, 1);
          od[i + 2] = pick(x + dx, y + dy, 2);
          od[i + 3] = a;
        }
      }
      g.putImageData(oi, 0, 0);
      return { c, padX: padX + pad, padY: padY + pad };
    }
    if (id === 'glitch') {
      const pad = Math.ceil(p.amt) + 2;
      const c = mk(w + pad * 2, h), g = c.getContext('2d');
      const sl = clamp(Math.round(p.sl), 2, 24);
      const sh = Math.ceil(h / sl);
      const tick = Math.floor(sec * Math.max(0.5, p.spd)) + seed;
      for (let i = 0; i < sl; i++) {
        const r = hash1(tick * 19.3 + i * 7.1);
        const dx = r > 0.45 ? (hash1(tick * 3.7 + i * 31.1) * 2 - 1) * p.amt : 0;
        const y = i * sh, ch = Math.min(sh, h - y);
        if (ch > 0) g.drawImage(cur, 0, y, w, ch, pad + dx, y, w, ch);
      }
      return { c, padX: padX + pad, padY };
    }
    if (id === 'scanlines') {
      const c = mk(w, h), g = c.getContext('2d');
      g.drawImage(cur, 0, 0);
      g.globalCompositeOperation = 'source-atop';
      g.fillStyle = `rgba(0,0,0,${(p.op / 100).toFixed(2)})`;
      const gap = Math.max(2, Math.round(p.gap));
      for (let y = 0; y < h; y += gap) g.fillRect(0, y, w, Math.max(1, Math.floor(gap / 2)));
      return { c, padX, padY };
    }
    if (id === 'rep_lin') {
      const cnt = clamp(Math.round(p.cnt), 2, 10);
      const px = Math.ceil(Math.abs(p.dx) * (cnt - 1));
      const py = Math.ceil(Math.abs(p.dy) * (cnt - 1));
      const c = mk(w + px * 2, h + py * 2), g = c.getContext('2d');
      for (let i = cnt - 1; i >= 0; i--) {
        g.globalAlpha = clamp(1 - (i / cnt) * (p.fade / 100), 0.05, 1);
        g.drawImage(cur, px + i * p.dx, py + i * p.dy);
      }
      return { c, padX: padX + px, padY: padY + py };
    }
    if (id === 'rep_rad') {
      const cnt = clamp(Math.round(p.cnt), 3, 12);
      const pad = Math.ceil(p.rad + Math.max(w, h) * 0.25);
      const c = mk(w + pad * 2, h + pad * 2), g = c.getContext('2d');
      const cx = c.width / 2, cy = c.height / 2, sc = p.sc / 100;
      for (let i = 0; i < cnt; i++) {
        const a = (i / cnt) * Math.PI * 2;
        g.save();
        g.translate(cx + Math.cos(a) * p.rad, cy + Math.sin(a) * p.rad);
        g.rotate(a);
        g.scale(sc, sc);
        g.drawImage(cur, -w / 2, -h / 2);
        g.restore();
      }
      return { c, padX: padX + pad, padY: padY + pad };
    }
    if (id === 'mirror') {
      const c = mk(w, h), g = c.getContext('2d');
      g.drawImage(cur, 0, 0);
      if (p.axis === 'x' || p.axis === 'xy') {
        g.save(); g.clearRect(w / 2, 0, w / 2, h); g.translate(w, 0); g.scale(-1, 1); g.drawImage(cur, 0, 0, w / 2, h, 0, 0, w / 2, h); g.restore();
      }
      if (p.axis === 'y' || p.axis === 'xy') {
        const tmp = mk(w, h); tmp.getContext('2d').drawImage(c, 0, 0);
        g.save(); g.clearRect(0, h / 2, w, h / 2); g.translate(0, h); g.scale(1, -1); g.drawImage(tmp, 0, 0, w, h / 2, 0, 0, w, h / 2); g.restore();
      }
      return { c, padX, padY };
    }
    if (id === 'tile') {
      const n = clamp(Math.round(p.n), 2, 6);
      const c = mk(w, h), g = c.getContext('2d');
      const tw = w / n, th = h / n;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) g.drawImage(cur, x * tw, y * th, tw, th);
      return { c, padX, padY };
    }
    if (id === 'chroma') {
      const [kr, kg, kb] = hexRgb(p.col);
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            const dist = Math.hypot(d[i] - kr, d[i + 1] - kg, d[i + 2] - kb);
            if (dist < p.tol) d[i + 3] = 0;
            else if (p.fth > 0 && dist < p.tol + p.fth) d[i + 3] = Math.round(d[i + 3] * ((dist - p.tol) / p.fth));
          }
        }), padX, padY,
      };
    }
    if (id === 'luma') {
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            if (p.inv ? y >= p.th : y <= p.th) d[i + 3] = 0;
          }
        }), padX, padY,
      };
    }
    if (id === 'wipe') {
      const c = mk(w, h), g = c.getContext('2d');
      g.drawImage(cur, 0, 0);
      const f = clamp(p.pct / 100, 0, 1);
      if (p.dir === 'r') g.clearRect(w * (1 - f), 0, w * f + 1, h);
      else if (p.dir === 'l') g.clearRect(0, 0, w * f, h);
      else if (p.dir === 'b') g.clearRect(0, h * (1 - f), w, h * f + 1);
      else g.clearRect(0, 0, w, h * f);
      return { c, padX, padY };
    }
    if (id === 'iris') {
      const c = mk(w, h), g = c.getContext('2d');
      g.drawImage(cur, 0, 0);
      g.globalCompositeOperation = 'destination-in';
      const maxR = Math.hypot(w, h) * 0.5;
      const r1 = maxR * (p.rad / 100);
      const r0 = Math.max(0, r1 - maxR * (p.soft / 100));
      const gd = g.createRadialGradient(w / 2, h / 2, r0, w / 2, h / 2, Math.max(r0 + 0.5, r1));
      gd.addColorStop(0, 'rgba(0,0,0,1)');
      gd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gd;
      g.fillRect(0, 0, w, h);
      return { c, padX, padY };
    }
    if (id === 'extrude') {
      const len = clamp(Math.round(p.len), 1, 60);
      const pad = len + 2;
      const a = p.ang * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
      const sil = silhouette(cur, p.col);
      const c = mk(w + pad * 2, h + pad * 2), g = c.getContext('2d');
      g.save();
      g.globalAlpha = clamp(p.op / 100, 0.05, 1);
      for (let i = len; i >= 1; i--) g.drawImage(sil, pad + dx * i, pad + dy * i);
      g.restore();
      g.drawImage(cur, pad, pad);
      return { c, padX: padX + pad, padY: padY + pad };
    }
    if (id === 'halftone') {
      const sz = Math.max(3, Math.round(p.sz));
      const sd = cur.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
      const c = mk(w, h), g = c.getContext('2d');
      for (let y = Math.floor(sz / 2); y < h; y += sz) {
        for (let x = Math.floor(sz / 2); x < w; x += sz) {
          const i = (y * w + x) * 4;
          if (sd[i + 3] < 20) continue;
          const lum = (0.299 * sd[i] + 0.587 * sd[i + 1] + 0.114 * sd[i + 2]) / 255;
          const r = sz * 0.48 * (1 - lum * 0.72) * (sd[i + 3] / 255);
          if (r < 0.4) continue;
          g.fillStyle = `rgb(${sd[i]},${sd[i + 1]},${sd[i + 2]})`;
          g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        }
      }
      return { c, padX, padY };
    }
    if (id === 'grain') {
      const amp = p.amt * 1.4;
      const tick = Math.floor(sec * 24) + seed;
      return {
        c: mapPixels(cur, d => {
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            if (p.mono) {
              const n = (hash1(i * 0.07 + tick * 17.3) - 0.5) * amp;
              d[i] = clamp(d[i] + n, 0, 255);
              d[i + 1] = clamp(d[i + 1] + n, 0, 255);
              d[i + 2] = clamp(d[i + 2] + n, 0, 255);
            } else {
              d[i] = clamp(d[i] + (hash1(i * 0.07 + tick) - 0.5) * amp, 0, 255);
              d[i + 1] = clamp(d[i + 1] + (hash1(i * 0.09 + tick) - 0.5) * amp, 0, 255);
              d[i + 2] = clamp(d[i + 2] + (hash1(i * 0.11 + tick) - 0.5) * amp, 0, 255);
            }
          }
        }), padX, padY,
      };
    }
    if (id === 'fill_behind') {
      const pad = Math.ceil(p.pad);
      const c = mk(w + pad * 2, h + pad * 2), g = c.getContext('2d');
      g.save();
      g.globalAlpha = clamp(p.op / 100, 0, 1);
      g.fillStyle = p.col;
      g.fillRect(0, 0, c.width, c.height);
      g.restore();
      g.drawImage(cur, pad, pad);
      return { c, padX: padX + pad, padY: padY + pad };
    }
    return { c: cur, padX, padY };
  }

  const _cache = new Map();
  let _cacheSrcIds = new WeakMap();
  let _nextSrcId = 1;
  function srcIdOf(src) {
    let id = _cacheSrcIds.get(src);
    if (!id) { id = _nextSrcId++; _cacheSrcIds.set(src, id); }
    return id;
  }

  function applyVisualFx(src, l, t, fps, isExport = false) {
    if (!src || !src.width || !src.height) return { c: src, padX: 0, padY: 0 };
    const fxs = Array.isArray(l.effects) ? l.effects.filter(e => e && e.on !== false && BY_ID.get(e.id)?.kind === 'pixel') : [];
    const hasB = !!(l.border && l.border.on && l.border.width > 0);
    const hasS = !!(l.shadow && l.shadow.on && l.shadow.alpha > 0);
    if (!fxs.length && !hasB && !hasS) return { c: src, padX: 0, padY: 0 };

    const isFast = !isExport && !!(
      (typeof window !== 'undefined' && window.innerWidth <= 900) ||
      (typeof playing !== 'undefined' && playing) ||
      (typeof document !== 'undefined' && document.body && document.body.classList.contains('playing')) ||
      (typeof matchMedia === 'function' && matchMedia('(hover: none), (pointer: coarse)').matches) ||
      (typeof document !== 'undefined' && document.documentElement.classList.contains('perf-mode'))
    );
    const maxSide = isExport ? 4096 : (isFast ? 480 : 720);
    const timeVary = fxs.some(e => BY_ID.get(e.id)?.time);
    const qT = timeVary ? Math.round(t * 100) / 100 : 0;
    const key = `${srcIdOf(src)}|${src._rev || 0}|${l.id}|${qT}|${maxSide}|${hasB ? JSON.stringify(l.border) : ''}|${hasS ? JSON.stringify(l.shadow) : ''}|${JSON.stringify(fxs)}`;
    const hit = _cache.get(key);
    if (hit) {
      _cache.delete(key);
      _cache.set(key, hit);
      return hit;
    }

    let workScale = 1;
    let cur = src;
    if (Math.max(src.width, src.height) > maxSide) {
      workScale = maxSide / Math.max(src.width, src.height);
      const sc = mk(src.width * workScale, src.height * workScale);
      sc.getContext('2d').drawImage(src, 0, 0, sc.width, sc.height);
      cur = sc;
    } else if (!(src instanceof HTMLCanvasElement)) {
      const sc = mk(src.width, src.height);
      sc.getContext('2d').drawImage(src, 0, 0);
      cur = sc;
    }

    let padX = 0, padY = 0;
    const sec = t / Math.max(1, fps || 12);
    const seed = (l.id || 1) * 7.3;

    if (hasB) {
      const res = runOnePixelFx(cur, padX, padY, 'outline', { w: l.border.width * workScale, col: l.border.color || '#000000' }, sec, seed);
      cur = res.c; padX = res.padX; padY = res.padY;
    }
    if (hasS) {
      const res = runOnePixelFx(cur, padX, padY, 'shadow', {
        x: (l.shadow.x || 0) * workScale,
        y: (l.shadow.y || 0) * workScale,
        blur: (l.shadow.blur || 0) * workScale,
        op: (l.shadow.alpha == null ? 0.55 : l.shadow.alpha) * 100,
        col: l.shadow.color || '#000000',
      }, sec, seed);
      cur = res.c; padX = res.padX; padY = res.padY;
    }
    for (const fx of fxs) {
      const p = { ...defParams(fx.id), ...(fx.p || {}) };
      const res = runOnePixelFx(cur, padX, padY, fx.id, p, sec, seed);
      cur = res.c; padX = res.padX; padY = res.padY;
    }

    const out = workScale < 1
      ? { c: cur, padX: padX / workScale, padY: padY / workScale, drawW: cur.width / workScale, drawH: cur.height / workScale }
      : { c: cur, padX, padY };

    _cache.set(key, out);
    if (_cache.size > 20) _cache.delete(_cache.keys().next().value);
    return out;
  }

  function clearCache() { _cache.clear(); }

  // ---- Motion Presets ----
  const MOTION_PRESETS = [
    { id: 'fade_in', n: 'Fade in', dur: 10, tw: 'bez:0,0,0.4,1', from: { op: 0 }, to: { op: 100 } },
    { id: 'fade_out', n: 'Fade out', dur: 10, tw: 'bez:0.4,0,1,1', from: { op: 100 }, to: { op: 0 } },
    { id: 'pop_in', n: 'Pop in', dur: 10, tw: 'bez:0.34,1.35,0.64,1', from: { sx: 20, sy: 20, op: 0 }, to: { sx: 100, sy: 100, op: 100 } },
    { id: 'pop_out', n: 'Pop out', dur: 8, tw: 'bez:0.55,-0.35,0.75,0.9', from: { sx: 100, sy: 100, op: 100 }, to: { sx: 10, sy: 10, op: 0 } },
    { id: 'bounce_in', n: 'Bounce in', dur: 14, tw: 'spr:16,0.3', from: { sx: 30, sy: 30, dy: -60 }, to: { sx: 100, sy: 100, dy: 0 } },
    { id: 'slide_l', n: 'Slide left', dur: 10, tw: 'bez:0.2,0.9,0.25,1', from: { dx: 180, op: 0 }, to: { dx: 0, op: 100 } },
    { id: 'slide_r', n: 'Slide right', dur: 10, tw: 'bez:0.2,0.9,0.25,1', from: { dx: -180, op: 0 }, to: { dx: 0, op: 100 } },
    { id: 'slide_u', n: 'Slide up', dur: 10, tw: 'bez:0.2,0.9,0.25,1', from: { dy: 140, op: 0 }, to: { dy: 0, op: 100 } },
    { id: 'slide_d', n: 'Slide down', dur: 10, tw: 'bez:0.2,0.9,0.25,1', from: { dy: -140, op: 0 }, to: { dy: 0, op: 100 } },
    { id: 'zoom_in', n: 'Zoom in', dur: 12, tw: 'bez:0.2,0.9,0.25,1', from: { sx: 60, sy: 60 }, to: { sx: 120, sy: 120 } },
    { id: 'zoom_out', n: 'Zoom out', dur: 12, tw: 'bez:0.2,0.9,0.25,1', from: { sx: 135, sy: 135 }, to: { sx: 100, sy: 100 } },
    { id: 'shake', n: 'Shake', dur: 8, fx: { id: 'shake', p: { freq: 18, mag: 14, rot: 2 } } },
    { id: 'spin', n: 'Spin', dur: 24, fx: { id: 'spin', p: { dps: 180 } } },
    { id: 'float', n: 'Float', dur: 24, fx: { id: 'osc', p: { ang: 90, freq: 0.9, mag: 18 } } },
    { id: 'pulse', n: 'Pulse', dur: 18, fx: { id: 'pulse', p: { freq: 2, amt: 14 } } },
    { id: 'swing', n: 'Swing', dur: 20, fx: { id: 'swing', p: { freq: 1.2, ang: 16 } } },
  ];

  // ---- Procedural preview thumbnail generator ----
  let _baseSample = null;
  const _thumbCache = new Map();
  function getBaseSample() {
    if (_baseSample) return _baseSample;
    const c = mk(84, 56), g = c.getContext('2d');
    const bg = g.createLinearGradient(0, 0, 84, 56);
    bg.addColorStop(0, '#1e293b');
    bg.addColorStop(1, '#312e81');
    g.fillStyle = bg;
    g.fillRect(0, 0, 84, 56);
    // Warm sun + coral shape + teal mountain
    g.fillStyle = '#fbbf24';
    g.beginPath(); g.arc(24, 20, 9, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#22b8a6';
    g.beginPath(); g.moveTo(8, 48); g.lineTo(36, 20); g.lineTo(58, 48); g.closePath(); g.fill();
    g.fillStyle = '#ff4d6d';
    g.beginPath(); g.arc(58, 28, 12, 0, Math.PI * 2); g.fill();
    _baseSample = c;
    return c;
  }

  function thumbUrlFor(def) {
    if (_thumbCache.has(def.id)) return _thumbCache.get(def.id);
    const out = mk(84, 56), g = out.getContext('2d');
    g.fillStyle = '#14161f';
    g.fillRect(0, 0, 84, 56);
    const base = getBaseSample();
    if (def.kind === 'pixel') {
      try {
        const res = runOnePixelFx(base, 0, 0, def.id, defParams(def.id), 0.35, 3);
        const s = Math.min(84 / res.c.width, 56 / res.c.height);
        const dw = res.c.width * s, dh = res.c.height * s;
        g.drawImage(res.c, (84 - dw) / 2, (56 - dh) / 2, dw, dh);
      } catch (_) {
        g.drawImage(base, 0, 0);
      }
    } else {
      g.drawImage(base, 0, 0);
      g.strokeStyle = 'rgba(255,255,255,0.88)';
      g.lineWidth = 2;
      g.beginPath();
      if (def.id === 'spin') {
        g.arc(42, 28, 14, 0.3, Math.PI * 1.7);
      } else if (def.id === 'echo') {
        g.globalAlpha = 0.35; g.drawImage(base, -10, 0);
        g.globalAlpha = 0.6; g.drawImage(base, -5, 0);
        g.globalAlpha = 1;
      } else if (def.id === 'pulse') {
        g.arc(42, 28, 10, 0, Math.PI * 2);
        g.moveTo(58, 28); g.arc(42, 28, 16, 0, Math.PI * 2);
      } else {
        for (let i = 0; i <= 16; i++) {
          const x = 14 + i * 3.5;
          const y = 28 + Math.sin(i * 0.8) * 9;
          if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
      }
      g.stroke();
    }
    const u = out.toDataURL('image/png');
    _thumbCache.set(def.id, u);
    return u;
  }

  // ---- Searchable Effects Browser Modal (#fx-browser) ----
  let _onPick = null;
  let _bCat = 'all';
  let _bQuery = '';
  let _bMounted = false;

  function ensureBrowser() {
    const host = document.getElementById('fx-browser');
    if (!host || _bMounted) return host;
    _bMounted = true;
    host.innerHTML =
      `<div class="card card-wide fxb-card">` +
        `<div class="mhead">` +
          `<h2>${_esc(_t('Add effect'))}</h2>` +
          `<button type="button" class="ibtn sm" id="fxb-x" aria-label="${_esc(_t('Close'))}" data-ic="x"></button>` +
        `</div>` +
        `<div class="fxb-search">` +
          `<span data-ic="search"></span>` +
          `<input type="search" id="fxb-q" placeholder="${_esc(_t('Search effects...'))}" autocomplete="off">` +
        `</div>` +
        `<div class="fxb-cats" id="fxb-cats"></div>` +
        `<div class="fxb-grid" id="fxb-grid"></div>` +
      `</div>`;
    if (typeof renderIcons === 'function') renderIcons(host);
    document.getElementById('fxb-x').onclick = closeBrowser;
    host.addEventListener('click', e => { if (e.target === host) closeBrowser(); });
    document.getElementById('fxb-q').oninput = e => { _bQuery = e.target.value.trim().toLowerCase(); renderBrowserGrid(); };
    document.getElementById('fxb-cats').onclick = e => {
      const b = e.target.closest('[data-fc]');
      if (!b) return;
      _bCat = b.dataset.fc;
      renderBrowserCats();
      renderBrowserGrid();
    };
    document.getElementById('fxb-grid').onclick = e => {
      const c = e.target.closest('[data-fxi]');
      if (!c) return;
      const id = c.dataset.fxi;
      const cb = _onPick;
      closeBrowser();
      if (cb && BY_ID.has(id)) cb(id);
    };
    return host;
  }

  function renderBrowserCats() {
    const el = document.getElementById('fxb-cats');
    if (!el) return;
    el.innerHTML = CATS.map(c =>
      `<button type="button" class="qchip${_bCat === c.id ? ' on' : ''}" data-fc="${_esc(c.id)}">${_esc(_t(c.n))}</button>`
    ).join('');
  }

  function renderBrowserGrid() {
    const el = document.getElementById('fxb-grid');
    if (!el) return;
    const list = CATALOG.filter(d => {
      if (_bCat !== 'all' && d.cat !== _bCat) return false;
      if (_bQuery) {
        const nm = (d.n + ' ' + _t(d.n) + ' ' + d.cat).toLowerCase();
        return nm.includes(_bQuery);
      }
      return true;
    });
    if (!list.length) {
      el.innerHTML = `<p class="kb fxb-empty">${_esc(_t('No matching effects'))}</p>`;
      return;
    }
    el.innerHTML = list.map(d =>
      `<button type="button" class="fxb-item" data-fxi="${_esc(d.id)}">` +
        `<img src="${thumbUrlFor(d)}" alt="" width="84" height="56" loading="lazy">` +
        `<span>${_esc(_t(d.n))}</span>` +
      `</button>`
    ).join('');
  }

  function openBrowser(onPick) {
    const host = ensureBrowser();
    if (!host) return;
    _onPick = typeof onPick === 'function' ? onPick : null;
    _bQuery = '';
    const qi = document.getElementById('fxb-q');
    if (qi) qi.value = '';
    renderBrowserCats();
    renderBrowserGrid();
    host.classList.remove('off');
  }

  function closeBrowser() {
    const host = document.getElementById('fx-browser');
    if (host) host.classList.add('off');
    _onPick = null;
  }

  // ---- Reusable Effect Stack Renderer ----
  function renderStackHTML(l) {
    const list = Array.isArray(l && l.effects) ? l.effects : [];
    if (!list.length) {
      return `<p class="kb fxs-empty">${_esc(_t('No effects added yet'))}</p>`;
    }
    return list.map((fx, idx) => {
      const def = BY_ID.get(fx.id);
      if (!def) return '';
      const p = { ...defParams(fx.id), ...(fx.p || {}) };
      const body = def.params.map(pr => {
        const v = p[pr.k];
        if (pr.type === 'color') {
          return `<label class="fxs-row"><span>${_esc(_t(pr.n))}</span><input type="color" data-fi="${idx}" data-fk="${_esc(pr.k)}" value="${_esc(v)}"></label>`;
        }
        if (pr.type === 'bool') {
          return `<label class="fxs-row"><span>${_esc(_t(pr.n))}</span><input type="checkbox" class="sw" data-fi="${idx}" data-fk="${_esc(pr.k)}"${v ? ' checked' : ''}></label>`;
        }
        if (pr.type === 'select') {
          const opts = pr.opts.map(([ov, on]) => `<option value="${_esc(ov)}"${String(v) === String(ov) ? ' selected' : ''}>${_esc(_t(on))}</option>`).join('');
          return `<label class="fxs-row"><span>${_esc(_t(pr.n))}</span><select data-fi="${idx}" data-fk="${_esc(pr.k)}">${opts}</select></label>`;
        }
        const disp = (pr.step < 1 ? Number(v).toFixed(pr.step < 0.1 ? 2 : 1) : Math.round(v)) + (pr.unit || '');
        return `<label class="fxs-row is-rng"><span>${_esc(_t(pr.n))} <small data-fv="${idx}:${_esc(pr.k)}">${_esc(disp)}</small></span>` +
          `<input type="range" data-fi="${idx}" data-fk="${_esc(pr.k)}" min="${pr.min}" max="${pr.max}" step="${pr.step}" value="${v}"></label>`;
      }).join('');
      return `<div class="fxs-card${fx.on === false ? ' is-off' : ''}" data-fxc="${idx}">` +
        `<div class="fxs-head">` +
          `<input type="checkbox" class="sw" data-ftog="${idx}"${fx.on === false ? '' : ' checked'} aria-label="${_esc(_t('Toggle effect'))}">` +
          `<b>${_esc(_t(def.n))}</b>` +
          `<button type="button" class="ibtn sm" data-fup="${idx}"${idx === 0 ? ' disabled' : ''} aria-label="${_esc(_t('Move up'))}">↑</button>` +
          `<button type="button" class="ibtn sm" data-fdn="${idx}"${idx === list.length - 1 ? ' disabled' : ''} aria-label="${_esc(_t('Move down'))}">↓</button>` +
          `<button type="button" class="ibtn sm danger" data-fdel="${idx}" aria-label="${_esc(_t('Remove'))}">×</button>` +
        `</div>` +
        `<div class="fxs-body">${body}</div>` +
      `</div>`;
    }).join('');
  }

  function bindStack(container, l, onChange) {
    if (!container || !l) return;
    container.oninput = e => {
      const el = e.target;
      if (el.dataset.fi === undefined) return;
      const idx = +el.dataset.fi, k = el.dataset.fk;
      const fx = l.effects && l.effects[idx];
      if (!fx) return;
      const def = BY_ID.get(fx.id);
      const pr = def && def.params.find(x => x.k === k);
      if (!fx.p) fx.p = defParams(fx.id);
      if (el.type === 'checkbox') fx.p[k] = el.checked;
      else if (el.type === 'range' || el.type === 'number') fx.p[k] = Number(el.value);
      else fx.p[k] = el.value;
      const fv = container.querySelector(`[data-fv="${idx}:${k}"]`);
      if (fv && pr) {
        const v = fx.p[k];
        fv.textContent = (pr.step < 1 ? Number(v).toFixed(pr.step < 0.1 ? 2 : 1) : Math.round(v)) + (pr.unit || '');
      }
      if (onChange) onChange(false);
    };
    container.onchange = e => {
      const el = e.target;
      if (el.dataset.ftog !== undefined) {
        const fx = l.effects && l.effects[+el.dataset.ftog];
        if (!fx) return;
        fx.on = el.checked;
        if (onChange) onChange(true);
      } else if (el.dataset.fi !== undefined) {
        if (onChange) onChange(true);
      }
    };
    container.onclick = e => {
      const del = e.target.closest('[data-fdel]');
      if (del && l.effects) {
        l.effects.splice(+del.dataset.fdel, 1);
        if (!l.effects.length) delete l.effects;
        if (onChange) onChange(true);
        return;
      }
      const up = e.target.closest('[data-fup]');
      if (up && l.effects) {
        const i = +up.dataset.fup;
        if (i > 0) { const [x] = l.effects.splice(i, 1); l.effects.splice(i - 1, 0, x); if (onChange) onChange(true); }
        return;
      }
      const dn = e.target.closest('[data-fdn]');
      if (dn && l.effects) {
        const i = +dn.dataset.fdn;
        if (i < l.effects.length - 1) { const [x] = l.effects.splice(i, 1); l.effects.splice(i + 1, 0, x); if (onChange) onChange(true); }
      }
    };
  }

  function addEffectToLayer(l, id) {
    if (!l || !BY_ID.has(id)) return false;
    if (!Array.isArray(l.effects)) l.effects = [];
    if (l.effects.length >= 12) {
      if (typeof window.toast === 'function') window.toast(_t('Max 12 effects per layer'));
      return false;
    }
    l.effects.push({ id, on: true, p: defParams(id) });
    return true;
  }

  window.TFFX = {
    CATS,
    CATALOG,
    MOTION_PRESETS,
    defParams,
    getDef: id => BY_ID.get(id) || null,
    evalPoseMods,
    getEffectiveTime,
    getEchoInfo,
    hasVisualFx,
    applyVisualFx,
    clearCache,
    openBrowser,
    closeBrowser,
    renderStackHTML,
    bindStack,
    addEffectToLayer,
  };
})();
