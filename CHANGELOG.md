# Changelog

All notable changes to **Toon Forge** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1-bugfix] - 2026-12-30

### Fixed
- **Missing Sound Effects in GitHub APK / Desktop Builds**: relocated `door-close.mp3` and `door-open.mp3` from gitignored/CI-deleted `public/assets/aistudio/` into tracked `public/assets/sfx/`, updated `TFDoor` and Service Worker (`toonforge-cache-v88`), and ensured zero references to `/assets/aistudio/*.mp3` remain.
- **Autoplay Blocked on Android WebView & Electron**: enabled `setMediaPlaybackRequiresUserGesture(false)` in `android-native/MainActivity.java` and `autoplay-policy=no-user-gesture-required` in `desktop/main.cjs` so loading sounds play automatically from app launch.
- **HTMLAudio Fallback Load Guard**: safely calls `el.load()` once when `readyState === 0 && networkState !== 2` so cold-start fallback playback works reliably.

### Changed
- Bumped package/tag version to **`1.1.1-bugfix`** so GitHub Actions publishes a fresh release with the fixed APK, Windows `.exe`, and Linux `.AppImage`.

## [1.1.1] - 2026-12-30

### Added
- **Metal Door Loading Sound Effects (`TFDoor`)**: integrated uploaded metal closing slam and unlatch audio assets (`public/assets/aistudio/`), waveform-trimmed and synced to the vertical squash-and-stretch animation (`tfiDoorSlam` / `tfiDoorBoingUp`), cached in Service Worker (`CORE`), respecting `cfg.sfx`, `cfg.vol`, and `cfg.perfMode`, with eager preload and immediate HTMLAudio fallback from initial startup.
- **Visualizer Exit Door Transition (`TFVisualizer.closeWithDoor`)**: exiting a Visualizer/Video project now runs the same save/load/open vertical door animation and sound.

### Changed
- **Refined Graphite Gray Theme (`data-theme="gray"`)**: upgraded surface hierarchy (`--p1: #23252a`, `--bg: #2c2e35`, `--p2: #33363e`, `--p3: #3e424c`), sharper hairline borders (`--ln: #434752`, `--ln2: #595e6c`), clearer muted text (`--mut: #b3b7c2`), subtle radial studio lighting on `#stage`, crisp `#cv` frame shadow, updated `.av-prev.is-gray` preview card, and synced `meta[name="theme-color"]`.
- **Fast Single-Pass Startup**: boot now runs `waitLoad`, `waitFonts`, and `window.__TF_BOOT_READY` in parallel, removes artificial `minMs`/dwell delays, decodes only the first visible hub thumbnails before lifting the door, and uses snappier `.hcard`/`.hub-grid` entrance timing.
- Synced app version to **`v1.1.1`** across `package.json`, `package-lock.json`, `desktop/package.json`, `index.html`, `public/js/visualizer.js`, `README.md`, `RELEASE_NOTES.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v87`).

### Fixed
- **Startup Double/Triple Project Load**: applied saved language before the single boot `renderHub()` call (guarding `window.__SMM_ON_LANG()` with `_hubBooting`), skipped `migrateLegacyAuto()` after first completion (`tf_legacy_migrated`), added `_hubRenderSeq` + `getAllWithRetry()` so transient IndexedDB wake errors never wipe the grid, and removed redundant `renderHub()` re-invocation from `app.js`.
- **Loading Door Stutter & Hitch Bug Hunt**: removed heavy animated `color-mix()` blur shadow on `.tfi-door`, added CSS `contain`/`backface-visibility` on `#tf-intro`/`.tfi-door`/`.tfi-meta`, smoothed `tfiDoorSlam`/`tfiDoorBoingUp` per-segment easing, passed `skipPaint` to `closeHub()` before `waitEditorReady()` to stop duplicate synchronous `thumbs()`/`draw(true)` paints, removed double boot MP3 downloads, added `decoding="async"` on hub thumbnails with unchanged-DOM skip (`_lastHtml`), and cancelled stale `loadedmetadata` listeners on rapid transitions.
- **Sometimes Skipped Exit Door Animation**: ensured a real paint frame commits before swapping `is-pre` → `is-enter`, validated `e.animationName === 'tfiDoorBoingUp'` before removing `#tf-intro`, and handled `vis-open` inside `window.openPj()`.
- **Visualizer Open Wait**: awaited `window.TFVisualizer.openProject()` before opening the door so videos, audio tracks, and custom fonts finish loading.

## [1.1.0] - 2026-12-30

