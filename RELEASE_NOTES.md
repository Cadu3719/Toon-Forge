# Toon Forge v1.1.0

**New comical vertical door boot & project transition**, **real readiness gating** (everything loaded, decoded, and painted before the door opens), **accent color fixes across all buttons**, **cleaner File & Export menus**, and **Fullscreen restored** for TVs & desktops.

> See [README.md](./README.md) for the complete guide covering every tool, brush, visualizer, effect, animation, shape, preset, export format, shortcut, and gesture in the app.

---

## What's New in v1.1.0 (English)

### Added
- **Comical Vertical Door Loader (`#tf-intro` / `TFDoor`)**: fast cartoon door transition that drops down with squash-and-stretch and shoots back up with a bouncy anticipation dip — used on **app startup**, **opening projects**, **opening `.forgue` files**, and **exiting back to the projects hub**, showing real file names and progress across all 8 languages (no Abby popup during transitions).
- **True Load Completion**: the door stays closed until scripts, fonts, saved projects, thumbnails (`img.decode()`), canvas layout, and painted frames are genuinely ready behind it.
- **Fullscreen Toggle Restored**: quick **Fullscreen** option back in Settings.

### Changed
- **Organized File / Export Menus**: removed the redundant topbar Export button and grouped **Save** (`Ctrl+S`), **Save as (.forgue)...** (`Ctrl+Shift+S`), and **Export...** (`Ctrl+E`) cleanly inside **File** and the project menu.
- **Pre-Paint Theme Hydration & Instant Colorful Sync**: saved theme/accent colors apply before first paint and Colorful Accent updates buttons together with zero transition lag.
- Synced app version to **`v1.1.0`** across `package.json`, `package-lock.json`, `desktop/package.json`, `index.html`, `public/js/visualizer.js`, `README.md`, `RELEASE_NOTES.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v80`).

### Fixed
- **Buttons Ignoring Accent Color**: fixed **Import PNG**, **Add effect**, Tween, Timeline active toggles, Motion Path controls, Special Pen & Gradation Editor selections, and Keyframe chip contrast so all buttons respect the active/custom/colorful accent.
- **220 ms Pop-In Delay on Project Open**: stage sizing, zoom, thumbnails, and canvas now paint immediately before the door opens.

### Downloads & Installation
- **Android**: **`ToonForge-v1.1.0-debug.apk`**
- **Windows**: **`ToonForge-v1.1.0-Setup.exe`** (installer) or **`ToonForge-v1.1.0-Portable.exe`** (no install needed)
- **Linux**: **`ToonForge-v1.1.0-Linux-x64.AppImage`** (`chmod +x` and launch)

---

## Novidades na v1.1.0 (Português - BR)

**Nova tela de abertura e transição em porta vertical cômica**, **carregamento real garantido** (tudo pronto e renderizado antes da porta subir), **correção de todos os botões que ignoravam a cor de destaque**, **menu Arquivo/Exportar organizado** e **Tela cheia de volta**.

> Consulte o [README.md](./README.md) para o guia completo de todas as funções do app.

### Adicionado
- **Porta Vertical Cômica no Boot e nas Transições**: desce achatando e quicando e sobe com um empurrãozinho de antecipação — usada ao **abrir o app**, **abrir projetos salvos**, **abrir arquivos `.forgue`** e **sair de um projeto** (sem a Abby nessas partes), com barra de progresso e nomes dos arquivos em todos os 8 idiomas.
- **Carregamento Completo de Verdade**: a porta só abre depois que scripts, fontes, lista de projetos, miniaturas e canvas estão totalmente decodificados e desenhados.
- **Tela Cheia de Volta**: botão **Tela cheia** restaurado nas Configurações.

### Alterado
- **Menus Organizados**: removido o botão Exportar repetido da barra superior e agrupados **Salvar** (`Ctrl+S`), **Salvar como (.forgue)...** (`Ctrl+Shift+S`) e **Exportar...** (`Ctrl+E`) dentro do menu **Arquivo** e do menu do projeto.
- **Cor de Destaque Instantânea**: tema/cor de destaque aplicados já no primeiro frame e sincronia imediata entre todos os botões no modo Colorido.
- Versão sincronizada para **`v1.1.0`** em todo o projeto e cache do Service Worker (`toonforge-cache-v80`).

### Corrigido
- **Botões Fora da Cor de Destaque**: corrigidos **Importar PNG**, **Adicionar efeito**, Tween, botões ativos da Linha do Tempo, Caminho de Movimento, Caneta Especial, Gradação e contraste dos chips de Keyframe.
- **Atraso de 220 ms ao Abrir Projeto**: palco, zoom, miniaturas e canvas agora renderizam na hora atrás da porta.

### Como baixar e instalar
- **Android**: **`ToonForge-v1.1.0-debug.apk`**
- **Windows**: **`ToonForge-v1.1.0-Setup.exe`** (instalador) ou **`ToonForge-v1.1.0-Portable.exe`** (sem instalar)
- **Linux**: **`ToonForge-v1.1.0-Linux-x64.AppImage`** (`chmod +x` e execute)

See [CHANGELOG.md](./CHANGELOG.md) for full historical details.

---
