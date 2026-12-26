# Toon Forge v1.0.7

Major **Visualizer Studio** rebuild, **one-button BPM / Pulo da Tela control (`Só BPM`, `Misto`, `Só Áudio`)**, **massive expanded libraries**, **intuitive Keyframes & Events editor**, **complete documentation of every feature in `README.md`**, and **repaired Windows EXE / Android APK / Linux AppImage builds**.

> See [README.md](./README.md) for the **complete guide covering every single tool, brush, visualizer, effect, animation, shape, preset, export format, shortcut, and gesture** in the app.

---

## What's New in v1.0.7 (English)

### Added
- **Massive Visualizer Libraries**: expanded to **54 Visualizers**, **54 Effects** (including Duotone with dual color pickers), **54 Animations**, **36 Shapes**, **14 Visualizer Presets**, **16 FX Presets**, **12 Text Presets**, and **36 Google Fonts** with category filters and dynamic counts.
- **Rebuilt Keyframes & Events Editor**: inline clickable **diamond keyframe buttons** right beside animatable sliders, **`AUTO`** keyframe toggle (records keyframes as you drag/edit), clickable mini keyframe strip, **`◀ KF` / `Gravar KF` / `KF ▶`** navigation, 1-tap recipes (`0° → 360°`, Fade In, Fade Out, Zoom Pop, Pulso, Slide ↑), draggable Bezier curve editor, and **Áudio Reativo** tab with 1-tap recipes, Portuguese labels, and smart default ranges.
- **Clear `Pulo da Tela (Beat Zoom)` Mode Switcher**: exposed **`Só BPM`** (steady beat bounce ignoring audio volume/bass completely — auto-enables `8%` if turned on from `0%`), **`Misto`**, and **`Só Áudio`** right inside the single **`BPM`** button modal and at the top of the **`Cenário`** tab, with quick strength chips (`Desligar`, `6%`, `10%`, `16%`, `22%`).
- **Complete Feature Reference (`README.md`)**: exhaustive documentation of every single feature in Home Hub, Drawing Studio (29 brushes, 8 erasers, 21 tips, 10 textures, 8 Special Pen tools), Fill, Lasso, Text, Canvas, Transform & Pivot, Layers & Parts, Frame-by-Frame Mode, Keyframe Mode (54 FX, 16 motion presets, 54 shapes), Visualizer Studio (full list of all 54+54+54+36 items), Multi-Track Audio, Camera, Exports, `Documents/Toon Forge/` folders, and all shortcuts & touch gestures.

### Changed
- **Blank White Default Project**: new Visualizer projects now start completely clean on a pure white canvas with zero pre-loaded text or EQ elements (all 7 templates remain available in Library → Presets).
- **Zero-Emoji Clean Symbol UI**: crisp vector icons matching Keyframe Mode.
- **Single Unified BPM / Bounce Button**: removed duplicate transport button; the single **`126 BPM`** button now shows live active mode & strength (e.g. `126 BPM · BPM 8%`) and opens Tempo + Pulo da Tela together.
- Synced version to **`v1.0.7`** across `package.json`, `package-lock.json`, `desktop/package.json`, `index.html`, `README.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v49`).

### Fixed
- **GitHub Actions Windows EXE & Lockfile Build Fix**: bumped `esbuild` to `^0.28.0` for Vite 8 compatibility, synced `package-lock.json` (including `@breezystack/lamejs`), updated `vite.config.ts` to use `import.meta.dirname`, and handled missing Windows native optional bindings automatically in CI.
- **Next Keyframe Icon**: added the missing `skipFwd` vector symbol.

### Downloads & Installation
- **Android**: **`ToonForge-v1.0.7-debug.apk`**
- **Windows**: **`ToonForge-v1.0.7-Setup.exe`** (installer) or **`ToonForge-v1.0.7-Portable.exe`** (no install needed)
- **Linux**: **`ToonForge-v1.0.7-Linux-x64.AppImage`** (`chmod +x` and launch)

---

## Novidades na v1.0.7 (Português - BR)

Grande atualização do **Visualizer Studio**, **controle claro de Pulo da Tela (`Só BPM`, `Misto`, `Só Áudio`) em um único botão**, **bibliotecas gigantes**, **Keyframes & Eventos totalmente refeitos**, **manual completo de TODAS as funções no `README.md`** e **correção do build de Windows EXE / Android APK / Linux AppImage**.

> Consulte o [README.md](./README.md) para a **lista completa de todas as funções do app e como usar cada uma**.

### Adicionado
- **Bibliotecas Expandidas**: **54 Visualizers**, **54 Efeitos** (incluindo Duotone com duas cores), **54 Animações**, **36 Formas**, **14 Presets de Visualizer**, **16 Presets de FX**, **12 Presets de Texto** e **36 Fontes Google**, com filtros por categoria e contadores dinâmicos.
- **Novo Editor de Keyframes & Eventos**: botões de **losango** ao lado dos sliders, modo **`AUTO`** para gravar ao mover/ajustar, mini-timeline clicável, **`◀ KF` / `Gravar KF` / `KF ▶`**, atalhos em 1 toque (`0° → 360°`, Fade In, Fade Out, Zoom Pop, Pulso, Slide ↑), curva Bezier arrastável e aba **Áudio Reativo** com receitas prontas.
- **Seletor de `Pulo da Tela (Beat Zoom)`**: agora visível dentro do botão **`BPM`** e no topo da aba **`Cenário`**, com **`Só BPM`** (pula fixo no BPM sem interferência do áudio — ativa **8%** automaticamente se estiver em `0%`), **`Misto`** e **`Só Áudio`**, além de botões rápidos (`Desligar`, `6%`, `10%`, `16%`, `22%`).
- **Manual Completo no `README.md`**: lista verificada de absolutamente todas as ferramentas, pincéis, borrachas, pontas, texturas, efeitos, visualizers, animações, formas, presets, formatos de exportação, pastas em `Documentos/Toon Forge/`, atalhos e gestos.

### Alterado
- **Novo Projeto Zerado (Tela Branca)**: novos projetos do Visualizer abrem limpos, em fundo branco puro e sem texto/EQ pré-carregados.
- **Botão Único de BPM e Pulo**: removido o botão duplicado da barra; agora o único botão **`126 BPM`** mostra o modo e força ativos (ex.: `126 BPM · BPM 8%`) e abre tudo junto.
- **Visual Limpo Sem Emojis**: apenas ícones vetoriais no estilo do Keyframe Mode.
- Versão sincronizada para **`v1.0.7`** em todo o projeto e cache do Service Worker (`toonforge-cache-v49`).

### Corrigido
- **Build do Windows EXE no GitHub Actions**: `esbuild` em `^0.28.0`, `package-lock.json` sincronizado (incluindo `@breezystack/lamejs`), `vite.config.ts` com `import.meta.dirname` e tratamento automático de bindings nativos do Windows.
- **Ícone de Próximo Keyframe**: adicionado o símbolo `skipFwd` que estava faltando.

### Como baixar e instalar
- **Android**: **`ToonForge-v1.0.7-debug.apk`**
- **Windows**: **`ToonForge-v1.0.7-Setup.exe`** (instalador) ou **`ToonForge-v1.0.7-Portable.exe`** (sem instalar)
- **Linux**: **`ToonForge-v1.0.7-Linux-x64.AppImage`** (`chmod +x` e execute)

See [CHANGELOG.md](./CHANGELOG.md) for full historical details.

---

**Credits / Créditos:** **Vamp** (Original project) · **Cadu** (Fork)
