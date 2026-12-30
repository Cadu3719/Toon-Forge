# Toon Forge v1.1.1 - BugFix

**Fixes missing loading sound effects in the GitHub Android APK, Windows `.exe`, and Linux `.AppImage` builds** and enables automatic startup sound playback on Android WebView & Electron desktop.

> See [README.md](./README.md) for the complete guide covering every tool, brush, visualizer, effect, animation, shape, preset, export format, shortcut, and gesture in the app.

---

## What's Fixed in v1.1.1 - BugFix (English)

### Fixed
- **Missing Door Sound Assets in GitHub Builds**: moved `door-close.mp3` and `door-open.mp3` out of the gitignored/CI-stripped `assets/aistudio/` folder into `public/assets/sfx/` so they are committed to Git, bundled by Vite into `dist/assets/sfx/`, cached by the Service Worker (`toonforge-cache-v88`), and served cleanly on Android APK, Windows `.exe`, Linux `.AppImage`, and Web/PWA.
- **Startup Autoplay Blocked on Android APK & Desktop**:
  - Enabled `setMediaPlaybackRequiresUserGesture(false)` on the Capacitor Android WebView in `android-native/MainActivity.java`.
  - Enabled `autoplay-policy=no-user-gesture-required` in Electron (`desktop/main.cjs`).
- **Lazy HTMLAudio Fallback Loading**: ensures the `<audio>` fallback loads once cleanly when metadata is not yet ready on cold launch.

### Included from v1.1.1
- Synced metal door loading sound effects (closing slam + opening unlatch).
- Refined Graphite Gray theme (`data-theme="gray"`).
- Fast single-pass startup project loading (parallel waits, no duplicate DB reads, retry on transient IndexedDB wake errors).
- Visualizer exit door transition + loading animation smoothness fixes (no heavy blur shadow, per-segment easing, async hub thumbnails, no duplicate canvas/thumbs paint).

### Downloads & Installation
- **Android**: **`ToonForge-v1.1.1-bugfix-debug.apk`**
- **Windows**: **`ToonForge-v1.1.1-bugfix-Setup.exe`** (installer) or **`ToonForge-v1.1.1-bugfix-Portable.exe`** (no install needed)
- **Linux**: **`ToonForge-v1.1.1-bugfix-Linux-x64.AppImage`** (`chmod +x` and launch)

---

## Correções na v1.1.1 - BugFix (Português - BR)

**Corrige a falta de som no APK do GitHub, Windows `.exe` e Linux `.AppImage`** e ativa a reprodução automática já na abertura no Android e no desktop.

> Consulte o [README.md](./README.md) para o guia completo de todas as funções do app.

### Corrigido
- **Áudios da Porta Ausentes nos Builds do GitHub**: os arquivos `door-close.mp3` e `door-open.mp3` saíram da pasta temporária ignorada/apagada no build (`assets/aistudio/`) e agora ficam em `public/assets/sfx/`, indo junto para GitHub, Android APK, Windows `.exe`, Linux `.AppImage` e cache offline (`toonforge-cache-v88`).
- **Som Automático Bloqueado no APK e no Desktop**:
  - Ativado `setMediaPlaybackRequiresUserGesture(false)` no WebView do Android (`MainActivity.java`).
  - Ativado `autoplay-policy=no-user-gesture-required` no Electron (`desktop/main.cjs`).
- **Carregamento do Fallback de Áudio**: garante carregamento único dos metadados no início caso o motor principal ainda esteja iniciando.

### Incluído da v1.1.1
- Sons de porta metálica sincronizados no loading (batida ao fechar + destrave ao abrir).
- Tema Cinza Grafite melhorado.
- Abertura rápida sem carregamento duplo dos projetos.
- Porta com som ao sair do Visualizer e correções de fluidez contra engasgadas.

### Como baixar e instalar
- **Android**: **`ToonForge-v1.1.1-bugfix-debug.apk`**
- **Windows**: **`ToonForge-v1.1.1-bugfix-Setup.exe`** (instalador) ou **`ToonForge-v1.1.1-bugfix-Portable.exe`** (sem instalar)
- **Linux**: **`ToonForge-v1.1.1-bugfix-Linux-x64.AppImage`** (`chmod +x` e execute)

See [CHANGELOG.md](./CHANGELOG.md) for full historical details.

---
