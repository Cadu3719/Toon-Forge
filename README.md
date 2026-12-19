# Toon Forge

Mobile-first 2D drawing and animation studio built for frame-by-frame illustration, PNG cutout pieces, vector shapes, reusable symbols, collapsible layer folders, motion curves, multi-track audio, and virtual camera shots.

> **Latest version:** `v1.0.6` — see [RELEASE_NOTES.md](./RELEASE_NOTES.md) and [CHANGELOG.md](./CHANGELOG.md).

## Highlights

- **Drawing Studio, Special Pen & Custom Brushes**: **29 brush presets**, **8 eraser presets**, **21 built-in tip shapes**, **10 built-in textures**, and a 7-tab studio (`Basic`, `Fade`, `Shape`, `Jitter`, `Type`, `Dynamics`, `Settings`) featuring custom PNG tip & texture uploads, dual brush, specialized engines (`bristle`, `oil`, `watercolor`, `neon`, `marker`, `smudge`, `pixel`), stroke blend modes, tip invert/flip/random-flip, `Linear`/`Smooth`/`Sharp` fade shapes, pressure/velocity/tilt dynamics, and `Real-time`, `Lazy Rope`, and `After` stabilizer modes. Import and export custom presets as **`.toonblush`** and **`.tooneraser`** files. Includes **Special Pen (8 tools)** — Liquify (5 modes), Lasso Fill (`Overlap`/`Saturate`/`Exclude`), Lasso Eraser, Clone Stamp Pro (Relative/Fixed/Move), and Parallel/Concentric Gradation Pens with preset picker, curve popover, `None` extend mode, and `.forgegrad` import/export — plus **Paint Bucket Pro** (opacity/color boundary, expansion, gap & unpainted recognition, under line, reference layer), **6-Tab Live Text Studio** with offline **`.ttf`/`.otf`/`.woff`/`.woff2` custom font imports**, **Direct Lasso Auto-Cut** (`Freehand`, `Rect`, `Ellipse`, `Magic Wand`), shapes, eyedropper, symmetry guides, and the **Canvas (`Tela`)** 3×3 menu (size/anchor, crop, resize/DPI, color mode, rotate 90°, flip). Drawing mode can be turned off in Settings when you only want animation tools.
- **3-Tab Transform Studio & Keyframe Animation**: Interactive **`Translate Scale`**, **`Perspective Form`** (true projective homography + 4 corner & 4 edge handles), and **`Mesh Form`** (smooth Catmull-Rom `(divX+1)×(divY+1)` grid deformation) with **`Repeat`** (`Off`/`Inner`/`Horizon`/`Full`), **`Repeat X/Y`**, **`Phase X/Y`**, **`Interpolation`**, and **`Target`** (`Current Layer`/`Canvas`). Choose Frame-by-Frame or Keyframe mode per project in New/Project Settings or Settings. Features **18 built-in vector shapes** with **Edit Points**, border & shadow styling, **54 effects** across **11 categories** with smooth lazy previews, **16 motion presets**, continuous unwrapped rotation dial (`[-3600°, 3600°]`), clip sliding & edge trimming, centered empty-state quick add bar (`Image`, `Draw`, `Shape`, `Text`, `More`), **cubic Bezier & spring** curve editor, null objects, parenting, masking, and lasso/box multi-select.
- **Streamlined UI, Long-Press & Landscape Support**: Compact reformed chrome for both **Frame Mode** and **Keyframe Mode**, full unified top bar in Keyframe Mode, side-docked Keyframe sidebar on desktop & landscape screens, collapsible timeline, pervasive long-press / right-click menus (`TFBindHold`) replacing cluttered 3-dot buttons, automatic starter drawing layer in Frame Mode, automatic Brush reset when returning to Frame Mode, and clean theater-fit fullscreen playback that restores exact zoom/pan on stop.
- **Layers, Parts & Timeline**: Collapsible folders in both **Layers** and **Parts** with live preview thumbnails, **alpha lock**, **full layer lock**, clipping mask, selection-from-opacity, quick-action strip, background switches, blend modes, and opacity slider. Includes transformable folder groups (moving all child layers together), guide layers (excluded from export), outline mode, layer in/out frame ranges, blank keyframes (`F7`), hold/keyframe shortcuts (`F5`/`F6`), Edit Multiple Frames (EMF), playback loop range, and enhanced onion skin.
- **Mobile Touch Gestures & Performance**: 2-finger tap undo, 3-finger tap redo, 4-finger tap zen/fullscreen, 3-finger swipe down quick actions, 2-finger pinch-zoom & canvas rotation (90° snap), double-tap empty canvas to fit / 200% zoom, long-press actions & eyedropper, and stylus-only drawing toggle.
- **Multi-Track Audio Editor**: Built-in waveform editor with audio file import, microphone recording, trim, split, duplicate, loop, volume, and fade controls synced to playback and video export.
- **Local Storage, App Data Folder & `.forge` Projects**: Automatic local saving via IndexedDB plus native `.forge` project export/import (exact `application/octet-stream` MIME protection prevents Android renames to `.json`; also accepts legacy `.json`). Automatically creates **`Documents/Toon Forge/`** with all 5 organized subfolders (**`Projects`**, **`Films`**, **`Brushes`**, **`Gradients`**, and **`Fonts`**) on Android APK (`com.karmazone.toonforge`, via Capacitor Filesystem + `@capacitor/share` fallback), Desktop `.exe`/`.AppImage`, and Web linked folders, while keeping private backups inside **`com.karmazone.toonforge`** data storage.
- **Desktop Executable Edition (Windows & Linux)**: Self-contained Electron wrapper in `/desktop/` producing **`ToonForge-v1.0.6-Setup.exe`**, **`ToonForge-v1.0.6-Portable.exe`**, and **`ToonForge-v1.0.6-Linux-x64.AppImage`** with a stable loopback server (`127.0.0.1:47831`) for persistent offline `IndexedDB` storage, automatic `Documents/Toon Forge/` folder creation, and exact custom-extension downloads.
- **Export Formats**: MP4 video (with automatic WebM fallback), PNG sequence (ZIP), animated GIF (with dithering toggle), WebM video, current frame PNG, Texture Atlas, and Sprite Sheet (PNG + XML) — honoring video quality (`Standard`, `High`, `Ultra`, `Max`), resolution (`0.5x`–`4x`), interpolation, antialiasing, and compression settings.
- **Music Playlist & Appearance**: Local/external audio playlist, Light/Dark/Auto themes, custom chromatic accent picker, performance mode, and English, Portuguese, and Spanish interfaces.

