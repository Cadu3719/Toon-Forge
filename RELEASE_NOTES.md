# Toon Forge v1.0.5

Consolidated release covering **every change since `v1.0.3`** (`v1.0.4` + `v1.0.5`): a complete **Frame & Keyframe UI reform**, **smooth effect previews**, **fixed rotation & keyframes**, **long-press everywhere**, **fullscreen theater playback**, **automatic Desktop Executables (Windows `.exe` + Linux `.AppImage`)**, and **repaired GitHub Actions APK/Release builds**.

---

## What's New Since v1.0.3 (English)

### Added
- **Desktop Executable Edition (`/desktop/`)**: Windows Installer (**`ToonForge-v1.0.5-Setup.exe`**), Windows Portable (**`ToonForge-v1.0.5-Portable.exe`**), and Linux (**`ToonForge-v1.0.5-Linux-x64.AppImage`**) powered by a hardened local loopback server so `IndexedDB` projects, brushes, and fonts persist across restarts, with native downloads preserving `.forge`, `.toonblush`, `.tooneraser`, and `.forgegrad`.
- **Unified Multi-Platform CI/CD**: one GitHub Actions workflow builds **Android APK**, **Windows `.exe`**, and **Linux `.AppImage`** in parallel and publishes a single atomic GitHub Release.
- **Long-Press & Right-Click Everywhere**: hold (~420ms) or right-click on Hub cards, Parts/folders, Layers/folders, Frame cards, Keyframe rows/bars/keyframes, dock header, fit zoom (100%), project name, and timecode (`+2s`).
- **Keyframe Clip Sliding & Edge Trimming**: hold and drag timeline bars to move clips and their keyframes together with auto-scroll, soft snap, and auto-grow.
- **Continuous Rotation Scrub Dial & Quick Chips**: infinite horizontal dial, turns counter, and `−90° / −45° / 0° / 45° / 90° / 180°` chips.
- **Centered Keyframe Empty-State Quick Add Bar**: 1-tap **Image**, **Draw**, **Shape**, **Text**, and **More** tiles, **Image** promoted first in the add sheet, and a `+` button in the Keyframe dock header.
- **Automatic Frame-by-Frame Starter Layer**: new, empty-opened, and converted empty Frame Mode projects start with a blank drawing layer ready to draw immediately.
- **Landscape Side-Docked Keyframe Sidebar & Collapsible Timeline**: compact workspace for phones (portrait & landscape) and desktops.
- **Exact-Extension Binary Protection (from v1.0.4)**: `application/octet-stream` MIME protection so Android never renames `.forge`, `.toonblush`, `.tooneraser`, or `.forgegrad` to `.json`.
- **Robust Folder Group Transforms (from v1.0.4)**: moving, scaling, rotating, or flipping a folder transforms all child layers and PNGs together around the folder's visual center.

### Changed
- **Reformed Frame Mode & Keyframe Mode UI**: slimmer chrome with more canvas room and unified top bar (including Export) restored in Keyframe Mode.
- **Animation Method Picker**: moved to **New / Project Settings** and **Settings** (saved per project).
- **Default to Brush on Return**: reopening/returning to a Frame-by-Frame project automatically selects the **Brush** tool instead of staying on Move.
- **Fullscreen Theater Playback**: fits the animation edge-to-edge on a clean dark stage and restores your exact previous zoom, pan, mirror view, and frame when stopped.
- **Removed Canvas Tap-on-Image Auto-Selection (from v1.0.4)**: layer/folder selection is controlled via the Layers panel and timeline to prevent accidental jumps.
- **New Official App Icon**: updated favicon, PWA, iOS, Android adaptive launcher icon (`#FFFFFF`), and Desktop `.exe`/`.AppImage` icon with the new black-on-white Toon Forge anvil icon.
- Synced displayed version to **`v1.0.5`** in Settings, Hub drawer footer, `package.json`, and service worker cache (`toonforge-cache-v22`).

### Removed
- Removed Keyframe mode exit/switch buttons (`#kf-mode-exit`, `#am-toggle`), the top-bar mode badge, and cluttered 3-dot (`⋮`/`⋯`) buttons across cards/layers/docks (replaced by long-press / right-click).
- Removed deprecated `bundledWebRuntime` from `capacitor.config.json`.

