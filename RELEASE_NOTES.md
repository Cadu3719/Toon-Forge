# Toon Forge v1.0.1

Major studio upgrade and performance overhaul — faster on mobile, packed with deeper drawing, keyframe, and animation tools, and no longer creating layers without your consent.

---

## What's New (English)

### Performance & Layer Control
- **Much faster & smoother (especially on mobile)**: cached stage transforms and backgrounds to cut layout reflows, coalesced preview/drag rendering onto animation frames, optimized brush stamping, lazily cached brush previews and layer thumbnails, lighter onion-skin and live FX buffers, capped overlay DPR, and reduced heavy blur/background effects on touch devices and in Performance Mode.
- **No more automatic layer creation**: tapping the canvas with drawing tools no longer silently adds a layer or unhides a hidden one — a quick toast notifies you instead while keeping pinch, pan, and undo gestures smooth.
- **Cleaner Parts import**: importing images into **Parts** no longer auto-places them on an empty stage (explicit add-layer, drag-and-drop, and paste still do).

### Brush & Eraser Studio
- Expanded to **29 brush presets**, **8 eraser presets**, **21 built-in tip shapes**, and **10 built-in textures**, plus **custom PNG tip and texture uploads**.
- Added **dual brush**, specialized types (`bristle`, `oil`, `watercolor`, `neon`, `marker`, `smudge`, `pixel`), stroke blend modes, tip invert/flip/random-flip, `Linear`/`Smooth`/`Sharp` fade shapes, pressure/velocity/tilt dynamics, and **Real-time**, **Lazy Rope**, and **After** stabilizer modes.
- **Export & import custom brushes and erasers** as `.toonblush` and `.tooneraser` files, with search, favorites, history, duplicate, and rename.

### Layers, Parts & Animation Groups
- Upgraded **ibisPaint-style organization** in both **Layers** and **Parts** (collapsible folders, live layer & folder thumbnails, clipping masks, selection-from-opacity, background quick switches, quick-action strip, blend modes, and opacity controls).
- Added **alpha lock** (paint strictly inside existing pixels) and **full layer lock**.
- Added **ToonSquid-style animation groups** with animated position/opacity keyframes and stage bounds.

### Keyframe Studio & Timeline
- New **Keyframe Studio** dock with **18 built-in vector shapes**, **Edit Points** vertex/Bezier editor, **border & shadow** controls, **54 effects** across **11 categories**, **16 motion presets**, **cubic Bezier & spring** curve editor, and **null objects** / parenting.
- New **Adobe Animate–inspired tools**: guide layers (excluded from export), outline mode, layer in/out frame ranges, blank keyframes (`F7`), hold/keyframe shortcuts (`F5`/`F6`), Edit Multiple Frames (EMF), playback loop range, and enhanced onion skin (outline-only, keyframes-only, custom colors).

### Export Quality & Mobile Gestures
- Higher-quality exports across MP4, WebM, GIF, PNG sequence (ZIP), Texture Atlas, and Sprite Sheet, with **Video quality** presets (`Standard`, `High`, `Ultra`, `Max`), resolution up to **`Max (4x)`**, and a **GIF dithering** toggle.
- Mobile touch gestures: **2-finger tap** (undo), **3-finger tap** (redo), **4-finger tap** (zen/fullscreen), **3-finger swipe down** (quick actions), **2-finger twist** to rotate canvas (with 90° snap), **double-tap empty canvas** (fit / 200% zoom), **long-press eyedropper**, and **stylus-only drawing** toggle.

### Build & Bug Fixes
- Fixed the GitHub Actions Android APK workflow (Node.js 22, removed failing npm lockfile cache, synced Android `versionName`/`versionCode` to `1.0.1` / `10001`, and added automated GitHub Release publishing).
- Displayed `v1.0.1` in Settings → Credits and the Hub drawer footer, bumped the offline cache, and resolved multiple stability and gesture bugs.

### Android APK Installation
1. Download **`ToonForge-v1.0.1-debug.apk`** from the **Assets** section below.
2. Enable **Install unknown apps** for your browser or file manager if prompted, then open the APK.
3. **Upgrading from v1.0.0?** Because GitHub Actions signs each debug APK with a temporary debug key, Android may block installing directly over v1.0.0. **Export your projects as `.forge` files first** (they are saved inside `Documents/Toon Forge Projetos/Projects`), uninstall the older APK, then install v1.0.1.

See [CHANGELOG.md](./CHANGELOG.md) for the full list of changes.

---

## Novidades (Português - BR)

