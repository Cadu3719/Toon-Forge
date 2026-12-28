/* Toon Forge — High-FPS Drawing Engine, 7-Tab Customizable Brush/Eraser Studio & Pixel Tools */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const STORAGE_KEY = 'tf_brushes_v1';
  const DRAW_TOOLS = new Set(['brush', 'eraser', 'special', 'dlasso', 'fill', 'grad', 'shape', 'text', 'dropper']);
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
    // +18 New Brushes (Inking, Dry Media, Painting, Stylized & FX)
    { id: 'fineliner', name: 'Fineliner 0.3', size: 4, opacity: 100, hardness: 99, spacing: 5, minSize: 95, pressSize: false, stab: 6 },
    { id: 'manga_ink', name: 'Manga Inker', size: 12, opacity: 100, hardness: 98, spacing: 5, minSize: 6, forceFade: true, fadeShape: 'sharp', startSize: 0, endSize: 0, fadeIn: 12, fadeOut: 26, velSize: -26, stab: 7 },
    { id: 'speedline_pen', name: 'Speed Line Pen', size: 8, opacity: 100, hardness: 98, tip: 'chisel', roundness: 20, angle: 0, followAngle: true, forceFade: true, fadeShape: 'sharp', startSize: 0, endSize: 0, fadeIn: 24, fadeOut: 36, spacing: 4, stab: 5 },
    { id: 'comic_brush', name: 'Comic Brush', size: 22, opacity: 100, hardness: 92, tip: 'round', minSize: 12, forceFade: true, fadeShape: 'smooth', startSize: 8, endSize: 4, fadeIn: 10, fadeOut: 20, velSize: -18, stab: 5 },
    { id: 'conte_crayon', name: 'Conté Crayon', size: 24, opacity: 84, hardness: 62, tip: 'charcoal', texture: 'coldpress', texDepth: 74, texScale: 120, roundness: 70, jitterAngle: 40, jitterOp: 16, tiltSize: true, spacing: 10, stab: 2 },
    { id: 'chalk', name: 'Sidewalk Chalk', size: 36, opacity: 78, hardness: 50, tip: 'grain', texture: 'linen', texDepth: 78, texScale: 140, roundness: 85, jitterSize: 15, jitterOp: 24, spacing: 14, stab: 1 },
    { id: 'wax_crayon', name: 'Wax Crayon', size: 20, opacity: 88, hardness: 76, tip: 'pencil', texture: 'crosshatch', texDepth: 70, texScale: 110, jitterAngle: 90, jitterOp: 14, spacing: 11, stab: 2 },
    { id: 'dry_brush', name: 'Dry Brush', size: 42, opacity: 86, hardness: 72, type: 'bristle', bristleCount: 10, bristleGap: 62, tip: 'bristle', texture: 'canvas', texDepth: 68, followAngle: true, roundness: 46, spacing: 12, jitterOp: 18, stab: 2 },
    { id: 'gouache', name: 'Gouache Flat', size: 32, opacity: 96, flow: 92, hardness: 88, type: 'oil', bristleCount: 6, bristleGap: 14, tip: 'flat', texture: 'paper', texDepth: 32, roundness: 38, followAngle: true, spacing: 6, stab: 3 },
    { id: 'palette_knife', name: 'Palette Knife', size: 44, opacity: 95, flow: 85, hardness: 96, type: 'oil', wetMix: 45, bristleCount: 8, bristleGap: 18, tip: 'chisel', roundness: 18, followAngle: true, spacing: 7, stab: 2 },
    { id: 'ink_wash', name: 'Sumi Ink Wash', size: 48, opacity: 52, flow: 30, hardness: 35, type: 'watercolor', watercolorEdge: 74, texture: 'wood', texDepth: 36, spacing: 12, jitterOp: 16, stab: 3 },
    { id: 'blender_wet', name: 'Wet Blender', size: 46, opacity: 62, flow: 45, hardness: 18, type: 'smudge', wetMix: 82, tip: 'soft', spacing: 8, stab: 3, quickShape: false },
    { id: 'cloud_brush', name: 'Cloud Puff', size: 68, opacity: 62, flow: 28, hardness: 16, tip: 'cloud', spacing: 26, scatter: 42, jitterSize: 38, jitterAngle: 40, jitterOp: 24, stab: 2, quickShape: false },
    { id: 'leaf_scatter', name: 'Leaves Scatter', size: 34, opacity: 92, hardness: 90, tip: 'leaf', spacing: 55, scatter: 110, jitterSize: 48, jitterAngle: 100, jitterOp: 22, count: 2, stab: 1, quickShape: false },
    { id: 'petal_scatter', name: 'Sakura Petals', size: 28, opacity: 88, hardness: 84, tip: 'petal', spacing: 62, scatter: 130, jitterSize: 42, jitterAngle: 100, jitterOp: 28, count: 2, stab: 1, quickShape: false },
    { id: 'ring_bubble', name: 'Bubble Rings', size: 36, opacity: 72, hardness: 92, tip: 'ring', spacing: 78, scatter: 90, jitterSize: 58, jitterOp: 32, stab: 1, quickShape: false },
    { id: 'hatch_pen', name: 'Crosshatch Pen', size: 26, opacity: 76, hardness: 92, tip: 'hatch', followAngle: false, angle: -42, spacing: 18, jitterOp: 15, stab: 2 },
    { id: 'double_neon', name: 'Star Neon', size: 24, opacity: 100, hardness: 94, type: 'neon', neonGlow: 88, tip: 'sparkle', spacing: 36, scatter: 28, jitterSize: 35, jitterAngle: 40, blend: 'lighter', stab: 3, quickShape: false },
    // +50 More Distinct Brushes (Inking, Sketch, Paint, Texture, FX & Scatter)
    { id: 'tech_01', name: 'Technical 0.1', size: 2, opacity: 100, hardness: 100, spacing: 4, minSize: 100, pressSize: false, stab: 6 },
    { id: 'tech_05', name: 'Technical 0.5', size: 6, opacity: 100, hardness: 99, spacing: 5, minSize: 96, pressSize: false, stab: 5 },
    { id: 'tech_10', name: 'Technical 1.0', size: 12, opacity: 100, hardness: 99, spacing: 6, minSize: 94, pressSize: false, stab: 5 },
    { id: 'maru_pen', name: 'Maru Pen', size: 7, opacity: 100, hardness: 97, spacing: 5, minSize: 8, forceFade: true, fadeShape: 'sharp', startSize: 0, endSize: 0, fadeIn: 10, fadeOut: 22, stab: 6 },
    { id: 'kabura_pen', name: 'Kabura Pen', size: 9, opacity: 100, hardness: 96, spacing: 6, minSize: 18, forceFade: true, fadeShape: 'smooth', startSize: 8, endSize: 8, fadeIn: 14, fadeOut: 18, stab: 6 },
    { id: 'school_pen', name: 'School Pen', size: 8, opacity: 100, hardness: 94, spacing: 6, minSize: 28, stab: 5 },
    { id: 'ink_bleed', name: 'Ink Bleed', size: 16, opacity: 92, hardness: 76, tip: 'grain', texture: 'paper', texDepth: 48, jitterSize: 14, spacing: 8, stab: 4 },
    { id: 'fountain_pen', name: 'Fountain Pen', size: 11, opacity: 96, hardness: 96, tip: 'chisel', roundness: 42, angle: -40, spacing: 5, minSize: 22, stab: 6 },
    { id: 'reed_pen', name: 'Reed Pen', size: 18, opacity: 92, hardness: 90, tip: 'flat', roundness: 28, angle: -32, texture: 'wood', texDepth: 34, spacing: 6, stab: 4 },
    { id: 'italic_nib', name: 'Italic Nib', size: 20, opacity: 100, hardness: 98, tip: 'callig', roundness: 22, angle: -45, spacing: 4, minSize: 40, stab: 6 },
    { id: 'hb_pencil', name: 'Pencil HB', size: 8, opacity: 78, hardness: 74, tip: 'pencil', texture: 'paper', texDepth: 48, jitterAngle: 35, spacing: 9, stab: 2 },
    { id: '2b_pencil', name: 'Pencil 2B', size: 12, opacity: 86, hardness: 64, tip: 'pencil', texture: 'coldpress', texDepth: 58, jitterAngle: 55, spacing: 10, stab: 2 },
    { id: '6b_pencil', name: 'Pencil 6B', size: 22, opacity: 90, hardness: 54, tip: 'charcoal', texture: 'coldpress', texDepth: 72, roundness: 78, jitterAngle: 70, spacing: 11, stab: 2 },
    { id: 'blue_sketch', name: 'Col-Erase Sketch', size: 10, opacity: 56, hardness: 72, tip: 'pencil', texture: 'paper', texDepth: 46, jitterOp: 16, spacing: 9, stab: 2 },
    { id: 'graphite_flat', name: 'Graphite Side', size: 42, opacity: 52, hardness: 44, tip: 'flat', texture: 'coldpress', texDepth: 82, roundness: 38, angle: -22, spacing: 12, stab: 2 },
    { id: 'vine_charcoal', name: 'Vine Charcoal', size: 32, opacity: 64, hardness: 42, tip: 'charcoal', texture: 'linen', texDepth: 76, jitterAngle: 90, jitterOp: 22, spacing: 13, stab: 1 },
    { id: 'sanguine', name: 'Sanguine Chalk', size: 28, opacity: 76, hardness: 52, tip: 'grain', texture: 'coldpress', texDepth: 70, jitterAngle: 60, jitterOp: 18, spacing: 12, stab: 2 },
    { id: 'oil_pastel', name: 'Oil Pastel', size: 26, opacity: 94, hardness: 78, tip: 'charcoal', texture: 'canvas', texDepth: 66, jitterAngle: 40, roundness: 72, spacing: 9, stab: 2 },
    { id: 'soft_chalk', name: 'Dusty Chalk', size: 44, opacity: 62, hardness: 38, tip: 'grain', texture: 'noise', texDepth: 84, jitterSize: 22, jitterOp: 28, spacing: 14, stab: 1 },
    { id: 'thick_oil', name: 'Impasto Oil', size: 46, opacity: 98, flow: 90, hardness: 88, type: 'oil', bristleCount: 10, bristleGap: 20, wetMix: 26, tip: 'bristle', texture: 'canvas', texDepth: 58, followAngle: true, spacing: 7, stab: 3 },
    { id: 'round_oil', name: 'Round Oil', size: 28, opacity: 94, flow: 80, hardness: 80, type: 'oil', bristleCount: 7, bristleGap: 28, wetMix: 38, tip: 'bristle', followAngle: true, spacing: 8, stab: 3 },
    { id: 'filbert', name: 'Filbert Brush', size: 34, opacity: 92, flow: 82, hardness: 76, type: 'oil', bristleCount: 8, bristleGap: 22, tip: 'ellipse', roundness: 60, followAngle: true, spacing: 7, stab: 3 },
    { id: 'fan_brush', name: 'Fan Bristle', size: 58, opacity: 72, flow: 55, hardness: 70, type: 'bristle', bristleCount: 12, bristleGap: 68, tip: 'bristle', roundness: 40, followAngle: true, spacing: 14, stab: 2 },
    { id: 'mop_brush', name: 'Watercolor Mop', size: 78, opacity: 44, flow: 26, hardness: 22, type: 'watercolor', watercolorEdge: 78, wetMix: 52, texture: 'coldpress', texDepth: 36, spacing: 16, stab: 2 },
    { id: 'granulation', name: 'Granulated Wash', size: 54, opacity: 56, flow: 34, hardness: 40, type: 'watercolor', watercolorEdge: 72, texture: 'speckle', texDepth: 84, spacing: 14, stab: 2 },
    { id: 'glaze_brush', name: 'Acrylic Glaze', size: 48, opacity: 32, flow: 22, hardness: 48, tip: 'soft', spacing: 10, stab: 3 },
    { id: 'heavy_acrylic', name: 'Heavy Acrylic', size: 36, opacity: 98, flow: 92, hardness: 92, type: 'bristle', bristleCount: 9, bristleGap: 26, tip: 'flat', texture: 'canvas', texDepth: 48, followAngle: true, spacing: 6, stab: 3 },
    { id: 'sponge_dab', name: 'Sea Sponge', size: 64, opacity: 74, hardness: 58, tip: 'grain', texture: 'speckle', texDepth: 76, scatter: 58, jitterAngle: 100, jitterSize: 38, spacing: 32, stab: 0, quickShape: false },
    { id: 'stucco_roller', name: 'Stucco Roller', size: 52, opacity: 82, hardness: 74, tip: 'square', texture: 'wood', texDepth: 78, roundness: 44, followAngle: true, spacing: 10, stab: 2 },
    { id: 'marker_fine', name: 'Copik Fine', size: 16, opacity: 74, hardness: 90, type: 'marker', tip: 'round', spacing: 6, blend: 'multiply', stab: 3 },
    { id: 'marker_wide', name: 'Copik Wide', size: 64, opacity: 64, hardness: 94, type: 'marker', tip: 'chisel', roundness: 28, angle: -20, spacing: 5, blend: 'multiply', stab: 3 },
    { id: 'brush_marker', name: 'Brush Marker', size: 28, opacity: 78, hardness: 86, type: 'marker', minSize: 18, forceFade: true, fadeIn: 10, fadeOut: 22, spacing: 6, blend: 'multiply', stab: 4 },
    { id: 'neon_tube', name: 'Neon Tube', size: 12, opacity: 100, hardness: 98, type: 'neon', neonGlow: 95, tip: 'round', spacing: 6, blend: 'lighter', stab: 5 },
    { id: 'neon_soft', name: 'Neon Haze', size: 32, opacity: 82, hardness: 40, type: 'neon', neonGlow: 90, tip: 'soft', spacing: 10, blend: 'lighter', stab: 3 },
    { id: 'neon_chisel', name: 'Cyber Ribbon', size: 24, opacity: 100, hardness: 94, type: 'neon', neonGlow: 82, tip: 'chisel', roundness: 30, followAngle: true, spacing: 6, blend: 'lighter', stab: 4 },
    { id: 'pixel_8', name: 'Pixel 8px', size: 8, hardness: 100, type: 'pixel', tip: 'square', spacing: 16, crisp: true, minSize: 100, pressSize: false, stab: 0, quickShape: false },
    { id: 'pixel_dither', name: 'Pixel Dither', size: 16, hardness: 100, type: 'pixel', tip: 'dot4', spacing: 48, crisp: true, minSize: 100, pressSize: false, stab: 0, quickShape: false },
    { id: 'spray_fine', name: 'Spray Mist', size: 58, opacity: 68, hardness: 60, tip: 'spray', spacing: 26, scatter: 65, jitterAngle: 100, count: 2, stab: 0, quickShape: false },
    { id: 'spray_heavy', name: 'Graffiti Spray', size: 92, opacity: 86, hardness: 75, tip: 'spray', spacing: 18, scatter: 82, jitterAngle: 100, jitterSize: 32, count: 3, stab: 0, quickShape: false },
    { id: 'stipple', name: 'Stipple Dots', size: 18, opacity: 90, hardness: 94, tip: 'dot4', spacing: 85, scatter: 120, jitterAngle: 100, jitterSize: 40, stab: 0, quickShape: false },
    { id: 'star_trail', name: 'Star Trail', size: 26, opacity: 94, hardness: 92, tip: 'star', spacing: 72, scatter: 110, jitterAngle: 100, jitterSize: 58, jitterOp: 32, stab: 1, quickShape: false },
    { id: 'heart_scatter', name: 'Heart Confetti', size: 28, opacity: 92, hardness: 92, tip: 'heart', spacing: 84, scatter: 130, jitterAngle: 85, jitterSize: 48, jitterOp: 26, stab: 1, quickShape: false },
    { id: 'moon_scatter', name: 'Moon Charms', size: 30, opacity: 90, hardness: 92, tip: 'moon', spacing: 92, scatter: 120, jitterAngle: 100, jitterSize: 45, stab: 1, quickShape: false },
    { id: 'bolt_fx', name: 'Lightning Sparks', size: 28, opacity: 100, hardness: 95, type: 'neon', neonGlow: 80, tip: 'bolt', spacing: 76, scatter: 100, jitterAngle: 100, jitterSize: 52, blend: 'lighter', stab: 1, quickShape: false },
    { id: 'hex_pattern', name: 'Hex Grid Pen', size: 32, opacity: 86, hardness: 95, tip: 'hex', spacing: 95, minSize: 100, pressSize: false, stab: 2 },
    { id: 'diamond_chain', name: 'Diamond Chain', size: 18, opacity: 95, hardness: 96, tip: 'diamond', spacing: 110, followAngle: true, minSize: 100, pressSize: false, stab: 3 },
    { id: 'triangle_mosaic', name: 'Triangle Scatter', size: 32, opacity: 84, hardness: 94, tip: 'triangle', spacing: 82, scatter: 115, jitterAngle: 100, jitterSize: 55, stab: 1, quickShape: false },
    { id: 'cross_stitch', name: 'Cross Stitch', size: 20, opacity: 92, hardness: 96, tip: 'cross', spacing: 115, minSize: 100, pressSize: false, stab: 2 },
    { id: 'lines_texture', name: 'Speed Hatch', size: 42, opacity: 78, hardness: 88, tip: 'hatch', texture: 'lines', texDepth: 80, angle: -30, spacing: 20, stab: 2 },
    { id: 'woodgrain', name: 'Woodgrain', size: 44, opacity: 80, hardness: 80, tip: 'flat', texture: 'wood', texDepth: 86, followAngle: true, spacing: 10, stab: 2 },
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
    // +6 New Erasers
    { id: 'er_chisel', name: 'Chisel Eraser', size: 30, hardness: 95, tip: 'chisel', roundness: 32, angle: -25, spacing: 7, stab: 2, quickShape: false },
    { id: 'er_cloud', name: 'Cloud Eraser', size: 64, opacity: 52, flow: 30, hardness: 22, tip: 'cloud', spacing: 22, jitterAngle: 60, stab: 2, quickShape: false },
    { id: 'er_bristle', name: 'Bristle Eraser', size: 38, opacity: 78, hardness: 70, type: 'bristle', bristleCount: 7, bristleGap: 40, tip: 'bristle', followAngle: true, spacing: 10, stab: 2, quickShape: false },
    { id: 'er_sparkle', name: 'Sparkle Cutout', size: 30, opacity: 100, hardness: 95, tip: 'sparkle', spacing: 68, scatter: 95, jitterSize: 55, stab: 1, quickShape: false },
    { id: 'er_halftone', name: 'Halftone Fade', size: 54, opacity: 82, hardness: 88, tip: 'round', texture: 'halftone', texDepth: 85, spacing: 12, stab: 2, quickShape: false },
    { id: 'er_hatch', name: 'Hatch Eraser', size: 34, opacity: 72, hardness: 88, tip: 'hatch', angle: -42, spacing: 16, stab: 2, quickShape: false },
    // +50 More Distinct Erasers (Precision, Soft, Textured, Shape, FX & Wet)
    { id: 'er_hair', name: 'Hairline 2px', size: 2, hardness: 100, spacing: 4, minSize: 100, pressSize: false, stab: 6, quickShape: false },
    { id: 'er_pin', name: 'Pinpoint 4px', size: 4, hardness: 100, spacing: 5, minSize: 90, stab: 5, quickShape: false },
    { id: 'er_ink', name: 'Ink Taper', size: 12, hardness: 96, spacing: 6, minSize: 14, forceFade: true, startSize: 0, endSize: 0, fadeIn: 14, fadeOut: 20, stab: 5, quickShape: false },
    { id: 'er_med', name: 'Medium Hard', size: 42, hardness: 94, spacing: 10, minSize: 90, pressSize: false, stab: 2, quickShape: false },
    { id: 'er_giant', name: 'Giant Block', size: 140, hardness: 98, spacing: 12, minSize: 100, pressSize: false, stab: 1, quickShape: false },
    { id: 'er_feather', name: 'Feather Wipe', size: 68, opacity: 42, flow: 28, hardness: 12, tip: 'soft', spacing: 12, stab: 2, quickShape: false },
    { id: 'er_velvet', name: 'Velvet Soft', size: 96, opacity: 32, flow: 16, hardness: 5, tip: 'soft', spacing: 14, stab: 2, quickShape: false },
    { id: 'er_mist', name: 'Mist Eraser', size: 120, opacity: 24, flow: 10, hardness: 0, tip: 'soft', spacing: 16, stab: 2, quickShape: false },
    { id: 'er_glow_fade', name: 'Edge Fade', size: 54, opacity: 58, flow: 36, hardness: 35, tip: 'soft', spacing: 12, pressOp: true, stab: 2, quickShape: false },
    { id: 'er_sq_sm', name: 'Square Small', size: 18, hardness: 100, tip: 'square', spacing: 8, minSize: 100, pressSize: false, stab: 2, quickShape: false },
    { id: 'er_sq_lg', name: 'Square Large', size: 72, hardness: 100, tip: 'square', spacing: 10, minSize: 100, pressSize: false, stab: 1, quickShape: false },
    { id: 'er_rsq', name: 'Rounded Square', size: 44, hardness: 96, tip: 'roundedSq', spacing: 8, minSize: 90, stab: 2, quickShape: false },
    { id: 'er_flat', name: 'Flat Blade', size: 38, hardness: 96, tip: 'flat', roundness: 28, angle: -20, spacing: 6, stab: 3, quickShape: false },
    { id: 'er_flat_rot', name: 'Follow Blade', size: 34, hardness: 94, tip: 'flat', roundness: 30, followAngle: true, spacing: 6, stab: 3, quickShape: false },
    { id: 'er_callig', name: 'Calligraphy Cut', size: 28, hardness: 96, tip: 'callig', roundness: 24, angle: -42, spacing: 5, stab: 4, quickShape: false },
    { id: 'er_ellipse', name: 'Oval Eraser', size: 46, hardness: 90, tip: 'ellipse', roundness: 55, angle: -30, spacing: 8, stab: 2, quickShape: false },
    { id: 'er_tri', name: 'Triangle Cut', size: 36, hardness: 96, tip: 'triangle', spacing: 16, followAngle: true, stab: 2, quickShape: false },
    { id: 'er_diamond', name: 'Diamond Cut', size: 36, hardness: 96, tip: 'diamond', spacing: 16, stab: 2, quickShape: false },
    { id: 'er_hex', name: 'Hex Cut', size: 40, hardness: 96, tip: 'hex', spacing: 18, stab: 2, quickShape: false },
    { id: 'er_star', name: 'Star Cutout', size: 38, hardness: 96, tip: 'star', spacing: 68, scatter: 70, jitterAngle: 100, stab: 1, quickShape: false },
    { id: 'er_heart', name: 'Heart Cutout', size: 36, hardness: 96, tip: 'heart', spacing: 74, scatter: 60, jitterAngle: 50, stab: 1, quickShape: false },
    { id: 'er_ring', name: 'Ring Cutout', size: 44, hardness: 94, tip: 'ring', spacing: 64, scatter: 45, stab: 1, quickShape: false },
    { id: 'er_petal', name: 'Petal Cut', size: 34, hardness: 92, tip: 'petal', spacing: 62, scatter: 80, jitterAngle: 100, stab: 1, quickShape: false },
    { id: 'er_leaf', name: 'Leaf Cut', size: 36, hardness: 92, tip: 'leaf', spacing: 62, scatter: 80, jitterAngle: 100, stab: 1, quickShape: false },
    { id: 'er_moon', name: 'Moon Cut', size: 38, hardness: 94, tip: 'moon', spacing: 72, scatter: 70, jitterAngle: 100, stab: 1, quickShape: false },
    { id: 'er_bolt', name: 'Bolt Cut', size: 36, hardness: 96, tip: 'bolt', spacing: 70, scatter: 75, jitterAngle: 80, stab: 1, quickShape: false },
    { id: 'er_cross', name: 'Cross Cut', size: 34, hardness: 96, tip: 'cross', spacing: 80, stab: 2, quickShape: false },
    { id: 'er_dot4', name: 'Dot4 Punch', size: 32, hardness: 96, tip: 'dot4', spacing: 65, scatter: 55, stab: 1, quickShape: false },
    { id: 'er_spray', name: 'Spray Dissolve', size: 64, opacity: 72, hardness: 70, tip: 'spray', spacing: 26, scatter: 85, jitterAngle: 100, count: 2, stab: 0, quickShape: false },
    { id: 'er_grain', name: 'Grain Scrub', size: 48, opacity: 64, hardness: 58, tip: 'grain', texture: 'noise', texDepth: 72, spacing: 14, stab: 1, quickShape: false },
    { id: 'er_pencil', name: 'Pencil Rub', size: 32, opacity: 56, hardness: 68, tip: 'pencil', texture: 'paper', texDepth: 62, spacing: 12, stab: 2, quickShape: false },
    { id: 'er_char', name: 'Charcoal Lift', size: 52, opacity: 68, hardness: 52, tip: 'charcoal', texture: 'coldpress', texDepth: 74, spacing: 12, stab: 1, quickShape: false },
    { id: 'er_linen', name: 'Linen Rub', size: 46, opacity: 62, hardness: 58, tip: 'grain', texture: 'linen', texDepth: 78, spacing: 12, stab: 2, quickShape: false },
    { id: 'er_wood', name: 'Wood Scrape', size: 48, opacity: 74, hardness: 74, tip: 'flat', texture: 'wood', texDepth: 82, followAngle: true, spacing: 10, stab: 2, quickShape: false },
    { id: 'er_speckle', name: 'Speckle Lift', size: 58, opacity: 72, hardness: 62, tip: 'grain', texture: 'speckle', texDepth: 80, spacing: 14, stab: 1, quickShape: false },
    { id: 'er_lines', name: 'Line Scrape', size: 44, opacity: 78, hardness: 84, tip: 'round', texture: 'lines', texDepth: 85, spacing: 10, stab: 2, quickShape: false },
    { id: 'er_xhatch', name: 'Crosshatch Lift', size: 48, opacity: 74, hardness: 82, tip: 'round', texture: 'crosshatch', texDepth: 82, spacing: 12, stab: 2, quickShape: false },
    { id: 'er_canvas_soft', name: 'Canvas Lift', size: 60, opacity: 54, hardness: 44, tip: 'soft', texture: 'canvas', texDepth: 72, spacing: 14, stab: 2, quickShape: false },
    { id: 'er_paper_soft', name: 'Paper Lift', size: 52, opacity: 48, hardness: 40, tip: 'soft', texture: 'paper', texDepth: 68, spacing: 14, stab: 2, quickShape: false },
    { id: 'er_dry_brush', name: 'Dry Bristle', size: 48, opacity: 82, hardness: 76, type: 'bristle', bristleCount: 10, bristleGap: 60, tip: 'bristle', followAngle: true, spacing: 12, stab: 2, quickShape: false },
    { id: 'er_fan', name: 'Fan Wipe', size: 70, opacity: 64, hardness: 60, type: 'bristle', bristleCount: 12, bristleGap: 65, tip: 'bristle', roundness: 38, followAngle: true, spacing: 12, stab: 2, quickShape: false },
    { id: 'er_pixel_1', name: 'Pixel 1px', size: 1, hardness: 100, type: 'pixel', tip: 'square', spacing: 10, crisp: true, minSize: 100, pressSize: false, stab: 0, quickShape: false },
    { id: 'er_pixel_4', name: 'Pixel 4px', size: 4, hardness: 100, type: 'pixel', tip: 'square', spacing: 16, crisp: true, minSize: 100, pressSize: false, stab: 0, quickShape: false },
    { id: 'er_pixel_16', name: 'Pixel 16px', size: 16, hardness: 100, type: 'pixel', tip: 'square', spacing: 18, crisp: true, minSize: 100, pressSize: false, stab: 0, quickShape: false },
    { id: 'er_dotted', name: 'Dotted Erase', size: 18, hardness: 96, tip: 'round', spacing: 150, minSize: 100, pressSize: false, stab: 3, quickShape: false },
    { id: 'er_hatch_h', name: 'Horizontal Hatch', size: 38, opacity: 74, hardness: 88, tip: 'hatch', angle: 0, spacing: 14, stab: 2, quickShape: false },
    { id: 'er_hatch_v', name: 'Vertical Hatch', size: 38, opacity: 74, hardness: 88, tip: 'hatch', angle: 90, spacing: 14, stab: 2, quickShape: false },
    { id: 'er_sponge', name: 'Sponge Lift', size: 62, opacity: 66, hardness: 54, tip: 'grain', texture: 'speckle', texDepth: 78, scatter: 45, jitterSize: 36, spacing: 26, stab: 0, quickShape: false },
    { id: 'er_cloud_lg', name: 'Cloud Big', size: 96, opacity: 44, flow: 24, hardness: 18, tip: 'cloud', spacing: 26, jitterAngle: 100, jitterSize: 32, stab: 1, quickShape: false },
    { id: 'er_gentle', name: 'Gentle Dab', size: 28, opacity: 22, flow: 18, hardness: 32, tip: 'soft', spacing: 12, pressOp: true, stab: 3, quickShape: false },
  ];

  const TIPS = [
    'round', 'soft', 'square', 'roundedSq', 'ellipse', 'callig', 'flat', 'chisel',
    'triangle', 'diamond', 'hex', 'star', 'sparkle', 'heart', 'dot4', 'cross',
    'ring', 'petal', 'leaf', 'moon', 'bolt', 'hatch', 'cloud',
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
      const json = JSON.stringify({ custom: customBrushes, hist: historyIds, favs: favIds, ov: overrides });
      localStorage.setItem(STORAGE_KEY, json);
      if (window.TFStorage && window.TFStorage.isNative && window.TFStorage.isNative()) {
        window.TFStorage.writeAppFile('brushes', 'custom.json', json, false).catch(() => {});
      }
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
    color2: '#e5486d',
    brushId: 'dip_hard',
    eraserId: 'er_hard',
    symmetry: 'off', // off | v | h | both
    mirrorView: false,
    fillTol: 32,
    fillBound: 'color', // color | opacity
    fillContig: true,
    fillExpand: 1, // 0..6 px (0.5 step)
    fillGap: false,
    fillUnpainted: false,
    fillUnderLine: false,
    fillRef: 'layer', // layer | canvas
    fillPanelOpen: false,
    gradType: 'linear', // linear | radial
    shapeKind: 'line', // line | rect | ellipse
    shapeMode: 'stroke', // stroke | fill | both
    shapeWidth: 6,
    textFont: 'DM Sans, sans-serif',
    textFontLabel: 'Default',
    textSize: 48,
    textBold: false,
    textItalic: false,
    textAlign: 'center', // left | center | right
    textDir: 'h', // h | v
    textStrokeCol: '#ffffff',
    textStrokeW: 0,
    textBorderCol: '#000000',
    textBorderW: 0,
    textBgCol: 'transparent',
    textBgPadX: 12,
    textBgPadY: 8,
    textLetterSp: 0, // -10..300 (%)
    textLineH: 120, // 50..300 (%)
    textFlipX: 1,
    textFlipY: 1,
    textRot: 0,
    textTab: 'text', // text | size | style | bg | spacing | order
    lassoMode: 'replace', // replace | add | sub
    lassoShape: 'free', // free | rect | ellipse | wand
    lassoAutoCut: true, // direct lift on free/rect/ellipse replace close
    wandTol: 32,
    specialTool: 'grad_lin', // liquify | lasso_fill | lasso_erase | clone_rel | clone_fix | clone_move | grad_lin | grad_rad
    specialPanelOpen: false,
    specialPanelView: 'list', // list | edit
    specialPickSrc: false,
    specialSelStop: 0,
    specialCfg: {
      liquifySize: 56,
      liquifyStrength: 65,
      liquifyMode: 'push', // push | pinch | expand | swirl | restore
      lassoFillOp: 100,
      lassoEraseOp: 100,
      lassoFillMode: 'overlap', // overlap | saturate | exclude
      lassoAA: true,
      cloneSize: 42,
      cloneOp: 100,
      cloneSoft: 45,
      cloneTip: 'soft', // soft | hard | square
      cloneSpacing: 22, // 5..100%
      cloneTipAngle: 0, // -180..180
      cloneScale: 100, // 10..300%
      cloneAngle: 0, // -180..180
      cloneRef: 'layer', // layer | canvas
      gradExtend: 'reflect', // clamp | repeat | reflect | none
      gradCurve: 'linear', // linear | bezier | step
      gradMode: 'add', // add | overwrite
      gradMid: 50,
      gradContrast: 0,
      gradPresetTab: 'basic', // basic | fav
      gradPop: null, // null | presets | curve
      gradStops: [
        { pos: 0, color: '#000000' },
        { pos: 1, color: '#ffffff' },
      ],
    },
    cloneSrc: null, // { x, y } in layer space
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
    } else if (tip === 'ring') {
      withSoft(() => {
        g.strokeStyle = col;
        g.lineWidth = Math.max(4, sz * 0.12);
        g.beginPath(); g.arc(mid, mid, mid - sz * 0.16, 0, Math.PI * 2); g.stroke();
      });
    } else if (tip === 'petal') {
      withSoft(() => {
        g.beginPath();
        g.moveTo(mid, 6);
        g.bezierCurveTo(sz - 4, sz * 0.26, sz - 6, sz * 0.78, mid, sz - 6);
        g.bezierCurveTo(6, sz * 0.78, 4, sz * 0.26, mid, 6);
        g.closePath(); g.fill();
      });
    } else if (tip === 'leaf') {
      withSoft(() => {
        g.beginPath();
        g.moveTo(mid, 4);
        g.bezierCurveTo(sz - 10, sz * 0.2, sz - 10, sz * 0.8, mid, sz - 4);
        g.bezierCurveTo(10, sz * 0.8, 10, sz * 0.2, mid, 4);
        g.closePath(); g.fill();
      });
    } else if (tip === 'moon') {
      withSoft(() => {
        g.beginPath();
        g.arc(mid, mid, mid - 8, 0.35, Math.PI * 2 - 0.35);
        g.quadraticCurveTo(mid + sz * 0.08, mid, mid + Math.cos(0.35) * (mid - 8), mid + Math.sin(0.35) * (mid - 8));
        g.closePath(); g.fill();
      });
    } else if (tip === 'bolt') {
      withSoft(() => {
        g.beginPath();
        g.moveTo(mid + sz * 0.08, 4); g.lineTo(mid - sz * 0.28, mid + 2);
        g.lineTo(mid - 2, mid + 2); g.lineTo(mid - sz * 0.12, sz - 4);
        g.lineTo(mid + sz * 0.28, mid - 4); g.lineTo(mid + 2, mid - 4);
        g.closePath(); g.fill();
      });
    } else if (tip === 'hatch') {
      withSoft(() => {
        g.strokeStyle = col; g.lineWidth = Math.max(2.5, sz * 0.06); g.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          const y = 12 + i * ((sz - 24) / 5);
          g.beginPath(); g.moveTo(10, y); g.lineTo(sz - 10, y); g.stroke();
        }
      });
    } else if (tip === 'cloud') {
      withSoft(() => {
        const blobs = [[0.32, 0.58, 0.22], [0.5, 0.42, 0.26], [0.68, 0.58, 0.22], [0.46, 0.62, 0.22]];
        blobs.forEach(([bx, by, br]) => {
          g.beginPath(); g.arc(sz * bx, sz * by, sz * br, 0, Math.PI * 2); g.fill();
        });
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
  if (drov) drov.style.visibility = 'hidden';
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
    showDrov();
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
  function showDrov() {
    if (!drov) return;
    syncDrovSize();
    if (drov.style.visibility !== 'visible') drov.style.visibility = 'visible';
  }
  function clearDrov() {
    cancelStrokePreview();
    if (dgx && drov && drov.width > 0 && drov.height > 0) {
      dgx.setTransform(1, 0, 0, 1, 0, 0);
      dgx.clearRect(0, 0, drov.width, drov.height);
    }
    if (drov) {
      if (drov.style.opacity !== '1') drov.style.opacity = '1';
      if (_drovBlend !== 'normal') { _drovBlend = 'normal'; drov.style.mixBlendMode = 'normal'; }
      if (drov.style.visibility !== 'hidden') drov.style.visibility = 'hidden';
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
      maskCanvas.width = 0; maskCanvas.height = 0;
      maskCanvas = null; maskPoly = null;
      if (floatBuf && floatBuf.canvas) { floatBuf.canvas.width = 0; floatBuf.canvas.height = 0; }
      floatBuf = null; hasMask = false; movingFloat = false; syncLassoBar();
    }
    if (strokeCanvas && (strokeCanvas.width > Math.max(W, 2048) * 2 || strokeCanvas.height > Math.max(H, 2048) * 2)) {
      strokeCanvas.width = 0; strokeCanvas.height = 0;
    }
    if (prevClipCanvas && (prevClipCanvas.width > Math.max(W, 2048) * 2 || prevClipCanvas.height > Math.max(H, 2048) * 2)) {
      prevClipCanvas.width = 0; prevClipCanvas.height = 0;
    }
  }

  function applyMirrorCss() {
    stage.classList.toggle('mirror-view', !!state.mirrorView);
  }

  // Pixel Lasso mask & floating pixel selection (tightly cropped stage-space buffer)
  let maskCanvas = null;
  let maskPoly = null; // last outline for marching ants [[x,y],...]
  let hasMask = false;
  let floatBuf = null; // { canvas, bx, by, bw, bh, cx, cy, dx, dy, rot, sx, sy, flipX, flipY, si, fi, origLayer, origMat }
  let lassoClip = null; // { canvas, cx, cy, bw, bh }
  let antsOffset = 0;
  let antsRaf = 0;
  const _r2 = v => Math.round(v * 100) / 100;

  function disposeFloatBuf() {
    if (floatBuf && floatBuf.canvas) {
      floatBuf.canvas.width = 0;
      floatBuf.canvas.height = 0;
    }
    floatBuf = null;
  }
  function getFloatHandles(c2s) {
    if (!floatBuf) return null;
    const fb = floatBuf;
    const cx0 = fb.cx + fb.dx, cy0 = fb.cy + fb.dy;
    const rad = ((fb.rot || 0) * Math.PI) / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const hw = (fb.bw * Math.abs(fb.sx || 1)) / 2;
    const hh = (fb.bh * Math.abs(fb.sy || 1)) / 2;
    const xf = (lx, ly) => c2s(cx0 + lx * cos - ly * sin, cy0 + lx * sin + ly * cos);
    const corners = [xf(-hw, -hh), xf(hw, -hh), xf(hw, hh), xf(-hw, hh)];
    const topMid = xf(0, -hh);
    const nx = sin, ny = -cos;
    const rotKnob = [topMid[0] + nx * 28, topMid[1] + ny * 28];
    const center = c2s(cx0, cy0);
    return { corners, topMid, rotKnob, center, cx0, cy0, hw, hh, rad };
  }
  function ptInFloatQuad(sx, sy, corners) {
    let inside = false;
    for (let i = 0, j = corners.length - 1; i < corners.length; j = i++) {
      const xi = corners[i][0], yi = corners[i][1];
      const xj = corners[j][0], yj = corners[j][1];
      if (((yi > sy) !== (yj > sy)) && (sx < ((xj - xi) * (sy - yi)) / (yj - yi || 1e-6) + xi)) inside = !inside;
    }
    return inside;
  }
  function transformStagePtByFloat(fb, px, py) {
    const lx = px - fb.cx, ly = py - fb.cy;
    const fx = lx * (fb.sx || 1) * (fb.flipX || 1);
    const fy = ly * (fb.sy || 1) * (fb.flipY || 1);
    const rad = ((fb.rot || 0) * Math.PI) / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);
    return [fb.cx + fb.dx + fx * cos - fy * sin, fb.cy + fb.dy + fx * sin + fy * cos];
  }
  function renderFloatToDrov() {
    if (!drov || !dgx) return;
    if (!floatBuf || !floatBuf.canvas) { clearDrov(); return; }
    showDrov();
    dgx.setTransform(1, 0, 0, 1, 0, 0);
    dgx.clearRect(0, 0, W, H);
    const fb = floatBuf;
    dgx.save();
    dgx.translate(fb.cx + fb.dx, fb.cy + fb.dy);
    if (fb.rot) dgx.rotate((fb.rot * Math.PI) / 180);
    dgx.scale((fb.sx || 1) * (fb.flipX || 1), (fb.sy || 1) * (fb.flipY || 1));
    dgx.drawImage(fb.canvas, -fb.bw / 2, -fb.bh / 2);
    dgx.restore();
  }
  function computeMaskBounds() {
    if (!maskCanvas) return null;
    try {
      const w = maskCanvas.width, h = maskCanvas.height;
      const d = maskCanvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
      let minX = w, minY = h, maxX = -1, maxY = -1;
      const step = (w * h > 1600000) ? 2 : 1;
      for (let y = 0; y < h; y += step) {
        const rowOff = y * w * 4;
        for (let x = 0; x < w; x += step) {
          if (d[rowOff + x * 4 + 3] > 12) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < minX || maxY < minY) return null;
      minX = Math.max(0, minX - step);
      minY = Math.max(0, minY - step);
      maxX = Math.min(w - 1, maxX + step);
      maxY = Math.min(h - 1, maxY + step);
      return { bx: minX, by: minY, bw: maxX - minX + 1, bh: maxY - minY + 1 };
    } catch (_) {
      return { bx: 0, by: 0, bw: W, bh: H };
    }
  }
  function ensureEditableLayerForLasso(warnIfMissing = true, opts = {}) {
    if (typeof selFolderId !== 'undefined' && selFolderId && !layers[sel]) {
      if (warnIfMissing) toast('Select a layer inside the folder to cut');
      return null;
    }
    const l = layers[sel];
    if (!l || l.isNull || l.lk || !l.vis || fp(l, cur).v === 0) {
      if (warnIfMissing) {
        if (l && l.lk) toast('This layer is locked');
        else if (l && (!l.vis || fp(l, cur).v === 0)) toast('This layer is hidden');
        else toast(layers.length ? 'Select a layer first' : 'Add a layer first');
      }
      return null;
    }
    let s = syms[l.s];
    if (!s || !s.fr || !s.fr.length) return null;
    if (l.draw && !opts.cloneOnWrite) {
      const info = ensureDrawLayer(false);
      if (info) return info;
    }
    const srcIdx = clamp(typeof sk === 'function' ? sk(l, t0()) : (fp(l, cur).sf ?? 0), 0, s.fr.length - 1);
    const src = s.fr[srcIdx] || s.fr[0];
    if (!src || src.width < 1 || src.height < 1) return null;
    const prevSfs = l.f.map((fk_, i) => (fk_ && fk_.sf != null ? clamp(fk_.sf, 0, s.fr.length - 1) : (s.fr.length === 1 ? 0 : srcIdx)));
    if (!opts.skipSnap && typeof snap === 'function') snap(0);
    const copy = cloneCanvas(src);
    copy._dirty = 1;
    const sharedSym = layers.filter(q => q && q.s === l.s).length > 1;
    if (sharedSym) {
      const clonedSym = {
        name: s.name,
        w: s.w || copy.width,
        h: s.h || copy.height,
        fold: s.fold || '',
        ...(s.draw ? { draw: 1, _hasInk: true } : {}),
        fr: [...s.fr, copy],
        th: s.th || '',
        createdAt: Date.now(),
      };
      syms.push(clonedSym);
      l.s = syms.length - 1;
      s = clonedSym;
    } else {
      s.fr.push(copy);
    }
    const newFi = s.fr.length - 1;
    l.lp = 'SF';
    for (let i = 0; i < l.f.length; i++) {
      if (!l.f[i] || i === cur) continue;
      if (l.f[i].sf == null) l.f[i].sf = prevSfs[i];
    }
    if (l.f[cur]) {
      delete l.f[cur].nk;
      l.f[cur].sf = newFi;
    }
    return { l, s, si: l.s, fi: newFi, cel: copy };
  }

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
    tmp.width = 0; tmp.height = 0;
    maskPoly = null;
    hasMask = checkMaskNonEmpty();
    syncLassoBar();
    if (typeof window.renderLayersList === 'function') window.renderLayersList();
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }
  function fillMask() {
    if (!hasMask || !maskCanvas) return;
    const info = ensureEditableLayerForLasso(true);
    if (!info) return;
    const before = cloneCanvas(info.cel);
    if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
    const tmp = mkc(info.cel.width, info.cel.height);
    const tg = tmp.getContext('2d');
    tg.fillStyle = state.color;
    tg.fillRect(0, 0, tmp.width, tmp.height);
    applyMaskToCanvas(tmp, info);
    commitOverlayToCel(info, tmp, 1, false);
    tmp.width = 0; tmp.height = 0;
    finishRasterEdit();
  }
  function startAnts() {
    if (antsRaf || (!hasMask && !floatBuf)) return;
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
    try {
      const d = maskCanvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, maskCanvas.width, maskCanvas.height).data;
      for (let i = 3; i < d.length; i += 16) if (d[i] > 12) return true;
      return false;
    } catch (_) {
      return true;
    }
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

  function extractSelectionCanvas(info, bounds) {
    const { bx, by, bw, bh } = bounds;
    const fb = document.createElement('canvas');
    fb.width = Math.max(1, bw); fb.height = Math.max(1, bh);
    const fg = fb.getContext('2d');
    if (info && info.cel && info.cel.width > 0 && info.cel.height > 0) {
      fg.save();
      let lm = null;
      try { lm = info.l ? layerMat(info.l, t0()) : null; } catch (_) {}
      if (lm && isFinite(lm.a) && isFinite(lm.b) && isFinite(lm.c) && isFinite(lm.d) && isFinite(lm.e) && isFinite(lm.f)) {
        fg.setTransform(lm.a, lm.b, lm.c, lm.d, lm.e - bx, lm.f - by);
      } else {
        fg.setTransform(1, 0, 0, 1, -bx, -by);
      }
      fg.drawImage(info.cel, 0, 0);
      fg.restore();
    }
    fg.save();
    fg.setTransform(1, 0, 0, 1, 0, 0);
    fg.globalCompositeOperation = 'destination-in';
    fg.drawImage(maskCanvas, bx, by, bw, bh, 0, 0, bw, bh);
    fg.restore();
    return fb;
  }

  function trimCanvasAlpha(src, threshold = 4) {
    if (!src || src.width < 1 || src.height < 1) return null;
    try {
      const w = src.width, h = src.height;
      const data = src.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
      let minX = w, minY = h, maxX = -1, maxY = -1;
      for (let y = 0; y < h; y++) {
        const row = y * w * 4;
        for (let x = 0; x < w; x++) {
          if (data[row + x * 4 + 3] > threshold) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < minX || maxY < minY) return null;
      minX = Math.max(0, minX - 1);
      minY = Math.max(0, minY - 1);
      maxX = Math.min(w - 1, maxX + 1);
      maxY = Math.min(h - 1, maxY + 1);
      const tw = maxX - minX + 1;
      const th = maxY - minY + 1;
      const out = document.createElement('canvas');
      out.width = tw; out.height = th;
      out.getContext('2d').drawImage(src, minX, minY, tw, th, 0, 0, tw, th);
      return { canvas: out, x: minX, y: minY, w: tw, h: th };
    } catch (_) {
      return null;
    }
  }

  function spawnSymbolLayerAt(cutCanvas, name, worldCx, worldCy, opts = {}) {
    cutCanvas._dirty = 1;
    const thUrl = typeof makeMiniSymThumb === 'function' ? makeMiniSymThumb(cutCanvas) : '';
    const sym = {
      name,
      w: cutCanvas.width,
      h: cutCanvas.height,
      fold: opts.fold || '',
      fr: [cutCanvas],
      th: thUrl,
      createdAt: Date.now(),
    };
    if (!sym.th) refreshSymThumb(sym, cutCanvas);
    syms.push(sym);
    const newSi = syms.length - 1;
    let px = worldCx, py = worldCy;
    let rot = opts.rot || 0;
    let sx = (opts.sx ?? 100) * (opts.flipX || 1);
    let sy = (opts.sy ?? 100) * (opts.flipY || 1);
    const folderId = opts.folderId || '';
    const fld = folderId && typeof lfolders !== 'undefined'
      ? lfolders.find(q => q.id === folderId && typeof folderHasXform === 'function' && folderHasXform(q))
      : null;
    if (fld && typeof folderMat === 'function') {
      try {
        const inv = folderMat(fld, t0()).inverse();
        const lp0 = inv.transformPoint(new DOMPoint(worldCx, worldCy));
        if (isFinite(lp0.x) && isFinite(lp0.y)) { px = lp0.x; py = lp0.y; }
        if (typeof folderPose === 'function') {
          const fpFld = folderPose(fld, t0());
          rot -= (fpFld.r || 0);
          if (fpFld.sx && Math.abs(fpFld.sx) > 1) sx = sx * (100 / fpFld.sx);
          if (fpFld.sy && Math.abs(fpFld.sy) > 1) sy = sy * (100 / fpFld.sy);
        }
      } catch (_) {}
    }
    const fbf = typeof isFbfMode === 'function' && isFbfMode();
    const lf = [];
    for (let i = 0; i < frames; i++) {
      lf.push({ ...D(), x: _r2(px), y: _r2(py), r: _r2(rot), sx: _r2(sx), sy: _r2(sy), v: fbf ? (i === cur ? 1 : 0) : 1, sf: 0, ...(!fbf && i > 0 ? { nk: true } : {}) });
    }
    const newLayer = {
      id: nextLayerId++,
      s: newSi,
      vis: 1,
      lk: 0,
      n: name,
      o: 0,
      lp: 'SF',
      draw: 0,
      blend: opts.blend || 'source-over',
      alphaLock: 0,
      folderId,
      f: lf,
    };
    if (opts.textMeta) newLayer.textMeta = opts.textMeta;
    const insertAt = opts.insertAt != null ? opts.insertAt : (sel >= 0 ? sel + 1 : layers.length);
    layers.splice(insertAt, 0, newLayer);
    sel = insertAt;
    if (typeof selFolderId !== 'undefined') selFolderId = null;
    return { newLayer, newSi, insertAt };
  }

  function cutSelectionToNewSymbol(opts = {}) {
    if (floatBuf && floatBuf.canvas) {
      const fb = floatBuf;
      const trimmed = trimCanvasAlpha(fb.canvas);
      if (!trimmed) {
        disposeFloatBuf(); movingFloat = false; clearDrov(); clearMask(false);
        toast('Nothing selected on this layer');
        return false;
      }
      if (typeof snap === 'function') snap(0);
      const srcL = fb.origLayer || layers[sel];
      const baseName = ((srcL && srcL.n) || _t('Part')).replace(/\s*\((?:cut|recorte)(?:\s+\d+)?\)$/i, '').trim() || _t('Part');
      const cutName = `${baseName} (${_t('cut')})`;
      const offX = (trimmed.x + trimmed.w / 2 - fb.bw / 2) * (fb.sx || 1) * (fb.flipX || 1);
      const offY = (trimmed.y + trimmed.h / 2 - fb.bh / 2) * (fb.sy || 1) * (fb.flipY || 1);
      const rad = ((fb.rot || 0) * Math.PI) / 180;
      const wCx = fb.cx + fb.dx + offX * Math.cos(rad) - offY * Math.sin(rad);
      const wCy = fb.cy + fb.dy + offX * Math.sin(rad) + offY * Math.cos(rad);
      spawnSymbolLayerAt(trimmed.canvas, cutName, wCx, wCy, {
        rot: fb.rot || 0,
        sx: (fb.sx || 1) * 100,
        sy: (fb.sy || 1) * 100,
        flipX: fb.flipX || 1,
        flipY: fb.flipY || 1,
        folderId: (srcL && srcL.folderId) || '',
        blend: (srcL && srcL.blend) || 'source-over',
      });
      disposeFloatBuf();
      movingFloat = false;
      clearDrov();
      clearMask(false);
      if (typeof setRailTool === 'function') setRailTool('move'); else setTool(null);
      if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
      dirty++; scheduleSave();
      if (typeof window.sg === 'function') window.sg();
      ui();
      toast('Cutout saved as new symbol');
      return true;
    }
    if (!hasMask || !maskCanvas) return false;
    if (typeof selFolderId !== 'undefined' && selFolderId && !layers[sel]) {
      clearMask(false);
      toast('Select a layer inside the folder to cut');
      return false;
    }
    const l = layers[sel];
    if (!l || l.isNull || l.lk || !l.vis || fp(l, cur).v === 0) {
      if (l && l.lk) toast('This layer is locked');
      else if (l && (!l.vis || fp(l, cur).v === 0)) toast('This layer is hidden');
      else toast(layers.length ? 'Select a layer first' : 'Add a layer first');
      clearMask(false);
      return false;
    }
    if (l.alphaLock) { toast('Alpha lock is on'); return false; }
    const s = syms[l.s];
    if (!s || !s.fr || !s.fr.length) { clearMask(false); return false; }
    const bounds = computeMaskBounds();
    if (!bounds) { clearMask(false); toast('Empty selection'); return false; }
    const srcIdx = clamp(typeof sk === 'function' ? sk(l, t0()) : (fp(l, cur).sf ?? 0), 0, s.fr.length - 1);
    const srcCel = s.fr[srcIdx] || s.fr[0];
    if (!srcCel || srcCel.width < 1 || srcCel.height < 1) { clearMask(false); return false; }
    const raw = extractSelectionCanvas({ l, cel: srcCel }, bounds);
    const trimmed = trimCanvasAlpha(raw);
    try { raw.width = 0; raw.height = 0; } catch (_) {}
    if (!trimmed) {
      if (opts.clearIfEmpty !== false) clearMask(false);
      toast('Nothing selected on this layer');
      return false;
    }
    // Single atomic undo: snap before cloning source cel so Undo restores both the uncut layer and removes the new cut layer
    if (typeof snap === 'function') snap(0);
    const info = ensureEditableLayerForLasso(false, { skipSnap: true, cloneOnWrite: true });
    if (!info) { try { trimmed.canvas.width = 0; trimmed.canvas.height = 0; } catch (_) {} return false; }
    const cg = info.cel.getContext('2d');
    cg.save();
    cg.globalCompositeOperation = 'destination-out';
    try {
      const inv = layerMat(info.l, t0()).inverse();
      cg.setTransform(inv.a, inv.b, inv.c, inv.d, inv.e, inv.f);
    } catch (_) {
      cg.setTransform(1, 0, 0, 1, 0, 0);
    }
    cg.drawImage(maskCanvas, 0, 0);
    cg.restore();
    markCelDirty(info, false);
    const baseName = (info.l.n || _t('Part')).replace(/\s*\((?:cut|recorte)(?:\s+\d+)?\)$/i, '').trim() || _t('Part');
    const cutName = `${baseName} (${_t('cut')})`;
    const worldCx = bounds.bx + trimmed.x + trimmed.w / 2;
    const worldCy = bounds.by + trimmed.y + trimmed.h / 2;
    spawnSymbolLayerAt(trimmed.canvas, cutName, worldCx, worldCy, {
      fold: (info.s && info.s.fold) || '',
      folderId: info.l.folderId || '',
      blend: info.l.blend || 'source-over',
      insertAt: sel + 1,
    });
    movingFloat = false;
    disposeFloatBuf();
    clearDrov();
    clearMask(false);
    if (typeof setRailTool === 'function') setRailTool('move'); else setTool(null);
    if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
    dirty++; scheduleSave();
    if (typeof window.sg === 'function') window.sg();
    ui();
    toast('Cutout saved as new symbol');
    return true;
  }

  function liftSelectionToFloat(keepSource = false) {
    if (floatBuf) return true;
    if (!hasMask || !maskCanvas) return false;
    const l0 = layers[sel];
    const s0 = l0 ? syms[l0.s] : null;
    if (!l0 || !s0 || !s0.fr || !s0.fr.length) { ensureEditableLayerForLasso(true); return false; }
    const bounds = computeMaskBounds();
    if (!bounds) { toast('Empty selection'); return false; }
    const peekIdx = clamp(typeof sk === 'function' ? sk(l0, t0()) : (fp(l0, cur).sf ?? 0), 0, s0.fr.length - 1);
    const raw = extractSelectionCanvas({ l: l0, cel: s0.fr[peekIdx] || s0.fr[0] }, bounds);
    const trimmed = trimCanvasAlpha(raw);
    try { raw.width = 0; raw.height = 0; } catch (_) {}
    if (!trimmed) { clearMask(false); toast('Nothing selected on this layer'); return false; }
    const info = ensureEditableLayerForLasso(true);
    if (!info) { try { trimmed.canvas.width = 0; trimmed.canvas.height = 0; } catch (_) {} return false; }
    if (!keepSource && info.l.alphaLock) { try { trimmed.canvas.width = 0; trimmed.canvas.height = 0; } catch (_) {} toast('Alpha lock is on'); return false; }
    const before = cloneCanvas(info.cel);
    if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
    if (!keepSource) {
      const cg = info.cel.getContext('2d');
      cg.save();
      cg.globalCompositeOperation = 'destination-out';
      try {
        const inv = layerMat(info.l, t0()).inverse();
        cg.setTransform(inv.a, inv.b, inv.c, inv.d, inv.e, inv.f);
      } catch (_) {}
      cg.drawImage(maskCanvas, 0, 0);
      cg.restore();
      markCelDirty(info);
    }
    let lMat;
    try { lMat = layerMat(info.l, t0()); } catch (_) { lMat = new DOMMatrix(); }
    const tbx = bounds.bx + trimmed.x, tby = bounds.by + trimmed.y;
    floatBuf = {
      canvas: trimmed.canvas,
      bx: tbx, by: tby, bw: trimmed.w, bh: trimmed.h,
      cx: tbx + trimmed.w / 2, cy: tby + trimmed.h / 2,
      dx: 0, dy: 0, rot: 0, sx: 1, sy: 1, flipX: 1, flipY: 1,
      si: info.si, fi: info.fi, origLayer: info.l, origMat: lMat,
    };
    renderFloatToDrov();
    draw();
    startAnts();
    return true;
  }

  function copySelectionToClip(cut = false) {
    if (floatBuf) {
      const c = cloneCanvas(floatBuf.canvas);
      if (lassoClip && lassoClip.canvas) { lassoClip.canvas.width = 0; lassoClip.canvas.height = 0; }
      lassoClip = { canvas: c, cx: floatBuf.cx + floatBuf.dx, cy: floatBuf.cy + floatBuf.dy, bw: floatBuf.bw, bh: floatBuf.bh };
      if (cut) {
        disposeFloatBuf();
        movingFloat = false;
        clearDrov();
        clearMask(false);
        finishRasterEdit();
      }
      toast(cut ? 'Selection cut' : 'Selection copied');
      syncLassoBar();
      return;
    }
    if (!hasMask || !maskCanvas) return;
    const info = ensureEditableLayerForLasso(true);
    if (!info) return;
    if (cut && info.l.alphaLock) return toast('Alpha lock is on');
    const bounds = computeMaskBounds();
    if (!bounds) return toast('Empty selection');
    const fb = extractSelectionCanvas(info, bounds);
    if (lassoClip && lassoClip.canvas) { lassoClip.canvas.width = 0; lassoClip.canvas.height = 0; }
    lassoClip = { canvas: fb, cx: bounds.bx + bounds.bw / 2, cy: bounds.by + bounds.bh / 2, bw: bounds.bw, bh: bounds.bh };
    if (cut) {
      const before = cloneCanvas(info.cel);
      if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
      const cg = info.cel.getContext('2d');
      cg.save();
      cg.globalCompositeOperation = 'destination-out';
      try { cg.setTransform(layerMat(info.l, t0()).inverse()); } catch (_) {}
      cg.drawImage(maskCanvas, 0, 0);
      cg.restore();
      markCelDirty(info);
      clearMask(false);
      finishRasterEdit();
    }
    toast(cut ? 'Selection cut' : 'Selection copied');
    syncLassoBar();
  }

  function pasteLassoClip() {
    if (!lassoClip || !lassoClip.canvas) return toast('Nothing copied yet');
    if (floatBuf) commitFloatBuf();
    const info = ensureEditableLayerForLasso(true);
    if (!info) return;
    const before = cloneCanvas(info.cel);
    if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);
    const c = cloneCanvas(lassoClip.canvas);
    let lMat;
    try { lMat = layerMat(info.l, t0()); } catch (_) { lMat = new DOMMatrix(); }
    hasMask = false;
    maskPoly = null;
    floatBuf = {
      canvas: c,
      bx: lassoClip.cx - lassoClip.bw / 2, by: lassoClip.cy - lassoClip.bh / 2,
      bw: lassoClip.bw, bh: lassoClip.bh,
      cx: lassoClip.cx, cy: lassoClip.cy,
      dx: 16, dy: 16, rot: 0, sx: 1, sy: 1, flipX: 1, flipY: 1,
      si: info.si, fi: info.fi, origLayer: info.l, origMat: lMat,
    };
    movingFloat = true;
    renderFloatToDrov();
    syncLassoBar();
    startAnts();
    toast('Selection pasted');
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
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
      try {
        const lMat = fb.origMat || (fb.origLayer ? layerMat(fb.origLayer, t0()) : new DOMMatrix());
        g.setTransform(lMat.inverse());
      } catch (_) {
        g.setTransform(1, 0, 0, 1, 0, 0);
      }
      g.translate(fb.cx + fb.dx, fb.cy + fb.dy);
      if (fb.rot) g.rotate((fb.rot * Math.PI) / 180);
      g.scale((fb.sx || 1) * (fb.flipX || 1), (fb.sy || 1) * (fb.flipY || 1));
      g.drawImage(fb.canvas, -fb.bw / 2, -fb.bh / 2);
      g.restore();
      if (maskPoly) {
        maskPoly = maskPoly.map(([x, y]) => transformStagePtByFloat(fb, x, y));
      }
      if (hasMask && maskCanvas && (fb.dx || fb.dy || fb.rot || fb.sx !== 1 || fb.sy !== 1 || fb.flipX !== 1 || fb.flipY !== 1)) {
        const tmp = cloneCanvas(maskCanvas);
        const mg = maskCanvas.getContext('2d');
        mg.clearRect(0, 0, W, H);
        mg.save();
        mg.translate(fb.cx + fb.dx, fb.cy + fb.dy);
        if (fb.rot) mg.rotate((fb.rot * Math.PI) / 180);
        mg.scale((fb.sx || 1) * (fb.flipX || 1), (fb.sy || 1) * (fb.flipY || 1));
        mg.drawImage(tmp, -fb.cx, -fb.cy);
        mg.restore();
        tmp.width = 0; tmp.height = 0;
      }
      markCelDirty({ si: fb.si, fi: fb.fi, s, cel });
    }
    if (fb.canvas) { fb.canvas.width = 0; fb.canvas.height = 0; }
    clearDrov();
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
      if (typeof window.sg === 'function') window.sg();
    }, 180);
  }

  function markCelDirty(info, deferThumb = true) {
    if (!info || !info.cel) return;
    if (typeof window.__TF_DIRTY_CANVAS === 'function') window.__TF_DIRTY_CANVAS(info.cel);
    else { info.cel._dirty = 1; info.cel._dataUrl = ''; }
    if (info.s) {
      info.s._hasInk = true;
      if (deferThumb) scheduleSymThumb(info.s, info.cel);
      else refreshSymThumb(info.s, info.cel);
    }
  }

  function finishRasterEdit() {
    const l = layers[sel];
    if (l && l.draw && syms[l.s]) {
      const s = syms[l.s];
      const wasHidden = !s._hasInk || !s.th;
      s._hasInk = true;
      if (wasHidden && s.fr && s.fr[0]) refreshSymThumb(s, s.fr[0]);
      if (wasHidden && typeof window.sg === 'function') window.sg();
    }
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
    const fbf = typeof isFbfMode === 'function' && isFbfMode();
    const f = [];
    for (let i = 0; i < frames; i++) {
      f.push({ ...D(), x: W / 2, y: H / 2, sx: 100, sy: 100, v: fbf ? (i === cur ? 1 : 0) : 1, sf: 0, ...(!fbf && i > 0 ? { nk: true } : {}) });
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

  // ---- Hold-to-Shape detector ----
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

  // ---- Flood Fill (scanline BFS + Opacity/Color boundary + Gap/Unpainted + Expand + Under Line + Reference Layer) ----
  function renderStageRefToCelSpace(info) {
    const { cel, l } = info;
    const w = cel.width, h = cel.height;
    const stageSnap = mkc(W, H);
    const sg_ = stageSnap.getContext('2d');
    const prevBK = BK;
    BK = null;
    try {
      for (let i = 0; i < layers.length; i++) {
        const ly = layers[i];
        if (!ly || !ly.vis) continue;
        paintLayer(sg_, ly, t0());
      }
    } catch (_) {} finally { BK = prevBK; }
    const out = mkc(w, h);
    const og = out.getContext('2d', { willReadFrequently: true });
    try {
      og.setTransform(layerMat(l, t0()).inverse());
      og.drawImage(stageSnap, 0, 0);
    } catch (_) {
      og.setTransform(1, 0, 0, 1, 0, 0);
      og.drawImage(stageSnap, 0, 0);
    }
    stageSnap.width = 0; stageSnap.height = 0;
    return out;
  }

  function floodFill(info, sx, sy) {
    const { cel, l } = info;
    const w = cel.width, h = cel.height;
    const ix = Math.floor(sx), iy = Math.floor(sy);
    if (ix < 0 || iy < 0 || ix >= w || iy >= h) return;

    const g = cel.getContext('2d', { willReadFrequently: true });
    const img = g.getImageData(0, 0, w, h);
    const d = img.data;

    let refCanvas = null;
    let rd = d;
    if (state.fillRef === 'canvas') {
      refCanvas = renderStageRefToCelSpace(info);
      rd = refCanvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
    }

    const mData = hasMask && maskCanvas ? maskCanvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data : null;
    const idx0 = (iy * w + ix) * 4;
    if (mData && mData[idx0 + 3] < 16) { if (refCanvas) { refCanvas.width = 0; refCanvas.height = 0; } return; }
    if (l.alphaLock && d[idx0 + 3] < 8) { if (refCanvas) { refCanvas.width = 0; refCanvas.height = 0; } return; }

    const [fr, fg, fb] = hexToRgb(state.color);
    const tr0 = rd[idx0], tg0 = rd[idx0 + 1], tb0 = rd[idx0 + 2], ta0 = rd[idx0 + 3];
    if (state.fillRef === 'layer' && !state.fillUnderLine && Math.abs(tr0 - fr) <= 2 && Math.abs(tg0 - fg) <= 2 && Math.abs(tb0 - fb) <= 2 && ta0 >= 253) {
      return;
    }

    const before = cloneCanvas(cel);
    if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(info.si, info.fi, before);

    const isOpBound = state.fillBound === 'opacity';
    const tol = clamp(state.fillTol, 0, 120);
    const tolColor = tol * 3.1;
    const tolAlpha = clamp(tol * 2.1, 4, 252);

    // Optional Gap Recognition: 1px dilated opaque barrier stops leaks through tiny gaps
    let barrier = null;
    if (state.fillGap) {
      const solid = new Uint8Array(w * h);
      const thr = isOpBound ? Math.max(40, ta0 + 24) : 140;
      for (let p = 0; p < w * h; p++) {
        if (rd[p * 4 + 3] >= thr) solid[p] = 1;
      }
      barrier = new Uint8Array(w * h);
      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const p = row + x;
          if (solid[p]) {
            barrier[p] = 1;
            continue;
          }
          // Close 1-2px horizontal/vertical/diagonal pinholes between lineart pixels
          const hGap = solid[p - 1] && (solid[p + 1] || (x + 2 < w && solid[p + 2]));
          const vGap = solid[p - w] && (solid[p + w] || (y + 2 < h && solid[p + w * 2]));
          const dGap = (solid[p - w - 1] && solid[p + w + 1]) || (solid[p - w + 1] && solid[p + w - 1]);
          if (hGap || vGap || dGap) barrier[p] = 1;
        }
      }
    }

    const match = i4 => {
      if (mData && mData[i4 + 3] < 16) return false;
      if (l.alphaLock && d[i4 + 3] < 8) return false;
      const p = i4 >> 2;
      if (barrier && barrier[p] && p !== iy * w + ix) return false;
      if (isOpBound) {
        return Math.abs(rd[i4 + 3] - ta0) <= tolAlpha;
      }
      return Math.abs(rd[i4] - tr0) + Math.abs(rd[i4 + 1] - tg0) + Math.abs(rd[i4 + 2] - tb0) + Math.abs(rd[i4 + 3] - ta0) <= tolColor;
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

    // Optional Unpainted Recognition: fill 1-2px empty crevices trapped next to filled area & lineart
    if (state.fillUnpainted) {
      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const p = row + x;
          if (filled[p]) continue;
          const i4 = p * 4;
          if (mData && mData[i4 + 3] < 16) continue;
          if (l.alphaLock && d[i4 + 3] < 8) continue;
          if (rd[i4 + 3] > 210) continue;
          let fn = 0, ln = 0;
          const nbs = [p - 1, p + 1, p - w, p + w];
          for (let k = 0; k < 4; k++) {
            const nb = nbs[k];
            if (filled[nb] === 1) fn++;
            else if (rd[nb * 4 + 3] >= 120) ln++;
          }
          if (fn >= 1 && fn + ln >= 3) filled[p] = 2;
        }
      }
    }

    // Optional 0.5..6px edge expansion (supports fractional half-pixel soft bleed)
    const expSteps = Math.max(0, Math.ceil(state.fillExpand || 0));
    const expFrac = (state.fillExpand || 0) - Math.floor(state.fillExpand || 0);
    for (let step = 1; step <= expSteps; step++) {
      const isHalf = step === expSteps && expFrac > 0.1 && expFrac < 0.9;
      const copy = new Uint8Array(filled);
      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const p = row + x;
          if (copy[p]) continue;
          if (copy[p - 1] || copy[p + 1] || copy[p - w] || copy[p + w]) {
            if (l.alphaLock && d[p * 4 + 3] < 8) continue;
            if (!mData || mData[p * 4 + 3] >= 16) filled[p] = isHalf ? 3 : 2;
          }
        }
      }
    }

    const under = !!state.fillUnderLine && !l.alphaLock;
    for (let p = 0; p < w * h; p++) {
      const fv = filled[p];
      if (!fv) continue;
      const i4 = p * 4;
      if (l.alphaLock) {
        d[i4] = fr; d[i4 + 1] = fg; d[i4 + 2] = fb;
      } else if (under) {
        // Composite cleanly behind existing layer alpha (destination-over)
        const sa = fv === 3 ? 0.55 : 1;
        const da = d[i4 + 3] / 255;
        const outA = da + sa * (1 - da);
        if (outA > 0) {
          d[i4] = Math.round((d[i4] * da + fr * sa * (1 - da)) / outA);
          d[i4 + 1] = Math.round((d[i4 + 1] * da + fg * sa * (1 - da)) / outA);
          d[i4 + 2] = Math.round((d[i4 + 2] * da + fb * sa * (1 - da)) / outA);
          d[i4 + 3] = Math.round(outA * 255);
        }
      } else if (fv === 2 || fv === 3) {
        const ea = d[i4 + 3] / 255;
        const fa = fv === 3 ? 0.55 : 1;
        const blendA = Math.min(1, ea + fa * (1 - ea));
        d[i4] = Math.round((d[i4] * ea + fr * fa * (1 - ea)) / Math.max(0.01, blendA));
        d[i4 + 1] = Math.round((d[i4 + 1] * ea + fg * fa * (1 - ea)) / Math.max(0.01, blendA));
        d[i4 + 2] = Math.round((d[i4 + 2] * ea + fb * fa * (1 - ea)) / Math.max(0.01, blendA));
        d[i4 + 3] = Math.round(blendA * 255);
      } else {
        d[i4] = fr; d[i4 + 1] = fg; d[i4 + 2] = fb; d[i4 + 3] = 255;
      }
    }
    if (refCanvas) { refCanvas.width = 0; refCanvas.height = 0; }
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

  // ---- Special Pen Helpers (10 Gradation Presets, Favorites, .forgegrad Import/Export, Curves, 5 Liquify Modes & Clone Pro) ----
  const GRAD_FAV_KEY = 'tf_grad_favs_v1';
  const GRAD_PRESETS = [
    { id: 'blue_red', name: 'Blue, Red', stops: [{ pos: 0, color: '#0000ff' }, { pos: 1, color: '#ff0000' }] },
    { id: 'blue_violet', name: 'Blue, Violet', stops: [{ pos: 0, color: '#4d7cff' }, { pos: 1, color: '#f08cff' }] },
    { id: 'blue_green', name: 'Blue, Green', stops: [{ pos: 0, color: '#0022ff' }, { pos: 1, color: '#00ff33' }] },
    { id: 'green_yellow', name: 'Green, Yellow', stops: [{ pos: 0, color: '#ffaa00' }, { pos: 1, color: '#00a878' }] },
    { id: 'red_green', name: 'Red, Green', stops: [{ pos: 0, color: '#ff0000' }, { pos: 1, color: '#00ff00' }] },
    { id: 'yellow_violet', name: 'Yellow, Violet', stops: [{ pos: 0, color: '#fff200' }, { pos: 1, color: '#800080' }] },
    { id: 'yellow_red', name: 'Yellow, Red', stops: [{ pos: 0, color: '#d8e600' }, { pos: 1, color: '#e60039' }] },
    { id: 'orange_violet', name: 'Orange, Violet', stops: [{ pos: 0, color: '#ff9900' }, { pos: 1, color: '#3b0a6b' }] },
    { id: 'sunset', name: 'Sunset', stops: [{ pos: 0, color: '#2c144e' }, { pos: 0.45, color: '#ff4d6d' }, { pos: 1, color: '#ffd166' }] },
    { id: 'bw', name: 'Black, White', stops: [{ pos: 0, color: '#000000' }, { pos: 1, color: '#ffffff' }] },
    // +10 New Gradient Presets
    { id: 'cyberpunk', name: 'Cyberpunk', stops: [{ pos: 0, color: '#0f0c29' }, { pos: 0.5, color: '#ff007f' }, { pos: 1, color: '#00f0ff' }] },
    { id: 'aurora', name: 'Aurora', stops: [{ pos: 0, color: '#042f2e' }, { pos: 0.5, color: '#10b981' }, { pos: 1, color: '#6366f1' }] },
    { id: 'ocean', name: 'Ocean Deep', stops: [{ pos: 0, color: '#021b79' }, { pos: 0.55, color: '#0575e6' }, { pos: 1, color: '#67e8f9' }] },
    { id: 'sakura', name: 'Sakura', stops: [{ pos: 0, color: '#fff1f2' }, { pos: 0.5, color: '#fda4af' }, { pos: 1, color: '#e11d48' }] },
    { id: 'lava', name: 'Lava', stops: [{ pos: 0, color: '#450a0a' }, { pos: 0.5, color: '#dc2626' }, { pos: 1, color: '#facc15' }] },
    { id: 'forest', name: 'Forest', stops: [{ pos: 0, color: '#052e16' }, { pos: 0.55, color: '#15803d' }, { pos: 1, color: '#bef264' }] },
    { id: 'gold_lux', name: 'Gold Foil', stops: [{ pos: 0, color: '#713f12' }, { pos: 0.45, color: '#facc15' }, { pos: 0.72, color: '#fef9c3' }, { pos: 1, color: '#a16207' }] },
    { id: 'cotton_candy', name: 'Cotton Candy', stops: [{ pos: 0, color: '#f472b6' }, { pos: 0.5, color: '#c084fc' }, { pos: 1, color: '#38bdf8' }] },
    { id: 'midnight', name: 'Midnight', stops: [{ pos: 0, color: '#020617' }, { pos: 0.55, color: '#312e81' }, { pos: 1, color: '#9333ea' }] },
    { id: 'rainbow', name: 'Rainbow', stops: [{ pos: 0, color: '#ef4444' }, { pos: 0.2, color: '#f59e0b' }, { pos: 0.4, color: '#eab308' }, { pos: 0.6, color: '#22c55e' }, { pos: 0.8, color: '#3b82f6' }, { pos: 1, color: '#a855f7' }] },
    // +50 More Curated Gradient Presets
    { id: 'peach_sky', name: 'Peach Sky', stops: [{ pos: 0, color: '#ffecd2' }, { pos: 1, color: '#fcb69f' }] },
    { id: 'coral_rose', name: 'Coral Rose', stops: [{ pos: 0, color: '#ff6b6b' }, { pos: 1, color: '#ff8e53' }] },
    { id: 'berry_bliss', name: 'Berry Bliss', stops: [{ pos: 0, color: '#a855f7' }, { pos: 1, color: '#ec4899' }] },
    { id: 'flamingo', name: 'Flamingo', stops: [{ pos: 0, color: '#f77062' }, { pos: 1, color: '#fe5196' }] },
    { id: 'mango', name: 'Mango Glow', stops: [{ pos: 0, color: '#ffe259' }, { pos: 1, color: '#ffa751' }] },
    { id: 'emerald_mint', name: 'Mint Leaf', stops: [{ pos: 0, color: '#00b09b' }, { pos: 1, color: '#96c93d' }] },
    { id: 'teal_blue', name: 'Lagoon', stops: [{ pos: 0, color: '#43e97b' }, { pos: 1, color: '#38f9d7' }] },
    { id: 'sky_mist', name: 'Sky Mist', stops: [{ pos: 0, color: '#a1c4fd' }, { pos: 1, color: '#c2e9fb' }] },
    { id: 'ice_blue', name: 'Arctic Ice', stops: [{ pos: 0, color: '#e0f2fe' }, { pos: 0.5, color: '#7dd3fc' }, { pos: 1, color: '#0284c7' }] },
    { id: 'electric', name: 'Electric Blue', stops: [{ pos: 0, color: '#00f2fe' }, { pos: 1, color: '#4facfe' }] },
    { id: 'indigo_pop', name: 'Indigo Pop', stops: [{ pos: 0, color: '#667eea' }, { pos: 1, color: '#764ba2' }] },
    { id: 'royal_purple', name: 'Royal Purple', stops: [{ pos: 0, color: '#141e30' }, { pos: 0.5, color: '#6d28d9' }, { pos: 1, color: '#c084fc' }] },
    { id: 'vapor', name: 'Vaporwave', stops: [{ pos: 0, color: '#ff71ce' }, { pos: 0.5, color: '#01cdfe' }, { pos: 1, color: '#05ffa1' }] },
    { id: 'synth_sun', name: 'Synth Sun', stops: [{ pos: 0, color: '#f9d423' }, { pos: 0.5, color: '#ff4e50' }, { pos: 1, color: '#3b0764' }] },
    { id: 'blood_moon', name: 'Blood Moon', stops: [{ pos: 0, color: '#09090b' }, { pos: 0.5, color: '#7f1d1d' }, { pos: 1, color: '#ef4444' }] },
    { id: 'obsidian', name: 'Obsidian', stops: [{ pos: 0, color: '#020617' }, { pos: 0.5, color: '#1e293b' }, { pos: 1, color: '#475569' }] },
    { id: 'silver_chrome', name: 'Chrome', stops: [{ pos: 0, color: '#e2e8f0' }, { pos: 0.45, color: '#64748b' }, { pos: 0.55, color: '#f8fafc' }, { pos: 1, color: '#334155' }] },
    { id: 'bronze_lux', name: 'Bronze', stops: [{ pos: 0, color: '#431407' }, { pos: 0.5, color: '#c2410c' }, { pos: 1, color: '#fed7aa' }] },
    { id: 'rose_gold', name: 'Rose Gold', stops: [{ pos: 0, color: '#9f1239' }, { pos: 0.5, color: '#fda4af' }, { pos: 1, color: '#ffe4e6' }] },
    { id: 'copper', name: 'Copper', stops: [{ pos: 0, color: '#7c2d12' }, { pos: 0.5, color: '#ea580c' }, { pos: 1, color: '#fdba74' }] },
    { id: 'matcha', name: 'Matcha', stops: [{ pos: 0, color: '#ecfccb' }, { pos: 0.5, color: '#84cc16' }, { pos: 1, color: '#365314' }] },
    { id: 'lime_acid', name: 'Acid Lime', stops: [{ pos: 0, color: '#052e16' }, { pos: 0.5, color: '#4ade80' }, { pos: 1, color: '#d9f99d' }] },
    { id: 'neon_pink', name: 'Neon Pink', stops: [{ pos: 0, color: '#500724' }, { pos: 0.5, color: '#f43f5e' }, { pos: 1, color: '#fbcfe8' }] },
    { id: 'plasma', name: 'Plasma', stops: [{ pos: 0, color: '#0d0887' }, { pos: 0.5, color: '#cc4778' }, { pos: 1, color: '#f0f921' }] },
    { id: 'magma', name: 'Magma', stops: [{ pos: 0, color: '#000004' }, { pos: 0.5, color: '#b73779' }, { pos: 1, color: '#fcfdbf' }] },
    { id: 'viridis', name: 'Viridis', stops: [{ pos: 0, color: '#440154' }, { pos: 0.5, color: '#21918c' }, { pos: 1, color: '#fde725' }] },
    { id: 'lavender', name: 'Lavender', stops: [{ pos: 0, color: '#e0c3fc' }, { pos: 1, color: '#8ec5fc' }] },
    { id: 'lilac_dusk', name: 'Lilac Dusk', stops: [{ pos: 0, color: '#a18cd1' }, { pos: 1, color: '#fbc2eb' }] },
    { id: 'warm_sand', name: 'Warm Sand', stops: [{ pos: 0, color: '#f5f0e6' }, { pos: 0.5, color: '#d6c7b2' }, { pos: 1, color: '#a89278' }] },
    { id: 'sepia_tone', name: 'Sepia Paper', stops: [{ pos: 0, color: '#fef3c7' }, { pos: 0.5, color: '#b45309' }, { pos: 1, color: '#451a03' }] },
    { id: 'citrus', name: 'Citrus', stops: [{ pos: 0, color: '#fef08a' }, { pos: 0.5, color: '#fb923c' }, { pos: 1, color: '#ef4444' }] },
    { id: 'tropical', name: 'Tropical', stops: [{ pos: 0, color: '#0ea5e9' }, { pos: 0.5, color: '#10b981' }, { pos: 1, color: '#facc15' }] },
    { id: 'aurora_boreal', name: 'Boreal', stops: [{ pos: 0, color: '#0f172a' }, { pos: 0.4, color: '#06b6d4' }, { pos: 0.7, color: '#22c55e' }, { pos: 1, color: '#a7f3d0' }] },
    { id: 'deep_space', name: 'Abyss', stops: [{ pos: 0, color: '#030712' }, { pos: 0.5, color: '#172554' }, { pos: 1, color: '#3b82f6' }] },
    { id: 'crimson', name: 'Crimson', stops: [{ pos: 0, color: '#4c0519' }, { pos: 0.5, color: '#e11d48' }, { pos: 1, color: '#fb7185' }] },
    { id: 'amber_dusk', name: 'Amber Dusk', stops: [{ pos: 0, color: '#1c1917' }, { pos: 0.5, color: '#d97706' }, { pos: 1, color: '#fde68a' }] },
    { id: 'jade', name: 'Jade', stops: [{ pos: 0, color: '#064e3b' }, { pos: 0.5, color: '#0d9488' }, { pos: 1, color: '#5eead4' }] },
    { id: 'blueberry', name: 'Blueberry', stops: [{ pos: 0, color: '#1e1b4b' }, { pos: 0.5, color: '#4f46e5' }, { pos: 1, color: '#a5b4fc' }] },
    { id: 'strawberry', name: 'Strawberry', stops: [{ pos: 0, color: '#fff1f2' }, { pos: 0.5, color: '#fb7185' }, { pos: 1, color: '#be123c' }] },
    { id: 'bubblegum', name: 'Bubblegum', stops: [{ pos: 0, color: '#f9a8d4' }, { pos: 0.5, color: '#f472b6' }, { pos: 1, color: '#38bdf8' }] },
    { id: 'pastel_sun', name: 'Pastel Sun', stops: [{ pos: 0, color: '#fef9c3' }, { pos: 0.5, color: '#fecdd3' }, { pos: 1, color: '#bfdbfe' }] },
    { id: 'mocha', name: 'Mocha', stops: [{ pos: 0, color: '#292524' }, { pos: 0.5, color: '#78350f' }, { pos: 1, color: '#d6d3d1' }] },
    { id: 'slate_cool', name: 'Cool Slate', stops: [{ pos: 0, color: '#f1f5f9' }, { pos: 0.5, color: '#94a3b8' }, { pos: 1, color: '#0f172a' }] },
    { id: 'ruby_cyan', name: 'Ruby Cyan', stops: [{ pos: 0, color: '#e11d48' }, { pos: 0.5, color: '#1e1b4b' }, { pos: 1, color: '#22d3ee' }] },
    { id: 'emerald_gold', name: 'Emerald Gold', stops: [{ pos: 0, color: '#064e3b' }, { pos: 0.5, color: '#10b981' }, { pos: 1, color: '#fbbf24' }] },
    { id: 'violet_orange', name: 'Violet Flare', stops: [{ pos: 0, color: '#581c87' }, { pos: 0.5, color: '#ec4899' }, { pos: 1, color: '#fb923c' }] },
    { id: 'aqua_lime', name: 'Aqua Lime', stops: [{ pos: 0, color: '#0284c7' }, { pos: 0.5, color: '#2dd4bf' }, { pos: 1, color: '#a3e635' }] },
    { id: 'grape_soda', name: 'Grape Soda', stops: [{ pos: 0, color: '#2e1065' }, { pos: 0.5, color: '#9333ea' }, { pos: 1, color: '#f472b6' }] },
    { id: 'cherry_gold', name: 'Cherry Gold', stops: [{ pos: 0, color: '#881337' }, { pos: 0.5, color: '#f43f5e' }, { pos: 1, color: '#fde047' }] },
    { id: 'mono_film', name: 'Silver Film', stops: [{ pos: 0, color: '#18181b' }, { pos: 0.5, color: '#71717a' }, { pos: 1, color: '#fafafa' }] },
  ];
  let gradFavs = [];
  try {
    const rawGF = JSON.parse(localStorage.getItem(GRAD_FAV_KEY) || '[]');
    if (Array.isArray(rawGF)) gradFavs = rawGF.filter(g => g && Array.isArray(g.stops) && g.stops.length >= 2).slice(0, 40);
  } catch (_) {}
  function saveGradFavs() {
    try {
      const json = JSON.stringify(gradFavs.slice(0, 40));
      localStorage.setItem(GRAD_FAV_KEY, json);
      if (window.TFStorage && window.TFStorage.isNative && window.TFStorage.isNative()) {
        window.TFStorage.writeAppFile('gradients', 'favorites.forgegrad', json, false).catch(() => {});
      }
    } catch (_) {}
  }

  async function exportGradPreset() {
    const sc = state.specialCfg;
    const gradObj = {
      name: 'Gradient ' + (gradFavs.length + 1),
      stops: sc.gradStops,
      curve: sc.gradCurve,
      extend: sc.gradExtend,
      mid: sc.gradMid,
      contrast: sc.gradContrast,
    };
    const json = window.TFStorage && typeof window.TFStorage.serializeToonPack === 'function'
      ? window.TFStorage.serializeToonPack({ kind: 'gradient', name: gradObj.name, gradients: [gradObj] })
      : JSON.stringify({ format: 'toon-pack', v: 1, kind: 'gradient', name: gradObj.name, gradients: [gradObj] });
    const fname = `gradient-${Date.now()}.toonpack`;
    try {
      if (window.TFStorage && typeof window.TFStorage.saveFile === 'function') {
        await window.TFStorage.saveFile(fname, json, 'gradient');
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([json], { type: 'application/octet-stream' }));
        a.download = fname;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      }
      toast(_t('Exported') + ': ' + fname);
    } catch (err) {
      toast((err && err.message) || 'Export failed');
    }
  }
  function importGradPreset() {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.toonpack,.forgegrad,.json,application/json';
    inp.onchange = async () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      try {
        const text = await f.text();
        if (window.TFStorage && typeof window.TFStorage.safeParseToonPack === 'function') {
          const pack = window.TFStorage.safeParseToonPack(text, 'brush');
          if (!pack.gradients.length && !pack.brushes.length && !pack.erasers.length) {
            return toast('Invalid pack file');
          }
          if (pack.gradients.length) {
            const first = pack.gradients[0];
            const sc = state.specialCfg;
            sc.gradStops = first.stops.map(s => ({ pos: clamp(+s.pos || 0, 0, 1), color: String(s.color || '#000000') }));
            if (first.curve === 'linear' || first.curve === 'bezier' || first.curve === 'step') sc.gradCurve = first.curve;
            if (['clamp', 'repeat', 'reflect', 'none'].includes(first.extend)) sc.gradExtend = first.extend;
            if (isFinite(first.mid)) sc.gradMid = clamp(first.mid, 5, 95);
            if (isFinite(first.contrast)) sc.gradContrast = clamp(first.contrast, 0, 100);
            for (const g of pack.gradients) {
              gradFavs.unshift({ id: 'gf_' + Date.now() + '_' + Math.random().toString(36).slice(2, 4), name: g.name || 'Gradient', stops: g.stops });
            }
            saveGradFavs();
            renderSpecialPanel();
          }
          if (pack.brushes.length || pack.erasers.length) {
            for (const b of pack.brushes) {
              const id = 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
              customBrushes.unshift({ ...BASE_PARAMS, ...b, id, kind: 'brush' });
            }
            for (const er of pack.erasers) {
              const id = 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
              customBrushes.unshift({ ...BASE_PARAMS, ...er, id, kind: 'eraser' });
            }
            if (customBrushes.length > 80) customBrushes.length = 80;
            saveStore();
          }
          toast(_t('Imported') + ': ' + (pack.name || f.name));
          return;
        }
        const j = JSON.parse(text);
        if (!j || !Array.isArray(j.stops) || j.stops.length < 2) return toast('Invalid pack file');
        const stops = j.stops.slice(0, 8).map(s => ({ pos: clamp(+(s.pos ?? s.p) || 0, 0, 1), color: String(s.color || s.c || '#000000') }));
        const sc = state.specialCfg;
        sc.gradStops = stops;
        if (j.curve === 'linear' || j.curve === 'bezier' || j.curve === 'step') sc.gradCurve = j.curve;
        if (['clamp', 'repeat', 'reflect', 'none'].includes(j.extend)) sc.gradExtend = j.extend;
        if (isFinite(j.mid)) sc.gradMid = clamp(j.mid, 5, 95);
        if (isFinite(j.contrast)) sc.gradContrast = clamp(j.contrast, 0, 100);
        gradFavs.unshift({ id: 'gf_' + Date.now(), name: String(j.name || f.name.replace(/\.(toonpack|forgegrad|json)$/i, '')).slice(0, 28), stops });
        saveGradFavs();
        renderSpecialPanel();
        toast('Gradient imported');
      } catch (_) {
        toast('Invalid pack file');
      }
    };
    inp.click();
  }

  const SPECIAL_TOOLS = [
    { id: 'liquify', label: 'Liquify Pen', valKey: 'liquifySize', fmt: v => `${v}` },
    { id: 'lasso_fill', label: 'Lasso Fill', valKey: 'lassoFillOp', fmt: v => `${v}%` },
    { id: 'lasso_erase', label: 'Lasso Eraser', valKey: 'lassoEraseOp', fmt: v => `${v}%` },
    { id: 'clone_rel', label: 'Clone Stamp (Relative)', valKey: 'cloneSize', fmt: v => `${v}` },
    { id: 'clone_fix', label: 'Clone Stamp (Fixed)', valKey: 'cloneSize', fmt: v => `${v}` },
    { id: 'clone_move', label: 'Clone Stamp (Move)', valKey: 'cloneSize', fmt: v => `${v}` },
    { id: 'grad_lin', label: 'Parallel Gradation Pen', valKey: null, fmt: () => '' },
    { id: 'grad_rad', label: 'Concentric Gradation Pen', valKey: null, fmt: () => '' },
  ];
  function getSpecialMeta(id = state.specialTool) {
    return SPECIAL_TOOLS.find(x => x.id === id) || SPECIAL_TOOLS[6];
  }
  function sampleGradStops(stops, tRaw, midPct = 50, contrastPct = 0, curve = 'linear') {
    let t = clamp(tRaw, 0, 1);
    const mid = clamp((midPct ?? 50) / 100, 0.05, 0.95);
    const pw = Math.log(0.5) / Math.log(mid);
    if (isFinite(pw) && pw > 0.05 && pw < 20) t = Math.pow(t, pw);
    const ctr = 1 + clamp(contrastPct ?? 0, 0, 100) / 20;
    t = clamp((t - 0.5) * ctr + 0.5, 0, 1);
    const s = [...stops].sort((a, b) => a.pos - b.pos);
    if (!s.length) return '#000000';
    if (t <= s[0].pos) return s[0].color;
    if (t >= s[s.length - 1].pos) return s[s.length - 1].color;
    for (let i = 0; i < s.length - 1; i++) {
      const a = s[i], b = s[i + 1];
      if (t >= a.pos && t <= b.pos) {
        let u = (b.pos - a.pos) > 1e-4 ? (t - a.pos) / (b.pos - a.pos) : 0;
        if (curve === 'bezier') u = u * u * (3 - 2 * u);
        else if (curve === 'step') u = u < 0.5 ? 0 : 1;
        const c1 = hexToRgb(a.color), c2 = hexToRgb(b.color);
        const rr = Math.round(c1[0] + (c2[0] - c1[0]) * u);
        const gg = Math.round(c1[1] + (c2[1] - c1[1]) * u);
        const bb = Math.round(c1[2] + (c2[2] - c1[2]) * u);
        return `rgb(${rr},${gg},${bb})`;
      }
    }
    return s[s.length - 1].color;
  }
  function buildSpecialCssGrad(sc = state.specialCfg, stopsOverride = null) {
    const stops = stopsOverride || sc.gradStops;
    const samples = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      samples.push(`${sampleGradStops(stops, t, sc.gradMid, sc.gradContrast, sc.gradCurve)} ${Math.round(t * 100)}%`);
    }
    return `linear-gradient(90deg, ${samples.join(', ')})`;
  }
  function renderSpecialGradient(ctx, type, x0, y0, x1, y1, w, h) {
    const sc = state.specialCfg;
    const dist = Math.hypot(x1 - x0, y1 - y0);
    if (dist < 2) return;
    const ext = sc.gradExtend || 'reflect';
    const curve = sc.gradCurve || 'linear';
    const maxD = Math.hypot(w, h) + dist;
    const stopsN = curve === 'step' ? 32 : 20;
    let gr;
    ctx.save();
    if (type === 'grad_rad') {
      const span = (ext === 'clamp' || ext === 'none') ? dist : Math.max(dist, maxD);
      gr = ctx.createRadialGradient(x0, y0, 0, x0, y0, span);
      const reps = (ext === 'clamp' || ext === 'none') ? 1 : Math.min(24, Math.ceil(span / Math.max(4, dist)));
      const total = reps * stopsN;
      for (let i = 0; i <= total; i++) {
        const u = i / total;
        const cyc = u * reps;
        let t;
        if (ext === 'clamp' || ext === 'none') t = u;
        else if (ext === 'repeat') t = cyc % 1;
        else { const m = cyc % 2; t = m <= 1 ? m : 2 - m; }
        gr.addColorStop(clamp(u, 0, 1), sampleGradStops(sc.gradStops, t, sc.gradMid, sc.gradContrast, curve));
      }
      ctx.fillStyle = gr;
      if (ext === 'none') {
        ctx.beginPath(); ctx.arc(x0, y0, dist, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillRect(0, 0, w, h);
      }
    } else {
      const dx = (x1 - x0) / dist, dy = (y1 - y0) / dist;
      const single = ext === 'clamp' || ext === 'none';
      const sx = single ? x0 : x0 - dx * maxD;
      const sy = single ? y0 : y0 - dy * maxD;
      const ex = single ? x1 : x0 + dx * maxD;
      const ey = single ? y1 : y0 + dy * maxD;
      gr = ctx.createLinearGradient(sx, sy, ex, ey);
      const spanLen = single ? dist : Math.hypot(ex - sx, ey - sy);
      const reps = single ? 1 : Math.min(32, Math.max(2, Math.round(spanLen / Math.max(6, dist))));
      const baseOff = single ? 0 : Math.round(reps / 2);
      const total = reps * stopsN;
      for (let i = 0; i <= total; i++) {
        const u = i / total;
        const cyc = (u * reps) - baseOff;
        let t;
        if (single) t = u;
        else if (ext === 'repeat') t = ((cyc % 1) + 1) % 1;
        else { const m = ((cyc % 2) + 2) % 2; t = m <= 1 ? m : 2 - m; }
        gr.addColorStop(clamp(u, 0, 1), sampleGradStops(sc.gradStops, t, sc.gradMid, sc.gradContrast, curve));
      }
      ctx.fillStyle = gr;
      if (ext === 'none') {
        // Clip strictly to the band perpendicular to drag vector between p0 and p1
        const px = -dy * maxD, py = dx * maxD;
        ctx.beginPath();
        ctx.moveTo(x0 - px, y0 - py); ctx.lineTo(x0 + px, y0 + py);
        ctx.lineTo(x1 + px, y1 + py); ctx.lineTo(x1 - px, y1 - py);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(0, 0, w, h);
      }
    }
    ctx.restore();
  }

  // 5-mode Liquify: push | pinch | expand | swirl | restore (reads from before snapshot)
  function applyLiquifyStep(cel, before, x0, y0, x1, y1, radius, strength, mode = 'push') {
    const r = clamp(Math.round(radius), 6, 180);
    const dvx = x1 - x0, dvy = y1 - y0;
    const stepLen = Math.hypot(dvx, dvy);
    if (mode === 'push' && stepLen < 0.5) return false;
    const cw = cel.width, ch = cel.height;
    const bx = Math.max(0, Math.floor(Math.min(x0, x1) - r - 2));
    const by = Math.max(0, Math.floor(Math.min(y0, y1) - r - 2));
    const bx2 = Math.min(cw, Math.ceil(Math.max(x0, x1) + r + 2));
    const by2 = Math.min(ch, Math.ceil(Math.max(y0, y1) + r + 2));
    const bw = bx2 - bx, bh = by2 - by;
    if (bw < 2 || bh < 2) return false;
    const cg = cel.getContext('2d', { willReadFrequently: true });
    let src, ref;
    try { src = cg.getImageData(bx, by, bw, bh); } catch (_) { return false; }
    if (mode === 'restore' && before) {
      try { ref = before.getContext('2d', { willReadFrequently: true }).getImageData(bx, by, bw, bh); } catch (_) {}
    }
    const dst = new ImageData(new Uint8ClampedArray(src.data), bw, bh);
    const sd = src.data, dd = dst.data, rfd = ref ? ref.data : null;
    const kRaw = clamp(strength / 100, 0.05, 1.0);
    const k = kRaw * (mode === 'push' ? 1.15 : mode === 'swirl' ? 0.24 : 0.16);
    const r2 = r * r;
    const cx_ = x1 - bx, cy_ = y1 - by;
    for (let py = 0; py < bh; py++) {
      const dy = py - cy_;
      const dy2 = dy * dy;
      if (dy2 > r2) continue;
      for (let px = 0; px < bw; px++) {
        const dx = px - cx_;
        const d2 = dx * dx + dy2;
        if (d2 >= r2) continue;
        const dist = Math.sqrt(d2);
        const fall = Math.pow(1 - dist / r, 2);
        const di = (py * bw + px) * 4;
        if (mode === 'restore' && rfd) {
          const blend = clamp(fall * kRaw * 0.48, 0, 1);
          for (let chI = 0; chI < 4; chI++) {
            dd[di + chI] = Math.round(sd[di + chI] * (1 - blend) + rfd[di + chI] * blend);
          }
          continue;
        }
        let sx = px, sy = py;
        const wgt = fall * k;
        if (mode === 'push') {
          sx = px - dvx * wgt; sy = py - dvy * wgt;
        } else if (mode === 'pinch') {
          sx = px + dx * wgt * 2.2; sy = py + dy * wgt * 2.2;
        } else if (mode === 'expand') {
          sx = px - dx * wgt * 2.2; sy = py - dy * wgt * 2.2;
        } else if (mode === 'swirl') {
          const ang = wgt * 1.4;
          const ca = Math.cos(ang), sa = Math.sin(ang);
          sx = cx_ + dx * ca - dy * sa;
          sy = cy_ + dx * sa + dy * ca;
        }
        sx = clamp(sx, 0, bw - 1.001);
        sy = clamp(sy, 0, bh - 1.001);
        const ix = Math.floor(sx), iy = Math.floor(sy);
        const fx = sx - ix, fy = sy - iy;
        const i00 = (iy * bw + ix) * 4;
        const i10 = i00 + 4;
        const i01 = i00 + bw * 4;
        const i11 = i01 + 4;
        for (let chI = 0; chI < 4; chI++) {
          const top = sd[i00 + chI] * (1 - fx) + sd[i10 + chI] * fx;
          const bot = sd[i01 + chI] * (1 - fx) + sd[i11 + chI] * fx;
          dd[di + chI] = Math.round(top * (1 - fy) + bot * fy);
        }
      }
    }
    cg.putImageData(dst, bx, by);
    return true;
  }

  function stampCloneDab(dstCtx, srcCanvas, dstX, dstY, srcX, srcY, size, opacity, softPct, sc = state.specialCfg) {
    const r = Math.max(2, size / 2);
    const d = Math.ceil(r * 2 + 4);
    const tmp = document.createElement('canvas');
    tmp.width = d; tmp.height = d;
    const tg = tmp.getContext('2d');
    const cScale = clamp((sc.cloneScale ?? 100) / 100, 0.1, 3.0);
    const cAng = ((sc.cloneAngle ?? 0) * Math.PI) / 180;
    const tAng = ((sc.cloneTipAngle ?? 0) * Math.PI) / 180;
    const tip = sc.cloneTip || 'soft';

    tg.save();
    tg.translate(d / 2, d / 2);
    if (cAng) tg.rotate(cAng);
    tg.scale(cScale, cScale);
    tg.drawImage(srcCanvas, srcX - d / (2 * cScale), srcY - d / (2 * cScale), d / cScale, d / cScale, -d / (2 * cScale), -d / (2 * cScale), d / cScale, d / cScale);
    tg.restore();

    tg.save();
    tg.globalCompositeOperation = 'destination-in';
    tg.translate(d / 2, d / 2);
    if (tAng) tg.rotate(tAng);
    if (tip === 'square') {
      tg.fillStyle = '#000';
      tg.fillRect(-r, -r, r * 2, r * 2);
    } else if (tip === 'hard') {
      tg.fillStyle = '#000';
      tg.beginPath(); tg.arc(0, 0, r, 0, Math.PI * 2); tg.fill();
    } else {
      const hardStop = clamp(1 - (softPct ?? 45) / 100, 0.05, 0.99);
      const mg = tg.createRadialGradient(0, 0, r * hardStop, 0, 0, r);
      mg.addColorStop(0, 'rgba(0,0,0,1)');
      mg.addColorStop(1, 'rgba(0,0,0,0)');
      tg.fillStyle = mg;
      tg.fillRect(-d / 2, -d / 2, d, d);
    }
    tg.restore();

    dstCtx.save();
    dstCtx.globalAlpha = clamp((opacity ?? 100) / 100, 0.02, 1);
    dstCtx.drawImage(tmp, dstX - d / 2, dstY - d / 2);
    dstCtx.restore();
    tmp.width = 0; tmp.height = 0;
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
  let lastPenAt = 0;

  stage.addEventListener('contextmenu', e => e.preventDefault());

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
      floatBuf.rot = a.origRot ?? floatBuf.rot;
      floatBuf.sx = a.origSx ?? floatBuf.sx;
      floatBuf.sy = a.origSy ?? floatBuf.sy;
      renderFloatToDrov();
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
    if (e.pointerType === 'pen') lastPenAt = performance.now();
    if (window.__TF_SPACE_PAN) {
      window.__TF_SPACE_PAN_USED = true;
      if (_pd) _pd(e);
      return;
    }
    const qpop = document.getElementById('dr-pop');
    if (qpop && !qpop.hidden) setQuickPopOpen(false);

    if (xfm.active) {
      if (e.target !== stage && e.target !== cv && e.target !== drov && e.target !== document.getElementById('ov')) return;
      if (e.button === 1 || e.altKey || e.button === 2) { if (_pd) _pd(e); return; }
      if (ptrs.size >= 1) { if (_pd) _pd(e); return; }
      if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
      const [wx, wy] = pc(e);
      if (xfmHandleDown(e, wx, wy)) return;
      return;
    }
    const isDraw = !!state.tool && DRAW_TOOLS.has(state.tool) && cfg.drawMode !== 0 && !window.__SMM_VM && !E;
    if (!isDraw) { if (_pd) _pd(e); return; }
    if (e.pointerType === 'touch') {
      // Smart palm rejection: ignore broad palm contacts and single-touch grazes right after active stylus strokes
      if ((e.width || 0) >= 38 || (e.height || 0) >= 38) return;
      if (cfg.stylusOnly) { if (_pd) _pd(e); return; }
      if (performance.now() - lastPenAt < 750) { if (_pd) _pd(e); return; }
    }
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

    // Text tool (tap anywhere to add standalone re-editable text symbol, or drag live preview)
    if (t === 'text') {
      const txtEl = document.getElementById('txtmd');
      if (pendingTextPt && txtEl && !txtEl.classList.contains('off')) {
        act = { kind: 'tmove', pid: e.pointerId, t0: performance.now(), sx: wx, sy: wy, origX: pendingTextPt.x, origY: pendingTextPt.y };
        document.body.classList.add('drawing');
        return;
      }
      ptrs.delete(e.pointerId);
      if (layers[sel] && layers[sel].textMeta) {
        openTextModal(wx, wy, sel);
      } else {
        openTextModal(wx, wy, -1);
      }
      return;
    }

    // Pixel Lasso transform mode (move / rotate / scale)
    if (t === 'dlasso' && movingFloat && (floatBuf || hasMask)) {
      if (!floatBuf && !liftSelectionToFloat()) return;
      const map = typeof getStageMap === 'function' ? getStageMap() : null;
      const c2s = (map && typeof map.c2s === 'function') ? map.c2s : (x, y) => [x, y];
      const sr = stage.getBoundingClientRect();
      const pxS = e.clientX - sr.left, pyS = e.clientY - sr.top;
      const fh = getFloatHandles(c2s);
      let mode = 'move';
      if (fh) {
        if (Math.hypot(pxS - fh.rotKnob[0], pyS - fh.rotKnob[1]) < 26) mode = 'rot';
        else if (fh.corners.some(c => Math.hypot(pxS - c[0], pyS - c[1]) < 24)) mode = 'scale';
      }
      const cx0 = floatBuf.cx + floatBuf.dx, cy0 = floatBuf.cy + floatBuf.dy;
      act = {
        kind: 'fmove', mode, pid: e.pointerId, t0: performance.now(),
        sx: wx, sy: wy, cx0, cy0,
        origDx: floatBuf.dx, origDy: floatBuf.dy,
        origRot: floatBuf.rot || 0,
        origSx: floatBuf.sx || 1, origSy: floatBuf.sy || 1,
        startAng: Math.atan2(wy - cy0, wx - cx0) * 180 / Math.PI,
        startDist: Math.max(8, Math.hypot(wx - cx0, wy - cy0)),
      };
      document.body.classList.add('drawing');
      return;
    }

    // Pixel Lasso / Rect / Ellipse / Magic Wand draw
    if (t === 'dlasso') {
      if (floatBuf) commitFloatBuf();
      const shape = state.lassoShape || 'free';
      if (shape === 'wand') {
        act = { kind: 'dlasso', shape: 'wand', pid: e.pointerId, t0: performance.now(), pts: [[wx, wy]], wx, wy, sx: e.clientX, sy: e.clientY, moved: false };
      } else {
        act = { kind: 'dlasso', shape, pid: e.pointerId, t0: performance.now(), pts: [[wx, wy]], wx0: wx, wy0: wy, wx1: wx, wy1: wy, sx: e.clientX, sy: e.clientY };
      }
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

    // Special Pen (8 tools)
    if (t === 'special') {
      if (state.specialPanelOpen) setSpecialPanelOpen(false);
      const st = state.specialTool || 'grad_lin';
      const info = ensureDrawLayer(true, { defer: isTouch });
      if (!info) { yieldNoDraw(e); return; }
      const xf = captureXform(info.l);
      const lx = xf.invLMat.a * wx + xf.invLMat.c * wy + xf.invLMat.e;
      const ly = xf.invLMat.b * wx + xf.invLMat.d * wy + xf.invLMat.f;
      if ((st === 'clone_rel' || st === 'clone_fix' || st === 'clone_move') && (state.specialPickSrc || !state.cloneSrc)) {
        state.cloneSrc = { x: lx, y: ly };
        state.specialPickSrc = false;
        syncSubBar();
        toast('Clone source set');
        ptrs.delete(e.pointerId);
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
        return;
      }
      if (st === 'lasso_fill' || st === 'lasso_erase') {
        if (st === 'lasso_erase' && info.l.alphaLock) { ptrs.delete(e.pointerId); toast('Alpha lock is on'); return; }
        act = { kind: 'sp_lasso', mode: st, pid: e.pointerId, t0: performance.now(), info, ...xf, pts: [[wx, wy]], sx: e.clientX, sy: e.clientY };
        document.body.classList.add('drawing');
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
        return;
      }
      if (st === 'grad_lin' || st === 'grad_rad') {
        syncDrovSize();
        ensureStrokeSize(info.cel.width, info.cel.height);
        strokeCtx.clearRect(0, 0, strokeCanvas.width, strokeCanvas.height);
        act = { kind: 'sp_grad', gtype: st, pid: e.pointerId, t0: performance.now(), info, ...xf, x0: lx, y0: ly, x1: lx, y1: ly, wx0: wx, wy0: wy, wx1: wx, wy1: wy };
        document.body.classList.add('drawing');
        return;
      }
      if (st === 'liquify') {
        const before = cloneCanvas(info.cel);
        const sc = state.specialCfg;
        act = { kind: 'sp_liq', pid: e.pointerId, t0: performance.now(), info, ...xf, before, lx, ly, dirty: false };
        if (sc.liquifyMode && sc.liquifyMode !== 'push') {
          if (applyLiquifyStep(info.cel, before, lx, ly, lx, ly, sc.liquifySize, sc.liquifyStrength, sc.liquifyMode)) {
            act.dirty = true; markCelDirty(info); scheduleEraseDraw();
          }
        }
        document.body.classList.add('drawing');
        return;
      }
      if (st === 'clone_rel' || st === 'clone_fix' || st === 'clone_move') {
        const before = cloneCanvas(info.cel);
        const sc = state.specialCfg;
        const srcBuf = sc.cloneRef === 'canvas' ? renderStageRefToCelSpace(info) : before;
        syncDrovSize();
        ensureStrokeSize(info.cel.width, info.cel.height);
        strokeCtx.clearRect(0, 0, strokeCanvas.width, strokeCanvas.height);
        const baseOx = state.cloneSrc.x - lx, baseOy = state.cloneSrc.y - ly;
        act = { kind: 'sp_clone', cmode: st, pid: e.pointerId, t0: performance.now(), info, ...xf, before, srcBuf, lx, ly, baseOx, baseOy, srcX: state.cloneSrc.x, srcY: state.cloneSrc.y };
        stampCloneDab(strokeCtx, srcBuf, lx, ly, state.cloneSrc.x, state.cloneSrc.y, sc.cloneSize, sc.cloneOp, sc.cloneSoft, sc);
        scheduleStrokePreview(info, 1, 'source-over', xf.lMat);
        document.body.classList.add('drawing');
        return;
      }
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
    if (e.pointerType === 'pen') lastPenAt = performance.now();
    if (e.pointerType !== 'touch' && cfg.drawMode !== 0 && state.tool && DRAW_TOOLS.has(state.tool) && !window.__SMM_VM && !E && !window.__TF_SPACE_PAN) {
      const [hx, hy] = pc(e);
      hoverPt = { x: hx, y: hy };
      if (!act && typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
    } else if (hoverPt && (e.pointerType === 'touch' || window.__TF_SPACE_PAN)) {
      hoverPt = null;
      if (!act && typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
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
    if (act.kind === 'xfm' && xfm.active) {
      xfmHandleMove(wx, wy, e.shiftKey);
      return;
    }
    if (act.kind === 'tmove' && pendingTextPt) {
      pendingTextPt.x = Math.round(act.origX + (wx - act.sx));
      pendingTextPt.y = Math.round(act.origY + (wy - act.sy));
      renderTextLivePreview();
      return;
    }
    if (act.kind === 'fmove' && floatBuf) {
      if (act.mode === 'rot') {
        const ang = Math.atan2(wy - act.cy0, wx - act.cx0) * 180 / Math.PI;
        let nr = _r2(act.origRot + (ang - act.startAng));
        if (Math.abs(nr % 90) < 1.5) nr = Math.round(nr / 90) * 90;
        if (e.shiftKey) nr = Math.round(nr / 15) * 15;
        floatBuf.rot = nr;
        showHud(`${nr}°`, 900);
      } else if (act.mode === 'scale') {
        const dist = Math.max(8, Math.hypot(wx - act.cx0, wy - act.cy0));
        const ratio = clamp(dist / act.startDist, 0.1, 6);
        floatBuf.sx = _r2(clamp(act.origSx * ratio, 0.1, 6));
        floatBuf.sy = _r2(clamp(act.origSy * ratio, 0.1, 6));
        showHud(`${Math.round(floatBuf.sx * 100)}%`, 900);
      } else {
        floatBuf.dx = Math.round(act.origDx + (wx - act.sx));
        floatBuf.dy = Math.round(act.origDy + (wy - act.sy));
      }
      renderFloatToDrov();
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }
    if (act.kind === 'dlasso') {
      if (act.shape === 'wand') {
        if (Math.hypot(e.clientX - act.sx, e.clientY - act.sy) > 12) act.moved = true;
        return;
      }
      if (act.shape === 'rect' || act.shape === 'ellipse') {
        act.wx1 = wx; act.wy1 = wy;
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
        return;
      }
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
    if (act.kind === 'sp_lasso') {
      const last = act.pts[act.pts.length - 1];
      if (Math.hypot(wx - last[0], wy - last[1]) >= Math.max(2, 2.5 * ks())) {
        act.pts.push([wx, wy]);
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      }
      return;
    }
    if (act.kind === 'sp_grad') {
      const [lx, ly] = clientToLayer(e, act);
      act.x1 = lx; act.y1 = ly; act.wx1 = wx; act.wy1 = wy;
      const cw = act.info.cel.width, ch = act.info.cel.height;
      strokeCtx.clearRect(0, 0, cw, ch);
      renderSpecialGradient(strokeCtx, act.gtype, act.x0, act.y0, lx, ly, cw, ch);
      scheduleStrokePreview(act.info, 1, 'source-over', act.lMat);
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }
    if (act.kind === 'sp_liq') {
      const [lx, ly] = clientToLayer(e, act);
      const sc = state.specialCfg;
      const mode = sc.liquifyMode || 'push';
      if (Math.hypot(lx - act.lx, ly - act.ly) >= (mode === 'push' ? 2.2 : 1.0)) {
        if (applyLiquifyStep(act.info.cel, act.before, act.lx, act.ly, lx, ly, sc.liquifySize, sc.liquifyStrength, mode)) {
          act.dirty = true;
          markCelDirty(act.info);
          scheduleEraseDraw();
        }
        act.lx = lx; act.ly = ly;
      }
      return;
    }
    if (act.kind === 'sp_clone') {
      const [lx, ly] = clientToLayer(e, act);
      const sc = state.specialCfg;
      const dist = Math.hypot(lx - act.lx, ly - act.ly);
      const step = Math.max(2, sc.cloneSize * clamp((sc.cloneSpacing ?? 22) / 100, 0.05, 1.0));
      if (dist >= step) {
        const n = Math.min(28, Math.floor(dist / step));
        const sb = act.srcBuf || act.before;
        for (let i = 1; i <= n; i++) {
          const u = i / n;
          const dx = act.lx + (lx - act.lx) * u;
          const dy = act.ly + (ly - act.ly) * u;
          const sx = act.cmode === 'clone_fix' ? act.srcX : (dx + act.baseOx);
          const sy = act.cmode === 'clone_fix' ? act.srcY : (dy + act.baseOy);
          stampCloneDab(strokeCtx, sb, dx, dy, sx, sy, sc.cloneSize, sc.cloneOp, sc.cloneSoft, sc);
        }
        act.lx = lx; act.ly = ly;
        scheduleStrokePreview(act.info, 1, 'source-over', act.lMat);
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      }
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

    if (a.kind === 'xfm') {
      xfm.dragging = false;
      renderXfmPreview(false);
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }

    if (a.kind === 'fmove' || a.kind === 'tmove') {
      return;
    }

    if (a.kind === 'dlasso') {
      if (a.shape === 'wand') {
        if (!a.moved && (!multiTap || multiTap.max <= 1)) {
          wandSelect(a.wx, a.wy);
        }
        return;
      }
      const isBox = a.shape === 'rect' || a.shape === 'ellipse';
      const tap = isBox
        ? Math.hypot(e.clientX - a.sx, e.clientY - a.sy) < 8
        : (a.pts.length < 4 && Math.hypot(e.clientX - a.sx, e.clientY - a.sy) < 8);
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
        let polyOut = null;
        if (a.shape === 'rect') {
          const rx = Math.min(a.wx0, a.wx1), ry = Math.min(a.wy0, a.wy1);
          const rw = Math.abs(a.wx1 - a.wx0), rh = Math.abs(a.wy1 - a.wy0);
          mg.rect(rx, ry, rw, rh);
          polyOut = [[rx, ry], [rx + rw, ry], [rx + rw, ry + rh], [rx, ry + rh]];
        } else if (a.shape === 'ellipse') {
          const cx0 = (a.wx0 + a.wx1) / 2, cy0 = (a.wy0 + a.wy1) / 2;
          const rx = Math.max(1, Math.abs(a.wx1 - a.wx0) / 2);
          const ry = Math.max(1, Math.abs(a.wy1 - a.wy0) / 2);
          mg.ellipse(cx0, cy0, rx, ry, 0, 0, Math.PI * 2);
          polyOut = [];
          for (let i = 0; i < 48; i++) {
            const ang = (i / 48) * Math.PI * 2;
            polyOut.push([cx0 + Math.cos(ang) * rx, cy0 + Math.sin(ang) * ry]);
          }
        } else {
          a.pts.forEach(([px, py], i) => { if (i) mg.lineTo(px, py); else mg.moveTo(px, py); });
          mg.closePath();
          polyOut = a.pts;
        }
        mg.fill();
        mg.restore();
        hasMask = checkMaskNonEmpty();
        maskPoly = hasMask && state.lassoMode === 'replace' ? polyOut : null;
        if (hasMask && state.lassoAutoCut && state.lassoMode === 'replace' && a.shape !== 'wand') {
          if (cutSelectionToNewSymbol()) {
            if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
            return;
          }
        }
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

    if (a.kind === 'sp_lasso') {
      if (a.pts.length >= 3) {
        const before = cloneCanvas(a.info.cel);
        if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(a.info.si, a.info.fi, before);
        const sc = state.specialCfg;
        const cw = a.info.cel.width, ch = a.info.cel.height;
        const tmp = mkc(cw, ch);
        const tg = tmp.getContext('2d');
        tg.save();
        try { tg.setTransform(a.invLMat); } catch (_) {}
        tg.beginPath();
        a.pts.forEach(([px, py], i) => { if (i) tg.lineTo(px, py); else tg.moveTo(px, py); });
        tg.closePath();
        const isEr = a.mode === 'lasso_erase';
        const fMode = sc.lassoFillMode || 'overlap';
        tg.fillStyle = isEr ? '#000' : state.color;
        tg.fill(fMode === 'exclude' ? 'evenodd' : 'nonzero');
        tg.restore();
        if (sc.lassoAA === false) {
          const ig = tg.getImageData(0, 0, cw, ch);
          const d = ig.data;
          for (let i = 3; i < d.length; i += 4) d[i] = d[i] >= 128 ? 255 : 0;
          tg.putImageData(ig, 0, 0);
        }
        applyMaskToCanvas(tmp, a.info);
        const op = isEr
          ? clamp((sc.lassoEraseOp ?? 100) / 100, 0.02, 1)
          : clamp((sc.lassoFillOp ?? 100) / 100, 0.02, 1);
        commitOverlayToCel(a.info, tmp, op, isEr, !isEr && fMode === 'saturate' ? 'source-over' : 'source-over');
        if (!isEr && fMode === 'saturate' && op < 0.99) {
          // Saturate mode builds crisp denser overlap on repeated strokes
          commitOverlayToCel(a.info, tmp, clamp(op * 0.65, 0.05, 1), false);
        }
        tmp.width = 0; tmp.height = 0;
        finishRasterEdit();
      }
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }

    if (a.kind === 'sp_grad') {
      if (Math.hypot(a.x1 - a.x0, a.y1 - a.y0) >= 3) {
        const before = cloneCanvas(a.info.cel);
        if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(a.info.si, a.info.fi, before);
        applyMaskToCanvas(strokeCanvas, a.info);
        if (state.specialCfg.gradMode === 'overwrite' && !a.info.l.alphaLock) {
          const cg = a.info.cel.getContext('2d');
          cg.save(); cg.setTransform(1, 0, 0, 1, 0, 0);
          if (hasMask && maskCanvas) {
            cg.globalCompositeOperation = 'destination-out';
            try { cg.setTransform(layerMat(a.info.l, t0()).inverse()); } catch (_) {}
            cg.drawImage(maskCanvas, 0, 0);
          } else {
            cg.clearRect(0, 0, a.info.cel.width, a.info.cel.height);
          }
          cg.restore();
        }
        commitOverlayToCel(a.info, strokeCanvas, 1, false);
        finishRasterEdit();
      }
      clearDrov();
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }

    if (a.kind === 'sp_liq') {
      if (a.dirty) {
        if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(a.info.si, a.info.fi, a.before);
        finishRasterEdit();
      } else if (a.before) {
        a.before.width = 0; a.before.height = 0;
      }
      return;
    }

    if (a.kind === 'sp_clone') {
      if (a.srcBuf && a.srcBuf !== a.before) { a.srcBuf.width = 0; a.srcBuf.height = 0; }
      if (typeof window.pushRasterUndo === 'function') window.pushRasterUndo(a.info.si, a.info.fi, a.before);
      applyMaskToCanvas(strokeCanvas, a.info);
      commitOverlayToCel(a.info, strokeCanvas, 1, false);
      if (a.cmode === 'clone_move') {
        state.cloneSrc = { x: a.lx + a.baseOx, y: a.ly + a.baseOy };
      }
      finishRasterEdit();
      clearDrov();
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }

    if (a.kind === 'erase') {
      if (a.p.stabMode === 'rt' && a.p.stab > 0 && a.raw && a.last) {
        const rem = Math.hypot(a.raw.x - a.last.x, a.raw.y - a.last.y);
        if (rem >= 0.8) {
          const eg = a.info.cel.getContext('2d');
          eg.save();
          eg.globalCompositeOperation = 'destination-out';
          eg.globalAlpha = clamp((a.p.opacity ?? 100) / 100, 0.02, 1);
          const ox = a.last.x, oy = a.last.y;
          for (const u of [0.45, 0.78, 1]) {
            const np = { ...a.last, x: ox + (a.raw.x - ox) * u, y: oy + (a.raw.y - oy) * u, t: performance.now() };
            a.carry = stampSegment(eg, a.p, a.last, np, a.carry, a.info.cel.width, a.info.cel.height, '#000', state.symmetry);
            a.pts.push(np);
            a.last = np;
          }
          eg.restore();
        }
      }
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
      if (!a.snapped && p.stabMode === 'rt' && p.stab > 0 && a.raw && a.last) {
        const rem = Math.hypot(a.raw.x - a.last.x, a.raw.y - a.last.y);
        if (rem >= 0.8) {
          const ox = a.last.x, oy = a.last.y;
          const smudgeSrc = p.type === 'smudge' ? a.before : null;
          for (const u of [0.45, 0.78, 1]) {
            const np = { ...a.last, x: ox + (a.raw.x - ox) * u, y: oy + (a.raw.y - oy) * u, t: performance.now() };
            a.carry = stampSegment(strokeCtx, p, a.last, np, a.carry, cw, ch, state.color, state.symmetry, smudgeSrc);
            a.pts.push(np);
            a.last = np;
          }
        }
      }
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
    if (xfm.active) {
      drawXfmOverlay(ctx, c2s);
      return;
    }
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

    // Active pixel lasso / rect / ellipse preview or marching ants outline
    if (act && act.kind === 'dlasso' && (act.shape === 'rect' || act.shape === 'ellipse') && !floatBuf) {
      const [sx0, sy0] = c2s(act.wx0, act.wy0);
      const [sx1, sy1] = c2s(act.wx1, act.wy1);
      ctx.save();
      ctx.beginPath();
      if (act.shape === 'rect') {
        ctx.rect(Math.min(sx0, sx1), Math.min(sy0, sy1), Math.abs(sx1 - sx0), Math.abs(sy1 - sy0));
      } else {
        ctx.ellipse((sx0 + sx1) / 2, (sy0 + sy1) / 2, Math.max(1, Math.abs(sx1 - sx0) / 2), Math.max(1, Math.abs(sy1 - sy0) / 2), 0, 0, Math.PI * 2);
      }
      ctx.lineWidth = 2; ctx.strokeStyle = '#000000'; ctx.setLineDash([]); ctx.stroke();
      ctx.lineWidth = 1.5; ctx.strokeStyle = '#ffffff'; ctx.setLineDash([6, 6]); ctx.stroke();
      ctx.restore();
    } else if (((act && act.kind === 'dlasso' && act.shape === 'free' && act.pts.length > 1) || maskPoly) && !floatBuf) {
      const poly = (act && act.kind === 'dlasso' && act.pts.length > 1) ? act.pts : maskPoly;
      ctx.save();
      ctx.beginPath();
      poly.forEach(([px, py], i) => {
        const [sx, sy] = c2s(px, py);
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
    } else if (floatBuf) {
      const fh = getFloatHandles(c2s);
      if (fh) {
        ctx.save();
        ctx.beginPath();
        fh.corners.forEach(([sx, sy], i) => i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy));
        ctx.closePath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#007aff';
        ctx.setLineDash([]);
        ctx.stroke();
        // Rotation stem & dark knob
        ctx.beginPath();
        ctx.moveTo(fh.topMid[0], fh.topMid[1]);
        ctx.lineTo(fh.rotKnob[0], fh.rotKnob[1]);
        ctx.strokeStyle = 'rgba(0,0,0,0.6)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = '#141416';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(fh.rotKnob[0], fh.rotKnob[1], 10, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        // Inner rotate arrow glyph
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(fh.rotKnob[0], fh.rotKnob[1], 4.6, -Math.PI * 0.75, Math.PI * 0.85);
        ctx.stroke();
        // Corner scale handles (blue dot + crisp white ring)
        fh.corners.forEach(([sx, sy]) => {
          ctx.fillStyle = '#007aff';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(sx, sy, 6, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
        });
        ctx.restore();
      }
    } else if (hasMask && maskCanvas) {
      // Tint indicator when selection came from add/sub/invert (rotation/mirror safe via c2s basis)
      ctx.save();
      ctx.globalAlpha = 0.14;
      const [ox, oy] = c2s(0, 0);
      const [ux, uy] = c2s(1, 0);
      const [vx, vy] = c2s(0, 1);
      ctx.transform(ux - ox, uy - oy, vx - ox, vy - oy, ox, oy);
      ctx.drawImage(maskCanvas, 0, 0, W, H);
      ctx.restore();
    }

    // Special Pen live lasso fill/erase preview
    if (act && act.kind === 'sp_lasso' && act.pts.length > 1) {
      ctx.save();
      ctx.beginPath();
      act.pts.forEach(([px, py], i) => {
        const [sx, sy] = c2s(px, py);
        if (i) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy);
      });
      ctx.closePath();
      ctx.fillStyle = act.mode === 'lasso_erase' ? 'rgba(255,60,60,0.22)' : 'rgba(0,122,255,0.22)';
      ctx.fill(state.specialCfg.lassoFillMode === 'exclude' ? 'evenodd' : 'nonzero');
      ctx.lineWidth = 2; ctx.strokeStyle = '#000'; ctx.stroke();
      ctx.lineWidth = 1.5; ctx.strokeStyle = '#fff'; ctx.setLineDash([5, 5]); ctx.stroke();
      ctx.restore();
    }

    // Clone source crosshair
    if (state.tool === 'special' && state.cloneSrc && /^clone_/.test(state.specialTool) && layers[sel]) {
      try {
        const lm = layerMat(layers[sel], t0());
        const wp = lm.transformPoint(new DOMPoint(state.cloneSrc.x, state.cloneSrc.y));
        const [cx_, cy_] = c2s(wp.x, wp.y);
        ctx.save();
        ctx.strokeStyle = '#000'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx_ - 9, cy_); ctx.lineTo(cx_ + 9, cy_); ctx.moveTo(cx_, cy_ - 9); ctx.lineTo(cx_, cy_ + 9); ctx.stroke();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.restore();
      } catch (_) {}
    }

    // Gradient / Special Gradation drag line
    if (act && (act.kind === 'grad' || act.kind === 'sp_grad')) {
      const [x0, y0] = c2s(act.wx0, act.wy0);
      const [x1, y1] = c2s(act.wx1, act.wy1);
      ctx.save();
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,0.65)';
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.lineWidth = 1.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      [[x0, y0, act.kind === 'sp_grad' ? (state.specialCfg.gradStops[0]?.color || '#000') : state.color],
       [x1, y1, act.kind === 'sp_grad' ? (state.specialCfg.gradStops[state.specialCfg.gradStops.length - 1]?.color || '#fff') : state.color2]].forEach(([x, y, col]) => {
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

    // Live circular brush cursor & minimal crosshairs on desktop/pen
    if (hoverPt && !loupe && !window.__TF_SPACE_PAN && state.tool && !window.__SMM_VM && !E) {
      const [sx, sy] = c2s(hoverPt.x, hoverPt.y);
      if (state.tool === 'brush' || state.tool === 'eraser') {
        const isEr = state.tool === 'eraser';
        const p = getParams(isEr ? 'eraser' : 'brush');
        const r = Math.max(2, (p.size * map.sx) / 2);
        ctx.save();
        if (isEr) ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.stroke();
        ctx.lineWidth = 1.1; ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.stroke();
        if (r >= 10) {
          ctx.setLineDash([]);
          ctx.fillStyle = 'rgba(255,255,255,0.9)';
          ctx.strokeStyle = 'rgba(0,0,0,0.6)';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      } else if (state.tool === 'fill' || state.tool === 'dropper' || state.tool === 'shape' || state.tool === 'grad') {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(sx - 6, sy); ctx.lineTo(sx + 6, sy);
        ctx.moveTo(sx, sy - 6); ctx.lineTo(sx, sy + 6);
        ctx.lineWidth = 2.6; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.stroke();
        ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(255,255,255,0.94)'; ctx.stroke();
        ctx.restore();
      }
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

  // ---- IndexedDB Custom Font Store (.ttf / .otf / .woff / .woff2) + 6-Tab Live Text Studio ----
  const FONT_DB_NAME = 'tf_fonts_v1';
  const FONT_FAV_KEY = 'tf_font_favs_v1';
  const BUILTIN_FONTS = [
    { id: 'def', name: 'Default', family: 'DM Sans, sans-serif', bold: false, italic: false },
    { id: 'mono', name: 'Monospace', family: 'JetBrains Mono, monospace', bold: false, italic: false },
    { id: 'sans', name: 'Sans-Serif', family: 'Plus Jakarta Sans, sans-serif', bold: false, italic: false },
    { id: 'serif', name: 'Serif', family: 'Georgia, serif', bold: false, italic: false },
    { id: 'display', name: 'Impact Display', family: 'Impact, sans-serif', bold: false, italic: false },
    { id: 'courier', name: 'Courier New', family: '"Courier New", monospace', bold: false, italic: false },
    // +24 Expressive Google Fonts (loaded on demand)
    { id: 'g_anton', name: 'Anton', family: '"Anton", sans-serif', gf: 'Anton' },
    { id: 'g_bebas', name: 'Bebas Neue', family: '"Bebas Neue", sans-serif', gf: 'Bebas Neue' },
    { id: 'g_oswald', name: 'Oswald', family: '"Oswald", sans-serif', gf: 'Oswald', bold: true },
    { id: 'g_archivo', name: 'Archivo Black', family: '"Archivo Black", sans-serif', gf: 'Archivo Black' },
    { id: 'g_blackops', name: 'Black Ops One', family: '"Black Ops One", sans-serif', gf: 'Black Ops One' },
    { id: 'g_mont', name: 'Montserrat', family: '"Montserrat", sans-serif', gf: 'Montserrat', bold: true },
    { id: 'g_outfit', name: 'Outfit', family: '"Outfit", sans-serif', gf: 'Outfit', bold: true },
    { id: 'g_syne', name: 'Syne', family: '"Syne", sans-serif', gf: 'Syne', bold: true },
    { id: 'g_space', name: 'Space Grotesk', family: '"Space Grotesk", sans-serif', gf: 'Space Grotesk', bold: true },
    { id: 'g_playfair', name: 'Playfair Display', family: '"Playfair Display", serif', gf: 'Playfair Display', bold: true },
    { id: 'g_cinzel', name: 'Cinzel', family: '"Cinzel", serif', gf: 'Cinzel', bold: true },
    { id: 'g_merri', name: 'Merriweather', family: '"Merriweather", serif', gf: 'Merriweather', bold: true },
    { id: 'g_fredoka', name: 'Fredoka', family: '"Fredoka", sans-serif', gf: 'Fredoka', bold: true },
    { id: 'g_baloo', name: 'Baloo 2', family: '"Baloo 2", sans-serif', gf: 'Baloo 2', bold: true },
    { id: 'g_bangers', name: 'Bangers', family: '"Bangers", sans-serif', gf: 'Bangers' },
    { id: 'g_righteous', name: 'Righteous', family: '"Righteous", sans-serif', gf: 'Righteous' },
    { id: 'g_orbitron', name: 'Orbitron', family: '"Orbitron", sans-serif', gf: 'Orbitron', bold: true },
    { id: 'g_audiowide', name: 'Audiowide', family: '"Audiowide", sans-serif', gf: 'Audiowide' },
    { id: 'g_press', name: 'Press Start 2P', family: '"Press Start 2P", monospace', gf: 'Press Start 2P' },
    { id: 'g_vt323', name: 'VT323', family: '"VT323", monospace', gf: 'VT323' },
    { id: 'g_marker', name: 'Permanent Marker', family: '"Permanent Marker", cursive', gf: 'Permanent Marker' },
    { id: 'g_caveat', name: 'Caveat', family: '"Caveat", cursive', gf: 'Caveat', bold: true },
    { id: 'g_pacifico', name: 'Pacifico', family: '"Pacifico", cursive', gf: 'Pacifico' },
    { id: 'g_bungee', name: 'Bungee', family: '"Bungee", sans-serif', gf: 'Bungee' },
    // +50 More Google Fonts (Unique, Expressive, Ready on Demand)
    { id: 'g_poppins', name: 'Poppins', family: '"Poppins", sans-serif', gf: 'Poppins', bold: true },
    { id: 'g_raleway', name: 'Raleway', family: '"Raleway", sans-serif', gf: 'Raleway', bold: true },
    { id: 'g_sora', name: 'Sora', family: '"Sora", sans-serif', gf: 'Sora', bold: true },
    { id: 'g_kanit', name: 'Kanit', family: '"Kanit", sans-serif', gf: 'Kanit', bold: true },
    { id: 'g_rubik', name: 'Rubik', family: '"Rubik", sans-serif', gf: 'Rubik', bold: true },
    { id: 'g_inter', name: 'Inter', family: '"Inter", sans-serif', gf: 'Inter', bold: true },
    { id: 'g_manrope', name: 'Manrope', family: '"Manrope", sans-serif', gf: 'Manrope', bold: true },
    { id: 'g_urbanist', name: 'Urbanist', family: '"Urbanist", sans-serif', gf: 'Urbanist', bold: true },
    { id: 'g_barlowc', name: 'Barlow Condensed', family: '"Barlow Condensed", sans-serif', gf: 'Barlow Condensed', bold: true },
    { id: 'g_fjalla', name: 'Fjalla One', family: '"Fjalla One", sans-serif', gf: 'Fjalla One' },
    { id: 'g_staat', name: 'Staatliches', family: '"Staatliches", sans-serif', gf: 'Staatliches' },
    { id: 'g_titan', name: 'Titan One', family: '"Titan One", sans-serif', gf: 'Titan One' },
    { id: 'g_luckiest', name: 'Luckiest Guy', family: '"Luckiest Guy", sans-serif', gf: 'Luckiest Guy' },
    { id: 'g_alfa', name: 'Alfa Slab One', family: '"Alfa Slab One", serif', gf: 'Alfa Slab One' },
    { id: 'g_russo', name: 'Russo One', family: '"Russo One", sans-serif', gf: 'Russo One' },
    { id: 'g_teko', name: 'Teko', family: '"Teko", sans-serif', gf: 'Teko', bold: true },
    { id: 'g_nunito', name: 'Nunito', family: '"Nunito", sans-serif', gf: 'Nunito', bold: true },
    { id: 'g_quicksand', name: 'Quicksand', family: '"Quicksand", sans-serif', gf: 'Quicksand', bold: true },
    { id: 'g_comfortaa', name: 'Comfortaa', family: '"Comfortaa", sans-serif', gf: 'Comfortaa', bold: true },
    { id: 'g_bodoni', name: 'Bodoni Moda', family: '"Bodoni Moda", serif', gf: 'Bodoni Moda', bold: true },
    { id: 'g_cormorant', name: 'Cormorant Garamond', family: '"Cormorant Garamond", serif', gf: 'Cormorant Garamond', bold: true },
    { id: 'g_dmserif', name: 'DM Serif Display', family: '"DM Serif Display", serif', gf: 'DM Serif Display' },
    { id: 'g_fraunces', name: 'Fraunces', family: '"Fraunces", serif', gf: 'Fraunces', bold: true },
    { id: 'g_abril', name: 'Abril Fatface', family: '"Abril Fatface", serif', gf: 'Abril Fatface' },
    { id: 'g_lora', name: 'Lora', family: '"Lora", serif', gf: 'Lora', bold: true },
    { id: 'g_prata', name: 'Prata', family: '"Prata", serif', gf: 'Prata' },
    { id: 'g_libre', name: 'Libre Baskerville', family: '"Libre Baskerville", serif', gf: 'Libre Baskerville', bold: true },
    { id: 'g_rye', name: 'Rye', family: '"Rye", serif', gf: 'Rye' },
    { id: 'g_chakra', name: 'Chakra Petch', family: '"Chakra Petch", sans-serif', gf: 'Chakra Petch', bold: true },
    { id: 'g_michroma', name: 'Michroma', family: '"Michroma", sans-serif', gf: 'Michroma' },
    { id: 'g_syncopate', name: 'Syncopate', family: '"Syncopate", sans-serif', gf: 'Syncopate', bold: true },
    { id: 'g_monoton', name: 'Monoton', family: '"Monoton", sans-serif', gf: 'Monoton' },
    { id: 'g_silkscreen', name: 'Silkscreen', family: '"Silkscreen", monospace', gf: 'Silkscreen' },
    { id: 'g_spacemono', name: 'Space Mono', family: '"Space Mono", monospace', gf: 'Space Mono' },
    { id: 'g_firacode', name: 'Fira Code', family: '"Fira Code", monospace', gf: 'Fira Code' },
    { id: 'g_lobster', name: 'Lobster', family: '"Lobster", cursive', gf: 'Lobster' },
    { id: 'g_satisfy', name: 'Satisfy', family: '"Satisfy", cursive', gf: 'Satisfy' },
    { id: 'g_greatvibes', name: 'Great Vibes', family: '"Great Vibes", cursive', gf: 'Great Vibes' },
    { id: 'g_yellowtail', name: 'Yellowtail', family: '"Yellowtail", cursive', gf: 'Yellowtail' },
    { id: 'g_kaushan', name: 'Kaushan Script', family: '"Kaushan Script", cursive', gf: 'Kaushan Script' },
    { id: 'g_dancing', name: 'Dancing Script', family: '"Dancing Script", cursive', gf: 'Dancing Script', bold: true },
    { id: 'g_kalam', name: 'Kalam', family: '"Kalam", cursive', gf: 'Kalam', bold: true },
    { id: 'g_indie', name: 'Indie Flower', family: '"Indie Flower", cursive', gf: 'Indie Flower' },
    { id: 'g_shadows', name: 'Shadows Into Light', family: '"Shadows Into Light", cursive', gf: 'Shadows Into Light' },
    { id: 'g_amatic', name: 'Amatic SC', family: '"Amatic SC", cursive', gf: 'Amatic SC', bold: true },
    { id: 'g_gloria', name: 'Gloria Hallelujah', family: '"Gloria Hallelujah", cursive', gf: 'Gloria Hallelujah' },
    { id: 'g_creepster', name: 'Creepster', family: '"Creepster", cursive', gf: 'Creepster' },
    { id: 'g_nosifer', name: 'Nosifer', family: '"Nosifer", sans-serif', gf: 'Nosifer' },
    { id: 'g_glitch', name: 'Rubik Glitch', family: '"Rubik Glitch", sans-serif', gf: 'Rubik Glitch' },
    { id: 'g_bungeeshade', name: 'Bungee Shade', family: '"Bungee Shade", sans-serif', gf: 'Bungee Shade' },
  ];
  const ensureDrawingFont = f => {
    if (!f || !f.gf) return;
    if (window.TFVisCatalog && typeof window.TFVisCatalog.ensureGoogleFont === 'function') {
      window.TFVisCatalog.ensureGoogleFont(f.gf);
      return;
    }
    const id = 'tfgf-' + f.gf.replace(/\W+/g, '_');
    if (document.getElementById(id)) return;
    const l = document.createElement('link');
    l.id = id; l.rel = 'stylesheet';
    l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f.gf)}&display=swap`;
    document.head.appendChild(l);
  };
  let customFonts = []; // [{ id, name, family, format, addedAt }]
  let fontFavs = [];
  let fontDbPromise = null;
  let fontPickerTab = 'all'; // all | fav
  try {
    const rawFF = JSON.parse(localStorage.getItem(FONT_FAV_KEY) || '[]');
    if (Array.isArray(rawFF)) fontFavs = rawFF.filter(x => typeof x === 'string');
  } catch (_) {}
  function saveFontFavs() {
    try { localStorage.setItem(FONT_FAV_KEY, JSON.stringify(fontFavs.slice(0, 120))); } catch (_) {}
  }
  function openFontDb() {
    if (fontDbPromise) return fontDbPromise;
    fontDbPromise = new Promise((res, rej) => {
      if (typeof indexedDB === 'undefined') return rej(new Error('No IDB'));
      const req = indexedDB.open(FONT_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('fonts')) db.createObjectStore('fonts', { keyPath: 'id' });
      };
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error);
    });
    return fontDbPromise;
  }
  async function registerFontFace(rec) {
    if (!rec || !rec.data || typeof FontFace === 'undefined') return false;
    try {
      const ff = new FontFace(rec.family, rec.data);
      await ff.load();
      document.fonts.add(ff);
      return true;
    } catch (_) {
      return false;
    }
  }
  function bufToB64(buf) {
    const bytes = new Uint8Array(buf);
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }
  function b64ToBuf(b64) {
    const bin = atob(String(b64 || ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }
  async function syncFontIndexToAppDir() {
    if (!window.TFStorage || !window.TFStorage.isNative || !window.TFStorage.isNative()) return;
    try {
      const idx = customFonts.map(f => ({ id: f.id, name: f.name, family: f.family, format: f.format || 'ttf', addedAt: f.addedAt || 0 }));
      await window.TFStorage.writeAppFile('fonts', 'index.json', JSON.stringify(idx), false);
    } catch (_) {}
  }

  async function loadSavedFonts() {
    try {
      const db = await openFontDb();
      const rows = await new Promise((res, rej) => {
        const tx = db.transaction('fonts', 'readonly');
        const req = tx.objectStore('fonts').getAll();
        req.onsuccess = () => res(req.result || []);
        req.onerror = () => rej(req.error);
      });
      for (const r of rows) {
        if (!r || !r.id || !r.family || !r.data) continue;
        await registerFontFace(r);
        if (!customFonts.some(x => x.id === r.id)) {
          customFonts.push({ id: r.id, name: r.name, family: r.family, format: r.format || 'ttf', addedAt: r.addedAt || 0, custom: true });
        }
      }
      // Restore any custom fonts backed up in com.karmazone.toonforge/fonts
      if (window.TFStorage && window.TFStorage.isNative && window.TFStorage.isNative()) {
        const rawIdx = await window.TFStorage.readAppFile('fonts', 'index.json', false);
        if (rawIdx) {
          const list = JSON.parse(rawIdx);
          if (Array.isArray(list)) {
            for (const meta of list) {
              if (!meta || !meta.id || !meta.family || customFonts.some(x => x.id === meta.id)) continue;
              const ext = (meta.format || 'ttf').replace(/[^a-z0-9]/gi, '') || 'ttf';
              const b64 = await window.TFStorage.readAppFile('fonts', `${meta.id}.${ext}`, true);
              if (!b64) continue;
              const rec = { id: meta.id, name: meta.name || 'Custom Font', family: meta.family, format: ext, data: b64ToBuf(b64), addedAt: meta.addedAt || Date.now() };
              const ok = await registerFontFace(rec);
              if (!ok) continue;
              try {
                await new Promise((res, rej) => {
                  const tx = db.transaction('fonts', 'readwrite');
                  tx.objectStore('fonts').put(rec);
                  tx.oncomplete = () => res();
                  tx.onerror = () => rej(tx.error);
                });
              } catch (_) {}
              customFonts.push({ id: rec.id, name: rec.name, family: rec.family, format: rec.format, addedAt: rec.addedAt, custom: true });
            }
          }
        }
      }
    } catch (_) {}
  }
  loadSavedFonts();

  async function importFontFile(onDone) {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.ttf,.otf,.woff,.woff2';
    inp.onchange = async () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      if (f.size > 16 * 1024 * 1024) return toast('Font file too large (max 16 MB)');
      try {
        const buf = await f.arrayBuffer();
        const baseName = f.name.replace(/\.(ttf|otf|woff2?)$/i, '').replace(/[_-]+/g, ' ').trim().slice(0, 36) || 'Custom Font';
        const id = 'cf_' + Date.now();
        const family = `TFCustom_${id}`;
        const ext = (f.name.match(/\.(ttf|otf|woff2?)$/i) || ['', 'ttf'])[1].toLowerCase();
        const rec = { id, name: baseName, family, format: ext, data: buf, addedAt: Date.now() };
        const ok = await registerFontFace(rec);
        if (!ok) return toast('Invalid font file');
        const db = await openFontDb();
        await new Promise((res, rej) => {
          const tx = db.transaction('fonts', 'readwrite');
          tx.objectStore('fonts').put(rec);
          tx.oncomplete = () => res();
          tx.onerror = () => rej(tx.error);
        });
        customFonts.unshift({ id, name: baseName, family, format: ext, addedAt: rec.addedAt, custom: true });
        if (window.TFStorage && window.TFStorage.isNative && window.TFStorage.isNative()) {
          window.TFStorage.writeAppFile('fonts', `${id}.${ext}`, bufToB64(buf), true).catch(() => {});
          syncFontIndexToAppDir();
        }
        if (window.TFStorage && typeof window.TFStorage.saveFile === 'function') {
          window.TFStorage.saveFile(`${baseName}.${ext}`, new Blob([buf]), 'font', { silent: true, noDownload: true }).catch(() => {});
        }
        state.textFont = `"${family}", sans-serif`;
        state.textFontLabel = baseName;
        state.textBold = false;
        state.textItalic = false;
        toast('Font imported');
        if (typeof onDone === 'function') onDone();
      } catch (_) {
        toast('Invalid font file');
      }
    };
    inp.click();
  }
  async function deleteCustomFont(id) {
    const old = customFonts.find(f => f.id === id);
    try {
      const db = await openFontDb();
      await new Promise((res, rej) => {
        const tx = db.transaction('fonts', 'readwrite');
        tx.objectStore('fonts').delete(id);
        tx.oncomplete = () => res();
        tx.onerror = () => rej(tx.error);
      });
    } catch (_) {}
    customFonts = customFonts.filter(f => f.id !== id);
    fontFavs = fontFavs.filter(x => x !== id);
    saveFontFavs();
    if (old && window.TFStorage && window.TFStorage.isNative && window.TFStorage.isNative()) {
      window.TFStorage.deleteAppFile('fonts', `${id}.${old.format || 'ttf'}`).catch(() => {});
      syncFontIndexToAppDir();
    }
  }

  function openFontPicker(onPick) {
    let host = document.getElementById('font-picker');
    if (!host) {
      host = document.createElement('div');
      host.id = 'font-picker';
      host.className = 'md md-top off';
      host.setAttribute('role', 'dialog');
      host.setAttribute('aria-modal', 'true');
      document.body.appendChild(host);
    }
    const draw = () => {
      const all = [...customFonts, ...BUILTIN_FONTS];
      const list = fontPickerTab === 'fav' ? all.filter(f => fontFavs.includes(f.id)) : all;
      const rows = list.length
        ? list.map(f => {
          const fam = f.custom ? `"${f.family}", sans-serif` : f.family;
          const styleStr = `font-family:${esc(fam)};font-weight:${f.bold ? 700 : 400};font-style:${f.italic ? 'italic' : 'normal'}`;
          const isFav = fontFavs.includes(f.id);
          return `<div class="fp-row">` +
            `<button type="button" class="fp-sel" data-fpsel="${esc(f.id)}">` +
              `<span class="fp-prev" style="${styleStr}">${esc(f.name)}</span>` +
              (f.custom ? `<small class="fp-tag">${esc((f.format || 'font').toUpperCase())}</small>` : '') +
            `</button>` +
            `<button type="button" class="fp-ic${isFav ? ' on' : ''}" data-fpfav="${esc(f.id)}" aria-label="${esc(_t('Favorite'))}">${isFav ? '★' : '☆'}</button>` +
            (f.custom ? `<button type="button" class="fp-ic del" data-fpdel="${esc(f.id)}" aria-label="${esc(_t('Delete'))}">×</button>` : '') +
          `</div>`;
        }).join('')
        : `<div class="fp-empty">${esc(_t('No favorite fonts yet'))}</div>`;

      host.innerHTML =
        `<div class="card card-fp">` +
          `<div class="mhead">` +
            `<h2>${esc(_t('Font Type'))}</h2>` +
            `<div class="fp-hacts">` +
              `<button type="button" class="fp-add" id="fp-import" title="${esc(_t('Import font (.ttf, .otf, .woff, .woff2)'))}">+</button>` +
              `<button type="button" class="ibtn sm" id="fp-x" aria-label="${esc(_t('Close'))}" data-ic="x"></button>` +
            `</div>` +
          `</div>` +
          `<div class="sp-seg fp-tabs">` +
            `<button type="button" data-fptab="all" class="${fontPickerTab === 'all' ? 'on' : ''}">${esc(_t('All'))}</button>` +
            `<button type="button" data-fptab="fav" class="${fontPickerTab === 'fav' ? 'on' : ''}">${esc(_t('Favorites'))}</button>` +
          `</div>` +
          `<div class="fp-list">${rows}</div>` +
        `</div>`;
      if (typeof renderIcons === 'function') renderIcons(host);
      host.classList.remove('off');
      host.onclick = e => { if (e.target === host) host.classList.add('off'); };
      document.getElementById('fp-x').onclick = () => host.classList.add('off');
      document.getElementById('fp-import').onclick = () => importFontFile(() => {
        draw();
        if (typeof onPick === 'function') onPick();
      });
      host.querySelectorAll('[data-fptab]').forEach(b => {
        b.onclick = () => { fontPickerTab = b.dataset.fptab; draw(); };
      });
      host.querySelectorAll('[data-fpfav]').forEach(b => {
        b.onclick = ev => {
          ev.stopPropagation();
          const id = b.dataset.fpfav;
          const idx = fontFavs.indexOf(id);
          if (idx >= 0) fontFavs.splice(idx, 1); else fontFavs.push(id);
          saveFontFavs();
          draw();
        };
      });
      host.querySelectorAll('[data-fpdel]').forEach(b => {
        b.onclick = async ev => {
          ev.stopPropagation();
          await deleteCustomFont(b.dataset.fpdel);
          draw();
        };
      });
      host.querySelectorAll('[data-fpsel]').forEach(b => {
        b.onclick = () => {
          const id = b.dataset.fpsel;
          const item = all.find(x => x.id === id);
          if (!item) return;
          ensureDrawingFont(item);
          state.textFont = item.custom ? `"${item.family}", sans-serif` : item.family;
          state.textFontLabel = item.name;
          state.textBold = !!item.bold;
          state.textItalic = !!item.italic;
          host.classList.add('off');
          if (typeof onPick === 'function') onPick();
        };
      });
    };
    draw();
  }

  let txtActiveText = '';
  let txtInfo = null;
  function renderTextToCtx(ctx, textStr, ptX, ptY, showBox = false) {
    if (!textStr) return;
    const sz = clamp(state.textSize || 48, 10, 300);
    const weight = state.textBold ? '700 ' : '';
    const ital = state.textItalic ? 'italic ' : '';
    const lsp = ((state.textLetterSp ?? 0) / 100) * sz * 0.35;
    const lh = sz * clamp((state.textLineH ?? 120) / 100, 0.5, 3.0);
    const isVert = state.textDir === 'v';
    const align = state.textAlign || 'center';
    const rawLines = textStr.split('\n');

    ctx.save();
    ctx.font = `${ital}${weight}${sz}px ${state.textFont}`;
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const measureSpaced = str => {
      if (!str) return 0;
      const chars = Array.from(str);
      let total = 0;
      for (let i = 0; i < chars.length; i++) {
        total += ctx.measureText(chars[i]).width + (i < chars.length - 1 ? lsp : 0);
      }
      return total;
    };

    let boxW = 0, boxH = 0;
    if (isVert) {
      const colStep = sz * clamp((state.textLineH ?? 120) / 100, 0.5, 3.0);
      const charStep = sz * 1.05 + lsp;
      const maxChars = Math.max(1, ...rawLines.map(ln => Array.from(ln).length));
      boxW = Math.max(sz, rawLines.length * colStep);
      boxH = Math.max(sz, maxChars * charStep);
    } else {
      const widths = rawLines.map(measureSpaced);
      boxW = Math.max(sz * 0.6, ...widths);
      boxH = Math.max(sz, rawLines.length * lh);
    }

    const padX = state.textBgPadX ?? 12;
    const padY = state.textBgPadY ?? 8;
    const fullW = boxW + padX * 2;
    const fullH = boxH + padY * 2;

    ctx.translate(ptX, ptY);
    if (state.textRot) ctx.rotate((state.textRot * Math.PI) / 180);
    ctx.scale(state.textFlipX || 1, state.textFlipY || 1);

    // Background fill box
    if (state.textBgCol && state.textBgCol !== 'transparent') {
      ctx.fillStyle = state.textBgCol;
      ctx.fillRect(-fullW / 2, -fullH / 2, fullW, fullH);
    }
    // Outer border box
    if ((state.textBorderW || 0) > 0) {
      ctx.strokeStyle = state.textBorderCol || '#000000';
      ctx.lineWidth = state.textBorderW;
      ctx.strokeRect(-fullW / 2, -fullH / 2, fullW, fullH);
    }

    const drawStr = (s, x, y, doStroke) => {
      if (Math.abs(lsp) < 0.05) {
        if (doStroke) ctx.strokeText(s, x, y);
        else ctx.fillText(s, x, y);
        return;
      }
      const chars = Array.from(s);
      let cx_ = x;
      const tw = measureSpaced(s);
      if (align === 'center') cx_ = x - tw / 2;
      else if (align === 'right') cx_ = x - tw;
      ctx.textAlign = 'left';
      for (let i = 0; i < chars.length; i++) {
        if (doStroke) ctx.strokeText(chars[i], cx_, y);
        else ctx.fillText(chars[i], cx_, y);
        cx_ += ctx.measureText(chars[i]).width + lsp;
      }
    };

    const sw = state.textStrokeW || 0;
    const drawPass = doStroke => {
      if (doStroke) {
        ctx.strokeStyle = state.textStrokeCol || '#ffffff';
        ctx.lineWidth = sw * 2;
      } else {
        ctx.fillStyle = state.color;
      }
      if (isVert) {
        const colStep = sz * clamp((state.textLineH ?? 120) / 100, 0.5, 3.0);
        const charStep = sz * 1.05 + lsp;
        ctx.textAlign = 'center';
        rawLines.forEach((ln, ci) => {
          const x = ((rawLines.length - 1) / 2 - ci) * colStep;
          const chars = Array.from(ln);
          const y0 = -((chars.length - 1) * charStep) / 2;
          chars.forEach((ch, ri) => {
            if (doStroke) ctx.strokeText(ch, x, y0 + ri * charStep);
            else ctx.fillText(ch, x, y0 + ri * charStep);
          });
        });
      } else {
        const y0 = -((rawLines.length - 1) * lh) / 2;
        const x = align === 'left' ? -boxW / 2 : align === 'right' ? boxW / 2 : 0;
        ctx.textAlign = align;
        rawLines.forEach((ln, i) => {
          if (Math.abs(lsp) >= 0.05) {
            drawStr(ln, x, y0 + i * lh, doStroke);
          } else {
            if (doStroke) ctx.strokeText(ln, x, y0 + i * lh);
            else ctx.fillText(ln, x, y0 + i * lh);
          }
        });
      }
    };
    if (sw > 0) drawPass(true);
    drawPass(false);

    if (showBox) {
      ctx.strokeStyle = '#ff3b30';
      ctx.lineWidth = Math.max(1.5, Math.min(W, H) / 480);
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(-fullW / 2, -fullH / 2, fullW, fullH);
      ctx.setLineDash([]);
    }
    ctx.restore();
    return { fullW, fullH, pad: Math.ceil((sw || 0) + (state.textBorderW || 0) / 2 + sz * 0.25 + 6) };
  }

  let txtEditIdx = -1;
  let txtHiddenLayer = null;
  function renderTextLivePreview() {
    if (!pendingTextPt || !drov || !dgx) return;
    if (!txtActiveText) { clearDrov(); return; }
    showDrov();
    dgx.setTransform(1, 0, 0, 1, 0, 0);
    dgx.clearRect(0, 0, W, H);
    dgx.save();
    renderTextToCtx(dgx, txtActiveText, pendingTextPt.x, pendingTextPt.y, true);
    dgx.restore();
  }

  function renderTextToStandaloneCanvas(textStr) {
    const measC = document.createElement('canvas');
    measC.width = 4; measC.height = 4;
    const savedRot = state.textRot, savedFx = state.textFlipX, savedFy = state.textFlipY;
    state.textRot = 0; state.textFlipX = 1; state.textFlipY = 1;
    const dims = renderTextToCtx(measC.getContext('2d'), textStr, 0, 0, false) || { fullW: 64, fullH: 64, pad: 12 };
    const cw = clamp(Math.ceil(dims.fullW + dims.pad * 2), 8, 4096);
    const ch = clamp(Math.ceil(dims.fullH + dims.pad * 2), 8, 4096);
    const out = document.createElement('canvas');
    out.width = cw; out.height = ch;
    renderTextToCtx(out.getContext('2d'), textStr, cw / 2, ch / 2, false);
    state.textRot = savedRot; state.textFlipX = savedFx; state.textFlipY = savedFy;
    const trimmed = trimCanvasAlpha(out, 2);
    if (trimmed) {
      try { out.width = 0; out.height = 0; } catch (_) {}
      return trimmed.canvas;
    }
    return out;
  }

  function snapshotTextMeta(val) {
    return {
      text: val,
      font: state.textFont || 'sans-serif',
      fontLabel: state.textFontLabel || '',
      size: clamp(state.textSize || 48, 10, 300),
      color: state.color || '#000000',
      bold: !!state.textBold,
      italic: !!state.textItalic,
      align: state.textAlign || 'center',
      dir: state.textDir === 'v' ? 'v' : 'h',
      strokeW: state.textStrokeW || 0,
      strokeCol: state.textStrokeCol || '#ffffff',
      borderW: state.textBorderW || 0,
      borderCol: state.textBorderCol || '#000000',
      bgCol: state.textBgCol || 'transparent',
      bgPadX: state.textBgPadX ?? 12,
      bgPadY: state.textBgPadY ?? 8,
      letterSp: state.textLetterSp ?? 0,
      lineH: state.textLineH ?? 120,
    };
  }

  function openTextModal(wx, wy, editIdx = -1) {
    if (txtHiddenLayer) { txtHiddenLayer.vis = 1; txtHiddenLayer = null; }
    txtEditIdx = editIdx >= 0 && layers[editIdx] && layers[editIdx].textMeta ? editIdx : -1;
    txtInfo = null;
    if (txtEditIdx >= 0) {
      const el = layers[txtEditIdx];
      const es = syms[el.s];
      const tm = el.textMeta;
      txtActiveText = tm.text || '';
      state.textFont = tm.font || state.textFont;
      state.textFontLabel = tm.fontLabel || state.textFontLabel;
      state.textSize = tm.size || 48;
      if (tm.color) state.color = tm.color;
      state.textBold = !!tm.bold;
      state.textItalic = !!tm.italic;
      state.textAlign = tm.align || 'center';
      state.textDir = tm.dir === 'v' ? 'v' : 'h';
      state.textStrokeW = tm.strokeW || 0;
      state.textStrokeCol = tm.strokeCol || '#ffffff';
      state.textBorderW = tm.borderW || 0;
      state.textBorderCol = tm.borderCol || '#000000';
      state.textBgCol = tm.bgCol || 'transparent';
      state.textBgPadX = tm.bgPadX ?? 12;
      state.textBgPadY = tm.bgPadY ?? 8;
      state.textLetterSp = tm.letterSp ?? 0;
      state.textLineH = tm.lineH ?? 120;
      const p0 = pose(el, t0());
      state.textRot = p0.r || 0;
      state.textFlipX = p0.sx < 0 ? -1 : 1;
      state.textFlipY = p0.sy < 0 ? -1 : 1;
      let cxW = W / 2, cyW = H / 2;
      if (es) {
        try {
          const cp = layerMat(el, t0()).transformPoint(new DOMPoint(es.w / 2, es.h / 2));
          cxW = cp.x; cyW = cp.y;
        } catch (_) {}
      }
      pendingTextPt = { x: Math.round(cxW), y: Math.round(cyW) };
      if (el.vis) { el.vis = 0; txtHiddenLayer = el; draw(true); }
    } else {
      pendingTextPt = { x: Math.round(isFinite(wx) ? wx : W / 2), y: Math.round(isFinite(wy) ? wy : H / 2) };
      txtActiveText = '';
      state.textRot = 0;
      state.textFlipX = 1;
      state.textFlipY = 1;
    }
    state.textTab = 'text';
    const host = document.getElementById('txtmd');
    if (!host) return;
    host.classList.add('txt-studio-host');

    const close = () => {
      host.classList.add('off');
      host.classList.remove('txt-studio-host');
      if (txtHiddenLayer) { txtHiddenLayer.vis = 1; txtHiddenLayer = null; }
      txtEditIdx = -1;
      pendingTextPt = null;
      txtInfo = null;
      clearDrov();
      draw(true);
    };
    const commit = () => {
      const val = (txtActiveText || '').trim();
      if (!val || !pendingTextPt) { close(); return; }
      const outC = renderTextToStandaloneCanvas(val);
      const meta = snapshotTextMeta(val);
      const shortName = val.replace(/\s+/g, ' ').slice(0, 26).trim() || _t('Text');
      if (txtHiddenLayer) { txtHiddenLayer.vis = 1; txtHiddenLayer = null; }
      if (txtEditIdx >= 0 && layers[txtEditIdx] && syms[layers[txtEditIdx].s]) {
        if (typeof snap === 'function') snap(0);
        const el = layers[txtEditIdx];
        const es = syms[el.s];
        outC._dirty = 1;
        es.fr = [outC];
        es.w = outC.width;
        es.h = outC.height;
        es.name = shortName;
        es.th = typeof makeMiniSymThumb === 'function' ? makeMiniSymThumb(outC) : '';
        if (!es.th) refreshSymThumb(es, outC);
        el.n = shortName;
        el.textMeta = meta;
        const fk0 = el.f[cur];
        if (fk0) {
          delete fk0.nk;
          fk0.r = _r2(state.textRot || 0);
          fk0.sx = _r2(Math.abs(fk0.sx == null ? 100 : fk0.sx) * (state.textFlipX || 1));
          fk0.sy = _r2(Math.abs(fk0.sy == null ? 100 : fk0.sy) * (state.textFlipY || 1));
          let px = pendingTextPt.x, py = pendingTextPt.y;
          const fld = el.folderId && typeof lfolders !== 'undefined'
            ? lfolders.find(q => q.id === el.folderId && typeof folderHasXform === 'function' && folderHasXform(q))
            : null;
          if (fld && typeof folderMat === 'function') {
            try { const lp0 = folderMat(fld, t0()).inverse().transformPoint(new DOMPoint(px, py)); px = lp0.x; py = lp0.y; } catch (_) {}
          }
          fk0.x = _r2(px); fk0.y = _r2(py);
        }
        sel = txtEditIdx;
        if (typeof selFolderId !== 'undefined') selFolderId = null;
        toast('Text updated');
      } else {
        if (typeof snap === 'function') snap(0);
        const folderId = (typeof selFolderId !== 'undefined' && selFolderId)
          ? selFolderId
          : ((layers[sel] && layers[sel].folderId) || '');
        spawnSymbolLayerAt(outC, shortName, pendingTextPt.x, pendingTextPt.y, {
          rot: state.textRot || 0,
          sx: 100,
          sy: 100,
          flipX: state.textFlipX || 1,
          flipY: state.textFlipY || 1,
          folderId,
          textMeta: meta,
        });
        toast('Text added');
      }
      txtEditIdx = -1;
      pendingTextPt = null;
      host.classList.add('off');
      host.classList.remove('txt-studio-host');
      clearDrov();
      if (typeof setRailTool === 'function') setRailTool('move'); else setTool(null);
      if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
      dirty++; scheduleSave();
      if (typeof window.sg === 'function') window.sg();
      ui();
    };

    const renderStudio = () => {
      const tab = state.textTab || 'text';
      const titleMap = { text: txtEditIdx >= 0 ? 'Edit text' : 'Text', size: 'Size', style: 'Style', bg: 'Background', spacing: 'Spacing', order: 'Order' };
      const sliderHtml = (id, lbl, val, min, max, step, suf) =>
        `<div class="tx-sl"><div class="sp-sl-head"><span>${esc(_t(lbl))}</span><small id="${id}-v">${val}${suf}</small></div>` +
        `<div class="sp-sl-row"><button type="button" class="sp-step" data-txstep="${id}:-${step}">−</button>` +
        `<input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">` +
        `<button type="button" class="sp-step" data-txstep="${id}:${step}">+</button></div></div>`;

      let body = '';
      if (tab === 'text') {
        body =
          `<textarea id="txt-inp" rows="2" placeholder="${esc(_t('Type text...'))}" maxlength="400">${esc(txtActiveText)}</textarea>` +
          `<div class="tx-pills tx-quick">` +
            `<button type="button" class="tx-pill" id="tx-fontbtn">${esc(state.textFontLabel || _t('Font Type'))}</button>` +
            `<button type="button" class="tx-pill tx-qcol" id="tx-col1" title="${esc(_t('Text color'))}"><i style="background:${esc(state.color)}"></i></button>` +
            `<button type="button" class="tx-pill${state.textBold ? ' on' : ''}" id="tx-bold" title="Bold"><b>B</b></button>` +
            `<button type="button" class="tx-pill${state.textItalic ? ' on' : ''}" id="tx-ital" title="Italic"><i>I</i></button>` +
            `<button type="button" class="tx-pill" id="tx-align">${esc(_t(state.textAlign === 'left' ? 'Left' : state.textAlign === 'right' ? 'Right' : 'Center'))}</button>` +
            `<button type="button" class="tx-pill${(state.textStrokeW || 0) > 0 ? ' on' : ''}" id="tx-outtog">${esc(_t('Outline'))}</button>` +
            `<button type="button" class="tx-pill" id="tx-dir">${esc(_t(state.textDir === 'v' ? 'Vertical' : 'Horizontal'))}</button>` +
          `</div>` +
          sliderHtml('tx-sz', 'Size', state.textSize, 10, 300, 1, 'px');
      } else if (tab === 'size') {
        body = sliderHtml('tx-sz', 'Size', state.textSize, 10, 300, 1, 'px') +
          sliderHtml('tx-rot', 'Rotation', state.textRot || 0, -180, 180, 1, '°');
      } else if (tab === 'style') {
        body =
          `<div class="tx-sw-row">` +
            `<button type="button" class="tx-sw-btn" id="tx-col1"><i style="background:${esc(state.color)}"></i><span>${esc(_t('Text color'))}</span></button>` +
            `<button type="button" class="tx-sw-btn" id="tx-colst"><i style="background:${esc(state.textStrokeCol)}"></i><span>${esc(_t('Stroke'))}</span></button>` +
            `<button type="button" class="tx-sw-btn" id="tx-colbd"><i style="background:${esc(state.textBorderCol)}"></i><span>${esc(_t('Border'))}</span></button>` +
          `</div>` +
          sliderHtml('tx-stw', 'Stroke width', state.textStrokeW || 0, 0, 30, 1, 'px') +
          sliderHtml('tx-bdw', 'Border width', state.textBorderW || 0, 0, 24, 1, 'px');
      } else if (tab === 'bg') {
        const bgIsTrans = !state.textBgCol || state.textBgCol === 'transparent';
        body =
          `<div class="tx-sw-row">` +
            `<button type="button" class="tx-sw-btn" id="tx-colbg"><i style="background:${bgIsTrans ? 'repeating-conic-gradient(#555 0 25%,#333 0 50%) 0/10px 10px' : esc(state.textBgCol)}"></i><span>${esc(_t('Background'))}</span></button>` +
            `<button type="button" class="tx-pill${bgIsTrans ? ' on' : ''}" id="tx-bgclr">${esc(_t('Transparent'))}</button>` +
          `</div>` +
          sliderHtml('tx-px', 'Horizontal padding', state.textBgPadX ?? 12, 0, 100, 1, 'px') +
          sliderHtml('tx-py', 'Vertical padding', state.textBgPadY ?? 8, 0, 100, 1, 'px');
      } else if (tab === 'spacing') {
        body =
          sliderHtml('tx-lsp', 'Letter spacing', state.textLetterSp ?? 0, -10, 300, 1, '%') +
          sliderHtml('tx-lh', 'Line height', state.textLineH ?? 120, 50, 300, 1, '%');
      } else if (tab === 'order') {
        body =
          `<div class="tx-order-grid">` +
            `<button type="button" class="tx-pill" id="tx-fh">${esc(_t('Flip Horizontal'))}</button>` +
            `<button type="button" class="tx-pill" id="tx-fv">${esc(_t('Flip Vertical'))}</button>` +
            `<button type="button" class="tx-pill" id="tx-up">${esc(_t('Bring Forward'))}</button>` +
            `<button type="button" class="tx-pill" id="tx-dn">${esc(_t('Send Backward'))}</button>` +
            `<button type="button" class="tx-pill del" id="tx-cancel">${esc(_t('Cancel'))}</button>` +
          `</div>`;
      }

      const tabs = [
        { id: 'text', lbl: 'Text', glyph: 'A' },
        { id: 'size', lbl: 'Size', glyph: 'AA' },
        { id: 'style', lbl: 'Style', glyph: '𝔸' },
        { id: 'bg', lbl: 'Background', glyph: '▣' },
        { id: 'spacing', lbl: 'Spacing', glyph: 'VA' },
        { id: 'order', lbl: 'Order', glyph: '⇅' },
      ];
      host.innerHTML =
        `<div class="tx-sheet">` +
          `<div class="tx-head">` +
            `<button type="button" class="tx-hbtn" id="txt-x" aria-label="${esc(_t('Close'))}">×</button>` +
            `<h3>${esc(_t(titleMap[tab] || 'Text'))}</h3>` +
            `<button type="button" class="tx-hbtn ok" id="txt-ok" aria-label="${esc(_t('Apply'))}">✓</button>` +
          `</div>` +
          `<div class="tx-body">${body}</div>` +
          `<div class="tx-tabs">` +
            tabs.map(tb =>
              `<button type="button" data-txtab="${tb.id}" class="${tab === tb.id ? 'on' : ''}">` +
                `<b>${tb.glyph}</b><span>${esc(_t(tb.lbl))}</span>` +
              `</button>`
            ).join('') +
          `</div>` +
        `</div>`;

      host.classList.remove('off');
      renderTextLivePreview();

      host.onclick = e => { if (e.target === host) return; };
      document.getElementById('txt-x').onclick = close;
      document.getElementById('txt-ok').onclick = commit;
      host.querySelectorAll('[data-txtab]').forEach(b => {
        b.onclick = () => { state.textTab = b.dataset.txtab; renderStudio(); };
      });

      const inp = document.getElementById('txt-inp');
      if (inp) {
        inp.oninput = () => { txtActiveText = inp.value; renderTextLivePreview(); };
        setTimeout(() => inp.focus(), 30);
      }
      const fb = document.getElementById('tx-fontbtn');
      if (fb) fb.onclick = () => openFontPicker(() => { renderStudio(); });
      const bb = document.getElementById('tx-bold');
      if (bb) bb.onclick = () => { state.textBold = !state.textBold; renderStudio(); };
      const ib = document.getElementById('tx-ital');
      if (ib) ib.onclick = () => { state.textItalic = !state.textItalic; renderStudio(); };
      const ob = document.getElementById('tx-outtog');
      if (ob) ob.onclick = () => {
        state.textStrokeW = (state.textStrokeW || 0) > 0 ? 0 : 4;
        if (!state.textStrokeCol) state.textStrokeCol = '#ffffff';
        renderStudio();
      };
      const ab = document.getElementById('tx-align');
      if (ab) ab.onclick = () => {
        state.textAlign = state.textAlign === 'left' ? 'center' : state.textAlign === 'center' ? 'right' : 'left';
        renderStudio();
      };
      const db = document.getElementById('tx-dir');
      if (db) db.onclick = () => { state.textDir = state.textDir === 'h' ? 'v' : 'h'; renderStudio(); };

      const bindTxRng = (id, key, suf) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.oninput = () => {
          state[key] = +el.value;
          const v = document.getElementById(id + '-v');
          if (v) v.textContent = `${state[key]}${suf}`;
          renderTextLivePreview();
        };
      };
      const mapKey = { 'tx-sz': ['textSize', 'px', 10, 300], 'tx-rot': ['textRot', '°', -180, 180], 'tx-stw': ['textStrokeW', 'px', 0, 30], 'tx-bdw': ['textBorderW', 'px', 0, 24], 'tx-px': ['textBgPadX', 'px', 0, 100], 'tx-py': ['textBgPadY', 'px', 0, 100], 'tx-lsp': ['textLetterSp', '%', -10, 300], 'tx-lh': ['textLineH', '%', 50, 300] };
      Object.entries(mapKey).forEach(([id, [k, suf]]) => bindTxRng(id, k, suf));
      host.querySelectorAll('[data-txstep]').forEach(b => {
        b.onclick = () => {
          const [id, dStr] = b.dataset.txstep.split(':');
          const m = mapKey[id];
          if (!m) return;
          state[m[0]] = clamp((state[m[0]] ?? m[2]) + (+dStr), m[2], m[3]);
          renderStudio();
        };
      });

      const pickCol = (cur, allowT, onApply) => {
        if (typeof window.openColorPicker !== 'function') return;
        window.openColorPicker({ color: cur === 'transparent' ? '#ffffff' : cur, allowTransparent: allowT, onApply });
      };
      const c1 = document.getElementById('tx-col1');
      if (c1) c1.onclick = () => pickCol(state.color, false, hex => { state.color = hex; syncRailUI(); renderStudio(); });
      const cst = document.getElementById('tx-colst');
      if (cst) cst.onclick = () => pickCol(state.textStrokeCol, false, hex => { state.textStrokeCol = hex; renderStudio(); });
      const cbd = document.getElementById('tx-colbd');
      if (cbd) cbd.onclick = () => pickCol(state.textBorderCol, false, hex => { state.textBorderCol = hex; renderStudio(); });
      const cbg = document.getElementById('tx-colbg');
      if (cbg) cbg.onclick = () => pickCol(state.textBgCol, true, hex => { state.textBgCol = hex; renderStudio(); });
      const bgc = document.getElementById('tx-bgclr');
      if (bgc) bgc.onclick = () => { state.textBgCol = 'transparent'; renderStudio(); };

      const fh = document.getElementById('tx-fh');
      if (fh) fh.onclick = () => { state.textFlipX = (state.textFlipX || 1) * -1; renderTextLivePreview(); };
      const fv = document.getElementById('tx-fv');
      if (fv) fv.onclick = () => { state.textFlipY = (state.textFlipY || 1) * -1; renderTextLivePreview(); };
      const up = document.getElementById('tx-up');
      if (up) up.onclick = () => {
        if (sel < layers.length - 1) {
          snap(0);
          const it = layers.splice(sel, 1)[0];
          layers.splice(sel + 1, 0, it);
          sel++; sg(); ui();
        }
      };
      const dn = document.getElementById('tx-dn');
      if (dn) dn.onclick = () => {
        if (sel > 0) {
          snap(0);
          const it = layers.splice(sel, 1)[0];
          layers.splice(sel - 1, 0, it);
          sel--; sg(); ui();
        }
      };
      const cancel = document.getElementById('tx-cancel');
      if (cancel) cancel.onclick = close;
    };

    renderStudio();
  }
  function editTextLayer(idx) {
    const target = idx != null ? idx : sel;
    if (target < 0 || !layers[target] || !layers[target].textMeta) return;
    openTextModal(W / 2, H / 2, target);
  }

  // ---- Magic Wand & Morphological Mask Expand/Contract ----
  function wandSelect(wx, wy) {
    const ix = Math.floor(wx), iy = Math.floor(wy);
    if (ix < 0 || iy < 0 || ix >= W || iy >= H) return;
    const srcC = document.createElement('canvas');
    srcC.width = W; srcC.height = H;
    const sg_ = srcC.getContext('2d', { willReadFrequently: true });
    const l = layers[sel];
    if (l && syms[l.s] && l.vis && fp(l, cur).v !== 0) {
      try { sg_.setTransform(layerMat(l, t0())); } catch (_) {}
      const s = syms[l.s];
      const cel = s.fr[clamp(fp(l, cur).sf ?? 0, 0, s.fr.length - 1)] || s.fr[0];
      if (cel) sg_.drawImage(cel, 0, 0);
      sg_.setTransform(1, 0, 0, 1, 0, 0);
    } else if (cv) {
      sg_.drawImage(cv, 0, 0, W, H);
    }
    let img;
    try { img = sg_.getImageData(0, 0, W, H); } catch (_) { srcC.width = 0; srcC.height = 0; return; }
    const d = img.data;
    const i0 = (iy * W + ix) * 4;
    const tr0 = d[i0], tg0 = d[i0 + 1], tb0 = d[i0 + 2], ta0 = d[i0 + 3];
    const tol = clamp(state.wandTol ?? 32, 0, 160) * 2.6;
    const match = i4 => Math.abs(d[i4] - tr0) + Math.abs(d[i4 + 1] - tg0) + Math.abs(d[i4 + 2] - tb0) + Math.abs(d[i4 + 3] - ta0) <= tol;
    const selBuf = new Uint8Array(W * H);
    const stack = new Int32Array(W * H * 2);
    let sp = 0;
    stack[sp++] = ix; stack[sp++] = iy;
    while (sp > 0) {
      const y = stack[--sp], x = stack[--sp];
      let lx = x;
      while (lx >= 0 && !selBuf[y * W + lx] && match((y * W + lx) * 4)) lx--;
      lx++;
      let rx = x;
      while (rx < W && !selBuf[y * W + rx] && match((y * W + rx) * 4)) rx++;
      rx--;
      let su = false, sd = false;
      for (let cx_ = lx; cx_ <= rx; cx_++) {
        selBuf[y * W + cx_] = 1;
        if (y > 0) {
          const ok = !selBuf[(y - 1) * W + cx_] && match(((y - 1) * W + cx_) * 4);
          if (!su && ok) { stack[sp++] = cx_; stack[sp++] = y - 1; su = true; }
          else if (su && !ok) su = false;
        }
        if (y < H - 1) {
          const ok = !selBuf[(y + 1) * W + cx_] && match(((y + 1) * W + cx_) * 4);
          if (!sd && ok) { stack[sp++] = cx_; stack[sp++] = y + 1; sd = true; }
          else if (sd && !ok) sd = false;
        }
      }
    }
    const mc = ensureMaskCanvas();
    const mg = mc.getContext('2d', { willReadFrequently: true });
    if (state.lassoMode === 'replace') mg.clearRect(0, 0, W, H);
    let mImg;
    try { mImg = mg.getImageData(0, 0, W, H); } catch (_) { srcC.width = 0; srcC.height = 0; return; }
    const md = mImg.data;
    const isSub = state.lassoMode === 'sub';
    for (let p = 0; p < W * H; p++) {
      if (!selBuf[p]) continue;
      const k = p * 4;
      if (isSub) { md[k + 3] = 0; }
      else { md[k] = 255; md[k + 1] = 255; md[k + 2] = 255; md[k + 3] = 255; }
    }
    mg.putImageData(mImg, 0, 0);
    srcC.width = 0; srcC.height = 0;
    maskPoly = null;
    hasMask = checkMaskNonEmpty();
    syncLassoBar();
    if (typeof window.renderLayersList === 'function') window.renderLayersList();
    if (hasMask) startAnts();
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }

  function expandContractMask(delta) {
    if (!hasMask || !maskCanvas) return;
    if (floatBuf) commitFloatBuf();
    const mg = maskCanvas.getContext('2d', { willReadFrequently: true });
    let img;
    try { img = mg.getImageData(0, 0, W, H); } catch (_) { return; }
    const d = img.data;
    const bin = new Uint8Array(W * H);
    for (let p = 0; p < W * H; p++) bin[p] = d[p * 4 + 3] > 127 ? 1 : 0;
    const dilate = delta > 0;
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const p = y * W + x;
        const n = bin[p - 1] + bin[p + 1] + bin[p - W] + bin[p + W];
        const k = p * 4;
        if (dilate && !bin[p] && n > 0) { d[k] = 255; d[k + 1] = 255; d[k + 2] = 255; d[k + 3] = 255; }
        else if (!dilate && bin[p] && n < 4) { d[k + 3] = 0; }
      }
    }
    mg.putImageData(img, 0, 0);
    maskPoly = null;
    hasMask = checkMaskNonEmpty();
    syncLassoBar();
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
    toast(dilate ? 'Selection expanded' : 'Selection contracted');
  }

  // ---- Pixel Lasso Floating Bar (selection & transform strip) ----
  function syncLassoBar() {
    const bar = document.getElementById('dlasso-bar');
    if (!bar) return;
    const show = cfg.drawMode !== 0 && (state.tool === 'dlasso' || hasMask || !!floatBuf) && !window.__SMM_VM;
    bar.classList.toggle('off', !show);
    if (!show) return;
    const hasSel = hasMask || !!floatBuf;
    const hasClip = !!(lassoClip && lassoClip.canvas);
    const sh = state.lassoShape || 'free';
    bar.innerHTML =
      `<button type="button" class="fbtn${sh === 'free' && !movingFloat ? ' on' : ''}" data-ds="free">${esc(_t('Lasso'))}</button>` +
      `<button type="button" class="fbtn${sh === 'rect' && !movingFloat ? ' on' : ''}" data-ds="rect">${esc(_t('Rect'))}</button>` +
      `<button type="button" class="fbtn${sh === 'ellipse' && !movingFloat ? ' on' : ''}" data-ds="ellipse">${esc(_t('Ellipse'))}</button>` +
      `<button type="button" class="fbtn${sh === 'wand' && !movingFloat ? ' on' : ''}" data-ds="wand">${esc(_t('Wand'))}</button>` +
      `<span class="dl-sep" aria-hidden="true"></span>` +
      `<button type="button" class="fbtn accent" data-dl="cut"${hasSel ? '' : ' disabled'}>${esc(_t('Cut'))}</button>` +
      `<button type="button" class="fbtn${state.lassoAutoCut ? ' on' : ''}" data-dl="autocut" title="${esc(_t('Auto-cut'))}">${esc(_t('Auto-cut'))}</button>` +
      `<button type="button" class="fbtn${movingFloat ? ' accent' : ''}" data-dl="move"${hasSel ? '' : ' disabled'}>${esc(_t(movingFloat ? 'Commit' : 'Move'))}</button>` +
      `<button type="button" class="fbtn" data-dl="copy"${hasSel ? '' : ' disabled'}>${esc(_t('Copy'))}</button>` +
      `<button type="button" class="fbtn" data-dl="paste"${hasClip ? '' : ' disabled'}>${esc(_t('Paste'))}</button>` +
      `<span class="dl-sep" aria-hidden="true"></span>` +
      `<button type="button" class="fbtn${state.lassoMode === 'replace' && !movingFloat ? ' on' : ''}" data-dl="replace">${esc(_t('New'))}</button>` +
      `<button type="button" class="fbtn${state.lassoMode === 'add' && !movingFloat ? ' on' : ''}" data-dl="add">${esc(_t('+ Add'))}</button>` +
      `<button type="button" class="fbtn${state.lassoMode === 'sub' && !movingFloat ? ' on' : ''}" data-dl="sub">${esc(_t('− Sub'))}</button>` +
      (floatBuf
        ? `<button type="button" class="fbtn" data-dl="fh">${esc(_t('Flip H'))}</button>` +
          `<button type="button" class="fbtn" data-dl="fv">${esc(_t('Flip V'))}</button>` +
          `<button type="button" class="fbtn" data-dl="r90">90°</button>`
        : `<button type="button" class="fbtn" data-dl="exp"${hasMask ? '' : ' disabled'} title="${esc(_t('Expand'))}">+1px</button>` +
          `<button type="button" class="fbtn" data-dl="con"${hasMask ? '' : ' disabled'} title="${esc(_t('Contract'))}">−1px</button>`) +
      `<button type="button" class="fbtn" data-dl="inv"${hasMask ? '' : ' disabled'}>${esc(_t('Invert'))}</button>` +
      `<button type="button" class="fbtn" data-dl="fill"${hasMask ? '' : ' disabled'}>${esc(_t('Fill'))}</button>` +
      `<button type="button" class="fbtn" data-dl="del"${hasSel ? '' : ' disabled'}>${esc(_t('Delete'))}</button>` +
      `<button type="button" class="fbtn accent" data-dl="done">${esc(_t('Done'))}</button>`;
  }

  function bindLassoBar() {
    const bar = document.getElementById('dlasso-bar');
    if (!bar || bar._bound) return;
    bar._bound = true;
    bar.onclick = e => {
      const sb = e.target.closest('[data-ds]');
      if (sb) {
        if (floatBuf) commitFloatBuf();
        movingFloat = false;
        state.lassoShape = sb.dataset.ds;
        syncLassoBar();
        syncSubBar();
        return;
      }
      const b = e.target.closest('[data-dl]');
      if (!b || b.disabled) return;
      const a = b.dataset.dl;
      if (a === 'replace' || a === 'add' || a === 'sub') {
        if (floatBuf) commitFloatBuf();
        movingFloat = false;
        state.lassoMode = a;
        syncLassoBar();
      } else if (a === 'autocut') {
        state.lassoAutoCut = !state.lassoAutoCut;
        syncLassoBar();
      } else if (a === 'move') {
        if (movingFloat) {
          commitFloatBuf();
          movingFloat = false;
        } else if (liftSelectionToFloat()) {
          movingFloat = true;
        }
        syncLassoBar();
      } else if (a === 'cut') {
        cutSelectionToNewSymbol();
      } else if (a === 'copy') {
        copySelectionToClip(false);
      } else if (a === 'paste') {
        pasteLassoClip();
      } else if (a === 'fh' && floatBuf) {
        floatBuf.flipX = (floatBuf.flipX || 1) * -1;
        renderFloatToDrov();
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      } else if (a === 'fv' && floatBuf) {
        floatBuf.flipY = (floatBuf.flipY || 1) * -1;
        renderFloatToDrov();
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      } else if (a === 'r90' && floatBuf) {
        floatBuf.rot = _r2(((floatBuf.rot || 0) + 90) % 360);
        renderFloatToDrov();
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      } else if (a === 'exp') {
        expandContractMask(1);
      } else if (a === 'con') {
        expandContractMask(-1);
      } else if (a === 'inv') {
        invertMask();
      } else if (a === 'fill') {
        fillMask();
      } else if (a === 'del') {
        if (floatBuf) {
          disposeFloatBuf();
          movingFloat = false;
          clearDrov();
          clearMask(false);
          finishRasterEdit();
          return;
        }
        if (!hasMask || !maskCanvas) return;
        const info = ensureEditableLayerForLasso(true);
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

  // ---- Contextual Sub-bar (#dsub) for Wand / Fill / Gradient / Shape ----
  function syncSubBar() {
    const bar = document.getElementById('dsub');
    if (!bar) return;
    const t = cfg.drawMode === 0 ? null : state.tool;
    if (t === 'dlasso' && state.lassoShape === 'wand') {
      bar.classList.remove('off');
      bar.innerHTML =
        `<label class="dsub-rng"><span>${esc(_t('Tolerance'))}</span><input type="range" id="ds-wtol" min="0" max="120" value="${state.wandTol}"><b>${state.wandTol}</b></label>`;
      document.getElementById('ds-wtol').oninput = e => { state.wandTol = +e.target.value; e.target.nextElementSibling.textContent = String(state.wandTol); };
    } else if (t === 'fill') {
      bar.classList.remove('off');
      bar.innerHTML =
        `<label class="dsub-rng"><span>${esc(_t('Strength'))}</span><input type="range" id="ds-ftol" min="0" max="100" value="${clamp(state.fillTol, 0, 100)}"><b>${clamp(state.fillTol, 0, 100)}%</b></label>` +
        `<button type="button" class="fbtn${state.fillContig ? ' on' : ''}" id="ds-fcon">${esc(_t('Continuous'))}</button>` +
        `<button type="button" class="fbtn${state.fillExpand > 0 ? ' on' : ''}" id="ds-fexp">${esc(_t('Expand'))}</button>` +
        `<button type="button" class="fbtn accent" id="ds-fcfg">${esc(_t('Settings'))}</button>`;
      document.getElementById('ds-ftol').oninput = e => { state.fillTol = +e.target.value; e.target.nextElementSibling.textContent = `${state.fillTol}%`; };
      document.getElementById('ds-fcon').onclick = () => { state.fillContig = !state.fillContig; syncSubBar(); };
      document.getElementById('ds-fexp').onclick = () => { state.fillExpand = state.fillExpand > 0 ? 0 : 1.5; syncSubBar(); };
      document.getElementById('ds-fcfg').onclick = () => openFillPanel();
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
    } else if (t === 'special') {
      const meta = getSpecialMeta();
      const isClone = /^clone_/.test(meta.id);
      bar.classList.remove('off');
      bar.innerHTML =
        `<button type="button" class="fbtn accent" id="ds-spmenu">${esc(_t(meta.label))}</button>` +
        (isClone
          ? `<button type="button" class="fbtn${state.specialPickSrc ? ' on' : ''}" id="ds-spsrc">${esc(_t('Set source'))}</button>`
          : '');
      document.getElementById('ds-spmenu').onclick = () => openSpecialPanel(false);
      const srcBtn = document.getElementById('ds-spsrc');
      if (srcBtn) srcBtn.onclick = () => { state.specialPickSrc = !state.specialPickSrc; syncSubBar(); if (state.specialPickSrc) toast('Tap canvas to set clone source'); };
    } else {
      bar.classList.add('off');
      bar.innerHTML = '';
    }
  }

  // ---- Special Pen Panel (#special-panel: 8 tools + Gradation Editor) ----
  function drawSpecialThumb(cvEl, id) {
    if (!cvEl) return;
    const w = cvEl.width, h = cvEl.height;
    const g = cvEl.getContext('2d');
    g.clearRect(0, 0, w, h);
    const sc = state.specialCfg;
    if (id === 'liquify') {
      g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ff6b6b'; g.lineWidth = 1.4;
      for (let x = 0; x <= w; x += 18) {
        g.beginPath();
        for (let y = 0; y <= h; y += 3) {
          const wx = x + Math.sin(y * 0.14 + x * 0.04) * 5;
          if (y === 0) g.moveTo(wx, y); else g.lineTo(wx, y);
        }
        g.stroke();
      }
      for (let y = 0; y <= h; y += 16) {
        g.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const wy = y + Math.cos(x * 0.08) * 3;
          if (x === 0) g.moveTo(x, wy); else g.lineTo(x, wy);
        }
        g.stroke();
      }
    } else if (id === 'lasso_fill' || id === 'lasso_erase') {
      g.fillStyle = id === 'lasso_erase' ? '#ff7c7c' : '#fff'; g.fillRect(0, 0, w, h);
      g.fillStyle = id === 'lasso_erase' ? 'rgba(255,255,255,0.65)' : 'rgba(255,124,124,0.45)';
      g.beginPath(); g.moveTo(0, h * 0.55);
      for (let x = 0; x <= w; x += 4) g.lineTo(x, h * 0.52 - Math.sin(x * 0.028) * h * 0.34);
      g.lineTo(w, h * 0.55); g.closePath(); g.fill();
      // Star badge
      const cx_ = w - 34, cy_ = h * 0.52, r1 = 15, r2 = 6;
      g.fillStyle = id === 'lasso_erase' ? 'rgba(255,255,255,0.85)' : 'rgba(255,124,124,0.75)';
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? r1 : r2;
        const px = cx_ + Math.cos(a) * r, py = cy_ + Math.sin(a) * r;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.closePath(); g.fill();
    } else if (id === 'clone_rel' || id === 'clone_fix' || id === 'clone_move') {
      g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,107,107,0.85)';
      g.lineWidth = 9; g.lineCap = 'round';
      g.beginPath();
      g.moveTo(16, h * 0.55);
      g.bezierCurveTo(w * 0.33, h * 0.16, w * 0.62, h * 0.85, w - 36, h * 0.42);
      g.stroke();
    } else if (id === 'grad_lin') {
      renderSpecialGradient(g, 'grad_lin', 0, 0, w, 0, w, h);
    } else if (id === 'grad_rad') {
      renderSpecialGradient(g, 'grad_rad', w * 0.5, h * 0.5, w * 0.68, h * 0.5, w, h);
    }
  }
  function openSpecialPanel(openEdit = false) {
    if (cfg.drawMode === 0) return;
    state.specialPanelOpen = true;
    state.specialPanelView = openEdit ? 'edit' : 'list';
    renderSpecialPanel();
  }
  function setSpecialPanelOpen(on) {
    state.specialPanelOpen = !!on;
    const host = document.getElementById('special-panel');
    if (!host) return;
    if (!on) { host.classList.add('off'); return; }
    renderSpecialPanel();
  }
  // ---- Fill Bucket Advanced Settings Sheet (#fill-panel) ----
  function openFillPanel() {
    let host = document.getElementById('fill-panel');
    if (!host) {
      host = document.createElement('div');
      host.id = 'fill-panel';
      host.className = 'sp-bg off';
      host.setAttribute('role', 'dialog');
      host.setAttribute('aria-modal', 'true');
      document.body.appendChild(host);
    }
    state.fillPanelOpen = true;
    const render = () => {
      host.innerHTML =
        `<div class="sp-sheet fill-sheet">` +
          `<div class="sp-head">` +
            `<h2>${esc(_t('Paint Bucket'))}</h2>` +
            `<button type="button" class="tx-hbtn ok" id="fp-ok" aria-label="${esc(_t('Done'))}">✓</button>` +
          `</div>` +
          `<div class="sp-edit">` +
            `<div class="sp-sec-lbl">${esc(_t('Boundary'))}</div>` +
            `<div class="sp-seg">` +
              `<button type="button" data-fb="opacity" class="${state.fillBound === 'opacity' ? 'on' : ''}">${esc(_t('Opacity'))}</button>` +
              `<button type="button" data-fb="color" class="${state.fillBound === 'color' ? 'on' : ''}">${esc(_t('Color'))}</button>` +
            `</div>` +
            `<div><div class="sp-sl-head"><span>${esc(_t('Strength'))}</span><small id="fb-tol-v">${clamp(state.fillTol, 0, 100)}%</small></div>` +
              `<div class="sp-sl-row"><button type="button" class="sp-step" data-fstep="tol:-5">−</button>` +
              `<input type="range" id="fb-tol" min="0" max="100" value="${clamp(state.fillTol, 0, 100)}">` +
              `<button type="button" class="sp-step" data-fstep="tol:5">+</button></div></div>` +
            `<label class="fp-sw-row"><span>${esc(_t('Unpainted recognition'))}</span><input type="checkbox" class="sw" id="fb-unp"${state.fillUnpainted ? ' checked' : ''}></label>` +
            `<div><div class="sp-sl-head"><span>${esc(_t('Expansion'))}</span><small id="fb-exp-v">${state.fillExpand.toFixed(1)}</small></div>` +
              `<div class="sp-sl-row"><button type="button" class="sp-step" data-fstep="exp:-0.5">−</button>` +
              `<input type="range" id="fb-exp" min="0" max="6" step="0.5" value="${state.fillExpand}">` +
              `<button type="button" class="sp-step" data-fstep="exp:0.5">+</button></div></div>` +
            `<label class="fp-sw-row"><span>${esc(_t('Gap recognition'))}</span><input type="checkbox" class="sw" id="fb-gap"${state.fillGap ? ' checked' : ''}></label>` +
            `<label class="fp-sw-row"><span>${esc(_t('Continuous fill'))}</span><input type="checkbox" class="sw" id="fb-con"${state.fillContig ? ' checked' : ''}></label>` +
            `<label class="fp-sw-row"><span>${esc(_t('Under line'))}</span><input type="checkbox" class="sw" id="fb-und"${state.fillUnderLine ? ' checked' : ''}></label>` +
            `<div class="sp-sec-lbl">${esc(_t('Reference layer'))}</div>` +
            `<div class="sp-seg">` +
              `<button type="button" data-fref="layer" class="${state.fillRef === 'layer' ? 'on' : ''}">${esc(_t('Current Layer'))}</button>` +
              `<button type="button" data-fref="canvas" class="${state.fillRef === 'canvas' ? 'on' : ''}">${esc(_t('Canvas'))}</button>` +
            `</div>` +
            `<button type="button" class="sp-reset" id="fb-rst">${esc(_t('Reset'))}</button>` +
          `</div>` +
        `</div>`;
      host.classList.remove('off');
      host.onclick = e => { if (e.target === host) { state.fillPanelOpen = false; host.classList.add('off'); } };
      document.getElementById('fp-ok').onclick = () => { state.fillPanelOpen = false; host.classList.add('off'); syncSubBar(); };
      host.querySelectorAll('[data-fb]').forEach(b => { b.onclick = () => { state.fillBound = b.dataset.fb; render(); }; });
      host.querySelectorAll('[data-fref]').forEach(b => { b.onclick = () => { state.fillRef = b.dataset.fref; render(); }; });
      const tol = document.getElementById('fb-tol');
      tol.oninput = () => { state.fillTol = +tol.value; document.getElementById('fb-tol-v').textContent = `${state.fillTol}%`; syncSubBar(); };
      const exp = document.getElementById('fb-exp');
      exp.oninput = () => { state.fillExpand = +exp.value; document.getElementById('fb-exp-v').textContent = state.fillExpand.toFixed(1); syncSubBar(); };
      host.querySelectorAll('[data-fstep]').forEach(b => {
        b.onclick = () => {
          const [k, ds] = b.dataset.fstep.split(':');
          if (k === 'tol') state.fillTol = clamp(state.fillTol + (+ds), 0, 100);
          else state.fillExpand = clamp(Math.round((state.fillExpand + (+ds)) * 2) / 2, 0, 6);
          syncSubBar(); render();
        };
      });
      document.getElementById('fb-unp').onchange = e => { state.fillUnpainted = e.target.checked; };
      document.getElementById('fb-gap').onchange = e => { state.fillGap = e.target.checked; };
      document.getElementById('fb-con').onchange = e => { state.fillContig = e.target.checked; syncSubBar(); };
      document.getElementById('fb-und').onchange = e => { state.fillUnderLine = e.target.checked; };
      document.getElementById('fb-rst').onclick = () => {
        state.fillBound = 'color'; state.fillTol = 32; state.fillExpand = 1;
        state.fillUnpainted = false; state.fillGap = false; state.fillContig = true;
        state.fillUnderLine = false; state.fillRef = 'layer';
        syncSubBar(); render();
      };
    };
    render();
  }

  function renderSpecialPanel() {
    const host = document.getElementById('special-panel');
    if (!host) return;
    host.classList.toggle('off', !state.specialPanelOpen);
    if (!state.specialPanelOpen) return;
    const st = state.specialTool || 'grad_lin';
    const meta = getSpecialMeta(st);
    const sc = state.specialCfg;
    const isGrad = st === 'grad_lin' || st === 'grad_rad';
    const isLiq = st === 'liquify';
    const isClone = /^clone_/.test(st);
    const isLassoSp = st === 'lasso_fill' || st === 'lasso_erase';

    // Footer sliders depend on active tool
    let footHtml = '';
    if (isGrad) {
      footHtml =
        `<div><div class="sp-sl-head"><span>${esc(_t('Midpoint'))}</span><small id="sp-mid-v">${sc.gradMid}%</small></div>` +
        `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="gradMid:-5">−</button>` +
        `<input type="range" id="sp-mid" min="5" max="95" value="${sc.gradMid}">` +
        `<button type="button" class="sp-step" data-spstep="gradMid:5">+</button></div></div>` +
        `<div><div class="sp-sl-head"><span>${esc(_t('Contrast'))}</span><small id="sp-ctr-v">${sc.gradContrast}%</small></div>` +
        `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="gradContrast:-5">−</button>` +
        `<input type="range" id="sp-ctr" min="0" max="100" value="${sc.gradContrast}">` +
        `<button type="button" class="sp-step" data-spstep="gradContrast:5">+</button></div></div>`;
    } else if (isLiq) {
      const lm = sc.liquifyMode || 'push';
      const lmodes = [
        { id: 'push', lbl: 'Push', g: '☽' },
        { id: 'pinch', lbl: 'Pinch', g: '⋈' },
        { id: 'expand', lbl: 'Expand', g: '✦' },
        { id: 'swirl', lbl: 'Swirl', g: '∿' },
        { id: 'restore', lbl: 'Restore', g: '⌫' },
      ];
      footHtml =
        `<div><div class="sp-sec-lbl">${esc(_t('Liquify type'))}</div>` +
        `<div class="sp-liq-bar">` +
        lmodes.map(m => `<button type="button" data-lqm="${m.id}" class="${lm === m.id ? 'on' : ''}" title="${esc(_t(m.lbl))}">${m.g}</button>`).join('') +
        `</div></div>` +
        `<div><div class="sp-sl-head"><span>${esc(_t('Size'))}</span><small id="sp-lqs-v">${sc.liquifySize}px</small></div>` +
        `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="liquifySize:-4">−</button>` +
        `<input type="range" id="sp-lqs" min="10" max="160" value="${sc.liquifySize}">` +
        `<button type="button" class="sp-step" data-spstep="liquifySize:4">+</button></div></div>`;
    } else if (isClone) {
      footHtml =
        `<div><div class="sp-sl-head"><span>${esc(_t('Size'))}</span><small id="sp-cls-v">${sc.cloneSize}px</small></div>` +
        `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="cloneSize:-4">−</button>` +
        `<input type="range" id="sp-cls" min="6" max="160" value="${sc.cloneSize}">` +
        `<button type="button" class="sp-step" data-spstep="cloneSize:4">+</button></div></div>` +
        `<div><div class="sp-sl-head"><span>${esc(_t('Opacity'))}</span><small id="sp-clo-v">${sc.cloneOp}%</small></div>` +
        `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="cloneOp:-5">−</button>` +
        `<input type="range" id="sp-clo" min="5" max="100" value="${sc.cloneOp}">` +
        `<button type="button" class="sp-step" data-spstep="cloneOp:5">+</button></div></div>`;
    } else if (isLassoSp) {
      const k = st === 'lasso_erase' ? 'lassoEraseOp' : 'lassoFillOp';
      footHtml =
        `<div><div class="sp-sl-head"><span>${esc(_t('Opacity'))}</span><small id="sp-lo-v">${sc[k]}%</small></div>` +
        `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="${k}:-5">−</button>` +
        `<input type="range" id="sp-lo" min="5" max="100" value="${sc[k]}">` +
        `<button type="button" class="sp-step" data-spstep="${k}:5">+</button></div></div>`;
    }

    let bodyHtml = '';
    if (state.specialPanelView === 'edit') {
      if (isGrad) {
        const stopsHtml = sc.gradStops.map((s, idx) =>
          `<button type="button" class="sp-stop${state.specialSelStop === idx ? ' on' : ''}" data-spst="${idx}" style="left:${clamp(s.pos, 0, 1) * 100}%;background:${esc(s.color)}" aria-label="Color stop ${idx + 1}"></button>`
        ).join('');
        let popHtml = '';
        if (sc.gradPop === 'presets') {
          const tab = sc.gradPresetTab || 'basic';
          const list = tab === 'fav' ? gradFavs : GRAD_PRESETS;
          const items = list.length
            ? list.map((gp, gi) =>
              `<div class="sp-gp-row">` +
                `<button type="button" class="sp-gp-btn" data-gapply="${esc(gp.id)}" style="background:${esc(buildSpecialCssGrad(sc, gp.stops))}"><span>${esc(_t(gp.name))}</span></button>` +
                (tab === 'fav' ? `<button type="button" class="sp-gp-del" data-gdel="${gi}" aria-label="${esc(_t('Delete'))}">×</button>` : '') +
              `</div>`
            ).join('')
            : `<div class="fp-empty">${esc(_t('No favorite gradients yet'))}</div>`;
          popHtml =
            `<div class="sp-pop">` +
              `<div class="sp-seg">` +
                `<button type="button" data-gptab="basic" class="${tab === 'basic' ? 'on' : ''}">${esc(_t('Basic'))}</button>` +
                `<button type="button" data-gptab="fav" class="${tab === 'fav' ? 'on' : ''}">${esc(_t('Favorites'))}</button>` +
              `</div>` +
              `<div class="sp-gp-list">${items}</div>` +
              `<button type="button" class="sp-reset sm" id="sp-gsave">★ ${esc(_t('Save to favorites'))}</button>` +
            `</div>`;
        } else if (sc.gradPop === 'curve') {
          popHtml =
            `<div class="sp-pop">` +
              `<div class="sp-sec-lbl">${esc(_t('Interpolation'))}</div>` +
              `<div class="sp-seg3">` +
                `<button type="button" data-gcv="linear" class="${sc.gradCurve === 'linear' ? 'on' : ''}">${esc(_t('Linear'))}</button>` +
                `<button type="button" data-gcv="bezier" class="${sc.gradCurve === 'bezier' ? 'on' : ''}">${esc(_t('Bezier'))}</button>` +
                `<button type="button" data-gcv="step" class="${sc.gradCurve === 'step' ? 'on' : ''}">${esc(_t('Step'))}</button>` +
              `</div>` +
            `</div>`;
        }
        bodyHtml =
          `<div class="sp-edit">` +
            `<div class="sp-sec-lbl">${esc(_t('Gradation'))}</div>` +
            `<div class="sp-grad-tools">` +
              `<button type="button" class="sp-grad-sel" id="sp-gpick" title="${esc(_t('Presets'))}"><canvas id="sp-gmini" width="180" height="36"></canvas><span>▾</span></button>` +
              `<button type="button" class="sp-gbtn" id="sp-gcol" title="${esc(_t('Stop color'))}" data-ic="palette"></button>` +
              `<button type="button" class="sp-gbtn" id="sp-gio" title="${esc(_t('Import / Export gradient'))}">↑</button>` +
              `<button type="button" class="sp-gbtn${sc.gradPop === 'curve' ? ' on' : ''}" id="sp-gcurve" title="${esc(_t('Interpolation'))}">∠</button>` +
              `<button type="button" class="sp-gbtn" id="sp-grev" title="${esc(_t('Reverse'))}" data-ic="swap"></button>` +
              `<button type="button" class="sp-gbtn" id="sp-gdel" title="${esc(_t('Delete stop'))}" data-ic="trash"></button>` +
            `</div>` +
            popHtml +
            `<div class="sp-stop-track" id="sp-track" style="background:${esc(buildSpecialCssGrad(sc))}">${stopsHtml}</div>` +
            `<div class="sp-field"><span class="sp-sec-lbl">${esc(_t('Extend method'))}</span>` +
              `<select id="sp-ext">` +
                `<option value="clamp"${sc.gradExtend === 'clamp' ? ' selected' : ''}>${esc(_t('Clamp'))}</option>` +
                `<option value="repeat"${sc.gradExtend === 'repeat' ? ' selected' : ''}>${esc(_t('Repeat'))}</option>` +
                `<option value="reflect"${sc.gradExtend === 'reflect' ? ' selected' : ''}>${esc(_t('Reflect'))}</option>` +
                `<option value="none"${sc.gradExtend === 'none' ? ' selected' : ''}>${esc(_t('None'))}</option>` +
              `</select></div>` +
            `<div class="sp-sec-lbl">${esc(_t('Draw mode'))}</div>` +
            `<div class="sp-seg">` +
              `<button type="button" data-spgm="add" class="${sc.gradMode === 'add' ? 'on' : ''}">${esc(_t('Add'))}</button>` +
              `<button type="button" data-spgm="overwrite" class="${sc.gradMode === 'overwrite' ? 'on' : ''}">${esc(_t('Overwrite'))}</button>` +
            `</div>` +
            `<div class="sp-btn-row">` +
              `<button type="button" class="sp-reset" id="sp-gexp">${esc(_t('Export .toonpack'))}</button>` +
              `<button type="button" class="sp-reset" id="sp-grst">${esc(_t('Reset'))}</button>` +
            `</div>` +
          `</div>`;
      } else if (isLiq) {
        bodyHtml =
          `<div class="sp-edit">` +
            `<div><div class="sp-sl-head"><span>${esc(_t('Strength'))}</span><small id="sp-lqk-v">${sc.liquifyStrength}%</small></div>` +
            `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="liquifyStrength:-5">−</button>` +
            `<input type="range" id="sp-lqk" min="5" max="100" value="${sc.liquifyStrength}">` +
            `<button type="button" class="sp-step" data-spstep="liquifyStrength:5">+</button></div></div>` +
            `<div class="sp-clone-hint">${esc(_t('Push drags pixels, Pinch shrinks, Expand bloats, Swirl twists, and Restore blends back to the original stroke start.'))}</div>` +
            `<button type="button" class="sp-reset" id="sp-lqrst">${esc(_t('Reset'))}</button>` +
          `</div>`;
      } else if (isLassoSp) {
        bodyHtml =
          `<div class="sp-edit">` +
            `<div class="sp-sec-lbl">${esc(_t('Fill mode'))}</div>` +
            `<div class="sp-seg3">` +
              `<button type="button" data-lfm="overlap" class="${sc.lassoFillMode === 'overlap' ? 'on' : ''}">${esc(_t('Overlap'))}</button>` +
              `<button type="button" data-lfm="saturate" class="${sc.lassoFillMode === 'saturate' ? 'on' : ''}">${esc(_t('Saturate'))}</button>` +
              `<button type="button" data-lfm="exclude" class="${sc.lassoFillMode === 'exclude' ? 'on' : ''}">${esc(_t('Exclude'))}</button>` +
            `</div>` +
            `<label class="fp-sw-row"><span>${esc(_t('Anti-aliasing'))}</span><input type="checkbox" class="sw" id="sp-laa"${sc.lassoAA !== false ? ' checked' : ''}></label>` +
            `<button type="button" class="sp-reset" id="sp-lrst">${esc(_t('Reset'))}</button>` +
          `</div>`;
      } else if (isClone) {
        bodyHtml =
          `<div class="sp-edit">` +
            `<button type="button" class="sp-reset" id="sp-picksrc">${esc(_t('Pick clone source'))}</button>` +
            `<div class="sp-sec-lbl">${esc(_t('Tip pattern'))}</div>` +
            `<div class="sp-seg3">` +
              `<button type="button" data-cltip="soft" class="${sc.cloneTip === 'soft' ? 'on' : ''}">${esc(_t('Soft'))}</button>` +
              `<button type="button" data-cltip="hard" class="${sc.cloneTip === 'hard' ? 'on' : ''}">${esc(_t('Hard'))}</button>` +
              `<button type="button" data-cltip="square" class="${sc.cloneTip === 'square' ? 'on' : ''}">${esc(_t('Square'))}</button>` +
            `</div>` +
            `<div><div class="sp-sl-head"><span>${esc(_t('Softness'))}</span><small id="sp-clsf-v">${sc.cloneSoft}%</small></div>` +
            `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="cloneSoft:-5">−</button>` +
            `<input type="range" id="sp-clsf" min="0" max="100" value="${sc.cloneSoft}">` +
            `<button type="button" class="sp-step" data-spstep="cloneSoft:5">+</button></div></div>` +
            `<div><div class="sp-sl-head"><span>${esc(_t('Spacing'))}</span><small id="sp-clsp-v">${sc.cloneSpacing}%</small></div>` +
            `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="cloneSpacing:-5">−</button>` +
            `<input type="range" id="sp-clsp" min="5" max="100" value="${sc.cloneSpacing}">` +
            `<button type="button" class="sp-step" data-spstep="cloneSpacing:5">+</button></div></div>` +
            `<div><div class="sp-sl-head"><span>${esc(_t('Copy scale'))}</span><small id="sp-clsc-v">${sc.cloneScale}%</small></div>` +
            `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="cloneScale:-10">−</button>` +
            `<input type="range" id="sp-clsc" min="10" max="300" value="${sc.cloneScale}">` +
            `<button type="button" class="sp-step" data-spstep="cloneScale:10">+</button></div></div>` +
            `<div><div class="sp-sl-head"><span>${esc(_t('Copy angle'))}</span><small id="sp-clan-v">${sc.cloneAngle}°</small></div>` +
            `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="cloneAngle:-15">−</button>` +
            `<input type="range" id="sp-clan" min="-180" max="180" value="${sc.cloneAngle}">` +
            `<button type="button" class="sp-step" data-spstep="cloneAngle:15">+</button></div></div>` +
            `<div><div class="sp-sl-head"><span>${esc(_t('Pattern angle'))}</span><small id="sp-clta-v">${sc.cloneTipAngle}°</small></div>` +
            `<div class="sp-sl-row"><button type="button" class="sp-step" data-spstep="cloneTipAngle:-15">−</button>` +
            `<input type="range" id="sp-clta" min="-180" max="180" value="${sc.cloneTipAngle}">` +
            `<button type="button" class="sp-step" data-spstep="cloneTipAngle:15">+</button></div></div>` +
            `<div class="sp-sec-lbl">${esc(_t('Reference layer'))}</div>` +
            `<div class="sp-seg">` +
              `<button type="button" data-clref="layer" class="${sc.cloneRef === 'layer' ? 'on' : ''}">${esc(_t('Current Layer'))}</button>` +
              `<button type="button" data-clref="canvas" class="${sc.cloneRef === 'canvas' ? 'on' : ''}">${esc(_t('Canvas'))}</button>` +
            `</div>` +
            `<button type="button" class="sp-reset" id="sp-clrst">${esc(_t('Reset'))}</button>` +
          `</div>`;
      }
    } else {
      bodyHtml =
        `<div class="sp-list">` +
        SPECIAL_TOOLS.map(item => {
          const val = item.valKey ? item.fmt(sc[item.valKey]) : '';
          return `<div class="sp-row${item.id === st ? ' on' : ''}" data-spid="${item.id}">` +
            `<button type="button" class="sp-row-main" data-spsel="${item.id}">` +
              `<canvas width="320" height="52" data-spcv="${item.id}"></canvas>` +
              `<span class="sp-row-name">${esc(_t(item.label))}</span>` +
              (val ? `<span class="sp-row-val">${esc(val)}</span>` : '') +
            `</button>` +
            `<button type="button" class="sp-row-cfg" data-spcfg="${item.id}" aria-label="${esc(_t('Settings'))}"><span>&gt;</span></button>` +
          `</div>`;
        }).join('') +
        `</div>`;
    }

    host.innerHTML =
      `<div class="sp-sheet">` +
        `<div class="sp-head">` +
          (state.specialPanelView === 'edit'
            ? `<button type="button" class="sp-back" id="sp-back" aria-label="${esc(_t('Back'))}">&lt;</button>`
            : '') +
          `<h2>${esc(_t('Special Pen'))} (8)</h2>` +
          `<button type="button" class="ibtn sm" id="sp-x" aria-label="${esc(_t('Close'))}" data-ic="x"></button>` +
        `</div>` +
        `<div class="sp-banner"><canvas id="sp-ban-cv" width="380" height="66"></canvas><span class="sp-banner-lbl">${esc(_t(meta.label))}</span></div>` +
        bodyHtml +
        `<div class="sp-foot">${footHtml}</div>` +
      `</div>`;

    if (typeof renderIcons === 'function') renderIcons(host);
    const refreshSpPreviews = () => {
      drawSpecialThumb(document.getElementById('sp-ban-cv'), st);
      drawSpecialThumb(document.getElementById('sp-gmini'), st);
      const trk = document.getElementById('sp-track');
      if (trk) trk.style.background = buildSpecialCssGrad(sc);
      host.querySelectorAll('canvas[data-spcv]').forEach(c => drawSpecialThumb(c, c.dataset.spcv));
    };
    refreshSpPreviews();

    host.onclick = e => { if (e.target === host) setSpecialPanelOpen(false); };
    const closeBtn = document.getElementById('sp-x');
    if (closeBtn) closeBtn.onclick = () => setSpecialPanelOpen(false);
    const backBtn = document.getElementById('sp-back');
    if (backBtn) backBtn.onclick = () => { state.specialPanelView = 'list'; sc.gradPop = null; renderSpecialPanel(); };

    host.querySelectorAll('[data-spsel]').forEach(b => {
      b.onclick = () => { state.specialTool = b.dataset.spsel; state.specialPickSrc = false; sc.gradPop = null; syncSubBar(); renderSpecialPanel(); };
    });
    host.querySelectorAll('[data-spcfg]').forEach(b => {
      b.onclick = () => { state.specialTool = b.dataset.spcfg; state.specialPanelView = 'edit'; sc.gradPop = null; syncSubBar(); renderSpecialPanel(); };
    });
    host.querySelectorAll('[data-lqm]').forEach(b => {
      b.onclick = () => { sc.liquifyMode = b.dataset.lqm; renderSpecialPanel(); };
    });
    host.querySelectorAll('[data-lfm]').forEach(b => {
      b.onclick = () => { sc.lassoFillMode = b.dataset.lfm; renderSpecialPanel(); };
    });
    const laa = document.getElementById('sp-laa');
    if (laa) laa.onchange = () => { sc.lassoAA = laa.checked; };
    host.querySelectorAll('[data-cltip]').forEach(b => {
      b.onclick = () => { sc.cloneTip = b.dataset.cltip; renderSpecialPanel(); };
    });
    host.querySelectorAll('[data-clref]').forEach(b => {
      b.onclick = () => { sc.cloneRef = b.dataset.clref; renderSpecialPanel(); };
    });

    host.querySelectorAll('[data-spstep]').forEach(b => {
      b.onclick = () => {
        const [key, deltaStr] = b.dataset.spstep.split(':');
        const delta = +deltaStr;
        const bounds = {
          gradMid: [5, 95], gradContrast: [0, 100],
          liquifySize: [10, 160], liquifyStrength: [5, 100],
          cloneSize: [6, 160], cloneOp: [5, 100], cloneSoft: [0, 100],
          cloneSpacing: [5, 100], cloneScale: [10, 300], cloneAngle: [-180, 180], cloneTipAngle: [-180, 180],
          lassoFillOp: [5, 100], lassoEraseOp: [5, 100],
        };
        const [mn, mx] = bounds[key] || [0, 100];
        sc[key] = clamp((sc[key] ?? mn) + delta, mn, mx);
        renderSpecialPanel();
      };
    });
    const bindRng = (id, key, lblId, suf) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.oninput = () => {
        sc[key] = +el.value;
        const lb = document.getElementById(lblId);
        if (lb) lb.textContent = `${sc[key]}${suf}`;
        refreshSpPreviews();
      };
    };
    bindRng('sp-mid', 'gradMid', 'sp-mid-v', '%');
    bindRng('sp-ctr', 'gradContrast', 'sp-ctr-v', '%');
    bindRng('sp-lqs', 'liquifySize', 'sp-lqs-v', 'px');
    bindRng('sp-lqk', 'liquifyStrength', 'sp-lqk-v', '%');
    bindRng('sp-cls', 'cloneSize', 'sp-cls-v', 'px');
    bindRng('sp-clo', 'cloneOp', 'sp-clo-v', '%');
    bindRng('sp-clsf', 'cloneSoft', 'sp-clsf-v', '%');
    bindRng('sp-clsp', 'cloneSpacing', 'sp-clsp-v', '%');
    bindRng('sp-clsc', 'cloneScale', 'sp-clsc-v', '%');
    bindRng('sp-clan', 'cloneAngle', 'sp-clan-v', '°');
    bindRng('sp-clta', 'cloneTipAngle', 'sp-clta-v', '°');
    bindRng('sp-lo', st === 'lasso_erase' ? 'lassoEraseOp' : 'lassoFillOp', 'sp-lo-v', '%');

    // Resets
    const lqrst = document.getElementById('sp-lqrst');
    if (lqrst) lqrst.onclick = () => { sc.liquifyMode = 'push'; sc.liquifySize = 56; sc.liquifyStrength = 65; renderSpecialPanel(); };
    const lrst = document.getElementById('sp-lrst');
    if (lrst) lrst.onclick = () => { sc.lassoFillMode = 'overlap'; sc.lassoAA = true; sc.lassoFillOp = 100; sc.lassoEraseOp = 100; renderSpecialPanel(); };
    const clrst = document.getElementById('sp-clrst');
    if (clrst) clrst.onclick = () => { sc.cloneTip = 'soft'; sc.cloneSize = 42; sc.cloneOp = 100; sc.cloneSoft = 45; sc.cloneSpacing = 22; sc.cloneScale = 100; sc.cloneAngle = 0; sc.cloneTipAngle = 0; sc.cloneRef = 'layer'; renderSpecialPanel(); };

    // Gradation popovers & presets
    const gpick = document.getElementById('sp-gpick');
    if (gpick) gpick.onclick = () => { sc.gradPop = sc.gradPop === 'presets' ? null : 'presets'; renderSpecialPanel(); };
    const gcvBtn = document.getElementById('sp-gcurve');
    if (gcvBtn) gcvBtn.onclick = () => { sc.gradPop = sc.gradPop === 'curve' ? null : 'curve'; renderSpecialPanel(); };
    const gio = document.getElementById('sp-gio');
    if (gio) gio.onclick = importGradPreset;
    const gexp = document.getElementById('sp-gexp');
    if (gexp) gexp.onclick = exportGradPreset;
    host.querySelectorAll('[data-gptab]').forEach(b => { b.onclick = () => { sc.gradPresetTab = b.dataset.gptab; renderSpecialPanel(); }; });
    host.querySelectorAll('[data-gcv]').forEach(b => { b.onclick = () => { sc.gradCurve = b.dataset.gcv; sc.gradPop = null; renderSpecialPanel(); }; });
    host.querySelectorAll('[data-gapply]').forEach(b => {
      b.onclick = () => {
        const all = [...GRAD_PRESETS, ...gradFavs];
        const found = all.find(x => x.id === b.dataset.gapply);
        if (!found) return;
        sc.gradStops = found.stops.map(s => ({ pos: s.pos, color: s.color }));
        state.specialSelStop = 0;
        sc.gradPop = null;
        renderSpecialPanel();
      };
    });
    host.querySelectorAll('[data-gdel]').forEach(b => {
      b.onclick = () => { gradFavs.splice(+b.dataset.gdel, 1); saveGradFavs(); renderSpecialPanel(); };
    });
    const gsave = document.getElementById('sp-gsave');
    if (gsave) gsave.onclick = () => {
      gradFavs.unshift({ id: 'gf_' + Date.now(), name: `Custom ${gradFavs.length + 1}`, stops: sc.gradStops.map(s => ({ pos: s.pos, color: s.color })) });
      saveGradFavs();
      sc.gradPresetTab = 'fav';
      toast('Saved to favorites');
      renderSpecialPanel();
    };

    const extSel = document.getElementById('sp-ext');
    if (extSel) extSel.onchange = () => { sc.gradExtend = extSel.value; refreshSpPreviews(); };
    host.querySelectorAll('[data-spgm]').forEach(b => {
      b.onclick = () => { sc.gradMode = b.dataset.spgm; renderSpecialPanel(); };
    });
    const grst = document.getElementById('sp-grst');
    if (grst) grst.onclick = () => {
      sc.gradStops = [{ pos: 0, color: '#000000' }, { pos: 1, color: '#ffffff' }];
      sc.gradExtend = 'reflect';
      sc.gradCurve = 'linear';
      sc.gradMode = 'add';
      sc.gradMid = 50;
      sc.gradContrast = 0;
      sc.gradPop = null;
      state.specialSelStop = 0;
      renderSpecialPanel();
    };
    const grev = document.getElementById('sp-grev');
    if (grev) grev.onclick = () => {
      sc.gradStops = sc.gradStops.map(s => ({ pos: clamp(1 - s.pos, 0, 1), color: s.color })).sort((a, b) => a.pos - b.pos);
      renderSpecialPanel();
    };
    const gdel = document.getElementById('sp-gdel');
    if (gdel) gdel.onclick = () => {
      if (sc.gradStops.length <= 2) return toast('At least 2 color stops required');
      sc.gradStops.splice(state.specialSelStop, 1);
      state.specialSelStop = Math.max(0, state.specialSelStop - 1);
      renderSpecialPanel();
    };
    const gcol = document.getElementById('sp-gcol');
    if (gcol) gcol.onclick = () => {
      const stop = sc.gradStops[state.specialSelStop];
      if (!stop || typeof window.openColorPicker !== 'function') return;
      window.openColorPicker({
        color: stop.color,
        allowTransparent: false,
        onApply: hex => { stop.color = hex; renderSpecialPanel(); },
      });
    };
    const pickSrcBtn = document.getElementById('sp-picksrc');
    if (pickSrcBtn) pickSrcBtn.onclick = () => {
      state.specialPickSrc = true;
      setSpecialPanelOpen(false);
      syncSubBar();
      toast('Tap canvas to set clone source');
    };
    const track = document.getElementById('sp-track');
    if (track) {
      track.querySelectorAll('[data-spst]').forEach(btn => {
        btn.onpointerdown = ev => {
          ev.stopPropagation();
          const idx = +btn.dataset.spst;
          state.specialSelStop = idx;
          track.querySelectorAll('.sp-stop').forEach((sEl, si) => sEl.classList.toggle('on', si === idx));
          const r = track.getBoundingClientRect();
          const move = me => {
            const p = clamp((me.clientX - r.left) / Math.max(1, r.width), 0, 1);
            sc.gradStops[idx].pos = Math.round(p * 100) / 100;
            btn.style.left = `${p * 100}%`;
            refreshSpPreviews();
          };
          const up = () => {
            removeEventListener('pointermove', move);
            removeEventListener('pointerup', up);
            removeEventListener('pointercancel', up);
          };
          addEventListener('pointermove', move);
          addEventListener('pointerup', up);
          addEventListener('pointercancel', up);
        };
      });
      track.onpointerdown = ev => {
        if (ev.target !== track || sc.gradStops.length >= 8) return;
        const r = track.getBoundingClientRect();
        const p = Math.round(clamp((ev.clientX - r.left) / Math.max(1, r.width), 0, 1) * 100) / 100;
        const col = state.color || '#ff4d6d';
        sc.gradStops.push({ pos: p, color: col });
        state.specialSelStop = sc.gradStops.length - 1;
        renderSpecialPanel();
      };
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

  // ---- Draw Quick Rail (#draw-rail) & Quick Brush Popover (#dr-pop) ----
  function syncQuickPop() {
    const pop = document.getElementById('dr-pop');
    if (!pop) return;
    const kind = state.tool === 'eraser' ? 'eraser' : 'brush';
    const p = getParams(kind);
    const nm = document.getElementById('drp-name');
    if (nm) nm.textContent = _t(p.name);
    const szIn = document.getElementById('drp-sz');
    const szV = document.getElementById('drp-sz-v');
    const curSz = Math.round(p.size || 8);
    if (szIn) szIn.value = String(clamp(curSz, 1, 300));
    if (szV) szV.textContent = curSz + ' px';
    document.querySelectorAll('#drp-chips button[data-qsz]').forEach(b => {
      b.classList.toggle('on', Math.abs(curSz - (+b.dataset.qsz)) <= 0.5);
    });
    const opIn = document.getElementById('drp-op');
    const opV = document.getElementById('drp-op-v');
    const curOp = Math.round(p.opacity ?? 100);
    if (opIn) opIn.value = String(clamp(curOp, 1, 100));
    if (opV) opV.textContent = curOp + '%';
    const stIn = document.getElementById('drp-st');
    const stV = document.getElementById('drp-st-v');
    const curSt = Math.round(p.stab || 0);
    if (stIn) stIn.value = String(clamp(curSt, 0, 20));
    if (stV) stV.textContent = String(curSt);
    const c2dot = document.getElementById('drp-c2dot');
    if (c2dot) c2dot.style.background = state.color2 || '#ffffff';
  }

  function setQuickPopOpen(on) {
    const pop = document.getElementById('dr-pop');
    if (!pop) return;
    const show = !!on && cfg.drawMode !== 0 && !window.__SMM_VM && !E && (state.tool === 'brush' || state.tool === 'eraser');
    pop.hidden = !show;
    const szBtn = document.getElementById('dr-size');
    if (szBtn) szBtn.classList.toggle('on', show);
    if (show) syncQuickPop();
  }

  function swapInkColors() {
    const tmp = state.color;
    state.color = state.color2 || '#ffffff';
    state.color2 = tmp || '#111114';
    syncRailUI();
    syncSubBar();
    if (state.panelOpen) renderPanelPreview();
    toast('Colors swapped');
  }

  function stepBrushSize(dir) {
    const kind = state.tool === 'eraser' ? 'eraser' : 'brush';
    const curSz = Math.round(getParams(kind).size || 8);
    const step = curSz <= 10 ? 1 : curSz <= 30 ? 2 : curSz <= 80 ? 5 : 10;
    const delta = dir > 0 ? step : (curSz <= 11 && curSz > 1 ? -1 : -step);
    const nextSz = clamp(curSz + delta, 1, 500);
    setParam(kind, 'size', nextSz);
    syncRailUI();
    if (typeof window.showHud === 'function') window.showHud(nextSz + ' px', 800);
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }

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
    if (rail) {
      const nextHidden = cfg.drawMode === 0 || !state.tool || !!window.__SMM_VM || !!E;
      if (rail.hidden !== nextHidden) {
        rail.hidden = nextHidden;
        if (nextHidden) setQuickPopOpen(false);
        if (typeof window.fit === 'function' && !document.body.classList.contains('hub-open')) window.fit();
      }
    }
    const pop = document.getElementById('dr-pop');
    if (pop && !pop.hidden) {
      if (state.tool !== 'brush' && state.tool !== 'eraser') setQuickPopOpen(false);
      else syncQuickPop();
    }
    if (typeof window.syncRail === 'function') {
      // Avoid recursive loop — highlight dock buttons directly
      document.querySelectorAll('#tdock button[data-rt]').forEach(b => {
        if (state.tool) b.classList.toggle('on', b.dataset.rt === state.tool);
      });
    }
  }

  function bindDrawRail() {
    const col = document.getElementById('dr-col');
    if (col) {
      let colHold = 0, colSwapped = false;
      col.addEventListener('pointerdown', e => {
        if (e.button === 2) return;
        colSwapped = false;
        clearTimeout(colHold);
        colHold = setTimeout(() => {
          colSwapped = true;
          swapInkColors();
        }, 480);
      });
      const cancelHold = () => { clearTimeout(colHold); colHold = 0; };
      col.addEventListener('pointerup', cancelHold);
      col.addEventListener('pointercancel', cancelHold);
      col.addEventListener('pointerleave', cancelHold);
      col.addEventListener('contextmenu', e => {
        e.preventDefault();
        cancelHold();
        swapInkColors();
      });
      col.onclick = () => {
        if (colSwapped) { colSwapped = false; return; }
        pickColor(1);
      };
    }

    const sz = document.getElementById('dr-size');
    if (sz) {
      let scrub = null;
      sz.addEventListener('pointerdown', e => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        const kind = state.tool === 'eraser' ? 'eraser' : 'brush';
        scrub = { pid: e.pointerId, sy: e.clientY, startSz: Math.max(1, Math.round(getParams(kind).size || 8)), moved: false, kind };
        try { sz.setPointerCapture(e.pointerId); } catch (_) {}
      });
      sz.addEventListener('pointermove', e => {
        if (!scrub || e.pointerId !== scrub.pid) return;
        const dy = scrub.sy - e.clientY;
        if (!scrub.moved && Math.abs(dy) < 6) return;
        if (!scrub.moved) {
          scrub.moved = true;
          sz.classList.add('scrubbing');
          setQuickPopOpen(false);
        }
        const nextSz = clamp(Math.round(scrub.startSz * Math.exp(dy / 90)), 1, 300);
        setParam(scrub.kind, 'size', nextSz);
        syncRailUI();
        if (typeof window.showHud === 'function') window.showHud(nextSz + ' px', 900);
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      });
      const endScrub = e => {
        if (!scrub || e.pointerId !== scrub.pid) return;
        const wasMoved = scrub.moved;
        scrub = null;
        sz.classList.remove('scrubbing');
        if (wasMoved) sz.dataset.skipClick = '1';
      };
      sz.addEventListener('pointerup', endScrub);
      sz.addEventListener('pointercancel', endScrub);
      sz.onclick = () => {
        if (sz.dataset.skipClick) { delete sz.dataset.skipClick; return; }
        if (state.tool !== 'brush' && state.tool !== 'eraser') {
          openPanel('brush');
          return;
        }
        const pop = document.getElementById('dr-pop');
        setQuickPopOpen(!pop || pop.hidden);
      };
    }

    const pop = document.getElementById('dr-pop');
    if (pop) {
      const szIn = document.getElementById('drp-sz');
      const opIn = document.getElementById('drp-op');
      const stIn = document.getElementById('drp-st');
      const studioBtn = document.getElementById('drp-studio');
      const swapColBtn = document.getElementById('drp-swapcol');
      if (szIn) {
        szIn.oninput = () => {
          const kind = state.tool === 'eraser' ? 'eraser' : 'brush';
          const v = clamp(Math.round(+szIn.value || 8), 1, 500);
          setParam(kind, 'size', v);
          syncRailUI();
          if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
        };
      }
      pop.querySelectorAll('#drp-chips button[data-qsz]').forEach(b => {
        b.onclick = () => {
          const kind = state.tool === 'eraser' ? 'eraser' : 'brush';
          setParam(kind, 'size', +b.dataset.qsz);
          syncRailUI();
          if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
        };
      });
      if (opIn) {
        opIn.oninput = () => {
          const kind = state.tool === 'eraser' ? 'eraser' : 'brush';
          setParam(kind, 'opacity', clamp(Math.round(+opIn.value || 100), 1, 100));
          syncRailUI();
        };
      }
      if (stIn) {
        stIn.oninput = () => {
          const kind = state.tool === 'eraser' ? 'eraser' : 'brush';
          const v = clamp(Math.round(+stIn.value || 0), 0, 20);
          setParam(kind, 'stab', v);
          if (v > 0 && getParams(kind).stabMode === 'none') setParam(kind, 'stabMode', 'rt');
          syncRailUI();
        };
      }
      if (studioBtn) {
        studioBtn.onclick = () => {
          setQuickPopOpen(false);
          openPanel(state.tool === 'eraser' ? 'eraser' : 'brush');
        };
      }
      if (swapColBtn) swapColBtn.onclick = swapInkColors;
      document.addEventListener('pointerdown', e => {
        if (!pop.hidden && !e.target.closest('#dr-pop, #dr-size')) setQuickPopOpen(false);
      });
    }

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
        `<button type="button" class="btn-soft" id="bp-exppack-btn">${esc(_t('Export Pack (.toonpack)'))}</button>` +
        `<button type="button" class="btn-soft" id="bp-imp-btn">${esc(_t('Import .toonpack'))}</button>` +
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
            (!isEdit ? `<button type="button" class="ibtn sm" id="bp-imp" aria-label="${esc(_t('Import .toonpack'))}" title="${esc(_t('Import .toonpack'))}" data-ic="upload"></button>` : `<button type="button" class="ibtn sm" id="bp-exp-hd" aria-label="${esc(_t('Export .toonpack'))}" title="${esc(_t('Export .toonpack'))}" data-ic="download"></button>`) +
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
      const epack = document.getElementById('bp-exppack-btn');
      if (epack) epack.onclick = () => exportFullPack();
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
    const rawName = String(obj.name || (k === 'eraser' ? 'eraser' : 'brush')).replace(/[^\w\- ]+/g, '').trim() || 'brush';
    const fname = rawName + '.toonpack';
    try {
      const json = window.TFStorage && window.TFStorage.serializeBrushFile
        ? window.TFStorage.serializeBrushFile(obj, k)
        : JSON.stringify({ format: 'toon-pack', v: 1, kind: k, name: obj.name || rawName, [k === 'eraser' ? 'erasers' : 'brushes']: [obj] });
      if (window.TFStorage && window.TFStorage.saveFile) {
        await window.TFStorage.saveFile(fname, json, 'brush');
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([json], { type: 'application/octet-stream' }));
        a.download = fname; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      }
      toast(_t('Exported') + ': ' + fname);
    } catch (err) {
      toast((err && err.message) || 'Export failed');
    }
  }

  async function exportFullPack() {
    const brushes = customBrushes.filter(b => (b.kind || 'brush') !== 'eraser');
    const erasers = customBrushes.filter(b => b.kind === 'eraser');
    if (!brushes.length && state.brushId) brushes.push(getParams('brush'));
    if (!erasers.length && state.eraserId) erasers.push(getParams('eraser'));
    const gradients = gradFavs.length
      ? gradFavs.slice(0, 40)
      : [{
          name: 'Active Gradient',
          stops: state.specialCfg.gradStops,
          curve: state.specialCfg.gradCurve,
          extend: state.specialCfg.gradExtend,
          mid: state.specialCfg.gradMid,
          contrast: state.specialCfg.gradContrast,
        }];
    const fname = 'ToonForge_Pack.toonpack';
    try {
      const json = window.TFStorage && typeof window.TFStorage.serializeToonPack === 'function'
        ? window.TFStorage.serializeToonPack({ kind: 'pack', name: 'ToonForge Pack', brushes, erasers, gradients })
        : JSON.stringify({ format: 'toon-pack', v: 1, kind: 'pack', name: 'ToonForge Pack', brushes, erasers, gradients });
      if (window.TFStorage && typeof window.TFStorage.saveFile === 'function') {
        await window.TFStorage.saveFile(fname, json, 'brush');
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([json], { type: 'application/octet-stream' }));
        a.download = fname; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      }
      toast('Pack exported (.toonpack)');
    } catch (err) {
      toast((err && err.message) || 'Export failed');
    }
  }

  async function importBrushFile(file) {
    if (!file) return;
    const nm = String(file.name || '').toLowerCase();
    if (!/\.(toonpack|toonblush|tooneraser|toonbrush|forgegrad|json)$/.test(nm)) {
      return toast('Invalid pack file');
    }
    if (file.size > 8 * 1024 * 1024) return toast('Pack file is too large (max 8 MB)');
    if (window.TFLoad) window.TFLoad.begin('import_brush');
    try {
      const text = await file.text();
      const fallbackKind = nm.endsWith('.tooneraser') ? 'eraser' : 'brush';
      const parsed = window.TFStorage && window.TFStorage.safeParseToonPack
        ? window.TFStorage.safeParseToonPack(text, fallbackKind)
        : (() => {
            const j = JSON.parse(text);
            if (j && (Array.isArray(j.brushes) || Array.isArray(j.erasers) || Array.isArray(j.gradients))) return j;
            return fallbackKind === 'eraser' ? { erasers: [j.brush || j], brushes: [], gradients: [] } : { brushes: [j.brush || j], erasers: [], gradients: [] };
          })();
      let firstBrushId = null;
      let firstEraserId = null;
      for (const b of (parsed.brushes || []).slice().reverse()) {
        const id = 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
        const entry = { ...BASE_PARAMS, ...b, id, kind: 'brush' };
        entry.name = String(entry.name || file.name.replace(/\.[^.]+$/, '') || 'Imported').slice(0, 60);
        delete entry._kind; delete entry._id;
        customBrushes.unshift(entry);
        firstBrushId = id;
      }
      for (const er of (parsed.erasers || []).slice().reverse()) {
        const id = 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
        const entry = { ...BASE_PARAMS, ...er, id, kind: 'eraser' };
        entry.name = String(entry.name || file.name.replace(/\.[^.]+$/, '') || 'Imported').slice(0, 60);
        delete entry._kind; delete entry._id;
        customBrushes.unshift(entry);
        firstEraserId = id;
      }
      if (customBrushes.length > 80) customBrushes.length = 80;
      if (Array.isArray(parsed.gradients) && parsed.gradients.length) {
        const g0 = parsed.gradients[0];
        const sc = state.specialCfg;
        sc.gradStops = g0.stops.map(s => ({ pos: clamp(+(s.pos ?? s.p) || 0, 0, 1), color: String(s.color || s.c || '#000000') }));
        if (g0.curve === 'linear' || g0.curve === 'bezier' || g0.curve === 'step') sc.gradCurve = g0.curve;
        if (['clamp', 'repeat', 'reflect', 'none'].includes(g0.extend)) sc.gradExtend = g0.extend;
        if (isFinite(g0.mid)) sc.gradMid = clamp(g0.mid, 5, 95);
        if (isFinite(g0.contrast)) sc.gradContrast = clamp(g0.contrast, 0, 100);
        for (const g of parsed.gradients) {
          gradFavs.unshift({ id: 'gf_' + Date.now() + '_' + Math.random().toString(36).slice(2, 4), name: g.name || 'Gradient', stops: g.stops });
        }
        saveGradFavs();
      }
      if (firstEraserId && !firstBrushId) {
        state.eraserId = firstEraserId;
        state.panelFor = 'eraser';
      } else if (firstBrushId) {
        state.brushId = firstBrushId;
        state.panelFor = 'brush';
      }
      state.panelListTab = 'custom';
      state.panelView = 'list';
      saveStore();
      syncRailUI();
      if (state.panelOpen) renderPanel();
      const total = (parsed.brushes?.length || 0) + (parsed.erasers?.length || 0) + (parsed.gradients?.length || 0);
      toast(_t('Imported') + ': ' + (parsed.name || file.name) + (total > 1 ? ` (${total})` : ''));
    } catch (err) {
      toast((err && err.message) || 'Invalid pack file');
    } finally {
      if (window.TFLoad) window.TFLoad.end();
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
      setQuickPopOpen(false);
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
    if (nextTool === state.tool && nextTool === 'special') {
      openSpecialPanel(false);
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

  // ---- Public Raster Layer Operations (used by Layers right strip) ----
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

  // =========================================================================
  // 3-Tab Interactive Transform Studio (Translate/Scale, Perspective, Mesh)
  // =========================================================================
  const xfm = {
    active: false,
    tab: 'persp', // 'trans' | 'persp' | 'mesh'
    target: 'layer', // 'layer' | 'canvas'
    perspective: true,
    repeatMode: 'off', // 'off' | 'inner' | 'horizon' | 'full'
    meshRepeat: false,
    repeatX: 1.0,
    repeatY: 1.0,
    phaseX: 0,
    phaseY: 0,
    interpolation: true,
    drawOrder: 1,
    divX: 3,
    divY: 3,
    smoothness: 100,
    // Source & preview snapshots
    layerIdx: -1,
    box: { x: 0, y: 0, w: 0, h: 0 },
    srcFull: null,
    srcPrev: null,
    prevScale: 1,
    // Translate/Scale params (relative to box center)
    tx: 0, ty: 0, sx: 1, sy: 1, rot: 0, flipX: false, flipY: false,
    // Perspective quad corners in stage coordinates [TL, TR, BR, BL]
    quad: [[0, 0], [100, 0], [100, 100], [0, 100]],
    // Mesh control grid (divY+1) rows × (divX+1) cols of [x, y] stage coords
    mesh: [],
    hiddenLayers: [],
    dragging: false,
  };

  function _xfmDispose(c) {
    if (c && c.width) { c.width = 0; c.height = 0; }
  }

  function _solveHomography(src, dst) {
    // Solve 8x8 linear system for projective transform src[i] -> dst[i]
    const A = [];
    const b = [];
    for (let i = 0; i < 4; i++) {
      const [sx, sy] = src[i];
      const [dx, dy] = dst[i];
      A.push([sx, sy, 1, 0, 0, 0, -dx * sx, -dx * sy]);
      b.push(dx);
      A.push([0, 0, 0, sx, sy, 1, -dy * sx, -dy * sy]);
      b.push(dy);
    }
    const n = 8;
    for (let i = 0; i < n; i++) {
      let maxRow = i;
      for (let k = i + 1; k < n; k++) {
        if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
      }
      if (Math.abs(A[maxRow][i]) < 1e-10) return null;
      [A[i], A[maxRow]] = [A[maxRow], A[i]];
      [b[i], b[maxRow]] = [b[maxRow], b[i]];
      const piv = A[i][i];
      for (let j = i; j < n; j++) A[i][j] /= piv;
      b[i] /= piv;
      for (let k = 0; k < n; k++) {
        if (k === i) continue;
        const f = A[k][i];
        if (!f) continue;
        for (let j = i; j < n; j++) A[k][j] -= f * A[i][j];
        b[k] -= f * b[i];
      }
    }
    return [b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7], 1];
  }

  function _applyHomography(H, x, y) {
    const w = H[6] * x + H[7] * y + H[8];
    if (Math.abs(w) < 1e-7) return [x, y];
    return [(H[0] * x + H[1] * y + H[2]) / w, (H[3] * x + H[4] * y + H[5]) / w];
  }

  function _bilinearQuad(q, u, v) {
    const [p0, p1, p2, p3] = q;
    const x = (1 - u) * (1 - v) * p0[0] + u * (1 - v) * p1[0] + u * v * p2[0] + (1 - u) * v * p3[0];
    const y = (1 - u) * (1 - v) * p0[1] + u * (1 - v) * p1[1] + u * v * p2[1] + (1 - u) * v * p3[1];
    return [x, y];
  }

  function _cr1D(p0, p1, p2, p3, t) {
    const t2 = t * t, t3 = t2 * t;
    return 0.5 * (
      (2 * p1) +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3
    );
  }

  function _sampleMeshPt(mesh, divX, divY, u, v, smooth) {
    const gx = clamp(u, 0, 1) * divX;
    const gy = clamp(v, 0, 1) * divY;
    const i1 = Math.min(divX - 1, Math.floor(gx));
    const j1 = Math.min(divY - 1, Math.floor(gy));
    const fx = gx - i1;
    const fy = gy - j1;
    const get = (c, r) => mesh[clamp(r, 0, divY)][clamp(c, 0, divX)];
    // Bilinear
    const a = get(i1, j1), b = get(i1 + 1, j1), c = get(i1, j1 + 1), d = get(i1 + 1, j1 + 1);
    const blX = (1 - fx) * (1 - fy) * a[0] + fx * (1 - fy) * b[0] + (1 - fx) * fy * c[0] + fx * fy * d[0];
    const blY = (1 - fx) * (1 - fy) * a[1] + fx * (1 - fy) * b[1] + (1 - fx) * fy * c[1] + fx * fy * d[1];
    if (smooth <= 0.01) return [blX, blY];
    // Catmull-Rom smooth bicubic
    const rowX = [], rowY = [];
    for (let r = j1 - 1; r <= j1 + 2; r++) {
      const p0 = get(i1 - 1, r), p1 = get(i1, r), p2 = get(i1 + 1, r), p3 = get(i1 + 2, r);
      rowX.push(_cr1D(p0[0], p1[0], p2[0], p3[0], fx));
      rowY.push(_cr1D(p0[1], p1[1], p2[1], p3[1], fx));
    }
    const smX = _cr1D(rowX[0], rowX[1], rowX[2], rowX[3], fy);
    const smY = _cr1D(rowY[0], rowY[1], rowY[2], rowY[3], fy);
    const k = clamp(smooth, 0, 1);
    return [blX + (smX - blX) * k, blY + (smY - blY) * k];
  }

  function _drawTriTex(ctx, img, sx0, sy0, sx1, sy1, sx2, sy2, dx0, dy0, dx1, dy1, dx2, dy2) {
    const denom = (sx1 - sx0) * (sy2 - sy0) - (sx2 - sx0) * (sy1 - sy0);
    if (Math.abs(denom) < 1e-5) return;
    // Slight bleed expansion around centroid to hide hairline seams between triangles
    const cx = (dx0 + dx1 + dx2) / 3, cy = (dy0 + dy1 + dy2) / 3;
    const expand = (x, y) => {
      const dx = x - cx, dy = y - cy;
      const len = Math.hypot(dx, dy);
      return len > 0.01 ? [x + (dx / len) * 0.45, y + (dy / len) * 0.45] : [x, y];
    };
    const [ex0, ey0] = expand(dx0, dy0);
    const [ex1, ey1] = expand(dx1, dy1);
    const [ex2, ey2] = expand(dx2, dy2);

    const a = ((dx1 - dx0) * (sy2 - sy0) - (dx2 - dx0) * (sy1 - sy0)) / denom;
    const b = ((dy1 - dy0) * (sy2 - sy0) - (dy2 - dy0) * (sy1 - sy0)) / denom;
    const c = ((dx2 - dx0) * (sx1 - sx0) - (dx1 - dx0) * (sx2 - sx0)) / denom;
    const d = ((dy2 - dy0) * (sx1 - sx0) - (dy1 - dy0) * (sx2 - sx0)) / denom;
    const e = dx0 - a * sx0 - c * sy0;
    const f = dy0 - b * sx0 - d * sy0;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ex0, ey0);
    ctx.lineTo(ex1, ey1);
    ctx.lineTo(ex2, ey2);
    ctx.closePath();
    ctx.clip();
    ctx.transform(a, b, c, d, e, f);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
  }

  function _findContentBox(canvas) {
    const w = canvas.width, h = canvas.height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const data = ctx.getImageData(0, 0, w, h).data;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) {
      const row = y * w * 4;
      for (let x = 0; x < w; x++) {
        if (data[row + x * 4 + 3] > 4) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
    if (x1 < x0) return null;
    return { x: x0, y: y0, w: Math.max(2, x1 - x0 + 1), h: Math.max(2, y1 - y0 + 1) };
  }

  function _resetXfmGeometry() {
    const bx = xfm.box;
    xfm.tx = 0; xfm.ty = 0; xfm.sx = 1; xfm.sy = 1; xfm.rot = 0;
    xfm.flipX = false; xfm.flipY = false;
    xfm.quad = [
      [bx.x, bx.y],
      [bx.x + bx.w, bx.y],
      [bx.x + bx.w, bx.y + bx.h],
      [bx.x, bx.y + bx.h],
    ];
    _rebuildMeshFromBox();
  }

  function _rebuildMeshFromBox() {
    const bx = xfm.box;
    const dx = Math.max(1, Math.min(6, Math.round(xfm.divX)));
    const dy = Math.max(1, Math.min(6, Math.round(xfm.divY)));
    xfm.mesh = [];
    for (let r = 0; r <= dy; r++) {
      const row = [];
      for (let c = 0; c <= dx; c++) {
        row.push([bx.x + (c / dx) * bx.w, bx.y + (r / dy) * bx.h]);
      }
      xfm.mesh.push(row);
    }
  }

  function _resampleMesh(newDx, newDy) {
    const oldDx = xfm.mesh[0] ? xfm.mesh[0].length - 1 : 0;
    const oldDy = xfm.mesh.length - 1;
    if (oldDx < 1 || oldDy < 1) {
      xfm.divX = newDx; xfm.divY = newDy;
      _rebuildMeshFromBox();
      return;
    }
    const next = [];
    const sm = xfm.smoothness / 100;
    for (let r = 0; r <= newDy; r++) {
      const row = [];
      for (let c = 0; c <= newDx; c++) {
        row.push(_sampleMeshPt(xfm.mesh, oldDx, oldDy, c / newDx, r / newDy, sm));
      }
      next.push(row);
    }
    xfm.divX = newDx;
    xfm.divY = newDy;
    xfm.mesh = next;
  }

  function _syncQuadFromTrans() {
    const bx = xfm.box;
    const cx = bx.x + bx.w / 2 + xfm.tx;
    const cy = bx.y + bx.h / 2 + xfm.ty;
    const hw = (bx.w / 2) * xfm.sx * (xfm.flipX ? -1 : 1);
    const hh = (bx.h / 2) * xfm.sy * (xfm.flipY ? -1 : 1);
    const rad = xfm.rot * Math.PI / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
    xfm.quad = corners.map(([lx, ly]) => [cx + lx * cos - ly * sin, cy + lx * sin + ly * cos]);
  }

  function _buildTiledSrc(src, repX, repY, phX, phY, smooth) {
    const sw = src.width, sh = src.height;
    const rx = Math.max(0.25, Math.min(4, repX));
    const ry = Math.max(0.25, Math.min(4, repY));
    const out = mkc(sw, sh);
    const ctx = out.getContext('2d');
    ctx.imageSmoothingEnabled = smooth;
    const tw = sw / rx, th = sh / ry;
    const ox = ((phX / 100) % 1) * tw;
    const oy = ((phY / 100) % 1) * th;
    for (let y = -th + oy; y < sh + th; y += th) {
      for (let x = -tw + ox; x < sw + tw; x += tw) {
        ctx.drawImage(src, x, y, tw, th);
      }
    }
    return out;
  }

  function _getWarpedQuadCorners() {
    if (xfm.tab === 'trans') {
      _syncQuadFromTrans();
      return xfm.quad;
    }
    return xfm.quad;
  }

  function _renderXfmOnto(ctx, src, outW, outH, isPreview) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, outW, outH);
    ctx.imageSmoothingEnabled = !!xfm.interpolation;
    ctx.imageSmoothingQuality = isPreview ? 'low' : 'high';

    const repMode = xfm.tab === 'mesh' ? (xfm.meshRepeat ? 'inner' : 'off') : xfm.repeatMode;
    let drawSrc = src;
    let disposeSrc = false;
    if (repMode === 'inner') {
      drawSrc = _buildTiledSrc(src, xfm.repeatX, xfm.repeatY, xfm.phaseX, xfm.phaseY, xfm.interpolation);
      disposeSrc = true;
    }

    const renderSingleAt = (offsetX, offsetY) => {
      if (xfm.tab === 'mesh') {
        const divX = xfm.divX, divY = xfm.divY;
        const sm = xfm.smoothness / 100;
        const orderBoost = Math.max(1, Math.min(4, Math.round(xfm.drawOrder)));
        const segX = Math.max(divX * (isPreview ? 3 : 5), divX * orderBoost * (isPreview ? 1 : 2));
        const segY = Math.max(divY * (isPreview ? 3 : 5), divY * orderBoost * (isPreview ? 1 : 2));
        const sw = drawSrc.width, sh = drawSrc.height;
        const grid = [];
        for (let j = 0; j <= segY; j++) {
          const row = [];
          const v = j / segY;
          for (let i = 0; i <= segX; i++) {
            const u = i / segX;
            const pt = _sampleMeshPt(xfm.mesh, divX, divY, u, v, sm);
            row.push([pt[0] + offsetX, pt[1] + offsetY]);
          }
          grid.push(row);
        }
        for (let j = 0; j < segY; j++) {
          const v0 = j / segY, v1 = (j + 1) / segY;
          for (let i = 0; i < segX; i++) {
            const u0 = i / segX, u1 = (i + 1) / segX;
            const p00 = grid[j][i], p10 = grid[j][i + 1], p01 = grid[j + 1][i], p11 = grid[j + 1][i + 1];
            _drawTriTex(ctx, drawSrc, u0 * sw, v0 * sh, u1 * sw, v0 * sh, u1 * sw, v1 * sh, p00[0], p00[1], p10[0], p10[1], p11[0], p11[1]);
            _drawTriTex(ctx, drawSrc, u0 * sw, v0 * sh, u1 * sw, v1 * sh, u0 * sw, v1 * sh, p00[0], p00[1], p11[0], p11[1], p01[0], p01[1]);
          }
        }
        return;
      }

      if (xfm.tab === 'trans') {
        const bx = xfm.box;
        const cx = bx.x + bx.w / 2 + xfm.tx + offsetX;
        const cy = bx.y + bx.h / 2 + xfm.ty + offsetY;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(xfm.rot * Math.PI / 180);
        ctx.scale(xfm.sx * (xfm.flipX ? -1 : 1), xfm.sy * (xfm.flipY ? -1 : 1));
        ctx.drawImage(drawSrc, -bx.w / 2, -bx.h / 2, bx.w, bx.h);
        ctx.restore();
        return;
      }

      // Perspective Form tab
      const q = xfm.quad.map(([x, y]) => [x + offsetX, y + offsetY]);
      const sw = drawSrc.width, sh = drawSrc.height;
      const seg = isPreview ? 10 : 18;
      const Hmat = xfm.perspective ? _solveHomography([[0, 0], [sw, 0], [sw, sh], [0, sh]], q) : null;
      const mapPt = (u, v) => Hmat ? _applyHomography(Hmat, u * sw, v * sh) : _bilinearQuad(q, u, v);
      const grid = [];
      for (let j = 0; j <= seg; j++) {
        const row = [];
        for (let i = 0; i <= seg; i++) row.push(mapPt(i / seg, j / seg));
        grid.push(row);
      }
      for (let j = 0; j < seg; j++) {
        const v0 = j / seg, v1 = (j + 1) / seg;
        for (let i = 0; i < seg; i++) {
          const u0 = i / seg, u1 = (i + 1) / seg;
          const p00 = grid[j][i], p10 = grid[j][i + 1], p01 = grid[j + 1][i], p11 = grid[j + 1][i + 1];
          _drawTriTex(ctx, drawSrc, u0 * sw, v0 * sh, u1 * sw, v0 * sh, u1 * sw, v1 * sh, p00[0], p00[1], p10[0], p10[1], p11[0], p11[1]);
          _drawTriTex(ctx, drawSrc, u0 * sw, v0 * sh, u1 * sw, v1 * sh, u0 * sw, v1 * sh, p00[0], p00[1], p11[0], p11[1], p01[0], p01[1]);
        }
      }
    };

    if (repMode === 'horizon' || repMode === 'full') {
      const rx = Math.max(0.25, Math.min(4, xfm.repeatX));
      const ry = Math.max(0.25, Math.min(4, xfm.repeatY));
      const stepX = Math.max(24, xfm.box.w / rx);
      const stepY = Math.max(24, xfm.box.h / ry);
      const ox = ((xfm.phaseX / 100) % 1) * stepX;
      const oy = ((xfm.phaseY / 100) % 1) * stepY;
      const colsMin = Math.floor((-outW - ox) / stepX) - 1;
      const colsMax = Math.ceil((outW * 2 - ox) / stepX) + 1;
      const rowsMin = repMode === 'full' ? Math.floor((-outH - oy) / stepY) - 1 : 0;
      const rowsMax = repMode === 'full' ? Math.ceil((outH * 2 - oy) / stepY) + 1 : 0;
      let count = 0;
      for (let r = rowsMin; r <= rowsMax; r++) {
        for (let c = colsMin; c <= colsMax; c++) {
          if (count++ > 120) break;
          renderSingleAt(c * stepX + ox, repMode === 'full' ? r * stepY + oy : 0);
        }
      }
    } else {
      renderSingleAt(0, 0);
    }

    if (disposeSrc) _xfmDispose(drawSrc);
    ctx.restore();
  }

  let _xfmRaf = 0;
  function renderXfmPreview(fast = false) {
    if (!xfm.active || !dgx || !drov) return;
    const run = () => {
      _xfmRaf = 0;
      if (!xfm.active || !xfm.srcPrev) return;
      showDrov();
      const src = fast ? xfm.srcPrev : (xfm.srcFull || xfm.srcPrev);
      _renderXfmOnto(dgx, src, W, H, fast);
    };
    if (fast) {
      if (!_xfmRaf) _xfmRaf = requestAnimationFrame(run);
    } else {
      if (_xfmRaf) { cancelAnimationFrame(_xfmRaf); _xfmRaf = 0; }
      run();
    }
  }

  function _ptInPoly(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = ((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / ((yj - yi) || 1e-6) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function drawXfmOverlay(ctx, c2s) {
    if (!xfm.active) return;
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    const dot = (x, y, filled) => {
      const [sx, sy] = c2s(x, y);
      ctx.beginPath();
      ctx.arc(sx, sy, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sx, sy, 6.2, 0, Math.PI * 2);
      ctx.fillStyle = filled ? '#007aff' : 'rgba(0,122,255,.32)';
      ctx.fill();
      ctx.strokeStyle = '#0056cc';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    if (xfm.tab === 'mesh') {
      const divX = xfm.divX, divY = xfm.divY;
      const sm = xfm.smoothness / 100;
      const steps = 16;
      ctx.strokeStyle = '#007aff';
      ctx.lineWidth = 1.8;
      // Horizontal grid lines
      for (let r = 0; r <= divY; r++) {
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const pt = _sampleMeshPt(xfm.mesh, divX, divY, i / steps, r / divY, sm);
          const [sx, sy] = c2s(pt[0], pt[1]);
          if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      // Vertical grid lines
      for (let c = 0; c <= divX; c++) {
        ctx.beginPath();
        for (let j = 0; j <= steps; j++) {
          const pt = _sampleMeshPt(xfm.mesh, divX, divY, c / divX, j / steps, sm);
          const [sx, sy] = c2s(pt[0], pt[1]);
          if (j === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      // Control nodes
      for (let r = 0; r <= divY; r++) {
        for (let c = 0; c <= divX; c++) {
          dot(xfm.mesh[r][c][0], xfm.mesh[r][c][1], true);
        }
      }
      ctx.restore();
      return;
    }

    // Quad outline for Translate/Scale and Perspective
    const q = _getWarpedQuadCorners();
    ctx.strokeStyle = '#007aff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    q.forEach(([x, y], i) => {
      const [sx, sy] = c2s(x, y);
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    });
    ctx.closePath();
    ctx.stroke();

    // Subtle interior guide lines for Perspective
    if (xfm.tab === 'persp') {
      const sw = 1, sh = 1;
      const Hmat = xfm.perspective ? _solveHomography([[0, 0], [sw, 0], [sw, sh], [0, sh]], q) : null;
      const mp = (u, v) => Hmat ? _applyHomography(Hmat, u, v) : _bilinearQuad(q, u, v);
      ctx.strokeStyle = 'rgba(0,122,255,0.45)';
      ctx.lineWidth = 1.2;
      for (const t of [0.333, 0.666]) {
        const a = mp(t, 0), b = mp(t, 1);
        const [ax, ay] = c2s(a[0], a[1]), [bx_, by_] = c2s(b[0], b[1]);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx_, by_); ctx.stroke();
        const c = mp(0, t), d = mp(1, t);
        const [cx, cy] = c2s(c[0], c[1]), [dx, dy] = c2s(d[0], d[1]);
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(dx, dy); ctx.stroke();
      }
      // Edge midpoint dots (move entire edge)
      for (let i = 0; i < 4; i++) {
        const a = q[i], b = q[(i + 1) % 4];
        dot((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, false);
      }
      // Corner dots
      for (let i = 0; i < 4; i++) dot(q[i][0], q[i][1], true);
    } else {
      // Translate / Scale: 4 corner dots + top rotation knob
      const topMidX = (q[0][0] + q[1][0]) / 2;
      const topMidY = (q[0][1] + q[1][1]) / 2;
      const [smx, smy] = c2s(topMidX, topMidY);
      const rad = (xfm.rot - 90) * Math.PI / 180;
      const rkx = smx + Math.cos(rad) * 34;
      const rky = smy + Math.sin(rad) * 34;
      ctx.beginPath(); ctx.moveTo(smx, smy); ctx.lineTo(rkx, rky);
      ctx.strokeStyle = '#007aff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(rkx, rky, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#18181b'; ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      for (let i = 0; i < 4; i++) dot(q[i][0], q[i][1], true);
    }
    ctx.restore();
  }

  function xfmHandleDown(e, wx, wy) {
    const hitR = 24 / Math.max(0.2, zoom || 1);
    if (xfm.tab === 'mesh') {
      let best = null, bestD = hitR;
      for (let r = 0; r <= xfm.divY; r++) {
        for (let c = 0; c <= xfm.divX; c++) {
          const [px, py] = xfm.mesh[r][c];
          const d = Math.hypot(wx - px, wy - py);
          if (d < bestD) { bestD = d; best = { r, c }; }
        }
      }
      if (best) {
        act = { kind: 'xfm', mode: 'mesh', r: best.r, c: best.c, pid: e.pointerId, sx: wx, sy: wy, orig: xfm.mesh[best.r][best.c].slice() };
      } else {
        act = { kind: 'xfm', mode: 'meshAll', pid: e.pointerId, sx: wx, sy: wy, origMesh: xfm.mesh.map(row => row.map(p => p.slice())) };
      }
    } else if (xfm.tab === 'persp') {
      // Corner check first
      let corner = -1, bestD = hitR;
      for (let i = 0; i < 4; i++) {
        const d = Math.hypot(wx - xfm.quad[i][0], wy - xfm.quad[i][1]);
        if (d < bestD) { bestD = d; corner = i; }
      }
      if (corner >= 0) {
        act = { kind: 'xfm', mode: 'corner', idx: corner, pid: e.pointerId, sx: wx, sy: wy, orig: xfm.quad[corner].slice() };
      } else {
        // Edge midpoint check
        let edge = -1; bestD = hitR;
        for (let i = 0; i < 4; i++) {
          const a = xfm.quad[i], b = xfm.quad[(i + 1) % 4];
          const d = Math.hypot(wx - (a[0] + b[0]) / 2, wy - (a[1] + b[1]) / 2);
          if (d < bestD) { bestD = d; edge = i; }
        }
        if (edge >= 0) {
          act = { kind: 'xfm', mode: 'edge', idx: edge, pid: e.pointerId, sx: wx, sy: wy, origQuad: xfm.quad.map(p => p.slice()) };
        } else {
          act = { kind: 'xfm', mode: 'moveQuad', pid: e.pointerId, sx: wx, sy: wy, origQuad: xfm.quad.map(p => p.slice()) };
        }
      }
    } else {
      const q = _getWarpedQuadCorners();
      const bx = xfm.box;
      const cx = bx.x + bx.w / 2 + xfm.tx;
      const cy = bx.y + bx.h / 2 + xfm.ty;
      // Rotation knob check in stage coordinates
      const topMidX = (q[0][0] + q[1][0]) / 2;
      const topMidY = (q[0][1] + q[1][1]) / 2;
      const rad = (xfm.rot - 90) * Math.PI / 180;
      const rOff = 34 / Math.max(0.2, zoom || 1);
      const rkx = topMidX + Math.cos(rad) * rOff;
      const rky = topMidY + Math.sin(rad) * rOff;
      if (Math.hypot(wx - rkx, wy - rky) < hitR * 1.25) {
        act = { kind: 'xfm', mode: 'rot', pid: e.pointerId, cx0: cx, cy0: cy, startAng: Math.atan2(wy - cy, wx - cx) * 180 / Math.PI, origRot: xfm.rot };
      } else {
        let isCorner = false;
        for (let i = 0; i < 4; i++) {
          if (Math.hypot(wx - q[i][0], wy - q[i][1]) < hitR) { isCorner = true; break; }
        }
        if (isCorner) {
          act = { kind: 'xfm', mode: 'scale', pid: e.pointerId, cx0: cx, cy0: cy, startDist: Math.max(8, Math.hypot(wx - cx, wy - cy)), origSx: xfm.sx, origSy: xfm.sy };
        } else {
          act = { kind: 'xfm', mode: 'move', pid: e.pointerId, sx: wx, sy: wy, origTx: xfm.tx, origTy: xfm.ty };
        }
      }
    }
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    xfm.dragging = true;
    return true;
  }

  function xfmHandleMove(wx, wy, shiftKey) {
    if (!act || act.kind !== 'xfm') return;
    if (act.mode === 'mesh') {
      xfm.mesh[act.r][act.c] = [act.orig[0] + (wx - act.sx), act.orig[1] + (wy - act.sy)];
    } else if (act.mode === 'meshAll') {
      const dx = wx - act.sx, dy = wy - act.sy;
      for (let r = 0; r < xfm.mesh.length; r++) {
        for (let c = 0; c < xfm.mesh[r].length; c++) {
          xfm.mesh[r][c] = [act.origMesh[r][c][0] + dx, act.origMesh[r][c][1] + dy];
        }
      }
    } else if (act.mode === 'corner') {
      xfm.quad[act.idx] = [act.orig[0] + (wx - act.sx), act.orig[1] + (wy - act.sy)];
    } else if (act.mode === 'edge') {
      const dx = wx - act.sx, dy = wy - act.sy;
      const i0 = act.idx, i1 = (act.idx + 1) % 4;
      xfm.quad[i0] = [act.origQuad[i0][0] + dx, act.origQuad[i0][1] + dy];
      xfm.quad[i1] = [act.origQuad[i1][0] + dx, act.origQuad[i1][1] + dy];
    } else if (act.mode === 'moveQuad') {
      const dx = wx - act.sx, dy = wy - act.sy;
      xfm.quad = act.origQuad.map(([x, y]) => [x + dx, y + dy]);
    } else if (act.mode === 'move') {
      xfm.tx = Math.round(act.origTx + (wx - act.sx));
      xfm.ty = Math.round(act.origTy + (wy - act.sy));
    } else if (act.mode === 'scale') {
      const d = Math.max(8, Math.hypot(wx - act.cx0, wy - act.cy0));
      const ratio = clamp(d / act.startDist, 0.08, 6);
      xfm.sx = _r2(clamp(act.origSx * ratio, 0.08, 6));
      xfm.sy = _r2(clamp(act.origSy * ratio, 0.08, 6));
      showHud(`${Math.round(xfm.sx * 100)}%`, 700);
    } else if (act.mode === 'rot') {
      const ang = Math.atan2(wy - act.cy0, wx - act.cx0) * 180 / Math.PI;
      let nr = _r2(act.origRot + (ang - act.startAng));
      if (Math.abs(nr % 90) < 1.5) nr = Math.round(nr / 90) * 90;
      if (shiftKey) nr = Math.round(nr / 15) * 15;
      xfm.rot = nr;
      showHud(`${nr}°`, 700);
    }
    renderXfmPreview(true);
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }

  function _captureXfmSource() {
    _xfmDispose(xfm.srcFull); _xfmDispose(xfm.srcPrev);
    xfm.srcFull = null; xfm.srcPrev = null;
    const snapCv = mkc(W, H);
    const sg_ = snapCv.getContext('2d');
    const prevBK = BK; BK = null;
    try {
      if (xfm.target === 'canvas') {
        for (let i = 0; i < layers.length; i++) {
          const ly = layers[i];
          if (!ly || !ly.vis || ly.lk || ly.isNull) continue;
          paintLayer(sg_, ly, t0());
        }
      } else {
        const l = layers[xfm.layerIdx];
        if (l && l.vis && !l.isNull) paintLayer(sg_, l, t0());
      }
    } finally { BK = prevBK; }

    const box = _findContentBox(snapCv);
    if (!box) { _xfmDispose(snapCv); return false; }
    xfm.box = box;

    const full = mkc(box.w, box.h);
    full.getContext('2d').drawImage(snapCv, box.x, box.y, box.w, box.h, 0, 0, box.w, box.h);
    _xfmDispose(snapCv);
    xfm.srcFull = full;

    // Downsampled preview copy for silky 60fps drag on mobile
    const maxPrev = 512;
    const sc = Math.min(1, maxPrev / Math.max(box.w, box.h));
    xfm.prevScale = sc;
    const prev = mkc(Math.max(2, Math.round(box.w * sc)), Math.max(2, Math.round(box.h * sc)));
    prev.getContext('2d').drawImage(full, 0, 0, prev.width, prev.height);
    xfm.srcPrev = prev;
    return true;
  }

  function _restoreHiddenLayers() {
    for (const h of xfm.hiddenLayers) {
      if (h.l) h.l.vis = h.vis;
    }
    xfm.hiddenLayers = [];
    if (typeof draw === 'function') draw();
  }

  function _hideTargetLayersForPreview() {
    _restoreHiddenLayers();
    if (xfm.target === 'canvas') {
      for (const ly of layers) {
        if (ly && ly.vis && !ly.lk && !ly.isNull) {
          xfm.hiddenLayers.push({ l: ly, vis: ly.vis });
          ly.vis = 0;
        }
      }
    } else {
      const ly = layers[xfm.layerIdx];
      if (ly && ly.vis && !ly.isNull) {
        xfm.hiddenLayers.push({ l: ly, vis: ly.vis });
        ly.vis = 0;
      }
    }
    if (typeof draw === 'function') draw();
  }

  function closeTransformStudio() {
    if (!xfm.active) return;
    xfm.active = false;
    xfm.dragging = false;
    if (_xfmRaf) { cancelAnimationFrame(_xfmRaf); _xfmRaf = 0; }
    _restoreHiddenLayers();
    _xfmDispose(xfm.srcFull); _xfmDispose(xfm.srcPrev);
    xfm.srcFull = null; xfm.srcPrev = null;
    clearDrov();
    const host = document.getElementById('xfm-panel');
    if (host) { host.classList.add('off'); host.innerHTML = ''; }
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
  }

  function commitTransformStudio() {
    if (!xfm.active) return;
    if (typeof snap === 'function') snap(0);
    _restoreHiddenLayers();

    const applyToLayer = (idx) => {
      const l = layers[idx];
      if (!l || l.lk || l.isNull || !l.vis) return false;
      const origBox = xfm.box;
      const lSnap = mkc(W, H);
      const lg = lSnap.getContext('2d');
      const prevBK = BK; BK = null;
      try { paintLayer(lg, l, t0()); } finally { BK = prevBK; }
      const crop = mkc(origBox.w, origBox.h);
      crop.getContext('2d').drawImage(lSnap, origBox.x, origBox.y, origBox.w, origBox.h, 0, 0, origBox.w, origBox.h);
      _xfmDispose(lSnap);

      const warped = mkc(W, H);
      _renderXfmOnto(warped.getContext('2d'), crop, W, H, false);
      _xfmDispose(crop);

      if (!l.draw) {
        const s = { name: l.n, w: W, h: H, draw: 1, fr: [warped], th: '', createdAt: Date.now() };
        warped._dirty = 1;
        refreshSymThumb(s, warped);
        syms.push(s);
        const f = [];
        for (let i = 0; i < frames; i++) f.push({ ...D(), x: W / 2, y: H / 2, v: i === cur ? 1 : 0, sf: 0, ...(i > 0 ? { nk: true } : {}) });
        l.s = syms.length - 1; l.draw = 1; l.lp = 'SF'; l.o = 0; l.f = f;
        delete l.shape; delete l.border; delete l.shadow; delete l.fill; delete l.effects;
      } else {
        const info = ensureCelForCurrentFrame(l);
        if (!info || !info.cel) { _xfmDispose(warped); return false; }
        const cg = info.cel.getContext('2d');
        cg.setTransform(1, 0, 0, 1, 0, 0);
        cg.clearRect(0, 0, info.cel.width, info.cel.height);
        try {
          cg.setTransform(layerMat(l, t0()).inverse());
          cg.drawImage(warped, 0, 0);
        } catch (_) {
          cg.setTransform(1, 0, 0, 1, 0, 0);
          cg.drawImage(warped, 0, 0);
        }
        cg.setTransform(1, 0, 0, 1, 0, 0);
        info.cel._dirty = 1;
        refreshSymThumb(info.s, info.cel);
        _xfmDispose(warped);
      }
      return true;
    };

    if (xfm.target === 'canvas') {
      for (let i = 0; i < layers.length; i++) {
        applyToLayer(i);
      }
    } else {
      applyToLayer(xfm.layerIdx);
    }

    if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
    closeTransformStudio();
    if (typeof sg === 'function') sg();
    if (typeof ui === 'function') ui();
    toast(_t('Transform applied'));
  }

  function renderXfmPanel() {
    const host = document.getElementById('xfm-panel');
    if (!host || !xfm.active) return;

    const sliderRow = (id, label, min, max, step, val, fmtVal) => `
      <div class="xfm-srow">
        <div class="xfm-slbl"><span>${_t(label)}</span><b>${fmtVal}</b></div>
        <div class="xfm-sctrl">
          <button type="button" class="xfm-pm" data-xpm="${id}" data-d="-1">−</button>
          <input type="range" data-xrg="${id}" min="${min}" max="${max}" step="${step}" value="${val}">
          <button type="button" class="xfm-pm" data-xpm="${id}" data-d="1">+</button>
        </div>
      </div>`;

    const repSeg = `
      <div class="xfm-grp">
        <span class="xfm-glbl">${_t('Repeat')}</span>
        <div class="xfm-seg4">
          ${[['off', 'Off'], ['inner', 'Inner'], ['horizon', 'Horizon'], ['full', 'Full']].map(([k, lb]) =>
            `<button type="button" class="${xfm.repeatMode === k ? 'on' : ''}" data-xrep="${k}">${_t(lb)}</button>`
          ).join('')}
        </div>
      </div>`;

    const repeatSliders = `
      ${sliderRow('repX', 'Repeat X', 0.25, 4, 0.05, xfm.repeatX, xfm.repeatX.toFixed(2))}
      ${sliderRow('repY', 'Repeat Y', 0.25, 4, 0.05, xfm.repeatY, xfm.repeatY.toFixed(2))}
      ${sliderRow('phX', 'Phase X', 0, 100, 1, xfm.phaseX, `${Math.round(xfm.phaseX)}%`)}
      ${sliderRow('phY', 'Phase Y', 0, 100, 1, xfm.phaseY, `${Math.round(xfm.phaseY)}%`)}`;

    let body = '';
    if (xfm.tab === 'trans') {
      body = `
        <div class="xfm-btnrow">
          <button type="button" class="xfm-chip" id="xfm-fh">⇄ ${_t('Flip H')}</button>
          <button type="button" class="xfm-chip" id="xfm-fv">⇅ ${_t('Flip V')}</button>
          <button type="button" class="xfm-chip" id="xfm-rst">↺ ${_t('Reset')}</button>
        </div>
        ${sliderRow('rot', 'Rotation', -180, 180, 0.1, xfm.rot, `${xfm.rot.toFixed(2)}°`)}
        ${repSeg}
        ${repeatSliders}`;
    } else if (xfm.tab === 'persp') {
      body = `
        <div class="xfm-tog">
          <span>${_t('Perspective')}</span>
          <button type="button" class="xfm-sw${xfm.perspective ? ' on' : ''}" id="xfm-persp-tog" aria-pressed="${xfm.perspective}"></button>
        </div>
        ${repSeg}
        ${repeatSliders}`;
    } else {
      body = `
        ${sliderRow('order', 'Draw Order', 1, 4, 1, xfm.drawOrder, String(xfm.drawOrder))}
        ${sliderRow('divX', 'X Divisions', 1, 6, 1, xfm.divX, String(xfm.divX))}
        ${sliderRow('divY', 'Y Divisions', 1, 6, 1, xfm.divY, String(xfm.divY))}
        ${sliderRow('smooth', 'Smoothness', 0, 100, 1, xfm.smoothness, `${Math.round(xfm.smoothness)}%`)}
        <div class="xfm-tog">
          <span>${_t('Repeat')}</span>
          <button type="button" class="xfm-sw${xfm.meshRepeat ? ' on' : ''}" id="xfm-mrep-tog" aria-pressed="${xfm.meshRepeat}"></button>
        </div>
        ${repeatSliders}`;
    }

    host.innerHTML = `
      <div class="xfm-wrap">
        <div class="xfm-card">
          <div class="xfm-tabs">
            <button type="button" class="${xfm.tab === 'trans' ? 'on' : ''}" data-xtab="trans"><b>✥</b><span>${_t('Translate Scale')}</span></button>
            <button type="button" class="${xfm.tab === 'persp' ? 'on' : ''}" data-xtab="persp"><b>⌗</b><span>${_t('Perspective Form')}</span></button>
            <button type="button" class="${xfm.tab === 'mesh' ? 'on' : ''}" data-xtab="mesh"><b>⊞</b><span>${_t('Mesh Form')}</span></button>
          </div>
          <div class="xfm-body">
            ${body}
            <div class="xfm-tog">
              <span>${_t('Interpolation')}</span>
              <button type="button" class="xfm-sw${xfm.interpolation ? ' on' : ''}" id="xfm-interp-tog" aria-pressed="${xfm.interpolation}"></button>
            </div>
            <div class="xfm-grp">
              <span class="xfm-glbl">${_t('Target')}</span>
              <div class="xfm-seg2">
                <button type="button" class="${xfm.target === 'layer' ? 'on' : ''}" data-xtgt="layer">${_t('Current Layer')}</button>
                <button type="button" class="${xfm.target === 'canvas' ? 'on' : ''}" data-xtgt="canvas">${_t('Canvas')}</button>
              </div>
            </div>
          </div>
        </div>
        <div class="xfm-side">
          <button type="button" class="xfm-ok" id="xfm-ok" aria-label="${_t('Apply')}">✓</button>
          <button type="button" class="xfm-rst-ic" id="xfm-rst-all" title="${_t('Reset')}">↺</button>
          <button type="button" class="xfm-no" id="xfm-cancel" aria-label="${_t('Cancel')}">×</button>
        </div>
      </div>`;

    host.querySelectorAll('[data-xtab]').forEach(b => {
      b.onclick = () => {
        const next = b.dataset.xtab;
        if (next === xfm.tab) return;
        xfm.tab = next;
        if (next === 'mesh' && !xfm.mesh.length) _rebuildMeshFromBox();
        renderXfmPanel();
        renderXfmPreview(false);
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      };
    });

    host.querySelectorAll('[data-xrep]').forEach(b => {
      b.onclick = () => {
        xfm.repeatMode = b.dataset.xrep;
        renderXfmPanel();
        renderXfmPreview(false);
      };
    });

    host.querySelectorAll('[data-xtgt]').forEach(b => {
      b.onclick = () => {
        const nt = b.dataset.xtgt;
        if (nt === xfm.target) return;
        _restoreHiddenLayers();
        xfm.target = nt;
        if (!_captureXfmSource()) {
          xfm.target = nt === 'canvas' ? 'layer' : 'canvas';
          _captureXfmSource();
          toast(_t('Target is empty'));
        }
        _resetXfmGeometry();
        _hideTargetLayersForPreview();
        renderXfmPanel();
        renderXfmPreview(false);
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      };
    });

    const pTog = host.querySelector('#xfm-persp-tog');
    if (pTog) pTog.onclick = () => { xfm.perspective = !xfm.perspective; renderXfmPanel(); renderXfmPreview(false); };
    const mTog = host.querySelector('#xfm-mrep-tog');
    if (mTog) mTog.onclick = () => { xfm.meshRepeat = !xfm.meshRepeat; renderXfmPanel(); renderXfmPreview(false); };
    const iTog = host.querySelector('#xfm-interp-tog');
    if (iTog) iTog.onclick = () => { xfm.interpolation = !xfm.interpolation; renderXfmPanel(); renderXfmPreview(false); };

    const fh = host.querySelector('#xfm-fh');
    if (fh) fh.onclick = () => { xfm.flipX = !xfm.flipX; renderXfmPreview(false); if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV(); };
    const fv = host.querySelector('#xfm-fv');
    if (fv) fv.onclick = () => { xfm.flipY = !xfm.flipY; renderXfmPreview(false); if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV(); };
    const rst = host.querySelector('#xfm-rst');
    if (rst) rst.onclick = () => { _resetXfmGeometry(); renderXfmPanel(); renderXfmPreview(false); if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV(); };
    const rstAll = host.querySelector('#xfm-rst-all');
    if (rstAll) rstAll.onclick = () => {
      xfm.repeatMode = 'off'; xfm.meshRepeat = false; xfm.repeatX = 1; xfm.repeatY = 1; xfm.phaseX = 0; xfm.phaseY = 0;
      _resetXfmGeometry(); renderXfmPanel(); renderXfmPreview(false);
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
    };

    const applySliderVal = (id, val) => {
      if (id === 'repX') xfm.repeatX = _r2(clamp(val, 0.25, 4));
      else if (id === 'repY') xfm.repeatY = _r2(clamp(val, 0.25, 4));
      else if (id === 'phX') xfm.phaseX = clamp(Math.round(val), 0, 100);
      else if (id === 'phY') xfm.phaseY = clamp(Math.round(val), 0, 100);
      else if (id === 'rot') xfm.rot = _r2(clamp(val, -180, 180));
      else if (id === 'order') xfm.drawOrder = clamp(Math.round(val), 1, 4);
      else if (id === 'divX') _resampleMesh(clamp(Math.round(val), 1, 6), xfm.divY);
      else if (id === 'divY') _resampleMesh(xfm.divX, clamp(Math.round(val), 1, 6));
      else if (id === 'smooth') xfm.smoothness = clamp(Math.round(val), 0, 100);
    };

    host.querySelectorAll('[data-xrg]').forEach(inp => {
      inp.oninput = () => {
        const id = inp.dataset.xrg;
        applySliderVal(id, parseFloat(inp.value));
        const row = inp.closest('.xfm-srow');
        const b = row ? row.querySelector('b') : null;
        if (b) {
          if (id === 'repX') b.textContent = xfm.repeatX.toFixed(2);
          else if (id === 'repY') b.textContent = xfm.repeatY.toFixed(2);
          else if (id === 'phX') b.textContent = `${xfm.phaseX}%`;
          else if (id === 'phY') b.textContent = `${xfm.phaseY}%`;
          else if (id === 'rot') b.textContent = `${xfm.rot.toFixed(2)}°`;
          else if (id === 'order') b.textContent = String(xfm.drawOrder);
          else if (id === 'divX') b.textContent = String(xfm.divX);
          else if (id === 'divY') b.textContent = String(xfm.divY);
          else if (id === 'smooth') b.textContent = `${xfm.smoothness}%`;
        }
        renderXfmPreview(true);
        if (id === 'divX' || id === 'divY' || id === 'smooth' || id === 'rot') {
          if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
        }
      };
      inp.onchange = () => renderXfmPreview(false);
    });

    host.querySelectorAll('[data-xpm]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.xpm;
        const dir = Number(btn.dataset.d) || 1;
        const steps = { repX: 0.05, repY: 0.05, phX: 1, phY: 1, rot: 0.1, order: 1, divX: 1, divY: 1, smooth: 5 };
        const curMap = { repX: xfm.repeatX, repY: xfm.repeatY, phX: xfm.phaseX, phY: xfm.phaseY, rot: xfm.rot, order: xfm.drawOrder, divX: xfm.divX, divY: xfm.divY, smooth: xfm.smoothness };
        applySliderVal(id, (curMap[id] ?? 0) + dir * (steps[id] || 1));
        renderXfmPanel();
        renderXfmPreview(false);
        if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      };
    });

    const okBtn = host.querySelector('#xfm-ok');
    if (okBtn) okBtn.onclick = commitTransformStudio;
    const noBtn = host.querySelector('#xfm-cancel');
    if (noBtn) noBtn.onclick = closeTransformStudio;
  }

  function openTransformStudio(initialTab = 'persp') {
    if (xfm.active) {
      if (initialTab && ['trans', 'persp', 'mesh'].includes(initialTab)) xfm.tab = initialTab;
      renderXfmPanel();
      if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
      return;
    }
    const l = layers[sel];
    if (!l && !layers.length) return toast(_t('Create or import a layer first'));
    xfm.layerIdx = (l && !l.isNull && !l.lk) ? sel : layers.findIndex(x => x && x.vis && !x.isNull && !x.lk);
    if (l && l.lk && xfm.layerIdx < 0) return toast(_t('This layer is locked'));
    if (typeof closePopovers === 'function') closePopovers();
    if (state.panelOpen) setPanelOpen(false);
    setSpecialPanelOpen(false);
    state.fillPanelOpen = false;
    const fp = document.getElementById('fill-panel'); if (fp) fp.classList.add('off');
    stopPlay();

    xfm.target = (l && !l.isNull && !l.lk) ? 'layer' : 'canvas';
    xfm.tab = ['trans', 'persp', 'mesh'].includes(initialTab) ? initialTab : 'persp';
    xfm.repeatMode = 'off';
    xfm.meshRepeat = false;
    xfm.repeatX = 1.0;
    xfm.repeatY = 1.0;
    xfm.phaseX = 0;
    xfm.phaseY = 0;
    xfm.interpolation = true;
    xfm.drawOrder = 1;
    xfm.divX = 3;
    xfm.divY = 3;
    xfm.smoothness = 100;
    xfm.perspective = true;

    if (!_captureXfmSource()) {
      if (xfm.target === 'layer') {
        xfm.target = 'canvas';
        if (!_captureXfmSource()) return toast(_t('Layer is empty'));
      } else {
        return toast(_t('Layer is empty'));
      }
    }

    _resetXfmGeometry();
    xfm.active = true;
    _hideTargetLayersForPreview();
    syncDrovSize();
    const host = document.getElementById('xfm-panel');
    if (host) host.classList.remove('off');
    renderXfmPanel();
    renderXfmPreview(false);
    if (typeof window.__SMM_SYNC_OV === 'function') window.__SMM_SYNC_OV();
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
    openSpecialPanel,
    openFillPanel,
    openFontPicker,
    openTransformStudio,
    closeTransformStudio,
    exportGradPreset,
    importGradPreset,
    closePanel: () => {
      setPanelOpen(false); setSpecialPanelOpen(false);
      state.fillPanelOpen = false;
      const fp = document.getElementById('fill-panel'); if (fp) fp.classList.add('off');
      const fnp = document.getElementById('font-picker'); if (fnp) fnp.classList.add('off');
      if (xfm.active) closeTransformStudio();
    },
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
    cutSelectionToNewSymbol,
    editTextLayer,
    openText: (wx, wy) => openTextModal(wx, wy, -1),
    importBrushFile,
    exportActiveBrush,
    syncDrov: syncDrovSize,
    syncUI: () => { syncRailUI(); syncSubBar(); syncLassoBar(); applyMirrorCss(); },
    stepSize: stepBrushSize,
    drawOv,
    refreshLang: () => { syncQuickPop(); syncSubBar(); syncLassoBar(); if (state.panelOpen) renderPanel(); if (state.specialPanelOpen) renderSpecialPanel(); if (xfm.active) renderXfmPanel(); },
  };
})();
