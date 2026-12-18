# Toon Forge v1.0.4

Major polish update adding **exact-extension binary protection** for `.forge`, `.toonblush`, `.tooneraser`, and `.forgegrad` files (preventing Android APK renames to `.json`), **robust folder group transforms** (moving all child images together), and **removal of canvas tap-on-image auto-selection** for smooth, uninterrupted animation work.

---

## What's New in v1.0.4 (English)

### Exact-Extension Binary Protection (`.forge`, `.toonblush`, `.tooneraser`, `.forgegrad`)
- Forced `application/octet-stream` MIME type on downloads, exports, and Capacitor file saves for all custom project, brush, and gradient formats. Android WebView and system download managers will no longer silently rename `.forge` project backups or custom brushes to `.json`.

### Robust Folder Group Transforms
- Moving, scaling, rotating, or flipping a folder now instantly and correctly transforms all child layers and PNGs inside it together around the folder's visual center, with fully fixed reset and serialization support.

### Uninterrupted Animation Workflow
- Removed canvas tap-on-image auto-layer-switching. Tapping or dragging on canvas items no longer steals your selection, ensuring clean, precise frame-by-frame animation without accidental jumps.

### Android APK Installation
1. Download **`ToonForge-v1.0.4-debug.apk`** from **Assets** below.
2. Enable **Install unknown apps** if prompted and open the APK.

See [CHANGELOG.md](./CHANGELOG.md) for full details.

---

## Novidades na v1.0.4 (Português - BR)

### Proteção de Extensão Exata para Arquivos `.forge`, `.toonblush`, `.tooneraser` e `.forgegrad`
- Forçado o tipo MIME `application/octet-stream` em salvamentos, exportações e gravações do Capacitor para todos os formatos personalizados do app. O Android WebView e o gerenciador de downloads do sistema não vão mais renomear silenciosamente backups `.forge` ou pincéis personalizados para `.json`.

### Transformação Robusta em Grupo de Pastas
- Mover, escalar, rotacionar ou espelhar uma pasta agora transforma automática e simultaneamente todas as camadas e PNGs filhos dentro dela juntos ao redor do centro visual da pasta, com suporte corrigido a reset e serialização.

### Fluxo de Animação sem Interrupções
- Removida a seleção automática de camada ao tocar em imagens no canvas. Tocar ou arrastar nos elementos da tela não altera mais a camada selecionada por engano, garantindo um fluxo de animação frame a frame limpo e sem sustos.

### Como instalar o APK no Android
1. Baixe **`ToonForge-v1.0.4-debug.apk`** em **Assets** abaixo.
2. Permita instalar apps de fontes desconhecidas se solicitado e abra o APK.

Veja o histórico completo em [CHANGELOG.md](./CHANGELOG.md).

---

## What's New Since v1.0.2 (English)

### 3-Tab Transform Studio (Translate/Scale, Perspective & Mesh Form)
- Accessible from the selection bar and layer menu (**`Transform (Perspective / Mesh)`**):
  - **Translate Scale**: interactive move, corner scale, 2-decimal rotation handle, Flip H/V, and Reset.
  - **Perspective Form**: 4 draggable corner handles & 4 edge midpoints on canvas, true projective homography toggle, **`Repeat`** (`Off` / `Inner` / `Horizon` / `Full`), **`Repeat X/Y`**, **`Phase X/Y`**, **`Interpolation`**, and **`Target`** (`Current Layer` / `Canvas`).
  - **Mesh Form**: draggable `(divX+1) × (divY+1)` mesh nodes with smooth Catmull-Rom deformation, **`Draw Order`** (`1–4`), **`X/Y Divisions`** (`1–6`), **`Smoothness`** (`0–100%`), **`Repeat`**, **`Interpolation`**, and **`Target`**.
- Added structured **`com.karmazone.toonforge`** Android Data subfolders (`fonts/`, `brushes/`, `gradients/`, `projects/`) for automatic backup & restore of custom fonts, brushes, gradients, and projects.

### Special Pen (8 Tools & Gradation Editor Pro)
- New **Special Pen** tool in the dock with 8 specialized tools: **Liquify Pen** (5 modes: `Push`, `Pinch`, `Expand`, `Swirl`, `Restore`), **Lasso Fill** (`Overlap` / `Saturate` / `Exclude` + Anti-aliasing), **Lasso Eraser**, **Clone Stamp (Relative / Fixed / Move)** (tip pattern, spacing, pattern angle, copy scale/angle, reference layer), **Parallel Gradation Pen**, and **Concentric Gradation Pen**.
- **Gradation Editor Pro**: preset picker (`Basic` / `Favorites`, 10 built-in presets, save/delete favorites), **Interpolation Curve** popover (`Linear` / `Bezier` / `Step`), **4 Extend methods** (`Clamp` / `Repeat` / `Reflect` / `None`), **`.forgegrad` import/export**, draggable diamond color stops, **Draw mode** (`Add` / `Overwrite`), and pinned **Midpoint** / **Contrast** sliders.