### Fixed
- Fixed Keyframe creation, toggling, interpolation defaults (`linear:in` + `hold`), range padding, and editing the preceding keyframe curve.
- Fixed rotation wrapping bugs (`[-3600°, 3600°]` continuous unwrapped angles), incremental stage drag angle, unlinked X/Y scale preserving flip signs, and pivot anchoring.
- Fixed severe lag in animated Keyframe effect previews (72×48 opaque canvases, scroll pause, hover priority, lazy 2-phase rendering).
- Fixed playback zoom restoration (`Z.z` vs `Z.s`), pending refit cancellation, and stray stage input during playback.
- Fixed duplicate `'Motion curve'` translation key.
- **Fixed GitHub Actions APK Workflow**: added `main`/`master` push triggers (builds no longer wait only for tags), added `--legacy-peer-deps` for npm/Capacitor 6 installs without lockfile, explicitly installed Android SDK 34 platform & build-tools with accepted licenses, added Gradle `--stacktrace`, and added `publish_release` option to manual runs.

### Downloads & Installation
- **Android**: download **`ToonForge-v1.0.5-debug.apk`**, allow installing unknown apps if prompted, and open it.
- **Windows**: download **`ToonForge-v1.0.5-Setup.exe`** (installer) or **`ToonForge-v1.0.5-Portable.exe`** (no install needed).
- **Linux**: download **`ToonForge-v1.0.5-Linux-x64.AppImage`**, run `chmod +x` and launch.

> **GitHub Release note:** In repository **Settings → Actions → General → Workflow permissions**, enable **Read and write permissions** so GitHub Actions can publish releases automatically.

---

## Novidades desde a v1.0.3 (Português - BR)

Lançamento consolidado reunindo **todas as mudanças desde a `v1.0.3`** (`v1.0.4` + `v1.0.5`): reforma completa das interfaces **Frame Mode** e **Keyframe Mode**, **prévias de efeitos leves e fluidas**, **rotação e keyframes corrigidos**, **segurar para abrir opções (long-press) em todo o app**, **reprodução em tela cheia ajustada**, **nova versão para computador (`.exe` Windows + `.AppImage` Linux)** e **correção do pipeline de build do APK no GitHub Actions**.

### Adicionado
- **Versão para Computador (`/desktop/`)**: instalador Windows (**`ToonForge-v1.0.5-Setup.exe`**), executável portátil (**`ToonForge-v1.0.5-Portable.exe`**) e Linux (**`ToonForge-v1.0.5-Linux-x64.AppImage`**) rodando em servidor local seguro (`127.0.0.1:47831`) para manter projetos, pincéis e fontes salvos no `IndexedDB` entre reinicializações, preservando as extensões `.forge`, `.toonblush`, `.tooneraser` e `.forgegrad`.
- **Pipeline Unificado no GitHub Actions**: um único workflow gera **APK Android**, **`.exe` Windows** e **`.AppImage` Linux** em paralelo e publica um único GitHub Release com todos os arquivos.
- **Segurar (Long-Press) e Botão Direito em Todo o App**: segurar (~420ms) ou clicar com o botão direito em projetos, peças/pastas, camadas/pastas, frames, linhas/barras/keyframes da timeline, cabeçalho do dock, botão ajustar zoom (volta para 100%), nome do projeto e timecode (`+2s`).
- **Mover e Aparar Barras no Modo Keyframe**: segure e arraste a barra de um clipe na timeline para mover o clipe junto com todos os seus keyframes (com auto-scroll, snap suave e auto-expansão), além de esticar/encurtar pelas pontas.
- **Controle de Rotação Contínua e Atalhos Rápidos**: dial horizontal infinito, contador de voltas e botões rápidos (`−90°`, `−45°`, `0°`, `45°`, `90°`, `180°`).
- **Barra de Adição Rápida no Estado Vazio do Keyframe**: centralizada logo abaixo da régua com botões diretos para **Imagem**, **Desenhar**, **Forma**, **Texto** e **Mais** (layout compacto na horizontal no modo paisagem), **Imagem** em primeiro no menu `+` e botão `+` direto no cabeçalho do dock.
- **Camada Inicial Automática no Frame a Frame**: novos projetos, projetos vazios ou convertidos para Frame a Frame já abrem com uma camada de desenho em branco pronta para riscar.
- **Layout Paisagem e Timeline Recolhível**: painel lateral direito do Keyframe em telas largas/deitadas e timeline recolhível para ganhar área de desenho.
- **Proteção de Extensão Exata (da v1.0.4)**: MIME `application/octet-stream` para o Android não renomear `.forge`, `.toonblush`, `.tooneraser` ou `.forgegrad` para `.json`.
- **Transformação Robusta em Grupo de Pastas (da v1.0.4)**: mover, escalar, rotacionar ou espelhar uma pasta transforma todas as camadas e PNGs filhos juntos ao redor do centro visual da pasta.

