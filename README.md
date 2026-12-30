# Toon Forge — Complete Feature Reference & User Guide

**Toon Forge** is a mobile-first 2D drawing, frame-by-frame animation, keyframe motion graphics, and audio-reactive **Visualizer Studio** built for Android APK, Windows `.exe`, Linux `.AppImage`, and Web/PWA.

> **Latest version:** `v1.1.1-bugfix` — see [RELEASE_NOTES.md](./RELEASE_NOTES.md) and [CHANGELOG.md](./CHANGELOG.md).

---

## Table of Contents / Índice

1. [Platforms & Installation](#platforms--installation)
2. [Home Hub (Projects & Movies)](#1-home-hub-projects--movies)
3. [Drawing Studio & Custom Brushes](#2-drawing-studio--custom-brushes)
4. [Special Pen, Fill, Lasso, Gradation, Text & Canvas](#3-special-pen-fill-lasso-gradation-text--canvas)
5. [Transform Studio, Pivot & 32× Zoom](#4-transform-studio-pivot--32-zoom)
6. [Layers, Parts, Folders & Masks](#5-layers-parts-folders--masks)
7. [Frame-by-Frame Mode](#6-frame-by-frame-mode)
8. [Keyframe Mode (Motion Graphics)](#7-keyframe-mode-motion-graphics)
9. [Visualizer Studio (Audio-Reactive Composition)](#8-visualizer-studio-audio-reactive-composition)
10. [Multi-Track Audio Editor & Playlist](#9-multi-track-audio-editor--playlist)
11. [Virtual Camera](#10-virtual-camera)
12. [Complete Catalog Lists (Every Item)](#11-complete-catalog-lists-every-item)
13. [Export Formats & Storage Folders](#12-export-formats--storage-folders)
14. [Shortcuts & Touch Gestures](#13-shortcuts--touch-gestures)
15. [Guia Rápido em Português (BR)](#guia-rápido-em-português-br)
16. [Build Locally & GitHub Actions](#build-locally--github-actions)

---

## Platforms & Installation

| Platform | Artifact | Notes |
| --- | --- | --- |
| **Android** | `ToonForge-v1.1.1-bugfix-debug.apk` | Capacitor 6 wrapper with MediaStore + `@capacitor/share` native Save/Share sheet |
| **Windows (Installer)** | `ToonForge-v1.1.1-bugfix-Setup.exe` | Electron desktop wrapper with NSIS installer |
| **Windows (Portable)** | `ToonForge-v1.1.1-bugfix-Portable.exe` | Single executable, no installation required |
| **Linux** | `ToonForge-v1.1.1-bugfix-Linux-x64.AppImage` | `chmod +x` and run; loopback server `127.0.0.1:47831` for persistent `IndexedDB` |
| **Web / PWA** | `npm run build` | Installable offline Progressive Web App with Service Worker caching |

---

## 1. Home Hub (Projects & Movies)

- **Projects tab & Movies tab**: browse, search, sort, and organize saved projects and exported films.
- **Create new project (`+` FAB)**: pick mode (**Frame-by-Frame**, **Keyframe**, or **Visualizer**), canvas resolution/aspect ratio, FPS, and background (including transparent).
- **Drawer menu**: open **`.forge`** project files, import **spritemaps** (`spritemap1.png` + `spritemap1.json` + `Animation.json`), and view **Shortcuts & gestures**.
- **Long-press / right-click menus (`TFBindHold`)**: hold (~420 ms) or right-click any project card, movie, folder, part, layer, frame card, or timeline item to open contextual actions (rename, duplicate, delete, export, etc.).
- **Settings**: Light / Dark / Auto theme, custom chromatic accent color picker, **English / Português / Español** interface, performance mode, stylus-only drawing toggle, and option to hide Drawing Mode when focusing purely on animation.

**How to use:** Tap **`+`** on the Home screen → select **Frame-by-Frame**, **Keyframe**, or **Visualizer** → tap the project card anytime to resume where you left off (auto-saved locally via `IndexedDB`).

---

## 2. Drawing Studio & Custom Brushes

### 7-Tab Brush Studio
Open the brush icon and tap the active brush to edit across 7 tabs: **`Basic`**, **`Fade`**, **`Shape`**, **`Jitter`**, **`Type`**, **`Dynamics`**, and **`Settings`**.

- **29 built-in brush presets**:
  Dip Pen (Hard), Dip Pen (Soft), Felt Tip Pen, G-Pen, Mapping Pen, Brush Pen, Glass Pen, Pencil (Graphite), Mechanical Pencil, Rough Pencil, Charcoal, Soft Pastel, Airbrush (Normal), Airbrush (Soft), Alcohol Marker, Flat Highlighter, Watercolor (Real), Watercolor (Wet), Oil Paint, Acrylic Bristle, Flat Brush, Calligraphy, Neon Glow, Smudge Blend, Pixel Pen, Dotted Line, Sparkle Scatter, Ink Splatter, Screentone.
- **8 built-in eraser presets**:
  Hard Eraser, Precision Eraser, Felt Tip Eraser, Soft Eraser, Airbrush Eraser, Kneaded Eraser, Texture Eraser, Pixel Eraser.
- **21 built-in tip shapes**:
  `round`, `soft`, `square`, `roundedSq`, `ellipse`, `callig`, `flat`, `chisel`, `triangle`, `diamond`, `hex`, `star`, `sparkle`, `heart`, `dot4`, `cross`, `grain`, `pencil`, `charcoal`, `spray`, `bristle`.
- **10 built-in textures** (plus `None`):
  Paper, Cold Press, Canvas, Linen, Noise, Halftone, Lines, Crosshatch, Wood, Speckle.
- **Custom PNG tips & textures**: upload any image as a brush tip or paper texture (up to 10 MB).
- **Specialized stroke engines**: `bristle` (multi-bristle count/gap), `oil`, `watercolor` (wet edge), `neon` (glow), `marker`, `smudge`, `pixel`.
- **Dual Brush**: combine a secondary tip with independent scale and opacity.
- **Stroke controls**: stroke blend modes, tip invert/flip/random-flip, `Linear` / `Smooth` / `Sharp` fade shapes, pressure / velocity / tilt dynamics.
- **Stabilizer**: `Real-time`, `Lazy Rope`, and `After` smoothing modes.
- **Preset import/export**: share brushes as **`.toonblush`** and erasers as **`.tooneraser`** files.

**How to use:** Press **`B`** (Brush) or **`X`** (swap Eraser). Tap the active brush to open the 7-tab studio, customize parameters, or import/export `.toonblush`/`.tooneraser`.

---

## 3. Special Pen, Fill, Lasso, Gradation, Text & Canvas

- **Special Pen (8 tools)**:
  1. **Liquify Pen** (5 modes)
  2. **Lasso Fill** (`Overlap`, `Saturate`, `Exclude`)
  3. **Lasso Eraser**
  4. **Clone Stamp (Relative)**
  5. **Clone Stamp (Fixed)**
  6. **Clone Stamp (Move)**
  7. **Parallel Gradation Pen**
  8. **Concentric Gradation Pen**
- **Gradation Editor**: preset picker, curve popover, `None` extend mode, favorite gradients, and **`.forgegrad`** import/export.
- **Paint Bucket Pro**: opacity/color boundary detection, expansion, gap closing, unpainted-region recognition, paint under line, and reference layer mode.
- **Direct Lasso Auto-Cut**: `Freehand`, `Rect`, `Ellipse`, and `Magic Wand` selections to cut, copy, move, or transform pieces immediately.
- **6-Tab Live Text Studio**: editable text layers with styling, outline, shadow, alignment, and offline **`.ttf` / `.otf` / `.woff` / `.woff2`** custom font imports (mirrored to `Documents/Toon Forge/Fonts/`).
- **Shapes, Eyedropper & Symmetry Guides**: quick vector shapes, **`I`** eyedropper, and mirror/symmetry drawing guides.
- **Canvas (`Tela`) 3×3 Menu**: resize canvas with 3×3 anchor grid, crop, resize/DPI, color mode, rotate 90°, and flip H/V.

**How to use:** Select any tool from the drawing dock. For **Clone Stamp**, pick the source point first then paint. For **Fill**, enable *Reference layer* to fill clean colors on a layer underneath your ink lineart.

---

## 4. Transform Studio, Pivot & 32× Zoom

- **3-Tab Transform Studio**:
  1. **`Translate Scale`**: position, scale X/Y, rotation, skew, flip H/V, and pivot placement.
  2. **`Perspective Form`**: true projective homography with 4 corner & 4 edge handles.
  3. **`Mesh Form`**: smooth Catmull-Rom `(divX+1) × (divY+1)` grid deformation.
- **Tiling & Target controls**: `Repeat` (`Off`, `Inner`, `Horizon`, `Full`), `Repeat X/Y`, `Phase X/Y`, `Interpolation`, and `Target` (`Current Layer` / `Canvas`).
- **Unified Normal & Folder Pivot System**:
  - Identical crisp visuals for normal layers and folders (dashed tether line from center, white/black/accent dot, crosshair active ring).
  - Drag anywhere on canvas while in Pivot mode, or tap **Move pivot** in Transform.
  - **Auto-return to Move** right after releasing a pivot drag (in Keyframe Mode, automatically switches Transform tab back to **Position**).
  - **Double-tap pivot** to re-center.
  - **Frame Mode non-destructive zeroing**: moving a pivot resets displayed angle to **`0.00°`** without shifting artwork or losing sharpness. Keyframe Mode keeps absolute angles intact for interpolation curves.
- **Slow Precision Mode (`0.25×`)**: toggle **`0.25×`** on the selection bar (or hold `Shift` on desktop for move/scale) for 25%-speed nudging, stretching, rotation, skew, perspective, and pivot adjustments with snapping off.
- **Zoom `10%` – `3200%` (`0.1×` – `32×`)**: smooth pinch-zoom, automatic 2-decimal precision HUD above `200%` zoom or in `0.25×` mode, and automatic snap disable above `350%`.
- **Zero-jump handles**: exact off-center grab offsets on corner/edge/rotate handles so stretching glides smoothly from pixel zero.
- **Lasso/Box Multi-Select**: move, scale, and rotate multiple elements together.

**How to use:** Select a layer → press **`V`** (Move), **`S`** (Scale/Transform), **`R`** (Rotate), **`K`** (Skew), or **`P`** (Perspective). Tap **Move pivot** → drag anywhere → release to jump straight back to Move.

---

## 5. Layers, Parts, Folders & Masks

- **Layers panel**: collapsible folders (transformable groups that move all children together), live preview thumbnails, rename, duplicate (`Ctrl+D`), reorder, delete, visibility toggle, **full layer lock**, **alpha lock (`/`)**, **clipping mask**, **selection-from-opacity**, guide layers (excluded from export), outline mode, background switches, blend modes, and opacity slider.
- **Parts library (`Tab`)**: reusable PNG cutout pieces and symbols inside collapsible folders, including **PNG Characters** helper.
- **Parenting & Null objects**: link child layers to parent/null rigs for hierarchical animation.

**How to use:** Open Layers (`L`) → create a folder to group parts → drag layers inside → move/rotate the folder to transform the whole rig. Long-press any layer or folder for quick actions.

---

## 6. Frame-by-Frame Mode

- **Automatic starter drawing layer**: new or empty Frame-by-Frame projects begin ready to draw immediately.
- **Frame controls**: add new frame (`N`), empty/blank keyframe (`F7`), add/remove hold (`F5` / `Shift+F5`), insert/clear keyframe (`F6` / `Shift+F6`), duplicate, delete (`Del`), and layer in/out frame ranges.
- **Enhanced Onion Skin (`O`)**: ghost previous/next frames with tinting for smooth in-betweens.
- **Edit Multiple Frames (EMF)**: transform or move across a span of frames simultaneously.
- **Playback & Loop Range**: theater-fit fullscreen playback that restores exact zoom/pan when stopped.

**How to use:** Draw on frame 1 → tap **`+`** (`N`) or **`F7`** for a blank frame → enable **Onion Skin (`O`)** to trace motion → press **`Space`** to preview.

---

## 7. Keyframe Mode (Motion Graphics)

- **Compact Keyframe chrome**: unified top bar, side-docked inspector on desktop/landscape, collapsible timeline.
- **Empty-state quick add bar**: 1-tap tiles for **Image**, **Draw**, **Shape**, **Text**, and **More**.
- **Clip sliding & edge trimming**: hold and drag any timeline bar to shift the clip and all its keyframes together (with auto-scroll, soft snap, and auto-grow); drag clip edges to trim duration.
- **Continuous rotation scrub dial**: unwrapped angle range (`[-3600°, 3600°]`), live turns counter, and quick chips (`−90°`, `−45°`, `0°`, `45°`, `90°`, `180°`).
- **Cubic Bezier & spring curve editor**: smooth custom timing curves between any two keyframes.
- **54 built-in Keyframe effects across 11 categories** (with lazy live previews) + **16 motion presets** + **54 vector shapes with Edit Points** (border & shadow styling).

**How to use:** Tap **Image / Draw / Shape / Text** → move the playhead → change position/scale/rotation/opacity → tap the diamond (**`F6`**) to record a keyframe → adjust easing curve between keyframes.

---

## 8. Visualizer Studio (Audio-Reactive Composition)

A full multi-layer visual composition environment where every element is independent and freely stackable:

- **Blank White Default Project**: new Visualizer projects open completely clean on a pure white canvas with zero pre-loaded text, shapes, or EQ elements (all 7 templates remain available in **Library → Presets**).
- **Zero-emoji vector symbol UI**: matches Keyframe Mode design tokens in light and dark themes.
- **Independent Layer Composition**: stack **Background/Scenery**, **Visualizers**, **Images/PNGs**, **Drawings from Canvas**, **Vector Shapes**, **Text**, **Particles**, and **Groups** in any order.
- **Layer Controls**: rename, duplicate, delete, hide/show, lock/unlock, reorder, group/ungroup, opacity, blend modes, masks/clipping, alignment (X/Y/Center), distribution, start/end duration, **Replace Element** swap mode.
- **Scenery (`Cenário`) Tab**:
  - **8 presets**: Noite Neon, Pôr do Sol, Chuva Lo-Fi, Ouro Vinil, Papel Claro, Esmeralda, Fogo & Brasa, Viagem Warp.
  - **10 background modes**: Gradiente, Radial, Aurora, Grid 3D, Starfield, Ondas, Túnel, Halftone, Sólida, Imagem/GIF (with motion modes: Estático, Rolar, Flutuar, Pulso Zoom, Balanço, Girar).
  - **9 atmosphere FX**: Nenhum, Estrelas, Chuva, Neve, Bokeh, Brasas, Nuvens, Velocidade, Grade 3D.
  - Controls for 3 colors, angle, color shift, speed, beat reaction, blur, intensity, FX count/size/opacity/angle.
- **BPM & Pulo da Tela (Beat Zoom) — Single Unified Button (`126 BPM`)**:
  - Tap the **`BPM`** button in the transport bar (or open the top card in **`Cenário`**) to configure:
    - **Tempo (40–240 BPM)**: numeric input, **Tap Tempo**, **`÷2`**, **`×2`**, **Auto BPM** detection from loaded audio, and **Offset** (`-0.25s` to `+0.25s`).
    - **Pulo da Tela (Beat Zoom)** (`0%`–`24%` + quick chips `Desligar`, `6%`, `10%`, `16%`, `22%`) with **3 modes**:
      - **`Só BPM`**: jumps steadily on the fixed BPM rhythm, **ignoring audio volume/bass completely** (selecting `Só BPM` when strength is `0%` auto-sets it to `8%`).
      - **`Misto`**: combines the fixed BPM rhythm with real audio bass.
      - **`Só Áudio`**: jumps purely from real audio bass/volume.
- **Multi-Track Audio in Visualizer**: import 3, 4, 5+ audio tracks at once; per-track **volume**, **mute**, **solo**, **pan**, **waveform**, **position**, **trim**, **split**, **duplicate**, **rename**; route any visualizer or audio-reactive event to **Master Mix** or any specific track.
- **Timeline Controls**: collapsible & resizable height grip, **timeline zoom** slider (`15`–`320 px/s`) + `-` / `+` / **Fit**, **Add Group**, **Add Marker**, **Split**, **Snap**, expandable automation lanes showing diamond keyframes directly on the timeline.
- **Intuitive Keyframes & Events Editor**:
  - **Inline diamond buttons** right next to every animatable slider in Properties — tap to add/remove a keyframe at the current playhead time.
  - **`AUTO` keyframe toggle**: when enabled, dragging on the canvas or adjusting any slider automatically records a keyframe at the playhead.
  - **Clickable mini keyframe strip** with playhead indicator and keyframe dots.
  - **Transport**: **`◀ KF`** (previous), **`Gravar KF` / `Remover KF`**, **`KF ▶`** (next).
  - **1-tap quick keyframe recipes**: `0° → 360°`, `Fade In`, `Fade Out`, `Zoom Pop`, `Pulso`, `Slide ↑`, `Limpar`.
  - **Curve presets & interactive Bezier SVG**: `Linear`, `Suave`, `Acelera`, `Freia`, `Elástico`, `Quica`, `Corte`, plus draggable control points for custom velocity curves.
  - **Áudio Reativo tab**: 5 one-tap recipes (`Pulsar no Grave`, `Pular no Grave`, `Balanço no Beat`, `Brilho no Agudo`, `Reação no Médio`), live audio level meters, Portuguese band labels (`Grave / Bass`, `Médio / Mid`, `Agudo / High`, `Volume / RMS`, `Pico / Peak`, `Batida / Beat`), response curves, smart auto min/max ranges per property, sensitivity, smoothing, and per-track audio source selection.
- **Visualizer Preview & Performance**: aspect ratio selector, preview quality selector, **Performance Mode**, safe guides, snap guides, and floating stage selection bar.
- **Visualizer Export Studio**: **MP4**, **WebM**, **GIF (10s)**, **Audio (MP3)**, **Frame (PNG)**; resolutions **720p / 1080p / 1440p**; **24 / 30 / 60 FPS**; **Full / Custom** time range; audio bitrate **128 / 192 / 320 kbps**; live progress bar & cancel button.

**How to use (Example):**
1. Open a new **Visualizer** project (starts clean white).
2. Tap **Add Audio** → import one or more tracks.
3. Tap **`120 BPM`** → pick **`Só BPM`** if you want pure BPM screen bounce (with zero audio interference).
4. Open **Library** → add a **Visualizer**, **Shape**, **Text**, or **Image/PNG** (each is an independent layer).
5. Select any element → tap the **diamond** beside a slider (or open **Events** and turn on **`AUTO`**) to animate rotation, scale, position, opacity, or effect strength.
6. Tap **Export** to render MP4/WebM/GIF/MP3/PNG.

---

## 9. Multi-Track Audio Editor & Playlist

- **Built-in waveform editor** (`A`): import audio files, **record from microphone**, trim, split, duplicate, loop, volume, and fade controls synced to animation playback and video export.
- **Music Playlist** (`M`): play local/external music tracks while drawing or animating.

---

## 10. Virtual Camera

- Press **`C`** to toggle the virtual camera frame.
- Animate pan, zoom, and rotation shots across Frame-by-Frame or Keyframe timelines; exports honor the camera crop automatically.

---

## 11. Complete Catalog Lists (Every Item)

### Visualizer Studio — 54 Visualizers
- **Bars**: Classic Spectrum, Mirrored Spectrum, Vertical Spectrum, Horizontal Spectrum, Audio Equalizer, Dual Spectrum, Frequency Bars, 3D Sound Pillars, Step Pyramid, Stereo VU Meters.
- **Circular**: Circular Spectrum, Circular Waveform, Frequency Ring, Spiral Spectrum, Radial Waveform, Spectrum Circle, Audio Halo, Frequency Orbit, Radial Spectrum, Radar Sweep, Vinyl Disc, Compass Rose, Circular Dots, Arc Gauge.
- **Waves**: Waveform, Oscilloscope, Audio Lines, Waveform Mirror, Audio Ribbon, Multi-Wave Spectrum, Lissajous Figure, Heartbeat ECG, DNA Helix, Filled Waveform, Audio Mountains, Aurora Curtain, Waterfall 3D.
- **Geometric**: Frequency Tunnel, Audio Rings, Audio Grid, Spectrum Tunnel, Audio Pulse, Starburst, Audio Kaleidoscope, Neon Hexgrid, Prism Diamond, Checker Pulse.
- **Particles**: Audio Particles, Audio Dots, Audio Vortex, Matrix Rain, Laser Beams, Bubble Pop, Lightning Arc.

### Visualizer Studio — 54 Effects
- **Blur**: Blur, Motion Blur, Radial Blur, Directional Blur, Tilt Shift, Zoom Blur, Soft Focus, Echo Trail.
- **Light**: Glow, Inner Glow, Outer Glow, Shadow, Outline, Vignette, Bloom, Light Leak, Spotlight, Sun Rays.
- **Color**: Brightness, Contrast, Saturation, Hue Shift, Grayscale, Invert, Color Correction, Posterize, Sepia, Duotone (dual color pickers), Warm / Cool, Matte Fade, Solarize, Channel Swap.
- **Distort**: Chromatic Aberration, RGB Split, Distortion, Ripple, Displacement, Lens Distortion, VHS Tracking, Kaleidoscope, Mirror X, Mirror Y, Wave Shear.
- **Stylize**: Pixelation, Mosaic, Noise, Grain, Sharpen, Emboss, CRT Scanlines, Halftone Dots, Cinema Bars, Film Frame, Edge Detect.

### Visualizer Studio — 54 Animations
- **Entrance**: Fade In, Zoom In, Rotation, Elastic Scale, Slide Left, Slide Right, Slide Up, Slide Down, Pop In, Drop In, Rise Fade, Spin Zoom In, Flip In X, Flip In Y, Snap Pop.
- **Exit**: Fade Out, Zoom Out, Pop Out, Drop Out, Spin Out, Slide Out Left, Slide Out Right.
- **Loop**: Continuous Rotation, Bounce, Shake, Floating, Pulse, Breathing, Swing, Pendulum, Spiral Movement, Circular Movement, Random Drift, Wave Movement, Flicker, Stretch, Squash, Looping Zoom, Smooth Floating, Figure Eight, Heartbeat, Wobble, Jiggle, Orbit Tilt, Glitch Hop, Rubber Band, Slow Sway, Strobe Flash, Counter Spin.
- **Audio**: Audio Reactive Movement, Bass Punch, Beat Shake, Audio Spin, Treble Spark.

### Visualizer Studio — 36 Shapes
Circle, Square, Rounded Rect, Capsule, Diamond, Triangle, Pentagon, Hexagon, Octagon, Star, Sparkle, Ring, Cross, Heart, Arrow, Music Note, Crescent, Bolt, Four-Star, Cloud, Drop, Leaf, Crown, Shield, Chevron, Plus, Bar, Slant Box, Trapezoid, Burst 8, Burst 12, Arch, Play, Pause, Wave Badge, Vinyl.

### Visualizer Studio — Presets & Templates
- **7 Composition Templates**: Blank White (default), Studio Pulse, Club Ring, Lo-Fi Rain, Hex Tunnel, Editorial Paper, Golden Halo.
- **14 Visualizer Presets**: Studio Dual, Club Equalizer, Golden Halo, Hex Tunnel, Spiral Pop, Green Scope, Matrix Drop, Vinyl Gold, Neon DNA, Pulse Monitor, Ice Pillars, Dusk Peaks, Club Lasers, Storm Arc.
- **16 FX Presets**: Soft Glow, Retro Tape, Dreamy Soft, Cinema Punch, Pixel Arcade, RGB Glitch, Noir B&W, Sticker Outline, Warm Sunset, CRT Monitor, Cinema Scope, Comic Print, Cyber Duotone, VHS 90s, Vintage Sepia, Neon Edges.
- **12 Text Presets**: Bold Title, Editorial Serif, Retro Synth, Pixel HUD, Street Tag, Card Label, Ink Clean, Poster Caps, Royal Gold, Comic Pop, Soft Script, Tape Badge.
- **36 Google Fonts** (plus unlimited custom imports):
  - *Sans Serif*: DM Sans, Plus Jakarta Sans, Outfit
  - *Bold*: Anton, Archivo Black, Black Ops One
  - *Rounded*: Fredoka, Nunito, Baloo 2
  - *Geometric*: Montserrat, Syne, Space Grotesk
  - *Serif*: Playfair Display, Cinzel, Merriweather
  - *Display*: Bangers, Righteous, Russo One
  - *Retro*: Audiowide, Orbitron, Monoton
  - *Vintage*: Abril Fatface, Lobster, Rye
  - *Pixel*: Press Start 2P, Silkscreen, VT323
  - *Handwritten*: Permanent Marker, Caveat, Pacifico
  - *Decorative*: Creepster, Bungee, Rubik Glitch
  - *Condensed*: Bebas Neue, Oswald, Teko

### Keyframe Mode — 54 Effects (11 Categories)
Exposure / Gamma, Brightness & Contrast, Hue Shift, Saturation, Colorize / Tint, Invert Colors, Grayscale, Sepia, Threshold, Posterize, Temperature, Vignette, Glow, Outer Stroke, Drop Shadow, Inner Glow, Edge Detect, Gaussian Blur, Directional Blur, Zoom Blur, Pixelate / Mosaic, Wave Warp, Pinch / Bulge, Swirl, Squeeze / Stretch, RGB Split, Glitch Shift, Scanlines, Oscillate, Swing, Pulse Size, Random Wiggle, Auto Spin, Shake, Blink, Fade In / Out, Flicker, Linear Repeat, Radial Repeat, Mirror, Tile Grid, Chroma Key, Luma Key, Wipe Crop, Circle Iris, Flip Layer (3D), Long Shadow, Halftone Dots, Film Grain, Duotone, Echo Trail, Posterize Time, Solid Backdrop, Old Film.

*Categories:* Color & Light, Draw & Edge, Blur, Distortion, Move & Transform, Opacity, Repeat, Matte & Mask, 3D, Procedural, Other.

### Keyframe Mode — 16 Motion Presets
Fade in, Fade out, Pop in, Pop out, Bounce in, Slide left, Slide right, Slide up, Slide down, Zoom in, Zoom out, Shake, Spin, Float, Pulse, Swing.

### Keyframe Mode — 54 Vector Shapes (with Edit Points)
Circle, Rounded, Plus, Arc, Triangle, Bubble, Drop, Pie, Hexagon, Flower, Arrow, Quad, Moon, Cloud, Square, Star, Line, Bar, L-Shape, Stamp, Heart, Snowflake, Shield, Check, Flag, Thumb, Paper Plane, Home, Play, Spiral, Sparkle, Bookmark, Pointer, Flame, Ribbon, Bolt, Puzzle, Pin, Diamond, Airplane, Umbrella, Banner, Branch, Sailboat, Magnifier, Key, Wreath, Sun, Person, Rocket, Bomb, Envelope, Figure, Car.

---

## 12. Export Formats & Storage Folders

### Animation & Drawing Studio Exports
- **MP4** video (with automatic WebM fallback)
- **PNG Sequence (ZIP)**
- **Animated GIF** (with dithering toggle)
- **WebM** video
- **Current Frame PNG**
- **Texture Atlas** (`spritemap1.png`, `spritemap1.json`, `Animation.json` — individual or ZIP)
- **Sprite Sheet** (`PNG` + `XML` ZIP)
- Quality settings: `Standard`, `High`, `Ultra`, `Max`; resolution `0.5×`–`4×`; interpolation, antialiasing, and **Max compression** (trim transparent borders & reuse identical sprites).

### Visualizer Studio Exports
- **MP4** / **WebM** video (`720p`, `1080p`, `1440p` · `24` / `30` / `60 FPS` · `128` / `192` / `320 kbps` audio · Full or Custom range)
- **GIF** (up to 10s)
- **MP3** audio mixdown
- **PNG** current frame

### Project & Preset File Formats
- **`.forge`** — native project archive (also imports legacy `.json`)
- **`.toonblush`** — custom brush preset
- **`.tooneraser`** — custom eraser preset
- **`.forgegrad`** — custom gradation preset

### Automatic `Documents/Toon Forge/` Folder Suite
Created automatically on Android APK startup, Desktop `.exe`/`.AppImage` startup, and Web linked folders:
- `Documents/Toon Forge/Projects/`
- `Documents/Toon Forge/Films/`
- `Documents/Toon Forge/Brushes/`
- `Documents/Toon Forge/Gradients/`
- `Documents/Toon Forge/Fonts/`

---

## 13. Shortcuts & Touch Gestures

| Action | Shortcut / Gesture |
| --- | --- |
| Play / Pause | `Space` / `Enter` |
| Undo / Redo | `Ctrl+Z` / `Ctrl+Y` |
| Undo / Redo / Zen (touch) | 2 / 3 / 4 finger tap |
| Quick actions (touch) | 3-finger swipe down |
| Rotate canvas (touch) | 2-finger twist (90° snap) |
| Fit / 200% zoom | Double-tap empty canvas |
| Move / Transform | `V` / `S` |
| Rotate / Skew / Perspective | `R` / `K` / `P` |
| Move pivot / Re-center | Drag `○` / Double-tap `○` |
| Slow precision (`0.25×`) | `0.25×` button or hold `Shift` |
| Brush / Swap Eraser | `B` / `X` |
| Toggle Alpha Lock | `/` |
| Eyedropper | `I` |
| Audio Editor | `A` |
| Virtual Camera | `C` |
| Previous / Next frame | `←` `→` or `,` `.` |
| Add / Remove hold | `F5` / `Shift+F5` |
| Insert / Clear keyframe | `F6` / `Shift+F6` |
| Blank keyframe | `F7` |
| New / Empty frame | `N` / `E` |
| Duplicate layer | `Ctrl+D` |
| Delete frame | `Del` |
| Onion skin / Grid | `O` / `#` |
| Music playlist | `M` |
| Zoom + / − / Fit | `+` / `−` / `0` |
| Open / close Parts | `Tab` |
| Open Layers / Adjust | `L` / `T` |
| Save / Export | `Ctrl+S` / `E` |
| Paste image | `Ctrl+V` |

---

## Guia Rápido em Português (BR)

1. **Início (Hub)**: toque em **`+`** para criar um projeto em **Frame-by-Frame**, **Keyframe** ou **Visualizer**. Segure o dedo (ou clique direito) em qualquer item para abrir o menu rápido.
2. **Desenho**: **29 pincéis**, **8 borrachas**, **21 pontas**, **10 texturas**, **8 ferramentas da Caneta Especial** (Liquify, Lasso Fill/Eraser, Clone Stamp, Gradiente Paralelo/Concêntrico), **Balde de Tinta Pro**, **Texto em 6 abas** com fontes `.ttf/.otf/.woff/.woff2` e **Laço Direto**. Importe/exporte `.toonblush`, `.tooneraser` e `.forgegrad`.
3. **Transformar e Pivô**: abas **Translate Scale**, **Perspective Form** e **Mesh Form**, zoom até **32× (3200%)**, modo devagar **`0.25×`**, e pivô unificado para camadas normais e pastas (ao soltar o pivô ele volta automaticamente para **Mover**).
4. **Visualizer Studio**:
   - Todo projeto novo abre **zerado em tela branca** (os 7 modelos ficam em **Biblioteca → Presets**).
   - **Pulo da tela sem interferência do áudio**: toque no botão **`120 BPM`** (ao lado do Play) → escolha **`Só BPM`** (ou ajuste no topo da aba **`Cenário`**). Ele já liga em **8%** se estiver desligado e ignora totalmente o volume/grave do áudio. Use **`Misto`** ou **`Só Áudio`** quando quiser reação da música.
   - **Keyframes & Eventos**: toque no **losango** ao lado de qualquer controle ou abra **Eventos** e ligue **`AUTO`**. Use a mini-timeline clicável, os botões **`◀ KF / Gravar KF / KF ▶`**, atalhos prontos (`0° → 360°`, Fade In/Out, Zoom Pop, Pulso, Slide ↑), curvas Bezier arrastáveis e a aba **Áudio Reativo** com receitas em 1 toque.
   - **Bibliotecas**: **54 Visualizers**, **54 Efeitos**, **54 Animações**, **36 Formas**, **14 Presets de Visualizer**, **16 Presets de FX**, **12 Presets de Texto**, **36 Fontes Google** e **Cenário** com 8 presets, 10 modos e 9 climas atmosféricos.
5. **Salvamento e Pastas**: projetos em **`.forge`**, salvamento automático no dispositivo e criação das 5 pastas em **`Documentos/Toon Forge/`** (`Projects`, `Films`, `Brushes`, `Gradients`, `Fonts`). No Android, se `Documents` bloquear, abre o menu nativo de Salvar/Compartilhar.

---

## Build Locally & GitHub Actions

### Run Web Locally (Node.js 20.19+ or 22+)
```bash
npm install
npm run dev
npm run build
```

### Build Desktop Executables Locally
```bash
npm install --legacy-peer-deps
npm run build
rm -rf dist/assets/aistudio
cd desktop
npm install --legacy-peer-deps
npm start            # Launch desktop window
npm run dist:win     # Setup.exe + Portable.exe
npm run dist:linux   # Linux x64 AppImage
npm run dist:mac     # macOS DMG
```

### Build Android APK Locally (Capacitor 6)
```bash
npm install --legacy-peer-deps
npm run build
rm -rf dist/assets/aistudio
npm install --no-save --legacy-peer-deps @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6 @capacitor/filesystem@6 @capacitor/share@6
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

### Automatic Releases via GitHub Actions
`.github/workflows/build-android-apk.yml` builds **Android APK**, **Windows EXE (Setup + Portable)**, and **Linux AppImage** in parallel and publishes one GitHub Release using the version in `package.json`.

1. Enable **Settings → Actions → General → Workflow permissions → Read and write permissions**.
2. Sync/push to `main` (or tag `v1.1.1-bugfix`). Because `package.json` is now **`1.1.1-bugfix`**, pushing automatically publishes **`Toon Forge v1.1.1-bugfix`**!
3. Or run **Actions → Build Android APK & Desktop → Run workflow** with **`publish_release`** checked.

## Credits

- **Vamp** — Original project
- **Cadu** — Fork