### Paint Bucket Pro & 6-Tab Live Text Studio (with Custom Fonts)
- **Paint Bucket (`Lata de Tinta`)** sheet: `Opacity`/`Color` boundary, `Strength`, `Expansion` (`0.0–6.0 px`), `Gap recognition`, `Unpainted recognition`, `Continuous fill`, `Under line`, and `Reference layer` (`Current Layer` / `Canvas`).
- **6-Tab Live Text Studio**: floating bottom editor (`Text`, `Size`, `Style`, `Background`, `Spacing`, `Order`) with live draggable preview, vertical/horizontal text, stroke & border box, background padding, letter spacing & line height, and **real `.ttf` / `.otf` / `.woff` / `.woff2` font imports** stored offline in **IndexedDB** (plus Favorites).

### Canvas Menu (`Tela`)
- Accessible from the **`⋯` More menu**, Settings, and canvas size badge: **Change Canvas Size** (with 9-point anchor grid), **Crop** (tight to visible content), **Resize / DPI**, **Color Mode** (`Normal` / `Grayscale` / `Sepia`), **Rotate Left 90°**, **Rotate Right 90°**, **Flip Horizontal**, and **Flip Vertical**.

### Direct Lasso Auto-Cut & Selection Tools
- Works directly on PNG layers (in-place rasterization with undo support — no extra unwanted layers).
- **`Freehand`**, **`Rect`**, **`Ellipse`**, and **`Magic Wand`** (with tolerance slider), **`+1px` / `−1px`** expand/contract, **`Cut / Copy / Paste / Flip H / Flip V / 90°`**.
- **`Auto-cut`** (enabled by default) immediately lifts your cutout with a crisp blue bounding box, white-ringed corner scale dots, and a dark circular rotation knob.

### Clean Fullscreen Playback
- Pressing Play hides **all** HUD panels/bars, centers the canvas, shows only **`"Tap to stop animation"`**, and returns to the exact starting frame and zoom/pan when stopped.

### Movable Folders, Isolated Child Movement & Frame Mode
- Every folder moves, scales, rotates (fixed center pivot), and flips all PNGs/layers inside together.
- Selecting and dragging a single child PNG inside a folder now moves **only** that selected layer cleanly.
- True independent **Frame Mode** (editing one frame never alters other frames).
- Exact 2-decimal rotation precision (e.g., **`3.60°`**, **`5.89°`**) everywhere.

### Defaults, Stability & Storage
- Standardized **first-launch default settings** (`Frame Mode`, `Drawing Mode`, dark theme, click SFX on, music off) and updated **Reset default settings** in Settings.
- Major Android WebView RAM & crash relief, `com.karmazone.toonforge` app ID, and **`Documents/Toon Forge/Projects`** + **`Documents/Toon Forge/Films`** folders.

### Android APK Installation
1. Download **`ToonForge-v1.0.3-debug.apk`** from **Assets** below.
2. Enable **Install unknown apps** if prompted and open the APK.

See [CHANGELOG.md](./CHANGELOG.md) for full details.

---

## Novidades desde a v1.0.2 (Português - BR)

### Estúdio de Transformação em 3 Abas (Transladar Escala, Perspectiva e Rede)
- Acessível na barra de seleção e no menu da camada (**`Transformar (Perspectiva / Rede)`**):
  - **Transladar Escala**: mover, escalar pelos cantos, rotacionar com precisão de 2 casas decimais, Inverter H/V e Reset.
  - **Forma de Perspectiva**: 4 alças nos cantos e 4 pontos médios nas arestas direto na tela, botão **`Perspectiva`** (homografia real), **`Repetir`** (`Desligado` / `Interior` / `Horizonte` / `Completo`), **`Repetir X/Y`**, **`Fase X/Y`**, **`Interpolação`** e **`Alvo`** (`Layer Atual` / `Tela`).
  - **Forma de Rede**: malha interativa `(divX+1) × (divY+1)` com curvas suaves Catmull-Rom, **`Ordem de Desenho`** (`1–4`), **`Divisão X/Y`** (`1–6`), **`Suavidade`** (`0–100%`), **`Repetir`**, **`Interpolação`** e **`Alvo`**.
- Criada estrutura organizada na pasta **`com.karmazone.toonforge`** (`fonts/`, `brushes/`, `gradients/`, `projects/`) no Android para salvar e restaurar automaticamente fontes importadas, pincéis, gradientes `.forgegrad` e backups de projetos.