### Desempenho e Controle de Camadas
- **Muito mais rápido e fluido (especialmente no celular)**: cache de transformações e fundos do palco para reduzir travamentos, renderização de prévia e arraste agrupada por frame, carimbo de pincel otimizado, prévias de pincéis e miniaturas carregadas sob demanda, buffers mais leves para papel cebola e efeitos ao vivo, limite de DPR nos overlays e redução de desfoque/animações pesadas em telas sensíveis ao toque e no Modo Desempenho.
- **Sem criação automática de camadas**: tocar na tela com ferramentas de desenho não cria mais uma camada sozinho nem reexibe camadas ocultas — um aviso rápido aparece sem atrapalhar gestos de pinça, arraste ou desfazer.
- **Importação em Partes mais limpa**: importar imagens no painel **Partes** não as coloca mais automaticamente no palco vazio (adicionar camada manualmente, arrastar e soltar ou colar continuam funcionando normalmente).

### Estúdio de Pincéis e Borrachas
- Expandido para **29 pincéis prontos**, **8 borrachas prontas**, **21 pontas** e **10 texturas**, além de **envio de pontas e texturas PNG personalizadas**.
- Novos recursos: **pincel duplo**, tipos especializados (`bristle`, `oil`, `watercolor`, `neon`, `marker`, `smudge`, `pixel`), modos de mesclagem do traço, inverter/espelhar ponta (inclusive aleatório), formas de esmaecimento (`Linear`, `Smooth`, `Sharp`), dinâmica de pressão/velocidade/inclinação e estabilizador nos modos **Tempo real**, **Corda lenta (Lazy Rope)** e **Pós-traço (After)**.
- **Importar e exportar pincéis e borrachas personalizados** em arquivos **`.toonblush`** e **`.tooneraser`**, com busca, favoritos, histórico, duplicar e renomear.

### Camadas, Partes e Grupos de Animação
- Nova organização **no estilo ibisPaint em Camadas e também em Partes** (pastas retráteis, miniaturas ao vivo de camadas e pastas, máscara de recorte, seleção pela opacidade, atalhos rápidos de fundo, barra de ações rápidas, modos de mesclagem e opacidade).
- **Trava de alfa (Alpha Lock)** para pintar apenas dentro do que já existe na camada, e **bloqueio completo de camada**.
- **Grupos de animação no estilo ToonSquid** com keyframes de posição/opacidade e limites no palco.

### Modo Keyframe e Linha do Tempo
- Novo **Estúdio Keyframe** com **18 formas vetoriais**, editor **Editar Pontos** (vértices/Bézier), **borda e sombra**, **54 efeitos** em **11 categorias**, **16 predefinições de movimento**, editor de curvas **Bézier cúbica e mola (spring)**, e **objetos nulos** / parentesco.
- Novas ferramentas **inspiradas no Adobe Animate**: camadas-guia (não aparecem na exportação), modo contorno (outline), intervalo de entrada/saída por camada, keyframes em branco (`F7`), atalhos de quadro/keyframe (`F5`/`F6`), Editar Múltiplos Quadros (EMF), intervalo de loop na reprodução e papel cebola aprimorado (apenas contorno, apenas keyframes e cores personalizadas).

### Qualidade de Exportação e Gestos no Mobile
- Maior qualidade em MP4, WebM, GIF, sequência PNG (ZIP), Texture Atlas e Sprite Sheet, com seletor de **Qualidade de vídeo** (`Standard`, `High`, `Ultra`, `Max`), resolução até **`Max (4x)`** e opção de **pontilhamento (dithering) no GIF**.
- Gestos no toque: **2 dedos** (desfazer), **3 dedos** (refazer), **4 dedos** (modo zen/tela cheia), **deslizar 3 dedos para baixo** (ações rápidas), **girar com 2 dedos** (com encaixe em 90°), **toque duplo fora da arte** (ajustar / 200%), **pressionar e segurar** (conta-gotas) e modo **apenas caneta (stylus)**.

### Build e Correções
- Workflow do Android APK no GitHub Actions corrigido (Node.js 22, remoção do cache de `package-lock.json` que quebrava o build, sincronização automática de `versionName`/`versionCode` para `1.0.1` / `10001` e publicação automática da Release).
- Versão `v1.0.1` exibida em Configurações → Créditos e no rodapé do menu lateral, cache offline atualizado e diversas correções de estabilidade e gestos.

### Como instalar o APK no Android
1. Baixe o arquivo **`ToonForge-v1.0.1-debug.apk`** na seção **Assets** abaixo.
2. Permita a instalação de apps de fontes desconhecidas se o Android solicitar e abra o APK.
3. **Atualizando da v1.0.0?** Como o GitHub Actions assina cada APK de debug com uma chave temporária, o Android pode impedir a instalação por cima da v1.0.0. **Exporte seus projetos em `.forge` antes** (eles ficam em `Documentos/Toon Forge Projetos/Projects`), desinstale o APK antigo e instale a v1.0.1.

Veja a lista completa em [CHANGELOG.md](./CHANGELOG.md).

---

**Credits / Créditos:** **Vamp** (Original project) · **Cadu** (Fork)
