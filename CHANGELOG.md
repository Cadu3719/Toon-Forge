# Changelog

All notable changes to **Toon Forge** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.1] - 2026-12-18

### Added

#### Brush & Eraser Studio
- Expanded built-in library to **29 brush presets** and **8 eraser presets** (including G-Pen, Mapping Pen, Brush Pen, Glass Pen, Mechanical & Rough Pencil, Charcoal, Soft Pastel, Alcohol Marker, Flat Highlighter, Real/Wet Watercolor, Oil Paint, Acrylic Bristle, Flat Brush, Calligraphy, Neon Glow, Smudge Blend, Pixel Pen, Dotted Line, Sparkle Scatter, Ink Splatter, Screentone, plus Precision, Felt Tip, Airbrush, Kneaded, Texture, and Pixel erasers).
- **21 built-in tip shapes** and **10 built-in paper/grain textures** (`Paper`, `Cold Press`, `Canvas`, `Linen`, `Noise`, `Halftone`, `Lines`, `Crosshatch`, `Wood`, `Speckle`), alongside **custom PNG tip and custom PNG texture uploads**.
- Deeper 7-tab customization (`Basic`, `Fade`, `Shape`, `Jitter`, `Type`, `Dynamics`, `Settings`): **dual brush**, specialized brush engines (`bristle`, `oil`, `watercolor`, `neon`, `marker`, `smudge`, `pixel`, plus wet mixing), stroke blend modes, tip invert / flip X / flip Y / random flip, fade shapes (`Linear`, `Smooth`, `Sharp`), jitter & scatter controls, pressure/velocity/tilt dynamics, and **Real-time**, **Lazy Rope**, and **After** stabilizer modes.
- **Brush & eraser import/export** using `.toonblush` and `.tooneraser` files, plus preset search, favorites, history, duplicate, and rename workflows.

#### Layers, Parts & Animation Groups
- **ibisPaint-style organization in both Layers and Parts**, with collapsible folders, live layer and folder preview thumbnails, clipping masks, blend modes, opacity controls, selection-from-opacity, background quick switches, and the quick-action strip.
- **Alpha lock** (paint and fill strictly inside existing pixels on a layer) and **full layer lock** (prevent accidental edits).
- **ToonSquid-style animation groups**: transformable group folders supporting animated position and opacity keyframes with stage bounds.
- **Explicit Pivot toggle & Fit action**: added a **Pivot** toggle button in the selection bar (drag to reposition the rotation pivot, double-tap to re-center) and a **Fit** chip in the Transform panel to optionally scale a selected piece to the canvas.

#### Keyframe Studio (Alight Motion–inspired)
- Upgraded bottom Keyframe Studio dock with **18 built-in vector shapes** and an interactive **Edit Points** vertex/Bezier editor.
- **Border & shadow** styling controls on layers and vector shapes.
- **54 visual effects** organized across **11 categories** (`Color & Light`, `Draw & Edge`, `Blur`, `Distortion`, `Move & Transform`, `Opacity`, `Repeat`, `Matte & Mask`, `3D`, `Procedural`, `Other`).
- **16 motion presets** for quick entry, exit, and loop motion.
- Interactive **cubic Bezier and spring** curve editor, plus **null objects** and layer parenting.

#### Frame & Timeline Tools (Adobe Animate–inspired)
- **Guide layers** (visible while animating, excluded from exported media).
- **Outline mode**, layer in/out frame ranges, **blank keyframes** (`F7`), and quick hold/keyframe shortcuts (`F5` / `Shift+F5`, `F6` / `Shift+F6`).
- **Edit Multiple Frames (EMF)** range editing and custom **playback loop range**.
- Enhanced **onion skin** with outline-only mode, keyframes-only mode, and customizable before/after tint colors.

#### Export & Media Quality
- **Video quality selector** (`Standard`, `High`, `Ultra`, `Max`) and upgraded encoding/rendering fidelity across MP4, WebM, animated GIF, PNG sequence (ZIP), single-frame PNG, Texture Atlas, and Sprite Sheet exports.
- Expanded resolution scale up to **`Max (4x)`** (`0.5x`, `1x`, `2x`, `3x`, `4x`).
- **GIF dithering** toggle for smoother gradients and cleaner color quantization.

#### Mobile Touch Gestures
- **2-finger tap** to undo, **3-finger tap** to redo, and **4-finger tap** to toggle fullscreen/zen mode.
- **3-finger swipe down** for quick actions.
- **2-finger pinch-zoom & twist rotation** (with optional 90° snap), **double-tap empty canvas** to fit / toggle 200% zoom, and **long-press eyedropper**.
- **Stylus-only drawing** (palm rejection) toggle and canvas rotation toggle in Settings, documented in the Shortcuts & gestures modal.

#### Release & Build Automation
- Added version display (`v1.0.1`) in **Settings → Credits** and the **Hub** navigation drawer footer.
- Automated **GitHub Release** publishing in `.github/workflows/build-android-apk.yml` on `v*` tag pushes, attaching `ToonForge-v<version>-debug.apk` with `RELEASE_NOTES.md`.
- Synced Android `versionName` and semver-derived `versionCode` (e.g., `1.0.1` → `10001`) automatically from `package.json`.
- Added `CHANGELOG.md` and bilingual `RELEASE_NOTES.md`.

