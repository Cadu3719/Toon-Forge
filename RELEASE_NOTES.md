# Toon Forge v1.0.6

Precision animation & storage reliability update: **32× zoom (3200%)**, **silky zero-jump stretching & dragging**, **unified pivot system with auto-return to Move across Frame & Keyframe modes**, **non-destructive rotation zeroing on pivot move (Frame Mode)**, **`0.25×` slow precision mode**, **complete `Documents/Toon Forge/` subfolders**, and **repaired Android APK saving with native Save/Share fallback**.

---

## What's New in v1.0.6 (English)

### Added
- **Unified Normal & Folder Pivot System**: normal layers now match folders with a dashed center tether line, crisp white/black/accent dot, active crosshair ring, drag-anywhere placement in Pivot mode, and a **Move pivot** button in the Transform panel.
- **Auto-Return to Move After Pivot Drag**: dragging and releasing a pivot on a normal layer or folder immediately returns to **Move** mode (including switching Keyframe Mode's Transform tab back to **Position**), speeding up animation posing.
- **Slow Precision Mode (`0.25×`)**: new **`0.25×`** toggle button on the selection bar (plus `Shift` hold on desktop for move/scale) for careful 25%-speed nudging, stretching, rotation, skew, perspective, and pivot placement.
- **Zero-Out Rotation on Pivot Reposition (Frame Mode)**: moving a pivot, exiting Pivot mode, or deselecting resets the displayed angle back to **`0.00°`** non-destructively (artwork stays locked in place with no snap-back or blur). Keyframe Mode keeps absolute angles intact for interpolation curves.
- **Full `Documents/Toon Forge/` Subfolder Suite**: auto-creates **`Projects`**, **`Films`**, **`Brushes`**, **`Gradients`**, and **`Fonts`** on Android APK startup, Desktop `.exe`/`.AppImage` startup (routing exports/downloads into the matching folder), and Web linked folders. Imported fonts also mirror to `Fonts/`.
- **Native Android Save/Share Sheet (`@capacitor/share`)**: added Android Share/Save fallback so exports can always be placed directly into Downloads, Gallery, Files, or Drive when Scoped Storage blocks `Documents`.

### Changed
- **Much Higher Zoom (`10%` – `3200%`)**: expanded zoom limit from `8×` to **`32×`** (and min `0.1×`) across both Frame Mode and Keyframe Mode.
- **Zoom-Scaled Precision**: displays 2-decimal HUD readouts at `200%+` zoom or `0.25×` mode, and disables automatic snapping above `350%` zoom so close-up adjustments never fight your finger.
- Synced displayed version to **`v1.0.6`** across `package.json`, `desktop/package.json`, `index.html`, `README.md`, `CHANGELOG.md`, and service worker cache (`toonforge-cache-v25`).

### Fixed
- **Fixed "Hold-Then-Jump" Stretching & Dragging**: eliminated the handle deadzone (`0.25px` on stretch/rotate handles), stored exact off-center grab offsets on corner/edge handles, and re-anchored move/pivot drags after the tap threshold so stretching and moving glide smoothly with zero snap.
- **Fixed Android APK Animation Saving**: fixed cached directory-creation errors, added timestamp retry for Scoped Storage filename conflicts in `Documents/Toon Forge/`, added `EXTERNAL`/`DATA` fallbacks plus `requestLegacyExternalStorage`, and removed silent dead `<a download>` fallbacks inside Android WebView.

### Downloads & Installation
- **Android**: download **`ToonForge-v1.0.6-debug.apk`**, allow installing unknown apps if prompted, and open it.
- **Windows**: download **`ToonForge-v1.0.6-Setup.exe`** (installer) or **`ToonForge-v1.0.6-Portable.exe`** (no install needed).
- **Linux**: download **`ToonForge-v1.0.6-Linux-x64.AppImage`**, run `chmod +x` and launch.

---

## Novidades na v1.0.6 (Português - BR)

Atualização focada em precisão na animação e confiabilidade ao salvar: **zoom de até 32× (3200%)**, **esticamento e arraste suaves sem "travar e soltar de uma vez"**, **pivô normal igual ao da pasta com volta automática pro modo Mover (vale também no Keyframe Mode)**, **rotação zerando ao mudar o pivô no Modo Frame**, **modo lento `0.25×`**, **todas as 5 pastas dentro de `Documentos/Toon Forge/`** e **correção do salvamento no Android APK com menu nativo de Salvar/Compartilhar**.

### Adicionado
- **Pivô Normal Igual ao da Pasta**: camadas normais agora têm linha tracejada do centro ao pivô, bolinha branca nítida com contorno escuro e miolo colorido, arraste em qualquer ponto da tela no modo Pivô e botão **Mover pivô** no painel Transformar.
- **Volta Automática pro Mover ao Soltar o Pivô**: moveu o pivô (de camada normal ou pasta) e soltou? O app volta automaticamente pro modo **Mover** — e no **Keyframe Mode** também volta a aba Transformar para **Posição**, deixando o ritmo bem mais rápido.
- **Modo Devagar / Precisão (`0.25×`)**: novo botão **`0.25×`** na barra de seleção (e segurar `Shift` no computador para mover/esticar) para ajustar posição, esticamento, rotação, inclinação, perspectiva e pivô com cautela.
- **Rotação Zerando ao Mudar o Pivô (Modo Frame)**: ao mover o pivô para outro ponto, sair do modo Pivô ou desselecionar a peça, o ângulo volta a marcar **`0.00°`** sem mexer a arte nem perder nitidez. O Modo Keyframe mantém ângulos absolutos para as curvas.
- **Todas as 5 Pastas em `Documentos/Toon Forge/`**: **`Projects`**, **`Films`**, **`Brushes`**, **`Gradients`** e **`Fonts`** criadas automaticamente ao abrir no **Android**, no **Desktop** (`.exe`/`.AppImage`, já direcionando cada arquivo para a pasta certa) e ao escolher pasta no navegador. Fontes importadas também ganham cópia em `Fonts/`.
- **Menu Nativo Salvar/Compartilhar no Android (`@capacitor/share`)**: quando o Android bloqueia `Documents`, o app abre a folha nativa para salvar direto em Downloads, Galeria, Arquivos ou Drive.

### Alterado
- **Muito Mais Zoom (`10%` – `3200%`)**: limite de zoom ampliado de `8×` para **`32×`** (e mínimo `0.1×`) tanto no Frame Mode quanto no Keyframe Mode.
- **Mais Precisão Conforme o Zoom Aumenta**: números no HUD com 2 casas decimais a partir de `200%` de zoom ou no modo `0.25×`, e snap automático desligado acima de `350%` para não puxar sua mão.
- Versão sincronizada para **`v1.0.6`** em `package.json`, `desktop/package.json`, `index.html`, `README.md`, `CHANGELOG.md` e cache do Service Worker (`toonforge-cache-v25`).

### Corrigido
- **Esticamento e Arraste Sem Travar e Pular**: removida a zona morta das alças de esticar/girar, compensado o deslocamento de toque fora do centro da alça e reancorado o início do movimento ao cruzar o limite de toque.
- **Salvamento no Android APK Corrigido**: corrigido o cache de erro ao criar pastas, adicionada tentativa automática com data/hora se houver conflito de arquivo antigo em `Documents/Toon Forge/`, adicionados fallbacks `EXTERNAL`/`DATA` + `requestLegacyExternalStorage` e eliminado o link morto de download no WebView.

### Como baixar e instalar
- **Android**: baixe **`ToonForge-v1.0.6-debug.apk`**, permita instalar apps de fontes desconhecidas se solicitado e abra o arquivo.
- **Windows**: baixe **`ToonForge-v1.0.6-Setup.exe`** (instalador) ou **`ToonForge-v1.0.6-Portable.exe`** (executa direto, sem instalar).
- **Linux**: baixe **`ToonForge-v1.0.6-Linux-x64.AppImage`**, dê permissão de execução (`chmod +x`) e abra.

See [CHANGELOG.md](./CHANGELOG.md) for full historical details.

---

**Credits / Créditos:** **Vamp** (Original project) · **Cadu** (Fork)