### Caneta Especial (8 Ferramentas + Editor de Gradação Pro)
- Nova **Caneta Especial** na barra de ferramentas com 8 ferramentas especializadas: **Caneta de Dissolver** (5 modos: `Empurrar`, `Contrair`, `Expandir`, `Torcer`, `Restaurar`), **Preenchimento Laço** (`Sobreposição` / `Saturação` / `Exclusão` + Anti-aliasing), **Borracha Laço**, **Caneta de Cópia (Relativo / Fixo / Mover)** (ponta, espaçamento, ângulo do padrão, escala/ângulo da cópia e layer de referência), **Caneta de Gradação Paralela** e **Caneta de Gradação Concêntrica**.
- **Editor de Gradação Pro**: seletor de predefinições (`Básico` / `Favoritos` com 10 gradientes prontos, salvar e remover favoritos), curva de interpolação (`Linear` / `Bézier` / `Degrau`), **4 Métodos de Extensão** (`Fixar` / `Repetir` / `Refletir` / `Nenhum`), **importação/exportação `.forgegrad`**, pontos losango arrastáveis e controles de **Meio** / **Contraste**.

### Lata de Tinta Avançada e Estúdio de Texto em 6 Abas (com Fontes)
- **Lata de Tinta** com painel de configurações: limite por `Opacidade` ou `Cor`, `Força`, `Expansão` (`0.0–6.0 px`), `Reconhecimento de Espaços`, `Reconhecimento de Falta de Pintura`, `Preenchimento Contínuo`, `Sob a Linha` e `Layer de Referência` (`Layer Atual` / `Tela`).
- **Estúdio de Texto em 6 Abas** (`Texto`, `Tamanho`, `Estilo`, `Fundo`, `Espaçamento`, `Ordem`) com pré-visualização ao vivo arrastável na tela, texto horizontal/vertical, traço e borda, fundo com margem H/V, espaçamento entre letras/altura de linha e **importação real de fontes `.ttf` / `.otf` / `.woff` / `.woff2`** salvas offline no **IndexedDB** (leve, sem lotar o app!).

### Menu Tela (`Canvas`)
- Grade 3×3 acessível pelo menu **`⋯`**, **Configurações** e pelo botão de tamanho da tela: **Alterar Tamanho da Tela** (com grade de 9 pontos de ancoragem), **Aparar**, **Redimensionar / DPI**, **Modo de Cor** (`Normal` / `Escala de cinza` / `Sépia`), **Rodar para a Esquerda (90°)**, **Rodar para a Direita (90°)**, **Inverter Horizontal** e **Inverter Vertical**.

### Laço com Auto-Corte Direto e Ferramentas de Seleção
- Funciona direto em camadas PNG (rasteriza a própria camada selecionada com Desfazer, sem criar camadas extras).
- Formas **Laço Livre**, **Retângulo**, **Elipse** e **Varinha Mágica** (com controle de tolerância), **+1px / −1px** expandir/contrair, **Recortar / Copiar / Colar / Espelhar H / Espelhar V / 90°**.
- **Auto-corte** ativado por padrão: ao fechar a seleção sobre um símbolo/PNG, o recorte já aparece solto com caixa azul, bolinhas brancas/azuis de escala e pino preto de rotação.

### Reprodução Limpa em Tela Cheia
- Ao apertar Play, **todo o HUD some**, a tela é centralizada e aparece apenas **"Aperte para parar a animação"**. Ao parar, volta exatamente para o frame e o zoom em que você estava antes.

### Pastas Móveis, Movimento Isolado e Modo Frame Independente
- Toda pasta move, escala, rotaciona (pivô central corrigido) e espelha todos os PNGs/camadas dentro dela juntos.
- Entrar em uma pasta e selecionar um PNG filho move **apenas** aquela camada selecionada.
- **Modo Frame** totalmente independente (editar um quadro não altera os outros).
- Rotação com **decimais exatos** (ex.: **`3.60°`**, **`5.89°`**) em todos os controles.

### Configurações Padrão, Estabilidade e Pastas
- **Modo padrão inicial** revisado e botão **Restaurar configurações padrão** nas Configurações.
- Otimização pesada de memória RAM e fim dos fechamentos/lags no Android, ID **`com.karmazone.toonforge`** e pastas **`Documentos/Toon Forge/Projects`** e **`Documentos/Toon Forge/Films`**.

### Como instalar o APK no Android
1. Baixe **`ToonForge-v1.0.3-debug.apk`** em **Assets** abaixo.
2. Permita instalar apps de fontes desconhecidas se solicitado e abra o APK.

Veja o histórico completo em [CHANGELOG.md](./CHANGELOG.md).

---

**Credits / Créditos:** **Vamp** (Original project) · **Cadu** (Fork)
