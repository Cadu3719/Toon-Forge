/* Toon Forge — Keyframe Studio: Track Timeline, Tabbed Inspector Dock, Add Sheet (54 Shapes), Vector Draw & Chrome */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const _esc = s => (typeof window.esc === 'function'
    ? window.esc(s)
    : String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])));
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const r2 = v => Math.round((v || 0) * 100) / 100;
  const _ic = k => (typeof window.icHTML === 'function' ? window.icHTML(k) : (typeof icHTML === 'function' ? icHTML(k) : ''));
  const $id = id => document.getElementById(id);

  const accentHex = () => {
    const v = (typeof cfg !== 'undefined' && cfg.c1)
      || (typeof getComputedStyle === 'function' ? getComputedStyle(document.documentElement).getPropertyValue('--c1').trim() : '');
    return /^#[0-9a-f]{6}$/i.test(v) ? v : '#ff4d6d';
  };

  const SHAPE_COLORS = ['#b993e8', '#45c7f4', '#22b8a6', '#ff6b8b', '#fbbf24', '#818cf8'];
  let shapeColorIdx = 0;

  const BLENDS = [
    ['source-over', 'Normal'], ['multiply', 'Multiply'], ['color-burn', 'Color Burn'], ['darken', 'Darken'],
    ['screen', 'Screen'], ['color-dodge', 'Color Dodge'], ['lighter', 'Add'], ['lighten', 'Lighten'],
    ['overlay', 'Overlay'], ['soft-light', 'Soft Light'], ['hard-light', 'Hard Light'],
    ['difference', 'Difference'], ['exclusion', 'Exclusion'],
    ['hue', 'Hue'], ['saturation', 'Saturation'], ['color', 'Color'], ['luminosity', 'Luminosity'],
  ];

  // ---- 54 Vector Shapes across 3 paginated 7-column pages (21 + 21 + 12) ----
  const PATH_DEFS = {
    snowflake: { d: 'M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5M6.3 8.8l2.5-2.5M17.7 15.2l-2.5 2.5M15.2 6.3l2.5 2.5M8.8 17.7l-2.5-2.5', sw: 1.8 },
    shield: { d: 'M12 2.5L4 5.8v5.5c0 5.1 3.4 9.5 8 10.7 4.6-1.2 8-5.6 8-10.7V5.8L12 2.5z' },
    check: { d: 'M4.2 12.8l5 5L19.8 6.8', sw: 3.1 },
    flag: { d: 'M6 21V4m0 1c3-1.6 6 1.6 9 0 1.4-.7 2.5-.7 3.5-.2v8.4c-1-.5-2.1-.5-3.5.2-3 1.6-6-1.6-9 0', sw: 2.3 },
    thumb: { d: 'M2 11h4v10H2zM8 21h9.2c1 0 1.9-.6 2.2-1.6l1.8-6.1c.4-1.3-.6-2.6-2-2.6H14l.8-4.5c.2-1.2-.5-2.4-1.7-2.7l-.9-.2L8 10.5V21z' },
    send: { d: 'M2.5 11.4L21 3.5l-4.5 17-4.8-5.2-4.2 3.2.5-5.1L2.5 11.4zm6.1 1.6l9.6-7.2-6.8 8.9 3.6 3.5' },
    home: { d: 'M12 3L2.5 11h2.8v9.5h4.8V15h3.8v5.5h4.8V11h2.8L12 3zm4.5.8h2.6v3.6l-2.6-2.2V3.8z' },
    play: { d: 'M6 4.2L19.8 12 6 19.8z', sw: 2.2 },
    spiral: { d: 'M12 12c0-.9.8-1.5 1.6-1.3 1.4.4 1.9 2 1.4 3.3-.8 2-3.2 2.7-5 1.8-2.6-1.2-3.5-4.4-2.2-6.9 1.6-3.2 5.6-4.3 8.8-2.6 3.8 2 5.1 6.8 3 10.6-2.4 4.4-8 5.9-12.4 3.4', sw: 1.9 },
    sparkle4: { d: 'M12 2c.7 5.4 4.6 9.3 10 10-5.4.7-9.3 4.6-10 10-.7-5.4-4.6-9.3-10-10 5.4-.7 9.3-4.6 10-10z' },
    bookmark: { d: 'M6.5 3h11v18l-5.5-3.8L6.5 21V3z' },
    pointer: { d: 'M3 10.2h9.2l-.9-2.8c-.3-1 .4-2 1.5-2h.3c.7 0 1.4.4 1.7 1l2 3.8h3.7c.9 0 1.5.7 1.5 1.5v.2c0 .8-.6 1.5-1.4 1.5H16v.6c0 2.5-1.8 4.4-4.3 4.4H8.5c-1.1 0-2-.9-2-2v-1H3v-5.2z' },
    flame: { d: 'M12.6 2.2c.6 3.4-1.6 5.4-2.8 6.8-1.1 1.3-1.4 2.8-.8 4.2-.9-.7-1.4-1.9-1.3-3.2C5.2 11.9 4.5 15.1 6 17.8c1.3 2.5 4 4 6.7 3.8 3.7-.3 6.5-3.4 6.3-7.1-.2-3.5-2.6-5.7-3.4-7.8-.2 1.6-.9 2.6-2 3.1.8-2.6.9-5.3-1-7.6z' },
    ribbonc: { d: 'M2 12.2l2.8-1.6-1.4-2.5c5.4 2.8 11.8 2.8 17.2 0l-1.4 2.5 2.8 1.6c-6.3 3.5-13.7 3.5-20 0z' },
    bolt: { d: 'M13.5 2L5.5 13h5.2l-1.7 9 9.5-12h-5.3L13.5 2z' },
    puzzle: { d: 'M5 5h4.2c0-1.2.9-2.2 2.1-2.2s2.1 1 2.1 2.2H18v4.5c1.2 0 2.2.9 2.2 2.1s-1 2.1-2.2 2.1V19h-4.6c0-1.2-1-2.2-2.2-2.2S9 17.8 9 19H5v-5.1c1.3 0 2.3-1 2.3-2.2S6.3 9.5 5 9.5V5z' },
    pin: { d: 'M14.2 3.2l6.6 6.6-1.6 1.6-2.2-.8-3.8 3.8.6 3.2-1.5 1.5-3.6-3.6-4.5 4.5-1.2-1.2 4.5-4.5-3.6-3.6 1.5-1.5 3.2.6 3.8-3.8-.8-2.2 1.6-1.6z' },
    diamond: { d: 'M12 2.4L18.4 12 12 21.6 5.6 12 12 2.4z' },
    plane: { d: 'M12 2.5c.8 0 1.5.7 1.5 1.6v4.8l7.5 4.3v2l-7.5-2.1v4.4l2.4 1.8v1.6L12 19.7 8.1 20.9v-1.6l2.4-1.8v-4.4L3 15.2v-2l7.5-4.3V4.1c0-.9.7-1.6 1.5-1.6z' },
    umbrella: { d: 'M12 3c5.5 0 9.6 3.8 9.8 8.8H2.2C2.4 6.8 6.5 3 12 3zm-.9 8.8h1.8V18c0 1.7-1.3 3-3 3s-3-1.3-3-3h1.8c0 .7.5 1.2 1.2 1.2s1.2-.5 1.2-1.2v-6.2z' },
    ribbonf: { d: 'M2 10h2.5V8.5h15V10H22l-1.5 2 1.5 2h-2.5v1.5h-15V14H2l1.5-2L2 10z' },
    branch: { d: 'M14.5 21c-2.6-4.8-3.8-10.2-3.2-16.5M11.6 16.5c-2.6-.3-4.2-1.7-4.8-3.6 2-.3 3.9.6 4.8 3.6zm.1-4.8c-2.5-.5-4-2-4.4-4 2-.2 3.7.9 4.4 4zm.3-4.5c-2-.7-3.1-2-3.3-3.7 1.8.1 3.1 1.4 3.3 3.7zm1 10.6c2.4-.8 3.6-2.5 3.8-4.4-1.9.3-3.4 1.7-3.8 4.4zm-.4-5.2c2.3-.9 3.4-2.5 3.5-4.3-1.8.3-3.2 1.7-3.5 4.3z', sw: 1.4 },
    boat: { d: 'M12.5 3.5v11.2H5.2L12.5 3.5zm1.6 2.8l5 8.4h-5V6.3zM3 16.5h18l-2 3.2c-.4.6-1.1 1-1.8 1H6.8c-.7 0-1.4-.4-1.8-1L3 16.5z' },
    search: { d: 'M10.5 3.5a7 7 0 1 0 4.3 12.5l4.8 4.8 1.6-1.6-4.8-4.8A7 7 0 0 0 10.5 3.5zm0 2.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2z' },
    key: { d: 'M8 7a5 5 0 1 0 4.6 6.9H15v2.2h2.4v-2.2H19v2.8h2.4v-2.8H22v-3.6h-9.4A5 5 0 0 0 8 7zm-.5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z' },
    wreath: { d: 'M7 20c-4-3.5-4.5-9.5-1.5-14M17 20c4-3.5 4.5-9.5 1.5-14M8.5 19.5l3.5 1.2 3.5-1.2M4.5 13c1.8-.3 3 .5 3.4 2M19.5 13c-1.8-.3-3 .5-3.4 2M4.2 9.5c1.9-.2 3 .8 3.2 2.4M19.8 9.5c-1.9-.2-3 .8-3.2 2.4M5.4 16.5c1.8-.1 2.9.8 3.2 2.2M18.6 16.5c-1.8-.1-2.9.8-3.2 2.2', sw: 1.7 },
    sun: { d: 'M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6zM12 1.8l1.2 3.5h-2.4L12 1.8zm0 20.4l1.2-3.5h-2.4l1.2 3.5zM1.8 12l3.5-1.2v2.4L1.8 12zm20.4 0l-3.5-1.2v2.4l3.5-1.2zM4.8 4.8l3.3 1.6-1.7 1.7-1.6-3.3zm14.4 14.4l-1.6-3.3-1.7 1.7 3.3 1.6zm0-14.4l-1.6 3.3-1.7-1.7 3.3-1.6zM4.8 19.2l3.3-1.6-1.7-1.7-1.6 3.3z' },
    person: { d: 'M12 2.8a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8zM9.2 8.8h5.6c1.1 0 2 .9 2 2v4.6h-1.8v5.8h-2.2v-5.2h-1.6v5.2H9v-5.8H7.2v-4.6c0-1.1.9-2 2-2z' },
    rocket: { d: 'M12 2.2c3.2 2.4 4.8 6.4 4.6 11.2l2.4 2.4-1.5 2.4-2.8-1c-.8.4-1.7.6-2.7.6s-1.9-.2-2.7-.6l-2.8 1-1.5-2.4 2.4-2.4C7.2 8.6 8.8 4.6 12 2.2zm0 5.6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-1.4 11.2h2.8L12 22l-1.4-3z' },
    bomb: { d: 'M11 7.6a6.8 6.8 0 1 0 6.8 6.8A6.8 6.8 0 0 0 11 7.6zm2.4-1.2l1.2-1.8 2.4 1.6-1.2 1.8m1-3.4c.8-.9 2-1.3 3.2-1.2M18.8 2l.3 1.5M21 3.6l-1.4.4M20.2 5.8l-1.1-1', sw: 0 },
    mail: { d: 'M2.5 6h19v12h-19V6zm1.8 1.5l7.7 5.6 7.7-5.6H4.3z', sw: 1.5 },
    figure: { d: 'M12 2.8a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6zM9.4 8.6h5.2c.8 0 1.5.6 1.7 1.3l1.7 5.8h-3l.2 5.5h-2.4v-4.2h-1.6v4.2H8.8l.2-5.5H6l1.7-5.8c.2-.7.9-1.3 1.7-1.3z' },
    car: { d: 'M5.8 6.8c.4-.9 1.3-1.5 2.3-1.5h7.8c1 0 1.9.6 2.3 1.5l1.6 4.2c1.2.4 2.2 1.5 2.2 2.9v3.6h-2v1.6h-2.8v-1.6H6.8v1.6H4v-1.6H2v-3.6c0-1.4 1-2.5 2.2-2.9l1.6-4.2zm1.8.8l-1.1 3.2h11l-1.1-3.2H7.6zM6.2 12.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm11.6 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z' },
  };

  const SHAPE_PAGES = [
    // Page 1 — 21 geometric shapes
    [
      { id: 'circle', n: 'Circle' },
      { id: 'rrect', n: 'Rounded' },
      { id: 'plus', n: 'Plus' },
      { id: 'arc', n: 'Arc' },
      { id: 'triangle', n: 'Triangle', dots: 1 },
      { id: 'bubble', n: 'Bubble', dots: 1 },
      { id: 'drop', n: 'Drop' },
      { id: 'pie', n: 'Pie' },
      { id: 'hexagon', n: 'Hexagon' },
      { id: 'flower', n: 'Flower' },
      { id: 'arrow', n: 'Arrow', dots: 1 },
      { id: 'quad', n: 'Quad', dots: 1 },
      { id: 'moon', n: 'Moon' },
      { id: 'cloud', n: 'Cloud' },
      { id: 'square', n: 'Square' },
      { id: 'star', n: 'Star' },
      { id: 'line', n: 'Line' },
      { id: 'pill', n: 'Bar', dots: 1 },
      { id: 'lshape', n: 'L-Shape', dots: 1 },
      { id: 'stamp', n: 'Stamp' },
      { id: 'heart', n: 'Heart' },
    ],
    // Page 2 — 21 emblem shapes
    [
      { id: 'snowflake', n: 'Snowflake' },
      { id: 'shield', n: 'Shield' },
      { id: 'check', n: 'Check' },
      { id: 'flag', n: 'Flag' },
      { id: 'thumb', n: 'Thumb' },
      { id: 'send', n: 'Paper Plane' },
      { id: 'home', n: 'Home' },
      { id: 'play', n: 'Play' },
      { id: 'spiral', n: 'Spiral' },
      { id: 'sparkle4', n: 'Sparkle' },
      { id: 'bookmark', n: 'Bookmark' },
      { id: 'pointer', n: 'Pointer' },
      { id: 'flame', n: 'Flame' },
      { id: 'ribbonc', n: 'Ribbon' },
      { id: 'bolt', n: 'Bolt' },
      { id: 'puzzle', n: 'Puzzle' },
      { id: 'pin', n: 'Pin' },
      { id: 'diamond', n: 'Diamond' },
      { id: 'plane', n: 'Airplane' },
      { id: 'umbrella', n: 'Umbrella' },
      { id: 'ribbonf', n: 'Banner' },
    ],
    // Page 3 — 12 extra shapes
    [
      { id: 'branch', n: 'Branch' },
      { id: 'boat', n: 'Sailboat' },
      { id: 'search', n: 'Magnifier' },
      { id: 'key', n: 'Key' },
      { id: 'wreath', n: 'Wreath' },
      { id: 'sun', n: 'Sun' },
      { id: 'person', n: 'Person' },
      { id: 'rocket', n: 'Rocket' },
      { id: 'bomb', n: 'Bomb' },
      { id: 'mail', n: 'Envelope' },
      { id: 'figure', n: 'Figure' },
      { id: 'car', n: 'Car' },
    ],
  ];
  const SHAPES = SHAPE_PAGES.flat();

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
      const rx = 0.42, ry = 0.4, c = 0.12;
      return [[-rx + c, -ry], [rx - c, -ry], [rx, -ry + c], [rx, ry - c], [rx - c, ry], [-rx + c, ry], [-rx, ry - c], [-rx, -ry + c]];
    }
    if (kind === 'triangle') return [[0, -0.44], [0.44, 0.38], [-0.44, 0.38]];
    if (kind === 'quad') return [[-0.36, -0.38], [0.3, -0.38], [0.44, 0.38], [-0.36, 0.38]];
    if (kind === 'lshape') return [[-0.36, -0.4], [0.06, -0.4], [0.06, -0.02], [0.42, 0.4], [-0.36, 0.4]];
    if (kind === 'diamond') return [[0, -0.45], [0.36, 0], [0, 0.45], [-0.36, 0]];
    if (kind === 'pentagon') return polyPts(5);
    if (kind === 'hexagon') return polyPts(6, -Math.PI / 2, 0.43);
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
    if (kind === 'flower') {
      const a = [];
      for (let i = 0; i < 20; i++) {
        const th = -Math.PI / 2 + (i / 20) * Math.PI * 2;
        const r = 0.28 + 0.16 * Math.abs(Math.cos(th * 2.5));
        a.push([Math.cos(th) * r, Math.sin(th) * r]);
      }
      return a;
    }
    if (kind === 'stamp') {
      const a = [], steps = 28;
      for (let i = 0; i < steps; i++) {
        const th = (i / steps) * Math.PI * 2;
        const cx = Math.cos(th), sy = Math.sin(th);
        const sq = 0.4 / Math.max(Math.abs(cx), Math.abs(sy));
        const wob = i % 2 === 0 ? 1.03 : 0.9;
        a.push([cx * sq * wob, sy * sq * wob]);
      }
      return a;
    }
    if (kind === 'arrow') return [[-0.4, 0.28], [0.08, -0.2], [-0.08, -0.36], [0.4, -0.38], [0.38, 0.1], [0.22, -0.06], [-0.26, 0.42]];
    if (kind === 'plus') return [[-0.14, -0.44], [0.14, -0.44], [0.14, -0.14], [0.44, -0.14], [0.44, 0.14], [0.14, 0.14], [0.14, 0.44], [-0.14, 0.44], [-0.14, 0.14], [-0.44, 0.14], [-0.44, -0.14], [-0.14, -0.14]];
    if (kind === 'cross') return defaultShapePts('plus').map(([x, y]) => [(x - y) * 0.707, (x + y) * 0.707]);
    if (kind === 'heart') {
      const a = [];
      for (let i = 0; i < 20; i++) {
        const t = (i / 20) * Math.PI * 2;
        a.push([16 * Math.pow(Math.sin(t), 3) / 38, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 38]);
      }
      return a;
    }
    if (kind === 'drop') return [[0, -0.45], [0.22, -0.12], [0.34, 0.12], [0.28, 0.32], [0.12, 0.44], [0, 0.46], [-0.12, 0.44], [-0.28, 0.32], [-0.34, 0.12], [-0.22, -0.12]];
    if (kind === 'bubble') return [[-0.36, -0.34], [0.36, -0.34], [0.42, -0.24], [0.42, 0.12], [0.36, 0.2], [-0.04, 0.2], [-0.22, 0.42], [-0.2, 0.2], [-0.36, 0.2], [-0.42, 0.12], [-0.42, -0.24]];
    if (kind === 'cloud') return [[-0.3, 0.24], [0.32, 0.24], [0.44, 0.16], [0.44, 0], [0.32, -0.1], [0.26, -0.28], [0.08, -0.32], [-0.06, -0.22], [-0.24, -0.24], [-0.38, -0.12], [-0.44, 0.06]];
    if (kind === 'moon') {
      const a = [];
      for (let i = 0; i <= 10; i++) {
        const th = Math.PI * 0.35 + (i / 10) * Math.PI * 1.3;
        a.push([Math.cos(th) * 0.42 + 0.04, Math.sin(th) * 0.42]);
      }
      for (let i = 10; i >= 0; i--) {
        const th = Math.PI * 0.45 + (i / 10) * Math.PI * 1.1;
        a.push([Math.cos(th) * 0.32 + 0.18, Math.sin(th) * 0.32]);
      }
      return a;
    }
    if (kind === 'pie') {
      const a = [[0, 0]];
      for (let i = 0; i <= 14; i++) {
        const th = -Math.PI * 0.12 + (i / 14) * Math.PI * 1.65;
        a.push([Math.cos(th) * 0.43, Math.sin(th) * 0.43]);
      }
      return a;
    }
    if (kind === 'pill') return [[-0.4, 0.26], [0.26, -0.4], [0.4, -0.26], [-0.26, 0.4]];
    if (kind === 'line') return [[-0.42, 0.36], [0.36, -0.42], [0.42, -0.36], [-0.36, 0.42]];
    return polyPts(8, 0, 0.4);
  }

  function makeFillStyle(g, fill, w, h) {
    if (fill.mode === 'grad') {
      const a = (fill.angle || 0) * Math.PI / 180;
      const r = Math.hypot(w, h) * 0.5;
      const gd = g.createLinearGradient(w / 2 - Math.cos(a) * r, h / 2 - Math.sin(a) * r, w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r);
      gd.addColorStop(0, fill.color || '#b993e8');
      gd.addColorStop(1, fill.color2 || '#45c7f4');
      return gd;
    }
    if (fill.mode === 'radial') {
      const gd = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, Math.max(w, h) * 0.5);
      gd.addColorStop(0, fill.color || '#b993e8');
      gd.addColorStop(1, fill.color2 || '#45c7f4');
      return gd;
    }
    return fill.color || '#b993e8';
  }

  function paintShapeInto(g, sh, fill, w, h) {
    const cx = w / 2, cy = h / 2, s = Math.min(w, h);
    const style = makeFillStyle(g, fill, w, h);
    const pd = !sh.pts && PATH_DEFS[sh.kind];
    if (pd && typeof Path2D !== 'undefined') {
      g.save();
      const sc = (s * 0.86) / 24;
      g.translate(cx - 12 * sc, cy - 12 * sc);
      g.scale(sc, sc);
      const p2 = new Path2D(pd.d);
      if (pd.sw) {
        g.strokeStyle = style;
        g.lineWidth = pd.sw;
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.stroke(p2);
        if (sh.kind === 'flag' || sh.kind === 'mail') {
          g.fillStyle = style;
          if (sh.kind === 'flag') { g.globalAlpha *= 0.25; g.fill(p2); }
        }
      } else {
        g.fillStyle = style;
        g.fill(p2, 'evenodd');
      }
      g.restore();
      return;
    }
    g.beginPath();
    if ((sh.kind === 'ring' || sh.kind === 'arc') && !sh.pts) {
      g.strokeStyle = style;
      g.lineWidth = s * (sh.kind === 'arc' ? 0.08 : 0.16);
      g.lineCap = 'round';
      g.arc(cx, cy, s * 0.36, sh.kind === 'arc' ? -Math.PI * 0.38 : 0, sh.kind === 'arc' ? Math.PI * 1.05 : Math.PI * 2, sh.kind === 'arc' ? true : false);
      g.stroke();
      return;
    }
    if (sh.kind === 'circle' && !sh.pts) {
      g.ellipse(cx, cy, w * 0.42, h * 0.42, 0, 0, Math.PI * 2);
      g.fillStyle = style; g.fill();
      return;
    }
    if (sh.kind === 'rrect' && !sh.pts) {
      const rw = w * 0.8, rh = h * 0.8, r = Math.min(rw, rh) * 0.22;
      if (g.roundRect) g.roundRect(cx - rw / 2, cy - rh / 2, rw, rh, r);
      else g.rect(cx - rw / 2, cy - rh / 2, rw, rh);
      g.fillStyle = style; g.fill();
      return;
    }
    const pts = Array.isArray(sh.pts) && sh.pts.length >= 3 ? sh.pts : defaultShapePts(sh.kind);
    pts.forEach(([px, py], i) => {
      const x = cx + px * w, y = cy + py * h;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    });
    g.closePath();
    g.fillStyle = style;
    g.fill('nonzero');
  }

  function shapeIconSvg(def) {
    const kind = def.id;
    const pd = PATH_DEFS[kind];
    if (pd) {
      return `<svg viewBox="0 0 24 24" class="kfa-svg" aria-hidden="true">` +
        (pd.sw
          ? `<path d="${pd.d}" fill="none" stroke="currentColor" stroke-width="${pd.sw}" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<path d="${pd.d}" fill="currentColor" fill-rule="evenodd"/>`) +
      `</svg>`;
    }
    if (kind === 'arc') {
      return `<svg viewBox="0 0 40 40" class="kfa-svg" aria-hidden="true"><path d="M23 7a13 13 0 1 0 10.5 14" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg>`;
    }
    if (kind === 'circle') {
      return `<svg viewBox="0 0 40 40" class="kfa-svg" aria-hidden="true"><circle cx="20" cy="20" r="14.5" fill="currentColor"/></svg>`;
    }
    if (kind === 'rrect') {
      return `<svg viewBox="0 0 40 40" class="kfa-svg" aria-hidden="true"><rect x="6" y="6" width="28" height="28" rx="6.5" fill="currentColor"/></svg>`;
    }
    const pts = defaultShapePts(kind);
    const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${(20 + x * 34).toFixed(1)} ${(20 + y * 34).toFixed(1)}`).join('') + 'Z';
    const isOutline = kind === 'line';
    let dots = '';
    if (def.dots) {
      const pick = kind === 'triangle' ? pts
        : kind === 'quad' ? pts
        : kind === 'bubble' ? [pts[6]]
        : kind === 'arrow' ? [[-0.33, 0.35], [0.39, -0.37]]
        : kind === 'pill' ? [[-0.33, 0.33], [0.33, -0.33]]
        : kind === 'lshape' ? [pts[0], pts[1], pts[3], pts[4]]
        : [];
      dots = pick.map(([x, y]) => `<circle cx="${(20 + x * 34).toFixed(1)}" cy="${(20 + y * 34).toFixed(1)}" r="2.2" fill="var(--p1)" stroke="currentColor" stroke-width="1.1"/>`).join('');
    }
    return `<svg viewBox="0 0 40 40" class="kfa-svg" aria-hidden="true">` +
      `<path d="${d}" ${isOutline ? 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"' : 'fill="currentColor"'}/>${dots}</svg>`;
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
    const fill = l.fill || { mode: 'solid', color: '#b993e8', color2: '#45c7f4', angle: 90, alpha: 1 };
    if (fill.mode !== 'none') {
      g.save();
      g.globalAlpha = clamp(fill.alpha == null ? 1 : fill.alpha, 0, 1);
      paintShapeInto(g, l.shape, fill, w, h);
      g.restore();
    }
    c._dirty = 1;
    c._rev = (c._rev || 0) + 1;
    try {
      const th = document.createElement('canvas');
      th.width = 96; th.height = 96;
      const k = Math.min(82 / w, 82 / h);
      th.getContext('2d').drawImage(c, (96 - w * k) / 2, (96 - h * k) / 2, w * k, h * k);
      s.th = th.toDataURL('image/png');
    } catch (_) {}
  }

  function rebuildAllShapes() {
    if (typeof layers === 'undefined') return;
    layers.forEach(l => { if (l && l.shape) rebuildShapeCanvas(l); });
  }

  function createShapeLayer(kind, opts = {}) {
    if (typeof layers === 'undefined' || typeof syms === 'undefined') return null;
    const def = SHAPES.find(x => x.id === kind) || { id: kind || 'circle', n: kind === 'vector' ? 'Shape' : 'Circle' };
    if (!opts.skipSnap) snap(0);
    const bw = Math.round(clamp(opts.w || Math.min(W, H) * 0.44, 48, 1200));
    const bh = Math.round(clamp(opts.h || Math.min(W, H) * 0.44, 48, 1200));
    const c = document.createElement('canvas');
    c.width = bw; c.height = bh;
    const color = opts.color || SHAPE_COLORS[(shapeColorIdx++) % SHAPE_COLORS.length];
    const baseName = opts.name || (def.id === 'vector' ? _t('Shape') : _t(def.n));
    const s = { name: baseName, w: bw, h: bh, draw: 0, shape: 1, fr: [c], th: '', createdAt: Date.now() };
    syms.push(s);
    const si = syms.length - 1;
    const px = opts.x != null ? opts.x : W / 2;
    const py = opts.y != null ? opts.y : H / 2;
    const f = [];
    for (let i = 0; i < frames; i++) f.push({ ...D(), x: r2(px), y: r2(py), v: 1, ...(i > 0 ? { nk: true } : {}) });
    const l = {
      id: nextLayerId++,
      s: si,
      vis: 1,
      lk: 0,
      n: opts.exactName ? baseName : `${baseName} ${layers.length + 1}`,
      o: 0,
      lp: 'SF',
      draw: 0,
      blend: 'source-over',
      alphaLock: 0,
      folderId: opts.folderId || '',
      shape: { kind: def.id, w: bw, h: bh, ...(opts.pts ? { pts: opts.pts } : {}) },
      fill: { mode: 'solid', color, color2: '#45c7f4', angle: 90, alpha: 1 },
      f,
    };
    if (cfg.animMethod === 'kf' && opts.inF != null) l.inF = opts.inF;
    if (cfg.animMethod === 'kf' && opts.outF != null) l.outF = opts.outF;
    rebuildShapeCanvas(l);
    layers.push(l);
    sel = layers.length - 1;
    if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
    if (window.__TF_DRAW && window.__TF_DRAW.active) window.__TF_DRAW.setTool(null);
    document.body.classList.remove('kf-drawing');
    if (!opts.silent) {
      if (typeof sg === 'function') sg();
      if (cfg.animMethod === 'kf') { isOpen = true; view = 'xform'; document.body.classList.add('kf-dock-open'); }
      ui();
      if (!opts.noToast) toast(_t(def.id === 'vector' ? 'Vector shape created' : 'Shape added'));
    }
    return l;
  }

  function growFramesSilent(targetCount) {
    const cap = Math.max(frames, Math.min(2400, Math.round(targetCount || frames)));
    if (cap <= frames) return false;
    while (frames < cap) {
      frames++;
      durs.push(1);
      fk.push(0);
      layers.forEach(ly => {
        if (!ly || !Array.isArray(ly.f)) return;
        const last = ly.f[ly.f.length - 1] || D();
        ly.f.push({ ...last, nk: true });
      });
      lfolders.forEach(fl => {
        if (!fl || !Array.isArray(fl.f) || !fl.f.length) return;
        fl.f.push({ ...fl.f[fl.f.length - 1], nk: true });
      });
    }
    return true;
  }

  function extendTimelineBy(addFrames) {
    const n = Math.max(1, Math.min(600, Math.round(addFrames || 24)));
    snap(0);
    growFramesSilent(frames + n);
    if (typeof window.invalidateThumbs === 'function') window.invalidateThumbs();
    ui();
    toast(_t('Timeline extended'));
  }

  // ---- Interactive Vector Drawing Mode ----
  let vecMode = false;
  let vecPts = [];

  function syncVecBar() {
    const bar = $id('kf-vec-bar');
    if (!bar) return;
    bar.classList.toggle('off', !vecMode);
    const cnt = $id('kf-vec-cnt');
    if (cnt) cnt.textContent = `${vecPts.length} pts`;
    const ok = $id('kf-vec-ok');
    if (ok) ok.disabled = vecPts.length < 3;
  }

  function startVectorDraw() {
    close();
    vecMode = true;
    vecPts = [];
    if (window.__TF_DRAW && window.__TF_DRAW.active) window.__TF_DRAW.setTool(null);
    document.body.classList.remove('kf-drawing');
    syncVecBar();
    if (typeof drawOverlay === 'function') drawOverlay();
    toast(_t('Tap canvas to add points'));
  }

  function cancelVectorDraw() {
    vecMode = false;
    vecPts = [];
    syncVecBar();
    if (typeof drawOverlay === 'function') drawOverlay();
  }

  function finishVectorDraw() {
    if (vecPts.length < 3) { toast(_t('Add at least 3 points')); return; }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    vecPts.forEach(([x, y]) => {
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
    });
    const bw = Math.max(40, Math.ceil((x1 - x0) * 1.12));
    const bh = Math.max(40, Math.ceil((y1 - y0) * 1.12));
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    const norm = vecPts.map(([x, y]) => [clamp((x - mx) / bw, -0.49, 0.49), clamp((y - my) / bh, -0.49, 0.49)]);
    vecMode = false;
    vecPts = [];
    syncVecBar();
    createShapeLayer('vector', { w: bw, h: bh, x: mx, y: my, pts: norm, name: _t('Shape') });
  }

  // ---- Dock & Chrome State ----
  let isOpen = false;
  let view = 'xform'; // xform | effects | presets | style | clip | points
  let xChan = 'move'; // move | rot | scale | skew | pivot
  let sTab = 'color'; // color | border | blend
  let scaleLinked = true;
  let selPtIdx = 0;
  let dragPtIdx = -1;
  let copiedXform = null;
  let copiedLayerJson = null;
  let popOpen = false;

  function normalizeView(v) {
    if (!v || v === 'home' || v === 'xform') return 'xform';
    if (v === 'color' || v === 'border' || v === 'blend') { sTab = v; return 'style'; }
    if (v === 'speed' || v === 'clip') return 'clip';
    if (v === 'effects' || v === 'presets' || v === 'points' || v === 'style') return v;
    return 'xform';
  }

  // Timeline state (modern Visualizer-style track timeline)
  const PAD_L = 18; // left gutter so frame 0's left stretch handle is fully unobstructed
  let tlU = 18; // px per frame
  let tlBound = false;
  let tlScrubTimer = 0;
  let tlBlockClickUntil = 0;
  let tlPinch = null;
  let tlDragState = null; // { kind: 'triml'|'trimr'|'move-wait'|'move'|'hd-wait'|'kf'|'reorder'|'scrub', ... }
  let tlSnap = true;
  let thSlim = false;
  let tlHeight = 0;
  const expandedRows = new Set();
  try {
    tlSnap = localStorage.getItem('tf_kf_snap') !== '0';
    thSlim = localStorage.getItem('tf_kf_th_slim') === '1';
    const sh = parseInt(localStorage.getItem('tf_kf_tl_h') || '0', 10);
    if (sh >= 150 && sh <= 620) tlHeight = sh;
  } catch (_) {}

  const makePtAnchor = (x, y) => ({
    getBoundingClientRect: () => ({ left: x, right: x, top: y, bottom: y, width: 0, height: 0 }),
  });

  function getHdW(host) {
    const el = host || $id('kf-tl');
    if (!el || typeof getComputedStyle !== 'function') return thSlim ? 48 : 164;
    return Math.round(parseFloat(getComputedStyle(el).getPropertyValue('--kf-hd')) || (thSlim ? 48 : 164));
  }

  function applyTlHeight(hPx) {
    const bar = $id('tlbar');
    if (!bar) return;
    if (hPx > 0) {
      const maxH = Math.max(220, Math.round(window.innerHeight * 0.58));
      const clamped = clamp(Math.round(hPx), 156, maxH);
      tlHeight = clamped;
      document.documentElement.style.setProperty('--kf-tl-h', clamped + 'px');
      document.body.classList.add('kf-tl-custom');
    } else {
      tlHeight = 0;
      document.documentElement.style.removeProperty('--kf-tl-h');
      document.body.classList.remove('kf-tl-custom');
    }
  }

  function ensureTlGrip() {
    const bar = $id('tlbar');
    if (!bar || $id('kftl-grip')) return;
    const grip = document.createElement('div');
    grip.id = 'kftl-grip';
    grip.className = 'kftl-grip-bar';
    grip.setAttribute('role', 'separator');
    grip.setAttribute('aria-orientation', 'horizontal');
    grip.title = _t('Resize timeline');
    grip.innerHTML = '<span></span>';
    bar.insertBefore(grip, bar.firstChild);

    let sy = 0, sh = 0, dragging = false;
    grip.addEventListener('pointerdown', e => {
      if (cfg.animMethod !== 'kf') return;
      if (document.body.classList.contains('tl-collapsed')) return;
      e.preventDefault(); e.stopPropagation();
      dragging = true;
      sy = e.clientY;
      sh = bar.getBoundingClientRect().height;
      grip.classList.add('drag');
      try { grip.setPointerCapture(e.pointerId); } catch (_) {}
    });
    grip.addEventListener('pointermove', e => {
      if (!dragging) return;
      applyTlHeight(sh + (sy - e.clientY));
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      grip.classList.remove('drag');
      try { localStorage.setItem('tf_kf_tl_h', String(tlHeight)); } catch (_) {}
      setTimeout(() => { if (typeof fit === 'function') fit(); window.applyZ?.(); if (typeof draw === 'function') draw(true); }, 20);
    };
    grip.addEventListener('pointerup', end);
    grip.addEventListener('pointercancel', end);
    grip.addEventListener('dblclick', () => {
      applyTlHeight(0);
      try { localStorage.removeItem('tf_kf_tl_h'); } catch (_) {}
      setTimeout(() => { if (typeof fit === 'function') fit(); window.applyZ?.(); if (typeof draw === 'function') draw(true); }, 20);
    });
  }

  function splitSelectedAtPlayhead() {
    const l = layers[sel];
    if (!l) { toast(_t('Select a layer or animation group first')); return; }
    if (l.lk) { toast(_t('This layer is locked')); return; }
    const effIn = l.inF != null ? l.inF : 0;
    const effOut = l.outF != null && l.outF >= 0 ? l.outF : Math.max(0, frames - 1);
    if (cur <= effIn || cur > effOut) {
      toast(_t('Move playhead inside clip to split'));
      return;
    }
    snap(0);
    const clone = JSON.parse(JSON.stringify(l));
    clone.id = nextLayerId++;
    clone.n = (l.n || 'Layer') + ' (2)';
    clone.inF = cur;
    l.outF = Math.max(effIn, cur - 1);
    layers.splice(sel + 1, 0, clone);
    sel = sel + 1;
    finishMut();
    toast(_t('Layer split'));
  }

  function fitTimelineZoom() {
    const sc = document.querySelector('#kf-tl .kftl-scroll');
    const host = $id('kf-tl');
    const hdW = getHdW(host);
    const avail = Math.max(180, (sc ? sc.clientWidth : window.innerWidth) - hdW - 72);
    const totF = Math.max(1, frames);
    tlU = clamp(Math.floor(avail / totF), 6, 48);
    renderTimeline();
    if (sc) sc.scrollLeft = 0;
  }

  function fmtSec(tick) {
    const rate = Math.max(1, Math.round(typeof fps !== 'undefined' ? fps : 12));
    const s = Math.max(0, (tick || 0) / rate);
    return s.toFixed(1) + 's';
  }

  function fmtTc(tick) {
    const tk = Math.max(0, Math.round(tick || 0));
    const tot = Math.max(1, typeof frames !== 'undefined' ? frames : 1);
    return `${fmtSec(tk)} · ${tk + 1}/${tot}`;
  }

  function layerTypeKey(l) {
    if (!l) return 'img';
    if (l.isNull) return 'null';
    if (l.pngCharId) return 'char';
    if (l.animBgId) return 'bg';
    if (l.textMeta) return 'text';
    if (l.shape) return 'shape';
    if (l.draw) return 'draw';
    return 'img';
  }

  function layerTypeIcon(l) {
    const k = layerTypeKey(l);
    if (k === 'null') return 'nullobj';
    if (k === 'char') return 'mic';
    if (k === 'bg') return 'sparkle';
    if (k === 'text') return 'text';
    if (k === 'shape') return 'shape';
    if (k === 'draw') return 'brushfree';
    return 'image';
  }

  function layerTone(l) {
    const k = layerTypeKey(l);
    if (k === 'null') return '#f59e0b';
    if (k === 'char') return '#ec4899';
    if (k === 'bg') return '#6366f1';
    if (k === 'text') return '#a78bfa';
    if (k === 'shape') return 'var(--c3)';
    if (k === 'draw') return 'var(--c1)';
    return '#10b981';
  }

  function activeTarget() {
    if (typeof layers !== 'undefined' && layers[sel]) return { kind: 'layer', item: layers[sel] };
    const sf = typeof window.__TF_GET_SEL_FOLDER === 'function' ? window.__TF_GET_SEL_FOLDER() : null;
    if (sf) return { kind: 'group', item: sf };
    return null;
  }

  function ensureTargetFrame(tgt) {
    if (tgt.kind === 'layer') {
      const l = tgt.item;
      if (!Array.isArray(l.f)) l.f = [];
      if (l.f.length <= cur) {
        const seed = l.f.length ? l.f[l.f.length - 1] : (typeof D === 'function' ? D() : { x: 0, y: 0, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, p: 0, v: 1 });
        while (l.f.length <= cur) l.f.push(l.f.length === 0 ? { ...seed } : { ...seed, nk: true });
      }
      if (!l.f[cur]) l.f[cur] = { ...pose(l, t0()), v: 1 };
      return l.f[cur];
    }
    const fld = tgt.item;
    if (typeof window.ensureFolderFrames === 'function') window.ensureFolderFrames(fld);
    else {
      if (!Array.isArray(fld.f)) fld.f = [];
      while (fld.f.length <= cur) {
        fld.f.push(fld.f.length === 0 ? { x: W / 2, y: H / 2, ox: W / 2, oy: H / 2, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, op: 100 } : { ...fld.f[fld.f.length - 1], nk: true });
      }
    }
    return fld.f[cur];
  }

  function targetPose(tgt) {
    if (tgt.kind === 'layer') return pose(tgt.item, t0());
    if (typeof window.__TF_FOLDER_POSE === 'function') return window.__TF_FOLDER_POSE(tgt.item, t0());
    return { x: W / 2, y: H / 2, ox: W / 2, oy: H / 2, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, op: 100 };
  }

  function commitMut(tgt, fn, doSnap = false) {
    if (doSnap && typeof snap === 'function') snap(0);
    if (tgt.kind === 'layer' && typeof unNk === 'function') unNk();
    const f = ensureTargetFrame(tgt);
    if (tgt.kind === 'group' && f.nk) {
      Object.assign(f, targetPose(tgt));
      delete f.nk;
      delete f.tw;
      delete f.rotDir;
      delete f.rotTimes;
    }
    fn(f, tgt.item);
    if (typeof draw === 'function') draw();
    if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
  }

  function syncStageTools() {
    if (typeof cfg === 'undefined' || cfg.animMethod !== 'kf') return;
    const pivOn = isOpen && view === 'xform' && xChan === 'pivot';
    const wantTool = (isOpen && view === 'xform' && xChan === 'skew') ? 'skew' : 'size';
    window.__TF_SET_PIVOT_MODE?.(pivOn);
    window.__TF_SET_TOOL?.(wantTool);
  }

  function exitPivotMode() {
    if (xChan === 'pivot') {
      xChan = 'move';
      window.__TF_SET_PIVOT_MODE?.(false);
      if (isOpen && view === 'xform') renderDock();
      syncStageTools();
    }
  }

  function maybeFit() {
    if (typeof fit !== 'function') return;
    if (typeof Z === 'undefined' || Math.abs((Z.z || 1) - 1) < 0.06) fit();
  }

  function finishMut() {
    if (typeof ui === 'function') ui();
  }

  function closePop() {
    popOpen = false;
    const pop = $id('kf-pop');
    if (pop) pop.classList.add('off');
  }

  function openPop(anchorEl, items, preferAbove = false) {
    const pop = $id('kf-pop');
    if (!pop) return;
    pop.innerHTML = items.map((it, i) => it === '---'
      ? `<div class="kfp-sep"></div>`
      : `<button type="button" class="kfp-it${it.on ? ' on' : ''}${it.danger ? ' danger' : ''}" data-pi="${i}"${it.disabled ? ' disabled' : ''}>` +
          `${it.ic ? _ic(it.ic) : ''}<span>${_esc(it.label)}</span></button>`
    ).join('');
    pop.classList.remove('off');
    popOpen = true;
    const r = anchorEl.getBoundingClientRect();
    const pw = Math.min(240, pop.offsetWidth || 200);
    const ph = Math.min(340, pop.offsetHeight || 220);
    const left = clamp(r.right - pw, 8, window.innerWidth - pw - 8);
    let top = preferAbove ? r.top - ph - 6 : r.bottom + 6;
    if (top < 8) top = r.bottom + 6;
    if (top + ph > window.innerHeight - 8) top = Math.max(8, window.innerHeight - ph - 8);
    pop.style.left = Math.round(left) + 'px';
    pop.style.top = Math.round(top) + 'px';
    pop.onclick = e => {
      const b = e.target.closest('[data-pi]');
      if (!b || b.disabled) return;
      const it = items[+b.dataset.pi];
      closePop();
      if (it && typeof it.fn === 'function') it.fn();
    };
  }

  function open(nextView) {
    if (nextView) view = normalizeView(nextView);
    const tgt = activeTarget();
    if (!tgt) {
      if (typeof toast === 'function') toast(_t('Select a layer or animation group first'));
      return;
    }
    if (vecMode) cancelVectorDraw();
    closeAddSheet();
    const wasOpen = isOpen;
    isOpen = true;
    document.body.classList.add('kf-dock-open');
    syncStageTools();
    renderDock();
    syncChrome();
    if (cfg.animMethod === 'kf') setTimeout(() => { if (!wasOpen) maybeFit(); scrollSelectedRowIntoView(); }, 30);
  }

  function close() {
    if (!isOpen && !document.body.classList.contains('kf-dock-open')) return;
    isOpen = false;
    dragPtIdx = -1;
    document.body.classList.remove('kf-dock-open');
    const el = $id('kf-dock');
    if (el) el.classList.add('off');
    syncStageTools();
    syncChrome();
    if (typeof drawOverlay === 'function') drawOverlay();
    if (cfg.animMethod === 'kf') setTimeout(() => { maybeFit(); }, 30);
  }

  function toggle() {
    if (isOpen) close(); else open('xform');
  }

  function sync() {
    if (!isOpen) return;
    if (!activeTarget()) { close(); return; }
    renderDock();
  }

  function hasKeyAtCur(tgt) {
    const f = tgt && tgt.item.f && tgt.item.f[cur];
    return !!(f && !f.nk);
  }

  function countKeys(tgt) {
    const arr = tgt && tgt.item && Array.isArray(tgt.item.f) ? tgt.item.f : [];
    let c = 0;
    for (let i = 0; i < arr.length; i++) if (arr[i] && !arr[i].nk) c++;
    return c;
  }

  function toggleKeyAtCur(tgt) {
    if (!tgt) return;
    const raw = tgt.item.f && tgt.item.f[cur];
    const wasKey = !!(raw && !raw.nk);
    if (wasKey && cur === 0) {
      toast(_t('Keep the first keyframe'));
      return;
    }
    const beforePose = { ...targetPose(tgt) };
    snap(0);
    const f = ensureTargetFrame(tgt);
    if (wasKey) {
      f.nk = true;
      toast(_t('Keyframe removed'));
    } else {
      Object.assign(f, beforePose);
      delete f.nk;
      delete f.tw;
      delete f.rotDir;
      delete f.rotTimes;
      toast(_t('Keyframe added'));
    }
    finishMut();
  }

  function jumpKey(tgt, dir) {
    const arr = tgt && tgt.item.f ? tgt.item.f : [];
    for (let i = cur + dir; i >= 0 && i < arr.length; i += dir) {
      if (arr[i] && !arr[i].nk) {
        if (typeof go === 'function') go(i - cur);
        syncPlayhead(true);
        return;
      }
    }
    const edge = dir < 0 ? 0 : Math.max(0, frames - 1);
    if (edge !== cur && typeof go === 'function') go(edge - cur);
    syncPlayhead(true);
  }

  function openCurveForCur(tgt, explicitIdx) {
    if (!window.TFBezier || !tgt) return;
    const arr = Array.isArray(tgt.item.f) ? tgt.item.f : [];
    let ki = typeof explicitIdx === 'number' ? explicitIdx : cur;
    if (typeof explicitIdx !== 'number' && !hasKeyAtCur(tgt) && ki > 0) {
      if (typeof kidx === 'function') ki = kidx(tgt.item, ki);
      else while (ki > 0 && (!arr[ki] || arr[ki].nk)) ki--;
    }
    const curF = arr[ki];
    const initTw = (curF && curF.tw && curF.tw !== 'hold')
      ? curF.tw
      : (curF && curF.tw === 'hold' ? 'step:1,end' : 'linear:in');
    window.TFBezier.open(initTw, val => {
      snap(0);
      const stored = (val === '' || val == null) ? 'hold' : val;
      if (ki === cur) {
        commitMut(tgt, fr => { fr.tw = stored; }, false);
      } else {
        if (tgt.kind === 'group' && typeof window.ensureFolderFrames === 'function') window.ensureFolderFrames(tgt.item);
        if (tgt.item.f && tgt.item.f[ki]) {
          tgt.item.f[ki].tw = stored;
        } else {
          const f = ensureTargetFrame(tgt);
          f.tw = stored;
        }
        if (typeof draw === 'function') draw();
        if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
      }
      finishMut();
    });
  }

  function openParentMenu(anchorEl, preferAbove = true) {
    const l = layers[sel];
    if (!l) return toast(_t('Select a layer first'));
    const curPv = (l.f[cur] && l.f[cur].pv) || '';
    const opts = [
      {
        ic: 'unlink', label: _t('None (unlink)'), on: !curPv,
        fn: () => { snap(0); l.f.forEach(ff => { if (ff) delete ff.pv; }); ui(); toast(_t('Parent unlinked')); },
      },
      ...layers
        .filter((o, i) => o && i !== sel && o.id !== l.id)
        .map(o => ({
          ic: o.isNull ? 'nullobj' : 'link',
          label: o.n,
          on: curPv === o.id,
          fn: () => {
            snap(0);
            l.f.forEach(ff => { if (ff) ff.pv = o.id; });
            ui();
            toast(_t('Linked to {name}', { name: o.n }));
          },
        })),
    ];
    openPop(anchorEl, opts, preferAbove);
  }

  function renameTargetNow(tgt) {
    if (!tgt) return;
    if (tgt.kind === 'layer' && layers[sel]) {
      window.openRn?.('lay', sel);
    } else if (tgt.kind === 'group' && tgt.item) {
      window.openRn?.('custom', -1, nn => {
        snap(0);
        tgt.item.name = nn;
        finishMut();
      }, _t('Rename'), tgt.item.name || '');
    }
  }

  function openMoreLayerMenu(anchorEl, preferAbove = true) {
    const tgt = activeTarget();
    if (!tgt) return;
    const isL = tgt.kind === 'layer';
    const it = tgt.item;
    const list = [
      { ic: 'edit', label: _t('Rename'), fn: () => renameTargetNow(tgt) },
    ];
    if (isL && it.textMeta) {
      list.push({ ic: 'text', label: _t('Edit text'), fn: () => window.__TF_DRAW?.editTextLayer?.(sel) });
    }
    if (isL) {
      list.push({ ic: 'copy', label: _t('Duplicate layer'), fn: () => window.dupLayer?.() });
      list.push({ ic: 'copy', label: _t('Copy layer'), fn: () => copyLayerNow() });
      if (copiedLayerJson) list.push({ ic: 'paste', label: _t('Paste layer'), fn: () => pasteLayerNow() });
      list.push({ ic: 'parent', label: _t('Parent'), fn: () => openParentMenu(anchorEl, preferAbove) });
    }
    list.push('---');
    list.push({ ic: 'fliph', label: _t('Flip H'), fn: () => { if (isL) window.flipH?.(); else window.folderFlip?.('x'); } });
    list.push({ ic: 'flipv', label: _t('Flip V'), fn: () => { if (isL) window.flipV?.(); else window.folderFlip?.('y'); } });
    if (isL) list.push({ ic: 'fit', label: _t('Center on canvas'), fn: () => window.centerSel?.() });
    list.push({ ic: it.lk ? 'unlock' : 'lock', label: _t(it.lk ? 'Unlock' : 'Lock'), fn: () => { it.lk = it.lk ? 0 : 1; dirty++; scheduleSave(); ui(); } });
    list.push('---');
    list.push({ ic: 'trash', label: _t('Delete'), danger: true, fn: () => { window.delAll?.(); if (!activeTarget()) close(); } });
    openPop(anchorEl, list, preferAbove);
  }

  function openClipMenu(li, anchorEl) {
    const l = layers[li];
    if (!l) return;
    sel = li;
    if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
    const effIn = l.inF != null ? l.inF : 0;
    const effOut = l.outF != null && l.outF >= 0 ? l.outF : Math.max(0, frames - 1);
    const canSplit = cur > effIn && cur <= effOut;
    const list = [
      { ic: 'triml', label: _t('Start here'), disabled: !!l.lk, fn: () => { snap(0); l.inF = cur === 0 ? null : cur; if (l.outF != null && l.outF < cur) l.outF = cur; finishMut(); toast(_t('Start trimmed')); } },
      { ic: 'split', label: _t('Split here'), disabled: !canSplit || !!l.lk, fn: () => {
        if (!canSplit) { toast(_t('Move playhead inside clip to split')); return; }
        snap(0);
        const clone = JSON.parse(JSON.stringify(l));
        clone.id = nextLayerId++;
        clone.n = (l.n || 'Layer') + ' (2)';
        clone.inF = cur;
        l.outF = Math.max(effIn, cur - 1);
        layers.splice(li + 1, 0, clone);
        sel = li + 1;
        finishMut();
        toast(_t('Layer split'));
      } },
      { ic: 'trimr', label: _t('End here'), disabled: !!l.lk, fn: () => { snap(0); l.outF = cur; if (l.inF != null && l.inF > cur) l.inF = cur; finishMut(); toast(_t('End trimmed')); } },
      '---',
      { ic: 'copy', label: _t('Duplicate layer'), fn: () => window.dupLayer?.() },
      { ic: 'copy', label: _t('Copy layer'), fn: () => copyLayerNow() },
      ...(copiedLayerJson ? [{ ic: 'paste', label: _t('Paste layer'), fn: () => pasteLayerNow() }] : []),
      { ic: 'parent', label: _t('Parent'), fn: () => openParentMenu(anchorEl, true) },
      '---',
      { ic: 'fliph', label: _t('Flip H'), disabled: !!l.lk, fn: () => window.flipH?.() },
      { ic: 'flipv', label: _t('Flip V'), disabled: !!l.lk, fn: () => window.flipV?.() },
      { ic: l.lk ? 'unlock' : 'lock', label: _t(l.lk ? 'Unlock' : 'Lock'), fn: () => { l.lk = l.lk ? 0 : 1; dirty++; scheduleSave(); ui(); } },
      '---',
      { ic: 'trash', label: _t('Delete'), danger: true, fn: () => { window.delAll?.(); if (!activeTarget()) close(); } },
    ];
    openPop(anchorEl, list, true);
  }

  function openKfMenu(li, kfi, anchorEl) {
    const l = layers[li];
    if (!l || !l.f || !l.f[kfi] || l.f[kfi].nk) return;
    sel = li;
    if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
    const list = [
      { ic: 'curve', label: _t('Curve'), fn: () => openCurveForCur({ kind: 'layer', item: l }, kfi) },
      { ic: 'copy', label: _t('Copy pose'), fn: () => {
        const p = l.f[kfi];
        copiedXform = { x: p.x, y: p.y, r: p.r, sx: p.sx, sy: p.sy, kx: p.kx || 0, ky: p.ky || 0 };
        toast(_t('Copied'));
      } },
      ...(copiedXform ? [{ ic: 'paste', label: _t('Paste pose'), fn: () => {
        snap(0);
        Object.assign(l.f[kfi], copiedXform);
        finishMut();
      } }] : []),
      '---',
      { ic: 'trash', label: _t('Remove keyframe'), danger: true, disabled: kfi === 0, fn: () => {
        if (kfi === 0) { toast(_t('Keep the first keyframe')); return; }
        snap(0);
        l.f[kfi].nk = true;
        finishMut();
        toast(_t('Keyframe removed'));
      } },
    ];
    openPop(anchorEl, list, true);
  }

  // ---- Native Left-to-Right Track Timeline (#kf-tl) ----
  function buildTimelineRows() {
    const rows = [];
    const fldList = typeof lfolders !== 'undefined' && Array.isArray(lfolders) ? lfolders : [];
    for (let i = layers.length - 1; i >= 0; i--) {
      rows.push({ kind: 'layer', idx: i, item: layers[i] });
    }
    fldList.forEach(f => {
      const hasKids = layers.some(l => l && l.folderId === f.id);
      if (f.group || (Array.isArray(f.f) && f.f.length) || !hasKids) {
        rows.unshift({ kind: 'folder', id: f.id, item: f });
      }
    });
    return rows;
  }

  function scrollSelectedRowIntoView() {
    const sc = document.querySelector('#kf-tl .kftl-scroll');
    const row = sc && sc.querySelector('.kftl-row.on');
    if (sc && row) {
      try { row.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (_) {}
    }
  }

  function showTlTip(host, clientX, clientY, text) {
    const tip = host && host.querySelector('#kftl-tip');
    if (!tip) return;
    const hr = host.getBoundingClientRect();
    tip.textContent = text;
    tip.classList.remove('off');
    const x = clamp(clientX - hr.left, 56, Math.max(60, hr.width - 56));
    const y = clamp(clientY - hr.top - 10, 26, Math.max(30, hr.height - 6));
    tip.style.left = Math.round(x) + 'px';
    tip.style.top = Math.round(y) + 'px';
  }

  function hideTlTip(host) {
    const tip = (host || $id('kf-tl'))?.querySelector('#kftl-tip');
    if (tip) tip.classList.add('off');
  }

  function syncToolStrip() {
    const tools = $id('kftl-tools');
    if (!tools) return;
    const tgt = activeTarget();
    const isL = !!(tgt && tgt.kind === 'layer');
    const l = isL ? tgt.item : null;
    const effIn = l && l.inF != null ? l.inF : 0;
    const effOut = l && l.outF != null && l.outF >= 0 ? l.outF : Math.max(0, frames - 1);
    const canSplit = !!(l && !l.lk && cur > effIn && cur <= effOut);
    const setDis = (act, dis) => {
      const b = tools.querySelector(`[data-tla="${act}"]`);
      if (b) b.disabled = !!dis;
    };
    setDis('split', !canSplit);
    setDis('dup', !isL);
    const sn = tools.querySelector('[data-tla="snap"]');
    if (sn) sn.classList.toggle('on', !!tlSnap);
    const zv = tools.querySelector('#kftl-zv');
    if (zv) zv.textContent = Math.round((tlU / 18) * 100) + '%';
  }

  function renderTimeline() {
    const host = $id('kf-tl');
    if (!host || cfg.animMethod !== 'kf') return;
    bindChromeOnce();
    ensureTlGrip();
    if (tlHeight > 0 && !document.body.classList.contains('tl-collapsed')) applyTlHeight(tlHeight);

    // Never tear down the DOM mid-drag (trim/kf/scrub update elements directly)
    if (tlDragState && tlDragState.kind !== 'reorder') return;

    let sc = host.querySelector('.kftl-scroll');
    const prevLeft = sc ? sc.scrollLeft : 0;
    const prevTop = sc ? sc.scrollTop : 0;

    if (!sc) {
      host.innerHTML =
        `<div class="kftl-tools" id="kftl-tools" role="toolbar" aria-label="Timeline actions">` +
          `<button type="button" class="kftl-tbtn" data-tla="split" title="${_esc(_t('Split here'))}">${_ic('split')}<span>${_esc(_t('Split'))}</span></button>` +
          `<button type="button" class="kftl-tbtn" data-tla="dup" title="${_esc(_t('Duplicate layer'))}">${_ic('copy')}<span>${_esc(_t('Duplicate'))}</span></button>` +
          `<button type="button" class="kftl-tbtn" data-tla="group" title="${_esc(_t('Empty Group'))}">${_ic('group')}<span>${_esc(_t('Group'))}</span></button>` +
          `<button type="button" class="kftl-tbtn" data-tla="null" title="Null">${_ic('nullobj')}<span>Null</span></button>` +
          `<button type="button" class="kftl-tbtn${tlSnap ? ' on' : ''}" data-tla="snap" title="Snap">${_ic('snap')}<span>Snap</span></button>` +
          `<button type="button" class="kftl-tbtn" data-tla="fit" title="Fit">${_ic('fit')}<span>Fit</span></button>` +
          `<span class="kftl-tsp"></span>` +
          `<div class="kftl-zpill">` +
            `<button type="button" data-tla="zm" aria-label="${_esc(_t('Zoom out'))}">−</button>` +
            `<span id="kftl-zv">100%</span>` +
            `<button type="button" data-tla="zp" aria-label="${_esc(_t('Zoom in'))}">+</button>` +
          `</div>` +
        `</div>` +
        `<div class="kftl-scroll"><div class="kftl-inner"></div></div>` +
        `<div class="kftl-tip off" id="kftl-tip" aria-hidden="true"></div>`;
      sc = host.querySelector('.kftl-scroll');
      bindTimelineEvents(host, sc);
    }

    host.classList.toggle('th-slim', !!thSlim);
    syncToolStrip();

    const inner = sc.querySelector('.kftl-inner');
    const hdW = getHdW(host);
    const u = tlU;
    const totF = Math.max(1, frames);
    const tracksW = PAD_L + Math.max(12, totF) * u + 220;
    const totalW = hdW + tracksW;
    const rate = Math.max(1, Math.round(fps || 12));
    const pxPerSec = rate * u;
    const secStep = pxPerSec >= 54 ? 1 : (pxPerSec >= 27 ? 2 : 5);
    const labelEvery = rate * secStep;
    const midEvery = secStep === 1 && pxPerSec >= 60 ? Math.max(1, Math.round(rate / 2)) : 0;
    const minEvery = u >= 12 ? 1 : (u >= 8 ? 2 : Math.max(2, Math.round(rate / 4)));
    const gridPx = Math.max(16, Math.round(labelEvery * u));

    let ticksH = '';
    for (let f = 0; f <= totF; f++) {
      const x = PAD_L + f * u;
      if (f % labelEvery === 0) {
        const s = f / rate;
        ticksH += `<i class="kftl-tk maj" style="left:${x}px"></i><span class="kftl-lbl" style="left:${x}px">${s}s</span>`;
      } else if (midEvery && f % midEvery === 0) {
        ticksH += `<i class="kftl-tk mid" style="left:${x}px"></i>`;
      } else if (f % minEvery === 0) {
        ticksH += `<i class="kftl-tk" style="left:${x}px"></i>`;
      }
    }
    ticksH += `<button type="button" class="kftl-plus" data-tla="ext2" style="left:${PAD_L + totF * u + 16}px" title="${_esc(_t('Add +2s'))}">${_esc(_t('Add +2s'))}</button>`;
    ticksH += `<div class="kftl-hknob" style="left:${PAD_L + cur * u}px" aria-hidden="true"></div>`;

    const rows = buildTimelineRows();
    const selFld = typeof window.__TF_GET_SEL_FOLDER === 'function' ? window.__TF_GET_SEL_FOLDER() : null;
    const canReorder = layers.length > 1;
    let rowsH =
      `<div class="kftl-end" style="left:${hdW + PAD_L + totF * u}px" aria-hidden="true"></div>` +
      `<div class="kftl-head" style="left:${hdW + PAD_L + cur * u}px" aria-hidden="true"></div>`;

    // Live Audio Waveform Track(s) from audio-editor.js (Visualizer-style!)
    const audClips = (window.__TF_AUDIO && typeof window.__TF_AUDIO.getTimelineClips === 'function')
      ? (window.__TF_AUDIO.getTimelineClips() || [])
      : [];
    if (audClips.length) {
      audClips.forEach(ac => {
        const sSec = Math.max(0, ac.start || 0);
        const clipDur = Math.max(0.15, (ac.trimOut || ac.dur || 2) - (ac.trimIn || 0));
        const ax = PAD_L + sSec * rate * u;
        const aw = Math.max(24, Math.round(clipDur * rate * u));
        let bars = '';
        if (ac.peaks && ac.peaks.length) {
          const cnt = Math.min(120, Math.max(12, Math.floor(aw / 4)));
          for (let i = 0; i < cnt; i++) {
            const idx = Math.floor((i / cnt) * ac.peaks.length);
            bars += `<i style="height:${Math.max(14, Math.round((ac.peaks[idx] || 0.2) * 90))}%"></i>`;
          }
        }
        rowsH +=
          `<div class="kftl-row is-aud${ac.muted ? ' is-hid' : ''}" data-audrow="${_esc(ac.id)}">` +
            `<div class="kftl-hd">` +
              `<span class="kftl-chev-sp"></span>` +
              `<span class="kftl-th is-aud">${_ic('music')}</span>` +
              `<button type="button" class="kftl-nm" data-tla="aud" title="${_esc(ac.name)}">${_esc(ac.name)}</button>` +
            `</div>` +
            `<div class="kftl-lane">` +
              `<div class="kftl-bar is-aud" data-tla="aud" style="left:${ax}px;width:${aw}px">` +
                `<div class="kftl-wave">${bars}</div>` +
                `<span class="kftl-bname">${_esc(ac.name)}</span>` +
              `</div>` +
            `</div>` +
          `</div>`;
      });
    }

    if (rows.length) {
      rows.forEach((rw, rIdx) => {
        if (rw.kind === 'folder') {
          const fld = rw.item;
          const on = !!(selFld && selFld.id === fld.id);
          const vis = fld.vis !== 0;
          const bw = Math.max(24, totF * u);
          let kfs = '';
          if (Array.isArray(fld.f)) {
            for (let i = 0; i < Math.min(fld.f.length, totF); i++) {
              if (fld.f[i] && !fld.f[i].nk) {
                kfs += `<i class="kftl-kf${i === cur && on ? ' on' : ''}" style="left:${i * u + u * 0.5}px"></i>`;
              }
            }
          }
          rowsH +=
            `<div class="kftl-row is-fld${on ? ' on' : ''}${vis ? '' : ' is-hid'}" data-kff="${_esc(fld.id)}" data-ri="${rIdx}">` +
              `<div class="kftl-hd">` +
                `<span class="kftl-chev-sp"></span>` +
                `<button type="button" class="kftl-eye" data-feye="${_esc(fld.id)}" aria-label="${_esc(_t('Show or hide'))}">${_ic(vis ? 'eye' : 'eyeoff')}</button>` +
                `<span class="kftl-th is-fld">${_ic('group')}</span>` +
                `<button type="button" class="kftl-nm" data-sf="${_esc(fld.id)}">${_esc(fld.name)}</button>` +
              `</div>` +
              `<div class="kftl-lane">` +
                `<div class="kftl-bar is-fld${on ? ' on' : ''}" data-sf="${_esc(fld.id)}" style="left:${PAD_L}px;width:${bw}px;--kbc:var(--c3)">` +
                  `<span class="kftl-bic">${_ic('group')}</span>` +
                  `<span class="kftl-bname">${_esc(fld.name)}</span>` +
                  `<span class="kftl-blen">${_esc(fmtSec(totF))}</span>${kfs}` +
                `</div>` +
              `</div>` +
            `</div>`;
          return;
        }
        const li = rw.idx;
        const l = rw.item;
        const on = li === sel && !selFld;
        const vis = l.vis !== 0;
        const ltype = layerTypeKey(l);
        const typeIc = layerTypeIcon(l);
        const lenL = Math.max(1, (l.f && l.f.length) || totF);
        const inF = clamp(l.inF != null ? l.inF : 0, 0, Math.max(0, totF - 1));
        const outF = clamp(l.outF != null && l.outF >= 0 ? l.outF : Math.max(0, totF - 1), inF, Math.max(0, totF - 1));
        const bx = PAD_L + inF * u;
        const span = outF - inF + 1;
        const bw = Math.max(24, span * u);
        const th = (!l.isNull && syms[l.s] && syms[l.s].th) ? syms[l.s].th : '';
        const fxList = Array.isArray(l.effects) ? l.effects : [];
        const kfList = [];
        let kfs = '';
        for (let i = 0; i < Math.min(lenL, totF); i++) {
          if (l.f[i] && !l.f[i].nk) {
            kfList.push(i);
            const rel = (i - inF) * u + u * 0.5;
            if (rel >= -4 && rel <= bw + 4) {
              kfs += `<i class="kftl-kf${i === cur && on ? ' on' : ''}" data-kfi="${i}" data-li="${li}" style="left:${rel}px" title="${fmtSec(i)}"></i>`;
            }
          }
        }
        const hasSub = fxList.length > 0 || kfList.length > 1;
        const isExp = hasSub && expandedRows.has(l.id);
        const durTxt = bw >= 82 ? fmtSec(span) : '';
        const nmTxt = bw >= 54 ? l.n : '';

        rowsH +=
          `<div class="kftl-row${on ? ' on' : ''}${vis ? '' : ' is-hid'}" data-kfl="${li}" data-ltype="${ltype}" data-ri="${rIdx}">` +
            `<div class="kftl-hd">` +
              (hasSub
                ? `<button type="button" class="kftl-chev${isExp ? ' on' : ''}" data-exp="${l.id}" aria-label="Details">${_ic('caretright')}</button>`
                : `<span class="kftl-chev-sp"></span>`) +
              (canReorder ? `<button type="button" class="kftl-grip" data-rg="${li}" aria-label="${_esc(_t('Reorder layer'))}">${_ic('grip')}</button>` : '') +
              `<button type="button" class="kftl-eye" data-leye="${li}" aria-label="${_esc(_t('Show or hide'))}">${_ic(vis ? 'eye' : 'eyeoff')}</button>` +
              `<span class="kftl-th t-${ltype}">${l.isNull ? _ic('nullobj') : (th ? `<img src="${th}" alt="">` : _ic(typeIc))}</span>` +
              `<button type="button" class="kftl-nm" data-sl="${li}" title="${_esc(l.n)}">${_esc(l.n)}</button>` +
              (fxList.length ? `<button type="button" class="kftl-tbadge fx" data-lfxopen="${li}" title="${_esc(_t('Effects'))}">FX ${fxList.length}</button>` : '') +
              `<button type="button" class="kftl-lock${l.lk ? ' on' : ''}" data-llock="${li}" aria-label="${_esc(_t(l.lk ? 'Unlock' : 'Lock'))}">${_ic(l.lk ? 'lock' : 'unlock')}</button>` +
            `</div>` +
            `<div class="kftl-lane">` +
              `<div class="kftl-bar t-${ltype}${on ? ' on' : ''}${l.lk ? ' is-lk' : ''}" data-sl="${li}" data-li="${li}" style="left:${bx}px;width:${bw}px;--kbc:${layerTone(l)}">` +
                `<i class="kftl-tr l" data-tr="l" data-li="${li}" title="${_esc(_t('Drag handle to trim or extend'))}"></i>` +
                (bw >= 38 ? `<span class="kftl-bic">${_ic(typeIc)}</span>` : '') +
                (nmTxt ? `<span class="kftl-bname">${_esc(nmTxt)}</span>` : '') +
                (fxList.length && bw >= 110 ? `<span class="kftl-clbadge">FX ${fxList.length}</span>` : '') +
                (durTxt ? `<span class="kftl-blen">${_esc(durTxt)}</span>` : '') +
                `${kfs}` +
                `<i class="kftl-tr r" data-tr="r" data-li="${li}" title="${_esc(_t('Drag handle to trim or extend'))}"></i>` +
              `</div>` +
            `</div>` +
          `</div>`;

        if (isExp) {
          if (fxList.length > 0) {
            const chips = fxList.map((fx, fi) => {
              const def = window.TFFX && Array.isArray(window.TFFX.EFFECTS) ? window.TFFX.EFFECTS.find(x => x.id === fx.id) : null;
              return `<span class="kftl-fxchip${fx.on !== false ? '' : ' off'}" data-lfxopen="${li}">` +
                `<button type="button" class="kftl-fxdot" data-kfxtog="${li}" data-fi="${fi}" title="${fx.on !== false ? 'On' : 'Off'}"></button>` +
                `<span>${_esc(def ? def.n : fx.id)}</span>` +
              `</span>`;
            }).join('');
            rowsH +=
              `<div class="kftl-row is-sub">` +
                `<div class="kftl-hd is-sub"><span class="kftl-typeic fx">${_ic('fx')}</span><small>FX (${fxList.length})</small><button type="button" class="kftl-subadd" data-lfxopen="${li}" title="${_esc(_t('Effects'))}">${_ic('plus')}</button></div>` +
                `<div class="kftl-lane is-fxlane">${chips}</div>` +
              `</div>`;
          }
          if (kfList.length > 1) {
            rowsH +=
              `<div class="kftl-row is-sub">` +
                `<div class="kftl-hd is-sub"><span class="kftl-typeic kf">${_ic('diamond')}</span><small>Keyframes (${kfList.length})</small></div>` +
                `<div class="kftl-lane">` +
                  kfList.map(ki => `<button type="button" class="kftl-akf${ki === cur && on ? ' on' : ''}" data-kfj-li="${li}" data-kfj-f="${ki}" style="left:${PAD_L + ki * u + u * 0.5}px" title="${fmtSec(ki)}">${_ic('diamond')}</button>`).join('') +
                `</div>` +
              `</div>`;
          }
        }
      });
    }

    inner.style.width = totalW + 'px';
    inner.innerHTML =
      `<div class="kftl-top">` +
        `<div class="kftl-corner">` +
          `<span class="kftl-clbl">${_esc(_t('Layers'))}</span>` +
          `<button type="button" class="kftl-thtog" id="kftl-th-tog" title="${thSlim ? 'Expand' : 'Compact'}">${_ic('caretright')}</button>` +
        `</div>` +
        `<div class="kftl-ruler">${ticksH}</div>` +
      `</div>` +
      `<div class="kftl-rows" style="--kftl-grid-px:${gridPx}px;--kftl-padl:${PAD_L}px">${rowsH}</div>`;

    sc.scrollLeft = prevLeft;
    sc.scrollTop = prevTop;
    syncPlayhead(false);
  }

  function syncPlayhead(ensureVisible = false) {
    if (cfg.animMethod !== 'kf') return;
    const host = $id('kf-tl');
    if (host) {
      const hdW = getHdW(host);
      const px = PAD_L + cur * tlU;
      const knob = host.querySelector('.kftl-hknob');
      const head = host.querySelector('.kftl-head');
      if (knob) knob.style.left = px + 'px';
      if (head) head.style.left = (hdW + px) + 'px';
      const sc = host.querySelector('.kftl-scroll');
      const isP = typeof playing !== 'undefined' && playing;
      if (sc && !tlDragState && !tlPinch && (isP || ensureVisible)) {
        const visW = Math.max(80, sc.clientWidth - hdW);
        if (px < sc.scrollLeft + 12) sc.scrollLeft = Math.max(0, px - 28);
        else if (px > sc.scrollLeft + visW - 24) sc.scrollLeft = Math.max(0, px - visW + 48);
      }
    }
  }

  function bindTimelineEvents(host, sc) {
    if (tlBound) return;
    tlBound = true;

    const scrubFromClientX = clientX => {
      const ruler = sc.querySelector('.kftl-ruler');
      if (!ruler) return;
      const rr = ruler.getBoundingClientRect();
      const nf = clamp(Math.round((clientX - rr.left - PAD_L) / tlU), 0, Math.max(0, frames - 1));
      if (nf !== cur) {
        cur = nf;
        syncPlayhead(false);
        if (typeof draw === 'function') draw(true);
        clearTimeout(tlScrubTimer);
        tlScrubTimer = setTimeout(() => {
          if (isOpen) renderDock();
          if (typeof window.sync === 'function' && typeof inspOpen !== 'undefined' && inspOpen) window.sync();
        }, 70);
      }
    };

    const applyTrimDrag = d => {
      const l = layers[d.li];
      if (!l || !d.barEl) return;
      const dx = (d.cx - d.sx) + (sc.scrollLeft - d.sl0);
      if (!d.moved && Math.abs(dx) > 3) {
        d.moved = true;
        if (!d.snapped) { snap(0); d.snapped = true; }
      }
      if (!d.moved) return;

      const u = tlU;
      const df = Math.round(dx / u);
      const curIn = l.inF != null ? l.inF : 0;
      const curOut = l.outF != null && l.outF >= 0 ? l.outF : frames - 1;
      let changed = false;

      if (d.kind === 'triml') {
        let nextIn = clamp(d.in0 + df, 0, curOut);
        if (tlSnap && Math.abs((nextIn - cur) * u) <= 8 && cur <= curOut) nextIn = cur;
        if (nextIn !== curIn) {
          l.inF = nextIn === 0 ? null : nextIn;
          changed = true;
        }
      } else {
        let nextOut = clamp(d.out0 + df, curIn, Math.max(d.frames0 + 600, 1200));
        if (tlSnap && Math.abs((nextOut - cur) * u) <= 8 && cur >= curIn) nextOut = cur;
        if (nextOut >= frames) {
          if (!d.grew) {
            layers.forEach(other => {
              if (other && other !== l && (other.outF == null || other.outF < 0)) {
                other.outF = Math.max(other.inF != null ? other.inF : 0, d.frames0 - 1);
              }
            });
            d.grew = true;
          }
          growFramesSilent(nextOut + 1);
          const inner = sc.querySelector('.kftl-inner');
          const endX = PAD_L + frames * u;
          if (inner) inner.style.width = (d.hdW + endX + 260) + 'px';
          const endLn = sc.querySelector('.kftl-end');
          if (endLn) endLn.style.left = (d.hdW + endX) + 'px';
          const plusB = sc.querySelector('.kftl-plus');
          if (plusB) plusB.style.left = (endX + 16) + 'px';
        }
        if (nextOut !== curOut) {
          l.outF = nextOut;
          changed = true;
        }
      }

      const effIn = l.inF != null ? l.inF : 0;
      const effOut = l.outF != null && l.outF >= 0 ? l.outF : frames - 1;
      const span = effOut - effIn + 1;
      const bx = PAD_L + effIn * u;
      const bw = Math.max(22, span * u);
      d.barEl.style.left = bx + 'px';
      d.barEl.style.width = bw + 'px';
      const blen = d.barEl.querySelector('.kftl-blen');
      if (blen) blen.textContent = bw >= 40 ? fmtSec(span) : '';
      d.barEl.querySelectorAll('.kftl-kf[data-kfi]').forEach(kf => {
        const ki = +kf.dataset.kfi;
        const rel = (ki - effIn) * u + u * 0.5;
        kf.style.left = rel + 'px';
        kf.style.display = (rel >= -4 && rel <= bw + 4) ? '' : 'none';
      });

      const br = d.barEl.getBoundingClientRect();
      const anchorX = d.kind === 'triml' ? br.left : br.right;
      showTlTip(host, anchorX, br.top, `${fmtSec(effIn)} – ${fmtSec(effOut + 1)} · ${fmtSec(span)}`);

      if (changed && typeof draw === 'function') draw(true);
    };

    const clearDragTimers = d => {
      if (!d) return;
      if (d.holdTimer) { clearTimeout(d.holdTimer); d.holdTimer = 0; }
      if (d.menuTimer) { clearTimeout(d.menuTimer); d.menuTimer = 0; }
      if (d.visTimer) { clearTimeout(d.visTimer); d.visTimer = 0; }
      if (d.holdEl) d.holdEl.classList.remove('lp-hold');
    };

    const syncTimelineEndDom = hdW => {
      const inner = sc.querySelector('.kftl-inner');
      const endX = PAD_L + frames * tlU;
      if (inner) inner.style.width = (hdW + endX + 260) + 'px';
      const endLn = sc.querySelector('.kftl-end');
      if (endLn) endLn.style.left = (hdW + endX) + 'px';
      const plusB = sc.querySelector('.kftl-plus');
      if (plusB) plusB.style.left = (endX + 16) + 'px';
    };

    const applyMoveDrag = d => {
      const l = layers[d.li];
      if (!l || !d.barEl) return;
      if (l.lk) {
        if (!d.lockWarned) { d.lockWarned = true; toast(_t('This layer is locked')); }
        return;
      }
      const dx = (d.cx - d.sx) + (sc.scrollLeft - d.sl0);
      if (!d.moved && Math.abs(dx) > 4) {
        d.moved = true;
        clearDragTimers(d);
        if (!d.snapped) { snap(0); d.snapped = true; }
      }
      if (!d.moved) return;

      const u = tlU;
      const span = d.out0 - d.in0;
      const minDf = -d.in0;
      const maxDf = Math.max(d.frames0 + 600, 1200) - d.out0;
      let df = clamp(Math.round(dx / u), minDf, maxDf);
      if (tlSnap) {
        if (Math.abs((d.in0 + df) * u) <= 8) df = -d.in0;
        else if (Math.abs((d.in0 + df - cur) * u) <= 8) df = clamp(cur - d.in0, minDf, maxDf);
        else if (Math.abs((d.out0 + df - cur) * u) <= 8) df = clamp(cur - d.out0, minDf, maxDf);
      }

      const nextIn = d.in0 + df;
      const nextOut = d.out0 + df;

      if (df !== d.lastDf) {
        d.lastDf = df;
        if (nextOut >= frames) {
          if (!d.grew) {
            layers.forEach(other => {
              if (other && other !== l && (other.outF == null || other.outF < 0)) {
                other.outF = Math.max(other.inF != null ? other.inF : 0, d.frames0 - 1);
              }
            });
            d.grew = true;
          }
          growFramesSilent(nextOut + 1);
          syncTimelineEndDom(d.hdW);
        }
        const f0 = d.f0;
        const base = f0[0] ? { ...f0[0] } : (typeof D === 'function' ? D() : { x: 0, y: 0, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, p: 0, v: 1 });
        delete base.nk; delete base.tw; delete base.rotDir; delete base.rotTimes;
        const needLen = Math.max(frames, f0.length + Math.max(0, df), nextOut + 1);
        const nextF = new Array(needLen);
        nextF[0] = { ...base };
        for (let i = 1; i < needLen; i++) nextF[i] = { ...base, nk: true };
        for (let i = 0; i < f0.length; i++) {
          const src = f0[i];
          if (!src || src.nk) continue;
          const ni = i + df;
          if (ni >= 0 && ni < needLen) {
            nextF[ni] = { ...src };
            delete nextF[ni].nk;
          } else if (ni < 0) {
            nextF[0] = { ...src };
            delete nextF[0].nk;
          }
        }
        l.f = nextF;
        l.inF = nextIn === 0 ? null : nextIn;
        l.outF = nextOut;
        if (typeof draw === 'function') draw(true);
      }

      d.barEl.style.left = (PAD_L + nextIn * u) + 'px';
      const br = d.barEl.getBoundingClientRect();
      showTlTip(host, br.left + br.width / 2, br.top, `${fmtSec(nextIn)} – ${fmtSec(nextOut + 1)} · ${fmtSec(span + 1)}`);
    };

    const startTrimAutoScroll = d => {
      if (d.raf) return;
      const tick = () => {
        if (tlDragState !== d) return;
        const sr = sc.getBoundingClientRect();
        const leftEdge = sr.left + d.hdW + 30;
        const rightEdge = sr.right - 30;
        let step = 0;
        if (d.cx > rightEdge) step = Math.min(12, Math.ceil((d.cx - rightEdge) * 0.35));
        else if (d.cx < leftEdge && sc.scrollLeft > 0) step = -Math.min(12, Math.ceil((leftEdge - d.cx) * 0.35));
        if (step !== 0) {
          if (step > 0 && (d.kind === 'trimr' || d.kind === 'move')) {
            const inner = sc.querySelector('.kftl-inner');
            const needW = sc.scrollLeft + sc.clientWidth + step + 180;
            if (inner && needW > inner.offsetWidth) inner.style.width = needW + 'px';
          }
          const before = sc.scrollLeft;
          sc.scrollLeft = Math.max(0, before + step);
          if (sc.scrollLeft !== before || step > 0) {
            if (d.kind === 'move') applyMoveDrag(d);
            else applyTrimDrag(d);
          }
        }
        d.raf = requestAnimationFrame(tick);
      };
      d.raf = requestAnimationFrame(tick);
    };

    const activateMove = d => {
      if (tlDragState !== d || d.kind !== 'move-wait') return;
      d.kind = 'move';
      d.holdTimer = 0;
      if (d.barEl) {
        d.barEl.classList.remove('lp-hold');
        d.barEl.classList.add('is-move');
        const br = d.barEl.getBoundingClientRect();
        showTlTip(host, br.left + br.width / 2, br.top, `${fmtSec(d.in0)} – ${fmtSec(d.out0 + 1)} · ${fmtSec(d.out0 - d.in0 + 1)}`);
      }
      if (d.isTouch) {
        try { if (typeof navigator.vibrate === 'function') navigator.vibrate(10); } catch (_) {}
      }
      startTrimAutoScroll(d);
    };

    sc.addEventListener('scroll', () => {
      if (tlDragState && (tlDragState.kind === 'move-wait' || tlDragState.kind === 'hd-wait')) {
        clearDragTimers(tlDragState);
        tlDragState = null;
      }
    }, { passive: true });

    // Prevent browser from hijacking trim/kf/grip/ruler/active-move touches into native scroll
    sc.addEventListener('touchstart', e => {
      if (e.touches.length === 2) {
        if (tlDragState && (tlDragState.kind === 'move-wait' || tlDragState.kind === 'hd-wait')) {
          clearDragTimers(tlDragState);
          tlDragState = null;
        }
        tlPinch = {
          d0: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY) || 1,
          u0: tlU,
        };
        return;
      }
      if (e.touches.length === 1 && e.target.closest('.kftl-tr, .kftl-kf, .kftl-grip, .kftl-ruler') && !e.target.closest('.kftl-plus')) {
        e.preventDefault();
      }
    }, { passive: false });
    sc.addEventListener('touchmove', e => {
      if (tlPinch && e.touches.length === 2) {
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY) || 1;
        const nu = clamp(Math.round(tlPinch.u0 * (d / tlPinch.d0)), 6, 48);
        if (nu !== tlU) { tlU = nu; renderTimeline(); }
        return;
      }
      if (tlDragState && (tlDragState.kind === 'move' || tlDragState.kind === 'reorder')) {
        e.preventDefault();
      }
    }, { passive: false });
    sc.addEventListener('touchend', () => { if (tlPinch) tlPinch = null; }, { passive: true });

    sc.addEventListener('wheel', e => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        tlU = clamp(tlU + (e.deltaY < 0 ? 3 : -3), 6, 48);
        renderTimeline();
      }
    }, { passive: false });

    sc.addEventListener('contextmenu', e => {
      if (cfg.animMethod !== 'kf') return;
      const anchor = makePtAnchor(e.clientX, e.clientY);
      const kfEl = e.target.closest('.kftl-kf[data-kfi]');
      if (kfEl) {
        e.preventDefault(); e.stopPropagation();
        if (Date.now() < tlBlockClickUntil) return;
        openKfMenu(+kfEl.dataset.li, +kfEl.dataset.kfi, anchor);
        return;
      }
      const bar = e.target.closest('.kftl-bar[data-li]:not(.is-fld)');
      if (bar) {
        e.preventDefault(); e.stopPropagation();
        if (Date.now() < tlBlockClickUntil) return;
        openClipMenu(+bar.dataset.li, anchor);
        return;
      }
      const fldBar = e.target.closest('.kftl-bar.is-fld[data-sf]');
      if (fldBar) {
        e.preventDefault(); e.stopPropagation();
        if (Date.now() < tlBlockClickUntil) return;
        window.__TF_SET_SEL_FOLDER?.(fldBar.dataset.sf);
        openMoreLayerMenu(anchor, true);
        return;
      }
      const hd = e.target.closest('.kftl-hd');
      if (hd) {
        e.preventDefault(); e.stopPropagation();
        if (Date.now() < tlBlockClickUntil) return;
        const row = hd.closest('.kftl-row');
        if (row && row.dataset.kfl != null) {
          sel = +row.dataset.kfl;
          window.__TF_SET_SEL_FOLDER?.(null);
          openMoreLayerMenu(anchor, true);
        } else if (row && row.dataset.kff) {
          window.__TF_SET_SEL_FOLDER?.(row.dataset.kff);
          openMoreLayerMenu(anchor, true);
        }
      }
    });

    sc.addEventListener('pointerdown', e => {
      if (cfg.animMethod !== 'kf') return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const tr = e.target.closest('.kftl-tr');
      if (tr) {
        e.stopPropagation(); e.preventDefault();
        const li = +tr.dataset.li, l = layers[li];
        const barEl = tr.closest('.kftl-bar');
        if (!l || !barEl) return;
        stopPlay();
        sel = li;
        if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
        sc.querySelectorAll('.kftl-bar.on, .kftl-row.on').forEach(el => el.classList.remove('on'));
        barEl.classList.add('on', 'is-trim');
        barEl.closest('.kftl-row')?.classList.add('on');
        tlDragState = {
          kind: tr.dataset.tr === 'l' ? 'triml' : 'trimr',
          li,
          pid: e.pointerId,
          handleEl: tr,
          barEl,
          sx: e.clientX,
          cx: e.clientX,
          sl0: sc.scrollLeft,
          hdW: getHdW(host),
          in0: l.inF != null ? l.inF : 0,
          out0: l.outF != null && l.outF >= 0 ? l.outF : frames - 1,
          frames0: frames,
          grew: false,
          snapped: false,
          moved: false,
          raf: 0,
        };
        try { tr.setPointerCapture(e.pointerId); } catch (_) {}
        startTrimAutoScroll(tlDragState);
        return;
      }

      const kfEl = e.target.closest('.kftl-kf[data-kfi]');
      if (kfEl) {
        e.stopPropagation(); e.preventDefault();
        stopPlay();
        const li = +kfEl.dataset.li, from = +kfEl.dataset.kfi;
        const d = { kind: 'kf', li, from, to: from, el: kfEl, sx: e.clientX, sy: e.clientY, sl0: sc.scrollLeft, pid: e.pointerId, moved: false, menuOpened: false, holdTimer: 0 };
        d.holdTimer = setTimeout(() => {
          if (tlDragState !== d || d.moved) return;
          d.menuOpened = true;
          tlDragState = null;
          tlBlockClickUntil = Date.now() + 480;
          try { kfEl.releasePointerCapture(d.pid); } catch (_) {}
          try { if (typeof navigator.vibrate === 'function') navigator.vibrate(12); } catch (_) {}
          openKfMenu(li, from, makePtAnchor(d.sx, d.sy));
        }, 420);
        tlDragState = d;
        try { kfEl.setPointerCapture(e.pointerId); } catch (_) {}
        return;
      }

      const grip = e.target.closest('.kftl-grip[data-rg]');
      if (grip) {
        e.stopPropagation(); e.preventDefault();
        const li = +grip.dataset.rg;
        grip.closest('.kftl-row')?.classList.add('is-drag');
        tlDragState = { kind: 'reorder', li, sy: e.clientY, pid: e.pointerId, moved: false };
        try { sc.setPointerCapture(e.pointerId); } catch (_) {}
        return;
      }

      const barEl = e.target.closest('.kftl-bar[data-li]:not(.is-fld)');
      if (barEl) {
        const li = +barEl.dataset.li, l = layers[li];
        if (!l) return;
        const isTouch = e.pointerType !== 'mouse';
        const d = {
          kind: 'move-wait',
          isTouch,
          li,
          pid: e.pointerId,
          barEl,
          holdEl: barEl,
          sx: e.clientX,
          sy: e.clientY,
          cx: e.clientX,
          sl0: sc.scrollLeft,
          hdW: getHdW(host),
          in0: l.inF != null ? l.inF : 0,
          out0: l.outF != null && l.outF >= 0 ? l.outF : frames - 1,
          frames0: frames,
          f0: Array.isArray(l.f) ? l.f.map(ff => ff ? { ...ff } : null) : [],
          lastDf: 0,
          grew: false,
          snapped: false,
          moved: false,
          raf: 0,
          holdTimer: 0,
          menuTimer: 0,
        };
        if (isTouch) {
          d.holdTimer = setTimeout(() => activateMove(d), 190);
        }
        d.menuTimer = setTimeout(() => {
          if (tlDragState !== d || d.moved) return;
          clearDragTimers(d);
          if (d.raf) cancelAnimationFrame(d.raf);
          if (d.barEl) d.barEl.classList.remove('is-move');
          hideTlTip(host);
          tlDragState = null;
          tlBlockClickUntil = Date.now() + 500;
          try { if (typeof navigator.vibrate === 'function') navigator.vibrate(14); } catch (_) {}
          openClipMenu(li, makePtAnchor(d.sx, d.sy));
        }, isTouch ? 520 : 480);
        tlDragState = d;
        return;
      }

      const hd = e.target.closest('.kftl-hd');
      if (hd && !e.target.closest('.kftl-eye, .kftl-grip')) {
        const row = hd.closest('.kftl-row');
        if (!row) return;
        const isLay = row.dataset.kfl != null;
        const li = isLay ? +row.dataset.kfl : -1;
        const fid = row.dataset.kff || '';
        const d = {
          kind: 'hd-wait',
          isLay,
          li,
          fid,
          row,
          holdEl: hd,
          pid: e.pointerId,
          sx: e.clientX,
          sy: e.clientY,
          readyReorder: false,
          holdTimer: 0,
          menuTimer: 0,
          visTimer: 0,
        };
        d.visTimer = setTimeout(() => { if (tlDragState === d) hd.classList.add('lp-hold'); }, 130);
        if (isLay && layers.length > 1) {
          d.holdTimer = setTimeout(() => { if (tlDragState === d) d.readyReorder = true; }, 190);
        }
        d.menuTimer = setTimeout(() => {
          if (tlDragState !== d) return;
          clearDragTimers(d);
          tlDragState = null;
          tlBlockClickUntil = Date.now() + 480;
          try { if (typeof navigator.vibrate === 'function') navigator.vibrate(12); } catch (_) {}
          if (isLay && layers[li]) {
            sel = li;
            window.__TF_SET_SEL_FOLDER?.(null);
            openMoreLayerMenu(makePtAnchor(d.sx, d.sy), true);
          } else if (fid) {
            window.__TF_SET_SEL_FOLDER?.(fid);
            openMoreLayerMenu(makePtAnchor(d.sx, d.sy), true);
          }
        }, 410);
        tlDragState = d;
        return;
      }

      const ruler = e.target.closest('.kftl-ruler');
      if (ruler && !e.target.closest('.kftl-plus')) {
        e.preventDefault();
        stopPlay();
        tlDragState = { kind: 'scrub', pid: e.pointerId, moved: true };
        try { ruler.setPointerCapture(e.pointerId); } catch (_) {}
        scrubFromClientX(e.clientX);
      }
    });

    window.addEventListener('pointermove', e => {
      if (!tlDragState || e.pointerId !== tlDragState.pid) return;
      const d = tlDragState;
      if (d.kind === 'triml' || d.kind === 'trimr') {
        d.cx = e.clientX;
        applyTrimDrag(d);
      } else if (d.kind === 'move-wait') {
        const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
        if (!d.isTouch) {
          if (Math.abs(dx) > 5 && Math.abs(dx) >= Math.abs(dy)) {
            stopPlay();
            activateMove(d);
            d.cx = e.clientX;
            applyMoveDrag(d);
          } else if (Math.abs(dy) > 8) {
            clearDragTimers(d);
            tlDragState = null;
          }
        } else if (Math.hypot(dx, dy) > 8) {
          clearDragTimers(d);
          tlDragState = null;
        }
      } else if (d.kind === 'move') {
        d.cx = e.clientX;
        applyMoveDrag(d);
      } else if (d.kind === 'hd-wait') {
        const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
        if (d.readyReorder && d.isLay && Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          clearDragTimers(d);
          d.row.classList.add('is-drag');
          tlDragState = { kind: 'reorder', li: d.li, sy: e.clientY, pid: d.pid, moved: false };
          try { sc.setPointerCapture(d.pid); } catch (_) {}
        } else if (Math.hypot(dx, dy) > 9) {
          clearDragTimers(d);
          tlDragState = null;
        }
      } else if (d.kind === 'scrub') {
        scrubFromClientX(e.clientX);
      } else if (d.kind === 'kf') {
        const dx = (e.clientX - d.sx) + (sc.scrollLeft - d.sl0);
        if (Math.abs(dx) > 4 || Math.abs(e.clientY - d.sy) > 6) {
          if (d.holdTimer) { clearTimeout(d.holdTimer); d.holdTimer = 0; }
        }
        if (Math.abs(dx) > 4) d.moved = true;
        if (!d.moved) return;
        d.to = clamp(d.from + Math.round(dx / tlU), 0, Math.max(0, frames - 1));
        const l = layers[d.li];
        if (l && d.el) {
          const inF = l.inF != null ? l.inF : 0;
          d.el.style.left = ((d.to - inF) * tlU + tlU * 0.5) + 'px';
          const er = d.el.getBoundingClientRect();
          showTlTip(host, er.left + er.width / 2, er.top, `${fmtSec(d.to)} · F${d.to + 1}`);
        }
      } else if (d.kind === 'reorder') {
        const dy = e.clientY - d.sy;
        if (Math.abs(dy) >= 32) {
          const step = dy > 0 ? -1 : 1;
          const ni = clamp(d.li + step, 0, layers.length - 1);
          if (ni !== d.li) {
            if (!d.moved) { snap(0); d.moved = true; }
            const [movedL] = layers.splice(d.li, 1);
            layers.splice(ni, 0, movedL);
            if (sel === d.li) sel = ni;
            else if (sel > d.li && sel <= ni) sel--;
            else if (sel < d.li && sel >= ni) sel++;
            d.li = ni;
            d.sy = e.clientY;
            renderTimeline();
            sc.querySelector(`.kftl-row[data-kfl="${ni}"]`)?.classList.add('is-drag');
            draw(true);
          }
        }
      }
    });

    const endTlPtr = e => {
      if (!tlDragState || e.pointerId !== tlDragState.pid) return;
      const d = tlDragState;
      tlDragState = null;
      clearDragTimers(d);
      if (d.raf) cancelAnimationFrame(d.raf);
      if (d.handleEl) { try { d.handleEl.releasePointerCapture(d.pid); } catch (_) {} }
      if (d.barEl) d.barEl.classList.remove('is-trim', 'is-move');
      hideTlTip(host);
      sc.querySelectorAll('.kftl-row.is-drag').forEach(r => r.classList.remove('is-drag'));

      if (d.kind === 'move-wait' || d.kind === 'hd-wait') return;
      if (d.kind === 'scrub') {
        if (isOpen) renderDock();
        syncChrome();
        return;
      }
      if (d.moved) {
        tlBlockClickUntil = Date.now() + 200;
        if (d.kind === 'kf' && d.to !== d.from && layers[d.li]) {
          const l = layers[d.li];
          if (l.f[d.from] && !l.f[d.from].nk && d.from > 0) {
            snap(0);
            const movedKf = { ...l.f[d.from] };
            delete movedKf.nk;
            l.f[d.to] = movedKf;
            l.f[d.from] = { ...pose(l, d.from), nk: true };
            cur = d.to;
          }
        }
        if (d.grew && typeof window.invalidateThumbs === 'function') window.invalidateThumbs();
        ui();
      } else if (d.kind === 'triml' || d.kind === 'trimr') {
        tlBlockClickUntil = Date.now() + 180;
        ui();
      } else if (d.kind === 'kf' && !d.menuOpened) {
        sel = d.li;
        cur = d.from;
        if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
        open('xform');
        ui();
      }
    };
    window.addEventListener('pointerup', endTlPtr);
    window.addEventListener('pointercancel', endTlPtr);

    host.addEventListener('click', e => {
      const thTog = e.target.closest('#kftl-th-tog');
      if (thTog) {
        e.stopPropagation();
        thSlim = !thSlim;
        try { localStorage.setItem('tf_kf_th_slim', thSlim ? '1' : '0'); } catch (_) {}
        host.classList.toggle('th-slim', thSlim);
        renderTimeline();
        return;
      }
      const tlaH = e.target.closest('#kftl-tools [data-tla]');
      if (tlaH) {
        closePop();
        const a = tlaH.dataset.tla;
        if (a === 'split') splitSelectedAtPlayhead();
        else if (a === 'dup') { if (layers[sel]) window.dupLayer?.(); }
        else if (a === 'group') window.__TF_ADD_GROUP?.();
        else if (a === 'null') window.__TF_ADD_NULL?.();
        else if (a === 'snap') {
          tlSnap = !tlSnap;
          try { localStorage.setItem('tf_kf_snap', tlSnap ? '1' : '0'); } catch (_) {}
          syncToolStrip();
        }
        else if (a === 'fit') fitTimelineZoom();
        else if (a === 'zm') { tlU = clamp(tlU - 4, 6, 48); renderTimeline(); }
        else if (a === 'zp') { tlU = clamp(tlU + 4, 6, 48); renderTimeline(); }
        else if (a === 'aud') window.__TF_AUDIO?.open?.();
        return;
      }
    });

    sc.addEventListener('click', e => {
      if (Date.now() < tlBlockClickUntil) return;
      closePop();
      const expB = e.target.closest('[data-exp]');
      if (expB) {
        e.stopPropagation();
        const id = +expB.dataset.exp;
        if (expandedRows.has(id)) expandedRows.delete(id);
        else expandedRows.add(id);
        renderTimeline();
        return;
      }
      const fxt = e.target.closest('[data-kfxtog]');
      if (fxt) {
        e.stopPropagation();
        const li = +fxt.dataset.kfxtog, fi = +fxt.dataset.fi;
        const l = layers[li];
        if (l && Array.isArray(l.effects) && l.effects[fi]) {
          snap(0);
          l.effects[fi].on = l.effects[fi].on === false ? true : false;
          dirty++; scheduleSave(); draw(true); renderTimeline();
          if (isOpen && sel === li) renderDock();
        }
        return;
      }
      const fxo = e.target.closest('[data-lfxopen]');
      if (fxo) {
        e.stopPropagation();
        const li = +fxo.dataset.lfxopen;
        if (layers[li]) {
          stopPlay(); sel = li;
          if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
          open('effects');
          ui();
        }
        return;
      }
      const lck = e.target.closest('[data-llock]');
      if (lck) {
        e.stopPropagation();
        const li = +lck.dataset.llock;
        if (layers[li]) {
          snap(0);
          layers[li].lk = layers[li].lk ? 0 : 1;
          dirty++; scheduleSave(); ui();
        }
        return;
      }
      const kfj = e.target.closest('[data-kfj-li]');
      if (kfj) {
        e.stopPropagation();
        const li = +kfj.dataset.kfjLi, fr = +kfj.dataset.kfjF;
        if (layers[li]) {
          stopPlay(); sel = li; cur = clamp(fr, 0, Math.max(0, frames - 1));
          if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
          open('xform'); ui();
        }
        return;
      }
      const tla = e.target.closest('[data-tla]');
      if (tla) {
        const a = tla.dataset.tla;
        if (a === 'ext2') extendTimelineBy(Math.max(12, Math.round((fps || 12) * 2)));
        else if (a === 'zm') { tlU = clamp(tlU - 4, 6, 48); renderTimeline(); }
        else if (a === 'zp') { tlU = clamp(tlU + 4, 6, 48); renderTimeline(); }
        else if (a === 'aud') window.__TF_AUDIO?.open?.();
        else if (a === 'add') openAddSheet('create');
        return;
      }

      const leye = e.target.closest('[data-leye]');
      if (leye) {
        const li = +leye.dataset.leye;
        if (layers[li]) { snap(0); layers[li].vis = layers[li].vis === 0 ? 1 : 0; ui(); }
        return;
      }
      const feye = e.target.closest('[data-feye]');
      if (feye) {
        const fld = lfolders.find(f => f.id === feye.dataset.feye);
        if (fld) { snap(0); fld.vis = fld.vis === 0 ? 1 : 0; ui(); }
        return;
      }
      const sf = e.target.closest('[data-sf]');
      if (sf) {
        const id = sf.dataset.sf;
        if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(id);
        stopPlay();
        ui();
        scrollSelectedRowIntoView();
        return;
      }
      const sl = e.target.closest('[data-sl]');
      if (sl) {
        const li = +sl.dataset.sl;
        if (!layers[li]) return;
        stopPlay();
        sel = li;
        if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
        ui();
        scrollSelectedRowIntoView();
        return;
      }
      if (!e.target.closest('.kftl-hd, .kftl-top, .kftl-tr, .kftl-kf, .kftl-tools')) {
        if (isOpen || layers[sel] || (typeof window.__TF_GET_SEL_FOLDER === 'function' && window.__TF_GET_SEL_FOLDER())) {
          sel = -1;
          if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
          close();
          ui();
        }
      }
    });
  }

  // ---- Chrome Bar Wiring (Transport Bar, Preview Popover, FAB, Popovers) ----
  let chromeBound = false;
  function bindChromeOnce() {
    if (chromeBound) return;
    chromeBound = true;

    const refreshIc = () => {
      if (typeof renderIcons !== 'function') return;
      const vecBar = $id('kf-vec-bar');
      if (vecBar) renderIcons(vecBar);
    };
    refreshIc();

    window.addEventListener('resize', () => { if (cfg.animMethod === 'kf') syncChrome(); });

    const vecUndo = $id('kf-vec-undo'); if (vecUndo) vecUndo.onclick = () => { vecPts.pop(); syncVecBar(); drawOverlay(); };
    const vecOk = $id('kf-vec-ok'); if (vecOk) vecOk.onclick = finishVectorDraw;
    const vecCan = $id('kf-vec-cancel'); if (vecCan) vecCan.onclick = cancelVectorDraw;

    document.addEventListener('pointerdown', e => {
      if (popOpen && !e.target.closest('#kf-pop, #kfd-parent')) closePop();
    });
  }

  function copyLayerNow() {
    const l = layers[sel];
    if (!l) return;
    try {
      copiedLayerJson = JSON.stringify(l);
      toast(_t('Copied'));
    } catch (_) {}
  }

  function pasteLayerNow() {
    if (!copiedLayerJson) return;
    try {
      const c = JSON.parse(copiedLayerJson);
      if (!syms[c.s]) return;
      snap(0);
      c.id = nextLayerId++;
      c.n = (c.n || 'Layer') + ' (2)';
      delete c.ed;
      layers.splice(sel >= 0 ? sel + 1 : layers.length, 0, c);
      sel = sel >= 0 ? sel + 1 : layers.length - 1;
      ui();
      toast(_t('Layer duplicated'));
    } catch (_) {}
  }

  function syncChrome() {
    const isKf = typeof cfg !== 'undefined' && cfg.animMethod === 'kf';
    const drawing = isKf && !!(window.__TF_DRAW && window.__TF_DRAW.active);
    document.body.classList.toggle('kf-drawing', drawing);
    const vecOkSp = document.querySelector('#kf-vec-ok span:last-child'); if (vecOkSp) vecOkSp.textContent = _t('Finish');
    if (!isKf) {
      closePop();
      return;
    }
    bindChromeOnce();
    const tgt = activeTarget();
    const ctxOn = isOpen && !!tgt && !drawing;
    document.body.classList.toggle('kf-dock-open', ctxOn);
    syncToolStrip();
    syncPlayhead(false);
  }

  // ---- Tabbed Layer Inspector Dock (#kf-dock) ----
  function renderDock() {
    const host = $id('kf-dock');
    if (!host) return;
    const tgt = activeTarget();
    if (!isOpen || !tgt) { host.classList.add('off'); return; }
    host.classList.remove('off');

    const isL = tgt.kind === 'layer';
    const item = tgt.item;
    const p = targetPose(tgt);
    const onKey = hasKeyAtCur(tgt);
    const hasShape = !!(isL && item.shape);
    const isTxt = !!(isL && item.textMeta);
    const fxCnt = isL && Array.isArray(item.effects) ? item.effects.length : 0;
    const hasPv = isL && !!(item.f && item.f[cur] && item.f[cur].pv);
    const name = isL ? (item.n || _t('Layer')) : (item.name || _t('Folder'));

    if (!isL && (view === 'effects' || view === 'presets' || view === 'clip' || view === 'points')) view = 'xform';
    if (!isL && view === 'style') sTab = 'blend';
    if (view === 'points' && !hasShape) view = 'xform';

    const headH =
      `<div class="kfd-head">` +
        `<button type="button" class="kfd-nm" id="kfd-nm" title="${_esc(_t('Rename'))}">${_esc(name)}</button>` +
        (isL ? `<button type="button" class="kfd-pill${hasPv ? ' on' : ''}" id="kfd-parent">${_ic('parent')}<span>${_esc(_t('Parent'))}</span></button>` : '') +
        (isL ? `<button type="button" class="ibtn sm" data-ka="dup" title="${_esc(_t('Duplicate layer'))}">${_ic('copy')}</button>` : '') +
        `<button type="button" class="ibtn sm kfd-add" data-ka="add" aria-label="${_esc(_t('Add element'))}" title="${_esc(_t('Add element'))}">${_ic('plus')}</button>` +
        `<button type="button" class="ibtn sm" data-ka="close" aria-label="${_esc(_t('Close'))}">${_ic('x')}</button>` +
      `</div>`;

    const tabs = [
      { id: 'xform', ic: 'move', lbl: _t('Animate') },
      ...(isL ? [{ id: 'effects', ic: 'fx', lbl: _t('Effects'), badge: fxCnt }] : []),
      ...(isL ? [{ id: 'presets', ic: 'star', lbl: _t('Ready') }] : []),
      { id: 'style', ic: 'bucket', lbl: _t('Style') },
      ...(isL ? [{ id: 'clip', ic: 'split', lbl: _t('Clip') }] : []),
      ...(hasShape ? [{ id: 'points', ic: 'pen', lbl: _t('Points') }] : []),
    ];
    const isPngChar = !!(isL && item.pngCharId);
    const isAnimBg = !!(isL && item.animBgId);
    const tabsH =
      `<div class="kfd-tabs">` +
        tabs.map(tb =>
          `<button type="button" class="kfd-tab${view === tb.id ? ' on' : ''}" data-kv="${tb.id}">` +
            `${_ic(tb.ic)}<span>${_esc(tb.lbl)}</span>${tb.badge ? `<em>${tb.badge}</em>` : ''}` +
          `</button>`
        ).join('') +
        (isTxt ? `<button type="button" class="kfd-tab" data-ka="edittxt">${_ic('text')}<span>${_esc(_t('Edit text'))}</span></button>` : '') +
        (isPngChar ? `<button type="button" class="kfd-tab" data-ka="editpc">${_ic('mic')}<span>${_esc(_t('Edit Character'))}</span></button>` : '') +
        (isAnimBg ? `<button type="button" class="kfd-tab" data-ka="editab">${_ic('sparkle')}<span>${_esc(_t('Edit Scene'))}</span></button>` : '') +
      `</div>`;

    let bodyH = '';
    if (view === 'xform') {
      const chans = [
        ['move', 'Position'], ['rot', 'Rotate'], ['scale', 'Size'], ['pivot', 'Pivot'], ['skew', 'Skew'],
      ];
      let ctrl = '';
      if (xChan === 'move') {
        ctrl =
          `<div class="kfx-row">` +
            `<button type="button" class="kfx-num" data-en="x">X <b>${Math.round(p.x)}</b></button>` +
            `<button type="button" class="kfx-num" data-en="y">Y <b>${Math.round(p.y)}</b></button>` +
          `</div>` +
          `<div class="kfx-pad" id="kfx-pad"><span>${_esc(_t('Drag here or directly on canvas'))}</span></div>`;
      } else if (xChan === 'rot') {
        const ang = r2(p.r || 0);
        const turns = Math.round(ang / 360 * 10) / 10;
        ctrl =
          `<div class="kfx-row">` +
            `<button type="button" class="kfx-num" data-en="r">${_esc(_t('Angle'))} <b id="kfx-rv">${ang}°</b></button>` +
            `<span class="kfx-sub" id="kfx-rturns"${Math.abs(ang) >= 180 ? '' : ' hidden'}>${turns}×</span>` +
          `</div>` +
          `<div class="kfx-dial" id="kfx-rot-dial" style="--dx:${(-ang * 2)}px">` +
            `<i class="kfx-dial-needle" aria-hidden="true"></i>` +
            `<span>${_esc(_t('Drag horizontally to rotate'))}</span>` +
          `</div>` +
          `<div class="kfd-chips">` +
            [-90, -45, 0, 45, 90, 180].map(v => `<button type="button" class="qchip" data-rq="${v}">${v > 0 ? '+' + v : v}°</button>`).join('') +
          `</div>`;
      } else if (xChan === 'scale') {
        const sx = Math.round(p.sx), sy = Math.round(p.sy);
        const asx = Math.abs(sx), asy = Math.abs(sy);
        const sMax = Math.max(300, Math.ceil(Math.max(asx, asy) / 50) * 50 + 50);
        ctrl =
          `<div class="kfx-row">` +
            `<button type="button" class="kfx-num" data-en="sx">X <b id="kfx-sxv">${sx}%</b></button>` +
            `<button type="button" class="kfx-num" data-en="sy">Y <b id="kfx-syv">${sy}%</b></button>` +
            `<button type="button" class="kfd-pill${scaleLinked ? ' on' : ''}" id="kfx-link">${_ic(scaleLinked ? 'link' : 'unlink')}<span>${_esc(_t('Lock ratio'))}</span></button>` +
          `</div>` +
          (scaleLinked
            ? `<div class="kfx-row">` +
                `<input type="range" id="kfx-scl-r" min="1" max="${sMax}" step="1" value="${clamp(asx || 1, 1, sMax)}">` +
                `<button type="button" class="qchip" data-sq="100">100%</button>` +
              `</div>`
            : `<div class="kfx-row">` +
                `<span class="kfx-ax">X</span><input type="range" id="kfx-scl-r" min="1" max="${sMax}" step="1" value="${clamp(asx || 1, 1, sMax)}">` +
                `<span class="kfx-ax">Y</span><input type="range" id="kfx-scly-r" min="1" max="${sMax}" step="1" value="${clamp(asy || 1, 1, sMax)}">` +
                `<button type="button" class="qchip" data-sq="100">100%</button>` +
              `</div>`);
      } else if (xChan === 'pivot') {
        const pvX = isL ? Math.round((window.axOf ? window.axOf(p) : 0.5) * 100) : Math.round(p.ox ?? p.x);
        const pvY = isL ? Math.round((window.ayOf ? window.ayOf(p) : 0.5) * 100) : Math.round(p.oy ?? p.y);
        ctrl =
          `<div class="kfx-row">` +
            `<span class="kfx-num">X <b id="kfx-pvx">${pvX}${isL ? '%' : ''}</b></span>` +
            `<span class="kfx-num">Y <b id="kfx-pvy">${pvY}${isL ? '%' : ''}</b></span>` +
            `<button type="button" class="qchip" data-ka="pivctr">${_esc(_t('Center pivot'))}</button>` +
          `</div>` +
          `<div class="kfx-pad" id="kfx-pivpad"><span>${_esc(_t('Swipe here to move pivot'))}</span></div>`;
      } else {
        const kx = Math.round(p.kx || 0), ky = Math.round(p.ky || 0);
        ctrl =
          `<label class="kfd-rrow"><span>X <small id="kfx-kxv">${kx}°</small></span><input type="range" id="kfx-skx-r" min="-60" max="60" value="${kx}"></label>` +
          `<label class="kfd-rrow"><span>Y <small id="kfx-kyv">${ky}°</small></span><input type="range" id="kfx-sky-r" min="-60" max="60" value="${ky}"></label>`;
      }
      const keyCnt = countKeys(tgt);
      bodyH =
        `<div class="kfx-chans">${chans.map(([id, lbl]) => `<button type="button" class="kfx-ch${xChan === id ? ' on' : ''}" data-xc="${id}">${_esc(_t(lbl))}</button>`).join('')}</div>` +
        ctrl +
        `<div class="kfx-acts">` +
          `<button type="button" class="kfx-abtn" data-ka="mp" title="${_esc(_t('Motion Path'))}">${_ic('points')}<span>${_esc(_t('Motion Path'))}</span></button>` +
          `<button type="button" class="kfx-abtn" data-ka="curve">${_ic('curve')}<span>${_esc(_t('Curve'))}</span></button>` +
          `<button type="button" class="kfx-abtn" data-ka="xreset">${_ic('refresh')}<span>${_esc(_t('Reset'))}</span></button>` +
          `<button type="button" class="kfx-abtn" data-ka="xcopy" title="${_esc(_t('Copy'))}">${_ic('copy')}</button>` +
          `<button type="button" class="kfx-abtn" data-ka="xpaste" title="${_esc(_t('Paste'))}"${copiedXform ? '' : ' disabled'}>${_ic('paste')}</button>` +
        `</div>`;
    } else if (view === 'style') {
      const subTabs = isL
        ? [['color', 'Color'], ['border', 'Border & Shadow'], ['blend', 'Opacity']]
        : [['blend', 'Opacity']];
      let inner = '';
      if (sTab === 'color' && isL) {
        const fl = item.fill || { mode: 'solid', color: '#b993e8', color2: '#45c7f4', angle: 90, alpha: 1 };
        inner =
          `<div class="kfd-chips">` +
            [['none', 'None'], ['solid', 'Solid'], ['grad', 'Gradient'], ['radial', 'Radial']].map(([m, n]) =>
              `<button type="button" class="qchip${fl.mode === m ? ' on' : ''}" data-fm="${m}">${_esc(_t(n))}</button>`
            ).join('') +
          `</div>` +
          `<div class="kfd-srow"><span>${_esc(_t('Color'))}</span><div><input type="color" id="kfc-c1" value="${_esc(fl.color)}">` +
            (fl.mode === 'grad' || fl.mode === 'radial' ? ` <input type="color" id="kfc-c2" value="${_esc(fl.color2)}">` : '') +
          `</div></div>` +
          (fl.mode === 'grad' ? `<label class="kfd-rrow"><span>${_esc(_t('Angle'))} <small id="kfc-av">${fl.angle}°</small></span><input type="range" id="kfc-ang" min="-180" max="180" value="${fl.angle}"></label>` : '') +
          `<label class="kfd-rrow"><span>${_esc(_t('Opacity'))} <small id="kfc-opv">${Math.round(fl.alpha * 100)}%</small></span><input type="range" id="kfc-op" min="0" max="100" value="${Math.round(fl.alpha * 100)}"></label>`;
      } else if (sTab === 'border' && isL) {
        const b = item.border || { on: false, color: '#000000', width: 4, cap: 'round', join: 'round', pos: 'out' };
        const sh = item.shadow || { on: false, color: '#000000', blur: 12, x: 4, y: 6, alpha: 0.55 };
        inner =
          `<div class="kfd-srow"><input type="color" id="kfb-col" value="${_esc(b.color)}"><b>${_esc(_t('Stroke'))}</b><input type="checkbox" class="sw" id="kfb-on"${b.on ? ' checked' : ''}></div>` +
          `<label class="kfd-rrow"><span>${_esc(_t('Width'))} <small id="kfb-wv">${b.width}px</small></span><input type="range" id="kfb-w" min="0" max="80" step="0.5" value="${b.width}"></label>` +
          `<div class="kfd-srow"><input type="color" id="kfs-col" value="${_esc(sh.color)}"><b>${_esc(_t('Shadow'))}</b><input type="checkbox" class="sw" id="kfs-on"${sh.on ? ' checked' : ''}></div>` +
          `<label class="kfd-rrow"><span>${_esc(_t('Blur'))} <small id="kfs-bv">${sh.blur}px</small></span><input type="range" id="kfs-b" min="0" max="80" value="${sh.blur}"></label>` +
          `<label class="kfd-rrow"><span>X <small id="kfs-xv">${sh.x}</small></span><input type="range" id="kfs-x" min="-120" max="120" value="${sh.x}"></label>` +
          `<label class="kfd-rrow"><span>Y <small id="kfs-yv">${sh.y}</small></span><input type="range" id="kfs-y" min="-120" max="120" value="${sh.y}"></label>` +
          `<label class="kfd-rrow"><span>${_esc(_t('Opacity'))} <small id="kfs-av">${Math.round(sh.alpha * 100)}%</small></span><input type="range" id="kfs-a" min="0" max="100" value="${Math.round(sh.alpha * 100)}"></label>`;
      } else {
        const curB = item.blend || 'source-over';
        const curOp = isL ? (p.op == null ? 100 : p.op) : (p.op == null ? (item.op == null ? 100 : item.op) : p.op);
        inner =
          `<label class="kfd-rrow"><span>${_esc(_t('Opacity'))} <small id="kfbl-ov">${Math.round(curOp)}%</small></span>` +
            `<input type="range" id="kfbl-op" min="0" max="100" value="${Math.round(curOp)}"></label>` +
          `<label class="kfd-rrow"><span>${_esc(_t('Blend mode'))}</span>` +
            `<select id="kfbl-sel">${BLENDS.map(([v, n]) => `<option value="${v}"${curB === v ? ' selected' : ''}>${_esc(_t(n))}</option>`).join('')}</select></label>`;
      }
      bodyH =
        (subTabs.length > 1 ? `<div class="kfx-chans">${subTabs.map(([id, lbl]) => `<button type="button" class="kfx-ch${sTab === id ? ' on' : ''}" data-st="${id}">${_esc(_t(lbl))}</button>`).join('')}</div>` : '') +
        inner;
    } else if (view === 'clip' && isL) {
      const inF = clamp(item.inF != null ? item.inF : 0, 0, Math.max(0, frames - 1));
      const outF = clamp(item.outF != null && item.outF >= 0 ? item.outF : Math.max(0, frames - 1), inF, Math.max(0, frames - 1));
      const spd = item.speed || 1;
      bodyH =
        `<div class="kfd-cgrid">` +
          `<button type="button" class="kfd-cbtn" data-ka="triml">${_ic('triml')}<span>${_esc(_t('Start here'))}</span></button>` +
          `<button type="button" class="kfd-cbtn" data-ka="split">${_ic('split')}<span>${_esc(_t('Split here'))}</span></button>` +
          `<button type="button" class="kfd-cbtn" data-ka="trimr">${_ic('trimr')}<span>${_esc(_t('End here'))}</span></button>` +
        `</div>` +
        `<div class="kfx-row">` +
          `<span class="kfx-num">F<b>${inF + 1}</b> → F<b>${outF + 1}</b> (${_esc(fmtSec(outF - inF + 1))})</span>` +
          `<button type="button" class="qchip" data-ka="extclip">${_esc(_t('Add +1s'))}</button>` +
        `</div>` +
        `<label class="kfd-rrow"><span>${_esc(_t('Speed'))} <small id="kfsp-v">${spd}x</small></span>` +
          `<input type="range" id="kfsp-r" min="0.25" max="4" step="0.05" value="${spd}"></label>`;
    } else if (view === 'effects' && isL) {
      bodyH =
        `<button type="button" class="kfe-addbtn" id="kfe-add">${_ic('plus')}<span>${_esc(_t('Add effect'))}</span></button>` +
        `<div id="kfe-stack">${window.TFFX ? window.TFFX.renderStackHTML(item) : ''}</div>`;
    } else if (view === 'presets' && isL) {
      const list = window.TFFX ? window.TFFX.MOTION_PRESETS : [];
      bodyH = `<div class="kfp-grid">${list.map(pr => `<button type="button" class="qchip" data-mp="${_esc(pr.id)}">${_esc(_t(pr.n))}</button>`).join('')}</div>`;
    } else if (view === 'points' && hasShape) {
      if (!Array.isArray(item.shape.pts)) item.shape.pts = defaultShapePts(item.shape.kind);
      selPtIdx = clamp(selPtIdx, 0, item.shape.pts.length - 1);
      bodyH =
        `<div class="kfx-row">` +
          `<span class="kfx-num">${_esc(_t('Point'))} <b>${selPtIdx + 1}/${item.shape.pts.length}</b></span>` +
          `<button type="button" class="kfx-abtn" data-pa="prev">◀</button>` +
          `<button type="button" class="kfx-abtn" data-pa="next">▶</button>` +
          `<button type="button" class="kfx-abtn" data-pa="add">${_ic('plus')}</button>` +
          `<button type="button" class="kfx-abtn" data-pa="del">${_ic('trash')}</button>` +
          `<button type="button" class="kfx-abtn" data-pa="reset">${_ic('refresh')}</button>` +
        `</div>` +
        `<div class="kfx-pad" id="kfp-pad"><span>${_esc(_t('Drag points on canvas or here'))}</span></div>`;
    }

    host.innerHTML = headH + tabsH + `<div class="kfd-body">${bodyH}</div>`;
    bindDockEvents(host, tgt);
    if (typeof drawOverlay === 'function') drawOverlay();
  }

  function applyMotionPreset(l, id, opts = {}) {
    const pr = window.TFFX && window.TFFX.MOTION_PRESETS.find(x => x.id === id);
    if (!pr || !l) return;
    if (!opts.skipSnap) snap(0);
    if (pr.fx) {
      window.TFFX.addEffectToLayer(l, pr.fx.id);
      const last = l.effects[l.effects.length - 1];
      if (last) last.p = { ...last.p, ...pr.fx.p };
      if (!opts.silent) { finishMut(); toast(_t(pr.n)); }
      return;
    }
    const endIdx = cur + pr.dur;
    growFramesSilent(endIdx + 1);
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
    if (!opts.silent) { finishMut(); toast(_t(pr.n)); }
  }

  function bindDockEvents(host, tgt) {
    const isL = tgt.kind === 'layer';
    const item = tgt.item;

    const nmB = host.querySelector('#kfd-nm');
    if (nmB) {
      nmB.onclick = () => {
        if (Date.now() < (window.__TF_LP_UNTIL || 0)) return;
        renameTargetNow(tgt);
      };
      if (typeof window.TFBindHold === 'function') {
        window.TFBindHold(nmB, '#kfd-nm', (_, anchor) => openMoreLayerMenu(anchor, true), { ignore: '', anchorAtPointer: true, id: 'kfdnm' });
      }
    }
    const pvB = host.querySelector('#kfd-parent');
    if (pvB) pvB.onclick = e => { e.stopPropagation(); openParentMenu(pvB, true); };

    host.onclick = e => {
      const en = e.target.closest('[data-en]');
      if (en && !en.querySelector('input')) {
        const k = en.dataset.en;
        const p = targetPose(tgt);
        const inp = document.createElement('input');
        inp.type = 'number';
        inp.step = k === 'r' ? '0.1' : '1';
        inp.className = 'kfx-inline';
        inp.value = String(k === 'r' ? r2(p.r || 0) : Math.round(p[k] || 0));
        en.innerHTML = '';
        en.appendChild(inp);
        inp.focus(); inp.select();
        const done = save => {
          const v = parseFloat(inp.value);
          if (save && isFinite(v)) {
            commitMut(tgt, f => {
              if (k === 'sx' && scaleLinked) { const ratio = v / (p.sx || 1); f.sx = v; f.sy = r2((p.sy || 100) * ratio); }
              else if (k === 'sy' && scaleLinked) { const ratio = v / (p.sy || 1); f.sy = v; f.sx = r2((p.sx || 100) * ratio); }
              else f[k] = v;
            }, true);
            finishMut();
          } else renderDock();
        };
        inp.onblur = () => done(true);
        inp.onkeydown = ev => { if (ev.key === 'Enter') done(true); else if (ev.key === 'Escape') done(false); };
        return;
      }

      const kv = e.target.closest('[data-kv]');
      if (kv && !kv.disabled) { view = normalizeView(kv.dataset.kv); syncStageTools(); renderDock(); return; }
      const xc = e.target.closest('[data-xc]');
      if (xc) { xChan = xc.dataset.xc; syncStageTools(); renderDock(); return; }
      const st = e.target.closest('[data-st]');
      if (st) { sTab = st.dataset.st; renderDock(); return; }
      const rq = e.target.closest('[data-rq]');
      if (rq) {
        const v = +rq.dataset.rq;
        commitMut(tgt, f => { f.r = v === 0 ? 0 : r2(clamp((f.r || 0) + v, -3600, 3600)); }, true);
        finishMut();
        return;
      }
      const sq = e.target.closest('[data-sq]');
      if (sq) {
        host._sclRatio = 1;
        commitMut(tgt, f => { f.sx = +sq.dataset.sq; f.sy = +sq.dataset.sq; }, true);
        finishMut();
        return;
      }
      const ka = e.target.closest('[data-ka]');
      if (ka && !ka.disabled) {
        const a = ka.dataset.ka;
        if (a === 'close') close();
        else if (a === 'add') openAddSheet('create');
        else if (a === 'dup' && isL) window.dupLayer?.();
        else if (a === 'edittxt' && isL && item.textMeta) window.__TF_DRAW?.editTextLayer?.(sel);
        else if (a === 'editpc' && isL && item.pngCharId) window.TFPngChars?.open?.(item.pngCharId);
        else if (a === 'editab' && isL && item.animBgId) window.TFAnimBg?.open?.(item.animBgId);
        else if (a === 'key') toggleKeyAtCur(tgt);
        else if (a === 'mp') { close(); window.TFMotionPoints?.openWizard?.(); }
        else if (a === 'curve') openCurveForCur(tgt);
        else if (a === 'pivctr') {
          if (isL && syms[item.s] && window.setAnchor) {
            commitMut(tgt, f => { window.setAnchor(f, syms[item.s], 0.5, 0.5); }, true);
          } else if (!isL && window.centerFolderPivot) {
            snap(0);
            window.centerFolderPivot(item);
          }
          finishMut();
          toast(_t('pivot centered'));
        } else if (a === 'xreset') {
          if (xChan === 'pivot') {
            if (isL && syms[item.s] && window.setAnchor) {
              commitMut(tgt, f => { window.setAnchor(f, syms[item.s], 0.5, 0.5); }, true);
            } else if (!isL && window.centerFolderPivot) {
              snap(0);
              window.centerFolderPivot(item);
            }
          } else {
            commitMut(tgt, f => {
              if (xChan === 'move') { f.x = W / 2; f.y = H / 2; }
              else if (xChan === 'rot') f.r = 0;
              else if (xChan === 'scale') { f.sx = 100; f.sy = 100; host._sclRatio = 1; }
              else { f.kx = 0; f.ky = 0; }
            }, true);
          }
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
          item.inF = cur === 0 ? null : cur;
          if (item.outF != null && item.outF < cur) item.outF = cur;
          finishMut();
          toast(_t('Start trimmed'));
        } else if (a === 'trimr' && isL) {
          snap(0);
          item.outF = cur;
          if (item.inF != null && item.inF > cur) item.inF = cur;
          finishMut();
          toast(_t('End trimmed'));
        } else if (a === 'extclip' && isL) {
          const add = Math.max(6, Math.round(fps || 12));
          const curOut = item.outF != null && item.outF >= 0 ? item.outF : frames - 1;
          snap(0);
          const nextOut = curOut + add;
          if (nextOut >= frames) {
            const oldF = frames;
            layers.forEach(other => {
              if (other && other !== item && (other.outF == null || other.outF < 0)) other.outF = oldF - 1;
            });
            growFramesSilent(nextOut + 1);
            window.invalidateThumbs?.();
          }
          item.outF = nextOut;
          finishMut();
          toast(_t('Clip extended'));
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

      if (isL && e.target.closest('[data-fm]')) {
        snap(0);
        item.fill = { mode: 'solid', color: '#b993e8', color2: '#45c7f4', angle: 90, alpha: 1, ...(item.fill || {}), mode: e.target.closest('[data-fm]').dataset.fm };
        applyFillToLayer(item);
        finishMut();
      } else if (isL && e.target.closest('[data-mp]')) {
        applyMotionPreset(item, e.target.closest('[data-mp]').dataset.mp);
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

    const bindRng = (id, fn) => {
      const el = host.querySelector(id);
      if (!el) return;
      el.onpointerdown = () => { if (!el._sn) { snap(0); el._sn = 1; } };
      el.oninput = e => { if (!el._sn) { snap(0); el._sn = 1; } fn(e); };
      el.onchange = () => { el._sn = 0; finishMut(); };
    };

    if (view === 'xform') {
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
          const bs = host.querySelectorAll('.kfx-num b');
          if (bs[0]) bs[0].textContent = nx;
          if (bs[1]) bs[1].textContent = ny;
        };
        pad.onpointerup = pad.onpointercancel = () => { if (on) { on = false; finishMut(); } };
      }

      const pivPad = host.querySelector('#kfx-pivpad');
      if (pivPad) {
        let sx = 0, sy = 0, wx0 = 0, wy0 = 0, o0 = null, on = false;
        let moved = false;
        pivPad.onpointerdown = e => {
          e.preventDefault(); on = true; moved = false; sx = e.clientX; sy = e.clientY;
          const p = targetPose(tgt);
          o0 = { ...p };
          wx0 = p.x; wy0 = p.y;
          snap(0);
          try { pivPad.setPointerCapture(e.pointerId); } catch (_) {}
        };
        pivPad.onpointermove = e => {
          if (!on) return;
          if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) >= 2) moved = true;
          const bxEl = host.querySelector('#kfx-pvx'), byEl = host.querySelector('#kfx-pvy');
          const k = typeof ks === 'function' ? ks() : 1;
          const dx = (e.clientX - sx) * k, dy = (e.clientY - sy) * k;
          if (isL && syms[item.s] && window.moveLayerPivotDelta) {
            commitMut(tgt, f => { window.moveLayerPivotDelta(item, f, syms[item.s], o0, dx, dy); });
            const curF = targetPose(tgt);
            if (bxEl && window.axOf) bxEl.textContent = Math.round(window.axOf(curF) * 100) + '%';
            if (byEl && window.ayOf) byEl.textContent = Math.round(window.ayOf(curF) * 100) + '%';
          } else if (!isL && window.setFolderPivot) {
            const nx = wx0 + dx, ny = wy0 + dy;
            window.setFolderPivot(item, nx, ny);
            draw();
            if (bxEl) bxEl.textContent = Math.round(item.ox ?? nx);
            if (byEl) byEl.textContent = Math.round(item.oy ?? ny);
          }
        };
        pivPad.onpointerup = pivPad.onpointercancel = () => {
          if (on) {
            const didMove = moved;
            on = false; moved = false; o0 = null;
            finishMut();
            if (didMove) {
              exitPivotMode();
              if (typeof showHud === 'function') showHud(_t('Pivot set — Move mode'), 900);
            }
          }
        };
      }

      const rotDial = host.querySelector('#kfx-rot-dial');
      if (rotDial) {
        let sx = 0, baseR = 0, on = false;
        rotDial.onpointerdown = e => {
          e.preventDefault(); on = true; sx = e.clientX;
          baseR = targetPose(tgt).r || 0;
          snap(0);
          rotDial.classList.add('is-drag');
          try { rotDial.setPointerCapture(e.pointerId); } catch (_) {}
        };
        rotDial.onpointermove = e => {
          if (!on) return;
          const sens = e.shiftKey ? 0.15 : 0.5;
          let nr = baseR + (e.clientX - sx) * sens;
          if (e.shiftKey) {
            const near = Math.round(nr / 15) * 15;
            if (Math.abs(nr - near) <= 1.2) nr = near;
          } else if (cfg.snap) {
            const near = Math.round(nr / 45) * 45;
            if (Math.abs(nr - near) <= 2) nr = near;
          }
          nr = r2(clamp(nr, -3600, 3600));
          commitMut(tgt, f => { f.r = nr; });
          const rv = host.querySelector('#kfx-rv'); if (rv) rv.textContent = nr + '°';
          const rt = host.querySelector('#kfx-rturns');
          if (rt) {
            if (Math.abs(nr) >= 180) { rt.textContent = (Math.round(nr / 360 * 10) / 10) + '×'; rt.hidden = false; }
            else rt.hidden = true;
          }
          rotDial.style.setProperty('--dx', (-nr * 2) + 'px');
        };
        rotDial.onpointerup = rotDial.onpointercancel = () => {
          if (on) { on = false; rotDial.classList.remove('is-drag'); finishMut(); }
        };
      }

      const sclEl = host.querySelector('#kfx-scl-r');
      if (sclEl) {
        let sgnX = 1, sgnY = 1, ratio = host._sclRatio || 1;
        const capScale = () => {
          const p = targetPose(tgt);
          sgnX = p.sx < 0 ? -1 : 1;
          sgnY = p.sy < 0 ? -1 : 1;
          const ax = Math.abs(p.sx || 0), ay = Math.abs(p.sy || 0);
          if (ax >= 1 && ay >= 1) { ratio = ay / ax; host._sclRatio = ratio; }
          else ratio = host._sclRatio || 1;
        };
        sclEl.onpointerdown = () => { capScale(); if (!sclEl._sn) { snap(0); sclEl._sn = 1; } };
        sclEl.oninput = e => {
          if (!sclEl._sn) { capScale(); snap(0); sclEl._sn = 1; }
          const mag = Math.max(1, Math.round(+e.target.value));
          const nsx = sgnX * mag;
          const nsy = sgnY * Math.max(1, Math.round(mag * ratio));
          commitMut(tgt, f => { f.sx = nsx; if (scaleLinked) f.sy = nsy; });
          const xv = host.querySelector('#kfx-sxv'); if (xv) xv.textContent = nsx + '%';
          const yv = host.querySelector('#kfx-syv'); if (yv && scaleLinked) yv.textContent = nsy + '%';
        };
        sclEl.onchange = () => { sclEl._sn = 0; finishMut(); };
      }
      const sclyEl = host.querySelector('#kfx-scly-r');
      if (sclyEl) {
        let sgnY = 1;
        sclyEl.onpointerdown = () => {
          sgnY = targetPose(tgt).sy < 0 ? -1 : 1;
          if (!sclyEl._sn) { snap(0); sclyEl._sn = 1; }
        };
        sclyEl.oninput = e => {
          if (!sclyEl._sn) { sgnY = targetPose(tgt).sy < 0 ? -1 : 1; snap(0); sclyEl._sn = 1; }
          const nsy = sgnY * Math.max(1, Math.round(+e.target.value));
          commitMut(tgt, f => { f.sy = nsy; });
          const yv = host.querySelector('#kfx-syv'); if (yv) yv.textContent = nsy + '%';
        };
        sclyEl.onchange = () => { sclyEl._sn = 0; finishMut(); };
      }
      bindRng('#kfx-skx-r', e => {
        const v = Math.round(+e.target.value);
        commitMut(tgt, f => { f.kx = v; });
        const el = host.querySelector('#kfx-kxv'); if (el) el.textContent = v + '°';
      });
      bindRng('#kfx-sky-r', e => {
        const v = Math.round(+e.target.value);
        commitMut(tgt, f => { f.ky = v; });
        const el = host.querySelector('#kfx-kyv'); if (el) el.textContent = v + '°';
      });
    }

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

    if (isL && view === 'style' && sTab === 'border') {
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
    if (isL && view === 'style' && sTab === 'color') {
      const upd = () => { applyFillToLayer(item); draw(); };
      bindRng('#kfc-c1', e => { item.fill = { mode: 'solid', color2: '#45c7f4', angle: 90, alpha: 1, ...(item.fill || {}), color: e.target.value }; upd(); });
      bindRng('#kfc-c2', e => { item.fill = { mode: 'grad', color: '#b993e8', angle: 90, alpha: 1, ...(item.fill || {}), color2: e.target.value }; upd(); });
      bindRng('#kfc-ang', e => { item.fill = { mode: 'grad', color: '#b993e8', color2: '#45c7f4', alpha: 1, ...(item.fill || {}), angle: +e.target.value }; const v = host.querySelector('#kfc-av'); if (v) v.textContent = e.target.value + '°'; upd(); });
      bindRng('#kfc-op', e => { item.fill = { mode: 'solid', color: '#b993e8', color2: '#45c7f4', angle: 90, ...(item.fill || {}), alpha: +e.target.value / 100 }; const v = host.querySelector('#kfc-opv'); if (v) v.textContent = e.target.value + '%'; upd(); });
    }
    if (view === 'style' && sTab === 'blend') {
      bindRng('#kfbl-op', e => {
        const val = +e.target.value;
        const v = host.querySelector('#kfbl-ov'); if (v) v.textContent = val + '%';
        commitMut(tgt, f => { f.op = val; });
        if (!isL) item.op = val;
      });
      const selEl = host.querySelector('#kfbl-sel');
      if (selEl) selEl.onchange = () => { snap(0); item.blend = selEl.value; finishMut(); };
    }
    if (isL && view === 'effects' && window.TFFX) {
      const addB = host.querySelector('#kfe-add');
      if (addB) addB.onclick = () => window.TFFX.openBrowser(id => { snap(0); window.TFFX.addEffectToLayer(item, id); finishMut(); renderDock(); });
      window.TFFX.bindStack(host.querySelector('#kfe-stack'), item, rerender => {
        draw();
        if (rerender) { finishMut(); renderDock(); }
      });
    }
    if (isL && view === 'clip') {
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

  // ---- Stage overlay & dragging (Edit Points + Vector Drawing + crisp selection contour) ----
  function drawOv(uix, c2s) {
    if (vecMode) {
      if (!vecPts.length) return;
      const sp = vecPts.map(([x, y]) => c2s(x, y));
      const acc = accentHex();
      uix.save();
      if (sp.length >= 3) {
        uix.save();
        uix.globalAlpha = 0.24;
        uix.fillStyle = acc;
        uix.beginPath();
        sp.forEach(([x, y], i) => { if (i === 0) uix.moveTo(x, y); else uix.lineTo(x, y); });
        uix.closePath(); uix.fill();
        uix.restore();
      }
      uix.strokeStyle = acc;
      uix.lineWidth = 2;
      uix.beginPath();
      sp.forEach(([x, y], i) => { if (i === 0) uix.moveTo(x, y); else uix.lineTo(x, y); });
      if (sp.length >= 3) uix.closePath();
      uix.stroke();
      sp.forEach(([x, y], i) => {
        uix.fillStyle = i === 0 && sp.length >= 3 ? acc : '#ffffff';
        uix.strokeStyle = '#111114';
        uix.lineWidth = 2;
        uix.beginPath(); uix.arc(x, y, i === 0 && sp.length >= 3 ? 7.5 : 5.5, 0, Math.PI * 2); uix.fill(); uix.stroke();
      });
      uix.restore();
      return;
    }

    const l = typeof layers !== 'undefined' ? layers[sel] : null;
    if (isOpen && cfg.animMethod === 'kf' && l && l.shape && Array.isArray(l.shape.pts) && l.shape.pts.length >= 3 && view !== 'points') {
      const m = layerMat(l, t0());
      const w = l.shape.w || 240, h = l.shape.h || 240;
      const sp = l.shape.pts.map(([px, py]) => {
        const q = m.transformPoint(new DOMPoint(w / 2 + px * w, h / 2 + py * h));
        return c2s(q.x, q.y);
      });
      uix.save();
      uix.strokeStyle = 'rgba(0,0,0,0.55)';
      uix.lineWidth = 3;
      uix.beginPath();
      sp.forEach(([x, y], i) => { if (i === 0) uix.moveTo(x, y); else uix.lineTo(x, y); });
      uix.closePath(); uix.stroke();
      uix.strokeStyle = '#ffffff';
      uix.lineWidth = 1.4;
      uix.stroke();
      uix.restore();
      return;
    }

    if (!isOpen || view !== 'points') return;
    if (!l || !l.shape || !Array.isArray(l.shape.pts)) return;
    const m = layerMat(l, t0());
    const w = l.shape.w || 240, h = l.shape.h || 240;
    const screenPts = l.shape.pts.map(([px, py]) => {
      const q = m.transformPoint(new DOMPoint(w / 2 + px * w, h / 2 + py * h));
      return c2s(q.x, q.y);
    });
    const acc = accentHex();
    uix.save();
    uix.strokeStyle = acc;
    uix.lineWidth = 1.8;
    uix.beginPath();
    screenPts.forEach(([x, y], i) => { if (i === 0) uix.moveTo(x, y); else uix.lineTo(x, y); });
    uix.closePath();
    uix.stroke();
    screenPts.forEach(([x, y], i) => {
      uix.fillStyle = i === selPtIdx ? acc : '#ffffff';
      uix.strokeStyle = '#111114';
      uix.lineWidth = 2;
      uix.beginPath(); uix.arc(x, y, i === selPtIdx ? 7.5 : 5.5, 0, Math.PI * 2); uix.fill(); uix.stroke();
    });
    uix.restore();
  }

  function onStageDown(cx, cy) {
    if (vecMode) {
      const tol = (typeof ks === 'function' ? ks() : 1) * 18;
      if (vecPts.length >= 3 && Math.hypot(vecPts[0][0] - cx, vecPts[0][1] - cy) < tol) {
        finishVectorDraw();
        return true;
      }
      if (vecPts.length < 48) vecPts.push([cx, cy]);
      syncVecBar();
      if (typeof drawOverlay === 'function') drawOverlay();
      return true;
    }
    if (!isOpen || view !== 'points') return false;
    const l = typeof layers !== 'undefined' ? layers[sel] : null;
    if (!l || !l.shape || !Array.isArray(l.shape.pts)) return false;
    const m = layerMat(l, t0());
    const w = l.shape.w || 240, h = l.shape.h || 240;
    const tol = (typeof ks === 'function' ? ks() : 1) * 22;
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
    if (vecMode) return true;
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
    if (vecMode) return true;
    if (dragPtIdx < 0) return false;
    dragPtIdx = -1;
    finishMut();
    return true;
  }

  // ---- Starter Motion Templates ----
  const TEMPLATES = [
    { id: 'title_pop', n: 'Title Pop', ic: 'star', col: 'var(--c1)' },
    { id: 'lower_third', n: 'Lower Third', ic: 'template', col: '#45c7f4' },
    { id: 'bounce_badge', n: 'Bounce Badge', ic: 'shape', col: '#b993e8' },
    { id: 'orbit_ring', n: 'Orbit Ring', ic: 'rot', col: '#fbbf24' },
    { id: 'pulse_burst', n: 'Pulse Burst', ic: 'fx', col: '#ff6b8b' },
    { id: 'slide_card', n: 'Slide Card', ic: 'image', col: '#818cf8' },
  ];

  function applyTemplate(id) {
    snap(0);
    const s = Math.round(Math.min(W, H));
    const accCol = accentHex();
    if (id === 'title_pop') {
      const l = createShapeLayer('rrect', { w: s * 0.72, h: s * 0.24, color: accCol, skipSnap: true, silent: true });
      if (l) applyMotionPreset(l, 'pop_in', { skipSnap: true, silent: true });
    } else if (id === 'lower_third') {
      const bar = createShapeLayer('square', { w: W * 0.56, h: Math.max(40, H * 0.12), x: W * 0.34, y: H * 0.82, color: '#45c7f4', skipSnap: true, silent: true });
      const acc = createShapeLayer('square', { w: 12, h: Math.max(40, H * 0.12), x: W * 0.06, y: H * 0.82, color: accCol, skipSnap: true, silent: true });
      if (bar) applyMotionPreset(bar, 'slide_r', { skipSnap: true, silent: true });
      if (acc) applyMotionPreset(acc, 'pop_in', { skipSnap: true, silent: true });
    } else if (id === 'bounce_badge') {
      const l = createShapeLayer('circle', { w: s * 0.38, h: s * 0.38, color: '#b993e8', skipSnap: true, silent: true });
      if (l) applyMotionPreset(l, 'bounce_in', { skipSnap: true, silent: true });
    } else if (id === 'orbit_ring') {
      const ring = createShapeLayer('arc', { w: s * 0.52, h: s * 0.52, color: '#fbbf24', skipSnap: true, silent: true });
      if (ring) applyMotionPreset(ring, 'spin', { skipSnap: true, silent: true });
    } else if (id === 'pulse_burst') {
      const st = createShapeLayer('sparkle4', { w: s * 0.4, h: s * 0.4, color: '#ff6b8b', skipSnap: true, silent: true });
      if (st) applyMotionPreset(st, 'pulse', { skipSnap: true, silent: true });
    } else {
      const card = createShapeLayer('rrect', { w: W * 0.64, h: H * 0.46, color: '#818cf8', skipSnap: true, silent: true });
      if (card) applyMotionPreset(card, 'slide_u', { skipSnap: true, silent: true });
    }
    if (typeof sg === 'function') sg();
    if (cfg.animMethod === 'kf') { isOpen = true; view = 'xform'; document.body.classList.add('kf-dock-open'); }
    ui();
    toast(_t('Template added'));
  }

  // ---- Unified Toon Forge Add Sheet (#kf-addsheet) ----
  let addMounted = false;
  let addTab = 'create'; // create | shape | media | obj | tpl
  let shapePage = 0;

  function placePartOnStage(si) {
    const s = syms[si];
    if (!s) return;
    snap(0);
    const f = [];
    for (let i = 0; i < frames; i++) f.push({ ...D(), x: r2(W / 2), y: r2(H / 2), v: 1, ...(i > 0 ? { nk: true } : {}) });
    const l = { id: nextLayerId++, s: si, vis: 1, lk: 0, n: s.name || _t('Part'), o: 0, lp: 'SF', draw: 0, blend: 'source-over', alphaLock: 0, folderId: '', f };
    layers.push(l);
    sel = layers.length - 1;
    if (typeof window.__TF_SET_SEL_FOLDER === 'function') window.__TF_SET_SEL_FOLDER(null);
    if (cfg.animMethod === 'kf') { isOpen = true; view = 'xform'; document.body.classList.add('kf-dock-open'); }
    ui();
  }

  function ensureAddSheet() {
    const host = $id('kf-addsheet');
    if (!host || addMounted) return host;
    addMounted = true;
    host.innerHTML =
      `<div class="kfa-sheet">` +
        `<div class="kfa-top">` +
          `<h4 id="kfa-title">${_esc(_t('Add to scene'))}</h4>` +
          `<button type="button" class="ibtn sm" id="kfa-x" aria-label="${_esc(_t('Close'))}">${_ic('x')}</button>` +
        `</div>` +
        `<div class="kfa-tabs" id="kfa-tabs">` +
          `<button type="button" data-at="create" class="on">${_ic('plus')}<span>${_esc(_t('Create'))}</span></button>` +
          `<button type="button" data-at="shape">${_ic('shape')}<span>${_esc(_t('Shapes'))}</span></button>` +
          `<button type="button" data-at="media">${_ic('image')}<span>${_esc(_t('Parts'))}</span></button>` +
          `<button type="button" data-at="obj">${_ic('group')}<span>${_esc(_t('Objects'))}</span></button>` +
          `<button type="button" data-at="tpl">${_ic('template')}<span>${_esc(_t('Templates'))}</span></button>` +
        `</div>` +
        `<div class="kfa-body" id="kfa-body"></div>` +
      `</div>`;

    $id('kfa-x').onclick = closeAddSheet;
    host.addEventListener('click', e => { if (e.target === host) closeAddSheet(); });

    $id('kfa-tabs').onclick = e => {
      const b = e.target.closest('[data-at]');
      if (!b) return;
      addTab = b.dataset.at;
      renderAddSheet();
    };

    const body = $id('kfa-body');
    let swX = 0, swOn = false;
    body.addEventListener('pointerdown', e => { if (addTab === 'shape') { swX = e.clientX; swOn = true; } });
    body.addEventListener('pointerup', e => {
      if (!swOn || addTab !== 'shape') return;
      swOn = false;
      const dx = e.clientX - swX;
      if (dx < -48 && shapePage < SHAPE_PAGES.length - 1) { shapePage++; renderAddSheet(); }
      else if (dx > 48 && shapePage > 0) { shapePage--; renderAddSheet(); }
    });

    body.onclick = e => {
      const pg = e.target.closest('[data-pg]');
      if (pg) { shapePage = clamp(+pg.dataset.pg, 0, SHAPE_PAGES.length - 1); renderAddSheet(); return; }
      const sh = e.target.closest('[data-sh]');
      if (sh) { closeAddSheet(); createShapeLayer(sh.dataset.sh); return; }
      const pt = e.target.closest('[data-pt]');
      if (pt) { closeAddSheet(); placePartOnStage(+pt.dataset.pt); return; }
      const tp = e.target.closest('[data-tp]');
      if (tp) { closeAddSheet(); applyTemplate(tp.dataset.tp); return; }
      const ac = e.target.closest('[data-ac]');
      if (!ac) return;
      closeAddSheet();
      runAddAction(ac.dataset.ac);
    };
    return host;
  }

  function runAddAction(k) {
    if (k === 'more') { openAddSheet('create'); return; }
    if (k === 'shape') { openAddSheet('shape'); return; }
    if (k === 'draw') {
      close();
      if (cfg.drawMode === 0) { cfg.drawMode = 1; applyCfg(); syncCfg(); }
      window.__TF_DRAW?.createDrawLayer?.();
      if (window.__TF_DRAW && window.__TF_DRAW.tool !== 'brush') window.__TF_DRAW.setTool?.('brush');
      document.body.classList.add('kf-drawing');
      syncChrome();
    } else if (k === 'vec') {
      startVectorDraw();
    } else if (k === 'text') {
      close();
      if (cfg.drawMode === 0) { cfg.drawMode = 1; applyCfg(); syncCfg(); }
      if (window.__TF_DRAW && typeof window.__TF_DRAW.openText === 'function') window.__TF_DRAW.openText(W / 2, H / 2);
      else window.__TF_DRAW?.setTool?.('text');
    } else if (k === 'png') {
      if (typeof window.__TF_IMPORT_PNG === 'function') window.__TF_IMPORT_PNG('sym', true);
      else $id('h-imp')?.click();
    } else if (k === 'seq') {
      if (typeof window.__TF_IMPORT_PNG === 'function') window.__TF_IMPORT_PNG('anim', true);
      else $id('na')?.click();
    } else if (k === 'audio') {
      window.__TF_AUDIO?.open?.();
    } else if (k === 'cam') {
      if (window.__SMM_CAM) window.__SMM_CAM.toggle();
      else $id('rt-cam')?.click();
    } else if (k === 'null') {
      window.__TF_ADD_NULL?.();
    } else if (k === 'group') {
      window.__TF_ADD_GROUP?.();
    } else if (k === 'elem') {
      $id('btab')?.click();
    } else if (k === 'pngchar') {
      window.TFPngChars?.addLayer?.();
    } else if (k === 'animbg') {
      window.TFAnimBg?.addLayer?.('gradient');
    }
  }

  function renderAddSheet() {
    const title = $id('kfa-title'); if (title) title.textContent = _t('Add to scene');
    document.querySelectorAll('#kfa-tabs button').forEach(b => b.classList.toggle('on', b.dataset.at === addTab));
    const tabLbls = { create: 'Create', shape: 'Shapes', media: 'Parts', obj: 'Objects', tpl: 'Templates' };
    Object.entries(tabLbls).forEach(([k, v]) => {
      const sp = document.querySelector(`#kfa-tabs button[data-at="${k}"] span`);
      if (sp) sp.textContent = _t(v);
    });

    const body = $id('kfa-body');
    if (!body) return;

    if (addTab === 'create') {
      const cards = [
        ['png', 'image', 'Image'],
        ['draw', 'brushfree', 'Draw'],
        ['text', 'text', 'Text'],
        ['vec', 'pen', 'Vector'],
        ['seq', 'film', 'Image sequence'],
        ['audio', 'music', 'Audio'],
      ];
      body.innerHTML =
        `<div class="kfa-cgrid">${cards.map(([ac, ic, lbl]) =>
          `<button type="button" class="kfa-card" data-ac="${ac}">${_ic(ic)}<span>${_esc(_t(lbl))}</span></button>`
        ).join('')}</div>`;
    } else if (addTab === 'shape') {
      const list = SHAPE_PAGES[shapePage] || SHAPE_PAGES[0];
      body.innerHTML =
        `<div class="kfa-shapes">${list.map(def =>
          `<button type="button" class="kfa-sh" data-sh="${_esc(def.id)}" title="${_esc(_t(def.n))}">${shapeIconSvg(def)}</button>`
        ).join('')}</div>` +
        `<div class="kfa-pager">` +
          `<button type="button" class="kfa-pbtn" data-pg="${shapePage - 1}"${shapePage <= 0 ? ' disabled' : ''}>‹</button>` +
          `<div class="kfa-dots">${SHAPE_PAGES.map((_, i) => `<button type="button" class="kfa-dot${i === shapePage ? ' on' : ''}" data-pg="${i}" aria-label="${i + 1}"></button>`).join('')}</div>` +
          `<button type="button" class="kfa-pbtn" data-pg="${shapePage + 1}"${shapePage >= SHAPE_PAGES.length - 1 ? ' disabled' : ''}>›</button>` +
        `</div>`;
    } else if (addTab === 'media') {
      const parts = (typeof syms !== 'undefined' ? syms : [])
        .map((s, i) => [s, i])
        .filter(([s]) => s && !s.isNull && s.th && s.th.length > 22);
      body.innerHTML =
        `<div class="kfa-list">` +
          `<button type="button" class="kfa-row" data-ac="elem">${_ic('lib')}<span>${_esc(_t('Open library'))}</span></button>` +
        `</div>` +
        (parts.length
          ? `<div class="kfa-parts">${parts.slice(0, 40).map(([s, i]) =>
              `<button type="button" class="kfa-part" data-pt="${i}" title="${_esc(s.name)}"><img src="${s.th}" alt=""><span>${_esc(s.name)}</span></button>`
            ).join('')}</div>`
          : `<p class="kfx-hint kfa-empty">${_esc(_t('No parts in project yet'))}</p>`);
    } else if (addTab === 'obj') {
      const objs = [
        ['group', 'group', 'Empty Group', 'Organize and animate a folder'],
        ['null', 'nullobj', 'Null', 'Move linked layers together'],
        ['cam', 'cam', 'Camera', 'Animate zoom and framing'],
        ['pngchar', 'mic', 'PNG Characters', 'Audio & mic reactive character layer'],
        ['animbg', 'sparkle', 'Animated background', 'Customizable backdrop + effects layer'],
      ];
      body.innerHTML =
        `<div class="kfa-list">${objs.map(([ac, ic, lbl, sub]) =>
          `<button type="button" class="kfa-row" data-ac="${ac}">${_ic(ic)}<span>${_esc(_t(lbl))}<small>${_esc(_t(sub))}</small></span></button>`
        ).join('')}</div>`;
    } else {
      body.innerHTML =
        `<div class="kfa-tpls">${TEMPLATES.map(tp =>
          `<button type="button" class="kfa-tpl" data-tp="${_esc(tp.id)}" style="--tc:${tp.col}">` +
            `<span class="kfa-tic">${_ic(tp.ic)}</span><b>${_esc(_t(tp.n))}</b>` +
          `</button>`
        ).join('')}</div>`;
    }
  }

  function openAddSheet(tab) {
    if (tab === 'shape' || tab === 'media' || tab === 'obj' || tab === 'tpl' || tab === 'create') addTab = tab;
    else addTab = 'create';
    const host = ensureAddSheet();
    if (!host) return;
    closePop();
    renderAddSheet();
    host.classList.remove('off');
    syncChrome();
  }

  function closeAddSheet() {
    const host = $id('kf-addsheet');
    if (host) host.classList.add('off');
    syncChrome();
  }

  // Initialize chrome once script finishes loading
  setTimeout(() => {
    bindChromeOnce();
    if (typeof cfg !== 'undefined' && cfg.animMethod === 'kf') {
      syncChrome();
      renderTimeline();
    }
  }, 40);

  window.TFKF = {
    get open() { return isOpen; },
    get editingPoints() { return vecMode || (isOpen && view === 'points'); },
    show: open,
    close,
    toggle,
    toggleDock: toggle,
    sync,
    syncChrome,
    renderTimeline,
    syncPlayhead,
    openAddSheet,
    closeAddSheet,
    startVectorDraw,
    createShapeLayer,
    rebuildShapeCanvas,
    rebuildAllShapes,
    drawOv,
    onStageDown,
    onStageMove,
    onStageUp,
    exitPivotMode,
    refreshLang: () => { syncChrome(); if (isOpen) renderDock(); if (addMounted) renderAddSheet(); if (typeof cfg !== 'undefined' && cfg.animMethod === 'kf') renderTimeline(); },
  };
})();
