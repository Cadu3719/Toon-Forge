# Toon Forge

Mobile-first 2D drawing and animation studio built for frame-by-frame illustration, PNG cutout pieces, reusable symbols, collapsible layer folders, motion curves, multi-track audio, and virtual camera shots.

## Highlights

- **Drawing Studio & Custom Brushes**: Customizable brush and eraser presets with a 7-tab studio (Basic, Fade, Shape, Jitter, Type, Dynamics, Settings), custom PNG tip upload, stabilizer, hold-to-shape snap, symmetry guides, mirrored canvas view, freehand pixel lasso, fill bucket, linear/radial gradient, shapes, text tool, and eyedropper. Drawing mode can be turned off in Settings when you only want animation tools.
- **Cutout & Keyframe Animation**: Switch between frame-by-frame and keyframe animation methods in Settings, complete with an interactive cubic Bezier curve graph editor, adjustable rotation pivots, parenting, masking, and lasso/box multi-select.
- **Layer Folders & Timeline**: Collapsible layer folders with quick-action strip, clipping mask, alpha lock, blend modes, and opacity slider. Frame-card and layer-sheet timelines with onion skin and animation groups. Adapts cleanly to portrait and landscape screens.
- **Multi-Track Audio Editor**: Built-in waveform editor with audio file import, microphone recording, trim, split, duplicate, loop, volume, and fade controls synced to playback and video export.
- **Local Storage & `.forge` Projects**: Automatic local saving via IndexedDB plus native `.forge` project export/import (also accepts legacy `.json`). On Android APK (via Capacitor Filesystem) and supported browsers with a chosen folder, projects and exported videos save into `Toon Forge Projetos/Projects` and `Toon Forge Projetos/Filmes`.
- **Export Formats**: MP4 video (with automatic WebM fallback when the device does not support native MP4 recording), PNG sequence (ZIP), animated GIF, WebM video, current frame PNG, Texture Atlas (`spritemap1.png`, `spritemap1.json`, `Animation.json`), and Sprite Sheet (PNG + XML) — honoring resolution (`0.5x`–`3x`), interpolation, antialiasing, and compression settings.
- **Music Playlist**: Play uploaded audio files (up to 40 MB, stored offline), direct audio links, or external platform links (with a notice that external platforms may display ads).
- **Appearance & Languages**: Light, Dark, and Auto (system-following) themes, custom chromatic accent picker, optional animated striped background, performance mode, and English, Portuguese, and Spanish interfaces.

## Run Locally

```bash
npm install
npm run dev
```

Build the production bundle:

```bash
npm run build
```

## Build an Android APK

### Option 1 — GitHub Actions (1 click)

1. Push this repository to GitHub.
2. Open the **Actions** tab and choose **Build Android APK**.
3. Click **Run workflow** (or push a version tag like `v1.0.0`).
4. When the run finishes, download the **ToonForge-debug-apk** artifact containing `ToonForge-debug.apk`.

### Option 2 — Local Capacitor Build

Requires Node.js 20+, Java 17, and the Android SDK (Android Studio):

```bash
npm install
npm run build
rm -rf dist/assets/aistudio
npm install --no-save @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6 @capacitor/filesystem@6
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

The generated APK will be at `android/app/build/outputs/apk/debug/app-debug.apk`. For Google Play / release distribution, open the `android/` folder in Android Studio and sign a release APK/AAB with your own keystore.

## Credits

- **Vamp** — Original project
- **Cadu** — Fork
