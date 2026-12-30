# Toon Forge v1.0.9

**Full Gamepad / Controller support** (great for Smart TVs & Android TV), **8 interface languages**, **4 clean Theme modes (Black / Gray / White / Custom)** with **smooth ~30 FPS Colorful Accent**, **expanded descriptions across Settings & Themes**, and **complete translation fixes**.

> See [README.md](./README.md) for the complete guide covering every tool, brush, visualizer, effect, animation, shape, preset, export format, shortcut, and gesture in the app.

---

## What's New in v1.0.9 (English)

### Added
- **Controller / Gamepad Port**: plug-and-play controller support with Left Stick cursor, **R2** analog pressure drawing on canvas, Right Stick canvas panning & UI panel scrolling, **L2 + Right Stick** zoom & rotate, D-Pad frame/layer navigation & brush resizing, **L1/R1** undo/redo, **Y** play/pause, **X** brush/eraser swap, **L3/R3** fit & Zen fullscreen, a **Controller support** toggle in Settings, and full bindings in **Shortcuts & gestures**.
- **8 Interface Languages**: expanded from 3 to **8 languages** (`English`, `Português (BR)`, `Español`, `Français`, `Deutsch`, `Italiano`, `日本語`, `中文`) with full workspace coverage.
- **4 Theme Modes & Decoupled Surfaces**: **Black** (true `#000000` AMOLED), **Gray** (default), **White**, and **Custom**, with **Accent color** selectable in every mode and separate Background, Panels, and Folders pickers inside **Custom**.

### Changed
- **Lightweight ~30 FPS Colorful Accent**: smooth delta-timed color cycling via `requestAnimationFrame` that automatically pauses during active brush strokes, background tabs, or **Performance mode**.
- **Clearer Settings & Theme Previews**: expanded descriptions across Themes and Settings, updated preview cards so Black/Gray/White match their actual shades, and removed redundant Settings rows (**Canvas background** and **Fullscreen**).
- Synced app version to **`v1.0.9`** across `package.json`, `package-lock.json`, `desktop/package.json`, `index.html`, `public/js/visualizer.js`, `README.md`, `RELEASE_NOTES.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v79`).

### Fixed
- **Startup Initialization Fix**: hoisted `normLang` and guarded early `tr()` calls before dictionary setup.
- **Missing Translations Fix**: enabled `<select>` `<option>` translation, multi-line whitespace normalization in `tr()`, and localized Visualizer Scenery labels across all 8 languages.

### Downloads & Installation
- **Android**: **`ToonForge-v1.0.9-debug.apk`**
- **Windows**: **`ToonForge-v1.0.9-Setup.exe`** (installer) or **`ToonForge-v1.0.9-Portable.exe`** (no install needed)
- **Linux**: **`ToonForge-v1.0.9-Linux-x64.AppImage`** (`chmod +x` and launch)

---

## Novidades na v1.0.9 (Português - BR)

**Port completo para controle (Gamepad)** ideal para testar na Smart TV / Android TV, **8 idiomas na interface**, **4 modos de tema (Preto / Cinza / Branco / Personalizado)** com **Destaque colorido fluido a ~30 FPS**, **explicações expandidas** em Temas e Configurações e **correção geral das traduções**.

> Consulte o [README.md](./README.md) para o guia completo de todas as funções do app.

### Adicionado
- **Port para Controle (Gamepad)**: cursor virtual no analógico esquerdo, desenho com pressão analógica no gatilho **R2** (ou **A**), movimento do palco e rolagem de painéis no analógico direito, **L2 + Analógico Dir.** para zoom e rotação, direcionais para quadros/camadas e tamanho do pincel, **L1/R1** desfazer/refazer, **Y** reproduzir/pausar, **X** alternar pincel/borracha, **L3/R3** ajustar/modo Zen, chave **Suporte a controle** nas Configurações e lista de comandos em **Atalhos e gestos**.
- **8 Idiomas**: ampliado para **English**, **Português (BR)**, **Español**, **Français**, **Deutsch**, **Italiano**, **日本語** e **中文**.
- **4 Modos de Tema e Superfícies Separadas**: **Preto** (`#000000` real), **Cinza** (padrão), **Branco** e **Personalizado**, com seleção de **Cor de destaque** livre em todos os modos e ajuste separado de Fundo, Painéis e Pastas no modo **Personalizado**.

### Alterado
- **Destaque Colorido Leve a ~30 FPS**: animação fluida via `requestAnimationFrame` com pausa automática ao desenhar, em abas inativas ou no **Modo de desempenho**.
- **Explicações Expandidas e Limpeza nas Configurações**: textos explicativos detalhados em Temas e Configurações, miniaturas com cores fiéis a cada tema e remoção de opções repetidas (**Fundo do canvas** e **Tela cheia**).
- Versão sincronizada para **`v1.0.9`** em todo o projeto e cache do Service Worker (`toonforge-cache-v79`).

### Corrigido
- Corrigido o erro `normLang is not a function` na inicialização dos módulos.
- Corrigidas traduções ausentes em menus suspensos (`<select>`), textos com quebra de linha, dicas de interface e aba de Cenário do Visualizador em todos os 8 idiomas.

### Como baixar e instalar
- **Android**: **`ToonForge-v1.0.9-debug.apk`**
- **Windows**: **`ToonForge-v1.0.9-Setup.exe`** (instalador) ou **`ToonForge-v1.0.9-Portable.exe`** (sem instalar)
- **Linux**: **`ToonForge-v1.0.9-Linux-x64.AppImage`** (`chmod +x` e execute)

See [CHANGELOG.md](./CHANGELOG.md) for full historical details.

---

**Credits / Créditos:** **Vamp** (Original project) · **Cadu** (Fork)