### Added
- **Fullscreen Toggle Restored**: added the **Fullscreen** option back in Settings (`#set-fs`) for TVs, tablets, and desktops.
- **Comical Vertical Door Loading Curtain (`TFDoor` / `#tf-intro`)**: fast cartoon vertical up/down door animation (squash-and-stretch slam down on close, bouncy anticipation dip & rocket lift on open) with progress bar, real asset/file status labels across all 8 languages, and zero Abby popups during boot or project/file transitions.
- **Full Readiness Gating**: boot splash, opening saved projects, importing `.forgue` files, and exiting back to the project hub now wait for scripts, fonts, IndexedDB hub data, image decoding, and painted canvas/thumbnail frames before lifting the door.
- **Exit-to-Hub Door Transition**: leaving a project (via back button, menus, or browser back) now closes the door while saving, loads the projects hub, and reopens smoothly.

### Changed
- **Reorganized File & Project Menus**: removed the redundant topbar Export button and grouped **Save** (`Ctrl+S`), **Save as (.forgue)...** (`Ctrl+Shift+S`), and **Export...** (`Ctrl+E`) cleanly inside **File** and the project menu with separators and full translations across all 8 languages.
- **Instant Colorful Accent Sync**: disabled 160ms button transition lag during `rainbow-acc` mode so all buttons update smoothly together in real time.
- **Pre-Paint Theme & Accent Hydration**: `index.html` applies saved theme surfaces, accent colors, contrast tokens, and performance mode before first paint so there is no color flash on launch.
- Synced app version to **`v1.1.0`** across `package.json`, `package-lock.json`, `desktop/package.json`, `index.html`, `public/js/visualizer.js`, `README.md`, `RELEASE_NOTES.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v80`).

### Fixed
- **Buttons Ignoring Accent Color**: fixed **Import PNG** (Parts panel), **Add effect** (FX inspector), active Timeline/Tween/frame-step buttons, Motion Path active controls, Special Pen & Gradation Editor rows, and Keyframe chip contrast so every active/primary button follows the selected, custom, or colorful accent.
- **Delayed Editor Render on Open**: removed the 220ms `setTimeout` delay inside `closeHub()` so stage sizing, zoom, thumbnails, and canvas render immediately behind the loading door.

## [1.0.9] - 2026-12-30

### Added
- **Gamepad / Controller Port (`gamepad.js`)**: plug-and-play W3C Gamepad support (ideal for Smart TVs, Android TV, tablets, and Steam Deck) with Left Stick virtual pointer, **R2** analog pressure drawing, Right Stick canvas pan / UI panel scroll, **L2 + Right Stick** zoom & rotate, D-Pad frame/layer stepping & brush sizing, **L1/R1** undo/redo, **Y** play/pause, **X** brush/eraser swap, **L3/R3** fit & Zen mode, subtle rumble feedback, **Controller support** toggle in Settings, and a dedicated controller guide in **Shortcuts & gestures**.
- **8 Languages**: expanded UI localization from 3 to **8 languages** (`English`, `Português (BR)`, `Español`, `Français`, `Deutsch`, `Italiano`, `日本語`, `中文`) via `i18n-extra.js` and full `TR` coverage across menus, tooltips, `<select>` options, export/import dialogs, Brush Studio, Audio Editor, and Visualizer Scenery.
- **4 Theme Modes (Gray Default) + Decoupled Surfaces**: **Black** (true `#000000` AMOLED), **Gray** (default), **White**, and **Custom** with accent selection unlocked across all modes, separate Background vs Panels vs Folders customization inside **Custom**, and accurate theme preview cards.

### Changed
- **Smooth ~30 FPS Colorful Accent (`requestAnimationFrame`)**: replaced heavy `:root` `@property` CSS recalculation and low-rate stepping with a delta-timed ~30 FPS JS loop that auto-pauses while drawing, in hidden tabs, or in Performance mode.
- **Cleaner Settings & Expanded Explanations**: expanded descriptive `<small>` hints across Themes and Settings, rebuilt the compact **Audio** mini-player card, and removed redundant Settings rows already accessible elsewhere (**Canvas background** and **Fullscreen**).
- Synced app version to **`v1.0.9`** across `package.json`, `package-lock.json`, `desktop/package.json`, `index.html`, `public/js/visualizer.js`, `README.md`, `RELEASE_NOTES.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v79`).

### Fixed
- **Startup `tr()` Hoisting Crash**: fixed `TypeError: normLang is not a function` during early module initialization.
- **Untranslated `<select>` & Multiline Strings**: enabled `trNode()` traversal for `<select>` options (preserving native `#set-lang` via `data-notr`), normalized multi-line HTML whitespace in `tr()`, raised text length limit, and fixed Visualizer `_t()` fallback for non-PT/ES languages.

