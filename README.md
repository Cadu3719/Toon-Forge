# Toon Forge

Mobile-first 2D drawing and animation studio built for frame-by-frame illustration, PNG cutout pieces, vector shapes, reusable symbols, collapsible layer folders, motion curves, multi-track audio, and virtual camera shots.

> **Latest version:** `v1.0.3` — see [RELEASE_NOTES.md](./RELEASE_NOTES.md) and [CHANGELOG.md](./CHANGELOG.md).

## Highlights

- **Drawing Studio, Special Pen & Custom Brushes**: **29 brush presets**, **8 eraser presets**, **21 built-in tip shapes**, **10 built-in textures**, and a 7-tab studio (`Basic`, `Fade`, `Shape`, `Jitter`, `Type`, `Dynamics`, `Settings`) featuring custom PNG tip & texture uploads, dual brush, specialized engines (`bristle`, `oil`, `watercolor`, `neon`, `marker`, `smudge`, `pixel`), stroke blend modes, tip invert/flip/random-flip, `Linear`/`Smooth`/`Sharp` fade shapes, pressure/velocity/tilt dynamics, and `Real-time`, `Lazy Rope`, and `After` stabilizer modes. Import and export custom presets as **`.toonblush`** and **`.tooneraser`** files. Includes **Special Pen (8 tools)** — Liquify (5 modes), Lasso Fill (`Overlap`/`Saturate`/`Exclude`), Lasso Eraser, Clone Stamp Pro (Relative/Fixed/Move), and Parallel/Concentric Gradation Pens with preset picker, curve popover, `None` extend mode, and `.forgegrad` import/export — plus **Paint Bucket Pro** (opacity/color boundary, expansion, gap & unpainted recognition, under line, reference layer), **6-Tab Live Text Studio** with offline **`.ttf`/`.otf`/`.woff`/`.woff2` custom font imports**, **ibisPaint-style Lasso Auto-Cut** (`Freehand`, `Rect`, `Ellipse`, `Magic Wand`), shapes, eyedropper, symmetry guides, and the **Canvas (`Tela`)** 3×3 menu (size/anchor, crop, resize/DPI, color mode, rotate 90°, flip). Drawing mode can be turned off in Settings when you only want animation tools.
- **3-Tab Transform Studio & Keyframe Animation**: Interactive **`Translate Scale`**, **`Perspective Form`** (true projective homography + 4 corner & 4 edge handles), and **`Mesh Form`** (smooth Catmull-Rom `(divX+1)×(divY+1)` grid deformation) with **`Repeat`** (`Off`/`Inner`/`Horizon`/`Full`), **`Repeat X/Y`**, **`Phase X/Y`**, **`Interpolation`**, and **`Target`** (`Current Layer`/`Canvas`). Switch between frame-by-frame and keyframe animation methods in Settings. Places PNG pieces at their native 1:1 scale (with an optional **Fit** action), keeps animation tools first in the floating dock, and uses an explicit **Pivot** toggle so dragging a PNG never grabs its rotation pivot by accident. Features **18 built-in vector shapes** with an **Edit Points** vertex/Bezier editor, border & shadow styling, **54 effects** across **11 categories**, **16 motion presets**, an interactive **cubic Bezier & spring** curve editor, null objects, parenting, masking, and lasso/box multi-select.
- **Layers, Parts & Timeline**: ibisPaint-style collapsible folders in both **Layers** and **Parts** with live preview thumbnails, **alpha lock**, **full layer lock**, clipping mask, selection-from-opacity, quick-action strip, background switches, blend modes, and opacity slider. Includes ToonSquid-style **animation groups** and Adobe Animate–inspired tools: guide layers (excluded from export), outline mode, layer in/out frame ranges, blank keyframes (`F7`), hold/keyframe shortcuts (`F5`/`F6`), Edit Multiple Frames (EMF), playback loop range, and enhanced onion skin (outline-only, keyframes-only, custom colors). Layers are created only on explicit user actions (never silently on canvas tap).
- **Mobile Touch Gestures & Performance**: 2-finger tap undo, 3-finger tap redo, 4-finger tap zen/fullscreen, 3-finger swipe down quick actions, 2-finger pinch-zoom & canvas rotation (90° snap), double-tap empty canvas to fit / 200% zoom, long-press eyedropper, and stylus-only drawing toggle. Adapts cleanly to portrait and landscape screens, with cached stage transforms/backgrounds, lazy brush previews, lighter mobile buffers, and a Performance Mode toggle.
- **Multi-Track Audio Editor**: Built-in waveform editor with audio file import, microphone recording, trim, split, duplicate, loop, volume, and fade controls synced to playback and video export.
- **Local Storage, App Data Folder & `.forge` Projects**: Automatic local saving via IndexedDB plus native `.forge` project export/import (also accepts legacy `.json`). On Android APK (`com.karmazone.toonforge`, via Capacitor Filesystem), user exports save into `Documents/Toon Forge/Projects` and `Documents/Toon Forge/Films`, while custom fonts, brushes, `.forgegrad` gradients, and project backups automatically sync to the private **`com.karmazone.toonforge`** data folder (`fonts/`, `brushes/`, `gradients/`, `projects/`).
- **Export Formats**: MP4 video (with automatic WebM fallback when the device does not support native MP4 recording), PNG sequence (ZIP), animated GIF (with dithering toggle), WebM video, current frame PNG, Texture Atlas (`spritemap1.png`, `spritemap1.json`, `Animation.json`), and Sprite Sheet (PNG + XML) — honoring video quality (`Standard`, `High`, `Ultra`, `Max`), resolution (`0.5x`–`4x`), interpolation, antialiasing, and compression settings.
- **Music Playlist**: Play uploaded audio files (up to 40 MB, stored offline), direct audio links, or external platform links (with a notice that external platforms may display ads).
- **Appearance & Languages**: Light, Dark, and Auto (system-following) themes, custom chromatic accent picker, optional animated striped background, performance mode, and English, Portuguese, and Spanish interfaces.

## Run Locally

Requires **Node.js 20.19+ or 22+**:

```bash
npm install
npm run dev
```

Build the production bundle:

```bash
npm run build
```

## Build an Android APK & Publish a Release

### Option 1 — GitHub Actions (automatic release)

1. Push this repository to GitHub.
2. To build a release and automatically publish it, create and push a version tag matching `package.json` (for example `v1.0.3`):
   ```bash
   git tag v1.0.3
   git push origin v1.0.3
   ```
   *(Or open **Releases → Draft a new release** on GitHub and create tag `v1.0.3`.)*
3. GitHub Actions automatically builds the APK with Android `versionName` and `versionCode` synced from `package.json`, uploads it as a workflow artifact, and publishes the GitHub Release using `RELEASE_NOTES.md` with **`ToonForge-v1.0.3-debug.apk`** attached.
4. For manual builds without publishing a release, open the **Actions** tab, select **Build Android APK**, and click **Run workflow**.

### Option 2 — Local Capacitor Build

Requires Node.js 20.19+ (22+ recommended), Java 17, and the Android SDK (Android Studio):

```bash
npm install
npm run build
rm -rf dist/assets/aistudio
npm install --no-save @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6 @capacitor/filesystem@6
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

The generated APK will be at `android/app/build/outputs/apk/debug/app-debug.apk`. For Google Play or seamless in-place updates, open the `android/` folder in Android Studio and sign a release APK/AAB with your own keystore.

## Credits

- **Vamp** — Original project
- **Cadu** — Fork
