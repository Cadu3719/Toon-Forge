# Toon Forge v1.0.8

Simplified **Appearance & Themes**, **custom surface colors**, **clean Animation Mode naming with usage hints**, **Video mode polish**, **100 first-person Abby mascot loading messages + 30 completion messages**, **repaired MP4/WebM video exports**, and a **deep bug hunt across every mode**.

> See [README.md](./README.md) for the complete guide covering every tool, brush, visualizer, effect, animation, shape, preset, export format, shortcut, and gesture in the app.

---

## What's New in v1.0.8 (English)

### Added
- **Abby Mascot Corner Loader (100 + 30 Phrases)**: replaced generic `"Loading"` text with 100 unique, energetic, first-person Abby mascot phrases (10 for each of the 10 situations: opening projects, opening files, exporting video, exporting frames/GIF, importing images, importing video/media, importing audio, importing brushes, saving, and general loading) plus **30 completion phrases** with a crisp static checkmark (`✓`) on success — all localized in English, Portuguese (BR), and Spanish, with zero idle CPU overhead (timer runs only while visible and dot animations pause when hidden or done).
- **Custom Surface Colors**: customize **background** (White, Black, or custom picker), **panel**, and **folder** colors with one-tap reset inside **Settings → Appearance**.
- **Animation Mode Usage Hints**: selecting an Animation Mode (**Frame by frame**, **Keyframe**, or **Video**) in New Project or Settings now displays a clear hint explaining what each mode is best for.

### Changed
- **Cleaner, Simpler UI & Themes**: removed duplicate buttons/tabs/panels that duplicated existing actions, removed studio themes and color-picker palette clutter, and redesigned Appearance with simple, clean **Light / Dark / Auto** themes.
- **Renamed Modes & Tabs**: renamed **Editor Mode** to **Video** (with camera icon), renamed **Animation method** to **Animation mode**, and reverted the Home Hub export tab back to **Movies**.
- **Synced Export Status Phrases**: `MP4`, `WebM`, `GIF`, `PNG Sequence`, `Spritesheet`, and `Spritemap` exports now show Abby's synced status phrases in the export dialog.
- Synced app version to **`v1.0.8`** across `package.json`, `package-lock.json`, `desktop/package.json`, `index.html`, `public/js/visualizer.js`, `README.md`, `RELEASE_NOTES.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v78`).

### Fixed
- **Empty Exported Video Fix (`Error: Generated file is empty.`)**: matched video-only vs audio+video codec lists, added timeslice flushing, tail hold, bitrate cap (`25 Mbps`), and automatic resolution fallback ladder (`3840 → 1920 → 1280`) for reliable MP4/WebM exports even on 1-frame, 60 FPS, or 4× projects.
- **Deep Bug Hunt Fixes**:
  - Fixed `#tf-loader` and `#toast` vertical offset inside Video Mode by scoping `body.hub-open` offsets away from `body.vis-open`.
  - Fixed `Escape` key handling in Video Mode Export & BPM modals and `#accpop` color picker inside Appearance.
  - Replaced remaining hardcoded Portuguese labels inside the Video Export modal with full EN/PT-BR/ES localization.
  - Resolved conflicting duplicate translation keys (`Back`, `Key`, `Off`, `Solid`, `Step`, `Square`) and fixed the Auto theme preview visual.

### Downloads & Installation
- **Android**: **`ToonForge-v1.0.8-debug.apk`**
- **Windows**: **`ToonForge-v1.0.8-Setup.exe`** (installer) or **`ToonForge-v1.0.8-Portable.exe`** (no install needed)
- **Linux**: **`ToonForge-v1.0.8-Linux-x64.AppImage`** (`chmod +x` and launch)

---

## Novidades na v1.0.8 (Português - BR)

Visual mais **simples e bonitinho** em **Aparência e Temas**, **cores personalizáveis de fundo/painéis/pastas**, **Modo de animação com dicas**, **exportação de vídeo corrigida**, **100 frases em primeira pessoa da Abby + 30 de conclusão** no indicador do canto e **bug hunt profunda** em todos os modos.

> Consulte o [README.md](./README.md) para o guia completo de todas as funções do app.

### Adicionado
- **Carregamento com a Mascote Abby (100 + 30 Frases)**: substituiu o texto `"Loading"` por 100 frases únicas em primeira pessoa (10 para cada uma das 10 situações: abrir projeto, abrir arquivo, exportar vídeo, exportar quadros/GIF, importar imagens, importar vídeo/mídia, importar áudio, importar pincéis, salvar e geral) mais **30 frases de conclusão** com ✓ parado ao finalizar — todas em português, inglês e espanhol, e sem pesar quando o app está parado.
- **Cores Personalizadas de Superfície**: escolha a cor do **fundo** (apenas presets Branco e Preto, além da cor livre), dos **painéis** e das **pastas** em **Configurações → Aparência**, com botão para restaurar.
- **Dicas do Modo de Animação**: ao escolher **Quadro a quadro**, **Keyframe** ou **Vídeo**, um texto mostra para que aquele modo é melhor.

### Alterado
- **Interface e Temas Simplificados**: removidos botões, abas e painéis duplicados, temas de estúdio e paletas extras no seletor de cores; menu de temas refeito de forma limpa (**Claro / Escuro / Auto**).
- **Nomes Atualizados**: **Editor Mode** virou **Vídeo** (com ícone de câmera), **Método de animação** virou **Modo de animação** e a aba do início voltou para **Filmes**.
- **Frases Sincronizadas na Exportação**: `MP4`, `WebM`, `GIF`, `Sequência PNG`, `Spritesheet` e `Spritemap` mostram a mesma frase da Abby sincronizada com o canto.
- Versão sincronizada para **`v1.0.8`** em todo o projeto e cache do Service Worker (`toonforge-cache-v78`).

### Corrigido
- **Erro de Vídeo Vazio (`Generated file is empty.`)**: codecs separados com/sem áudio, gravação com timeslice, margem final, limite de bitrate (`25 Mbps`) e redução automática de resolução (`3840 → 1920 → 1280`).
- **Correções da Bug Hunt Profunda**:
  - Indicador de carregamento e notificações posicionados corretamente no modo Vídeo.
  - Tecla `Escape` fechando os modais de Exportação e BPM no modo Vídeo e o seletor de cor sem fechar a janela de Aparência por trás.
  - Textos fixos em português no modal de Exportação de Vídeo traduzidos para inglês, português e espanhol.
  - Removidas traduções duplicadas conflitantes (`Back`, `Key`, `Off`, `Solid`, `Step`, `Square`) e corrigida a prévia do tema Auto.

### Como baixar e instalar
- **Android**: **`ToonForge-v1.0.8-debug.apk`**
- **Windows**: **`ToonForge-v1.0.8-Setup.exe`** (instalador) ou **`ToonForge-v1.0.8-Portable.exe`** (sem instalar)
- **Linux**: **`ToonForge-v1.0.8-Linux-x64.AppImage`** (`chmod +x` e execute)

See [CHANGELOG.md](./CHANGELOG.md) for full historical details.

---

**Credits / Créditos:** **Vamp** (Original project) · **Cadu** (Fork)