### Changed
- **True 1:1 PNG import & placement**: placing PNG parts on the stage now always uses their native 100% scale instead of auto-shrinking larger pieces to 65% of the canvas. Mixed-size PNG sequences and Symbol Editor frame replacements/inserts are also centered at 1:1 without shrinking. Use the **Fit** button in the Transform panel whenever you want to scale a piece to the canvas.
- **Direct PNG movement & tool dock order**: animation and transform tools now appear first in the floating tool dock (scrolling the active tool into view), and placing a PNG automatically switches from drawing, selection, or camera tools back to **Move**. Dragging a PNG's center no longer hijacks its rotation pivot — the pivot stays a subtle reference dot until you toggle **Pivot** on in the selection bar.
- **No more automatic layer creation**: tapping the canvas with drawing tools no longer silently creates a drawing layer or unhides a hidden layer. Instead, a throttled, pinch-safe toast explains what to do while letting touch pan, pinch, and undo gestures pass through cleanly.
- **Parts & Keyframe Studio import behavior**: importing images into the **Parts** panel no longer auto-places them onto the stage when the layer list is empty; explicit add-layer, drag-and-drop, paste, and importing PNGs/sequences from the Keyframe Studio `+` sheet place them onto the stage.
- Upgraded the Android CI workflow to **Node.js 22** to match Vite 8 requirements (`^20.19.0 || >=22.12.0`) and bumped the service worker cache to `toonforge-cache-v6`.

### Performance
- Major responsiveness overhaul focused on mobile and tablet devices:
  - Cached stage viewport rectangles and affine transforms to eliminate forced reflows during pan, pinch, draw, and hover.
  - Cached per-stroke inverse layer matrices and coalesced preview rendering and stage dragging onto `requestAnimationFrame`.
  - Optimized the brush stamping fast path (`stampOne`) by avoiding redundant `save()`/`restore()` calls and per-stamp `ctx.filter` blur passes.
  - Cached and lazily batched brush panel stroke previews, switched brush search/tab/selection updates to in-place DOM updates, replaced full-resolution symbol thumbnails with lightweight mini thumbnails, and debounced brush store writes and layer thumbnail updates.
  - Cached static canvas backgrounds (paper, grid, dots, image) and allocated half-resolution onion-skin buffers lazily on large canvases and mobile devices.
  - Scaled live FX buffers to avoid unnecessary full-resolution upscale allocations, deferred off-tab Layers list rendering, and capped overlay DPR at `2`.
  - Disabled expensive `backdrop-filter` blur and continuous striped background animations on touch devices and in Performance Mode.
  - Optimized the PT/ES translation observer and single-pass boot, and relaxed idle autosave with a re-entrancy guard.

### Fixed
- Fixed PNG picking, dragging, and transform handles: immediate hit-drag on any unlocked PNG, transparent-interior dragging inside an already-selected PNG's bounding box (while keeping opaque upper layers on top), two-pass forgiving touch hit-testing plus clickable null markers, adaptive hiding of edge handles and tighter corner/rotate hit radii on tiny PNGs, skipping hidden transform handles while drawing, and restoring selection/HUD state when a second finger lands for pinch or undo.
- Fixed flipped-layer (`scaleX`/`scaleY < 0`) corner and edge resize jumps and reversed skew direction, mirror-view pan/zoom/pinch and rotation wedge angles, rotated/mirrored camera and timeline reframe dragging, and multi-select dragging on tweened frames.
- Fixed stale cached stage bounds on pointerdown and wheel events, infinite-canvas ghost copies while dragging, undo snapshot ordering on held frames (plus post-drag undo/redo and panel sync), `isNull` persistence when validating saved `.forge` projects, and missing dimensions when duplicating a folder's drawing layer.
- Fixed GitHub Actions Android APK workflow failing when `package-lock.json` is absent (removed the hardcoded `cache: 'npm'` option from `actions/setup-node` and fell back cleanly to `npm install` when no lockfile is present).
- Fixed inline Node scripts in the Android workflow under `"type": "module"` by explicitly running with `--input-type=commonjs`.
- Multiple stability, gesture-conflict, layer panel, and export quality fixes across drawing and animation workflows.

---

## [1.0.0]

Initial **Toon Forge** release (forked by **Cadu** from **Vamp**'s original project):

- Rebranded to **Toon Forge** with credits to **Vamp** (Original project) and **Cadu** (Fork), and removed leftover legacy branding and menu music (keeping click sound effects).
- Added the initial Drawing Studio (customizable brushes/erasers, lasso, fill bucket, gradients, shapes, text, eyedropper, symmetry, mirrored canvas) with a Settings toggle to disable drawing tools when animating only.
- Added frame-by-frame and keyframe animation modes, collapsible layer folders, and portrait + landscape responsive layout.
- Added the built-in multi-track waveform audio editor (import, microphone recording, trim, split, duplicate, loop, volume, fade).
- Added `.forge` project export/import (with legacy `.json` import support), IndexedDB autosave, and `Toon Forge Projetos/Projects` and `Toon Forge Projetos/Filmes` storage folders on Android APK (Capacitor Filesystem) and supported browsers.
- Added exports for MP4 (with WebM fallback), PNG sequence (ZIP), animated GIF, WebM, current frame PNG, Texture Atlas, and Sprite Sheet (PNG + XML).
- Added Light, Dark, and Auto themes with a popover chromatic accent picker, plus English, Portuguese, and Spanish translations.
- Restored the external music playlist with local file upload and an ad notice for external platforms.
- Added the initial Capacitor Android APK build workflow for GitHub Actions and PWA offline support.