### Alterado
- **Reforma da UI (Frame Mode e Keyframe Mode)**: barras, docks e timelines mais compactos para ocupar menos tela sem perder recursos, com barra superior completa (incluindo Exportar) restaurada no Keyframe Mode.
- **Seletor de Modo de Animação**: movido para **Novo Projeto / Configurações do Projeto** e **Configurações** (salvo por projeto).
- **Ferramenta Padrão Pincel ao Voltar**: ao reabrir ou voltar para uma animação Frame a Frame, a ferramenta volta automaticamente para o **Pincel** (sem abrir o painel de pincéis) em vez de ficar presa em Mover.
- **Reprodução em Tela Cheia Encaixada**: ao dar Play, a animação se encaixa certinho na tela limpa em fundo escuro (escondendo overlays e espelhamento temporário) e restaura exatamente o zoom, posição, espelhamento e frame anteriores ao parar.
- **Sem Seleção Automática ao Tocar na Imagem (da v1.0.4)**: seleção de camadas e pastas feita apenas pelo painel de Camadas e timeline.
- **Novo Ícone Oficial do App**: atualizados favicon, PWA, iOS, ícone adaptativo do Android (`#FFFFFF`) e ícone do Desktop `.exe`/`.AppImage` com o novo ícone preto e branco da bigorna do Toon Forge.
- Versão sincronizada para **`v1.0.5`** nas Configurações, rodapé do menu lateral, `package.json` e cache do Service Worker (`toonforge-cache-v22`).

### Removido
- Removidos os botões de sair/trocar do modo Keyframe (`#kf-mode-exit`, `#am-toggle`), o selo de modo no topo e os botões de três pontos (`⋮`/`⋯`) em cartões, camadas e docks (substituídos por segurar / botão direito).
- Removida a propriedade obsoleta `bundledWebRuntime` do `capacitor.config.json`.

### Corrigido
- Corrigida a criação, alternância, interpolação (`linear:in` + `hold`), extensão de range e edição de curva do keyframe anterior.
- Corrigidos os bugs de rotação (`-180°..180°` → ângulo contínuo `[-3600°, 3600°]`), arraste incremental no canvas, escalas X/Y independentes preservando espelhamento e ancoragem de pivô.
- Corrigido o lag extremo nas prévias animadas da aba de Efeitos (canvases opacos 72×48, pausa durante rolagem, prioridade ao hover e renderização preguiçosa em 2 fases).
- Corrigida a restauração de zoom ao parar a reprodução (`Z.z` vs `Z.s`), cancelamento de `refit` pendente e bloqueio de toques/zoom acidentais durante o Play.
- Removida chave duplicada `'Motion curve'` nas traduções.
- **Corrigido o Workflow de APK no GitHub Actions**: agora dispara também em pushes na `main`/`master` (antes só rodava com tags `v*`), usa `--legacy-peer-deps` para evitar erro `ERESOLVE` sem lockfile, aceita licenças e instala explicitamente `platforms;android-34` + `build-tools;34.0.0`, ativa `--stacktrace` no Gradle e permite publicar Release manualmente.

### Como baixar e instalar
- **Android**: baixe **`ToonForge-v1.0.5-debug.apk`**, permita instalar apps de fontes desconhecidas se solicitado e abra o arquivo.
- **Windows**: baixe **`ToonForge-v1.0.5-Setup.exe`** (instalador) ou **`ToonForge-v1.0.5-Portable.exe`** (executa direto, sem instalar).
- **Linux**: baixe **`ToonForge-v1.0.5-Linux-x64.AppImage`**, dê permissão de execução (`chmod +x`) e abra.

> **Importante no GitHub:** em **Settings → Actions → General → Workflow permissions**, deixe marcado **Read and write permissions** para o GitHub Actions conseguir publicar os Releases automaticamente.

See [CHANGELOG.md](./CHANGELOG.md) for full historical details.

---

**Credits / Créditos:** **Vamp** (Original project) · **Cadu** (Fork)
