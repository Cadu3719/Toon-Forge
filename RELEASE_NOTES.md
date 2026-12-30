# Toon Forge v1.1.1

**Synced metal door sound effects**, **faster single-pass startup loading**, **Visualizer exit door transitions**, and a **refined Graphite Gray theme**.

> See [README.md](./README.md) for the complete guide covering every tool, brush, visualizer, effect, animation, shape, preset, export format, shortcut, and gesture in the app.

---

## What's New in v1.1.1 (English)

### Added
- **Metal Door Loading Sound Effects**: added custom metal slam (`close`) and unlatch (`open`) MP3 sound effects precisely synced to the vertical door squash-and-stretch animation (trimming dead leading/trailing silence), respecting Sound Effects, Volume, and Performance Mode, cached for offline use, and preloaded eagerly with immediate playback fallback from startup.
- **Visualizer Exit Door Transition**: exiting a Visualizer/Video project now plays the same vertical door save/load/open transition with sound.

### Changed
- **Refined Graphite Gray Theme (`data-theme="gray"`)**: balanced neutral slate-graphite palette with clearer separation between panels (`#23252a`), canvas backdrop (`#2c2e35`), cards/inputs (`#33363e`), hover wells (`#3e424c`), crisp borders (`#434752` / `#595e6c`), brighter muted labels (`#b3b7c2`), subtle radial studio lighting on `#stage`, updated Settings preview card, and synced browser `theme-color`.
- **Faster Single-Pass Startup**: boot checks (page load, fonts, and saved projects) now run concurrently instead of sequentially, artificial startup delays were removed, only the first visible thumbnails are decoded before lifting the door, and card entrance animations are snappier.
- Synced app version to **`v1.1.1`** across `package.json`, `package-lock.json`, `desktop/package.json`, `index.html`, `public/js/visualizer.js`, `README.md`, `RELEASE_NOTES.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v87`).

### Fixed
- **Duplicate/Slow Hub Reads on Boot**: saved language now applies before the single boot `renderHub()` read (no double/triple IndexedDB reloads), legacy migration runs lazily once, and transient IndexedDB wake errors retry cleanly without wiping the grid.
- **Loading Door Stutter & Hitch Fixes**: removed heavy animated `color-mix()` blur shadow on `.tfi-door`, added CSS `contain`/`backface-visibility`, switched `tfiDoorSlam`/`tfiDoorBoingUp` to smooth per-segment easing, eliminated duplicate `thumbs()`/`draw(true)` paints on project open, stopped double-fetching door MP3s during boot, added `decoding="async"` on hub thumbnails, and cancelled stale `loadedmetadata` listeners on rapid transitions.
- **Skipped Exit Door Animation**: committed a real paint frame before starting the closing slam and checked `animationName === 'tfiDoorBoingUp'` before removing the door.
- **Visualizer Open Timing**: `openProject()` is now awaited so videos, audio tracks, and custom fonts finish loading before the door opens.

### Downloads & Installation
- **Android**: **`ToonForge-v1.1.1-debug.apk`**
- **Windows**: **`ToonForge-v1.1.1-Setup.exe`** (installer) or **`ToonForge-v1.1.1-Portable.exe`** (no install needed)
- **Linux**: **`ToonForge-v1.1.1-Linux-x64.AppImage`** (`chmod +x` and launch)

---

## Novidades na v1.1.1 (Português - BR)

**Efeitos sonoros de porta metálica sincronizados**, **abertura bem mais rápida sem recarregar duas vezes**, **porta com som ao sair do Visualizer** e **tema Cinza Grafite melhorado**.

> Consulte o [README.md](./README.md) para o guia completo de todas as funções do app.

### Adicionado
- **Sons de Porta Metálica no Loading**: adicionados os efeitos de batida ao fechar e destrave ao abrir, cortados e sincronizados com a animação de sobe e desce, respeitando Efeitos Sonoros, Volume e Modo Desempenho, salvos para uso offline e pré-carregados para tentar tocar já na abertura inicial.
- **Porta ao Sair do Visualizer**: sair de projetos de vídeo (Visualizer) agora também fecha, salva e abre a porta com som.

### Alterado
- **Tema Cinza Grafite Melhorado**: nova paleta grafite neutra e nítida com melhor separação entre painéis (`#23252a`), fundo (`#2c2e35`), cards/campos (`#33363e`), hover (`#3e424c`), bordas (`#434752` / `#595e6c`), textos secundários mais legíveis (`#b3b7c2`), iluminação sutil no palco, prévia atualizada nas Configurações e cor da barra do navegador sincronizada.
- **Abertura Muito Mais Rápida**: carregamento da página, fontes e projetos agora rodam em paralelo, sem pausas artificiais, decodificando primeiro as miniaturas visíveis e com entrada mais ágil nos cards.
- Versão sincronizada para **`v1.1.1`** em todo o projeto e cache do Service Worker (`toonforge-cache-v87`).

### Corrigido
- **Recarregamento Duplo dos Projetos no Início**: o idioma agora é aplicado antes da única leitura do banco, a migração antiga roda só uma vez em segundo plano e falhas rápidas do IndexedDB são repetidas automaticamente sem apagar a lista.
- **Engasgadas no Loading**: removida sombra borrada pesada na porta, adicionado isolamento de pintura/layout, curvas de animação suaves por trecho, eliminado desenho duplicado de canvas/miniaturas ao abrir projetos, fim do download duplo dos áudios no início e limpeza de eventos pendentes em trocas rápidas.
- **Porta Pulada ao Sair**: garantido um quadro real antes da descida e validação do nome da animação antes de remover a tela.
- **Abertura do Visualizer**: agora espera vídeos, áudios e fontes terminarem de restaurar antes de abrir a porta.

### Como baixar e instalar
- **Android**: **`ToonForge-v1.1.1-debug.apk`**
- **Windows**: **`ToonForge-v1.1.1-Setup.exe`** (instalador) ou **`ToonForge-v1.1.1-Portable.exe`** (sem instalar)
- **Linux**: **`ToonForge-v1.1.1-Linux-x64.AppImage`** (`chmod +x` e execute)

See [CHANGELOG.md](./CHANGELOG.md) for full historical details.

---