## Run Locally (Web)

Requires **Node.js 20.19+ or 22+**:

```bash
npm install
npm run dev
```

Build the production bundle:

```bash
npm run build
```

## Build Desktop Executable Locally (Windows / Linux / macOS)

The desktop wrapper lives in `/desktop/` so it stays cleanly isolated from the web build:

```bash
npm install --legacy-peer-deps
npm run build
rm -rf dist/assets/aistudio
cd desktop
npm install --legacy-peer-deps
# Run in desktop window:
npm start
# Or build executables (copy dist/ -> desktop/web/ and public/pwa-512x512.png -> desktop/icon.png first):
npm run dist:win     # Setup.exe + Portable.exe
npm run dist:linux   # Linux x64 AppImage
npm run dist:mac     # macOS DMG
```

## Build Android APK & Desktop Executables via GitHub Actions

`.github/workflows/build-android-apk.yml` automatically builds **all platforms in parallel**:
- **`ToonForge-v<version>-debug.apk`** (Android)
- **`ToonForge-v<version>-Setup.exe`** (Windows installer)
- **`ToonForge-v<version>-Portable.exe`** (Windows portable)
- **`ToonForge-v<version>-Linux-x64.AppImage`** (Linux)

### Setup Checklist (required for automatic Releases!)
1. On GitHub, open **Settings → Actions → General → Workflow permissions** and select **Read and write permissions**.
2. Push to **`main`** or **`master`** to automatically build all artifacts (available under **Actions → latest run → Artifacts**).
3. To publish a **GitHub Release** with all binaries attached:
   - Push a tag matching `package.json`:
     ```bash
     git tag v1.0.6
     git push origin v1.0.6
     ```
   - **Or** open **Actions → Build Android APK & Desktop → Run workflow** and keep **`publish_release`** checked.

### Why didn't GitHub Actions release APKs before?
1. The old workflow **only** triggered on `v*` tag pushes — normal commits/syncs to `main` never started it.
2. Without a `package-lock.json`, `npm install` could fail with peer-dependency (`ERESOLVE`) conflicts (now fixed with `--legacy-peer-deps`).
3. Android SDK 34 platform/build-tools and license acceptance were not explicitly ensured before Gradle ran (now explicitly installed with `--stacktrace` enabled).
4. GitHub requires **Workflow permissions: Read and write** enabled in repo Settings to publish Releases.

### Option 2 — Local Capacitor Android Build

Requires Node.js 20.19+ (22+ recommended), Java 17, and the Android SDK (Android Studio):

```bash
npm install --legacy-peer-deps
npm run build
rm -rf dist/assets/aistudio
npm install --no-save --legacy-peer-deps @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6 @capacitor/filesystem@6
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

The generated APK will be at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Credits

- **Vamp** — Original project
- **Cadu** — Fork