## [1.0.8] - 2026-12-28

### Added
- **Abby Mascot Corner Loader (100 + 30 Phrases)**: 100 unique first-person phrases (10 across each of 10 real app situations: `open`, `file`, `export_video`, `export_frames`, `import_img`, `import_media`, `import_audio`, `import_brush`, `save`, and `general`) plus 30 context-matched completion phrases (`Done!`) with a static `✓` indicator on finish — translated in EN / PT-BR / ES with zero idle overhead.
- **Custom Surface Colors**: customizable background (White, Black, or custom color only), panel, and folder colors inside **Settings → Appearance** with one-tap reset.
- **Animation Mode Usage Hints**: contextual descriptions for **Frame by frame**, **Keyframe**, and **Video** modes inside New Project and Settings.

### Changed
- **Simplified UI & Clean Themes**: removed duplicate buttons/tabs/panels, removed studio themes and color-picker palette clutter, and redesigned Appearance with simple **Light / Dark / Auto** modes.
- **Renamed Modes & Tabs**: renamed **Editor Mode** → **Video** (camera icon), **Animation method** → **Animation mode**, and reverted the Hub export tab back to **Movies**.
- **Synced Export Phrases**: `MP4`, `WebM`, `GIF`, `PNG Sequence`, `Spritesheet`, and `Spritemap` exports stay synced with the corner Abby loader.
- Synced app version to **`v1.0.8`** across `package.json`, `package-lock.json`, `desktop/package.json`, `index.html`, `public/js/visualizer.js`, `README.md`, `RELEASE_NOTES.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v78`).

### Fixed
- **Empty Exported Video (`Generated file is empty.`)**: matched video-only vs audio+video codec lists, added timeslice flushing (`250ms`), minimum record hold (`650ms`), `25 Mbps` bitrate cap, and `3840 → 1920 → 1280` fallback ladder.
- **Deep Bug Hunt**: fixed `body.vis-open` offset for `#tf-loader` / `#toast` in Video Mode, fixed `Escape` handling in Video Export/BPM modals and `#accpop`, localized remaining hardcoded PT strings in Video Export modal, resolved conflicting duplicate `TR` keys (`Back`, `Key`, `Off`, `Solid`, `Step`, `Square`), and fixed the Auto theme preview.

## [1.0.7] - 2026-12-26

### Added
- **Massive Visualizer Library Expansion**: expanded Visualizers (`30 → 54`), Effects (`30 → 54`, including Duotone dual-color picker), Animations (`30 → 54`), Shapes (`16 → 36`), FX Presets (`8 → 16`), Text Presets (`6 → 12`), and Visualizer Presets (`6 → 14`) with category filters and dynamic counts.
- **Intuitive Keyframes & Events Overhaul**: inline diamond keyframe buttons next to animatable sliders, **AUTO** keyframe recording toggle, clickable mini keyframe timeline strip, Prev/Next KF jump buttons, 1-tap quick recipes (`0° → 360°`, Fade In/Out, Zoom Pop, Pulso, Slide ↑), draggable Bezier curve editor, and **Áudio Reativo** tab with 1-tap recipes, Portuguese labels, and smart default ranges.
- **`Pulo da Tela` Mode Switcher (`Só BPM` / `Misto` / `Só Áudio`)**: exposed inside the unified **`BPM`** button modal and top of the **`Cenário`** tab with quick strength presets (`Desligar`, `6%`, `10%`, `16%`, `22%`); switching to `Só BPM` from `0%` auto-enables `8%`.
- **Complete Feature Manual (`README.md`)**: full verified reference of every tool, brush, eraser, tip, texture, Special Pen tool, visualizer, effect, animation, shape, preset, export format, folder, shortcut, and gesture.

### Changed
- **Blank White Default Project**: new Visualizer projects now open on a clean pure white canvas with zero pre-loaded text/EQ/shapes/effects (all 7 templates remain available under Library → Presets).
- **Single Unified BPM / Pulo Button**: removed the duplicate transport button; the single **`126 BPM`** pill displays active bounce mode and strength (e.g. `126 BPM · BPM 8%`).
- **Zero-Emoji Clean Symbol UI**: replaced emojis with crisp vector symbols matching Toon Forge Keyframe Mode styling.
- Synced app version to **`v1.0.7`** across `package.json`, `package-lock.json`, `desktop/package.json`, `index.html`, `README.md`, `RELEASE_NOTES.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v49`).

