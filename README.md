# Toon Forge

Mobile-first 2D cutout and sprite animation studio built for animating transparent PNG pieces, reusable symbols, layers, tweens, effects, and virtual camera shots.

## Highlights

- **Cutout Animation & Rigging**: Move, rotate, scale, skew, perspective, adjustable rotation pivots, parenting, masking, and lasso/box multi-select.
- **Parts & Timeline**: Organize PNG pieces and animated sequences with search, sort, grid/list view, folder filter chips, and batch actions. Frame-card and layer-sheet timelines with onion skin and tween curves.
- **Local Projects & Movies**: Automatic local saving via IndexedDB plus manual `.animproj.json` backup export/import.
- **Export Formats**: Animated GIF, WebM video, PNG sequence (ZIP), current frame PNG, Psych Engine package, Adobe Texture Atlas (`spritemap1.png`, `spritemap1.json`, `Animation.json`), and FNF Sparrow spritesheet — all honoring resolution (`0.5x`–`3x`), interpolation (including crisp pixel art), antialiasing, and compression settings.
- **Ad-Free Music Playlist**: Play local audio uploads (up to 40 MB, stored offline), the built-in studio loop, or direct audio file links.
- **Appearance & Languages**: Light, Dark, and Auto (system-following) themes, custom accent color picker, optional animated striped background, and English, Portuguese, and Spanish interfaces.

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
npm install --no-save @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

The generated APK will be at `android/app/build/outputs/apk/debug/app-debug.apk`. For Google Play / release distribution, open the `android/` folder in Android Studio and sign a release APK/AAB with your own keystore.

## Credits

- **Vamp** — Original project
- **Cadu** — Fork