### Fixed
- **Windows EXE / CI Build Repair**: bumped `esbuild` to `^0.28.0`, regenerated `package-lock.json` (adding `@breezystack/lamejs`), replaced `__dirname` with `import.meta.dirname` in `vite.config.ts`, and hardened `.github/workflows/build-android-apk.yml` against missing `win32-x64-msvc` optional bindings.
- **Missing `skipFwd` Icon**: added the Next Keyframe icon path to the Visualizer symbol dictionary.

## [1.0.6] - 2026-12-19

### Added
- **Unified Normal & Folder Pivot System**: normal layers now use the same crisp pivot visuals as folders (dashed tether line from layer center, full-opacity white/black/accent dot, crosshair active ring), anywhere-on-stage dragging while in Pivot mode, and a **Move pivot** button inside the layer Transform panel.
- **Auto-Return to Move After Pivot Drag (Frame & Keyframe Modes)**: releasing after moving a pivot on either a normal layer or a folder immediately exits Pivot mode back to Move (and switches Keyframe Mode's Transform tab back to Position) with a brief `Pivot set — Move mode` HUD hint for faster animating rhythm.
- **Slow Precision Move & Stretch (`0.25×`)**: added a **`0.25×`** toggle button (`#sb-slow`) on the selection bar (and `Shift` hold on desktop for move/scale) that scales movement, stretching, rotation, skew, perspective, and pivot adjustments down to 25% speed with snapping disabled.
- **Zero-Out Rotation on Pivot Reposition (Frame Mode)**: moving a pivot to a new spot, exiting Pivot mode, or deselecting resets the displayed rotation angle back to `0.00°` non-destructively (keeping the artwork visibly locked in place with no snap-back or blur), while Keyframe Mode preserves absolute angles for interpolation curves.
- **Complete `Documents/Toon Forge/` Folder Suite**: automatically creates all 5 organized subfolders — **`Projects`**, **`Films`**, **`Brushes`**, **`Gradients`**, and **`Fonts`** — on Android APK startup, Desktop `.exe`/`.AppImage` startup (defaulting exports/downloads into the matching subfolder), and Web linked folders. Imported custom fonts also mirror into `Documents/Toon Forge/Fonts`.
- **Android Native Save/Share Fallback**: added `@capacitor/share@6` and `android:requestLegacyExternalStorage="true"` in the APK build pipeline so Android exports never fall through to dead WebView `<a download>` links.

### Changed
- **Expanded Zoom Range (`10%` – `3200%`)**: increased maximum stage zoom from `8×` (800%) to **`32×` (3200%)** and minimum from `0.2×` to `0.1×` across both Frame Mode and Keyframe Mode.
- **Zoom-Scaled Precision & Crisp HUD Decimals**: HUD readouts automatically display 2 decimal places when zoomed to `200%+` or in `0.25×` precision mode, and automatic snapping disables above `350%` zoom so fine pixel work never fights your hand.
- Synced app version to **`v1.0.6`** across `package.json`, `desktop/package.json`, `index.html`, `README.md`, `RELEASE_NOTES.md`, and service worker cache (`toonforge-cache-v25`).

### Fixed
- **Fixed Jerky "Hold-Then-Jump" Stretching & Dragging**: eliminated the initial handle deadzone (`dead: 0.25px` for corner/edge/rotate handles), captured exact off-center handle grab offsets (`grabDx`/`grabDy`), and re-anchored body/folder move & pivot drags after crossing the tap deadzone so layers and folders glide smoothly from pixel zero.
- **Fixed Android APK Save Going Nowhere**: fixed `ensureCapDirs` caching failures, retried `Documents/Toon Forge/...` writes with a timestamped filename on Scoped Storage ownership conflicts, added `EXTERNAL` / `DATA` fallbacks, and surfaced Android's native Save/Share sheet when `Documents` rejects a write.

## [1.0.5] - 2026-12-19

### Added
- **Desktop Executable Edition (`/desktop/`)**: added a self-contained Electron wrapper producing Windows installer (**`ToonForge-v1.0.5-Setup.exe`**), Windows portable (**`ToonForge-v1.0.5-Portable.exe`**), and Linux (**`ToonForge-v1.0.5-Linux-x64.AppImage`**) binaries, with a hardened local loopback server (`127.0.0.1:47831` with fallback) so `IndexedDB` and `localStorage` persist across restarts, native window sizing/icon, single-instance lock, external link safety, and exact custom-extension download dialogs (`.forge`, `.toonblush`, `.tooneraser`, `.forgegrad`).
- **Unified Multi-Platform GitHub Actions Pipeline**: upgraded `.github/workflows/build-android-apk.yml` into a unified workflow that builds **Android APK**, **Windows `.exe` (Setup + Portable)**, and **Linux `.AppImage`** in parallel and publishes one atomic GitHub Release with all built binaries attached.
- **Pervasive Long-Press & Right-Click Actions (`TFBindHold`)**: holding (~420ms) or right-clicking on Hub project cards, Parts library items/folders, Layers/folders, Frame cards, Keyframe timeline rows/bars/keyframes, dock header name, fit zoom button (resets to 100%), project name (menu), and timecode (`+2s`) now opens contextual actions with tactile press feedback.
- **Keyframe Clip Sliding & Edge Trimming**: hold and drag any Keyframe timeline bar to shift the clip and all its keyframes together losslessly (with auto-scroll, soft snap, and auto-grow), alongside draggable end trimming.
- **Continuous Rotation Scrub Dial & Quick Angle Chips**: added an infinite horizontal scrub dial, live turns counter, and quick angle chips (`−90°`, `−45°`, `0°`, `45°`, `90°`, `180°`) in Keyframe Mode.
- **Fixed Keyframe Empty-State Quick Add Bar**: centered above the timeline scroll area with 1-tap tiles for **Image**, **Draw**, **Shape**, **Text**, and **More** (compact horizontal row in landscape), promoted **Image** first in the add sheet, and added a `+` quick-add button directly in the Keyframe dock header.
- **Automatic Frame-by-Frame Starter Layer**: new projects, empty opened projects, and empty projects switched to Frame-by-Frame mode now automatically start with a blank drawing layer ready to draw immediately.
- **Animation Method Picker in New/Project Settings**: moved per-project Frame vs. Keyframe mode selection into New Project / Project Settings and Settings, persisted per project.
- **Responsive Landscape & Collapsible Keyframe Dock**: added right-docked Keyframe sidebar on desktop (`>=1024px`) and short landscape screens (`max-height: 600px`), plus collapsible Keyframe timeline for maximum canvas space.

### Changed
- **Full UI Reform for Frame Mode & Keyframe Mode**: tightened top bars, docks, and timelines across both modes to maximize canvas workspace without removing tools, and restored the full unified top bar (including Export) in Keyframe Mode.
- **Cleaner Workspace & Navigation**: removed Keyframe exit/switch buttons, the top-bar animation mode badge, and cluttered 3-dot (`⋮`/`⋯`) buttons across Hub cards, Parts, Layers, and docks in favor of long-press / right-click menus.
- **Default to Brush on Return to Frame Mode**: reopening or returning to a Frame-by-Frame animation automatically resets the active tool back to **Brush** (without popping open the brush panel) instead of staying stuck on Move.
- **Fullscreen Theater Playback Fit**: playback now fits the animation edge-to-edge on a clean borderless dark stage (hiding overlays and temporarily clearing mirror view) and restores the exact prior zoom, pan, mirror state, and frame when stopped.
- **Official App Icon (All Platforms)**: replaced all app icons (`pwa-512x512.png`, `pwa-192x192.png`, `pwa-maskable-512x512.png`, `apple-touch-icon.png`, `icon.svg`, Android adaptive icon with `#FFFFFF` background, and Desktop `.exe`/`.AppImage` icon) with the new black-on-white Toon Forge anvil icon.
- Synced app version to **`v1.0.5`** in `package.json`, `index.html` (Settings Credits & Hub drawer footer), and `public/sw.js` (`toonforge-cache-v22`).

### Removed
- Removed Keyframe mode exit/switch buttons (`#kf-mode-exit`, `#am-toggle`), the top-bar animation-mode indicator badge, and redundant 3-dot (`⋮`/`⋯`) buttons replaced by long-press / right-click menus.
- Removed deprecated `bundledWebRuntime` field from `capacitor.config.json`.

### Fixed
- **Keyframe Creation, Toggling & Interpolation**: fixed keyframe toggling/capture before snapping, padded timeline ranges properly, defaulted pose interpolation cleanly (`linear:in` with `hold` support), and fixed editing the preceding keyframe's motion curve when parked between keys.
- **Continuous Unwrapped Rotation & Pivot Anchoring**: eliminated `-180°..180°` wrapping jumps with continuous unwrapped angles (`[-3600°, 3600°]`), fixed incremental stage drag rotation, unlinked X/Y scale sliders preserving flip signs, and fixed pivot anchoring.
- **Smooth Animated Effect Previews**: eliminated severe lag in the Keyframe Effects tab by rendering compact 72×48 opaque 1:1 canvases, pausing offscreen scroll rendering, prioritizing hover, and using 2-phase lazy rendering with cached contexts.
- **Playback Restore Bug**: fixed zoom restoration (`Z.z` vs `Z.s`), cancelled pending refit animation frames on stop, and blocked accidental stage pointer/wheel input during playback.
- **Duplicate Translation Key**: removed duplicate `'Motion curve'` key in `TR`.
- **GitHub Actions Android APK & Release Pipeline**:
  - Added push triggers on `main` / `master` so APK and Desktop binaries build automatically on every push (not only on manual `v*` tag pushes).
  - Added `--legacy-peer-deps` to web and Capacitor 6 installs to prevent `ERESOLVE` failures when `package-lock.json` is absent.
  - Explicitly accepted Android SDK licenses and installed `platform-tools`, `platforms;android-34`, and `build-tools;34.0.0`.
  - Enabled Gradle `--stacktrace` for clear CI diagnostics, added concurrency control, and added manual `workflow_dispatch` option to publish/update GitHub Releases.

## [1.0.4] - 2026-12-18

### Added
- **Exact-Extension Binary Protection**: forced `application/octet-stream` MIME type for `.forge`, `.toonblush`, `.tooneraser`, `.forgegrad`, and other custom project/brush/gradient extensions during file saves, exports, and Capacitor writes so Android WebView and system download managers never silently rename them to `.json`.
- **Robust Folder Group Transforms**: ensured moving, scaling, rotating, or flipping a folder automatically and simultaneously transforms all child layers and PNGs inside it together around the folder's visual center.

### Changed
- **Removed Canvas Tap-on-Image Layer Switching**: tapping or dragging on an image or drawing on the canvas no longer auto-switches the active layer selection; layer and folder selection is now strictly controlled via the Layers panel and timeline, eliminating accidental jumps while animating.
- **Improved Folder Reset & Serialization**: updated folder transform reset and `.forge` project validation to correctly preserve and restore folder center coordinates (`ox`/`oy`) and child relations.

### Fixed
- Fixed folder bounding box and transform handles when containing multiple children.
- Fixed file export extension coercion on Android APK wrappers.

## [1.0.3] - 2026-12-18

### Added
- **3-Tab Interactive Transform Studio (`Transladar Escala`, `Forma de Perspectiva`, `Forma de Rede`)**: accessible from the selection bar (`#sb-warp`) and Layer context menu (`Transformar (Perspectiva / Rede)`):
  - **Translate / Scale**: interactive move, corner scale, top 2-decimal rotation handle, Flip H/V, and Reset.
  - **Perspective Form**: 4 draggable corner handles + 4 edge midpoint handles on canvas, true projective homography toggle (`Perspectiva`), interior guide grid, **`Repetir`** (`Desligado` / `Interior` / `Horizonte` / `Completo`), **`Repetir X / Y`** (`0.25–4.00`), **`Fase X / Y`** (`0%–100%`), **`Interpolação`**, and **`Alvo`** (`Layer Atual` / `Tela`).
  - **Mesh Form**: interactive `(divX+1) × (divY+1)` draggable mesh grid nodes with smooth Catmull-Rom bicubic deformation, **`Ordem de Desenho`** (`1–4`), **`Divisão X / Y`** (`1–6`), **`Suavidade`** (`0–100%`), **`Repetir`** + Repeat/Phase sliders, **`Interpolação`**, and **`Alvo`**.
  - Runs smooth downsampled preview while dragging and commits cleanly with full Undo support (`×` cancel / `✓` apply / `↺` reset).
- **Private App Data Folder (`com.karmazone.toonforge`)**: structured Capacitor `Directory.Data` subfolders (`fonts/`, `brushes/`, `gradients/`, `projects/`) that automatically back up and restore imported custom fonts (`.ttf`/`.otf`/`.woff`/`.woff2`), custom brushes, favorite `.forgegrad` gradients, and project backups on Android while keeping browser IndexedDB lightweight.
- **Special Pen (`Caneta Especial`) — 8 specialized tools**: added a dedicated Special Pen dock tool and interactive modal with all 8 tools — **Liquify Pen**, **Lasso Fill**, **Lasso Eraser**, **Clone Stamp (Relative / Fixed / Move)**, **Parallel Gradation Pen**, and **Concentric Gradation Pen** — plus:
  - **Gradation Editor Pro**: preset picker dropdown (**`Basic`** / **`Favorites`** with 10 built-in presets, save/star to favorites, and delete), **Interpolation Curve** popover (`Linear` / `Bezier` / `Step`), **4 Extend methods** (`Clamp` / `Repeat` / `Reflect` / **`None`**), **`.forgegrad` gradient import/export**, draggable diamond color stops, **Draw mode** (`Add` / `Overwrite`), and pinned **Midpoint** / **Contrast** sliders.
  - **Liquify Pen (5 modes)**: segmented **`Liquify type`** bar supporting **`Push`**, **`Pinch`**, **`Expand`**, **`Swirl`**, and **`Restore`** (blends back to the original stroke start), with Strength, Size, and Reset.
  - **Lasso Fill / Lasso Eraser**: **`Fill mode`** selector (`Overlap` / `Saturate` / `Exclude` even-odd cutout), **Anti-aliasing** toggle, Opacity slider, and Reset.
  - **Clone Stamp Pro**: **Tip pattern** (`Soft` / `Hard` / `Square`), **Spacing**, **Pattern angle**, **Copy scale** (`10–300%`), **Copy angle** (`−180°–180°`), **Reference layer** (`Current Layer` / `Canvas`), Softness, Size, Opacity, and Reset.
- **Advanced Paint Bucket (`Lata de Tinta`) settings sheet**: accessible from the Fill sub-bar **`Settings`** button — **`Boundary`** (`Opacity` / `Color`), **`Strength`** (`0–100%`), **`Expansion`** (`0.0–6.0 px` with `0.5` step precision), **`Gap recognition`**, **`Unpainted recognition`**, **`Continuous fill`**, **`Under line`** (paints behind existing lineart), **`Reference layer`** (`Current Layer` / `Canvas`), and **`Reset`**.
- **6-Tab Live Text Studio & Custom Font Importer**: replaced the basic text modal with a floating bottom 6-tab editor (**`Text`**, **`Size`**, **`Style`**, **`Background`**, **`Spacing`**, **`Order`**) featuring live draggable canvas preview, vertical/horizontal text direction, alignment, stroke & outer border box, background fill (with transparent toggle) & H/V padding, letter spacing (`VA`) & line height (`50–300%`), flip/layer reorder, and a **Font Picker (`Tipos de Letra`)** with **`All` / `Favorites`** tabs and real **`.ttf` / `.otf` / `.woff` / `.woff2` custom font imports** stored offline in **IndexedDB (`tf_fonts_v1`)** to keep `localStorage` light.
- **Canvas (`Tela`) 3×3 operations menu**: accessible from the **`⋯` More menu**, Settings, and canvas size badge — **Change Canvas Size** (W×H + **9-point anchor grid**), **Crop** (trim tightly to visible content), **Resize / DPI** (proportional scaling with ratio lock), **Color Mode** (`Normal` / `Grayscale` / `Sepia`), **Rotate Left 90°**, **Rotate Right 90°**, **Flip Horizontal**, and **Flip Vertical**.
- **Direct Symbol/PNG Lasso Auto-Cut & Selection Shapes**: added **`Freehand`**, **`Rect`**, **`Ellipse`**, and **`Magic Wand`** (with tolerance slider), **`+1px` / `−1px`** expand/contract, **`90°`** rotate, **`Cut / Copy / Paste / Flip H / Flip V`**, and **`Auto-cut`** (ON by default) to immediately lift the cut region into an interactive blue bounding box with white-ringed corner scale dots and a dark circular rotation knob.
- **Clean fullscreen playback mode**: hides all HUD panels and bars during playback, centers the canvas, displays only a **`"Tap to stop animation"`** / **`"Aperte para parar a animação"`** pill, and restores the exact starting frame and zoom/pan when stopped.
- **Movable & transformable layer folders**: every folder (not just Transform Groups) can now be moved, scaled, rotated, and flipped on stage together with all PNGs and layers inside, complete with bounding-box overlay, corner scale handles, rotation stem/knob, and a **Reset transform** button.
- **Decimal rotation precision**: rotation sliders, number inputs (accepting `.` or `,`), canvas dragging, folder transforms, and the Keyframe Studio dial now support exact 2-decimal angles such as `3.60°` and `5.89°`.

### Changed
- **First-launch default mode & Reset default settings**: reviewed and standardized initial defaults (`Frame Mode` on, `Drawing Mode` on, dark theme, click SFX on, menu music off, snapping on, gestures & canvas rotation on, color mode normal, colored onion skin), and updated the Settings reset button to restore default settings cleanly.
- **Isolated child-layer dragging inside folders**: when a child PNG/layer inside a folder is selected and dragged inside its own bounding box, sibling or upper layers no longer steal selection.
- **Strict per-frame independence in Frame Mode**: creating, moving, rotating, hiding, or editing layers and folders on one frame no longer alters other frames; new PNG/drawing layers appear only on the active frame, and frame duplication/insertion clones independent keyframes and folder transforms.
- **Android package ID & Documents folders**: updated Capacitor `appId` to **`com.karmazone.toonforge`** and standardized saved storage folders to **`Documents/Toon Forge/Projects`** and **`Documents/Toon Forge/Films`**.
- **Improved Layers folder behavior**: tapping a selected folder no longer auto-folds it (only the chevron toggles fold), dragging a selected folder on stage never steals selection to a child PNG, and dragging folders onto/over other folders (including empty or folded ones) reorders cleanly.
- Bumped version to **`v1.0.3`** in Settings, navigation drawer, `package.json`, and service worker cache (`toonforge-cache-v10`).

### Performance
- **Major Android WebView RAM & crash relief**: tightened undo/redo history and raster undo byte/count caps with explicit GPU canvas backing-store disposal, released old symbol canvases and cached backgrounds on project switch, cropped floating lasso buffers tightly instead of allocating full-canvas buffers, skipped redundant thumbnail re-renders during silent autosaves, and relaxed mobile autosave frequency.
- Fast CSS preview filters for Canvas Color Mode (`Grayscale` / `Sepia`) and bounded scratch-region processing for Liquify to keep mobile drawing smooth.

### Fixed
- Fixed folder rotation/scale center pivot offset (`drag.ctrW`) so folders spin and resize around their true visual center.
- Eliminated unexpected tab/panel jumps (stopped forcing the inspector back to Layers on folder selection, stopped auto-closing/switching panels on PNG import, and stopped opacity badge scrubbing from overwriting the active layer selection).
- Fixed blank-frame visibility in Frame Mode `addFL` and synced transformable folder keyframes on frame growth, duplication, and insertion.

---

## [1.0.1] - 2026-12-18

### Added

#### Brush & Eraser Studio
- Expanded built-in library to **29 brush presets** and **8 eraser presets** (including G-Pen, Mapping Pen, Brush Pen, Glass Pen, Mechanical & Rough Pencil, Charcoal, Soft Pastel, Alcohol Marker, Flat Highlighter, Real/Wet Watercolor, Oil Paint, Acrylic Bristle, Flat Brush, Calligraphy, Neon Glow, Smudge Blend, Pixel Pen, Dotted Line, Sparkle Scatter, Ink Splatter, Screentone, plus Precision, Felt Tip, Airbrush, Kneaded, Texture, and Pixel erasers).
- **21 built-in tip shapes** and **10 built-in paper/grain textures** (`Paper`, `Cold Press`, `Canvas`, `Linen`, `Noise`, `Halftone`, `Lines`, `Crosshatch`, `Wood`, `Speckle`), alongside **custom PNG tip and custom PNG texture uploads**.
- Deeper 7-tab customization (`Basic`, `Fade`, `Shape`, `Jitter`, `Type`, `Dynamics`, `Settings`): **dual brush**, specialized brush engines (`bristle`, `oil`, `watercolor`, `neon`, `marker`, `smudge`, `pixel`, plus wet mixing), stroke blend modes, tip invert / flip X / flip Y / random flip, fade shapes (`Linear`, `Smooth`, `Sharp`), jitter & scatter controls, pressure/velocity/tilt dynamics, and **Real-time**, **Lazy Rope**, and **After** stabilizer modes.
- **Brush & eraser import/export** using `.toonblush` and `.tooneraser` files, plus preset search, favorites, history, duplicate, and rename workflows.

#### Layers, Parts & Animation Groups
- **Collapsible folder organization in both Layers and Parts**, with live layer and folder preview thumbnails, clipping masks, blend modes, opacity controls, selection-from-opacity, background quick switches, and the quick-action strip.
- **Alpha lock** (paint and fill strictly inside existing pixels on a layer) and **full layer lock** (prevent accidental edits).
- **Transformable animation groups**: group folders supporting animated position and opacity keyframes with stage bounds.
- **Explicit Pivot toggle & Fit action**: added a **Pivot** toggle button in the selection bar (drag to reposition the rotation pivot, double-tap to re-center) and a **Fit** chip in the Transform panel to optionally scale a selected piece to the canvas.

#### Keyframe Studio
- Upgraded bottom Keyframe Studio dock with **18 built-in vector shapes** and an interactive **Edit Points** vertex/Bezier editor.
- **Border & shadow** styling controls on layers and vector shapes.
- **54 visual effects** organized across **11 categories** (`Color & Light`, `Draw & Edge`, `Blur`, `Distortion`, `Move & Transform`, `Opacity`, `Repeat`, `Matte & Mask`, `3D`, `Procedural`, `Other`).
- **16 motion presets** for quick entry, exit, and loop motion.
- Interactive **cubic Bezier and spring** curve editor, plus **null objects** and layer parenting.

#### Frame & Timeline Tools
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
