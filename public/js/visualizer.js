/* Toon Forge — Visualizer Mode (Keyframe Mode-Matched Studio)
   Zero emojis — 100% crisp SVG symbols. Unobstructed full-stage canvas by default.
   Collapsible Keyframe-style tabbed dock (#kf-dock aesthetic), full animated Cenário tab,
   54 visualizers, 54 effects, 54 animations, 36 fonts, multi-track audio & playlist timeline.
   Version v1.1.1-bugfix — Updated 2026-12-30 */
(() => {
  'use strict';

  const E = () => window.TFVisEngine;
  const C = () => window.TFVisCatalog;
  const X = () => window.TFVisExport;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const uid = p => `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const _esc = s => (typeof window.esc === 'function'
    ? window.esc(s)
    : String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])));

  // ---- Pure SVG Line Symbol Library (Zero emojis anywhere in the UI) ----
  const SYM = {
    back: 'M15 18l-6-6 6-6',
    undo: 'M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11',
    redo: 'M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13',
    save: 'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8',
    folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z',
    folderPlus: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zM12 10v6M9 13h6',
    upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
    download: 'M12 4v12M7 11l5 5 5-5M4 20h16',
    play: 'M6 4l14 8-14 8V4z',
    pause: 'M6 4h4v16H6zM14 4h4v16h-4z',
    skipBack: 'M19 20L9 12l10-8v16zM5 19V5',
    skipFwd: 'M5 4l10 8-10 8V4zM19 5v14',
    repeat: 'M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
    music: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    layers: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
    sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
    sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 17l.9 2.1L22 20l-2.1.9L19 23l-.9-2.1L16 20l2.1-.9L19 17z',
    scenery: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zM3 17l5-5 4 4 4-6 5 7M8.5 8.5a1.5 1.5 0 1 0 0-.01',
    diamond: 'M12 3l9 9-9 9-9-9 9-9z',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    type: 'M4 7V4h16v3M9 20h6M12 4v16',
    image: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zM8.5 8.5a1.5 1.5 0 1 0 0-.01M21 15l-5-5L5 21',
    eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    eyeOff: 'M17.94 17.94A10.1 10.1 0 0 1 12 20C5 20 1 12 1 12a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22',
    lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
    unlock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.6-1.6',
    copy: 'M9 9h10v10H9zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
    trash: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6',
    x: 'M18 6L6 18M6 6l12 12',
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
    up: 'M18 15l-6-6-6 6',
    down: 'M6 9l6 6 6-6',
    left: 'M15 18l-6-6 6-6',
    right: 'M9 18l6-6-6-6',
    swap: 'M17 3l4 4-4 4M21 7H7M7 21l-4-4 4-4M3 17h14',
    alignX: 'M12 3v18M6 7h12v4H6zM8 13h8v4H8z',
    alignY: 'M3 12h18M7 6h4v12H7zM13 8h4v8h-4z',
    alignC: 'M12 3v18M3 12h18M7 7h10v10H7z',
    dist: 'M4 4v16M20 4v16M9 8h6v8H9z',
    pan: 'M12 2v20M2 12h20M12 2l-3 3M12 2l3 3M12 22l-3-3M12 22l3-3M2 12l3-3M2 12l3 3M22 12l-3-3M22 12l-3 3',
    guides: 'M4 4h16v16H4zM12 4v16M4 12h16',
    split: 'M12 3v18M4 8h5v8H4zM15 8h5v8h-5z',
    marker: 'M5 3v18M5 4h12l-3 4 3 4H5',
    snap: 'M4 11V7a8 8 0 0 1 16 0v4M4 11h4v5H4zM16 11h4v5h-4z',
    zap: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
    star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z',
    flipH: 'M12 3v18M7 7l-4 5 4 5V7zM17 7l4 5-4 5V7z',
    flipV: 'M3 12h18M7 7l5-4 5 4H7zM7 17l5 4 5-4H7z',
    expand: 'M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7',
    shrink: 'M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7',
    dockBottom: 'M3 4h18v16H3zM3 14h18',
    dockRight: 'M3 4h18v16H3zM14 4v16',
    timeline: 'M3 6h10M3 12h18M3 18h14M16 6h5',
    brush: 'M16.5 3.5a2.1 2.1 0 0 1 3 3L10 16l-4 1 1-4 9.5-9.5zM3 20c2-1.5 4.5-1.5 6.5 0',
    shapes: 'M7 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM13 13h8v8h-8zM17 3l4 7h-8z',
    search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35',
    grip: 'M8 5h2v2H8zM14 5h2v2h-2zM8 11h2v2H8zM14 11h2v2h-2zM8 17h2v2H8zM14 17h2v2h-2z',
    fit: 'M4 5v14M20 5v14M7 12h10M10 9l-3 3 3 3M14 9l3 3-3 3',
    clipboard: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5h6',
    boom: 'M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.2 16.2l2.9 2.9M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.2 7.8l2.9-2.9M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    screenFx: 'M4 5h16v14H4zM8 9l3 3-3 3M13 15h3',
    flash: 'M13 2L4 14h7l-1 8 10-12h-7l0-8z',
    blend: 'M4 8h10v10H4zM10 6h10v10H10z',
    check: 'M20 6L9 17l-5-5',
    volume: 'M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12',
    fade: 'M4 18L20 6M4 18h16',
    video: 'M2 7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7zM17 10l5-3v10l-5-3v-4z',
    crop: 'M6 2v14a2 2 0 0 0 2 2h14M2 6h14a2 2 0 0 1 2 2v14',
    cutout: 'M12 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM5 20a7 7 0 0 1 14 0M3 4h3M18 4h3M3 20h3M18 20h3',
    speed: 'M12 14l4-4M12 2a10 10 0 1 0 10 10h-2a8 8 0 1 1-8-8V2zM19 4l2 2',
    adjust: 'M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    mask: 'M3 4h18v16H3zM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z',
    freeze: 'M12 2v20M2 12h20M5.5 5.5l13 13M18.5 5.5l-13 13',
    ratio: 'M3 5h18v14H3zM7 9h4v6H7zM14 9h3v3h-3z',
    voice: 'M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3zM19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8',
    audioExtract: 'M4 14v-4M8 17V7M12 20V4M16 16V8M20 14v-4',
    replace: 'M17 3h4v4M21 3l-7 7M7 21H3v-4M3 21l7-7',
    rotL: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5',
    rotR: 'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',
    rippleDel: 'M3 6h12M7 6V4h6v2M14 6l-1 14H5L4 6M19 10l-3 3 3 3M22 13h-6',
    cover: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zM7 9h10v6H7z',
    contain: 'M3 5h18v14H3zM7 7v10M17 7v10',
  };
  const FILLED = new Set(['play', 'pause']);
  const ic = (name, cls = '') => {
    const d = SYM[name] || SYM.diamond;
    const isFill = FILLED.has(name);
    const fillAttr = isFill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
    return `<svg class="ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" ${fillAttr} aria-hidden="true"><path d="${d}"/></svg>`;
  };
  const icStar = on => `<svg class="ic" viewBox="0 0 24 24" ${on ? 'fill="currentColor" stroke="currentColor"' : 'fill="none" stroke="currentColor"'} stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${SYM.star}"/></svg>`;

  // ---- Localization (PT-BR / ES / EN) ----
  const I18N = {
    'Scenery': ['Cenário', 'Escenario'],
    'Properties': ['Props', 'Props'],
    'Effects': ['Efeitos', 'Efectos'],
    'Events': ['Eventos', 'Eventos'],
    'Library': ['Biblioteca', 'Biblioteca'],
    'Fonts': ['Fontes', 'Fuentes'],
    'Layers': ['Camadas', 'Capas'],
    'Inspector': ['Inspetor', 'Inspector'],
    'Timeline': ['Timeline', 'Línea'],
    'Visualizers': ['Visualizers', 'Visualizadores'],
    'Animations': ['Animações', 'Animaciones'],
    'Shapes': ['Formas', 'Formas'],
    'Presets': ['Presets', 'Preajustes'],
    'Keyframes': ['Keyframes', 'Keyframes'],
    'Audio Mapping': ['Audio Mapping', 'Mapeo Audio'],
    'Transform': ['Transformação', 'Transformación'],
    'Position X': ['Posição X', 'Posición X'],
    'Position Y': ['Posição Y', 'Posición Y'],
    'Scale X': ['Escala X', 'Escala X'],
    'Scale Y': ['Escala Y', 'Escala Y'],
    'Rotation': ['Rotação', 'Rotación'],
    'Skew X': ['Inclinação X', 'Inclinación X'],
    'Skew Y': ['Inclinação Y', 'Inclinación Y'],
    'Anchor X': ['Âncora X', 'Ancla X'],
    'Anchor Y': ['Âncora Y', 'Ancla Y'],
    'Opacity': ['Opacidade', 'Opacidad'],
    'Blend Mode': ['Blend Mode', 'Modo Fusión'],
    'Mask Layer': ['Máscara', 'Máscara'],
    'Parent Group': ['Grupo', 'Grupo'],
    'None': ['Nenhum', 'Ninguno'],
    'Start (s)': ['Início (s)', 'Inicio (s)'],
    'End (s)': ['Fim (s)', 'Fin (s)'],
    'Audio Source': ['Fonte de Áudio', 'Fuente Audio'],
    'Master Mix': ['Mistura Geral', 'Mezcla General'],
    'Replace Element': ['Substituir', 'Reemplazar'],
    'From Canvas': ['Da Tela', 'Del Lienzo'],
    'Upload PNG': ['Enviar PNG', 'Subir PNG'],
    'Upload BG': ['Enviar Imagem / GIF', 'Subir Imagen / GIF'],
    'Import Font': ['Importar Fonte', 'Importar Fuente'],
    'Add Effect': ['Adicionar Efeito', 'Añadir Efecto'],
    'Layer Stack': ['Camada', 'Capa'],
    'Global FX': ['Global', 'Global'],
    'Curve': ['Curva', 'Curva'],
    'Add Keyframe': ['+ Keyframe', '+ Keyframe'],
    'Add Mapping': ['+ Vincular Áudio', '+ Vincular Audio'],
    'Sensitivity': ['Sensibilidade', 'Sensibilidad'],
    'Smoothing': ['Suavização', 'Suavizado'],
    'Min': ['Mín', 'Mín'],
    'Max': ['Máx', 'Máx'],
    'Mode': ['Modo', 'Modo'],
    'Add Audio': ['Áudio', 'Audio'],
    'Add Group': ['Grupo', 'Grupo'],
    'Add Marker': ['Marcador', 'Marcador'],
    'Split': ['Dividir', 'Dividir'],
    'Snap': ['Encaixe', 'Ajuste'],
    'Quality': ['Qualidade', 'Calidad'],
    'Low': ['Baixa', 'Baja'],
    'Medium': ['Média', 'Media'],
    'High': ['Alta', 'Alta'],
    'Original': ['Original', 'Original'],
    'Perf Mode': ['Desempenho', 'Rendimiento'],
    'Export': ['Exportar', 'Exportar'],
    'Export Studio': ['Exportar Projeto', 'Exportar Proyecto'],
    'Format': ['Formato', 'Formato'],
    'Resolution': ['Resolução', 'Resolución'],
    'Range': ['Intervalo', 'Rango'],
    'Full': ['Completo', 'Completo'],
    'Custom': ['Personalizado', 'Personalizado'],
    'Audio Bitrate': ['Qualidade Áudio', 'Calidad Audio'],
    'Start Export': ['Iniciar Exportação', 'Iniciar Exportación'],
    'Cancel': ['Cancelar', 'Cancelar'],
    'Close': ['Fechar', 'Cerrar'],
    'Elapsed': ['Decorrido', 'Transcurrido'],
    'Remaining': ['Restante', 'Restante'],
    'Rendering': ['Renderizando', 'Renderizando'],
    'Building Palette': ['Criando paleta', 'Creando paleta'],
    'Encoding GIF': ['Codificando GIF', 'Codificando GIF'],
    'Mixing Audio': ['Mixando faixas', 'Mezclando pistas'],
    'Done!': ['Concluído', 'Listo'],
    'Search fonts...': ['Buscar fontes...', 'Buscar fuentes...'],
    'Favorites': ['Favoritas', 'Favoritas'],
    'Distribute': ['Distribuir', 'Distribuir'],
    'Duplicate': ['Duplicar', 'Duplicar'],
    'Delete': ['Excluir', 'Eliminar'],
    'Auto-saved': ['Salvo', 'Guardado'],
    'Saved!': ['Salvo', 'Guardado'],
    'Recovered unsaved session': ['Sessão anterior recuperada', 'Sesión recuperada'],
    'Select a layer to edit': ['Selecione uma camada no palco ou em Camadas', 'Selecciona una capa'],
    'Keyframe added': ['Keyframe adicionado', 'Keyframe añadido'],
    'Replaced keeping settings': ['Substituído mantendo ajustes', 'Reemplazado'],
    'No drawing on canvas': ['Nenhum desenho encontrado na tela', 'Sin dibujo en el lienzo'],
    'Canvas imported!': ['Desenho importado da tela', 'Lienzo importado'],
    'Animation applied': ['Animação aplicada', 'Animación aplicada'],
    'Audio added': ['Áudio adicionado', 'Audio añadido'],
    'Color 1': ['Cor 1', 'Color 1'],
    'Color 2': ['Cor 2', 'Color 2'],
    'Color 3': ['Cor 3', 'Color 3'],
    'Count': ['Quantidade', 'Cantidad'],
    'Thickness': ['Espessura', 'Grosor'],
    'Width': ['Largura', 'Ancho'],
    'Height': ['Altura', 'Alto'],
    'Gap': ['Espaçamento', 'Espaciado'],
    'Radius': ['Raio', 'Radio'],
    'Spin': ['Giro', 'Giro'],
    'Speed': ['Velocidade', 'Velocidad'],
    'Font Size': ['Tamanho', 'Tamaño'],
    'Outline': ['Contorno', 'Contorno'],
    'Background Box': ['Fundo do Texto', 'Fondo Texto'],
    'Uppercase': ['Maiúsculas', 'Mayúsculas'],
    'Style': ['Estilo', 'Estilo'],
    'Fill': ['Preenchido', 'Relleno'],
    'Stroke': ['Contorno', 'Trazo'],
    'Layer Color': ['Cor', 'Color'],
    'Intensity': ['Escurecer', 'Oscurecer'],
    'Angle': ['Ângulo', 'Ángulo'],
    'Size': ['Tamanho', 'Tamaño'],
    'Save .toonvisualizer': ['Salvar .toonvisualizer', 'Guardar .toonvisualizer'],
    'Open .toonvisualizer': ['Abrir .toonvisualizer', 'Abrir .toonvisualizer'],
    'Markers': ['Marcadores', 'Marcadores'],
    'Tempo': ['BPM', 'BPM'],
    'Offset': ['Ajuste', 'Ajuste'],
    'Add Text': ['Texto', 'Texto'],
    'Add Shape': ['Forma', 'Forma'],
    'Add Particles': ['Partículas', 'Partículas'],
    'Add Background': ['Cenário', 'Escenario'],
    'Add Image / PNG': ['Imagem / PNG', 'Imagen / PNG'],
    'Templates': ['Modelos', 'Plantillas'],
    'New Composition': ['Nova composição', 'Nueva composición'],
    'Video': ['Vídeo', 'Video'],
    'GIF (10s)': ['GIF (10s)', 'GIF (10s)'],
    'Audio (MP3)': ['Áudio (MP3)', 'Audio (MP3)'],
    'Frame (PNG)': ['Quadro (PNG)', 'Cuadro (PNG)'],
    'Replace Mode': ['Modo substituir ativo', 'Modo reemplazar activo'],
    'Exit Replace': ['Cancelar', 'Cancelar'],
    'Scenery Speed': ['Vel. Cenário', 'Vel. Fondo'],
    'Beat Reaction': ['Reação Batida', 'Reacción'],
    'Color Shift': ['Pulso de Cor', 'Pulso Color'],
    'Blur': ['Desfoque', 'Desenfoque'],
    'Motion': ['Movimento', 'Movimiento'],
    'Scale': ['Escala', 'Escala'],
    'Atmosphere FX': ['Atmosfera / Clima', 'Atmósfera / Clima'],
    'FX Speed': ['Vel. Clima', 'Vel. Clima'],
    'FX Color': ['Cor Clima', 'Color Clima'],
    'No audio tracks': ['Sem faixas de áudio', 'Sin pistas de audio'],
    'Fit': ['Ajustar', 'Ajustar'],
    'Master FX': ['Efeitos Globais', 'Efectos Globales'],
    'No global effects': ['Nenhum efeito global — clique para adicionar', 'Sin efectos globales'],
    'Drag to reorder': ['Arrastar para reordenar', 'Arrastrar para reordenar'],
    'Timeline zoom': ['Zoom da timeline', 'Zoom de la línea'],
    'Drop inside group': ['Soltar no grupo', 'Soltar en grupo'],
    'Gradient': ['Gradiente', 'Degradado'],
    'Radial': ['Radial', 'Radial'],
    'Aurora': ['Aurora', 'Aurora'],
    'Grid 3D': ['Grade 3D', 'Cuadrícula 3D'],
    'Starfield': ['Campo Estelar', 'Campo Estelar'],
    'Waves': ['Ondas', 'Ondas'],
    'Tunnel': ['Túnel', 'Túnel'],
    'Halftone': ['Meio-Tom', 'Semitono'],
    'Solid': ['Sólida', 'Sólida'],
    'Image/GIF': ['Imagem/GIF', 'Imagen/GIF'],
    'Blur Video': ['Desfocar Vídeo', 'Desenfocar Video'],
    'Stars': ['Estrelas', 'Estrellas'],
    'Rain': ['Chuva', 'Lluvia'],
    'Snow': ['Neve', 'Nieve'],
    'Bokeh': ['Bokeh', 'Bokeh'],
    'Embers': ['Brasas', 'Brasas'],
    'Clouds': ['Nuvens', 'Nubes'],
    'Speed Lines': ['Velocidade', 'Líneas Velocidad'],
    '3D Grid': ['Grade 3D', 'Cuadrícula 3D'],
    'Screen Bounce (BPM Beat)': ['Pulo da Tela (Bate no BPM)', 'Rebote de Pantalla (BPM)'],
    'BPM Only': ['Só BPM', 'Solo BPM'],
    'Hybrid': ['Misto', 'Mixto'],
    'Audio Only': ['Só Áudio', 'Solo Audio'],
    'Bounce strength': ['Força do pulo', 'Fuerza de rebote'],
    '3rd color': ['3ª cor', '3er color'],
    'Static': ['Estático', 'Estático'],
    'Scroll': ['Rolar', 'Desplazar'],
    'Float': ['Flutuar', 'Flotar'],
    'Zoom Pulse': ['Pulso Zoom', 'Pulso Zoom'],
    'Sway': ['Balanço', 'Balanceo'],
    'Spin': ['Girar', 'Girar'],
    'Choose an atmosphere above': ['Escolha um clima acima', 'Elige una atmósfera arriba'],
    'Bounces strictly to fixed BPM beat without audio volume.': ['Pula no ritmo fixo do BPM, sem interferência do volume do áudio.', 'Rebota al ritmo fijo de BPM sin interferencia del volumen.'],
    'Bounces purely to real audio bass and volume.': ['Pula apenas conforme o grave e volume real do áudio.', 'Rebota únicamente según los graves y volumen real del audio.'],
    'Blends BPM beat with audio bass.': ['Mistura o ritmo do BPM com o grave do áudio.', 'Mezcla el ritmo BPM con los graves del audio.'],
  };

  function _t(key) {
    const lang = (typeof window.LANG === 'string' && window.LANG) || (JSON.parse(localStorage.getItem('animcfg') || '{}').lang) || 'pt';
    if (lang === 'en') return key;
    const row = I18N[key];
    if (row && (lang === 'pt' || lang === 'es')) return lang === 'es' ? row[1] : row[0];
    return typeof window.tr === 'function' ? window.tr(key) : key;
  }

  const toastMsg = m => { if (typeof window.toast === 'function') window.toast(m); };

  function fmtTime(sec, tenths = false) {
    const s = Math.max(0, sec || 0);
    const base = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    return tenths ? `${base}.${Math.floor((s % 1) * 10)}` : base;
  }

  // ---- Storage / Favorites ----
  const STORE_KEY = 'tf_visualizers_v2';
  const FAV_FONTS_KEY = 'tf_vis_fav_fonts';
  const loadStore = () => { try { const a = JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (_) { return []; } };
  const writeStore = list => { try { localStorage.setItem(STORE_KEY, JSON.stringify(list.slice(0, 30))); } catch (_) {} };
  const getFavFonts = () => { try { return new Set(JSON.parse(localStorage.getItem(FAV_FONTS_KEY) || '[]')); } catch (_) { return new Set(); } };
  const saveFavFonts = set => { try { localStorage.setItem(FAV_FONTS_KEY, JSON.stringify(Array.from(set))); } catch (_) {} };

  // ---- Scenery Presets (10 rich animated modes + 8 ready palettes) ----
  const BG_MODES = [
    ['grad', 'Gradient'],
    ['radial', 'Radial'],
    ['aurora', 'Aurora'],
    ['grid', 'Grid 3D'],
    ['starfield', 'Starfield'],
    ['waves', 'Waves'],
    ['tunnel', 'Tunnel'],
    ['halftone', 'Halftone'],
    ['solid', 'Solid'],
    ['image', 'Image/GIF'],
    ['blur-bg', 'Blur Video'],
  ];

  const BG_FX_LIST = [
    ['none', 'None'],
    ['stars', 'Stars'],
    ['rain', 'Rain'],
    ['snow', 'Snow'],
    ['bokeh', 'Bokeh'],
    ['embers', 'Embers'],
    ['clouds', 'Clouds'],
    ['speed-lines', 'Speed Lines'],
    ['synth-grid', '3D Grid'],
  ];

  const SCENERY_PRESETS = [
    { id: 'neon_night', name: 'Noite Neon', mode: 'aurora', c1: '#070914', c2: '#22d3ee', c3: '#ff4d6d', useC3: true, bgFx: 'stars', fxColor: '#a5f3fc', fxCount: 42, bgSpeed: 1.0, dim: 8 },
    { id: 'retro_sun', name: 'Pôr do Sol', mode: 'grid', c1: '#0b0618', c2: '#ec4899', c3: '#fbbf24', useC3: true, bgFx: 'none', fxColor: '#f472b6', bgSpeed: 1.15, dim: 4 },
    { id: 'lofi_rain', name: 'Chuva Lo-Fi', mode: 'grad', c1: '#0f172a', c2: '#1e293b', c3: '#38bdf8', useC3: false, angle: 180, bgFx: 'rain', fxColor: '#93c5fd', fxCount: 68, fxSpeed: 1.4, bgSpeed: 0.7, dim: 10 },
    { id: 'gold_vinyl', name: 'Ouro Vinil', mode: 'radial', c1: '#451a03', c2: '#09070b', c3: '#f59e0b', useC3: true, bgFx: 'bokeh', fxColor: '#fde68a', fxCount: 28, bgSpeed: 0.85, dim: 6 },
    { id: 'paper_edit', name: 'Papel Claro', mode: 'grad', c1: '#f5f2eb', c2: '#e2d9c9', c3: '#fb7185', useC3: false, angle: 165, bgFx: 'none', bgSpeed: 0.5, dim: 0 },
    { id: 'deep_emerald', name: 'Esmeralda', mode: 'waves', c1: '#041214', c2: '#0f766e', c3: '#34d399', useC3: true, bgFx: 'bokeh', fxColor: '#6ee7b7', fxCount: 24, bgSpeed: 0.9, dim: 8 },
    { id: 'fire_embers', name: 'Fogo & Brasa', mode: 'radial', c1: '#7c2d12', c2: '#09050a', c3: '#f97316', useC3: true, bgFx: 'embers', fxColor: '#fb923c', fxCount: 54, fxSpeed: 1.25, bgSpeed: 1.1, dim: 8 },
    { id: 'warp_space', name: 'Viagem Warp', mode: 'starfield', c1: '#05060f', c2: '#38bdf8', c3: '#a855f7', useC3: true, bgFx: 'speed-lines', fxColor: '#c4b5fd', fxCount: 24, fxOpacity: 28, bgSpeed: 1.3, dim: 0 },
    { id: 'pure_white', name: 'Branco Liso', mode: 'solid', c1: '#ffffff', c2: '#ffffff', c3: '#ffffff', useC3: false, bgFx: 'none', bgSpeed: 0, dim: 0 },
    { id: 'pure_black', name: 'Preto Liso', mode: 'solid', c1: '#09090b', c2: '#09090b', c3: '#09090b', useC3: false, bgFx: 'none', bgSpeed: 0, dim: 0 },
    { id: 'sakura_sky', name: 'Sakura', mode: 'grad', c1: '#fff1f2', c2: '#fda4af', c3: '#fb7185', useC3: true, angle: 160, bgFx: 'snow', fxColor: '#ffe4e6', fxCount: 38, fxSpeed: 0.7, dim: 0 },
    { id: 'ocean_wave', name: 'Oceano', mode: 'waves', c1: '#082f49', c2: '#0284c7', c3: '#38bdf8', useC3: true, bgFx: 'bokeh', fxColor: '#bae6fd', fxCount: 26, bgSpeed: 1.0, dim: 6 },
    { id: 'sakura_night', name: 'Rosa Neon', mode: 'aurora', c1: '#1a0616', c2: '#ec4899', c3: '#a855f7', useC3: true, bgFx: 'bokeh', fxColor: '#f9a8d4', fxCount: 30, bgSpeed: 1.1, dim: 6 },
    { id: 'snow_mint', name: 'Neve Suave', mode: 'grad', c1: '#e0f2fe', c2: '#f0fdf4', c3: '#a7f3d0', useC3: true, angle: 180, bgFx: 'snow', fxColor: '#ffffff', fxCount: 52, fxSpeed: 0.8, dim: 0 },
    // +50 More Curated Scenery Presets
    { id: 'sc_slate_dark', name: 'Ardósia', mode: 'solid', c1: '#1e293b', c2: '#1e293b', c3: '#1e293b', useC3: false, bgFx: 'none', bgSpeed: 0, dim: 0 },
    { id: 'sc_cream', name: 'Creme', mode: 'solid', c1: '#faf6ef', c2: '#faf6ef', c3: '#faf6ef', useC3: false, bgFx: 'none', bgSpeed: 0, dim: 0 },
    { id: 'sc_crimson', name: 'Carmesim', mode: 'solid', c1: '#450a0a', c2: '#450a0a', c3: '#450a0a', useC3: false, bgFx: 'none', bgSpeed: 0, dim: 0 },
    { id: 'sc_navy', name: 'Marinho', mode: 'solid', c1: '#0f172a', c2: '#0f172a', c3: '#0f172a', useC3: false, bgFx: 'none', bgSpeed: 0, dim: 0 },
    { id: 'sc_emerald_s', name: 'Verde Escuro', mode: 'solid', c1: '#022c22', c2: '#022c22', c3: '#022c22', useC3: false, bgFx: 'none', bgSpeed: 0, dim: 0 },
    { id: 'sc_rose_soft', name: 'Rosa Pastel', mode: 'grad', c1: '#ffe4e6', c2: '#fecdd3', c3: '#fda4af', useC3: false, angle: 135, bgFx: 'none', bgSpeed: 0.4, dim: 0 },
    { id: 'sc_peach_g', name: 'Pêssego', mode: 'grad', c1: '#ffedd5', c2: '#fdba74', c3: '#fb923c', useC3: false, angle: 145, bgFx: 'none', bgSpeed: 0.5, dim: 0 },
    { id: 'sc_sky_day', name: 'Céu Dia', mode: 'grad', c1: '#38bdf8', c2: '#e0f2fe', c3: '#ffffff', useC3: false, angle: 180, bgFx: 'clouds', fxColor: '#ffffff', fxCount: 16, bgSpeed: 0.6, dim: 0 },
    { id: 'sc_sunset_g', name: 'Entardecer', mode: 'grad', c1: '#4c1d95', c2: '#db2777', c3: '#f59e0b', useC3: true, angle: 170, bgFx: 'none', bgSpeed: 0.6, dim: 0 },
    { id: 'sc_mint_g', name: 'Menta Fresca', mode: 'grad', c1: '#d1fae5', c2: '#a7f3d0', c3: '#34d399', useC3: false, angle: 140, bgFx: 'none', bgSpeed: 0.5, dim: 0 },
    { id: 'sc_lavender_g', name: 'Lavanda', mode: 'grad', c1: '#f3e8ff', c2: '#d8b4fe', c3: '#a855f7', useC3: false, angle: 135, bgFx: 'none', bgSpeed: 0.5, dim: 0 },
    { id: 'sc_blue_elec', name: 'Azul Elétrico', mode: 'grad', c1: '#1e1b4b', c2: '#2563eb', c3: '#38bdf8', useC3: true, angle: 135, bgFx: 'none', bgSpeed: 0.7, dim: 0 },
    { id: 'sc_fire_g', name: 'Chama Viva', mode: 'grad', c1: '#7f1d1d', c2: '#ea580c', c3: '#facc15', useC3: true, angle: 180, bgFx: 'embers', fxColor: '#fde047', fxCount: 40, dim: 4 },
    { id: 'sc_toxic_g', name: 'Ácido Verde', mode: 'grad', c1: '#052e16', c2: '#16a34a', c3: '#a3e635', useC3: true, angle: 135, bgFx: 'none', bgSpeed: 0.8, dim: 4 },
    { id: 'sc_gold_g', name: 'Ouro Puro', mode: 'grad', c1: '#451a03', c2: '#d97706', c3: '#fef08a', useC3: true, angle: 135, bgFx: 'bokeh', fxColor: '#fde68a', fxCount: 24, dim: 6 },
    { id: 'sc_mono_g', name: 'Cinza Studio', mode: 'grad', c1: '#27272a', c2: '#09090b', c3: '#52525b', useC3: false, angle: 160, bgFx: 'none', bgSpeed: 0.4, dim: 0 },
    { id: 'sc_paper_warm', name: 'Kraft Quente', mode: 'grad', c1: '#e7dcc8', c2: '#cbb89d', c3: '#b09878', useC3: false, angle: 150, bgFx: 'none', bgSpeed: 0.3, dim: 0 },
    { id: 'sc_berry_g', name: 'Frutas Roxas', mode: 'grad', c1: '#3b0764', c2: '#9d174d', c3: '#fb7185', useC3: true, angle: 145, bgFx: 'bokeh', fxColor: '#fbcfe8', fxCount: 22, dim: 4 },
    { id: 'sc_ice_g', name: 'Geleira', mode: 'grad', c1: '#082f49', c2: '#0e7490', c3: '#a5f3fc', useC3: true, angle: 180, bgFx: 'snow', fxColor: '#e0f2fe', fxCount: 44, dim: 4 },
    { id: 'sc_desert', name: 'Duna Quente', mode: 'grad', c1: '#78350f', c2: '#d97706', c3: '#fde68a', useC3: true, angle: 165, bgFx: 'none', bgSpeed: 0.5, dim: 0 },
    { id: 'sc_aur_cyan', name: 'Aurora Ciano', mode: 'aurora', c1: '#042f2e', c2: '#06b6d4', c3: '#6366f1', useC3: true, bgFx: 'none', bgSpeed: 0.9, dim: 6 },
    { id: 'sc_aur_red', name: 'Aurora Rubi', mode: 'aurora', c1: '#1c050a', c2: '#e11d48', c3: '#f97316', useC3: true, bgFx: 'none', bgSpeed: 1.0, dim: 6 },
    { id: 'sc_aur_lime', name: 'Aurora Limão', mode: 'aurora', c1: '#052e16', c2: '#22c55e', c3: '#06b6d4', useC3: true, bgFx: 'none', bgSpeed: 0.9, dim: 6 },
    { id: 'sc_aur_gold', name: 'Aurora Âmbar', mode: 'aurora', c1: '#1c1917', c2: '#f59e0b', c3: '#dc2626', useC3: true, bgFx: 'embers', fxColor: '#fde68a', fxCount: 22, dim: 8 },
    { id: 'sc_aur_ice', name: 'Aurora Boreal', mode: 'aurora', c1: '#020617', c2: '#10b981', c3: '#38bdf8', useC3: true, bgFx: 'stars', fxColor: '#bae6fd', fxCount: 32, dim: 4 },
    { id: 'sc_aur_violet', name: 'Aurora Uva', mode: 'aurora', c1: '#090418', c2: '#7c3aed', c3: '#f472b6', useC3: true, bgFx: 'bokeh', fxColor: '#e9d5ff', fxCount: 26, dim: 4 },
    { id: 'sc_aur_pastel', name: 'Nuvem Pastel', mode: 'aurora', c1: '#fdf2f8', c2: '#bae6fd', c3: '#fde68a', useC3: true, bgFx: 'none', bgSpeed: 0.7, dim: 0 },
    { id: 'sc_aur_mint', name: 'Aurora Menta', mode: 'aurora', c1: '#ecfdf5', c2: '#6ee7b7', c3: '#a5b4fc', useC3: true, bgFx: 'none', bgSpeed: 0.7, dim: 0 },
    { id: 'sc_rad_red', name: 'Spot Rubi', mode: 'radial', c1: '#9f1239', c2: '#09090b', c3: '#fb7185', useC3: false, bgFx: 'none', bgSpeed: 0.6, dim: 4 },
    { id: 'sc_rad_blue', name: 'Spot Azul', mode: 'radial', c1: '#1d4ed8', c2: '#020617', c3: '#38bdf8', useC3: false, bgFx: 'none', bgSpeed: 0.6, dim: 4 },
    { id: 'sc_rad_vio', name: 'Spot Violeta', mode: 'radial', c1: '#6d28d9', c2: '#090412', c3: '#c084fc', useC3: false, bgFx: 'none', bgSpeed: 0.6, dim: 4 },
    { id: 'sc_rad_grn', name: 'Spot Esmeralda', mode: 'radial', c1: '#047857', c2: '#022c22', c3: '#34d399', useC3: false, bgFx: 'none', bgSpeed: 0.6, dim: 4 },
    { id: 'sc_rad_gray', name: 'Estúdio Halo', mode: 'radial', c1: '#3f3f46', c2: '#09090b', c3: '#71717a', useC3: false, bgFx: 'none', bgSpeed: 0.4, dim: 0 },
    { id: 'sc_rad_wht', name: 'Ciclorama', mode: 'radial', c1: '#ffffff', c2: '#e4e4e7', c3: '#d4d4d8', useC3: false, bgFx: 'none', bgSpeed: 0.2, dim: 0 },
    { id: 'sc_wav_pink', name: 'Ondas Rosa', mode: 'waves', c1: '#4a044e', c2: '#ec4899', c3: '#fbcfe8', useC3: true, bgFx: 'none', bgSpeed: 0.9, dim: 4 },
    { id: 'sc_wav_gold', name: 'Ondas Douradas', mode: 'waves', c1: '#292524', c2: '#d97706', c3: '#fde047', useC3: true, bgFx: 'none', bgSpeed: 0.85, dim: 4 },
    { id: 'sc_wav_vio', name: 'Ondas Índigo', mode: 'waves', c1: '#1e1b4b', c2: '#6366f1', c3: '#a5b4fc', useC3: true, bgFx: 'none', bgSpeed: 0.95, dim: 4 },
    { id: 'sc_wav_red', name: 'Ondas Lava', mode: 'waves', c1: '#450a0a', c2: '#dc2626', c3: '#fb923c', useC3: true, bgFx: 'embers', fxColor: '#fdba74', fxCount: 24, dim: 6 },
    { id: 'sc_wav_mint', name: 'Ondas Menta', mode: 'waves', c1: '#ecfdf5', c2: '#10b981', c3: '#34d399', useC3: true, bgFx: 'none', bgSpeed: 0.8, dim: 0 },
    { id: 'sc_grd_cyan', name: 'Grade Ciano', mode: 'grid', c1: '#020617', c2: '#06b6d4', c3: '#22d3ee', useC3: true, bgFx: 'none', bgSpeed: 1.1, dim: 4 },
    { id: 'sc_grd_lime', name: 'Grade Matrix', mode: 'grid', c1: '#022c22', c2: '#22c55e', c3: '#a3e635', useC3: true, bgFx: 'none', bgSpeed: 1.1, dim: 4 },
    { id: 'sc_grd_red', name: 'Grade Rubi', mode: 'grid', c1: '#09090b', c2: '#ef4444', c3: '#fb7185', useC3: true, bgFx: 'none', bgSpeed: 1.2, dim: 4 },
    { id: 'sc_grd_gold', name: 'Grade Ouro', mode: 'grid', c1: '#1c1917', c2: '#f59e0b', c3: '#fde047', useC3: true, bgFx: 'none', bgSpeed: 1.1, dim: 4 },
    { id: 'sc_grd_wht', name: 'Grade Branca', mode: 'grid', c1: '#f8fafc', c2: '#94a3b8', c3: '#64748b', useC3: true, bgFx: 'none', bgSpeed: 0.8, dim: 0 },
    { id: 'sc_rain_dark', name: 'Tempestade', mode: 'grad', c1: '#020617', c2: '#1e293b', c3: '#475569', useC3: false, angle: 180, bgFx: 'rain', fxColor: '#94a3b8', fxCount: 92, fxSpeed: 1.8, dim: 8 },
    { id: 'sc_rain_neon', name: 'Chuva Neon', mode: 'grad', c1: '#090418', c2: '#3b0764', c3: '#ec4899', useC3: true, angle: 180, bgFx: 'rain', fxColor: '#22d3ee', fxCount: 74, fxSpeed: 1.6, dim: 8 },
    { id: 'sc_speed_red', name: 'Ação Vermelha', mode: 'radial', c1: '#7f1d1d', c2: '#09090b', c3: '#ef4444', useC3: false, bgFx: 'speed-lines', fxColor: '#fca5a5', fxCount: 38, dim: 4 },
    { id: 'sc_speed_blu', name: 'Ação Azul', mode: 'radial', c1: '#1e3a8a', c2: '#020617', c3: '#38bdf8', useC3: false, bgFx: 'speed-lines', fxColor: '#bae6fd', fxCount: 38, dim: 4 },
    { id: 'sc_clouds_pink', name: 'Nuvens Rosa', mode: 'grad', c1: '#fda4af', c2: '#fed7aa', c3: '#fef9c3', useC3: true, angle: 180, bgFx: 'clouds', fxColor: '#ffffff', fxCount: 18, dim: 0 },
    { id: 'sc_bokeh_dark', name: 'Cidade Noite', mode: 'grad', c1: '#09090b', c2: '#18181b', c3: '#27272a', useC3: false, angle: 180, bgFx: 'bokeh', fxColor: '#fbbf24', fxCount: 34, dim: 6 },
  ];

  // ---- Default Layer & Composition Builders ----
  function makeBaseLayer(type, overrides = {}) {
    const base = {
      id: uid(type),
      type,
      name: overrides.name || type,
      on: true,
      lock: false,
      parentId: null,
      maskLayerId: null,
      hideAsMask: true,
      audioSource: 'master',
      x: 50, y: 50, scaleX: 100, scaleY: 100, scale: 100,
      rot: 0, skewX: 0, skewY: 0, anchorX: 0, anchorY: 0,
      flipX: false, flipY: false, opacity: 100, blend: 'source-over',
      fadeIn: 0, fadeOut: 0, fitMode: '',
      startT: 0, endT: 0,
      effects: [], propKf: {}, audioMaps: [], animPreset: 'none', animAmt: 1.0,
      animIn: '', animOut: '', animCombo: '', animDur: 0.4,
    };
    const spec = {
      bg: {
        name: 'Background', mode: 'solid', c1: '#ffffff', c2: '#ffffff', c3: '#ffffff', useC3: false,
        angle: 135, dim: 0, bgSpeed: 0, beatReact: 0, colorShift: 0, bgBlur: 0,
        bgMotion: 'static', bgScale: 1, tintColor: '#000000', tintOpacity: 0,
        bgFx: 'none', fxColor: '#ffffff', fxCount: 24, fxSize: 1.0, fxSpeed: 0.9, fxAngle: 105, fxOpacity: 48,
      },
      video: {
        name: 'Vídeo', videoId: '', vDuration: 5, trimIn: 0, trimOut: 5,
        speed: 1, speedCurve: 'none', reverse: false, freezeFrameT: null,
        vMute: false, vVol: 100,
        cropL: 0, cropR: 0, cropT: 0, cropB: 0,
        maskShape: 'none', maskInvert: false, maskScale: 72, maskRot: 0, maskX: 0, maskY: 0,
        ckOn: false, ckColor: '#00ff00', ckStrength: 45, ckShadow: 20,
        adj: {},
      },
      visualizer: { name: 'Visualizer', visKind: 'classic_spectrum', boxW: 78, boxH: 40, c1: '#38bdf8', c2: '#ff4d6d', count: 40, thickness: 4, sens: 1.25, gap: 22, radius: 32, spin: 0.18, speed: 1.0, rounded: true, peaks: true },
      image: { name: 'Imagem PNG', imgUrl: '', cropL: 0, cropR: 0, cropT: 0, cropB: 0, maskShape: 'none', maskInvert: false, maskScale: 72, maskRot: 0, maskX: 0, maskY: 0, ckOn: false, ckColor: '#00ff00', ckStrength: 45, ckShadow: 20, adj: {} },
      char: { name: 'Personagem PNG', imgUrl: '', cropL: 0, cropR: 0, cropT: 0, cropB: 0, maskShape: 'none', maskInvert: false, maskScale: 72, maskRot: 0, maskX: 0, maskY: 0, ckOn: false, ckColor: '#00ff00', ckStrength: 45, ckShadow: 20, adj: {} },
      draw: { name: 'Desenho', imgUrl: '', cropL: 0, cropR: 0, cropT: 0, cropB: 0, maskShape: 'none', maskInvert: false, maskScale: 72, maskRot: 0, maskX: 0, maskY: 0, adj: {} },
      shape: { name: 'Forma', shape: 'star', mode: 'fill', c1: '#ff4d6d', c2: '#22d3ee', boxW: 32, boxH: 32, strokeW: 5 },
      text: { name: 'Título', title: 'MY TRACK', sub: 'ARTIST', font: 'Anton', size: 62, color: '#ffffff', strokeColor: '#09090b', strokeW: 5, align: 'center', spacing: 2, uppercase: true, bgBox: false, bgColor: '#09090b', bgOpacity: 64 },
      particles: { name: 'Partículas', pStyle: 'stars', c1: '#ffffff', count: 42, pSize: 1.0, speed: 0.9 },
      boom: { name: 'Batida BPM', steps: '2000200020002000', force: 42, flash: 12, ease: [0.16, 1, 0.3, 1] },
      flash: { name: 'Flash', kind: 'white', force: 82, color: '#ffffff', ease: [0.25, 1, 0.5, 1] },
      screen: { name: 'Efeito', screenFx: 'shake2', fxi: 75 },
      group: { name: 'Grupo', collapsed: false },
    };
    return Object.assign(base, spec[type] || {}, overrides);
  }

  function makeComposition(id = 'blank') {
    if (id === 'blank') {
      return {
        name: 'Novo Projeto', aspect: '16:9', bpm: 120, beatMode: 'hybrid', beatOffset: 0, beatZoom: 0, bgColor: '#ffffff',
        audioTracks: [], markers: [], globalEffects: [], customFonts: [],
        layers: [
          makeBaseLayer('bg', { name: 'Background', mode: 'solid', c1: '#ffffff', c2: '#ffffff', c3: '#ffffff', useC3: false, dim: 0, bgFx: 'none', tintOpacity: 0, bgBlur: 0, beatReact: 0, colorShift: 0 }),
        ],
      };
    }
    if (id === 'club_ring') {
      return {
        name: 'Club Ring', aspect: '1:1', bpm: 128, beatMode: 'hybrid', beatOffset: 0, beatZoom: 6, bgColor: '#090910',
        audioTracks: [], markers: [], globalEffects: [], customFonts: [],
        layers: [
          makeBaseLayer('bg', { name: 'Cenário Aurora', mode: 'aurora', c1: '#090814', c2: '#8b5cf6', c3: '#22d3ee', useC3: true, bgFx: 'bokeh', fxColor: '#a78bfa', fxCount: 28 }),
          makeBaseLayer('visualizer', { name: 'Circular Spectrum', visKind: 'circular_spectrum', y: 48, boxW: 72, boxH: 72, c1: '#8b5cf6', c2: '#22d3ee', count: 56, radius: 32 }),
          makeBaseLayer('text', { name: 'Center Title', title: 'MIDNIGHT', sub: '128 BPM MIX', font: 'Orbitron', size: 40, y: 48, color: '#ffffff', strokeW: 4 }),
        ],
      };
    }
    if (id === 'lofi_wave') {
      return {
        name: 'Lo-Fi Rain', aspect: '16:9', bpm: 92, beatMode: 'hybrid', beatOffset: 0, beatZoom: 2, bgColor: '#0c1220',
        audioTracks: [], markers: [], globalEffects: [{ id: 'vignette', on: true, amount: 42, color: '#000000' }], customFonts: [],
        layers: [
          makeBaseLayer('bg', { name: 'Chuva Lo-Fi', mode: 'grad', c1: '#0f172a', c2: '#334155', angle: 180, bgFx: 'rain', fxColor: '#cbd5e1', fxCount: 72, fxSpeed: 1.5, fxOpacity: 58 }),
          makeBaseLayer('visualizer', { name: 'Multi-Wave', visKind: 'multi_wave_spectrum', y: 74, boxW: 94, boxH: 38, c1: '#93c5fd', c2: '#38bdf8', count: 72 }),
          makeBaseLayer('text', { name: 'Title', title: 'RAIN ON GLASS', sub: 'LO-FI SESSION', font: 'Playfair Display', size: 54, y: 34, uppercase: false, strokeW: 0 }),
        ],
      };
    }
    if (id === 'cyber_tunnel') {
      return {
        name: 'Hex Tunnel', aspect: '16:9', bpm: 140, beatMode: 'hybrid', beatOffset: 0, beatZoom: 8, bgColor: '#060712',
        audioTracks: [], markers: [], globalEffects: [], customFonts: [],
        layers: [
          makeBaseLayer('bg', { name: 'Grid 3D', mode: 'grid', c1: '#070815', c2: '#ec4899', c3: '#fbbf24', useC3: true, bgFx: 'stars', fxColor: '#f472b6', fxCount: 38 }),
          makeBaseLayer('visualizer', { name: 'Frequency Tunnel', visKind: 'frequency_tunnel', y: 50, boxW: 86, boxH: 86, c1: '#22d3ee', c2: '#a855f7', count: 16 }),
          makeBaseLayer('visualizer', { name: 'Waveform Core', visKind: 'waveform_mirror', y: 50, boxW: 68, boxH: 26, c1: '#ffffff', c2: '#ff4d6d', count: 96 }),
          makeBaseLayer('text', { name: 'Headline', title: 'OVERDRIVE', sub: 'BASS BOOSTED', font: 'Bebas Neue', size: 68, y: 20, strokeW: 6 }),
        ],
      };
    }
    if (id === 'paper_edit') {
      return {
        name: 'Editorial Paper', aspect: '16:9', bpm: 112, beatMode: 'hybrid', beatOffset: 0, beatZoom: 2, bgColor: '#f4f0e8',
        audioTracks: [], markers: [], globalEffects: [], customFonts: [],
        layers: [
          makeBaseLayer('bg', { name: 'Papel Claro', mode: 'grad', c1: '#f6f3ee', c2: '#e4ddd1', angle: 165, dim: 0, bgFx: 'none' }),
          makeBaseLayer('shape', { name: 'Accent Disc', shape: 'circle', mode: 'fill', c1: '#fb7185', c2: '#f43f5e', x: 72, y: 50, boxW: 48, boxH: 48, opacity: 26 }),
          makeBaseLayer('visualizer', { name: 'Ink Mirror EQ', visKind: 'mirrored_spectrum', x: 50, y: 74, boxW: 82, boxH: 26, c1: '#18181b', c2: '#e11d48', count: 48 }),
          makeBaseLayer('text', { name: 'Editorial Title', title: 'ACOUSTIC\nSESSION', sub: 'STUDIO LIVE', font: 'Playfair Display', size: 58, x: 28, y: 38, color: '#111827', strokeW: 0, uppercase: false, align: 'left' }),
        ],
      };
    }
    if (id === 'vinyl_halo') {
      return {
        name: 'Golden Halo', aspect: '1:1', bpm: 116, beatMode: 'hybrid', beatOffset: 0, beatZoom: 4, bgColor: '#120d14',
        audioTracks: [], markers: [], globalEffects: [], customFonts: [],
        layers: [
          makeBaseLayer('bg', { name: 'Ouro Vinil', mode: 'aurora', c1: '#120d14', c2: '#f59e0b', c3: '#e11d48', useC3: true, dim: 28, bgFx: 'embers', fxColor: '#fde68a', fxCount: 34 }),
          makeBaseLayer('visualizer', { name: 'Audio Halo', visKind: 'audio_halo', y: 46, boxW: 78, boxH: 78, c1: '#fde68a', c2: '#f97316', count: 64 }),
          makeBaseLayer('visualizer', { name: 'Classic EQ', visKind: 'classic_spectrum', y: 84, boxW: 78, boxH: 18, c1: '#fbbf24', c2: '#ff4d6d', count: 36, peaks: false }),
          makeBaseLayer('text', { name: 'Track', title: 'GOLD HOUR', sub: 'VINYL MIX', font: 'Cinzel', size: 46, y: 46, color: '#fef3c7', strokeW: 3 }),
        ],
      };
    }
    if (id === 'studio_pulse') {
      return {
        name: 'Studio Pulse', aspect: '16:9', bpm: 126, beatMode: 'hybrid', beatOffset: 0, beatZoom: 5, bgColor: '#090a10',
        audioTracks: [], markers: [], globalEffects: [], customFonts: [],
        layers: [
          makeBaseLayer('bg', { name: 'Noite Neon', mode: 'aurora', c1: '#090a12', c2: '#1f1232', c3: '#ff4d6d', useC3: true, dim: 12, bgFx: 'stars', fxColor: '#93c5fd', fxCount: 36, fxOpacity: 50 }),
          makeBaseLayer('visualizer', { name: 'Mirrored Wave', visKind: 'waveform_mirror', y: 50, boxW: 88, boxH: 36, c1: '#ffffff', c2: '#ff4d6d', count: 96, thickness: 3.5 }),
          makeBaseLayer('visualizer', { name: 'Floor EQ', visKind: 'classic_spectrum', y: 86, boxW: 92, boxH: 26, c1: '#38bdf8', c2: '#ff4d6d', count: 44, peaks: true }),
          makeBaseLayer('text', { name: 'Title', title: 'STUDIO PULSE', sub: 'MUSIC VISUALIZER', font: 'Plus Jakarta Sans', size: 52, y: 20, strokeW: 5 }),
        ],
      };
    }
    return {
      name: 'Novo Projeto', aspect: '16:9', bpm: 120, beatMode: 'hybrid', beatOffset: 0, beatZoom: 0, bgColor: '#ffffff',
      audioTracks: [], markers: [], globalEffects: [], customFonts: [],
      layers: [
        makeBaseLayer('bg', { name: 'Background', mode: 'solid', c1: '#ffffff', c2: '#ffffff', c3: '#ffffff', useC3: false, dim: 0, bgFx: 'none', tintOpacity: 0, bgBlur: 0, beatReact: 0, colorShift: 0 }),
      ],
    };
  }

  const COMPOSITIONS = [
    { id: 'blank', name: 'Blank White', aspect: '16:9', sub: 'Zero bala' },
    { id: 'studio_pulse', name: 'Studio Pulse', aspect: '16:9', sub: 'Waves + Floor EQ' },
    { id: 'club_ring', name: 'Club Ring', aspect: '1:1', sub: 'Circular Spectrum' },
    { id: 'lofi_wave', name: 'Lo-Fi Rain', aspect: '16:9', sub: 'Rain + Multi-Wave' },
    { id: 'cyber_tunnel', name: 'Hex Tunnel', aspect: '16:9', sub: 'Grid 3D + Tunnel' },
    { id: 'paper_edit', name: 'Editorial Paper', aspect: '16:9', sub: 'Light Serif Look' },
    { id: 'vinyl_halo', name: 'Golden Halo', aspect: '1:1', sub: 'Halo + Aurora' },
  ];

  const ANIMATABLE_PROPS = [
    ['x', 'Position X', -20, 120, 0.5, '%'],
    ['y', 'Position Y', -20, 120, 0.5, '%'],
    ['scaleX', 'Scale X', 5, 300, 1, '%'],
    ['scaleY', 'Scale Y', 5, 300, 1, '%'],
    ['rot', 'Rotation', -360, 360, 1, '°'],
    ['skewX', 'Skew X', -60, 60, 1, '°'],
    ['skewY', 'Skew Y', -60, 60, 1, '°'],
    ['opacity', 'Opacity', 0, 100, 1, '%'],
    ['sens', 'Sensitivity', 0.2, 4, 0.05, '×'],
    ['thickness', 'Thickness', 1, 16, 0.5, 'px'],
    ['count', 'Count', 4, 140, 1, ''],
    ['size', 'Font Size', 14, 140, 1, 'px'],
  ];

  const EASE_OPTIONS = [
    ['linear', 'Linear'], ['easeIn', 'Ease In'], ['easeOut', 'Ease Out'],
    ['easeInOut', 'Ease In Out'], ['smooth', 'Smooth'], ['hold', 'Hold'],
    ['back', 'Back ease'], ['bounce', 'Bounce'], ['custom', 'Custom Curve'],
  ];

  // =========================================================================
  // Runtime State (Dock & Expanded Timeline START CLOSED -> huge Visualizer!)
  // =========================================================================
  let audio = null;
  let renderer = null;
  let modal = null;
  let isOpen = false;
  let activeVisId = null;
  let projectHooks = null;
  let state = makeComposition('blank');

  let selLayerId = null;
  let selAudioId = null;
  let dockOpen = false;        // Closed by default so stage + timeline breathe!
  let dockTall = false;        // Toggle compact 210px vs tall 50dvh
  let dockSide = false;        // Optional side panel on desktop >= 1040px
  let tlOpen = true;           // Spacious playlist timeline open by default!
  let thSlim = (() => {
    try {
      const saved = localStorage.getItem('tf_vis_th_slim');
      if (saved === '1' || saved === '0') return saved === '1';
    } catch (_) {}
    return window.innerWidth <= 680;
  })();
  let inspTab = 'bg';          // 'bg' | 'props' | 'fx' | 'events' | 'lib' | 'fonts' | 'layers'
  let evSubTab = 'kf';         // 'kf' | 'map'
  let evProp = 'rot';
  let autoKf = false;          // Auto-record keyframes when moving sliders/canvas
  let fxScope = 'layer';
  let libCat = 'vis';
  let visFilter = 'All';
  let fxFilter = 'All';
  let animFilter = 'All';
  let fontFilter = 'All';
  let fontQuery = '';
  let replaceMode = false;
  let tlZoom = 80;
  let snapEnabled = true;
  let showGuides = false;
  let loopOn = true;
  let previewQuality = 'high';
  let perfMode = false;
  let expandedAuto = new Set();
  let autosaveTimer = 0;

  // Stage interaction & contextual thumb-zone tools
  let spaceHeld = false;
  let snapGuides = [];
  let stageDrag = null;
  const stagePointers = new Map();
  let stagePinch = null;
  let ctxTool = null;
  let clipboardLayer = null;
  let ctxThumbRaf = 0;

  // Clock
  let curSec = 0;
  let duration = 20;
  let rafId = 0;
  let tapTimes = [];

  // Undo/Redo
  let histUndo = [];
  let histRedo = [];

  // Export
  let exportModalOpen = false;
  let exporting = false;
  let exportAbort = false;
  let lastExported = null;
  let expCfg = { format: 'mp4', res: '720', fps: 30, quality: 'compact', range: 'full', start: 0, end: 20, vMbps: 1.8, aKbps: 128 };

  function ensureEngines() {
    if (!audio) audio = new (E().AudioEngine)();
    if (!renderer) renderer = new (E().VisRenderer)(audio);
  }

  function getRes(q = previewQuality) {
    let baseW = 1280, baseH = 720;
    const a = state.aspect || '16:9';
    if (a === '9:16') { baseW = 720; baseH = 1280; }
    else if (a === '1:1') { baseW = 960; baseH = 960; }
    else if (a === '4:3') { baseW = 1024; baseH = 768; }
    else if (a === '4:5') { baseW = 800; baseH = 1000; }
    else if (a === '21:9') { baseW = 1280; baseH = 548; }
    const mul = q === 'low' ? 0.42 : (q === 'med' ? 0.65 : (q === 'high' ? 0.85 : 1.0));
    return [Math.max(240, Math.round(baseW * mul)), Math.max(240, Math.round(baseH * mul))];
  }

  function getExportRes(resTag) {
    const a = state.aspect || '16:9';
    const lo = resTag === '480', hi = resTag === '1080', q = resTag === '1440';
    if (a === '9:16') return lo ? [480, 854] : (q ? [1440, 2560] : (hi ? [1080, 1920] : [720, 1280]));
    if (a === '1:1') return lo ? [540, 540] : (q ? [1440, 1440] : (hi ? [1080, 1080] : [720, 720]));
    if (a === '4:3') return lo ? [640, 480] : (q ? [1920, 1440] : (hi ? [1440, 1080] : [960, 720]));
    if (a === '4:5') return lo ? [540, 676] : (q ? [1440, 1800] : (hi ? [1080, 1350] : [720, 900]));
    if (a === '21:9') return lo ? [854, 366] : (q ? [2560, 1096] : (hi ? [1920, 822] : [1280, 548]));
    return lo ? [854, 480] : (q ? [2560, 1440] : (hi ? [1920, 1080] : [1280, 720]));
  }

  function getAutoBitrateMbps(resTag, fpsVal, qual = expCfg.quality || 'compact') {
    const base = resTag === '480' ? 1.5 : (resTag === '1080' ? 5.0 : (resTag === '1440' ? 8.0 : 2.8));
    const qMul = qual === 'compact' ? 0.65 : (qual === 'high' ? 1.5 : 1.0);
    return Math.max(0.6, Math.round((base * qMul * (fpsVal >= 50 ? 1.25 : 1)) * 10) / 10);
  }

  const getSelLayer = () => (selLayerId ? (state.layers.find(l => l.id === selLayerId) || null) : null);
  const getSelAudio = () => (selAudioId ? ((state.audioTracks || []).find(t => t.id === selAudioId) || null) : null);
  function selectItem(layerId, audioId = null, tool = null) {
    selLayerId = layerId || null;
    selAudioId = layerId ? null : (audioId || null);
    ctxTool = tool || null;
    const selLy = getSelLayer();
    if (selLy && (selLy.type === 'screen' || selLy.type === 'flash')) {
      sfxCat = selLy.type === 'flash' ? 'Flash' : (sfxCat === 'Flash' ? 'All' : sfxCat);
    }
    renderCtxBar();
    if (dockOpen) renderDock();
    if (tlOpen) renderTimeline();
    drawFrame();
  }
  function getOrCreateBgLayer() {
    let bg = state.layers.find(l => l.type === 'bg');
    if (!bg) {
      bg = makeBaseLayer('bg');
      state.layers.unshift(bg);
    }
    return bg;
  }

  function recomputeDuration() {
    let mx = 16;
    (state.audioTracks || []).forEach(tr => {
      const len = (tr.trimOut > (tr.trimIn || 0) ? tr.trimOut : (tr.duration || 0)) - (tr.trimIn || 0);
      mx = Math.max(mx, (tr.startT || 0) + Math.max(0, len));
    });
    (state.layers || []).forEach(ly => { if ((ly.endT || 0) > mx) mx = ly.endT; });
    duration = Math.max(4, Math.ceil(mx));
    expCfg.end = Math.min(duration, Math.max(1, expCfg.end || duration));
  }

  // ---- Undo / Redo & Autosave ----
  function snapHist() {
    histUndo.push(JSON.stringify(state));
    if (histUndo.length > 35) histUndo.shift();
    histRedo = [];
    syncUndoBtns();
    scheduleSave();
  }
  function undo() {
    if (!histUndo.length) return;
    histRedo.push(JSON.stringify(state));
    state = JSON.parse(histUndo.pop());
    if (selLayerId && !state.layers.some(l => l.id === selLayerId)) selLayerId = null;
    syncUndoBtns(); recomputeDuration(); renderAll(); scheduleSave();
  }
  function redo() {
    if (!histRedo.length) return;
    histUndo.push(JSON.stringify(state));
    state = JSON.parse(histRedo.pop());
    if (selLayerId && !state.layers.some(l => l.id === selLayerId)) selLayerId = null;
    syncUndoBtns(); recomputeDuration(); renderAll(); scheduleSave();
  }
  function syncUndoBtns() {
    if (!modal) return;
    const u = modal.querySelector('#v2-undo'), r = modal.querySelector('#v2-redo');
    if (u) u.disabled = !histUndo.length;
    if (r) r.disabled = !histRedo.length;
  }
  function scheduleSave() {
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(() => saveCurrent(false), 750);
  }
  function makeThumb() {
    try {
      const cv = document.createElement('canvas');
      cv.width = 320; cv.height = 180;
      renderer.render(cv.getContext('2d'), 320, 180, Math.min(0.45, duration * 0.2), state, { isExport: true, duration });
      return cv.toDataURL('image/jpeg', 0.78);
    } catch (_) { return ''; }
  }
  function saveCurrent(showToast = false) {
    ensureEngines();
    const th = makeThumb();
    const snapState = JSON.parse(JSON.stringify(state));
    E().idbPut('autosave', { id: activeVisId || 'last', state: snapState, duration, updatedAt: Date.now() });
    if (projectHooks && typeof projectHooks.onSave === 'function') {
      projectHooks.onSave(snapState, th, duration, showToast);
      return;
    }
    if (!activeVisId) activeVisId = uid('vis');
    const list = loadStore();
    const rec = { id: activeVisId, name: state.name || 'Video', aspect: state.aspect || '16:9', bpm: state.bpm || 126, th, updatedAt: Date.now(), state: snapState };
    const idx = list.findIndex(x => x.id === activeVisId);
    if (idx >= 0) list[idx] = rec; else list.unshift(rec);
    writeStore(list);
    if (showToast) toastMsg(_t('Saved!'));
    if (typeof window.renderHub === 'function' && document.body.classList.contains('hub-open')) window.renderHub();
  }
  function deleteSaved(id) {
    writeStore(loadStore().filter(x => x.id !== id));
    E().idbDel('autosave', id);
    if (activeVisId === id) activeVisId = null;
  }

  async function restoreCustomFonts() {
    for (const f of (state.customFonts || [])) {
      if (f.dataUrl && f.name) {
        try { const ff = new FontFace(f.name, `url(${f.dataUrl})`); await ff.load(); document.fonts.add(ff); } catch (_) {}
      }
    }
  }
  async function importFontFile(file) {
    if (!file) return;
    try {
      const dataUrl = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result || '')); r.onerror = rej; r.readAsDataURL(file); });
      const fname = file.name.replace(/\.[^.]+$/, '').replace(/[^\w -]/g, '').trim() || 'CustomFont';
      const ff = new FontFace(fname, `url(${dataUrl})`);
      await ff.load(); document.fonts.add(ff);
      snapHist();
      if (!Array.isArray(state.customFonts)) state.customFonts = [];
      state.customFonts = state.customFonts.filter(x => x.name !== fname);
      state.customFonts.push({ name: fname, dataUrl });
      const ly = getSelLayer();
      if (ly && ly.type === 'text') ly.font = fname;
      renderDock(); drawFrame(); scheduleSave();
      toastMsg(_t('Saved!'));
    } catch (_) { toastMsg('Erro ao carregar fonte'); }
  }

  function arrayBufferToDataUrl(buf, mime = 'application/octet-stream') {
    if (!buf || !buf.byteLength) return '';
    const bytes = new Uint8Array(buf);
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return `data:${mime};base64,${btoa(bin)}`;
  }

  function dataUrlToArrayBuffer(url) {
    if (typeof url !== 'string' || !url.startsWith('data:')) return null;
    const comma = url.indexOf(',');
    if (comma < 0) return null;
    const bin = atob(url.slice(comma + 1));
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr.buffer;
  }

  async function packForgeVisState(rawState) {
    ensureEngines();
    const packed = JSON.parse(JSON.stringify(rawState || state || {}));
    const embeddedAudio = {};
    for (const tr of (packed.audioTracks || [])) {
      if (!tr || !tr.id) continue;
      try {
        const rec = await E().idbGet('assets', `aud_${tr.id}`);
        if (rec && rec.data && rec.data.byteLength <= 36 * 1024 * 1024) {
          embeddedAudio[tr.id] = {
            name: rec.name || tr.name || 'Audio',
            mime: rec.mime || 'audio/mpeg',
            dataUrl: arrayBufferToDataUrl(rec.data, rec.mime || 'audio/mpeg'),
          };
        }
      } catch (_) {}
    }
    if (Object.keys(embeddedAudio).length) packed.embeddedAudio = embeddedAudio;

    const embeddedVideos = {};
    for (const ly of (packed.layers || [])) {
      if (!ly || ly.type !== 'video' || !ly.videoId || embeddedVideos[ly.videoId]) continue;
      try {
        const rec = await E().idbGet('assets', `vid_${ly.videoId}`);
        if (rec && rec.data && rec.data.byteLength <= 28 * 1024 * 1024) {
          embeddedVideos[ly.videoId] = {
            name: rec.name || ly.name || 'Video',
            mime: rec.mime || 'video/mp4',
            dataUrl: arrayBufferToDataUrl(rec.data, rec.mime || 'video/mp4'),
          };
        }
      } catch (_) {}
    }
    if (Object.keys(embeddedVideos).length) packed.embeddedVideos = embeddedVideos;
    return packed;
  }

  async function unpackForgeVisAssets(visObj) {
    if (!visObj || typeof visObj !== 'object') return;
    ensureEngines();
    if (visObj.embeddedAudio && typeof visObj.embeddedAudio === 'object') {
      for (const [trId, item] of Object.entries(visObj.embeddedAudio)) {
        if (!item || !item.dataUrl) continue;
        const buf = dataUrlToArrayBuffer(item.dataUrl);
        if (buf) {
          await E().idbPut('assets', {
            id: `aud_${trId}`,
            type: 'audio',
            name: item.name || 'Audio',
            mime: item.mime || 'audio/mpeg',
            data: buf,
          }).catch(() => {});
        }
      }
      delete visObj.embeddedAudio;
    }
    if (visObj.embeddedVideos && typeof visObj.embeddedVideos === 'object') {
      for (const [vidId, item] of Object.entries(visObj.embeddedVideos)) {
        if (!item || !item.dataUrl) continue;
        const buf = dataUrlToArrayBuffer(item.dataUrl);
        if (buf) {
          await E().idbPut('assets', {
            id: `vid_${vidId}`,
            type: 'video',
            name: item.name || 'Video',
            mime: item.mime || 'video/mp4',
            data: buf,
          }).catch(() => {});
        }
      }
      delete visObj.embeddedVideos;
    }
  }

  async function downloadToonVis() {
    const [rw, rh] = getRes(state.aspect || '16:9', '1080');
    const packedState = await packForgeVisState(state);
    const cleanName = (state.name || 'Video').trim() || 'Video';
    const payload = {
      format: 'toon-forge',
      v: 4,
      pid: activeVisId || '',
      pn: cleanName,
      t: Date.now(),
      W: rw,
      H: rh,
      fps: 30,
      frames: 1,
      durs: [1],
      fk: [0],
      an: [],
      syms: [],
      layers: [],
      lfolders: [],
      folders: [],
      animMethod: 'vis',
      visState: packedState,
    };
    const json = JSON.stringify(payload);
    const fname = cleanName.replace(/[^\w-]+/g, '_') + '.forgue';
    if (window.TFStorage && typeof window.TFStorage.saveFile === 'function') {
      await window.TFStorage.saveFile(fname, json, 'project');
    } else {
      await X().saveBlob(new Blob([json], { type: 'application/json' }), fname, 'FILE');
    }
    toastMsg(_t('Project exported (.forgue)'));
  }

  function applyImportedVisObj(rawData) {
    const isForge = rawData && rawData.visState && Array.isArray(rawData.visState.layers);
    const incoming = isForge ? JSON.parse(JSON.stringify(rawData.visState)) : JSON.parse(JSON.stringify(rawData));
    if (isForge && rawData.pn && !incoming.name) incoming.name = rawData.pn;
    if (isForge && !incoming.aspect && rawData.W && rawData.H) {
      const r = rawData.W / Math.max(1, rawData.H);
      incoming.aspect = Math.abs(r - 9 / 16) < 0.08 ? '9:16' : Math.abs(r - 1) < 0.08 ? '1:1' : Math.abs(r - 4 / 3) < 0.08 ? '4:3' : '16:9';
    }
    return incoming;
  }

  async function importToonVisFile(file) {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const incoming = applyImportedVisObj(parsed);
      if (!incoming || !Array.isArray(incoming.layers)) return toastMsg('Arquivo inválido');
      snapHist();
      await unpackForgeVisAssets(incoming);
      state = Object.assign(makeComposition('blank'), incoming);
      state.audioTracks = Array.isArray(state.audioTracks) ? state.audioTracks : [];
      state.markers = Array.isArray(state.markers) ? state.markers : [];
      state.globalEffects = Array.isArray(state.globalEffects) ? state.globalEffects : [];
      state.customFonts = Array.isArray(state.customFonts) ? state.customFonts : [];
      selLayerId = null;
      for (const ly of state.layers) {
        if (ly && ly.type === 'video' && ly.videoId) await renderer.cache.restoreVideoFromIdb(ly.videoId);
      }
      for (const tr of state.audioTracks) await audio.restoreTrackFromIdb(tr.id);
      await restoreCustomFonts();
      recomputeDuration(); fitStageCanvas(); renderAll(); scheduleSave();
      toastMsg(_t('Saved!'));
    } catch (_) { toastMsg('Arquivo inválido'); }
  }

  async function importForgeVisProject(rawData, pid) {
    ensureEngines();
    const incoming = applyImportedVisObj(rawData);
    if (!incoming || !Array.isArray(incoming.layers)) throw new Error('Invalid project file');
    await unpackForgeVisAssets(incoming);
    await openProject({
      id: pid || (rawData && rawData.pid) || ('p_' + Date.now().toString(36)),
      name: incoming.name || (rawData && rawData.pn) || 'Video',
      aspect: incoming.aspect || '16:9',
      visState: incoming,
      onSave: (vState, th, durSec, showToast) => {
        if (typeof window.saveVisProjectRecord === 'function') {
          window.saveVisProjectRecord(activeVisId, vState, th, durSec, !showToast);
        }
      },
      onClose: () => { if (typeof window.renderHub === 'function' && document.body.classList.contains('hub-open')) window.renderHub(); },
    });
    saveCurrent(false);
  }

  // ---- Playback Clock ----
  function stopPlayback() {
    cancelAnimationFrame(rafId);
    if (audio) audio.stop();
    if (renderer && renderer.cache) renderer.cache.pauseAllVideos();
    const pb = modal && modal.querySelector('#v2-play');
    if (pb) pb.innerHTML = ic('play');
  }
  function startPlayback() {
    ensureEngines();
    stopPlayback();
    audio.start(state.audioTracks || [], curSec);
    const pb = modal && modal.querySelector('#v2-play');
    if (pb) pb.innerHTML = ic('pause');
    const tick = () => {
      if (!audio.isPlaying || !isOpen) return;
      curSec = (performance.now() - audio.startWall) / 1000;
      if (curSec >= duration) {
        if (loopOn) { curSec = 0; audio.start(state.audioTracks || [], 0); }
        else { curSec = duration; stopPlayback(); drawFrame(); return; }
      }
      drawFrame();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }
  function seekTo(sec) {
    curSec = clamp(sec, 0, duration);
    if (audio && audio.isPlaying) startPlayback();
    else {
      if (renderer && renderer.cache) renderer.cache.pauseAllVideos();
      drawFrame();
    }
    if (dockOpen && inspTab === 'events' && evSubTab === 'kf') {
      const b = modal && modal.querySelector('#v2-dbody');
      if (b) renderEventsTab(b);
    }
    renderCtxBar();
  }

  // ---- Stage Fitting & Rendering ----
  function fitStageCanvas() {
    if (!modal) return;
    const wrap = modal.querySelector('#v2-cvwrap');
    const cv = modal.querySelector('#v2-cv');
    if (!wrap || !cv) return;
    const r = wrap.getBoundingClientRect();
    const aw = Math.max(120, r.width - 24), ah = Math.max(100, r.height - 20);
    const [rw, rh] = getRes('orig');
    const ar = rw / Math.max(1, rh);
    let dw = aw, dh = dw / ar;
    if (dh > ah) { dh = ah; dw = dh * ar; }
    cv.style.width = `${Math.round(dw)}px`;
    cv.style.height = `${Math.round(dh)}px`;
  }
  function getTimelineGridSec(z) {
    if (z >= 190) return { tickSec: 0.5, gridSec: 0.25 };
    if (z >= 100) return { tickSec: 1, gridSec: 0.5 };
    if (z >= 52) return { tickSec: 1, gridSec: 1 };
    if (z >= 28) return { tickSec: 2, gridSec: 1 };
    return { tickSec: 5, gridSec: 2.5 };
  }
  function syncTimelineZoomUi() {
    if (!modal) return;
    const rng = modal.querySelector('#v2-tzrange');
    if (rng) rng.value = String(Math.round(tlZoom));
    const val = modal.querySelector('#v2-tzval');
    if (val) val.textContent = `${Math.round(tlZoom)}px/s`;
  }
  function setTimelineZoom(nextZ, anchorClientX = null) {
    const host = modal && modal.querySelector('#v2-tlbody');
    const clamped = clamp(nextZ, 15, 320);
    if (!host) { tlZoom = clamped; syncTimelineZoomUi(); renderTimeline(); return; }
    const thW = parseFloat(getComputedStyle(modal).getPropertyValue('--v2-th-w')) || 196;
    const r = host.getBoundingClientRect();
    const anchorPx = anchorClientX != null
      ? clamp(anchorClientX - r.left - thW, 0, Math.max(1, r.width - thW))
      : clamp(curSec * tlZoom - host.scrollLeft, 0, Math.max(1, r.width - thW));
    const anchorSec = (host.scrollLeft + anchorPx) / Math.max(1, tlZoom);
    tlZoom = clamped;
    syncTimelineZoomUi();
    renderTimeline();
    host.scrollLeft = Math.max(0, anchorSec * tlZoom - anchorPx);
  }
  function fitTimelineZoom() {
    const host = modal && modal.querySelector('#v2-tlbody');
    if (!host) return;
    const thW = parseFloat(getComputedStyle(modal).getPropertyValue('--v2-th-w')) || 196;
    const availW = Math.max(220, host.clientWidth - thW - 44);
    tlZoom = clamp(availW / Math.max(1, duration), 15, 320);
    syncTimelineZoomUi();
    renderTimeline();
    host.scrollLeft = 0;
  }
  function drawFrame() {
    if (!modal || !isOpen) return;
    const cv = modal.querySelector('#v2-cv');
    if (!cv) return;
    ensureEngines();
    const [rw, rh] = getRes(previewQuality);
    if (cv.width !== rw || cv.height !== rh) { cv.width = rw; cv.height = rh; }
    renderer.render(cv.getContext('2d'), rw, rh, curSec, state, {
      isExport: false, perfMode, showGuides, showGizmo: true,
      selLayerId, snapGuides, duration, onImgLoad: () => drawFrame(),
    });
    updatePlayheadUi();
  }
  function updatePlayheadUi() {
    if (!modal) return;
    const tc = modal.querySelector('#v2-tc');
    if (tc) tc.textContent = `${fmtTime(curSec, true)} / ${fmtTime(duration, true)}`;
    const ph = modal.querySelector('#v2-tl-ph');
    if (ph) ph.style.left = `${Math.round(curSec * tlZoom)}px`;
    const bp = modal.querySelector('#v2-bpm');
    if (bp) {
      const beatDur = 60 / Math.max(40, state.bpm || 126);
      const frac = ((((curSec + (state.beatOffset || 0)) / beatDur) % 1) + 1) % 1;
      const onBeat = !!(audio && audio.isPlaying && frac < 0.2);
      bp.classList.toggle('beat', onBeat);
    }
    const bar = modal.querySelector('#v2-stagebar');
    const ly = getSelLayer();
    if (bar) {
      bar.classList.toggle('off', !ly);
      const nm = modal.querySelector('#v2-sb-name');
      if (nm && ly) nm.textContent = ly.name;
    }
    if (dockOpen && inspTab === 'events' && evSubTab === 'map') {
      modal.querySelectorAll('[data-ameter]').forEach(el => {
        const au = audio.sample(el.dataset.asrc || 'master', curSec, state, false);
        const b = el.dataset.aband || 'bass';
        const v = b === 'bass' ? au.bass : (b === 'mid' ? au.mid : (b === 'high' ? au.high : (b === 'rms' ? au.rms : (b === 'beat' ? au.beatPulse : au.peak))));
        el.style.width = `${Math.round(clamp(v * 100, 0, 100))}%`;
      });
    }
    if (ctxTool === 'edit' && boomTab === 'fine' && ly && ly.type === 'boom') {
      const stepDur = 60 / Math.max(40, state.bpm || 126) / 4;
      const curStep = (audio && audio.isPlaying)
        ? (((Math.floor((curSec + (state.beatOffset || 0)) / stepDur)) % 16) + 16) % 16
        : -1;
      modal.querySelectorAll('#v2-cap-sheet .v2-bbar').forEach(el => {
        el.classList.toggle('now', +el.dataset.bstep === curStep);
      });
    }
  }

  // ---- Layout Sync (Inspector dock removed — full canvas + clean bottom sheet) ----
  function syncLayoutClasses() {
    if (!modal) return;
    dockOpen = false;
    modal.classList.remove('dock-open', 'dock-tall', 'dock-side');
    modal.classList.toggle('tl-open', tlOpen);
    modal.classList.toggle('th-slim', thSlim);
    const tlBtn = modal.querySelector('#v2-tl-tog');
    if (tlBtn) { tlBtn.classList.toggle('on', tlOpen); tlBtn.innerHTML = ic(tlOpen ? 'down' : 'up'); }
    requestAnimationFrame(() => { fitStageCanvas(); drawFrame(); });
    setTimeout(() => { fitStageCanvas(); drawFrame(); }, 180);
  }
  function openDock(tab) {
    dockOpen = false;
    if (tab === 'bg') {
      const bg = getOrCreateBgLayer();
      selectItem(bg.id, null, 'edit');
      return;
    }
    const ly = getSelLayer();
    if (tab === 'fx' && ly) { ctxTool = 'layerfx'; renderCtxBar(); return; }
    if (tab === 'fonts' && ly && ly.type === 'text') { txtTab = 'font'; ctxTool = 'edit'; renderCtxBar(); return; }
    if (tab === 'props' && ly) { ctxTool = 'edit'; renderCtxBar(); return; }
    if (tab === 'lib' && ly) { ctxTool = 'edit'; renderCtxBar(); return; }
    ctxTool = null;
    renderCtxBar();
  }
  function closeDock() {
    dockOpen = false;
    syncLayoutClasses();
  }
  function toggleDock(tab) {
    if (tab === 'bg') {
      const bg = getOrCreateBgLayer();
      if (selLayerId === bg.id && ctxTool === 'edit') selectItem(null, null, null);
      else selectItem(bg.id, null, 'edit');
      return;
    }
    openDock(tab);
  }

  // ---- Audio & CapCut Media/Video Import, Extract & Freeze ----
  async function importAudioFiles(fileList) {
    ensureEngines();
    const files = Array.from(fileList || []);
    if (!files.length) return;
    if (window.TFLoad) window.TFLoad.begin('import_audio');
    try {
      for (const file of files) {
        const tid = uid('aud');
        try {
          const res = await audio.loadTrackFile(tid, file, true);
          snapHist();
          const tr = {
            id: tid, name: file.name.replace(/\.[^.]+$/, '').slice(0, 32),
            volume: 100, mute: false, solo: false, pan: 0, speed: 1, voiceFx: 'none',
            startT: 0, trimIn: 0, trimOut: res.duration, duration: res.duration,
          };
          if (!Array.isArray(state.audioTracks)) state.audioTracks = [];
          state.audioTracks.push(tr);
          if (state.audioTracks.length === 1 && res.bpm) state.bpm = res.bpm;
          selLayerId = null;
          selAudioId = tid;
          ctxTool = null;
          recomputeDuration();
          toastMsg(`${_t('Audio added')} · ${tr.name}`);
        } catch (_) { toastMsg('Erro ao ler áudio'); }
      }
      tlOpen = true;
      syncHeader(); syncLayoutClasses(); renderAll(); scheduleSave();
    } finally {
      if (window.TFLoad) window.TFLoad.end();
    }
  }

  async function importMediaFiles(fileList, replaceTarget = null) {
    ensureEngines();
    const files = Array.from(fileList || []);
    if (!files.length) return;
    if (window.TFLoad) window.TFLoad.begin('import_media');
    try {
    let firstReplace = replaceTarget;
    for (const file of files) {
      const isVid = /^video\//i.test(file.type || '') || /\.(mp4|mov|webm|m4v|mkv)$/i.test(file.name || '');
      const cleanName = file.name.replace(/\.[^.]+$/, '').slice(0, 24) || (isVid ? 'Vídeo' : 'Imagem');
      if (isVid) {
        const vidId = uid('vasset');
        try {
          toastMsg('Carregando vídeo...');
          const rec = await renderer.cache.loadVideoFile(vidId, file, true);
          snapHist();
          if (firstReplace && (firstReplace.type === 'video' || firstReplace.type === 'image')) {
            firstReplace.type = 'video';
            firstReplace.name = cleanName;
            firstReplace.videoId = vidId;
            firstReplace.vDuration = rec.duration;
            firstReplace.trimIn = 0;
            firstReplace.trimOut = rec.duration;
            firstReplace.freezeFrameT = null;
            if (!firstReplace.adj) firstReplace.adj = {};
            firstReplace = null;
          } else {
            const s = Math.round(clamp(curSec, 0, Math.max(600, duration)) * 10) / 10;
            const e = Math.round((s + rec.duration) * 10) / 10;
            const nl = addLayer('video', {
              name: cleanName, videoId: vidId, vDuration: rec.duration,
              startT: s, endT: e, trimIn: 0, trimOut: rec.duration,
            });
            try {
              const bytes = await renderer.cache.getVideoBytes(vidId);
              if (bytes) {
                const aid = uid('aud');
                const ares = await audio.loadBufferFromBytes(aid, bytes, `${cleanName} (Áudio)`, file.type || 'video/mp4', true);
                if (!Array.isArray(state.audioTracks)) state.audioTracks = [];
                state.audioTracks.push({
                  id: aid, name: `${cleanName} (Áudio)`, volume: 100, mute: false, solo: false, pan: 0,
                  speed: 1, voiceFx: 'none', startT: s, trimIn: 0, trimOut: ares.duration, duration: ares.duration,
                });
                nl.vMute = true;
              }
            } catch (_) {}
          }
          recomputeDuration();
          toastMsg(`Vídeo importado: ${cleanName}`);
        } catch (_) {
          toastMsg('Formato de vídeo não suportado');
        }
      } else {
        const url = await new Promise((res, rej) => {
          const r = new FileReader();
          r.onload = () => res(String(r.result || ''));
          r.onerror = rej;
          r.readAsDataURL(file);
        }).catch(() => '');
        if (!url) continue;
        snapHist();
        if (firstReplace) {
          E().replaceElement(firstReplace, { type: 'image', imgUrl: url, name: cleanName });
          firstReplace = null;
        } else {
          const s = Math.round(clamp(curSec, 0, duration) * 10) / 10;
          addLayer('image', { name: cleanName, imgUrl: url, startT: s, endT: Math.round(Math.max(s + 5, duration) * 10) / 10 });
        }
      }
    }
    tlOpen = true;
    syncLayoutClasses(); renderAll(); drawFrame(); scheduleSave();
    } finally {
      if (window.TFLoad) window.TFLoad.end();
    }
  }

  async function extractAudioFromVideo(ly) {
    if (!ly || ly.type !== 'video' || !ly.videoId) return;
    ensureEngines();
    try {
      const bytes = await renderer.cache.getVideoBytes(ly.videoId);
      if (!bytes) { toastMsg('Vídeo não encontrado no cache'); return; }
      const aid = uid('aud');
      const ares = await audio.loadBufferFromBytes(aid, bytes, `${ly.name} (Áudio)`, 'video/mp4', true);
      snapHist();
      if (!Array.isArray(state.audioTracks)) state.audioTracks = [];
      const s = ly.startT || 0;
      const tIn = clamp(ly.trimIn || 0, 0, ares.duration);
      const tOut = ly.trimOut > tIn ? Math.min(ares.duration, ly.trimOut) : ares.duration;
      state.audioTracks.push({
        id: aid, name: `${ly.name} (Áudio)`, volume: 100, mute: false, solo: false, pan: 0,
        speed: ly.speed || 1, voiceFx: 'none', startT: s, trimIn: tIn, trimOut: tOut, duration: ares.duration,
      });
      ly.vMute = true;
      recomputeDuration();
      selLayerId = null; selAudioId = aid; ctxTool = null;
      renderAll(); scheduleSave();
      toastMsg('Áudio extraído para a timeline');
    } catch (_) {
      toastMsg('Este vídeo não possui faixa de áudio');
    }
  }

  function freezeSelVideo(ly) {
    if (!ly || ly.type !== 'video') return;
    snapHist();
    const s = ly.startT || 0, e = ly.endT > s ? ly.endT : duration;
    const freezeLen = 2.0;
    const srcT = renderer.cache.computeVideoSourceTime(ly, curSec, duration);
    const idx = state.layers.findIndex(x => x.id === ly.id);
    const frozen = JSON.parse(JSON.stringify(ly));
    frozen.id = uid('video');
    frozen.name = `${ly.name} (Congelado)`;
    frozen.freezeFrameT = Math.round(srcT * 100) / 100;
    if (curSec > s + 0.15 && curSec < e - 0.15) {
      const origTrimOut = ly.trimOut || ly.vDuration || 5;
      const after = JSON.parse(JSON.stringify(ly));
      after.id = uid('video');
      after.name = `${ly.name} (2)`;
      ly.endT = Math.round(curSec * 100) / 100;
      if (!ly.reverse) ly.trimOut = Math.round(srcT * 100) / 100;
      frozen.startT = ly.endT;
      frozen.endT = Math.round((ly.endT + freezeLen) * 100) / 100;
      after.startT = frozen.endT;
      after.endT = Math.round((e + freezeLen) * 100) / 100;
      if (!ly.reverse) { after.trimIn = Math.round(srcT * 100) / 100; after.trimOut = origTrimOut; }
      state.layers.splice(idx + 1, 0, frozen, after);
    } else {
      frozen.startT = Math.round(curSec * 100) / 100;
      frozen.endT = Math.round((curSec + freezeLen) * 100) / 100;
      state.layers.splice(idx + 1, 0, frozen);
    }
    selLayerId = frozen.id;
    recomputeDuration(); renderAll(); drawFrame(); scheduleSave();
    toastMsg('Quadro congelado por 2.0s');
  }

  // ---- Add / Replace / Split / Copy Helpers ----
  function addLayer(type, overrides = {}) {
    snapHist();
    const extra = Object.assign({}, overrides);
    if ((type === 'boom' || type === 'flash' || type === 'screen') && extra.startT == null && extra.endT == null) {
      const s = Math.round(clamp(curSec, 0, Math.max(0, duration - 0.3)) * 10) / 10;
      const beatDur = 60 / Math.max(40, state.bpm || 126);
      const span = type === 'boom' ? beatDur * 16 : (type === 'screen' ? 3.0 : 0.65);
      extra.startT = s;
      extra.endT = Math.round(clamp(s + span, s + 0.3, duration) * 10) / 10;
    }
    const nl = makeBaseLayer(type, extra);
    if (type === 'bg') state.layers.unshift(nl);
    else state.layers.push(nl);
    selAudioId = null;
    selLayerId = nl.id;
    ctxTool = (type === 'boom' || type === 'flash' || type === 'screen') ? 'edit' : null;
    renderAll(); drawFrame(); scheduleSave();
    return nl;
  }

  function applyOrReplaceFromLibrary(kind, payload) {
    const ly = getSelLayer();
    if (replaceMode && ly) {
      snapHist();
      if (kind === 'vis') E().replaceElement(ly, { type: 'visualizer', visKind: payload.id, name: payload.name, ...payload.def });
      else if (kind === 'shape') E().replaceElement(ly, { type: 'shape', shape: payload.id, name: payload.name });
      else if (kind === 'img') E().replaceElement(ly, { imgUrl: payload.url });
      else if (kind === 'font' && ly.type === 'text') ly.font = payload.id;
      else if (kind === 'fx_preset') { ly.effects = JSON.parse(JSON.stringify(payload.fx)); }
      else if (kind === 'txt_preset' && ly.type === 'text') { Object.assign(ly, payload); }
      replaceMode = false;
      toastMsg(_t('Replaced keeping settings'));
      renderAll(); drawFrame(); scheduleSave();
      return;
    }
    if (kind === 'vis') addLayer('visualizer', { visKind: payload.id, name: payload.name, ...payload.def });
    else if (kind === 'shape') addLayer('shape', { shape: payload.id, name: payload.name });
    else if (kind === 'fx') {
      snapHist();
      const target = fxScope === 'global' ? state.globalEffects : (ly ? ly.effects : state.globalEffects);
      target.push(Object.assign({ id: payload.id, uid: uid('fx'), on: true }, payload.def || {}));
      openDock('fx'); renderTimeline(); drawFrame(); scheduleSave();
    } else if (kind === 'anim' && ly) {
      snapHist();
      C().stampAnimKeyframes(ly, payload.id, curSec, Math.min(duration, curSec + 2.5));
      toastMsg(_t('Animation applied'));
      renderAll(); drawFrame(); scheduleSave();
    } else if (kind === 'comp') {
      snapHist();
      const keepAud = state.audioTracks, keepName = state.name, keepFonts = state.customFonts;
      state = makeComposition(payload.id);
      state.audioTracks = keepAud; state.name = keepName; state.customFonts = keepFonts;
      selLayerId = null; selAudioId = null; ctxTool = null;
      recomputeDuration(); fitStageCanvas(); renderAll(); drawFrame(); scheduleSave();
    } else if (kind === 'fx_preset') {
      snapHist();
      if (ly) ly.effects = JSON.parse(JSON.stringify(payload.fx));
      else state.globalEffects = JSON.parse(JSON.stringify(payload.fx));
      renderAll(); drawFrame(); scheduleSave();
    } else if (kind === 'txt_preset') {
      if (ly && ly.type === 'text') { snapHist(); Object.assign(ly, payload); renderAll(); drawFrame(); scheduleSave(); }
      else addLayer('text', Object.assign({ name: payload.name }, payload));
    }
  }

  function splitAudioAtPlayhead() {
    const tr = getSelAudio();
    if (!tr) return false;
    const s = tr.startT || 0;
    const fullDur = tr.duration || 4;
    const trimIn = tr.trimIn || 0;
    const trimOut = tr.trimOut > trimIn ? tr.trimOut : fullDur;
    const e = s + (trimOut - trimIn);
    if (curSec <= s + 0.12 || curSec >= e - 0.12) {
      toastMsg('Mova a agulha para dentro do áudio para dividir');
      return false;
    }
    snapHist();
    const cutOffset = Math.round((curSec - s) * 100) / 100;
    const splitPoint = Math.round((trimIn + cutOffset) * 100) / 100;
    const nid = uid('aud');
    const buf = audio && audio.buffers.get(tr.id);
    const an = audio && audio.analyses.get(tr.id);
    if (buf) audio.buffers.set(nid, buf);
    if (an) audio.analyses.set(nid, an);
    const copy = Object.assign({}, tr, {
      id: nid, name: `${tr.name} (2)`,
      startT: Math.round(curSec * 100) / 100,
      trimIn: splitPoint, trimOut,
      fadeIn: 0,
    });
    tr.trimOut = splitPoint;
    tr.fadeOut = 0;
    const idx = state.audioTracks.findIndex(x => x.id === tr.id);
    state.audioTracks.splice(idx + 1, 0, copy);
    selAudioId = copy.id;
    recomputeDuration(); renderAll(); drawFrame(); scheduleSave();
    toastMsg('Áudio dividido');
    return true;
  }

  function splitAtPlayhead() {
    const ly = getSelLayer();
    if (!ly) {
      if (getSelAudio()) splitAudioAtPlayhead();
      return;
    }
    const s = ly.startT || 0, e = ly.endT > s ? ly.endT : duration;
    if (curSec <= s + 0.1 || curSec >= e - 0.1) {
      toastMsg('Mova a agulha para dentro da camada para dividir');
      return;
    }
    snapHist();
    const copy = JSON.parse(JSON.stringify(ly));
    copy.id = uid(copy.type); copy.name = `${ly.name} (2)`;
    const splitT = Math.round(curSec * 100) / 100;
    if (ly.type === 'video' && ly.freezeFrameT == null) {
      const cutSrcT = renderer && renderer.cache
        ? Math.round(renderer.cache.computeVideoSourceTime(ly, curSec, duration) * 100) / 100
        : ((ly.trimIn || 0) + (curSec - s) * (ly.speed ?? 1));
      const origIn = ly.trimIn || 0;
      const origOut = ly.trimOut > origIn ? ly.trimOut : (ly.vDuration || 5);
      ly.endT = splitT;
      copy.startT = splitT;
      copy.endT = Math.round(e * 100) / 100;
      if (ly.reverse) {
        ly.trimIn = cutSrcT;
        copy.trimIn = origIn;
        copy.trimOut = cutSrcT;
      } else {
        ly.trimOut = cutSrcT;
        copy.trimIn = cutSrcT;
        copy.trimOut = origOut;
      }
    } else {
      ly.endT = splitT;
      copy.startT = splitT;
      copy.endT = e;
    }
    const idx = state.layers.findIndex(x => x.id === ly.id);
    state.layers.splice(idx + 1, 0, copy);
    selLayerId = copy.id;
    renderAll(); drawFrame(); scheduleSave();
    toastMsg('Clipe dividido');
  }

  function copySelLayer() {
    const ly = getSelLayer();
    if (!ly || ly.type === 'bg') { toastMsg('Selecione uma camada para copiar'); return; }
    clipboardLayer = JSON.parse(JSON.stringify(ly));
    syncTlToolBtns();
    toastMsg(`Copiado: ${ly.name}`);
  }

  function pasteCopiedLayer() {
    if (!clipboardLayer) { toastMsg('Nada copiado ainda'); return; }
    snapHist();
    const cp = JSON.parse(JSON.stringify(clipboardLayer));
    cp.id = uid(cp.type);
    cp.name = `${clipboardLayer.name} (Cópia)`;
    const oldS = cp.startT || 0, oldE = cp.endT > oldS ? cp.endT : Math.min(duration, oldS + 4);
    const len = Math.max(0.4, oldE - oldS);
    cp.startT = Math.round(clamp(curSec, 0, Math.max(0, duration - 0.4)) * 10) / 10;
    cp.endT = Math.round(clamp(cp.startT + len, cp.startT + 0.4, duration) * 10) / 10;
    if (cp.x != null) cp.x = clamp((cp.x ?? 50) + 4, 5, 95);
    state.layers.push(cp);
    selAudioId = null;
    selLayerId = cp.id;
    renderAll(); drawFrame(); scheduleSave();
    toastMsg(`Colado: ${cp.name}`);
  }

  function dupSelLayer() {
    const ly = getSelLayer();
    if (!ly || ly.type === 'bg') return;
    snapHist();
    const cp = JSON.parse(JSON.stringify(ly));
    cp.id = uid(cp.type);
    cp.name = `${ly.name} 2`;
    if (cp.x != null && ly.type !== 'boom' && ly.type !== 'flash' && ly.type !== 'screen') cp.x = clamp((cp.x ?? 50) + 5, 0, 100);
    state.layers.push(cp);
    selLayerId = cp.id;
    renderAll(); drawFrame(); scheduleSave();
  }

  function dupSelAudio() {
    const tr = getSelAudio();
    if (!tr) return;
    snapHist();
    const nid = uid('aud');
    const buf = audio && audio.buffers.get(tr.id);
    const an = audio && audio.analyses.get(tr.id);
    if (buf) audio.buffers.set(nid, buf);
    if (an) audio.analyses.set(nid, an);
    const cp = Object.assign({}, tr, { id: nid, name: `${tr.name} 2`, startT: Math.round(((tr.startT || 0) + 1) * 100) / 100 });
    state.audioTracks.push(cp);
    selAudioId = nid;
    recomputeDuration(); renderAll(); scheduleSave();
  }

  function delSelItem() {
    const ly = getSelLayer();
    if (ly) {
      if (ly.type === 'bg') { toastMsg('Use Cenário para editar o fundo'); return; }
      snapHist();
      state.layers = state.layers.filter(l => l.id !== ly.id && l.parentId !== ly.id);
      selLayerId = null; ctxTool = null;
      renderAll(); drawFrame(); scheduleSave();
      return;
    }
    const tr = getSelAudio();
    if (tr) {
      snapHist();
      if (audio) audio.removeTrack(tr.id);
      state.audioTracks = state.audioTracks.filter(x => x.id !== tr.id);
      selAudioId = null; ctxTool = null;
      recomputeDuration(); renderAll(); scheduleSave();
    }
  }

  function rippleDelSelItem() {
    const ly = getSelLayer();
    if (ly) {
      if (ly.type === 'bg') { toastMsg('Use Cenário para editar o fundo'); return; }
      snapHist();
      const s = ly.startT || 0;
      const e = ly.endT > s ? ly.endT : duration;
      const gap = Math.max(0, e - s);
      const delType = ly.type;
      state.layers = state.layers.filter(l => l.id !== ly.id && l.parentId !== ly.id);
      if (gap > 0.02) {
        state.layers.forEach(l => {
          if (l.type === 'bg' || l.type !== delType) return;
          const ls = l.startT || 0;
          if (ls >= e - 0.12) {
            const le = l.endT > ls ? l.endT : duration;
            l.startT = Math.max(s, Math.round((ls - gap) * 100) / 100);
            if (l.endT > 0) l.endT = Math.max(l.startT + 0.1, Math.round((le - gap) * 100) / 100);
          }
        });
      }
      selLayerId = null; ctxTool = null;
      recomputeDuration(); renderAll(); drawFrame(); scheduleSave();
      toastMsg('Clipe excluído e espaço fechado');
      return;
    }
    const tr = getSelAudio();
    if (tr) {
      snapHist();
      const s = tr.startT || 0;
      const tIn = tr.trimIn || 0;
      const fullDur = tr.duration || 4;
      const tOut = tr.trimOut > tIn ? tr.trimOut : fullDur;
      const gap = Math.max(0, (tOut - tIn) / Math.max(0.25, tr.speed || 1));
      if (audio) audio.removeTrack(tr.id);
      state.audioTracks = state.audioTracks.filter(x => x.id !== tr.id);
      if (gap > 0.02) {
        state.audioTracks.forEach(a => {
          if ((a.startT || 0) >= s + gap - 0.12) {
            a.startT = Math.max(s, Math.round(((a.startT || 0) - gap) * 100) / 100);
          }
        });
      }
      selAudioId = null; ctxTool = null;
      recomputeDuration(); renderAll(); scheduleSave();
      toastMsg('Áudio excluído e espaço fechado');
    }
  }

  function getFrameDur() {
    return 1 / Math.max(15, expCfg.fps || 30);
  }

  function stepFrame(dir) {
    if (audio && audio.isPlaying) stopPlayback();
    const dt = getFrameDur();
    const next = clamp(curSec + dir * dt, 0, duration);
    seekTo(Math.round(next * 1000) / 1000);
  }

  function collectCutPoints() {
    const pts = new Set([0, Math.round(duration * 100) / 100]);
    (state.markers || []).forEach(m => pts.add(Math.round((m.t || 0) * 100) / 100));
    (state.layers || []).forEach(l => {
      if (l.type === 'bg') return;
      if ((l.startT || 0) > 0) pts.add(Math.round((l.startT || 0) * 100) / 100);
      if ((l.endT || 0) > 0) pts.add(Math.round(l.endT * 100) / 100);
    });
    (state.audioTracks || []).forEach(a => {
      const s = a.startT || 0;
      const tIn = a.trimIn || 0;
      const tOut = a.trimOut > tIn ? a.trimOut : (a.duration || 4);
      const len = (tOut - tIn) / Math.max(0.25, a.speed || 1);
      pts.add(Math.round(s * 100) / 100);
      pts.add(Math.round((s + len) * 100) / 100);
    });
    return Array.from(pts).sort((a, b) => a - b);
  }

  function jumpToCut(dir) {
    if (audio && audio.isPlaying) stopPlayback();
    const pts = collectCutPoints();
    if (dir < 0) {
      const prev = pts.filter(t => t < curSec - 0.04).pop();
      seekTo(prev != null ? prev : 0);
    } else {
      const nxt = pts.find(t => t > curSec + 0.04);
      seekTo(nxt != null ? nxt : duration);
    }
  }

  function collectSnapTargets(excludeId) {
    const targets = [0, Math.round(curSec * 100) / 100];
    (state.markers || []).forEach(m => targets.push(m.t || 0));
    (state.layers || []).forEach(l => {
      if (l.id === excludeId || l.type === 'bg') return;
      targets.push(l.startT || 0);
      targets.push(l.endT > (l.startT || 0) ? l.endT : duration);
    });
    (state.audioTracks || []).forEach(a => {
      if (a.id === excludeId) return;
      const s = a.startT || 0;
      const tIn = a.trimIn || 0;
      const tOut = a.trimOut > tIn ? a.trimOut : (a.duration || 4);
      targets.push(s);
      targets.push(s + Math.max(0.2, (tOut - tIn) / Math.max(0.25, a.speed || 1)));
    });
    return targets;
  }

  function snapTimeValue(val, targets, fallbackStep) {
    if (!snapEnabled) return { t: Math.round(val * 100) / 100, snappedAt: null };
    const magTol = Math.min(0.28, Math.max(0.05, 10 / Math.max(15, tlZoom)));
    let best = null, bestD = magTol;
    for (let i = 0; i < targets.length; i++) {
      const d = Math.abs(val - targets[i]);
      if (d < bestD) { bestD = d; best = targets[i]; }
    }
    if (best !== null) return { t: Math.round(best * 100) / 100, snappedAt: best };
    const g = Math.round(val / fallbackStep) * fallbackStep;
    return { t: Math.round(g * 100) / 100, snappedAt: null };
  }

  let _trimTipEl = null;
  function showTrimTip(clientX, clientY, text) {
    if (!_trimTipEl) {
      _trimTipEl = document.createElement('div');
      _trimTipEl.className = 'v2-trim-tip';
      document.body.appendChild(_trimTipEl);
    }
    _trimTipEl.textContent = text;
    _trimTipEl.style.left = `${Math.round(clientX)}px`;
    _trimTipEl.style.top = `${Math.round(clientY)}px`;
    _trimTipEl.style.display = 'block';
  }
  function hideTrimTip() {
    if (_trimTipEl) _trimTipEl.style.display = 'none';
  }
  function showSnapLine(t) {
    const el = modal && modal.querySelector('#v2-snap-line');
    if (!el) return;
    const thWNow = parseFloat(getComputedStyle(modal).getPropertyValue('--v2-th-w')) || (thSlim ? 44 : 196);
    el.style.left = `${Math.round(t * tlZoom)}px`;
    el.style.transform = `translateX(var(--v2-th-w, ${thWNow}px))`;
    el.classList.add('on');
  }
  function hideSnapLine() {
    const el = modal && modal.querySelector('#v2-snap-line');
    if (el) el.classList.remove('on');
  }

  function applyVideoSpeed(ly, nextSpd) {
    const spd = clamp(Math.round(nextSpd * 100) / 100, 0.1, 6);
    ly.speed = spd;
    if (ly.type === 'video' && ly.freezeFrameT == null && (!ly.speedCurve || ly.speedCurve === 'none')) {
      const rec = renderer && renderer.cache ? renderer.cache.getVideo(ly.videoId) : null;
      const vidDur = rec ? rec.duration : (ly.vDuration || 5);
      const tIn = ly.trimIn || 0;
      const tOut = ly.trimOut > tIn ? ly.trimOut : vidDur;
      const srcSpan = Math.max(0.1, tOut - tIn);
      const s = ly.startT || 0;
      ly.endT = Math.round((s + Math.max(0.2, srcSpan / spd)) * 100) / 100;
      recomputeDuration();
    }
  }

  function getAnimatablePropsFor(ly) {
    const list = ANIMATABLE_PROPS.filter(([k]) => {
      if (ly.type === 'visualizer') return true;
      if (ly.type === 'text') return k !== 'sens' && k !== 'thickness' && k !== 'count';
      return k !== 'sens' && k !== 'thickness' && k !== 'count' && k !== 'size';
    });
    (ly.effects || []).forEach(fx => {
      if (fx.amount != null) {
        const def = C().EFFECTS.find(e => e.id === fx.id);
        const mx = fx.id === 'hue' ? 360 : (fx.id === 'brightness' || fx.id === 'contrast' || fx.id === 'saturation' ? 250 : 100);
        list.push([`fx:${fx.id}:amount`, `FX: ${def ? def.name : fx.id}`, 0, mx, 1, '']);
      }
    });
    return list;
  }

  const ANIMATABLE_KEY_SET = new Set(ANIMATABLE_PROPS.map(p => p[0]));

  function getPropRawValue(ly, pk) {
    if (!ly) return 0;
    if (pk.startsWith('fx:')) {
      const fid = pk.split(':')[1] || '';
      const fx = (ly.effects || []).find(f => f.id === fid);
      return fx && fx.amount != null ? fx.amount : 0;
    }
    if (pk === 'scaleX' || pk === 'scaleY') return ly[pk] ?? ly.scale ?? 100;
    if (pk === 'x' || pk === 'y') return ly[pk] ?? 50;
    if (pk === 'opacity') return ly.opacity ?? 100;
    return ly[pk] ?? 0;
  }

  function setPropRawValue(ly, pk, val) {
    if (!ly) return;
    if (pk.startsWith('fx:')) {
      const fid = pk.split(':')[1] || '';
      const fx = (ly.effects || []).find(f => f.id === fid);
      if (fx) fx.amount = val;
      return;
    }
    ly[pk] = val;
    if (pk === 'scaleX' && ly.scaleY == null) ly.scaleY = val;
  }

  function evalCurrentPropValue(ly, pk) {
    const base = getPropRawValue(ly, pk);
    const lane = ly && ly.propKf && ly.propKf[pk];
    if (Array.isArray(lane) && lane.length) {
      return E().evalPropLane(lane, base, curSec);
    }
    return base;
  }

  function upsertKeyframe(ly, pk, t, v, ease) {
    if (!ly.propKf) ly.propKf = {};
    if (!Array.isArray(ly.propKf[pk])) ly.propKf[pk] = [];
    const rt = Math.round(clamp(t, 0, duration) * 20) / 20;
    const lane = ly.propKf[pk];
    const idx = lane.findIndex(k => Math.abs(k.t - rt) < 0.08);
    if (idx >= 0) {
      lane[idx].v = v;
      if (ease) lane[idx].ease = ease;
    } else {
      lane.push({ t: rt, v, ease: ease || 'smooth', cp: null });
    }
    lane.sort((a, b) => a.t - b.t);
    expandedAuto.add(ly.id);
  }

  function toggleKeyframeAtNow(ly, pk) {
    if (!ly) return;
    if (!ly.propKf) ly.propKf = {};
    const lane = Array.isArray(ly.propKf[pk]) ? ly.propKf[pk] : [];
    const idx = lane.findIndex(k => Math.abs(k.t - curSec) < 0.08);
    snapHist();
    if (idx >= 0) {
      lane.splice(idx, 1);
      ly.propKf[pk] = lane;
      toastMsg('Keyframe removido');
    } else {
      const val = Math.round(evalCurrentPropValue(ly, pk) * 100) / 100;
      upsertKeyframe(ly, pk, curSec, val, 'smooth');
      toastMsg(`Keyframe gravado em ${fmtTime(curSec, true)}`);
    }
    if (tlOpen) renderTimeline();
    if (dockOpen) renderDock();
    drawFrame(); scheduleSave();
  }

  function getSmartAudioRange(prop) {
    if (prop === 'opacity') return [40, 100];
    if (prop === 'rot') return [-15, 15];
    if (prop === 'skewX') return [-16, 16];
    if (prop === 'x' || prop === 'y') return [50, 42];
    if (prop === 'sens') return [0.9, 2.4];
    if (prop === 'thickness') return [2, 8];
    return [94, 124];
  }

  function syncHeader() {
    if (!modal) return;
    const t = modal.querySelector('#v2-title'); if (t) t.value = state.name || 'Video';
    const a = modal.querySelector('#v2-asp'); if (a) a.value = state.aspect || '16:9';
    const b = modal.querySelector('#v2-bpm');
    if (b) {
      const bpmVal = state.bpm || 126;
      const bz = state.beatZoom || 0;
      const bm = state.beatMode || 'hybrid';
      const tag = bz > 0 ? (bm === 'bpm' ? ` · BPM ${bz}%` : bm === 'audio' ? ` · Áudio ${bz}%` : ` · ${bz}%`) : '';
      b.textContent = `${bpmVal} BPM${tag}`;
      b.classList.toggle('on', bz > 0 && bm === 'bpm');
      b.classList.toggle('has', bz > 0 && bm !== 'bpm');
      b.title = bz > 0
        ? `Tempo e Pulo da Tela: ${bpmVal} BPM (${bm === 'bpm' ? 'Só BPM, sem áudio' : bm === 'audio' ? 'Só Áudio' : 'Misto'}) · ${bz}%`
        : 'Abrir Tempo (BPM) e Pulo da Tela (Só BPM / Misto / Só Áudio)';
    }
    const q = modal.querySelector('#v2-qual'); if (q) q.value = previewQuality;
    const pf = modal.querySelector('#v2-perf'); if (pf) pf.classList.toggle('on', perfMode);
  }

  // =========================================================================
  // Build Keyframe-Mode-Matched Studio DOM (Zero emojis, huge Visualizer stage)
  // =========================================================================
  function buildDOM() {
    if (modal) return;
    modal = document.createElement('div');
    modal.id = 'tf-vis-studio';
    modal.className = 'off v2-root';
    modal.innerHTML =
      `<header id="v2-top" class="v2-top">` +
        `<div class="v2-tl">` +
          `<button type="button" class="ibtn" id="v2-back" aria-label="Back">${ic('back')}</button>` +
          `<input type="text" id="v2-title" class="v2-pname" spellcheck="false" aria-label="Project name">` +
          `<select id="v2-asp" class="v2-sel" aria-label="${_t('Format')}"><option value="16:9">16:9</option><option value="9:16">9:16</option><option value="1:1">1:1</option><option value="4:3">4:3</option><option value="4:5">4:5</option><option value="21:9">21:9</option></select>` +
        `</div>` +
        `<div class="v2-tr">` +
          `<button type="button" class="v2-icb" id="v2-undo" disabled title="Undo">${ic('undo')}</button>` +
          `<button type="button" class="v2-icb" id="v2-redo" disabled title="Redo">${ic('redo')}</button>` +
          `<button type="button" class="v2-icb" id="v2-open-file" title="Abrir .forgue">${ic('folder')}</button>` +
          `<button type="button" class="v2-icb" id="v2-save-file" title="Salvar .forgue">${ic('save')}</button>` +
          `<button type="button" class="v2-primary" id="v2-export">${ic('download')}<span>${_t('Export')}</span></button>` +
        `</div>` +
      `</header>` +

      `<div class="v2-mid">` +
        `<main class="v2-stage" id="v2-stage">` +
          `<div class="v2-cvwrap" id="v2-cvwrap">` +
            `<div class="v2-cvbox" id="v2-cvbox"><canvas id="v2-cv"></canvas></div>` +
          `</div>` +

          `<div class="v2-zoompill">` +
            `<button type="button" id="v2-guides" title="Guides">${ic('guides')}</button>` +
            `<select id="v2-qual" class="v2-qsel" title="${_t('Quality')}">` +
              `<option value="low">42%</option><option value="med">65%</option><option value="high" selected>85%</option><option value="orig">100%</option>` +
            `</select>` +
            `<button type="button" id="v2-perf" title="${_t('Perf Mode')}">${ic('zap')}</button>` +
          `</div>` +

          `<div class="v2-stagebar off" id="v2-stagebar">` +
            `<b id="v2-sb-name">Layer</b>` +
            `<button type="button" data-align="centerX" title="Center X">${ic('alignX')}</button>` +
            `<button type="button" data-align="centerY" title="Center Y">${ic('alignY')}</button>` +
            `<button type="button" data-align="center" title="Center">${ic('alignC')}</button>` +
            `<button type="button" id="v2-sb-dist" title="${_t('Distribute')}">${ic('dist')}</button>` +
          `</div>` +
        `</main>` +
      `</div>` +

      `<section class="v2-tlwrap" id="v2-tlwrap">` +
        `<div class="v2-tbar">` +
          `<div class="v2-tbl">` +
            `<button type="button" class="v2-icb nav" id="v2-rew" title="Início">${ic('skipBack')}</button>` +
            `<button type="button" class="v2-icb nav" id="v2-prev-cut" title="Corte anterior">${ic('left')}</button>` +
            `<button type="button" class="v2-icb nav" id="v2-prev-f" title="-1 quadro (←)">${ic('minus')}</button>` +
            `<button type="button" class="v2-play" id="v2-play" title="Play (Espaço)">${ic('play')}</button>` +
            `<button type="button" class="v2-icb nav" id="v2-next-f" title="+1 quadro (→)">${ic('plus')}</button>` +
            `<button type="button" class="v2-icb nav" id="v2-next-cut" title="Próximo corte">${ic('right')}</button>` +
            `<button type="button" class="v2-icb on" id="v2-loop" title="Loop">${ic('repeat')}</button>` +
            `<span class="v2-tc" id="v2-tc">00:00.0 / 00:20.0</span>` +
            `<button type="button" class="v2-pill" id="v2-bpm" title="Tempo (BPM) e Pulo da Tela">126 BPM</button>` +
          `</div>` +
          `<div class="v2-tbr">` +
            `<button type="button" class="v2-icb" id="v2-tl-tog" title="${_t('Timeline')}">${ic('down')}</button>` +
          `</div>` +
        `</div>` +
        `<div class="v2-tlmain" id="v2-tlmain">` +
          `<div class="v2-tltools">` +
            `<button type="button" class="v2-mini" id="v2-add-grp">${ic('folderPlus')}<span>${_t('Add Group')}</span></button>` +
            `<button type="button" class="v2-mini" id="v2-add-mk">${ic('marker')}<span>${_t('Add Marker')}</span></button>` +
            `<button type="button" class="v2-mini" id="v2-copy" title="Copiar camada">${ic('copy')}<span>Copiar</span></button>` +
            `<button type="button" class="v2-mini" id="v2-paste" title="Colar na agulha" disabled>${ic('clipboard')}<span>Colar</span></button>` +
            `<button type="button" class="v2-mini on" id="v2-snap">${ic('snap')}<span>${_t('Snap')}</span></button>` +
            `<span class="v2-sp"></span>` +
            `<div class="v2-tzbar" title="${_t('Timeline zoom')}">` +
              `<button type="button" class="v2-icb sm" id="v2-tzm" title="Zoom -">${ic('minus')}</button>` +
              `<input type="range" class="v2-tzrange" id="v2-tzrange" min="15" max="320" step="1" value="${Math.round(tlZoom)}" aria-label="${_t('Timeline zoom')}">` +
              `<button type="button" class="v2-icb sm" id="v2-tzp" title="Zoom +">${ic('plus')}</button>` +
              `<span class="v2-tzval" id="v2-tzval">${Math.round(tlZoom)}px/s</span>` +
              `<button type="button" class="v2-mini" id="v2-tzfit" title="${_t('Fit')}">${ic('fit')}<span>${_t('Fit')}</span></button>` +
            `</div>` +
          `</div>` +
          `<div class="v2-tlbody" id="v2-tlbody"></div>` +
          `<div class="v2-cap-sheet off" id="v2-cap-sheet"></div>` +
        `</div>` +
        `<div class="v2-ctxbar" id="v2-ctxbar"></div>` +
      `</section>` +

      `<div class="v2-md off" id="v2-expmd"></div>` +
      `<div class="v2-md off" id="v2-bpmmd"></div>` +
      `<input type="file" id="v2-audfi" accept="audio/*" multiple hidden>` +
      `<input type="file" id="v2-vidfi" accept="video/*,image/*" multiple hidden>` +
      `<input type="file" id="v2-imgfi" accept="image/*" hidden>` +
      `<input type="file" id="v2-bgimgfi" accept="image/*" hidden>` +
      `<input type="file" id="v2-fontfi" accept=".ttf,.otf,.woff,.woff2" hidden>` +
      `<input type="file" id="v2-tvfi" accept=".forgue,.forge,.tooneditor,.toonvisualizer,.json,application/json" hidden>`;

    document.body.appendChild(modal);
    wireStaticEvents();
  }

  function wireStaticEvents() {
    modal.querySelector('#v2-back').onclick = () => { closeWithDoor(); };
    modal.querySelector('#v2-title').oninput = e => { state.name = e.target.value; scheduleSave(); };
    modal.querySelector('#v2-asp').onchange = e => { snapHist(); state.aspect = e.target.value; fitStageCanvas(); drawFrame(); scheduleSave(); };
    modal.querySelector('#v2-undo').onclick = undo;
    modal.querySelector('#v2-redo').onclick = redo;
    modal.querySelector('#v2-qual').onchange = e => { previewQuality = e.target.value; drawFrame(); };
    modal.querySelector('#v2-perf').onclick = () => { perfMode = !perfMode; syncHeader(); drawFrame(); };
    modal.querySelector('#v2-save-file').onclick = downloadToonVis;
    modal.querySelector('#v2-open-file').onclick = () => modal.querySelector('#v2-tvfi').click();
    modal.querySelector('#v2-tvfi').onchange = e => { importToonVisFile(e.target.files[0]); e.target.value = ''; };
    modal.querySelector('#v2-export').onclick = () => { exportModalOpen = true; renderExportModal(); };

    modal.querySelector('#v2-audfi').onchange = e => { importAudioFiles(e.target.files); e.target.value = ''; };
    modal.querySelector('#v2-vidfi').onchange = e => {
      const files = e.target.files;
      const ly = replaceMode ? getSelLayer() : null;
      replaceMode = false;
      importMediaFiles(files, ly);
      e.target.value = '';
    };
    modal.querySelector('#v2-fontfi').onchange = e => { importFontFile(e.target.files[0]); e.target.value = ''; };
    modal.querySelector('#v2-imgfi').onchange = e => {
      const f = e.target.files[0]; e.target.value = '';
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        const url = String(r.result || '');
        const ly = getSelLayer();
        if (replaceMode && ly) applyOrReplaceFromLibrary('img', { url });
        else if (ly && (ly.type === 'image' || ly.type === 'char' || ly.type === 'draw' || ly.type === 'bg')) {
          snapHist(); ly.imgUrl = url; if (ly.type === 'bg') ly.mode = 'image'; drawFrame(); renderCtxTray(); scheduleSave();
        } else addLayer('image', { name: f.name.replace(/\.[^.]+$/, '').slice(0, 22), imgUrl: url });
      };
      r.readAsDataURL(f);
    };
    modal.querySelector('#v2-bgimgfi').onchange = e => {
      const f = e.target.files[0]; e.target.value = '';
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        snapHist();
        const bg = getOrCreateBgLayer();
        bg.imgUrl = String(r.result || '');
        bg.mode = 'image';
        drawFrame(); renderDock(); scheduleSave();
      };
      r.readAsDataURL(f);
    };

    // Stage guides toggle (stage auto-fits cleanly)
    modal.querySelector('#v2-guides').onclick = e => { showGuides = !showGuides; e.currentTarget.classList.toggle('on', showGuides); drawFrame(); };

    // Minimal floating selection bar (align + distribute + delete)
    modal.querySelectorAll('[data-align]').forEach(b => b.onclick = () => {
      const ly = getSelLayer(); if (!ly) return;
      snapHist(); E().alignLayer(ly, b.dataset.align); drawFrame(); scheduleSave();
    });
    modal.querySelector('#v2-sb-dist').onclick = () => { snapHist(); E().distributeLayers(state.layers, 'x'); drawFrame(); scheduleSave(); };

    // Transport & timeline bar
    modal.querySelector('#v2-rew').onclick = () => seekTo(0);
    modal.querySelector('#v2-prev-cut').onclick = () => jumpToCut(-1);
    modal.querySelector('#v2-prev-f').onclick = () => stepFrame(-1);
    modal.querySelector('#v2-next-f').onclick = () => stepFrame(1);
    modal.querySelector('#v2-next-cut').onclick = () => jumpToCut(1);
    modal.querySelector('#v2-play').onclick = () => { if (audio && audio.isPlaying) stopPlayback(); else startPlayback(); };
    modal.querySelector('#v2-loop').onclick = e => { loopOn = !loopOn; e.currentTarget.classList.toggle('on', loopOn); };
    modal.querySelector('#v2-bpm').onclick = () => renderBpmModal();
    const addAudBtn = modal.querySelector('#v2-add-aud');
    if (addAudBtn) addAudBtn.onclick = () => modal.querySelector('#v2-audfi').click();
    modal.querySelector('#v2-tl-tog').onclick = () => {
      tlOpen = !tlOpen;
      if (tlOpen) renderTimeline();
      syncLayoutClasses();
    };
    modal.querySelector('#v2-add-grp').onclick = () => addLayer('group', { name: `Grupo ${state.layers.filter(x => x.type === 'group').length + 1}` });
    modal.querySelector('#v2-add-mk').onclick = () => {
      snapHist();
      if (!Array.isArray(state.markers)) state.markers = [];
      state.markers.push({ id: uid('mk'), t: Math.round(curSec * 10) / 10, label: `M${state.markers.length + 1}` });
      state.markers.sort((a, b) => a.t - b.t);
      renderTimeline(); scheduleSave();
    };
    modal.querySelector('#v2-copy').onclick = copySelLayer;
    modal.querySelector('#v2-paste').onclick = pasteCopiedLayer;
    modal.querySelector('#v2-snap').onclick = e => { snapEnabled = !snapEnabled; e.currentTarget.classList.toggle('on', snapEnabled); };
    modal.querySelector('#v2-tzm').onclick = () => setTimelineZoom(tlZoom * 0.76);
    modal.querySelector('#v2-tzp').onclick = () => setTimelineZoom(tlZoom * 1.32);
    modal.querySelector('#v2-tzrange').oninput = e => setTimelineZoom(parseFloat(e.target.value) || 80);
    modal.querySelector('#v2-tzfit').onclick = fitTimelineZoom;

    // Timeline Wheel Zoom (Ctrl/Cmd/Alt + Wheel anywhere in timeline, OR plain wheel on ruler) + 2-finger pinch zoom
    const tlBodyEl = modal.querySelector('#v2-tlbody');
    if (tlBodyEl) {
      tlBodyEl.addEventListener('wheel', e => {
        const onRuler = !!(e.target && e.target.closest('#v2-ruler'));
        if (e.ctrlKey || e.metaKey || e.altKey || onRuler) {
          e.preventDefault();
          const factor = e.deltaY < 0 ? 1.16 : 0.86;
          setTimelineZoom(tlZoom * factor, e.clientX);
        }
      }, { passive: false });

      let pinchDist = 0, pinchZoom0 = 80, pinchMidX = 0;
      tlBodyEl.addEventListener('touchstart', e => {
        if (e.touches.length === 2) {
          pinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
          pinchZoom0 = tlZoom;
          pinchMidX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        }
      }, { passive: true });
      tlBodyEl.addEventListener('touchmove', e => {
        if (e.touches.length === 2 && pinchDist > 10) {
          e.preventDefault();
          const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
          setTimelineZoom(pinchZoom0 * (d / pinchDist), pinchMidX);
        }
      }, { passive: false });
      tlBodyEl.addEventListener('touchend', e => { if (e.touches.length < 2) pinchDist = 0; }, { passive: true });
    }

    // Canvas direct manipulation (select, move, scale, rotate)
    const cv = modal.querySelector('#v2-cv');
    const toPt = e => {
      const r = cv.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / Math.max(1, r.width)) * cv.width,
        y: ((e.clientY - r.top) / Math.max(1, r.height)) * cv.height,
        px: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
        py: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
      };
    };

    modal.querySelector('#v2-stage').addEventListener('pointerdown', e => {
      if (e.target.id === 'v2-stage' || e.target.id === 'v2-cvwrap' || e.target.id === 'v2-cvbox') {
        if (selLayerId || selAudioId || ctxTool) selectItem(null, null, null);
      }
    });

    cv.addEventListener('pointerdown', e => {
      stagePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      // 2-finger pinch resize for selected visual layer
      if (stagePointers.size === 2) {
        const ly = getSelLayer();
        if (ly && !ly.lock && ly.type !== 'bg' && ly.type !== 'boom' && ly.type !== 'flash' && ly.type !== 'screen' && ly.type !== 'group') {
          const pts = Array.from(stagePointers.values());
          const d0 = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (d0 > 12) {
            snapHist();
            stageDrag = null;
            stagePinch = { ly, d0, ox: ly.scaleX ?? 100, oy: ly.scaleY ?? 100 };
          }
        }
        return;
      }

      const pt = toPt(e);
      if (selLayerId && renderer.lastBoxes.has(selLayerId)) {
        const g = renderer.lastBoxes.get(selLayerId);
        const ly = getSelLayer();
        if (ly && !ly.lock) {
          const rad = (-g.rot * Math.PI) / 180;
          const lx = (pt.x - g.cx) * Math.cos(rad) - (pt.y - g.cy) * Math.sin(rad);
          const ly2 = (pt.x - g.cx) * Math.sin(rad) + (pt.y - g.cy) * Math.cos(rad);
          const hr = Math.max(20, cv.height / 26);
          if (Math.hypot(lx, ly2 + g.h / 2 + Math.max(6, cv.height / 95) * 3.1) < hr) {
            snapHist();
            stageDrag = { mode: 'rot', ly, cx: g.cx, cy: g.cy, sa: Math.atan2(pt.y - g.cy, pt.x - g.cx), orig: ly.rot || 0 };
            try { cv.setPointerCapture(e.pointerId); } catch (_) {}
            return;
          }
          if (Math.hypot(Math.abs(lx) - g.w / 2, Math.abs(ly2) - g.h / 2) < hr) {
            snapHist();
            stageDrag = { mode: 'scale', ly, cx: g.cx, cy: g.cy, sd: Math.max(12, Math.hypot(pt.x - g.cx, pt.y - g.cy)), ox: ly.scaleX ?? 100, oy: ly.scaleY ?? 100 };
            try { cv.setPointerCapture(e.pointerId); } catch (_) {}
            return;
          }
        }
      }
      let hit = null;
      for (let i = state.layers.length - 1; i >= 0; i--) {
        const ly = state.layers[i];
        if (!ly.on || ly.lock || ly.type === 'bg' || ly.type === 'group' || ly.type === 'boom' || ly.type === 'flash' || ly.type === 'screen') continue;
        const b = renderer.lastBoxes.get(ly.id);
        if (!b) continue;
        if (Math.abs(pt.x - b.cx) <= b.w * 0.56 && Math.abs(pt.y - b.cy) <= b.h * 0.56) { hit = ly; break; }
      }
      if (!hit) { selectItem(null, null, null); return; }
      snapHist();
      selAudioId = null;
      selLayerId = hit.id;
      stageDrag = { mode: 'move', ly: hit, dx: (hit.x ?? 50) - pt.px, dy: (hit.y ?? 50) - pt.py };
      try { cv.setPointerCapture(e.pointerId); } catch (_) {}
      renderCtxBar(); drawFrame(); if (dockOpen) renderDock(); if (tlOpen) renderTimeline();
    });

    cv.addEventListener('pointermove', e => {
      if (stagePointers.has(e.pointerId)) stagePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (stagePinch && stagePointers.size >= 2) {
        const pts = Array.from(stagePointers.values());
        const d = Math.max(12, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y));
        const r = d / stagePinch.d0;
        stagePinch.ly.scaleX = Math.round(clamp(stagePinch.ox * r, 8, 300));
        stagePinch.ly.scaleY = Math.round(clamp(stagePinch.oy * r, 8, 300));
        drawFrame();
        return;
      }
      if (!stageDrag) return;
      const pt = toPt(e), ly = stageDrag.ly;
      snapGuides = [];
      if (stageDrag.mode === 'move') {
        let nx = clamp(pt.px + stageDrag.dx, -30, 130);
        let ny = clamp(pt.py + stageDrag.dy, -30, 130);
        if (snapEnabled) {
          for (const t of [50, 25, 75]) {
            if (Math.abs(nx - t) < 1.8) { nx = t; snapGuides.push({ axis: 'x', pos: t }); }
            if (Math.abs(ny - t) < 1.8) { ny = t; snapGuides.push({ axis: 'y', pos: t }); }
          }
        }
        ly.x = Math.round(nx * 10) / 10; ly.y = Math.round(ny * 10) / 10;
      } else if (stageDrag.mode === 'scale') {
        const d = Math.max(8, Math.hypot(pt.x - stageDrag.cx, pt.y - stageDrag.cy));
        const r = d / stageDrag.sd;
        ly.scaleX = Math.round(clamp(stageDrag.ox * r, 8, 300));
        ly.scaleY = Math.round(clamp(stageDrag.oy * r, 8, 300));
      } else if (stageDrag.mode === 'rot') {
        ly.rot = Math.round(stageDrag.orig + ((Math.atan2(pt.y - stageDrag.cy, pt.x - stageDrag.cx) - stageDrag.sa) * 180) / Math.PI);
      }
      drawFrame();
    });
    const endDrag = e => {
      if (e) stagePointers.delete(e.pointerId);
      if (stagePinch && stagePointers.size < 2) {
        const pLy = stagePinch.ly;
        stagePinch = null;
        if (autoKf && pLy) {
          upsertKeyframe(pLy, 'scaleX', curSec, pLy.scaleX);
          upsertKeyframe(pLy, 'scaleY', curSec, pLy.scaleY);
          if (tlOpen) renderTimeline();
        }
        drawFrame(); if (dockOpen) renderDock(); if (ctxTool === 'size') renderCtxTray(); scheduleSave();
      }
      if (!stageDrag) return;
      const ly = stageDrag.ly, md = stageDrag.mode;
      stageDrag = null; snapGuides = [];
      if (autoKf && ly) {
        if (md === 'move') { upsertKeyframe(ly, 'x', curSec, ly.x); upsertKeyframe(ly, 'y', curSec, ly.y); }
        else if (md === 'scale') { upsertKeyframe(ly, 'scaleX', curSec, ly.scaleX); upsertKeyframe(ly, 'scaleY', curSec, ly.scaleY); }
        else if (md === 'rot') { upsertKeyframe(ly, 'rot', curSec, ly.rot); }
        if (tlOpen) renderTimeline();
      }
      drawFrame(); if (dockOpen) renderDock(); if (ctxTool === 'size') renderCtxTray(); scheduleSave();
    };
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);

    // Keyboard shortcuts
    window.addEventListener('keydown', e => {
      if (!isOpen) return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') { e.preventDefault(); copySelLayer(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') { e.preventDefault(); pasteCopiedLayer(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') { e.preventDefault(); dupSelLayer(); }
      else if (e.code === 'Space') { e.preventDefault(); spaceHeld = true; }
      else if (e.key === 'Escape') {
        const bpmMd = modal && modal.querySelector('#v2-bpmmd');
        if (exportModalOpen) { if (!exporting) { exportModalOpen = false; renderExportModal(); } }
        else if (bpmMd && !bpmMd.classList.contains('off')) { bpmMd.classList.add('off'); }
        else if (ctxTool) { ctxTool = null; renderCtxBar(); }
        else if (dockOpen) closeDock();
        else if (selLayerId || selAudioId) selectItem(null, null, null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (e.shiftKey) seekTo(Math.max(0, curSec - 1));
        else stepFrame(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (e.shiftKey) seekTo(Math.min(duration, curSec + 1));
        else stepFrame(1);
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && (selLayerId || selAudioId)) {
        e.preventDefault();
        if (e.shiftKey) rippleDelSelItem();
        else delSelItem();
      }
    });
    window.addEventListener('keyup', e => {
      if (e.code === 'Space') {
        spaceHeld = false;
        if (isOpen && !stageDrag) { if (audio && audio.isPlaying) stopPlayback(); else startPlayback(); }
      }
    });
    window.addEventListener('resize', () => { if (isOpen) { fitStageCanvas(); drawFrame(); } });
  }

  // =========================================================================
  // Keyframe-Mode Tabbed Dock Inspector
  // =========================================================================
  function renderDock() {
    if (!modal || !dockOpen) return;
    modal.querySelectorAll('[data-itab]').forEach(x => x.classList.toggle('on', x.dataset.itab === inspTab));
    const titleEl = modal.querySelector('#v2-dtitle');
    const ly = getSelLayer();
    if (titleEl) {
      titleEl.textContent = inspTab === 'bg' ? _t('Scenery') : (ly ? ly.name : _t(inspTab === 'lib' ? 'Library' : (inspTab === 'layers' ? 'Layers' : 'Properties')));
    }
    const body = modal.querySelector('#v2-dbody');
    if (!body) return;
    if (inspTab === 'bg') renderSceneryTab(body);
    else if (inspTab === 'props') renderPropsTab(body);
    else if (inspTab === 'fx') renderEffectsTab(body);
    else if (inspTab === 'events') renderEventsTab(body);
    else if (inspTab === 'lib') renderLibraryTab(body);
    else if (inspTab === 'fonts') renderFontsTab(body);
    else if (inspTab === 'layers') renderLayersTab(body);
    syncLayoutClasses();
  }

  function sliderRow(k, label, val, min, max, step = 1, unit = '', dataAttr = 'data-p') {
    const ly = dataAttr === 'data-p' ? getSelLayer() : null;
    const canKf = ly && ly.type !== 'bg' && ANIMATABLE_KEY_SET.has(k);
    if (canKf) {
      const lane = (ly.propKf && Array.isArray(ly.propKf[k])) ? ly.propKf[k] : [];
      const hasAny = lane.length > 0;
      const onNow = lane.some(kf => Math.abs(kf.t - curSec) < 0.08);
      const disp = hasAny ? evalCurrentPropValue(ly, k) : val;
      return `<div class="v2-row kf">` +
        `<button type="button" class="v2-kfbtn${onNow ? ' on' : (hasAny ? ' has' : '')}" data-kftog="${k}" title="Keyframe (${fmtTime(curSec, true)})">${ic('diamond')}</button>` +
        `<span>${_esc(_t(label))}</span>` +
        `<input type="range" ${dataAttr}="${k}" min="${min}" max="${max}" step="${step}" value="${Math.round(disp * 100) / 100}">` +
        `<b>${Math.round(disp * 100) / 100}${unit}</b>` +
      `</div>`;
    }
    return `<label class="v2-row"><span>${_esc(_t(label))}</span><input type="range" ${dataAttr}="${k}" min="${min}" max="${max}" step="${step}" value="${val}"><b>${Math.round(val * 100) / 100}${unit}</b></label>`;
  }

  // ---- Cenário (Animated Background + Atmosphere FX — Brought back & upgraded!) ----
  function renderSceneryTab(body) {
    const bg = getOrCreateBgLayer();
    const bgFx = bg.bgFx || 'none';
    const mode = bg.mode || 'solid';

    const bm = state.beatMode || 'hybrid';
    const bz = state.beatZoom || 0;
    const bmDesc = bm === 'bpm'
      ? _t('Bounces strictly to fixed BPM beat without audio volume.')
      : (bm === 'audio' ? _t('Bounces purely to real audio bass and volume.') : _t('Blends BPM beat with audio bass.'));

    body.innerHTML =
      `<div class="v2-sec v2-bnc-card">` +
        `<div class="v2-st">${_t('Screen Bounce (BPM Beat)')}</div>` +
        `<div class="v2-seg">` +
          `<button type="button" data-scbm="bpm" class="${bm === 'bpm' ? 'on' : ''}">${_t('BPM Only')}</button>` +
          `<button type="button" data-scbm="hybrid" class="${bm === 'hybrid' ? 'on' : ''}">${_t('Hybrid')}</button>` +
          `<button type="button" data-scbm="audio" class="${bm === 'audio' ? 'on' : ''}">${_t('Audio Only')}</button>` +
        `</div>` +
        `<div class="v2-evhint">${bmDesc}</div>` +
        `<label class="v2-row"><span>${_t('Bounce strength')}</span><input type="range" id="v2-sc-bz" min="0" max="24" step="1" value="${bz}"><b>${bz}%</b></label>` +
        `<div class="v2-cats">${[0, 6, 10, 16, 22].map(v => `<button type="button" data-scbz="${v}" class="${bz === v ? 'on' : ''}">${v === 0 ? _t('Off') : v + '%'}</button>`).join('')}</div>` +
      `</div>` +

      `<div class="v2-sec"><div class="v2-st">${_t('Scenery')} — ${_t('Presets')}</div>` +
        `<div class="v2-pals">${SCENERY_PRESETS.map(p =>
          `<button type="button" class="v2-pal" data-bgp="${p.id}">` +
            `<span class="v2-pal-sw" style="background:linear-gradient(135deg,${p.c1},${p.c2},${p.c3})"></span>` +
            `<small>${_esc(_t(p.name))}</small>` +
          `</button>`
        ).join('')}</div>` +
      `</div>` +

      `<div class="v2-grid2-cols">` +
        `<div class="v2-sec"><div class="v2-st">${_t('Style')}</div>` +
          `<div class="v2-cats">${BG_MODES.map(([id, lb]) => `<button type="button" data-bgm="${id}" class="${mode === id ? 'on' : ''}">${_t(lb)}</button>`).join('')}</div>` +
          `<div class="v2-cgrid">` +
            `<label>${_t('Color 1')}<input type="color" data-bgc="c1" value="${bg.c1 || '#ffffff'}"></label>` +
            `<label>${_t('Color 2')}<input type="color" data-bgc="c2" value="${bg.c2 || '#ffffff'}"></label>` +
            `<label>${_t('Color 3')}<input type="color" data-bgc="c3" value="${bg.c3 || '#ff4d6d'}"></label>` +
            `<label class="v2-chk"><input type="checkbox" data-bgb="useC3"${bg.useC3 ? ' checked' : ''}>${_t('3rd color')}</label>` +
          `</div>` +
          (mode === 'image'
            ? `<div class="v2-chips">` +
                `<button type="button" class="v2-btn on" id="v2-bg-up">${ic('upload')}<span>${_t('Upload BG')}</span></button>` +
                `<button type="button" class="v2-btn" id="v2-bg-cv">${ic('brush')}<span>${_t('From Canvas')}</span></button>` +
              `</div>` +
              `<label class="v2-selrow"><span>${_t('Motion')}</span><select data-bgs="bgMotion">${[['static', 'Static'], ['scroll-angle', 'Scroll'], ['float', 'Float'], ['zoom-pulse', 'Zoom Pulse'], ['sway', 'Sway'], ['spin', 'Spin']].map(([v, lb]) => `<option value="${v}"${(bg.bgMotion || 'static') === v ? ' selected' : ''}>${_t(lb)}</option>`).join('')}</select></label>` +
              sliderRow('bgScale', 'Scale', bg.bgScale ?? 1, 0.6, 2.5, 0.05, '×', 'data-bgr')
            : '') +
          sliderRow('bgSpeed', 'Scenery Speed', bg.bgSpeed ?? 1, 0, 3.5, 0.05, '×', 'data-bgr') +
          sliderRow('beatReact', 'Beat Reaction', bg.beatReact ?? 0.6, 0, 2, 0.05, '×', 'data-bgr') +
          (mode === 'grad' || mode === 'image' ? sliderRow('angle', 'Angle', bg.angle ?? 135, 0, 360, 5, '°', 'data-bgr') : '') +
          (mode === 'grad' ? sliderRow('colorShift', 'Color Shift', bg.colorShift ?? 0, 0, 100, 1, '%', 'data-bgr') : '') +
          sliderRow('dim', 'Intensity', bg.dim ?? 0, 0, 90, 1, '%', 'data-bgr') +
          sliderRow('bgBlur', 'Blur', bg.bgBlur ?? 0, 0, 24, 1, 'px', 'data-bgr') +
        `</div>` +

        `<div class="v2-sec"><div class="v2-st">${_t('Atmosphere FX')}</div>` +
          `<div class="v2-cats">${BG_FX_LIST.map(([id, lb]) => `<button type="button" data-bgfx="${id}" class="${bgFx === id ? 'on' : ''}">${_t(lb)}</button>`).join('')}</div>` +
          (bgFx !== 'none'
            ? `<div class="v2-cgrid"><label>${_t('FX Color')}<input type="color" data-bgc="fxColor" value="${bg.fxColor || '#93c5fd'}"></label></div>` +
              sliderRow('fxSpeed', 'FX Speed', bg.fxSpeed ?? 1, 0.1, 3.5, 0.05, '×', 'data-bgr') +
              sliderRow('fxCount', 'Count', bg.fxCount ?? 42, 6, 140, 2, '', 'data-bgr') +
              sliderRow('fxSize', 'Size', bg.fxSize ?? 1, 0.3, 2.8, 0.1, '×', 'data-bgr') +
              sliderRow('fxOpacity', 'Opacity', bg.fxOpacity ?? 60, 5, 100, 1, '%', 'data-bgr') +
              sliderRow('fxAngle', 'Angle', bg.fxAngle ?? 105, 0, 360, 5, '°', 'data-bgr')
            : `<div class="v2-empty">${_t('Choose an atmosphere above')}</div>`) +
        `</div>` +
      `</div>`;

    body.querySelectorAll('[data-scbm]').forEach(b => b.onclick = () => {
      snapHist();
      state.beatMode = b.dataset.scbm;
      if (state.beatMode === 'bpm' && !(state.beatZoom > 0)) state.beatZoom = 8;
      syncHeader(); renderSceneryTab(body); drawFrame(); scheduleSave();
    });
    const scBz = body.querySelector('#v2-sc-bz');
    if (scBz) scBz.oninput = e => {
      state.beatZoom = +e.target.value;
      e.target.nextElementSibling.textContent = `${state.beatZoom}%`;
      body.querySelectorAll('[data-scbz]').forEach(x => x.classList.toggle('on', +x.dataset.scbz === state.beatZoom));
      syncHeader(); drawFrame(); scheduleSave();
    };
    body.querySelectorAll('[data-scbz]').forEach(b => b.onclick = () => {
      snapHist(); state.beatZoom = +b.dataset.scbz; syncHeader(); renderSceneryTab(body); drawFrame(); scheduleSave();
    });
    body.querySelectorAll('[data-bgp]').forEach(b => b.onclick = () => {
      const p = SCENERY_PRESETS.find(x => x.id === b.dataset.bgp); if (!p) return;
      snapHist();
      Object.assign(bg, { mode: p.mode, c1: p.c1, c2: p.c2, c3: p.c3, useC3: p.useC3, angle: p.angle ?? 135, bgFx: p.bgFx || 'none', fxColor: p.fxColor || '#93c5fd', fxCount: p.fxCount ?? 38, fxSpeed: p.fxSpeed ?? 1, fxOpacity: p.fxOpacity ?? 60, bgSpeed: p.bgSpeed ?? 1, dim: p.dim ?? 8 });
      bg.name = p.name;
      renderSceneryTab(body); drawFrame(); if (tlOpen) renderTimeline(); scheduleSave();
    });
    body.querySelectorAll('[data-bgm]').forEach(b => b.onclick = () => {
      snapHist(); bg.mode = b.dataset.bgm; renderSceneryTab(body); drawFrame(); scheduleSave();
    });
    body.querySelectorAll('[data-bgfx]').forEach(b => b.onclick = () => {
      snapHist(); bg.bgFx = b.dataset.bgfx; renderSceneryTab(body); drawFrame(); scheduleSave();
    });
    body.querySelectorAll('[data-bgc]').forEach(inp => inp.oninput = () => { bg[inp.dataset.bgc] = inp.value; drawFrame(); scheduleSave(); });
    body.querySelectorAll('[data-bgb]').forEach(chk => chk.onchange = () => { snapHist(); bg[chk.dataset.bgb] = chk.checked; drawFrame(); scheduleSave(); });
    body.querySelectorAll('[data-bgs]').forEach(sel => sel.onchange = () => { snapHist(); bg[sel.dataset.bgs] = sel.value; drawFrame(); scheduleSave(); });
    body.querySelectorAll('[data-bgr]').forEach(inp => inp.oninput = () => {
      const k = inp.dataset.bgr, v = parseFloat(inp.value);
      bg[k] = isNaN(v) ? 0 : v;
      const b = inp.nextElementSibling; if (b) b.textContent = `${Math.round(bg[k] * 100) / 100}${b.textContent.replace(/^-?[\d.]+/, '')}`;
      drawFrame(); scheduleSave();
    });
    const up = body.querySelector('#v2-bg-up'); if (up) up.onclick = () => modal.querySelector('#v2-bgimgfi').click();
    const cvb = body.querySelector('#v2-bg-cv');
    if (cvb) cvb.onclick = () => {
      const url = typeof window.__TF_SNAPSHOT_CANVAS === 'function' ? window.__TF_SNAPSHOT_CANVAS() : null;
      if (!url) { toastMsg(_t('No drawing on canvas')); return; }
      snapHist(); bg.imgUrl = url; bg.mode = 'image'; drawFrame(); scheduleSave(); toastMsg(_t('Canvas imported!'));
    };
  }

  // ---- Layers List Tab (Quick switcher when timeline is collapsed) ----
  function renderLayersTab(body) {
    const rev = state.layers.slice().reverse();
    body.innerHTML =
      `<div class="v2-chips">` +
        `<button type="button" class="v2-btn on" id="v2-ly-vis">${ic('plus')}<span>Visualizer</span></button>` +
        `<button type="button" class="v2-btn" id="v2-ly-txt">${ic('type')}<span>${_t('Add Text')}</span></button>` +
        `<button type="button" class="v2-btn" id="v2-ly-img">${ic('image')}<span>PNG</span></button>` +
        `<button type="button" class="v2-btn" id="v2-ly-shp">${ic('shapes')}<span>${_t('Add Shape')}</span></button>` +
        `<button type="button" class="v2-btn" id="v2-ly-grp">${ic('folderPlus')}<span>${_t('Add Group')}</span></button>` +
        `<button type="button" class="v2-btn" id="v2-ly-bg">${ic('scenery')}<span>${_t('Scenery')}</span></button>` +
      `</div>` +
      `<div class="v2-llist">` +
        rev.map(ly => {
          const idx = state.layers.findIndex(x => x.id === ly.id);
          const typeIc = ly.type === 'bg' ? 'scenery' : (ly.type === 'visualizer' ? 'zap' : (ly.type === 'text' ? 'type' : (ly.type === 'group' ? 'folder' : (ly.type === 'shape' ? 'shapes' : 'image'))));
          return `<div class="v2-lrow${ly.id === selLayerId ? ' on' : ''}" data-lsel="${ly.id}">` +
            `<button type="button" data-leye="${ly.id}" class="v2-icb xs${ly.on ? '' : ' dim'}" title="Visible">${ic(ly.on ? 'eye' : 'eyeOff')}</button>` +
            `<span class="v2-ltic">${ic(typeIc)}</span>` +
            `<b class="v2-lnm">${_esc(ly.name)}</b>` +
            `<button type="button" data-llock="${ly.id}" class="v2-icb xs${ly.lock ? ' on' : ''}" title="Lock">${ic(ly.lock ? 'lock' : 'unlock')}</button>` +
            `<button type="button" data-lup="${ly.id}" class="v2-icb xs"${idx >= state.layers.length - 1 ? ' disabled' : ''}>${ic('up')}</button>` +
            `<button type="button" data-ldn="${ly.id}" class="v2-icb xs"${idx <= 0 ? ' disabled' : ''}>${ic('down')}</button>` +
            `<button type="button" data-ldel="${ly.id}" class="v2-icb xs">${ic('trash')}</button>` +
          `</div>`;
        }).join('') +
      `</div>`;

    body.querySelector('#v2-ly-vis').onclick = () => { addLayer('visualizer'); openDock('props'); };
    body.querySelector('#v2-ly-txt').onclick = () => { addLayer('text'); openDock('props'); };
    body.querySelector('#v2-ly-img').onclick = () => modal.querySelector('#v2-imgfi').click();
    body.querySelector('#v2-ly-shp').onclick = () => { addLayer('shape'); openDock('props'); };
    body.querySelector('#v2-ly-grp').onclick = () => addLayer('group');
    body.querySelector('#v2-ly-bg').onclick = () => openDock('bg');

    body.querySelectorAll('[data-lsel]').forEach(el => el.onclick = e => {
      if (e.target.closest('button')) return;
      selLayerId = el.dataset.lsel;
      const ly = getSelLayer();
      if (ly && ly.type === 'bg') inspTab = 'bg';
      renderDock(); if (tlOpen) renderTimeline(); drawFrame();
    });
    body.querySelectorAll('[data-leye]').forEach(b => b.onclick = () => { const ly = state.layers.find(x => x.id === b.dataset.leye); if (ly) { snapHist(); ly.on = !ly.on; renderLayersTab(body); if (tlOpen) renderTimeline(); drawFrame(); } });
    body.querySelectorAll('[data-llock]').forEach(b => b.onclick = () => { const ly = state.layers.find(x => x.id === b.dataset.llock); if (ly) { snapHist(); ly.lock = !ly.lock; renderLayersTab(body); if (tlOpen) renderTimeline(); drawFrame(); } });
    body.querySelectorAll('[data-lup]').forEach(b => b.onclick = () => {
      const i = state.layers.findIndex(x => x.id === b.dataset.lup);
      if (i >= 0 && i < state.layers.length - 1) { snapHist(); [state.layers[i], state.layers[i + 1]] = [state.layers[i + 1], state.layers[i]]; renderLayersTab(body); if (tlOpen) renderTimeline(); drawFrame(); }
    });
    body.querySelectorAll('[data-ldn]').forEach(b => b.onclick = () => {
      const i = state.layers.findIndex(x => x.id === b.dataset.ldn);
      if (i > 0) { snapHist(); [state.layers[i], state.layers[i - 1]] = [state.layers[i - 1], state.layers[i]]; renderLayersTab(body); if (tlOpen) renderTimeline(); drawFrame(); }
    });
    body.querySelectorAll('[data-ldel]').forEach(b => b.onclick = () => {
      snapHist(); const id = b.dataset.ldel;
      state.layers = state.layers.filter(x => x.id !== id && x.parentId !== id);
      if (selLayerId === id) selLayerId = null;
      renderLayersTab(body); if (tlOpen) renderTimeline(); drawFrame();
    });
  }

  // ---- Properties Tab ----
  function renderPropsTab(body) {
    const ly = getSelLayer();
    if (!ly) {
      body.innerHTML = `<div class="v2-empty">${_t('Select a layer to edit')}</div>` +
        `<div class="v2-sec"><div class="v2-st">${_t('New Composition')}</div><div class="v2-grid3">` +
        COMPOSITIONS.map(c => `<button type="button" class="v2-card" data-comp="${c.id}"><b>${_esc(c.name)}</b><small>${c.aspect} · ${_esc(c.sub)}</small></button>`).join('') +
        `</div></div>`;
      body.querySelectorAll('[data-comp]').forEach(b => b.onclick = () => applyOrReplaceFromLibrary('comp', { id: b.dataset.comp }));
      return;
    }
    if (ly.type === 'bg') { renderSceneryTab(body); return; }

    const groups = state.layers.filter(l => l.type === 'group' && l.id !== ly.id);
    const maskCands = state.layers.filter(l => l.id !== ly.id && l.type === 'shape');
    const audioOpts = [['master', _t('Master Mix')], ...(state.audioTracks || []).map(t => [t.id, t.name])];

    let specific = '';
    if (ly.type === 'visualizer') {
      specific = `<div class="v2-sec"><div class="v2-st">Visualizer</div>` +
        `<label class="v2-selrow"><span>${_t('Style')}</span><select data-ps="visKind">${C().VISUALIZERS.map(v => `<option value="${v.id}"${ly.visKind === v.id ? ' selected' : ''}>${_esc(v.name)}</option>`).join('')}</select></label>` +
        `<label class="v2-selrow"><span>${_t('Audio Source')}</span><select data-ps="audioSource">${audioOpts.map(([id, nm]) => `<option value="${id}"${(ly.audioSource || 'master') === id ? ' selected' : ''}>${_esc(nm)}</option>`).join('')}</select></label>` +
        `<div class="v2-cgrid"><label>${_t('Color 1')}<input type="color" data-pc="c1" value="${ly.c1 || '#38bdf8'}"></label><label>${_t('Color 2')}<input type="color" data-pc="c2" value="${ly.c2 || '#ff4d6d'}"></label></div>` +
        sliderRow('boxW', 'Width', ly.boxW ?? 78, 12, 140, 1, '%') +
        sliderRow('boxH', 'Height', ly.boxH ?? 40, 10, 140, 1, '%') +
        sliderRow('count', 'Count', ly.count ?? 40, 6, 140, 1) +
        sliderRow('thickness', 'Thickness', ly.thickness ?? 3.5, 1, 14, 0.5, 'px') +
        sliderRow('sens', 'Sensitivity', ly.sens ?? 1.25, 0.2, 3.5, 0.05, '×') +
        sliderRow('gap', 'Gap', ly.gap ?? 22, 2, 70, 2, '%') +
        sliderRow('radius', 'Radius', ly.radius ?? 32, 8, 45, 1, '%') +
        sliderRow('spin', 'Spin', ly.spin ?? 0.18, -2, 2, 0.05) +
        sliderRow('speed', 'Speed', ly.speed ?? 1, 0.1, 3, 0.1, '×') +
      `</div>`;
    } else if (ly.type === 'image' || ly.type === 'char' || ly.type === 'draw') {
      specific = `<div class="v2-sec"><div class="v2-st">PNG / ${_t('Mask Layer')}</div>` +
        `<div class="v2-chips">` +
          `<button type="button" class="v2-btn on" id="v2-up-img">${ic('upload')}<span>${_t('Upload PNG')}</span></button>` +
          `<button type="button" class="v2-btn" id="v2-from-cv">${ic('brush')}<span>${_t('From Canvas')}</span></button>` +
        `</div>` +
        `<label class="v2-selrow"><span>${_t('Mask Layer')}</span><select data-ps="maskShape"><option value="none">${_t('None')}</option>${C().SHAPES.map(([id, nm]) => `<option value="${id}"${ly.maskShape === id ? ' selected' : ''}>${_esc(nm)}</option>`).join('')}</select></label>` +
      `</div>`;
    } else if (ly.type === 'text') {
      specific = `<div class="v2-sec"><div class="v2-st">Texto</div>` +
        `<textarea class="v2-inp" id="v2-txt-t" rows="2">${_esc(ly.title)}</textarea>` +
        `<input type="text" class="v2-inp" id="v2-txt-s" value="${_esc(ly.sub)}" placeholder="Subtítulo">` +
        `<button type="button" class="v2-btn" id="v2-pick-font">${ic('type')}<span>${_esc(ly.font || 'Anton')}</span></button>` +
        `<div class="v2-cgrid"><label>${_t('Layer Color')}<input type="color" data-pc="color" value="${ly.color || '#ffffff'}"></label><label>${_t('Outline')}<input type="color" data-pc="strokeColor" value="${ly.strokeColor || '#09090b'}"></label></div>` +
        sliderRow('size', 'Font Size', ly.size ?? 58, 16, 140, 1, 'px') +
        sliderRow('strokeW', 'Outline', ly.strokeW ?? 4, 0, 16, 1, 'px') +
        `<div class="v2-chips"><label class="v2-chk"><input type="checkbox" data-pb="uppercase"${ly.uppercase ? ' checked' : ''}>${_t('Uppercase')}</label><label class="v2-chk"><input type="checkbox" data-pb="bgBox"${ly.bgBox ? ' checked' : ''}>${_t('Background Box')}</label></div>` +
      `</div>`;
    } else if (ly.type === 'shape') {
      specific = `<div class="v2-sec"><div class="v2-st">${_t('Shapes')}</div>` +
        `<label class="v2-selrow"><span>${_t('Style')}</span><select data-ps="shape">${C().SHAPES.map(([id, nm]) => `<option value="${id}"${ly.shape === id ? ' selected' : ''}>${_esc(nm)}</option>`).join('')}</select></label>` +
        `<label class="v2-selrow"><span>${_t('Mode')}</span><select data-ps="mode"><option value="fill"${ly.mode === 'fill' ? ' selected' : ''}>${_t('Fill')}</option><option value="stroke"${ly.mode === 'stroke' ? ' selected' : ''}>${_t('Stroke')}</option></select></label>` +
        `<div class="v2-cgrid"><label>${_t('Color 1')}<input type="color" data-pc="c1" value="${ly.c1 || '#ff4d6d'}"></label><label>${_t('Color 2')}<input type="color" data-pc="c2" value="${ly.c2 || '#22d3ee'}"></label></div>` +
        sliderRow('boxW', 'Width', ly.boxW ?? 32, 6, 140, 1, '%') +
        sliderRow('boxH', 'Height', ly.boxH ?? 32, 6, 140, 1, '%') +
        (ly.mode === 'stroke' ? sliderRow('strokeW', 'Thickness', ly.strokeW ?? 5, 1, 24, 1, 'px') : '') +
      `</div>`;
    } else if (ly.type === 'particles') {
      specific = `<div class="v2-sec"><div class="v2-st">Partículas</div>` +
        `<label class="v2-selrow"><span>${_t('Style')}</span><select data-ps="pStyle">${['stars', 'rain', 'bubbles', 'rings', 'embers'].map(s => `<option value="${s}"${ly.pStyle === s ? ' selected' : ''}>${s}</option>`).join('')}</select></label>` +
        `<div class="v2-cgrid"><label>${_t('Layer Color')}<input type="color" data-pc="c1" value="${ly.c1 || '#ffffff'}"></label></div>` +
        sliderRow('count', 'Count', ly.count ?? 42, 6, 120, 2) +
        sliderRow('pSize', 'Size', ly.pSize ?? 1, 0.3, 3, 0.1, '×') +
        sliderRow('speed', 'Speed', ly.speed ?? 1, 0.1, 3, 0.1, '×') +
      `</div>`;
    }

    body.innerHTML =
      `<div class="v2-row2">` +
        `<input type="text" class="v2-inp" id="v2-ly-name" value="${_esc(ly.name)}">` +
        `<div class="v2-chips">` +
          `<button type="button" class="v2-icb sm" id="v2-fliph" title="Flip H">${ic('flipH')}</button>` +
          `<button type="button" class="v2-icb sm" id="v2-flipv" title="Flip V">${ic('flipV')}</button>` +
          `<button type="button" class="v2-icb sm" data-al="centerX" title="Center X">${ic('alignX')}</button>` +
          `<button type="button" class="v2-icb sm" data-al="centerY" title="Center Y">${ic('alignY')}</button>` +
          `<button type="button" class="v2-icb sm" id="v2-dup" title="${_t('Duplicate')}">${ic('copy')}</button>` +
        `</div>` +
      `</div>` +
      `<div class="v2-grid2-cols">` +
        specific +
        `<div class="v2-sec"><div class="v2-st">${_t('Transform')}</div>` +
          sliderRow('x', 'Position X', ly.x ?? 50, -30, 130, 0.5, '%') +
          sliderRow('y', 'Position Y', ly.y ?? 50, -30, 130, 0.5, '%') +
          sliderRow('scaleX', 'Scale X', ly.scaleX ?? 100, 5, 300, 1, '%') +
          sliderRow('scaleY', 'Scale Y', ly.scaleY ?? 100, 5, 300, 1, '%') +
          sliderRow('rot', 'Rotation', ly.rot ?? 0, -360, 360, 1, '°') +
          sliderRow('skewX', 'Skew X', ly.skewX ?? 0, -60, 60, 1, '°') +
          sliderRow('skewY', 'Skew Y', ly.skewY ?? 0, -60, 60, 1, '°') +
          sliderRow('anchorX', 'Anchor X', ly.anchorX ?? 0, -50, 50, 1, '%') +
          sliderRow('anchorY', 'Anchor Y', ly.anchorY ?? 0, -50, 50, 1, '%') +
          sliderRow('opacity', 'Opacity', ly.opacity ?? 100, 0, 100, 1, '%') +
          `<label class="v2-selrow"><span>${_t('Blend Mode')}</span><select data-ps="blend">${C().BLEND_MODES.map(([v, nm]) => `<option value="${v}"${(ly.blend || 'source-over') === v ? ' selected' : ''}>${_esc(nm)}</option>`).join('')}</select></label>` +
          `<label class="v2-selrow"><span>${_t('Parent Group')}</span><select data-ps="parentId"><option value="">${_t('None')}</option>${groups.map(g => `<option value="${g.id}"${ly.parentId === g.id ? ' selected' : ''}>${_esc(g.name)}</option>`).join('')}</select></label>` +
          `<label class="v2-selrow"><span>${_t('Mask Layer')}</span><select data-ps="maskLayerId"><option value="">${_t('None')}</option>${maskCands.map(m => `<option value="${m.id}"${ly.maskLayerId === m.id ? ' selected' : ''}>${_esc(m.name)}</option>`).join('')}</select></label>` +
          `<label class="v2-selrow"><span>${_t('Animations')}</span><select data-ps="animPreset"><option value="none">${_t('None')}</option>${C().ANIMATIONS.map(a => `<option value="${a.id}"${ly.animPreset === a.id ? ' selected' : ''}>${_esc(a.name)}</option>`).join('')}</select></label>` +
          `<div class="v2-row2"><label class="v2-num">${_t('Start (s)')}<input type="number" id="v2-st" step="0.1" min="0" max="${duration}" value="${ly.startT || 0}"></label><label class="v2-num">${_t('End (s)')}<input type="number" id="v2-et" step="0.1" min="0" max="${duration}" value="${ly.endT || 0}"></label></div>` +
        `</div>` +
      `</div>`;

    const nm = body.querySelector('#v2-ly-name');
    if (nm) nm.oninput = () => { ly.name = nm.value; if (tlOpen) renderTimeline(); scheduleSave(); };
    const fh = body.querySelector('#v2-fliph'); if (fh) fh.onclick = () => { snapHist(); ly.flipX = !ly.flipX; drawFrame(); };
    const fv = body.querySelector('#v2-flipv'); if (fv) fv.onclick = () => { snapHist(); ly.flipY = !ly.flipY; drawFrame(); };
    body.querySelectorAll('[data-al]').forEach(b => b.onclick = () => { snapHist(); E().alignLayer(ly, b.dataset.al); drawFrame(); renderDock(); });
    const dup = body.querySelector('#v2-dup');
    if (dup) dup.onclick = () => {
      snapHist();
      const cp = JSON.parse(JSON.stringify(ly)); cp.id = uid(cp.type); cp.name = `${ly.name} 2`; cp.x = clamp((cp.x ?? 50) + 5, 0, 100);
      state.layers.push(cp); selLayerId = cp.id; renderAll(); drawFrame();
    };
    const up = body.querySelector('#v2-up-img'); if (up) up.onclick = () => modal.querySelector('#v2-imgfi').click();
    const fc = body.querySelector('#v2-from-cv');
    if (fc) fc.onclick = () => {
      const url = typeof window.__TF_SNAPSHOT_CANVAS === 'function' ? window.__TF_SNAPSHOT_CANVAS() : null;
      if (!url) { toastMsg(_t('No drawing on canvas')); return; }
      snapHist(); ly.imgUrl = url; drawFrame(); scheduleSave(); toastMsg(_t('Canvas imported!'));
    };
    const tt = body.querySelector('#v2-txt-t'); if (tt) tt.oninput = () => { ly.title = tt.value; drawFrame(); scheduleSave(); };
    const ts = body.querySelector('#v2-txt-s'); if (ts) ts.oninput = () => { ly.sub = ts.value; drawFrame(); scheduleSave(); };
    const pf = body.querySelector('#v2-pick-font'); if (pf) pf.onclick = () => { inspTab = 'fonts'; renderDock(); };

    body.querySelectorAll('[data-p]').forEach(inp => inp.oninput = () => {
      const k = inp.dataset.p, v = parseFloat(inp.value);
      const val = isNaN(v) ? 0 : v;
      const lane = ly.propKf && Array.isArray(ly.propKf[k]) ? ly.propKf[k] : [];
      if (autoKf || lane.some(kf => Math.abs(kf.t - curSec) < 0.08)) {
        upsertKeyframe(ly, k, curSec, val);
        const btn = inp.parentElement.querySelector('[data-kftog]');
        if (btn) btn.classList.add('on');
        if (tlOpen) renderTimeline();
      } else {
        setPropRawValue(ly, k, val);
      }
      const b = inp.nextElementSibling; if (b) b.textContent = `${Math.round(val * 100) / 100}${b.textContent.replace(/^-?[\d.]+/, '')}`;
      drawFrame(); scheduleSave();
    });
    body.querySelectorAll('[data-kftog]').forEach(b => b.onclick = () => toggleKeyframeAtNow(ly, b.dataset.kftog));
    body.querySelectorAll('[data-ps]').forEach(sel => sel.onchange = () => {
      snapHist(); const k = sel.dataset.ps; ly[k] = sel.value || (k === 'parentId' || k === 'maskLayerId' ? null : '');
      renderDock(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });
    body.querySelectorAll('[data-pc]').forEach(inp => inp.oninput = () => { ly[inp.dataset.pc] = inp.value; drawFrame(); scheduleSave(); });
    body.querySelectorAll('[data-pb]').forEach(chk => chk.onchange = () => { snapHist(); ly[chk.dataset.pb] = chk.checked; drawFrame(); scheduleSave(); });
    const st = body.querySelector('#v2-st'), et = body.querySelector('#v2-et');
    if (st) st.onchange = () => { snapHist(); ly.startT = clamp(parseFloat(st.value) || 0, 0, duration); if (tlOpen) renderTimeline(); drawFrame(); };
    if (et) et.onchange = () => { snapHist(); ly.endT = clamp(parseFloat(et.value) || 0, 0, duration); if (tlOpen) renderTimeline(); drawFrame(); };
  }

  // ---- Effects Tab (real effects per layer OR global) ----
  function renderEffectsTab(body) {
    const ly = getSelLayer();
    if (!ly) fxScope = 'global';
    const list = fxScope === 'global' ? (state.globalEffects || (state.globalEffects = [])) : (ly.effects || (ly.effects = []));
    const cats = ['All', 'Blur', 'Light', 'Color', 'Distort', 'Stylize'];
    const filtered = fxFilter === 'All' ? C().EFFECTS : C().EFFECTS.filter(e => e.cat === fxFilter);

    body.innerHTML =
      `<div class="v2-seg">` +
        `<button type="button" data-fxs="layer" class="${fxScope === 'layer' ? 'on' : ''}"${!ly ? ' disabled' : ''}>${_t('Layer Stack')}</button>` +
        `<button type="button" data-fxs="global" class="${fxScope === 'global' ? 'on' : ''}">${_t('Global FX')}</button>` +
      `</div>` +
      `<div class="v2-grid2-cols">` +
        `<div class="v2-sec"><div class="v2-st">${_t('Effects')} (${list.length})</div>` +
          (list.length ? list.map((fx, i) => {
            const def = C().EFFECTS.find(e => e.id === fx.id);
            return `<div class="v2-fxcard">` +
              `<div class="v2-fxhd">` +
                `<label class="v2-chk"><input type="checkbox" data-fxt="${i}"${fx.on ? ' checked' : ''}><b>${_esc(def ? def.name : fx.id)}</b></label>` +
                `<div class="v2-fxbts">` +
                  (ly && fxScope === 'layer' && fx.amount != null ? `<button type="button" title="${_t('Events')}" data-fxev="fx:${fx.id}:amount">${ic('diamond')}</button>` : '') +
                  `<button type="button" data-fxup="${i}">${ic('up')}</button><button type="button" data-fxdn="${i}">${ic('down')}</button><button type="button" data-fxdel="${i}">${ic('trash')}</button>` +
                `</div>` +
              `</div>` +
              (fx.amount != null ? `<label class="v2-row"><span>${_t('Intensity')}</span><input type="range" data-fxa="${i}" min="0" max="${fx.id === 'hue' ? 360 : (fx.id === 'brightness' || fx.id === 'contrast' || fx.id === 'saturation' ? 250 : 100)}" value="${fx.amount}"><b>${Math.round(fx.amount)}</b></label>` : '') +
              (fx.color != null || fx.color2 != null ? `<div class="v2-cgrid">${fx.color != null ? `<label>${_t('Color 1')}<input type="color" data-fxc="${i}" value="${fx.color}"></label>` : ''}${fx.color2 != null ? `<label>${_t('Color 2')}<input type="color" data-fxc2="${i}" value="${fx.color2}"></label>` : ''}</div>` : '') +
            `</div>`;
          }).join('') : `<div class="v2-empty">—</div>`) +
        `</div>` +
        `<div class="v2-sec"><div class="v2-st">${_t('Add Effect')} (${C().EFFECTS.length})</div>` +
          `<div class="v2-cats">${cats.map(ct => `<button type="button" data-fxf="${ct}" class="${fxFilter === ct ? 'on' : ''}">${ct}</button>`).join('')}</div>` +
          `<div class="v2-grid2">${filtered.map(fx => `<button type="button" class="v2-card" data-fxadd="${fx.id}"><b>${_esc(fx.name)}</b><small>${fx.cat}${fx.heavy ? ' · HQ' : ''}</small></button>`).join('')}</div>` +
        `</div>` +
      `</div>`;

    body.querySelectorAll('[data-fxs]').forEach(b => b.onclick = () => { fxScope = b.dataset.fxs; renderEffectsTab(body); });
    body.querySelectorAll('[data-fxf]').forEach(b => b.onclick = () => { fxFilter = b.dataset.fxf; renderEffectsTab(body); });
    body.querySelectorAll('[data-fxadd]').forEach(b => b.onclick = () => {
      const def = C().EFFECTS.find(e => e.id === b.dataset.fxadd); if (!def) return;
      snapHist(); list.push(Object.assign({ id: def.id, uid: uid('fx'), on: true }, def.def || {}));
      if (fxScope === 'layer' && ly) expandedAuto.add(ly.id);
      renderEffectsTab(body); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });
    body.querySelectorAll('[data-fxt]').forEach(c => c.onchange = () => { snapHist(); list[+c.dataset.fxt].on = c.checked; if (tlOpen) renderTimeline(); drawFrame(); scheduleSave(); });
    body.querySelectorAll('[data-fxa]').forEach(r => r.oninput = () => { const i = +r.dataset.fxa; list[i].amount = +r.value; r.nextElementSibling.textContent = r.value; drawFrame(); scheduleSave(); });
    body.querySelectorAll('[data-fxc]').forEach(col => col.oninput = () => { list[+col.dataset.fxc].color = col.value; drawFrame(); scheduleSave(); });
    body.querySelectorAll('[data-fxc2]').forEach(col => col.oninput = () => { list[+col.dataset.fxc2].color2 = col.value; drawFrame(); scheduleSave(); });
    body.querySelectorAll('[data-fxup]').forEach(b => b.onclick = () => { const i = +b.dataset.fxup; if (i <= 0) return; snapHist(); [list[i - 1], list[i]] = [list[i], list[i - 1]]; renderEffectsTab(body); if (tlOpen) renderTimeline(); drawFrame(); });
    body.querySelectorAll('[data-fxdn]').forEach(b => b.onclick = () => { const i = +b.dataset.fxdn; if (i >= list.length - 1) return; snapHist(); [list[i], list[i + 1]] = [list[i + 1], list[i]]; renderEffectsTab(body); if (tlOpen) renderTimeline(); drawFrame(); });
    body.querySelectorAll('[data-fxdel]').forEach(b => b.onclick = () => { snapHist(); list.splice(+b.dataset.fxdel, 1); renderEffectsTab(body); if (tlOpen) renderTimeline(); drawFrame(); });
    body.querySelectorAll('[data-fxev]').forEach(b => b.onclick = () => { evProp = b.dataset.fxev; evSubTab = 'kf'; inspTab = 'events'; renderDock(); });
  }

  // ---- Events & Automation Editor (Keyframes + In-place Bezier SVG + Separate Audio Mapping) ----
  function renderBezierSvg(cp) {
    const [x1, y1, x2, y2] = cp || [0.42, 0, 0.58, 1];
    const px = x => 16 + x * 168, py = y => 116 - y * 96;
    return `<svg class="v2-bez" viewBox="0 0 200 132" id="v2-bez-svg">` +
      `<rect x="16" y="20" width="168" height="96" fill="none" stroke="rgba(148,163,184,0.22)"/>` +
      `<line x1="${px(0)}" y1="${py(0)}" x2="${px(1)}" y2="${py(1)}" stroke="rgba(148,163,184,0.25)" stroke-dasharray="3 3"/>` +
      `<line x1="${px(0)}" y1="${py(0)}" x2="${px(x1)}" y2="${py(y1)}" stroke="var(--c1, #ff4d6d)" stroke-width="1.5"/>` +
      `<line x1="${px(1)}" y1="${py(1)}" x2="${px(x2)}" y2="${py(y2)}" stroke="var(--c2, #ff758c)" stroke-width="1.5"/>` +
      `<path d="M ${px(0)} ${py(0)} C ${px(x1)} ${py(y1)}, ${px(x2)} ${py(y2)}, ${px(1)} ${py(1)}" fill="none" stroke="currentColor" stroke-width="2.5"/>` +
      `<circle cx="${px(x1)}" cy="${py(y1)}" r="7" fill="var(--c1, #ff4d6d)" data-bpt="1" style="cursor:grab"/>` +
      `<circle cx="${px(x2)}" cy="${py(y2)}" r="7" fill="var(--c2, #ff758c)" data-bpt="2" style="cursor:grab"/>` +
    `</svg>`;
  }

  function renderEventsTab(body) {
    const ly = getSelLayer();
    if (!ly) { body.innerHTML = `<div class="v2-empty">Selecione uma camada no palco ou na timeline para animar.</div>`; return; }
    if (!ly.propKf) ly.propKf = {};
    if (!Array.isArray(ly.audioMaps)) ly.audioMaps = [];

    const props = getAnimatablePropsFor(ly);
    if (!props.some(p => p[0] === evProp)) evProp = props[0][0];
    const pMeta = props.find(p => p[0] === evProp) || props[0];
    const [, pLabel, pMin, pMax, pStep, pUnit] = pMeta;
    const lane = (ly.propKf[evProp] || []).slice().sort((a, b) => a.t - b.t);
    const exactIdx = lane.findIndex(k => Math.abs(k.t - curSec) < 0.08);
    const activeKf = exactIdx >= 0 ? lane[exactIdx] : (lane.filter(k => k.t <= curSec).pop() || lane[0] || null);
    const liveVal = Math.round(evalCurrentPropValue(ly, evProp) * 100) / 100;
    const curEase = (activeKf && activeKf.ease) || 'smooth';
    const curCp = (activeKf && activeKf.cp) || [0.42, 0, 0.58, 1];
    const totalKfCount = Object.values(ly.propKf).reduce((s, a) => s + (Array.isArray(a) ? a.length : 0), 0);
    const audioOpts = [['master', _t('Master Mix')], ...(state.audioTracks || []).map(t => [t.id, t.name])];
    const bandLabels = { bass: 'Grave (Bass)', mid: 'Médio (Mid)', high: 'Agudo (High)', rms: 'Volume (RMS)', peak: 'Pico (Peak)', beat: 'Batida (Beat)' };
    const curveLabels = { linear: 'Linear', exp: 'Forte no pico', log: 'Sensível no baixo', smooth: 'Suave', step: 'Corte seco' };
    const easeShort = [['linear', 'Linear'], ['smooth', 'Suave'], ['easeIn', 'Acelera'], ['easeOut', 'Freia'], ['back', 'Elástico'], ['bounce', 'Quica'], ['hold', 'Corte']];
    const phPct = clamp((curSec / Math.max(0.1, duration)) * 100, 0, 100);

    const kfStrip = `<div class="v2-kfstrip" id="v2-kfstrip" title="Clique para mover o playhead">` +
      `<div class="v2-kfstrip-ph" style="left:${phPct.toFixed(2)}%"></div>` +
      lane.map((k, i) => `<button type="button" class="v2-kfdot${Math.abs(k.t - curSec) < 0.08 ? ' on' : ''}" data-kfj="${k.t}" style="left:${clamp((k.t / Math.max(0.1, duration)) * 100, 0, 100).toFixed(2)}%" title="${fmtTime(k.t, true)} = ${Math.round(k.v * 100) / 100}${pUnit}"></button>`).join('') +
      `</div>`;

    const audioRecipes = [
      ['pulse_bass', 'Pulsar no Grave', { prop: 'scale', band: 'bass', min: 96, max: 126, sens: 1.35, smooth: 0.25, curve: 'smooth' }],
      ['kick_y', 'Pular no Grave', { prop: 'y', band: 'bass', min: ly.y ?? 50, max: (ly.y ?? 50) - 9, sens: 1.3, smooth: 0.2, curve: 'exp' }],
      ['spin_beat', 'Balanço no Beat', { prop: 'rot', band: 'beat', min: -10, max: 10, sens: 1.2, smooth: 0.2, curve: 'smooth' }],
      ['flash_hi', 'Brilho no Agudo', { prop: 'opacity', band: 'high', min: 65, max: 100, sens: 1.4, smooth: 0.3, curve: 'log' }],
      ['sens_mid', 'Reação no Médio', { prop: 'sens', band: 'mid', min: 0.9, max: 2.3, sens: 1.3, smooth: 0.35, curve: 'linear' }],
    ];

    body.innerHTML =
      `<div class="v2-evhead">` +
        `<b>${_esc(ly.name)}</b>` +
        `<span class="v2-evtime">${fmtTime(curSec, true)}</span>` +
        `<button type="button" class="v2-autokf${autoKf ? ' on' : ''}" id="v2-autokf" title="Gravar keyframes automaticamente ao mover">${ic('diamond')}<span>AUTO</span></button>` +
      `</div>` +
      `<div class="v2-seg">` +
        `<button type="button" data-evs="kf" class="${evSubTab === 'kf' ? 'on' : ''}">${_t('Keyframes')}${totalKfCount ? ` (${totalKfCount})` : ''}</button>` +
        `<button type="button" data-evs="map" class="${evSubTab === 'map' ? 'on' : ''}">Áudio Reativo${ly.audioMaps.length ? ` (${ly.audioMaps.length})` : ''}</button>` +
      `</div>` +
      (evSubTab === 'kf'
        ? `<div class="v2-evprops">${props.map(([k, lb]) => {
            const cnt = (ly.propKf[k] || []).length;
            return `<button type="button" class="v2-pchip${k === evProp ? ' on' : ''}${cnt ? ' has' : ''}" data-evp="${_esc(k)}">${_esc(_t(lb))}${cnt ? ` <i>${cnt}</i>` : ''}</button>`;
          }).join('')}</div>` +
          `<div class="v2-grid2-cols">` +
            `<div class="v2-sec">` +
              `<div class="v2-st">${_esc(_t(pLabel))} — ${fmtTime(curSec, true)}</div>` +
              kfStrip +
              `<div class="v2-evvalrow">` +
                `<input type="range" id="v2-ev-rng" min="${pMin}" max="${pMax}" step="${pStep}" value="${clamp(liveVal, pMin, pMax)}">` +
                `<input type="number" class="v2-inp" id="v2-ev-val" step="${pStep}" value="${liveVal}">` +
                `<span class="v2-unit">${_esc(pUnit)}</span>` +
              `</div>` +
              `<div class="v2-evact">` +
                `<button type="button" class="v2-btn" id="v2-kf-prev" title="Keyframe anterior">${ic('skipBack')}<span>KF</span></button>` +
                `<button type="button" class="${exactIdx >= 0 ? 'v2-btn danger' : 'v2-primary'}" id="v2-ev-add">${ic('diamond')}<span>${exactIdx >= 0 ? 'Remover KF' : 'Gravar KF'}</span></button>` +
                `<button type="button" class="v2-btn" id="v2-kf-next" title="Próximo keyframe"><span>KF</span>${ic('skipFwd')}</button>` +
              `</div>` +
              `<div class="v2-st">Atalhos rápidos</div>` +
              `<div class="v2-cats">` +
                `<button type="button" data-kfp="spin360">0° → 360°</button>` +
                `<button type="button" data-kfp="fade_in">Fade In</button>` +
                `<button type="button" data-kfp="fade_out">Fade Out</button>` +
                `<button type="button" data-kfp="zoom_pop">Zoom Pop</button>` +
                `<button type="button" data-kfp="pulse_y">Pulso</button>` +
                `<button type="button" data-kfp="slide_up">Slide ↑</button>` +
                (lane.length ? `<button type="button" data-kfp="clear">Limpar</button>` : '') +
              `</div>` +
              `<div class="v2-st">Pontos gravados (${lane.length})</div>` +
              (lane.length ? lane.map((k, i) =>
                `<div class="v2-krow${Math.abs(k.t - curSec) < 0.08 ? ' on' : ''}">` +
                  `<button type="button" data-kfj="${k.t}">${ic('diamond')} ${fmtTime(k.t, true)}</button>` +
                  `<input type="number" data-kfv="${i}" step="${pStep}" value="${Math.round(k.v * 100) / 100}">` +
                  `<select data-kfe="${i}">${EASE_OPTIONS.map(([id, lb]) => `<option value="${id}"${(k.ease || 'smooth') === id ? ' selected' : ''}>${lb}</option>`).join('')}</select>` +
                  `<button type="button" data-kfd="${i}" title="Remover">${ic('trash')}</button>` +
                `</div>`
              ).join('') : `<div class="v2-evhint">Mova a agulha na timeline, ajuste o valor acima e toque em <b>Gravar KF</b> (ou ligue o botão <b>AUTO</b>).</div>`) +
            `</div>` +
            `<div class="v2-sec">` +
              `<div class="v2-st">Curva até o próximo KF</div>` +
              `<div class="v2-cats">${easeShort.map(([id, lb]) => `<button type="button" data-ezp="${id}" class="${curEase === id ? 'on' : ''}">${lb}</button>`).join('')}</div>` +
              renderBezierSvg(curCp) +
              `<div class="v2-evhint">${activeKf ? 'Arraste os pontos azul e rosa para personalizar a velocidade.' : 'Grave pelo menos 2 keyframes para ajustar a curva entre eles.'}</div>` +
            `</div>` +
          `</div>`
        : `<div class="v2-sec">` +
            `<div class="v2-st">Receitas em 1 toque</div>` +
            `<div class="v2-cats">${audioRecipes.map(([id, lb]) => `<button type="button" data-amrec="${id}">${lb}</button>`).join('')}</div>` +
            `<button type="button" class="v2-primary full" id="v2-map-add">${ic('plus')}<span>Criar mapeamento manual</span></button>` +
          `</div>` +
          (ly.audioMaps.length
            ? `<div class="v2-grid2-cols">` +
                ly.audioMaps.map((m, i) =>
                  `<div class="v2-fxcard">` +
                    `<div class="v2-fxhd">` +
                      `<label class="v2-chk"><input type="checkbox" data-mp="enabled" data-i="${i}"${m.enabled ? ' checked' : ''}><b>${_esc(getPropLabel(m.prop, ly))} → ${_esc(bandLabels[m.band] || m.band)}</b></label>` +
                      `<button type="button" data-mpd="${i}" title="Remover">${ic('trash')}</button>` +
                    `</div>` +
                    `<div class="v2-meter"><div data-ameter="${m.id}" data-asrc="${m.source || 'master'}" data-aband="${m.band || 'bass'}"></div></div>` +
                    `<label class="v2-selrow"><span>Propriedade</span><select data-mp="prop" data-i="${i}">${['scale', 'scaleX', 'scaleY', 'x', 'y', 'rot', 'opacity', 'skewX', 'sens', 'thickness'].map(p => `<option value="${p}"${m.prop === p ? ' selected' : ''}>${_esc(p === 'scale' ? 'Escala (geral)' : getPropLabel(p, ly))}</option>`).join('')}</select></label>` +
                    `<label class="v2-selrow"><span>Faixa de áudio</span><select data-mp="source" data-i="${i}">${audioOpts.map(([id, nm]) => `<option value="${id}"${(m.source || 'master') === id ? ' selected' : ''}>${_esc(nm)}</option>`).join('')}</select></label>` +
                    `<div class="v2-row2">` +
                      `<select class="v2-inp" data-mp="band" data-i="${i}">${Object.entries(bandLabels).map(([b, lb]) => `<option value="${b}"${m.band === b ? ' selected' : ''}>${lb}</option>`).join('')}</select>` +
                      `<select class="v2-inp" data-mp="curve" data-i="${i}">${Object.entries(curveLabels).map(([cv, lb]) => `<option value="${cv}"${m.curve === cv ? ' selected' : ''}>${lb}</option>`).join('')}</select>` +
                    `</div>` +
                    `<div class="v2-row2">` +
                      `<label class="v2-num">Mín. (silêncio)<input type="number" data-mpn="min" data-i="${i}" value="${m.min ?? 94}"></label>` +
                      `<label class="v2-num">Máx. (forte)<input type="number" data-mpn="max" data-i="${i}" value="${m.max ?? 124}"></label>` +
                    `</div>` +
                    `<label class="v2-row"><span>${_t('Sensitivity')}</span><input type="range" data-mpn="sens" data-i="${i}" min="0.2" max="4" step="0.1" value="${m.sens ?? 1.2}"><b>${m.sens ?? 1.2}×</b></label>` +
                    `<label class="v2-row"><span>${_t('Smoothing')}</span><input type="range" data-mpn="smooth" data-i="${i}" min="0" max="0.9" step="0.05" value="${m.smooth ?? 0.35}"><b>${Math.round((m.smooth ?? 0.35) * 100)}%</b></label>` +
                  `</div>`
                ).join('') +
              `</div>`
            : `<div class="v2-evhint">Escolha uma receita acima para fazer <b>${_esc(ly.name)}</b> reagir automaticamente ao grave, médio, agudo ou batida da música.</div>`)
      );

    // Header & tabs
    const akBtn = body.querySelector('#v2-autokf');
    if (akBtn) akBtn.onclick = () => { autoKf = !autoKf; toastMsg(autoKf ? 'AUTO KF ligado: mexa nos valores para gravar' : 'AUTO KF desligado'); renderEventsTab(body); };
    body.querySelectorAll('[data-evs]').forEach(b => b.onclick = () => { evSubTab = b.dataset.evs; renderEventsTab(body); });
    body.querySelectorAll('[data-evp]').forEach(b => b.onclick = () => { evProp = b.dataset.evp; renderEventsTab(body); });

    // Mini keyframe strip click-to-seek
    const strip = body.querySelector('#v2-kfstrip');
    if (strip) strip.onclick = e => {
      if (e.target.closest('[data-kfj]')) return;
      const r = strip.getBoundingClientRect();
      seekTo(clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1) * duration);
    };

    // Live slider + numeric input synced to active keyframe / property
    const rng = body.querySelector('#v2-ev-rng'), num = body.querySelector('#v2-ev-val');
    const applyEvVal = (rawVal, liveOnly) => {
      const v = isNaN(rawVal) ? 0 : rawVal;
      if (rng) rng.value = clamp(v, pMin, pMax);
      if (num && document.activeElement !== num) num.value = Math.round(v * 100) / 100;
      const curLane = ly.propKf[evProp] || [];
      const atNow = curLane.find(k => Math.abs(k.t - curSec) < 0.08);
      if (atNow) {
        atNow.v = v;
        if (!liveOnly && tlOpen) renderTimeline();
      } else if (autoKf) {
        upsertKeyframe(ly, evProp, curSec, v, 'smooth');
        if (!liveOnly && tlOpen) renderTimeline();
      } else {
        setPropRawValue(ly, evProp, v);
      }
      drawFrame(); scheduleSave();
    };
    if (rng) {
      rng.oninput = () => applyEvVal(parseFloat(rng.value), true);
      rng.onchange = () => { applyEvVal(parseFloat(rng.value), false); if (autoKf || exactIdx >= 0) renderEventsTab(body); };
    }
    if (num) {
      num.oninput = () => applyEvVal(parseFloat(num.value), true);
      num.onchange = () => { applyEvVal(parseFloat(num.value), false); if (autoKf || exactIdx >= 0) renderEventsTab(body); };
    }

    // Add / remove / jump buttons
    const addKf = body.querySelector('#v2-ev-add');
    if (addKf) addKf.onclick = () => toggleKeyframeAtNow(ly, evProp);
    const prevKf = body.querySelector('#v2-kf-prev');
    if (prevKf) prevKf.onclick = () => {
      const prev = lane.filter(k => k.t < curSec - 0.05).pop();
      if (prev) seekTo(prev.t); else if (lane.length) seekTo(lane[0].t);
    };
    const nextKf = body.querySelector('#v2-kf-next');
    if (nextKf) nextKf.onclick = () => {
      const nxt = lane.find(k => k.t > curSec + 0.05);
      if (nxt) seekTo(nxt.t); else if (lane.length) seekTo(lane[lane.length - 1].t);
    };

    // One-tap quick keyframe recipes
    body.querySelectorAll('[data-kfp]').forEach(b => b.onclick = () => {
      const id = b.dataset.kfp;
      const t0 = Math.round(curSec * 20) / 20;
      const end = Math.min(duration, Math.max(t0 + 0.8, t0 + 2.0));
      snapHist();
      if (id === 'clear') { ly.propKf[evProp] = []; toastMsg('Keyframes limpos'); }
      else if (id === 'spin360') {
        evProp = 'rot';
        ly.propKf.rot = [{ t: t0, v: ly.rot ?? 0, ease: 'linear', cp: null }, { t: end, v: (ly.rot ?? 0) + 360, ease: 'linear', cp: null }];
      } else if (id === 'fade_in') {
        evProp = 'opacity';
        ly.propKf.opacity = [{ t: t0, v: 0, ease: 'easeOut', cp: null }, { t: Math.min(duration, t0 + 0.8), v: 100, ease: 'smooth', cp: null }];
      } else if (id === 'fade_out') {
        evProp = 'opacity';
        ly.propKf.opacity = [{ t: t0, v: 100, ease: 'easeIn', cp: null }, { t: Math.min(duration, t0 + 0.8), v: 0, ease: 'smooth', cp: null }];
      } else if (id === 'zoom_pop') {
        evProp = 'scaleX';
        ly.propKf.scaleX = [{ t: t0, v: 20, ease: 'back', cp: null }, { t: Math.min(duration, t0 + 0.65), v: 100, ease: 'smooth', cp: null }];
        ly.propKf.scaleY = [{ t: t0, v: 20, ease: 'back', cp: null }, { t: Math.min(duration, t0 + 0.65), v: 100, ease: 'smooth', cp: null }];
      } else if (id === 'pulse_y') {
        const by = ly.y ?? 50;
        evProp = 'y';
        ly.propKf.y = [{ t: t0, v: by, ease: 'easeOut', cp: null }, { t: Math.min(duration, t0 + 0.35), v: by - 10, ease: 'bounce', cp: null }, { t: Math.min(duration, t0 + 0.8), v: by, ease: 'smooth', cp: null }];
      } else if (id === 'slide_up') {
        const by = ly.y ?? 50;
        evProp = 'y';
        ly.propKf.y = [{ t: t0, v: by + 26, ease: 'easeOut', cp: null }, { t: Math.min(duration, t0 + 0.75), v: by, ease: 'smooth', cp: null }];
      }
      expandedAuto.add(ly.id);
      renderEventsTab(body); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });

    // Keyframe list controls (jump, live value, per-kf curve, delete)
    body.querySelectorAll('[data-kfj]').forEach(b => b.onclick = () => seekTo(+b.dataset.kfj));
    body.querySelectorAll('[data-kfv]').forEach(inp => inp.oninput = () => {
      const k = lane[+inp.dataset.kfv]; if (!k) return;
      k.v = parseFloat(inp.value) || 0; ly.propKf[evProp] = lane; drawFrame(); scheduleSave();
    });
    body.querySelectorAll('[data-kfe]').forEach(sel => sel.onchange = () => {
      const k = lane[+sel.dataset.kfe]; if (!k) return;
      snapHist(); k.ease = sel.value; if (k.ease === 'custom' && !k.cp) k.cp = [0.42, 0, 0.58, 1];
      ly.propKf[evProp] = lane; renderEventsTab(body); drawFrame(); scheduleSave();
    });
    body.querySelectorAll('[data-kfd]').forEach(b => b.onclick = () => {
      snapHist(); lane.splice(+b.dataset.kfd, 1); ly.propKf[evProp] = lane; renderEventsTab(body); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });

    // Curve preset chips
    body.querySelectorAll('[data-ezp]').forEach(b => b.onclick = () => {
      if (!activeKf) { toastMsg('Grave um keyframe primeiro'); return; }
      snapHist(); activeKf.ease = b.dataset.ezp;
      if (activeKf.ease === 'custom' && !activeKf.cp) activeKf.cp = [0.42, 0, 0.58, 1];
      renderEventsTab(body); drawFrame(); scheduleSave();
    });

    // Interactive Bezier SVG dragging (in-place attribute update)
    const svg = body.querySelector('#v2-bez-svg');
    if (svg && activeKf) {
      let dragPt = 0;
      const syncSvg = () => {
        const [x1, y1, x2, y2] = activeKf.cp || [0.42, 0, 0.58, 1];
        const px = x => 16 + x * 168, py = y => 116 - y * 96;
        const lines = svg.querySelectorAll('line');
        if (lines[1]) { lines[1].setAttribute('x2', px(x1)); lines[1].setAttribute('y2', py(y1)); }
        if (lines[2]) { lines[2].setAttribute('x2', px(x2)); lines[2].setAttribute('y2', py(y2)); }
        const path = svg.querySelector('path');
        if (path) path.setAttribute('d', `M ${px(0)} ${py(0)} C ${px(x1)} ${py(y1)}, ${px(x2)} ${py(y2)}, ${px(1)} ${py(1)}`);
        const c1 = svg.querySelector('[data-bpt="1"]'), c2 = svg.querySelector('[data-bpt="2"]');
        if (c1) { c1.setAttribute('cx', px(x1)); c1.setAttribute('cy', py(y1)); }
        if (c2) { c2.setAttribute('cx', px(x2)); c2.setAttribute('cy', py(y2)); }
      };
      svg.querySelectorAll('[data-bpt]').forEach(c => c.addEventListener('pointerdown', e => {
        e.stopPropagation(); dragPt = +c.dataset.bpt; try { svg.setPointerCapture(e.pointerId); } catch (_) {}
      }));
      svg.addEventListener('pointermove', e => {
        if (!dragPt) return;
        const r = svg.getBoundingClientRect();
        const nx = clamp((((e.clientX - r.left) / Math.max(1, r.width)) * 200 - 16) / 168, 0, 1);
        const ny = clamp((116 - ((e.clientY - r.top) / Math.max(1, r.height)) * 132) / 96, -0.35, 1.35);
        activeKf.ease = 'custom';
        if (!Array.isArray(activeKf.cp)) activeKf.cp = [0.42, 0, 0.58, 1];
        if (dragPt === 1) { activeKf.cp[0] = Math.round(nx * 100) / 100; activeKf.cp[1] = Math.round(ny * 100) / 100; }
        else { activeKf.cp[2] = Math.round(nx * 100) / 100; activeKf.cp[3] = Math.round(ny * 100) / 100; }
        syncSvg(); drawFrame();
      });
      const endBez = () => { if (dragPt) { dragPt = 0; renderEventsTab(body); scheduleSave(); } };
      svg.addEventListener('pointerup', endBez);
      svg.addEventListener('pointercancel', endBez);
    }

    // Audio Mapping recipes + smart defaults
    body.querySelectorAll('[data-amrec]').forEach(b => b.onclick = () => {
      const rec = audioRecipes.find(r => r[0] === b.dataset.amrec); if (!rec) return;
      snapHist();
      ly.audioMaps.push(Object.assign({ id: uid('am'), enabled: true, source: 'master', mode: 'add' }, rec[2]));
      expandedAuto.add(ly.id);
      toastMsg(`Áudio reativo adicionado: ${rec[1]}`);
      renderEventsTab(body); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });
    const mAdd = body.querySelector('#v2-map-add');
    if (mAdd) mAdd.onclick = () => {
      snapHist();
      ly.audioMaps.push({ id: uid('am'), enabled: true, prop: 'scale', source: 'master', band: 'bass', mode: 'add', min: 94, max: 124, sens: 1.3, smooth: 0.3, curve: 'smooth' });
      expandedAuto.add(ly.id);
      renderEventsTab(body); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    };
    body.querySelectorAll('[data-mp]').forEach(el => el.onchange = () => {
      const m = ly.audioMaps[+el.dataset.i]; if (!m) return;
      snapHist();
      const key = el.dataset.mp;
      m[key] = el.type === 'checkbox' ? el.checked : el.value;
      if (key === 'prop') {
        const [mn, mx] = getSmartAudioRange(m.prop);
        m.min = mn; m.max = mx;
      }
      renderEventsTab(body); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });
    body.querySelectorAll('[data-mpn]').forEach(el => el.oninput = () => {
      const m = ly.audioMaps[+el.dataset.i]; if (!m) return;
      m[el.dataset.mpn] = parseFloat(el.value) || 0;
      const b = el.nextElementSibling; if (b && b.tagName === 'B') b.textContent = el.dataset.mpn === 'smooth' ? `${Math.round(m.smooth * 100)}%` : `${m.sens}×`;
      drawFrame(); scheduleSave();
    });
    body.querySelectorAll('[data-mpd]').forEach(b => b.onclick = () => {
      snapHist(); ly.audioMaps.splice(+b.dataset.mpd, 1); renderEventsTab(body); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });
  }

  // ---- Library Tab (Dynamic Counts: Visualizers, FX, Anims, Shapes, Presets) ----
  function renderLibraryTab(body) {
    const banner = replaceMode
      ? `<div class="v2-repban"><span>${_t('Replace Mode')}</span><button type="button" class="v2-btn" id="v2-repx">${_t('Exit Replace')}</button></div>` : '';
    let content = '';
    if (libCat === 'vis') {
      const cats = ['All', 'Bars', 'Circular', 'Waves', 'Geometric', 'Particles'];
      const list = visFilter === 'All' ? C().VISUALIZERS : C().VISUALIZERS.filter(v => v.cat === visFilter);
      content = `<div class="v2-cats">${cats.map(c => `<button type="button" data-vc="${c}" class="${visFilter === c ? 'on' : ''}">${c}</button>`).join('')}</div>` +
        `<div class="v2-grid3">${list.map(v => `<button type="button" class="v2-card" data-lvis="${v.id}"><b>${_esc(v.name)}</b><small>${v.cat}</small></button>`).join('')}</div>`;
    } else if (libCat === 'fx') {
      const cats = ['All', 'Blur', 'Light', 'Color', 'Distort', 'Stylize'];
      const list = fxFilter === 'All' ? C().EFFECTS : C().EFFECTS.filter(e => e.cat === fxFilter);
      content = `<div class="v2-cats">${cats.map(c => `<button type="button" data-fxf="${c}" class="${fxFilter === c ? 'on' : ''}">${c}</button>`).join('')}</div>` +
        `<div class="v2-grid3">${list.map(fx => `<button type="button" class="v2-card" data-lfx="${fx.id}"><b>${_esc(fx.name)}</b><small>${fx.cat}${fx.heavy ? ' · HQ' : ''}</small></button>`).join('')}</div>`;
    } else if (libCat === 'anim') {
      const cats = ['All', 'Entrance', 'Exit', 'Loop', 'Audio'];
      const list = animFilter === 'All' ? C().ANIMATIONS : C().ANIMATIONS.filter(a => a.cat === animFilter);
      content = `<div class="v2-cats">${cats.map(c => `<button type="button" data-ac="${c}" class="${animFilter === c ? 'on' : ''}">${c}</button>`).join('')}</div>` +
        `<div class="v2-grid3">${list.map(a => `<button type="button" class="v2-card" data-lanim="${a.id}"><b>${_esc(a.name)}</b><small>${a.cat}</small></button>`).join('')}</div>`;
    } else if (libCat === 'shapes') {
      content = `<div class="v2-chips">` +
        `<button type="button" class="v2-btn" id="v2-la-txt">${ic('type')}<span>${_t('Add Text')}</span></button>` +
        `<button type="button" class="v2-btn" id="v2-la-img">${ic('image')}<span>${_t('Add Image / PNG')}</span></button>` +
        `<button type="button" class="v2-btn" id="v2-la-cv">${ic('brush')}<span>${_t('From Canvas')}</span></button>` +
        `<button type="button" class="v2-btn" id="v2-la-pt">${ic('sparkle')}<span>${_t('Add Particles')}</span></button>` +
        `<button type="button" class="v2-btn" id="v2-la-bg">${ic('scenery')}<span>${_t('Add Background')}</span></button>` +
      `</div><div class="v2-grid3">${C().SHAPES.map(([id, nm]) => `<button type="button" class="v2-card" data-lshp="${id}"><b>${_esc(nm)}</b></button>`).join('')}</div>`;
    } else {
      content = `<div class="v2-st">${_t('Templates')}</div><div class="v2-grid3">${COMPOSITIONS.map(c => `<button type="button" class="v2-card" data-lcomp="${c.id}"><b>${_esc(c.name)}</b><small>${c.aspect}</small></button>`).join('')}</div>` +
        `<div class="v2-st">Visualizer Presets (${C().VIS_PRESETS.length})</div><div class="v2-grid3">${C().VIS_PRESETS.map(p => `<button type="button" class="v2-card" data-lvp="${p.id}"><b>${_esc(p.name)}</b></button>`).join('')}</div>` +
        `<div class="v2-st">FX Presets (${C().FX_PRESETS.length})</div><div class="v2-grid3">${C().FX_PRESETS.map(p => `<button type="button" class="v2-card" data-lfxp="${p.id}"><b>${_esc(p.name)}</b></button>`).join('')}</div>` +
        `<div class="v2-st">Text Presets (${C().TEXT_PRESETS.length})</div><div class="v2-grid3">${C().TEXT_PRESETS.map(p => `<button type="button" class="v2-card" data-ltxp="${p.id}"><b>${_esc(p.name)}</b></button>`).join('')}</div>`;
    }

    body.innerHTML = banner +
      `<div class="v2-cats">` +
        [['vis', `Visualizers (${C().VISUALIZERS.length})`], ['fx', `FX (${C().EFFECTS.length})`], ['anim', `Anims (${C().ANIMATIONS.length})`], ['shapes', `${_t('Shapes')} (${C().SHAPES.length})`], ['presets', _t('Presets')]].map(([id, lb]) => `<button type="button" data-lc="${id}" class="${libCat === id ? 'on' : ''}">${lb}</button>`).join('') +
      `</div>` + content;

    const rx = body.querySelector('#v2-repx'); if (rx) rx.onclick = () => { replaceMode = false; renderLibraryTab(body); };
    body.querySelectorAll('[data-lc]').forEach(b => b.onclick = () => { libCat = b.dataset.lc; renderLibraryTab(body); });
    body.querySelectorAll('[data-vc]').forEach(b => b.onclick = () => { visFilter = b.dataset.vc; renderLibraryTab(body); });
    body.querySelectorAll('[data-fxf]').forEach(b => b.onclick = () => { fxFilter = b.dataset.fxf; renderLibraryTab(body); });
    body.querySelectorAll('[data-ac]').forEach(b => b.onclick = () => { animFilter = b.dataset.ac; renderLibraryTab(body); });
    body.querySelectorAll('[data-lvis]').forEach(b => b.onclick = () => applyOrReplaceFromLibrary('vis', C().VISUALIZERS.find(v => v.id === b.dataset.lvis)));
    body.querySelectorAll('[data-lfx]').forEach(b => b.onclick = () => applyOrReplaceFromLibrary('fx', C().EFFECTS.find(v => v.id === b.dataset.lfx)));
    body.querySelectorAll('[data-lanim]').forEach(b => b.onclick = () => applyOrReplaceFromLibrary('anim', C().ANIMATIONS.find(v => v.id === b.dataset.lanim)));
    body.querySelectorAll('[data-lshp]').forEach(b => b.onclick = () => { const s = C().SHAPES.find(x => x[0] === b.dataset.lshp); applyOrReplaceFromLibrary('shape', { id: s[0], name: s[1] }); });
    body.querySelectorAll('[data-lcomp]').forEach(b => b.onclick = () => applyOrReplaceFromLibrary('comp', { id: b.dataset.lcomp }));
    body.querySelectorAll('[data-lvp]').forEach(b => b.onclick = () => { const p = C().VIS_PRESETS.find(x => x.id === b.dataset.lvp); applyOrReplaceFromLibrary('vis', { id: p.visKind, name: p.name, def: p }); });
    body.querySelectorAll('[data-lfxp]').forEach(b => b.onclick = () => applyOrReplaceFromLibrary('fx_preset', C().FX_PRESETS.find(x => x.id === b.dataset.lfxp)));
    body.querySelectorAll('[data-ltxp]').forEach(b => b.onclick = () => applyOrReplaceFromLibrary('txt_preset', C().TEXT_PRESETS.find(x => x.id === b.dataset.ltxp)));
    const aTxt = body.querySelector('#v2-la-txt'); if (aTxt) aTxt.onclick = () => addLayer('text');
    const aImg = body.querySelector('#v2-la-img'); if (aImg) aImg.onclick = () => modal.querySelector('#v2-imgfi').click();
    const aPt = body.querySelector('#v2-la-pt'); if (aPt) aPt.onclick = () => addLayer('particles');
    const aBg = body.querySelector('#v2-la-bg'); if (aBg) aBg.onclick = () => openDock('bg');
    const aCv = body.querySelector('#v2-la-cv');
    if (aCv) aCv.onclick = () => {
      const url = typeof window.__TF_SNAPSHOT_CANVAS === 'function' ? window.__TF_SNAPSHOT_CANVAS() : null;
      if (!url) { toastMsg(_t('No drawing on canvas')); return; }
      addLayer('draw', { name: 'Desenho', imgUrl: url }); toastMsg(_t('Canvas imported!'));
    };
  }

  // ---- Fonts Browser (36 categorized Google fonts, zero emoji stars) ----
  function renderFontsTab(body) {
    const favs = getFavFonts();
    const cats = ['All', 'Fav', 'Sans Serif', 'Bold', 'Rounded', 'Geometric', 'Serif', 'Display', 'Retro', 'Vintage', 'Pixel', 'Handwritten', 'Decorative', 'Condensed'];
    const q = fontQuery.trim().toLowerCase();
    const customList = (state.customFonts || []).map(f => ({ id: f.name, name: f.name, cat: 'Custom' }));
    let list = [...customList, ...C().FONTS];
    if (fontFilter === 'Fav') list = list.filter(f => favs.has(f.id));
    else if (fontFilter !== 'All') list = list.filter(f => f.cat === fontFilter);
    if (q) list = list.filter(f => f.name.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q));
    list.slice(0, 18).forEach(f => C().ensureGoogleFont(f.id));
    const ly = getSelLayer();

    body.innerHTML =
      `<div class="v2-row2">` +
        `<input type="search" class="v2-inp" id="v2-fq" placeholder="${_t('Search fonts...')}" value="${_esc(fontQuery)}">` +
        `<button type="button" class="v2-btn" id="v2-fup">${ic('upload')}<span>${_t('Import Font')}</span></button>` +
      `</div>` +
      `<div class="v2-cats">${cats.map(ct => `<button type="button" data-fc="${ct}" class="${fontFilter === ct ? 'on' : ''}">${ct === 'Fav' ? icStar(true) + '<span>' + _t('Favorites') + '</span>' : ct}</button>`).join('')}</div>` +
      `<div class="v2-flist">` +
        list.map(f => `<div class="v2-fitem${ly && ly.font === f.id ? ' on' : ''}">` +
          `<button type="button" class="v2-fprev" data-fsel="${_esc(f.id)}" style="font-family:'${_esc(f.id)}',sans-serif"><b>${_esc(f.name)}</b><small>${_esc(f.cat)}</small></button>` +
          `<button type="button" class="v2-ffav${favs.has(f.id) ? ' on' : ''}" data-ffav="${_esc(f.id)}" aria-label="Favorite">${icStar(favs.has(f.id))}</button>` +
        `</div>`).join('') +
      `</div>`;

    const fq = body.querySelector('#v2-fq'); if (fq) fq.oninput = () => { fontQuery = fq.value; renderFontsTab(body); const nf = body.querySelector('#v2-fq'); if (nf) { nf.focus(); nf.setSelectionRange(fontQuery.length, fontQuery.length); } };
    const fup = body.querySelector('#v2-fup'); if (fup) fup.onclick = () => modal.querySelector('#v2-fontfi').click();
    body.querySelectorAll('[data-fc]').forEach(b => b.onclick = () => { fontFilter = b.dataset.fc; C().preloadFontCategory(fontFilter); renderFontsTab(body); });
    body.querySelectorAll('[data-fsel]').forEach(b => b.onclick = () => {
      C().ensureGoogleFont(b.dataset.fsel);
      if (ly && ly.type === 'text') { snapHist(); ly.font = b.dataset.fsel; drawFrame(); renderFontsTab(body); scheduleSave(); }
      else addLayer('text', { name: b.dataset.fsel, font: b.dataset.fsel });
    });
    body.querySelectorAll('[data-ffav]').forEach(b => b.onclick = () => {
      const id = b.dataset.ffav;
      if (favs.has(id)) favs.delete(id); else favs.add(id);
      saveFavFonts(favs); renderFontsTab(body);
    });
  }

  // =========================================================================
  // CapCut-Style Pinned Bottom Dock + Bottom Editing Sheets (#v2-cap-sheet)
  // =========================================================================
  let animDir = 'in';
  let sfxCat = 'All';   // 'All' | 'Motion' | 'Distort' | 'Light' | 'Flash'
  let boomTab = 'presets'; // 'presets' | 'fine'
  let txtTab = 'text';  // 'text' | 'style' | 'font'
  let speedTab = 'norm'; // 'norm' | 'curve'
  let cutoutTab = 'mask'; // 'mask' | 'chroma'
  let mediaTab = 'crop';  // 'crop' | 'file'
  let kfProp = 'x';       // active quick keyframe prop in CapCut bar
  const ASPECT_LIST = [
    ['9:16', 'TikTok / Reels', 'Vertical'],
    ['16:9', 'YouTube / PC', 'Paisagem'],
    ['1:1', 'Quadrado', 'Feed'],
    ['4:5', 'Instagram', 'Retrato'],
    ['4:3', 'Clássico', 'TV / Retro'],
    ['21:9', 'Cinema', 'Ultrawide'],
  ];
  const LOOK_PRESETS = [
    { id: 'none', name: 'Normal', fxId: null, bg: ['#22d3ee', '#ff4d6d'], css: 'none' },
    { id: 'vivid', name: 'Vívido', fxId: 'saturation', val: 165, bg: ['#22d3ee', '#f43f5e'], css: 'saturate(1.65) contrast(1.08)' },
    { id: 'cinema', name: 'Cinema', fxId: 'color_correction', val: 120, bg: ['#0e7490', '#f97316'], css: 'contrast(1.18) saturate(1.2)' },
    { id: 'bw', name: 'P&B', fxId: 'grayscale', val: 100, bg: ['#cbd5e1', '#334155'], css: 'grayscale(1)' },
    { id: 'noir', name: 'Noir', fxId: 'contrast', val: 160, bg: ['#e2e8f0', '#09090b'], css: 'grayscale(1) contrast(1.5)' },
    { id: 'sepia', name: 'Sépia', fxId: 'sepia', val: 90, bg: ['#fde68a', '#78350f'], css: 'sepia(0.9)' },
    { id: 'warm', name: 'Quente', fxId: 'temperature', val: 72, color: '#f59e0b', bg: ['#fb923c', '#b91c1c'], css: 'sepia(0.35) saturate(1.35)' },
    { id: 'cool', name: 'Frio', fxId: 'temperature', val: 70, color: '#38bdf8', bg: ['#38bdf8', '#1e3a8a'], css: 'hue-rotate(15deg) saturate(1.15)' },
    { id: 'bloom', name: 'Bloom', fxId: 'bloom', val: 60, bg: ['#f0f9ff', '#38bdf8'], css: 'brightness(1.16) contrast(1.06)' },
    { id: 'vhs', name: 'VHS', fxId: 'vhs_tracking', val: 55, bg: ['#22d3ee', '#c026d3'], css: 'saturate(1.25) contrast(1.1)' },
    { id: 'rgb', name: 'Glitch', fxId: 'rgb_split', val: 50, bg: ['#06b6d4', '#ff4d6d'], css: 'contrast(1.2)' },
    { id: 'vig', name: 'Vinheta', fxId: 'vignette', val: 62, bg: ['#64748b', '#020617'], css: 'brightness(0.9)' },
    { id: 'duo', name: 'Duotone', fxId: 'duotone', val: 85, color: '#22d3ee', bg: ['#1e1b4b', '#22d3ee'], css: 'contrast(1.25) saturate(1.5)' },
    { id: 'fade', name: 'Retrô', fxId: 'fade_film', val: 42, color: '#18181b', bg: ['#78716c', '#1c1917'], css: 'contrast(0.88) saturate(0.82)' },
    { id: 'crt', name: 'TV CRT', fxId: 'scanlines', val: 52, bg: ['#0f172a', '#22c55e'], css: 'contrast(1.15)' },
    { id: 'comic', name: 'HQ', fxId: 'halftone', val: 46, color: '#000000', bg: ['#fde047', '#09090b'], css: 'contrast(1.35) saturate(1.2)' },
    { id: 'kale', name: 'Caleido', fxId: 'kaleidoscope', val: 48, bg: ['#ec4899', '#6366f1'], css: 'saturate(1.4)' },
    { id: 'soft', name: 'Suave', fxId: 'soft_focus', val: 58, bg: ['#fdf2f8', '#f9a8d4'], css: 'brightness(1.08) saturate(1.1)' },
    // +50 More Instant Filter Looks
    { id: 'lk_punch', name: 'Impacto', fxId: 'contrast', val: 145, bg: ['#f43f5e', '#09090b'], css: 'contrast(1.45)' },
    { id: 'lk_ultra', name: 'Ultra', fxId: 'saturation', val: 200, bg: ['#22d3ee', '#facc15'], css: 'saturate(2)' },
    { id: 'lk_muted', name: 'Opaco', fxId: 'saturation', val: 50, bg: ['#cbd5e1', '#64748b'], css: 'saturate(0.5)' },
    { id: 'lk_bright', name: 'Brilho+', fxId: 'brightness', val: 132, bg: ['#ffffff', '#fde68a'], css: 'brightness(1.32)' },
    { id: 'lk_dark', name: 'Escuro', fxId: 'brightness', val: 72, bg: ['#334155', '#020617'], css: 'brightness(0.72)' },
    { id: 'lk_glow_r', name: 'Glow Rosa', fxId: 'glow', val: 60, color: '#ff4d6d', bg: ['#fb7185', '#881337'], css: 'brightness(1.1)' },
    { id: 'lk_glow_c', name: 'Glow Ciano', fxId: 'glow', val: 60, color: '#22d3ee', bg: ['#67e8f9', '#164e63'], css: 'brightness(1.1)' },
    { id: 'lk_glow_g', name: 'Glow Ouro', fxId: 'glow', val: 58, color: '#facc15', bg: ['#fde047', '#713f12'], css: 'brightness(1.1)' },
    { id: 'lk_glow_v', name: 'Glow Roxo', fxId: 'glow', val: 62, color: '#a855f7', bg: ['#d8b4fe', '#3b0764'], css: 'brightness(1.1)' },
    { id: 'lk_hue1', name: 'Tom +45', fxId: 'hue', val: 45, bg: ['#f97316', '#facc15'], css: 'hue-rotate(45deg)' },
    { id: 'lk_hue2', name: 'Tom +90', fxId: 'hue', val: 90, bg: ['#22c55e', '#facc15'], css: 'hue-rotate(90deg)' },
    { id: 'lk_hue3', name: 'Tom +180', fxId: 'hue', val: 180, bg: ['#06b6d4', '#ec4899'], css: 'hue-rotate(180deg)' },
    { id: 'lk_hue4', name: 'Tom +270', fxId: 'hue', val: 270, bg: ['#a855f7', '#22d3ee'], css: 'hue-rotate(270deg)' },
    { id: 'lk_inv', name: 'Negativo', fxId: 'invert', val: 100, bg: ['#09090b', '#f8fafc'], css: 'invert(1)' },
    { id: 'lk_blur', name: 'Desfoque', fxId: 'blur', val: 12, bg: ['#bae6fd', '#64748b'], css: 'blur(3px)' },
    { id: 'lk_mblur', name: 'Veloz', fxId: 'motion_blur', val: 45, bg: ['#38bdf8', '#1e1b4b'], css: 'blur(2px)' },
    { id: 'lk_rblur', name: 'Giro', fxId: 'radial_blur', val: 42, bg: ['#c084fc', '#09090b'], css: 'contrast(1.1)' },
    { id: 'lk_zblur', name: 'ZoomFX', fxId: 'zoom_blur', val: 44, bg: ['#f43f5e', '#1e1b4b'], css: 'contrast(1.15)' },
    { id: 'lk_pix', name: 'Pixel', fxId: 'pixelation', val: 38, bg: ['#22c55e', '#052e16'], css: 'contrast(1.2)' },
    { id: 'lk_mos', name: 'Mosaico', fxId: 'mosaic', val: 46, bg: ['#fb923c', '#431407'], css: 'contrast(1.15)' },
    { id: 'lk_post', name: 'Poster', fxId: 'posterize', val: 5, bg: ['#facc15', '#dc2626'], css: 'contrast(1.4) saturate(1.4)' },
    { id: 'lk_sharp', name: 'Nítido', fxId: 'sharpen', val: 68, bg: ['#e2e8f0', '#0f172a'], css: 'contrast(1.16)' },
    { id: 'lk_emboss', name: 'Relevo', fxId: 'emboss', val: 65, bg: ['#94a3b8', '#334155'], css: 'grayscale(0.6) contrast(1.2)' },
    { id: 'lk_grain', name: 'Grão', fxId: 'grain', val: 48, bg: ['#78716c', '#1c1917'], css: 'contrast(1.08)' },
    { id: 'lk_noise', name: 'Ruído', fxId: 'noise', val: 44, bg: ['#52525b', '#09090b'], css: 'contrast(1.12)' },
    { id: 'lk_ripple', name: 'Onda', fxId: 'ripple', val: 46, bg: ['#0284c7', '#082f49'], css: 'saturate(1.1)' },
    { id: 'lk_dist', name: 'Distorce', fxId: 'distortion', val: 42, bg: ['#ec4899', '#312e81'], css: 'contrast(1.15)' },
    { id: 'lk_lens', name: 'Olho', fxId: 'lens_distortion', val: 58, bg: ['#22d3ee', '#0f172a'], css: 'contrast(1.1)' },
    { id: 'lk_wave', name: 'Ondula', fxId: 'wave_shear', val: 40, bg: ['#10b981', '#022c22'], css: 'saturate(1.15)' },
    { id: 'lk_edge', name: 'Bordas', fxId: 'edge_detect', val: 85, bg: ['#22d3ee', '#020617'], css: 'invert(1) contrast(1.5)' },
    { id: 'lk_sol', name: 'Solar', fxId: 'solarize', val: 60, bg: ['#fde047', '#6d28d9'], css: 'contrast(1.3) hue-rotate(40deg)' },
    { id: 'lk_swap', name: 'Troca', fxId: 'channel_swap', val: 90, bg: ['#f43f5e', '#22d3ee'], css: 'hue-rotate(120deg)' },
    { id: 'lk_leak_r', name: 'Leak R', fxId: 'light_leak', val: 65, color: '#ef4444', bg: ['#ef4444', '#1c1917'], css: 'sepia(0.25) saturate(1.25)' },
    { id: 'lk_leak_o', name: 'Leak O', fxId: 'light_leak', val: 65, color: '#fb923c', bg: ['#fb923c', '#451a03'], css: 'sepia(0.3) saturate(1.3)' },
    { id: 'lk_leak_b', name: 'Leak B', fxId: 'light_leak', val: 65, color: '#38bdf8', bg: ['#38bdf8', '#082f49'], css: 'hue-rotate(12deg) brightness(1.08)' },
    { id: 'lk_spot', name: 'Foco', fxId: 'spotlight', val: 64, color: '#fef9c3', bg: ['#fef9c3', '#1c1917'], css: 'brightness(1.05)' },
    { id: 'lk_sun', name: 'Sol', fxId: 'sunburst', val: 58, color: '#fde047', bg: ['#fde047', '#b45309'], css: 'brightness(1.12) saturate(1.25)' },
    { id: 'lk_echo', name: 'Eco', fxId: 'echo_trail', val: 56, bg: ['#a855f7', '#0f172a'], css: 'brightness(1.06)' },
    { id: 'lk_tilt', name: 'Mini', fxId: 'tilt_shift', val: 62, bg: ['#34d399', '#064e3b'], css: 'saturate(1.25)' },
    { id: 'lk_mirx', name: 'Esp. X', fxId: 'mirror_x', val: 100, bg: ['#818cf8', '#1e1b4b'], css: 'contrast(1.08)' },
    { id: 'lk_miry', name: 'Esp. Y', fxId: 'mirror_y', val: 100, bg: ['#fb7185', '#4c0519'], css: 'contrast(1.08)' },
    { id: 'lk_let', name: 'Faixas', fxId: 'letterbox', val: 48, color: '#000000', bg: ['#27272a', '#000000'], css: 'contrast(1.12)' },
    { id: 'lk_frm', name: 'Filme', fxId: 'film_frame', val: 58, color: '#18181b', bg: ['#a8a29e', '#1c1917'], css: 'sepia(0.2)' },
    { id: 'lk_chr', name: 'Croma', fxId: 'chromatic_aberration', val: 42, bg: ['#ef4444', '#3b82f6'], css: 'contrast(1.18)' },
    { id: 'lk_iglw', name: 'Borda+', fxId: 'inner_glow', val: 60, color: '#facc15', bg: ['#facc15', '#09090b'], css: 'brightness(1.08)' },
    { id: 'lk_oglw', name: 'Halo', fxId: 'outer_glow', val: 64, color: '#ec4899', bg: ['#f472b6', '#312e81'], css: 'brightness(1.1)' },
    { id: 'lk_temp_a', name: 'Âmbar', fxId: 'temperature', val: 85, color: '#d97706', bg: ['#f59e0b', '#451a03'], css: 'sepia(0.45) saturate(1.3)' },
    { id: 'lk_temp_p', name: 'Rosa', fxId: 'temperature', val: 65, color: '#f472b6', bg: ['#fbcfe8', '#831843'], css: 'hue-rotate(-15deg) saturate(1.2)' },
    { id: 'lk_temp_m', name: 'Menta', fxId: 'temperature', val: 60, color: '#34d399', bg: ['#6ee7b7', '#064e3b'], css: 'hue-rotate(30deg) saturate(1.1)' },
    { id: 'lk_shd', name: 'Sombra', fxId: 'shadow', val: 75, color: '#000000', bg: ['#71717a', '#09090b'], css: 'contrast(1.1)' },
  ];
  const QUICK_FONTS = [
    'Anton', 'Bebas Neue', 'Orbitron', 'Playfair Display',
    'Cinzel', 'Plus Jakarta Sans', 'Montserrat', 'Oswald',
    'Poppins', 'Kanit', 'Staatliches', 'Titan One',
    'Permanent Marker', 'Pacifico', 'Bungee', 'Press Start 2P',
    'Rubik Glitch', 'Great Vibes',
  ];

  function syncTlToolBtns() {
    if (!modal) return;
    const pasteBtn = modal.querySelector('#v2-paste');
    if (pasteBtn) pasteBtn.disabled = !clipboardLayer;
    const copyBtn = modal.querySelector('#v2-copy');
    const ly = getSelLayer();
    if (copyBtn) copyBtn.disabled = !ly || ly.type === 'bg';
  }

  function stopCtxThumbLoop() {
    if (ctxThumbRaf) { cancelAnimationFrame(ctxThumbRaf); ctxThumbRaf = 0; }
  }

  function drawCtxMiniThumb(cv, kind, id, sec, ly) {
    const w = cv.width, h = cv.height;
    const c = cv.getContext('2d');
    const cs = getComputedStyle(modal || document.documentElement);
    const ac1 = (cs.getPropertyValue('--c1') || '').trim() || '#ff4d6d';
    const ac2 = (cs.getPropertyValue('--c2') || '').trim() || '#ff758c';
    const bgCol = (cs.getPropertyValue('--p1') || '').trim() || '#141418';
    c.clearRect(0, 0, w, h);
    c.fillStyle = bgCol;
    c.fillRect(0, 0, w, h);

    if (kind === 'anim') {
      const p = (sec * 1.15) % 1.35;
      const u = clamp(p, 0, 1);
      const tr = animDir === 'combo' && typeof C().evalComboTransition === 'function'
        ? C().evalComboTransition(id, (sec * 1.0) % 1)
        : (typeof C().evalTransition === 'function' ? C().evalTransition(id, u, animDir) : { op: 1, dxPct: 0, dyPct: 0, sx: 1, sy: 1, rotDeg: 0, blur: 0 });
      c.save();
      c.globalAlpha = clamp(tr.op, 0, 1);
      if (c.filter !== undefined && tr.blur > 0.2) c.filter = `blur(${Math.min(4, tr.blur * 0.25).toFixed(1)}px)`;
      c.translate(w / 2 + (tr.dxPct / 100) * w * 0.6, h / 2 + (tr.dyPct / 100) * h * 0.6);
      c.rotate((tr.rotDeg * Math.PI) / 180);
      c.scale(clamp(tr.sx, 0.05, 2.2), clamp(tr.sy, 0.05, 2.2));
      const g = c.createLinearGradient(-13, -10, 13, 10);
      g.addColorStop(0, ac1);
      g.addColorStop(1, ac2);
      c.fillStyle = g;
      c.beginPath();
      if (c.roundRect) c.roundRect(-13, -10, 26, 20, 5);
      else c.rect(-13, -10, 26, 20);
      c.fill();
      c.restore();
    } else if (kind === 'screenfx') {
      const g = c.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#18181f');
      g.addColorStop(0.55, ac2);
      g.addColorStop(1, ac1);
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.88)';
      c.beginPath(); c.arc(w * 0.34, h * 0.44, 10, 0, Math.PI * 2); c.fill();
      c.fillStyle = ac1;
      c.fillRect(w * 0.48, h * 0.3, 16, 20);
      if (typeof C().applyScreenFxPass === 'function') {
        C().applyScreenFxPass(c, w, h, id, 0.85, sec, 'thumb');
      }
    } else if (kind === 'flash') {
      c.fillStyle = bgCol;
      c.fillRect(0, 0, w, h);
      c.fillStyle = ac1;
      c.fillRect(9, 13, w - 18, h - 26);
      const u = (sec * 1.4) % 1;
      const val = clamp(1 - u, 0, 1);
      if (id === 'black') {
        c.fillStyle = `rgba(0,0,0,${(val * 0.9).toFixed(2)})`;
        c.fillRect(0, 0, w, h);
      } else if (id === 'color') {
        c.fillStyle = C().rgba((ly && ly.color) || ac1, val * 0.85);
        c.fillRect(0, 0, w, h);
      } else if (id === 'bloom') {
        const rg = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.65);
        rg.addColorStop(0, `rgba(255,255,255,${val.toFixed(2)})`);
        rg.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = rg;
        c.fillRect(0, 0, w, h);
      } else {
        c.fillStyle = `rgba(255,255,255,${(val * 0.9).toFixed(2)})`;
        c.fillRect(0, 0, w, h);
      }
    } else if (kind === 'blend') {
      c.fillStyle = ac2;
      c.beginPath(); c.arc(w * 0.39, h * 0.5, 13, 0, Math.PI * 2); c.fill();
      c.save();
      c.globalCompositeOperation = id || 'source-over';
      c.fillStyle = ac1;
      c.beginPath(); c.arc(w * 0.61, h * 0.5, 13, 0, Math.PI * 2); c.fill();
      c.restore();
    } else if (kind === 'beat') {
      const pat = String(id || '2000200020002000').padEnd(16, '0');
      const idx = Math.floor(sec * 6) % 16;
      const pulse = parseInt(pat[idx] || '0', 10) || 0;
      const sc = 1 + (pulse === 2 ? 0.22 : (pulse === 1 ? 0.1 : 0));
      c.save();
      c.translate(w / 2, h * 0.45);
      c.scale(sc, sc);
      const rg = c.createRadialGradient(0, 0, 2, 0, 0, 16);
      rg.addColorStop(0, ac1);
      rg.addColorStop(1, ac2);
      c.fillStyle = rg;
      c.beginPath(); c.arc(0, 0, 13, 0, Math.PI * 2); c.fill();
      c.restore();
      const bw = (w - 10) / 8;
      for (let i = 0; i < 8; i++) {
        const v = parseInt(pat[i * 2] || '0', 10) || 0;
        const bh = v === 2 ? 12 : (v === 1 ? 7 : 3);
        c.fillStyle = v === 2 ? ac1 : (v === 1 ? ac2 : 'rgba(128,128,140,0.32)');
        c.fillRect(5 + i * bw + 1, h - 4 - bh, Math.max(2, bw - 2), bh);
      }
    } else if (kind === 'look') {
      const lp = LOOK_PRESETS.find(x => x.id === id) || LOOK_PRESETS[0];
      c.save();
      if (c.filter !== undefined) c.filter = lp.css || 'none';
      const g = c.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, lp.bg[0]);
      g.addColorStop(1, lp.bg[1]);
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.28)';
      c.beginPath(); c.arc(w * 0.36, h * 0.38, 12, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(15,23,42,0.45)';
      c.fillRect(8, h * 0.62, w - 16, h * 0.24);
      c.restore();
      if (lp.id === 'vig') {
        const rg = c.createRadialGradient(w / 2, h / 2, w * 0.14, w / 2, h / 2, w * 0.68);
        rg.addColorStop(0, 'rgba(0,0,0,0)');
        rg.addColorStop(1, 'rgba(0,0,0,0.75)');
        c.fillStyle = rg;
        c.fillRect(0, 0, w, h);
      }
    }
  }

  function startCtxThumbLoop() {
    stopCtxThumbLoop();
    const tray = modal && modal.querySelector('#v2-cap-sheet');
    if (!isOpen || !tray || tray.classList.contains('off')) return;
    const cvs = Array.from(tray.querySelectorAll('canvas[data-cthumb]'));
    if (!cvs.length) return;
    const ly = getSelLayer();
    let lastDraw = 0;
    const step = now => {
      if (!isOpen || !ctxTool || tray.classList.contains('off')) { ctxThumbRaf = 0; return; }
      if (now - lastDraw >= 48) {
        lastDraw = now;
        const sec = now / 1000;
        for (const cv of cvs) drawCtxMiniThumb(cv, cv.dataset.cthumb, cv.dataset.cid, sec, ly);
      }
      ctxThumbRaf = requestAnimationFrame(step);
    };
    ctxThumbRaf = requestAnimationFrame(step);
  }

  function renderCtxTray() {
    if (!modal) return;
    const tray = modal.querySelector('#v2-cap-sheet');
    const tlWrap = modal.querySelector('#v2-tlwrap');
    if (!tray) return;
    const ly = getSelLayer(), tr = getSelAudio();
    const isGlobalTool = ctxTool === 'ratio';
    if (!ctxTool || (!ly && !tr && !isGlobalTool)) {
      stopCtxThumbLoop();
      tray.classList.add('off');
      tray.innerHTML = '';
      if (tlWrap) tlWrap.classList.remove('sheet-open');
      modal.classList.remove('cap-open');
      return;
    }

    let html = '';
    const capHead = (leftHtml, centerHtml, rightTitle = 'Aplicar') =>
      `<div class="v2-cap-hd">` +
        `<div class="v2-cap-hl">${leftHtml}</div>` +
        `<div class="v2-cap-tabs">${centerHtml}</div>` +
        `<button type="button" class="v2-cap-ok" id="v2-tray-ok" title="${rightTitle}">${ic('check')}</button>` +
      `</div>`;

    if (ly && ly.type === 'boom' && ctxTool === 'edit') {
      const stepsStr = String(ly.steps || '2000200020002000').padEnd(16, '0');
      const curEaseId = (C().EASE_CURVES.find(c => JSON.stringify(c[2]) === JSON.stringify(ly.ease) || c[0] === ly.ease) || ['exo'])[0];
      const presets = C().BOOM_PRESETS.filter(([pat]) => pat !== '0000000000000000');
      const bpmNow = clamp(Math.round(state.bpm || 126), 40, 240);
      const stepDur = 60 / Math.max(40, bpmNow) / 4;
      const curStep = (audio && audio.isPlaying)
        ? (((Math.floor((curSec + (state.beatOffset || 0)) / stepDur)) % 16) + 16) % 16
        : -1;
      const tabsHtml =
        `<button type="button" class="v2-cap-tab${boomTab === 'presets' ? ' on' : ''}" data-bmtab="presets">Ritmo</button>` +
        `<button type="button" class="v2-cap-tab${boomTab === 'fine' ? ' on' : ''}" data-bmtab="fine">Marcas</button>`;
      const slidersHtml =
        `<div class="v2-cap-sliders">` +
          `<div class="v2-cap-bpm">` +
            `<button type="button" id="v2-bm-bpm-d" title="-1 BPM">-</button>` +
            `<b id="v2-bm-bpm-v">${bpmNow} BPM</b>` +
            `<button type="button" id="v2-bm-bpm-u" title="+1 BPM">+</button>` +
            `<button type="button" class="tap" id="v2-bm-tap">Tap</button>` +
          `</div>` +
          `<label class="v2-cap-sl"><span>Pulso</span><input type="range" id="v2-bm-force" min="0" max="100" value="${ly.force ?? 42}"><b>${Math.round(ly.force ?? 42)}%</b></label>` +
          `<label class="v2-cap-sl"><span>Brilho</span><input type="range" id="v2-bm-flash" min="0" max="100" value="${ly.flash ?? 12}"><b>${Math.round(ly.flash ?? 12)}%</b></label>` +
          `<label class="v2-cap-sl-sel"><span>Curva</span><select id="v2-bm-ease">${C().EASE_CURVES.map(([id, nm]) => `<option value="${id}"${curEaseId === id ? ' selected' : ''}>${_esc(nm)}</option>`).join('')}</select></label>` +
        `</div>`;
      const bodyHtml = boomTab === 'presets'
        ? `<div class="v2-thstrip">${presets.map(([pat, nm]) =>
            `<button type="button" class="v2-thcard${stepsStr === pat ? ' on' : ''}" data-bmpat="${pat}">` +
              `<canvas width="56" height="56" data-cthumb="beat" data-cid="${pat}"></canvas><span>${_esc(nm)}</span>` +
            `</button>`
          ).join('')}</div>`
        : `<div class="v2-beat-bars">${stepsStr.split('').slice(0, 16).map((ch, idx) => {
            const v = parseInt(ch, 10) || 0;
            return `<button type="button" class="v2-bbar v${v}${idx === curStep ? ' now' : ''}" data-bstep="${idx}" title="Tempo ${idx + 1}: ${v === 2 ? 'Forte' : (v === 1 ? 'Médio' : 'Off')}"><i></i><small>${idx + 1}</small></button>`;
          }).join('')}</div>`;
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">Zerar</button>`, tabsHtml) + slidersHtml + bodyHtml;
    } else if (ly && (ly.type === 'screen' || ly.type === 'flash') && (ctxTool === 'edit' || ctxTool === 'screenfx')) {
      const isFlash = ly.type === 'flash';
      if (isFlash && sfxCat !== 'Flash') sfxCat = 'Flash';
      const cats = [
        ['All', 'Todos'],
        ['Motion', 'Movimento'],
        ['Distort', 'Distorção'],
        ['Light', 'Luz & Cor'],
        ['Flash', 'Flash'],
      ];
      const clipStart = ly.startT || 0;
      const clipEnd = ly.endT > clipStart ? ly.endT : duration;
      const clipLen = Math.max(0.2, Math.round((clipEnd - clipStart) * 10) / 10);
      const maxLen = Math.max(2, Math.min(30, duration));
      const curEaseId = (C().EASE_CURVES.find(c => JSON.stringify(c[2]) === JSON.stringify(ly.ease) || c[0] === ly.ease) || ['out'])[0];
      const tabsHtml = cats.map(([id, lb]) =>
        `<button type="button" class="v2-cap-tab${sfxCat === id ? ' on' : ''}" data-sfxcat="${id}">${lb}</button>`
      ).join('');
      const durCtrl =
        `<label class="v2-cap-sl"><span>Duração</span><input type="range" id="v2-fx-dur" min="0.2" max="${maxLen}" step="0.1" value="${Math.min(maxLen, clipLen)}"><b>${clipLen.toFixed(1)}s</b></label>` +
        `<button type="button" class="v2-cap-btn" id="v2-fx-move" title="Mover início para a agulha">Mover p/ agulha</button>`;
      let slidersHtml = '';
      let stripHtml = '';
      if (sfxCat === 'Flash' || isFlash) {
        slidersHtml =
          `<div class="v2-cap-sliders">` +
            `<label class="v2-cap-sl"><span>Intensidade</span><input type="range" id="v2-fl-force" min="10" max="150" value="${ly.force ?? 82}"><b>${Math.round(ly.force ?? 82)}%</b></label>` +
            durCtrl +
            `<label class="v2-cap-sl-col"><span>Cor</span><input type="color" id="v2-fl-col" value="${ly.color || '#ffffff'}"></label>` +
            `<label class="v2-cap-sl-sel"><span>Curva</span><select id="v2-fl-ease">${C().EASE_CURVES.map(([id, nm]) => `<option value="${id}"${curEaseId === id ? ' selected' : ''}>${_esc(nm)}</option>`).join('')}</select></label>` +
          `</div>`;
        stripHtml = `<div class="v2-thstrip">${C().FLASH_KINDS.map(([id, nm]) =>
          `<button type="button" class="v2-thcard${isFlash && (ly.kind || 'white') === id ? ' on' : ''}" data-fk="${id}">` +
            `<canvas width="56" height="56" data-cthumb="flash" data-cid="${id}"></canvas><span>${_esc(nm)}</span>` +
          `</button>`
        ).join('')}</div>`;
      } else {
        const list = sfxCat === 'All'
          ? C().SCREEN_FX_LIST
          : C().SCREEN_FX_LIST.filter(f => (sfxCat === 'Light' ? (f.cat === 'Light' || f.cat === 'Color' || f.cat === 'Blur') : f.cat === sfxCat));
        slidersHtml =
          `<div class="v2-cap-sliders">` +
            `<label class="v2-cap-sl"><span>Intensidade</span><input type="range" id="v2-sfx-i" min="0" max="150" value="${ly.fxi ?? 75}"><b>${Math.round(ly.fxi ?? 75)}%</b></label>` +
            durCtrl +
          `</div>`;
        stripHtml = `<div class="v2-thstrip">${list.map(fx =>
          `<button type="button" class="v2-thcard${!isFlash && (ly.screenFx || 'shake2') === fx.id ? ' on' : ''}" data-sfx="${fx.id}">` +
            `<canvas width="56" height="56" data-cthumb="screenfx" data-cid="${fx.id}"></canvas><span>${_esc(fx.name)}</span>` +
          `</button>`
        ).join('')}</div>`;
      }
      html = capHead(`<span class="v2-cap-lbl">Efeitos</span>`, tabsHtml) + slidersHtml + stripHtml;
    } else if (ly && ctxTool === 'layerfx') {
      const fxList = Array.isArray(ly.effects) ? ly.effects : [];
      const activeLook = LOOK_PRESETS.find(lp => lp.fxId && fxList.some(f => f.id === lp.fxId && f.on && (!lp.color || (f.params && f.params.color === lp.color)))) || LOOK_PRESETS[0];
      const activeFxObj = activeLook.fxId ? fxList.find(f => f.id === activeLook.fxId) : null;
      const curAmt = activeFxObj && activeFxObj.params && activeFxObj.params.amount !== undefined
        ? Math.round(activeFxObj.params.amount)
        : (activeLook.val ?? 60);
      html = capHead(`<span class="v2-cap-lbl">Filtros</span>`, `<span class="v2-cap-tab on">Visual</span>`) +
        (activeLook.fxId
          ? `<div class="v2-cap-sliders"><label class="v2-cap-sl"><span>Intensidade</span><input type="range" id="v2-lk-amt" min="0" max="${activeLook.id === 'vivid' || activeLook.id === 'noir' ? 220 : 150}" value="${curAmt}"><b>${curAmt}</b></label></div>`
          : '') +
        `<div class="v2-thstrip">${LOOK_PRESETS.map(lp =>
          `<button type="button" class="v2-thcard${activeLook.id === lp.id ? ' on' : ''}" data-look="${lp.id}">` +
            `<canvas width="56" height="56" data-cthumb="look" data-cid="${lp.id}"></canvas><span>${_esc(lp.name)}</span>` +
          `</button>`
        ).join('')}</div>`;
    } else if (ctxTool === 'ratio') {
      html = capHead(`<span class="v2-cap-lbl">Formato</span>`, `<span class="v2-cap-tab on">Proporção</span>`) +
        `<div class="v2-cap-grid">${ASPECT_LIST.map(([id, title, sub]) =>
          `<button type="button" class="v2-cap-card${(state.aspect || '16:9') === id ? ' on' : ''}" data-ratio="${id}"><b>${id}</b><small>${title}</small></button>`
        ).join('')}</div>`;
    } else if (ly && ctxTool === 'anim') {
      const curId = animDir === 'in' ? (ly.animIn || 'none') : (animDir === 'out' ? (ly.animOut || 'none') : (ly.animCombo || 'none'));
      const animList = animDir === 'combo' ? (C().COMBO_TRANSITIONS || []) : C().TRANSITIONS;
      const tabsHtml =
        `<button type="button" class="v2-cap-tab${animDir === 'in' ? ' on' : ''}" data-adir="in">Entrada</button>` +
        `<button type="button" class="v2-cap-tab${animDir === 'out' ? ' on' : ''}" data-adir="out">Saída</button>` +
        `<button type="button" class="v2-cap-tab${animDir === 'combo' ? ' on' : ''}" data-adir="combo">Combinação</button>`;
      const slidersHtml =
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl"><span>Duração</span><input type="range" id="v2-adur" min="0.1" max="2.5" step="0.05" value="${ly.animDur ?? 0.4}"><b>${(ly.animDur ?? 0.4).toFixed(2)}s</b></label>` +
        `</div>`;
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">Nenhuma</button>`, tabsHtml) +
        slidersHtml +
        `<div class="v2-thstrip">${animList.map(t =>
          `<button type="button" class="v2-thcard${curId === t.id ? ' on' : ''}" data-trid="${t.id}">` +
            `<canvas width="56" height="56" data-cthumb="anim" data-cid="${t.id}"></canvas><span>${_esc(t.name)}</span>` +
          `</button>`
        ).join('')}</div>`;
    } else if (ly && ctxTool === 'speed') {
      const spd = ly.speed ?? 1;
      const curCurve = ly.speedCurve || 'none';
      const curLen = Math.max(0.2, (ly.endT > (ly.startT || 0) ? ly.endT : duration) - (ly.startT || 0));
      const tabsHtml =
        `<button type="button" class="v2-cap-tab${speedTab === 'norm' ? ' on' : ''}" data-spdtab="norm">Normal</button>` +
        `<button type="button" class="v2-cap-tab${speedTab === 'curve' ? ' on' : ''}" data-spdtab="curve">Curvas</button>`;
      const spdBody = speedTab === 'norm'
        ? `<div class="v2-cap-sliders">` +
            `<label class="v2-cap-sl"><span>Velocidade</span><input type="range" id="v2-sp-val" min="0.1" max="6" step="0.1" value="${clamp(spd, 0.1, 6)}"><b>${spd.toFixed(1)}×</b></label>` +
            `<span class="v2-cap-lbl" id="v2-sp-dur" style="margin:0 6px;font-variant-numeric:tabular-nums">${curLen.toFixed(1)}s</span>` +
            `<button type="button" class="v2-cap-btn${ly.reverse ? ' on' : ''}" id="v2-sp-rev">${ic('swap')}<span>Reverter Vídeo</span></button>` +
          `</div>` +
          `<div class="v2-cap-qrow">${[0.2, 0.5, 1.0, 1.5, 2.0, 4.0].map(v => `<button type="button" class="${Math.abs(spd - v) < 0.05 ? 'on' : ''}" data-qspd="${v}">${v}×</button>`).join('')}</div>`
        : `<div class="v2-cap-grid">${(C().SPEED_CURVES || []).map(cv =>
            `<button type="button" class="v2-cap-card${curCurve === cv.id ? ' on' : ''}" data-spcv="${cv.id}"><b>${_esc(cv.name)}</b><small>${_esc(cv.sub)}</small></button>`
          ).join('')}</div>`;
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">1.0×</button>`, tabsHtml) + spdBody;
    } else if (ly && ctxTool === 'adjust') {
      const adj = ly.adj || {};
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">Redefinir</button>`, `<span class="v2-cap-tab on">Ajustar</span>`) +
        `<div class="v2-cap-adj">${(C().ADJ_FIELDS || []).map(([k, lbl, mn, mx, st]) => {
          const val = Math.round(adj[k] || 0);
          return `<label class="v2-cap-sl"><span>${_esc(lbl)}</span><input type="range" data-adj="${k}" min="${mn}" max="${mx}" step="${st}" value="${val}"><b>${val > 0 ? '+' + val : val}</b></label>`;
        }).join('')}</div>`;
    } else if (ly && ctxTool === 'cutout') {
      const tabsHtml =
        `<button type="button" class="v2-cap-tab${cutoutTab === 'mask' ? ' on' : ''}" data-cuttab="mask">Máscara</button>` +
        `<button type="button" class="v2-cap-tab${cutoutTab === 'chroma' ? ' on' : ''}" data-cuttab="chroma">Chroma Key</button>`;
      const cutBody = cutoutTab === 'mask'
        ? `<div class="v2-cap-acts">${(C().MASK_MODES || []).map(([id, lb]) =>
            `<button type="button" class="v2-cap-btn${(ly.maskShape || 'none') === id ? ' on' : ''}" data-mask="${id}">${_esc(lb)}</button>`
          ).join('')}<button type="button" class="v2-cap-btn${ly.maskInvert ? ' on' : ''}" id="v2-mk-inv">${ic('swap')}<span>Inverter</span></button></div>` +
          `<div class="v2-cap-sliders">` +
            `<label class="v2-cap-sl"><span>Tamanho</span><input type="range" id="v2-mk-sc" min="15" max="200" step="1" value="${Math.round(ly.maskScale ?? 72)}"><b>${Math.round(ly.maskScale ?? 72)}%</b></label>` +
            `<label class="v2-cap-sl"><span>Rotação</span><input type="range" id="v2-mk-rot" min="-180" max="180" step="1" value="${Math.round(ly.maskRot ?? 0)}"><b>${Math.round(ly.maskRot ?? 0)}°</b></label>` +
          `</div>`
        : `<div class="v2-cap-sliders">` +
            `<button type="button" class="v2-cap-btn${ly.ckOn ? ' on' : ''}" id="v2-ck-on">${ic('cutout')}<span>${ly.ckOn ? 'Chroma Ativo' : 'Ativar Chroma Key'}</span></button>` +
            `<label class="v2-cap-sl-col"><span>Cor alvo</span><input type="color" id="v2-ck-col" value="${ly.ckColor || '#00ff00'}"></label>` +
            `<label class="v2-cap-sl"><span>Intensidade</span><input type="range" id="v2-ck-str" min="5" max="100" step="1" value="${Math.round(ly.ckStrength ?? 45)}"><b>${Math.round(ly.ckStrength ?? 45)}%</b></label>` +
            `<label class="v2-cap-sl"><span>Sombra</span><input type="range" id="v2-ck-shd" min="0" max="100" step="1" value="${Math.round(ly.ckShadow ?? 20)}"><b>${Math.round(ly.ckShadow ?? 20)}%</b></label>` +
          `</div>`;
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">Limpar</button>`, tabsHtml) + cutBody;
    } else if (ly && ctxTool === 'kf_quick') {
      const kfPropsList = [['x', 'Posição X', -20, 120, 0.5, '%'], ['y', 'Posição Y', -20, 120, 0.5, '%'], ['scaleX', 'Escala X', 5, 300, 1, '%'], ['scaleY', 'Escala Y', 5, 300, 1, '%'], ['rot', 'Rotação', -360, 360, 1, '°'], ['opacity', 'Opacidade', 0, 100, 1, '%']];
      if (!kfPropsList.some(p => p[0] === kfProp)) kfProp = 'x';
      const meta = kfPropsList.find(p => p[0] === kfProp) || kfPropsList[0];
      const lane = ((ly.propKf && ly.propKf[kfProp]) || []).slice().sort((a, b) => a.t - b.t);
      const exactIdx = lane.findIndex(k => Math.abs(k.t - curSec) < 0.08);
      const curVal = Math.round(evalCurrentPropValue(ly, kfProp) * 100) / 100;
      const curEase = (lane[exactIdx] && lane[exactIdx].ease) || (lane.filter(k => k.t <= curSec).pop()?.ease) || 'smooth';
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">Limpar prop.</button>`, `<span class="v2-cap-tab on">Keyframes (${lane.length})</span>`) +
        `<div class="v2-cap-acts">${kfPropsList.map(([pk, pl]) => {
          const cnt = (ly.propKf && ly.propKf[pk] ? ly.propKf[pk].length : 0);
          return `<button type="button" class="v2-cap-btn${kfProp === pk ? ' on' : ''}" data-kfpk="${pk}">${pl}${cnt ? ` (${cnt})` : ''}</button>`;
        }).join('')}</div>` +
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl"><span>${meta[1]}</span><input type="range" id="v2-qkf-rng" min="${meta[2]}" max="${meta[3]}" step="${meta[4]}" value="${clamp(curVal, meta[2], meta[3])}"><b>${curVal}${meta[5]}</b></label>` +
          `<button type="button" class="v2-cap-btn" id="v2-qkf-prev">${ic('skipBack')}<span>Ant.</span></button>` +
          `<button type="button" class="v2-cap-btn${exactIdx >= 0 ? ' on' : ''}" id="v2-qkf-tog">${ic('diamond')}<span>${exactIdx >= 0 ? 'Remover ◆' : 'Gravar ◆'}</span></button>` +
          `<button type="button" class="v2-cap-btn" id="v2-qkf-next"><span>Próx.</span>${ic('skipFwd')}</button>` +
          `<label class="v2-cap-sl-sel"><span>Curva</span><select id="v2-qkf-ez">${[['linear', 'Linear'], ['smooth', 'Suave'], ['easeIn', 'Acelera'], ['easeOut', 'Freia'], ['back', 'Elástico'], ['bounce', 'Quica'], ['hold', 'Corte']].map(([id, lb]) => `<option value="${id}"${curEase === id ? ' selected' : ''}>${lb}</option>`).join('')}</select></label>` +
        `</div>`;
    } else if (ly && ctxTool === 'blend') {
      html = capHead(`<span class="v2-cap-lbl">${_esc(ly.name)}</span>`, `<span class="v2-cap-tab on">Mistura</span>`) +
        `<div class="v2-thstrip">${C().BLEND_MODES.map(([id, nm]) =>
          `<button type="button" class="v2-thcard${(ly.blend || 'source-over') === id ? ' on' : ''}" data-bl="${id}">` +
            `<canvas width="56" height="56" data-cthumb="blend" data-cid="${id}"></canvas><span>${_esc(nm)}</span>` +
          `</button>`
        ).join('')}</div>`;
    } else if (ly && ctxTool === 'opacity') {
      const op = Math.round(ly.opacity ?? 100);
      const fIn = +(ly.fadeIn || 0);
      const fOut = +(ly.fadeOut || 0);
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">100%</button>`, `<span class="v2-cap-tab on">Opacidade &amp; Fade</span>`) +
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl"><span>Opacidade</span><input type="range" id="v2-tr-op" min="0" max="100" step="1" value="${op}"><b>${op}%</b></label>` +
          `<label class="v2-cap-sl"><span>Fade Entrada</span><input type="range" id="v2-tr-fin" min="0" max="5" step="0.1" value="${fIn}"><b>${fIn.toFixed(1)}s</b></label>` +
          `<label class="v2-cap-sl"><span>Fade Saída</span><input type="range" id="v2-tr-fout" min="0" max="5" step="0.1" value="${fOut}"><b>${fOut.toFixed(1)}s</b></label>` +
        `</div>` +
        `<div class="v2-cap-qrow">${[0, 25, 50, 75, 100].map(v => `<button type="button" class="${op === v ? 'on' : ''}" data-qop="${v}">${v}%</button>`).join('')}</div>`;
    } else if (ly && ctxTool === 'size') {
      const sz = Math.round(ly.scaleX ?? ly.scale ?? 100);
      const rot = Math.round(ly.rot ?? 0);
      const isMedia = ly.type === 'video' || ly.type === 'image' || ly.type === 'char' || ly.type === 'draw';
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">Resetar</button>`, `<span class="v2-cap-tab on">Transformar</span>`) +
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl"><span>Escala</span><input type="range" id="v2-tr-sz" min="8" max="300" step="1" value="${sz}"><b>${sz}%</b></label>` +
          `<label class="v2-cap-sl"><span>Rotação</span><input type="range" id="v2-tr-rot" min="-180" max="180" step="1" value="${clamp(rot, -180, 180)}"><b>${rot}°</b></label>` +
        `</div>` +
        `<div class="v2-cap-qrow">${[50, 75, 100, 125, 150, 200].map(v => `<button type="button" class="${sz === v ? 'on' : ''}" data-qsz="${v}">${v}%</button>`).join('')}</div>` +
        `<div class="v2-cap-acts">` +
          (isMedia ? `<button type="button" class="v2-cap-btn${(ly.fitMode || 'contain') === 'contain' && ly.type === 'video' || ly.fitMode === 'contain' ? ' on' : ''}" data-tr-fit="contain">${ic('contain')}<span>Ajustar</span></button>` : '') +
          (isMedia ? `<button type="button" class="v2-cap-btn${ly.fitMode === 'cover' ? ' on' : ''}" data-tr-fit="cover">${ic('cover')}<span>Preencher</span></button>` : '') +
          `<button type="button" class="v2-cap-btn" data-tr-rot90="-90">${ic('rotL')}<span>-90°</span></button>` +
          `<button type="button" class="v2-cap-btn" data-tr-rot90="90">${ic('rotR')}<span>+90°</span></button>` +
          `<button type="button" class="v2-cap-btn${ly.flipX ? ' on' : ''}" id="v2-tr-fliph">${ic('flipH')}<span>Espelhar H</span></button>` +
          `<button type="button" class="v2-cap-btn${ly.flipY ? ' on' : ''}" id="v2-tr-flipv">${ic('flipV')}<span>Espelhar V</span></button>` +
          `<button type="button" class="v2-cap-btn" data-tr-al="centerX">${ic('alignX')}<span>Centro X</span></button>` +
          `<button type="button" class="v2-cap-btn" data-tr-al="centerY">${ic('alignY')}<span>Centro Y</span></button>` +
          `<button type="button" class="v2-cap-btn" data-tr-al="center">${ic('alignC')}<span>Centralizar</span></button>` +
        `</div>`;
    } else if (ly && ly.type === 'text' && ctxTool === 'edit') {
      const tTabs =
        `<button type="button" class="v2-cap-tab${txtTab === 'text' ? ' on' : ''}" data-txttab="text">Texto</button>` +
        `<button type="button" class="v2-cap-tab${txtTab === 'style' ? ' on' : ''}" data-txttab="style">Estilo</button>` +
        `<button type="button" class="v2-cap-tab${txtTab === 'font' ? ' on' : ''}" data-txttab="font">Fonte</button>`;
      let tBody = '';
      if (txtTab === 'text') {
        tBody =
          `<div class="v2-cap-sliders">` +
            `<input type="text" class="v2-inp" id="v2-tr-t" value="${_esc(ly.title || '')}" placeholder="Título">` +
            `<input type="text" class="v2-inp" id="v2-tr-s" value="${_esc(ly.sub || '')}" placeholder="Subtítulo">` +
            `<label class="v2-cap-sl-col"><span>Cor</span><input type="color" id="v2-tr-tc" value="${ly.color || '#ffffff'}"></label>` +
          `</div>`;
      } else if (txtTab === 'style') {
        const curAl = ly.align || 'center';
        const sw = Math.round(ly.strokeW ?? 4);
        const fsz = Math.round(ly.size ?? 56);
        tBody =
          `<div class="v2-cap-sliders">` +
            `<label class="v2-cap-sl"><span>Tamanho</span><input type="range" id="v2-tr-tsz" min="16" max="160" step="1" value="${fsz}"><b>${fsz}px</b></label>` +
            `<label class="v2-cap-sl"><span>Contorno</span><input type="range" id="v2-tr-sw" min="0" max="16" step="1" value="${sw}"><b>${sw}px</b></label>` +
            `<label class="v2-cap-sl-col"><span>Borda</span><input type="color" id="v2-tr-sc" value="${ly.strokeColor || '#09090b'}"></label>` +
          `</div>` +
          `<div class="v2-cap-acts">` +
            [['left', 'Esq'], ['center', 'Cen'], ['right', 'Dir']].map(([id, lb]) =>
              `<button type="button" class="v2-cap-btn${curAl === id ? ' on' : ''}" data-txtal="${id}">${lb}</button>`
            ).join('') +
            `<button type="button" class="v2-cap-btn${ly.uppercase ? ' on' : ''}" id="v2-tr-up">MAIÚSC.</button>` +
            `<button type="button" class="v2-cap-btn${ly.bgBox ? ' on' : ''}" id="v2-tr-bgb">Fundo</button>` +
          `</div>`;
      } else {
        const curFont = ly.font || 'Anton';
        tBody =
          `<div class="v2-cap-fonts">${QUICK_FONTS.map(fn =>
            `<button type="button" class="v2-cap-font${curFont === fn ? ' on' : ''}" data-qfont="${_esc(fn)}" style="font-family:'${_esc(fn)}',sans-serif">${_esc(fn)}</button>`
          ).join('')}</div>`;
      }
      html = capHead(`<span class="v2-cap-lbl">Texto</span>`, tTabs) + tBody;
    } else if (ly && ly.type === 'bg' && ctxTool === 'edit') {
      const modes = [['solid', 'Cor'], ['grad', 'Degradê'], ['aurora', 'Aurora'], ['grid', 'Grade'], ['waves', 'Ondas'], ['radial', 'Radial'], ['image', 'Imagem'], ['blur-bg', 'Desfocar']];
      html = capHead(`<span class="v2-cap-lbl">Fundo</span>`, `<span class="v2-cap-tab on">Tela</span>`) +
        `<div class="v2-cap-acts">` +
          modes.map(([id, lb]) => `<button type="button" class="v2-cap-btn${(ly.mode || 'solid') === id ? ' on' : ''}" data-bgmode="${id}">${lb}</button>`).join('') +
          `<button type="button" class="v2-cap-btn" id="v2-tr-bgimg">${ic('image')}<span>Foto</span></button>` +
        `</div>` +
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl-col"><span>Cor 1</span><input type="color" id="v2-tr-bgc1" value="${ly.c1 || '#ffffff'}"></label>` +
          `<label class="v2-cap-sl-col"><span>Cor 2</span><input type="color" id="v2-tr-bgc2" value="${ly.c2 || '#ffffff'}"></label>` +
          `<label class="v2-cap-sl"><span>Desfoque</span><input type="range" id="v2-tr-bgblur" min="0" max="40" value="${ly.bgBlur ?? 0}"><b>${Math.round(ly.bgBlur ?? 0)}px</b></label>` +
          `<label class="v2-cap-sl"><span>Escurecer</span><input type="range" id="v2-tr-bgdim" min="0" max="80" value="${ly.dim ?? 0}"><b>${Math.round(ly.dim ?? 0)}%</b></label>` +
        `</div>` +
        `<div class="v2-cap-fonts">${SCENERY_PRESETS.map(p =>
          `<button type="button" class="v2-cap-swatch" data-bgpre="${p.id}" style="background:linear-gradient(135deg,${p.c1},${p.c2})"><span>${_esc(p.name)}</span></button>`
        ).join('')}</div>`;
    } else if (ly && ly.type === 'visualizer' && ctxTool === 'edit') {
      html = capHead(`<span class="v2-cap-lbl">Áudio</span>`, `<span class="v2-cap-tab on">Visualizer</span>`) +
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl-col"><span>Cor 1</span><input type="color" id="v2-tr-vc1" value="${ly.c1 || '#38bdf8'}"></label>` +
          `<label class="v2-cap-sl-col"><span>Cor 2</span><input type="color" id="v2-tr-vc2" value="${ly.c2 || '#ff4d6d'}"></label>` +
          `<label class="v2-cap-sl"><span>Sensib.</span><input type="range" id="v2-tr-vsens" min="0.2" max="3" step="0.05" value="${ly.sens ?? 1.25}"><b>${(ly.sens ?? 1.25).toFixed(2)}x</b></label>` +
          `<label class="v2-cap-sl"><span>Espess.</span><input type="range" id="v2-tr-vth" min="1" max="16" step="0.5" value="${ly.thickness ?? 4}"><b>${ly.thickness ?? 4}px</b></label>` +
        `</div>` +
        `<div class="v2-cap-fonts">${C().VISUALIZERS.map(v =>
          `<button type="button" class="v2-cap-chip${ly.visKind === v.id ? ' on' : ''}" data-qvis="${v.id}">${_esc(v.name)}</button>`
        ).join('')}</div>`;
    } else if (ly && ly.type === 'shape' && ctxTool === 'edit') {
      html = capHead(`<span class="v2-cap-lbl">Vetor</span>`, `<span class="v2-cap-tab on">Stickers & Formas</span>`) +
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl-col"><span>Cor 1</span><input type="color" id="v2-tr-shc1" value="${ly.c1 || '#ff4d6d'}"></label>` +
          `<label class="v2-cap-sl-col"><span>Cor 2</span><input type="color" id="v2-tr-shc2" value="${ly.c2 || '#22d3ee'}"></label>` +
          `<button type="button" class="v2-cap-btn${(ly.mode || 'fill') === 'fill' ? ' on' : ''}" data-shmode="fill">Preencher</button>` +
          `<button type="button" class="v2-cap-btn${ly.mode === 'stroke' ? ' on' : ''}" data-shmode="stroke">Contorno</button>` +
        `</div>` +
        `<div class="v2-cap-fonts">${C().SHAPES.map(([id, nm]) =>
          `<button type="button" class="v2-cap-chip${(ly.shape || 'star') === id ? ' on' : ''}" data-qshp="${id}">${_esc(nm)}</button>`
        ).join('')}</div>`;
    } else if (ly && ly.type === 'particles' && ctxTool === 'edit') {
      const pStyles = [['stars', 'Estrelas'], ['snow', 'Neve'], ['rain', 'Chuva'], ['embers', 'Brasas'], ['bokeh', 'Bokeh'], ['dots', 'Pontos']];
      html = capHead(`<span class="v2-cap-lbl">Atmosfera</span>`, `<span class="v2-cap-tab on">Partículas</span>`) +
        `<div class="v2-cap-acts">${pStyles.map(([id, lb]) => `<button type="button" class="v2-cap-btn${(ly.pStyle || 'stars') === id ? ' on' : ''}" data-qpst="${id}">${lb}</button>`).join('')}</div>` +
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl-col"><span>Cor</span><input type="color" id="v2-tr-ptc" value="${ly.c1 || '#ffffff'}"></label>` +
          `<label class="v2-cap-sl"><span>Qtd.</span><input type="range" id="v2-tr-ptn" min="6" max="120" value="${ly.count ?? 42}"><b>${Math.round(ly.count ?? 42)}</b></label>` +
          `<label class="v2-cap-sl"><span>Veloc.</span><input type="range" id="v2-tr-pts" min="0.1" max="3" step="0.1" value="${ly.speed ?? 0.9}"><b>${(ly.speed ?? 0.9).toFixed(1)}x</b></label>` +
        `</div>`;
    } else if (ly && (ly.type === 'video' || ly.type === 'image' || ly.type === 'char' || ly.type === 'draw') && ctxTool === 'edit') {
      const mTabs =
        `<button type="button" class="v2-cap-tab${mediaTab === 'crop' ? ' on' : ''}" data-mtab="crop">Recortar</button>` +
        `<button type="button" class="v2-cap-tab${mediaTab === 'file' ? ' on' : ''}" data-mtab="file">Ações</button>`;
      const mBody = mediaTab === 'crop'
        ? `<div class="v2-cap-adj">` +
            `<label class="v2-cap-sl"><span>Esquerda</span><input type="range" data-crop="cropL" min="0" max="45" value="${Math.round(ly.cropL || 0)}"><b>${Math.round(ly.cropL || 0)}%</b></label>` +
            `<label class="v2-cap-sl"><span>Direita</span><input type="range" data-crop="cropR" min="0" max="45" value="${Math.round(ly.cropR || 0)}"><b>${Math.round(ly.cropR || 0)}%</b></label>` +
            `<label class="v2-cap-sl"><span>Topo</span><input type="range" data-crop="cropT" min="0" max="45" value="${Math.round(ly.cropT || 0)}"><b>${Math.round(ly.cropT || 0)}%</b></label>` +
            `<label class="v2-cap-sl"><span>Base</span><input type="range" data-crop="cropB" min="0" max="45" value="${Math.round(ly.cropB || 0)}"><b>${Math.round(ly.cropB || 0)}%</b></label>` +
          `</div>`
        : `<div class="v2-cap-acts">` +
            `<button type="button" class="v2-cap-btn" id="v2-tr-repimg">${ic('replace')}<span>Substituir</span></button>` +
            (ly.type !== 'video' ? `<button type="button" class="v2-cap-btn" id="v2-tr-fromcv">${ic('brush')}<span>Do canvas</span></button>` : '') +
            `<button type="button" class="v2-cap-btn${ly.flipX ? ' on' : ''}" id="v2-tr-fliph">${ic('flipH')}<span>Espelhar H</span></button>` +
            `<button type="button" class="v2-cap-btn${ly.flipY ? ' on' : ''}" id="v2-tr-flipv">${ic('flipV')}<span>Espelhar V</span></button>` +
            `<button type="button" class="v2-cap-btn" data-tr-jump="cutout">${ic('cutout')}<span>Recorte</span></button>` +
            `<button type="button" class="v2-cap-btn" data-tr-jump="adjust">${ic('adjust')}<span>Ajustar</span></button>` +
            `<button type="button" class="v2-cap-btn" data-tr-jump="layerfx">${ic('sparkle')}<span>Filtros</span></button>` +
          `</div>`;
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">Resetar</button>`, mTabs) + mBody;
    } else if (tr && ctxTool === 'aud_fade') {
      html = capHead(`<span class="v2-cap-lbl">${_esc(tr.name)}</span>`, `<span class="v2-cap-tab on">Fade de Áudio</span>`) +
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl"><span>Entrada</span><input type="range" id="v2-af-in" min="0" max="5" step="0.1" value="${tr.fadeIn || 0}"><b>${(tr.fadeIn || 0).toFixed(1)}s</b></label>` +
          `<label class="v2-cap-sl"><span>Saída</span><input type="range" id="v2-af-out" min="0" max="5" step="0.1" value="${tr.fadeOut || 0}"><b>${(tr.fadeOut || 0).toFixed(1)}s</b></label>` +
        `</div>`;
    } else if (tr && ctxTool === 'aud_vol') {
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">100%</button>`, `<span class="v2-cap-tab on">Volume</span>`) +
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl"><span>Volume</span><input type="range" id="v2-av-v" min="0" max="150" step="1" value="${tr.volume ?? 100}"><b>${tr.volume ?? 100}%</b></label>` +
          `<label class="v2-cap-sl"><span>Pan</span><input type="range" id="v2-av-p" min="-100" max="100" step="1" value="${tr.pan ?? 0}"><b>${tr.pan ?? 0}</b></label>` +
        `</div>`;
    } else if (tr && ctxTool === 'aud_speed') {
      const aspd = tr.speed ?? 1;
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">1.0×</button>`, `<span class="v2-cap-tab on">Velocidade Áudio</span>`) +
        `<div class="v2-cap-sliders">` +
          `<label class="v2-cap-sl"><span>Velocidade</span><input type="range" id="v2-as-v" min="0.5" max="2.5" step="0.05" value="${clamp(aspd, 0.5, 2.5)}"><b>${aspd.toFixed(2)}×</b></label>` +
        `</div>` +
        `<div class="v2-cap-qrow">${[0.5, 0.75, 1.0, 1.25, 1.5, 2.0].map(v => `<button type="button" class="${Math.abs(aspd - v) < 0.04 ? 'on' : ''}" data-qasp="${v}">${v}×</button>`).join('')}</div>`;
    } else if (tr && ctxTool === 'aud_voice') {
      const curFx = tr.voiceFx || 'none';
      html = capHead(`<button type="button" class="v2-cap-rst" id="v2-tray-rst">Original</button>`, `<span class="v2-cap-tab on">Efeitos de Voz</span>`) +
        `<div class="v2-cap-grid">${(C().VOICE_FX || []).map(vf =>
          `<button type="button" class="v2-cap-card${curFx === vf.id ? ' on' : ''}" data-vfx="${vf.id}"><b>${_esc(vf.name)}</b></button>`
        ).join('')}</div>`;
    }

    if (!html) {
      stopCtxThumbLoop();
      tray.classList.add('off');
      tray.innerHTML = '';
      if (tlWrap) tlWrap.classList.remove('sheet-open');
      modal.classList.remove('cap-open');
      return;
    }

    tray.innerHTML = html;
    tray.classList.remove('off');
    if (tlWrap) tlWrap.classList.add('sheet-open');
    modal.classList.add('cap-open');

    const okBtn = tray.querySelector('#v2-tray-ok');
    if (okBtn) okBtn.onclick = () => { ctxTool = null; renderCtxBar(); };

    const rstBtn = tray.querySelector('#v2-tray-rst');
    if (rstBtn) rstBtn.onclick = () => {
      snapHist();
      if (ly && ly.type === 'boom' && ctxTool === 'edit') { ly.steps = '0000000000000000'; }
      else if (ly && ctxTool === 'anim') { if (animDir === 'in') ly.animIn = ''; else if (animDir === 'out') ly.animOut = ''; else ly.animCombo = ''; }
      else if (ly && ctxTool === 'speed') { ly.speedCurve = 'none'; ly.reverse = false; applyVideoSpeed(ly, 1); }
      else if (ly && ctxTool === 'adjust') { ly.adj = {}; }
      else if (ly && ctxTool === 'cutout') { if (cutoutTab === 'chroma') { ly.ckOn = false; ly.ckStrength = 45; ly.ckShadow = 20; } else { ly.maskShape = 'none'; ly.maskInvert = false; ly.maskScale = 72; ly.maskRot = 0; } }
      else if (ly && ctxTool === 'kf_quick') { if (ly.propKf) ly.propKf[kfProp] = []; }
      else if (ly && ctxTool === 'edit' && (ly.type === 'video' || ly.type === 'image' || ly.type === 'char' || ly.type === 'draw')) { ly.cropL = 0; ly.cropR = 0; ly.cropT = 0; ly.cropB = 0; }
      else if (ly && ctxTool === 'opacity') { ly.opacity = 100; ly.fadeIn = 0; ly.fadeOut = 0; }
      else if (ly && ctxTool === 'size') { ly.scaleX = 100; ly.scaleY = 100; ly.rot = 0; ly.flipX = false; ly.flipY = false; ly.fitMode = ''; ly.x = 50; ly.y = 50; }
      else if (tr && ctxTool === 'aud_vol') { tr.volume = 100; tr.pan = 0; audio.syncLiveParams(state.audioTracks); }
      else if (tr && ctxTool === 'aud_speed') { tr.speed = 1; if (audio && audio.isPlaying) startPlayback(); }
      else if (tr && ctxTool === 'aud_voice') { tr.voiceFx = 'none'; if (audio && audio.isPlaying) startPlayback(); }
      renderCtxBar(); drawFrame(); if (tlOpen) renderTimeline(); scheduleSave();
    };

    // Beat / Pulse handlers (Boom backward-compatible)
    tray.querySelectorAll('[data-bmtab]').forEach(b => b.onclick = () => { boomTab = b.dataset.bmtab; renderCtxTray(); });
    tray.querySelectorAll('[data-bmpat]').forEach(b => b.onclick = () => {
      snapHist(); ly.steps = b.dataset.bmpat; renderCtxTray(); drawFrame(); scheduleSave();
    });
    tray.querySelectorAll('[data-bstep]').forEach(b => b.onclick = () => {
      snapHist();
      const idx = +b.dataset.bstep;
      const arr = String(ly.steps || '2000200020002000').padEnd(16, '0').split('');
      const cur = parseInt(arr[idx] || '0', 10) || 0;
      arr[idx] = cur === 0 ? '2' : (cur === 2 ? '1' : '0');
      ly.steps = arr.slice(0, 16).join('');
      renderCtxTray(); drawFrame(); scheduleSave();
    });
    const setQuickBpm = v => {
      state.bpm = clamp(Math.round(v || 126), 40, 240);
      const bv = tray.querySelector('#v2-bm-bpm-v');
      if (bv) bv.textContent = `${state.bpm} BPM`;
      syncHeader(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    };
    const bmBd = tray.querySelector('#v2-bm-bpm-d');
    if (bmBd) bmBd.onclick = () => setQuickBpm((state.bpm || 126) - 1);
    const bmBu = tray.querySelector('#v2-bm-bpm-u');
    if (bmBu) bmBu.onclick = () => setQuickBpm((state.bpm || 126) + 1);
    const bmTap = tray.querySelector('#v2-bm-tap');
    if (bmTap) bmTap.onclick = () => {
      const now = performance.now();
      if (tapTimes.length && now - tapTimes[tapTimes.length - 1] > 2000) tapTimes = [];
      tapTimes.push(now); if (tapTimes.length > 6) tapTimes.shift();
      if (tapTimes.length >= 2) {
        let s = 0; for (let i = 1; i < tapTimes.length; i++) s += tapTimes[i] - tapTimes[i - 1];
        setQuickBpm(60000 / (s / (tapTimes.length - 1)));
      }
    };
    const bmF = tray.querySelector('#v2-bm-force');
    if (bmF) bmF.oninput = () => { ly.force = +bmF.value; bmF.nextElementSibling.textContent = `${bmF.value}%`; drawFrame(); scheduleSave(); };
    const bmFl = tray.querySelector('#v2-bm-flash');
    if (bmFl) bmFl.oninput = () => { ly.flash = +bmFl.value; bmFl.nextElementSibling.textContent = `${bmFl.value}%`; drawFrame(); scheduleSave(); };
    const bmEz = tray.querySelector('#v2-bm-ease');
    if (bmEz) bmEz.onchange = () => {
      snapHist();
      const c = C().EASE_CURVES.find(x => x[0] === bmEz.value);
      ly.ease = c ? c[2] : bmEz.value;
      drawFrame(); scheduleSave();
    };

    // Unified Video Effects + Flash Category Tabs
    tray.querySelectorAll('[data-sfxcat]').forEach(b => b.onclick = () => {
      sfxCat = b.dataset.sfxcat;
      if (ly && sfxCat === 'Flash' && ly.type === 'screen') {
        snapHist();
        ly.type = 'flash'; ly.name = 'Flash'; ly.kind = ly.kind || 'white'; ly.force = ly.force ?? 82; ly.color = ly.color || '#ffffff';
        renderTimeline(); drawFrame(); scheduleSave();
      } else if (ly && sfxCat !== 'Flash' && ly.type === 'flash') {
        snapHist();
        ly.type = 'screen'; ly.name = 'Efeito'; ly.screenFx = ly.screenFx || 'shake2'; ly.fxi = ly.fxi ?? 75;
        renderTimeline(); drawFrame(); scheduleSave();
      }
      renderCtxTray();
    });

    tray.querySelectorAll('[data-fk]').forEach(b => b.onclick = () => {
      snapHist();
      if (ly.type !== 'flash') { ly.type = 'flash'; ly.name = 'Flash'; }
      ly.kind = b.dataset.fk;
      renderCtxTray(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });
    const flCol = tray.querySelector('#v2-fl-col');
    if (flCol) flCol.oninput = () => { ly.color = flCol.value; drawFrame(); scheduleSave(); };
    const flF = tray.querySelector('#v2-fl-force');
    if (flF) flF.oninput = () => { ly.force = +flF.value; flF.nextElementSibling.textContent = `${flF.value}%`; drawFrame(); scheduleSave(); };
    const flEz = tray.querySelector('#v2-fl-ease');
    if (flEz) flEz.onchange = () => {
      snapHist();
      const c = C().EASE_CURVES.find(x => x[0] === flEz.value);
      ly.ease = c ? c[2] : flEz.value;
      drawFrame(); scheduleSave();
    };

    tray.querySelectorAll('[data-sfx]').forEach(b => b.onclick = () => {
      snapHist();
      if (ly.type !== 'screen') { ly.type = 'screen'; }
      ly.screenFx = b.dataset.sfx;
      const fxDef = C().SCREEN_FX_LIST.find(f => f.id === ly.screenFx);
      if (fxDef) ly.name = fxDef.name;
      renderCtxTray(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });
    const sfxI = tray.querySelector('#v2-sfx-i');
    if (sfxI) sfxI.oninput = () => { ly.fxi = +sfxI.value; sfxI.nextElementSibling.textContent = `${sfxI.value}%`; drawFrame(); scheduleSave(); };

    const fxDur = tray.querySelector('#v2-fx-dur');
    if (fxDur) fxDur.oninput = () => {
      const s = ly.startT || 0;
      const len = Math.max(0.2, parseFloat(fxDur.value) || 0.2);
      ly.endT = Math.round((s + len) * 100) / 100;
      fxDur.nextElementSibling.textContent = `${len.toFixed(1)}s`;
      recomputeDuration(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    };
    const fxMove = tray.querySelector('#v2-fx-move');
    if (fxMove) fxMove.onclick = () => {
      snapHist();
      const s = ly.startT || 0;
      const e = ly.endT > s ? ly.endT : duration;
      const len = Math.max(0.2, e - s);
      ly.startT = Math.round(Math.max(0, curSec) * 100) / 100;
      ly.endT = Math.round((ly.startT + len) * 100) / 100;
      recomputeDuration(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
      toastMsg(`Movido para ${fmtTime(ly.startT, true)}`);
    };

    // Quick Layer Filters (Looks) handlers
    tray.querySelectorAll('[data-look]').forEach(b => b.onclick = () => {
      const lp = LOOK_PRESETS.find(x => x.id === b.dataset.look);
      if (!lp) return;
      snapHist();
      const lookIds = new Set(LOOK_PRESETS.map(x => x.fxId).filter(Boolean));
      ly.effects = (Array.isArray(ly.effects) ? ly.effects : []).filter(f => !lookIds.has(f.id));
      if (lp.fxId) {
        const def = C().EFFECTS.find(e => e.id === lp.fxId);
        const params = def && def.def ? Object.assign({}, def.def) : {};
        if (lp.val !== undefined) params.amount = lp.val;
        if (lp.color) params.color = lp.color;
        ly.effects.push({ id: lp.fxId, on: true, params });
      }
      renderCtxTray(); if (tlOpen) renderTimeline(); if (dockOpen) renderDock(); drawFrame(); scheduleSave();
    });
    const lkAmt = tray.querySelector('#v2-lk-amt');
    if (lkAmt) lkAmt.oninput = () => {
      const lookIds = new Set(LOOK_PRESETS.map(x => x.fxId).filter(Boolean));
      const fxObj = (Array.isArray(ly.effects) ? ly.effects : []).find(f => lookIds.has(f.id) && f.on);
      if (!fxObj) return;
      if (!fxObj.params) fxObj.params = {};
      fxObj.params.amount = +lkAmt.value;
      lkAmt.nextElementSibling.textContent = `${lkAmt.value}`;
      drawFrame(); scheduleSave();
    };

    // Animation transitions handlers (Entrada / Saída / Combinação)
    tray.querySelectorAll('[data-adir]').forEach(b => b.onclick = () => { animDir = b.dataset.adir; renderCtxTray(); });
    const adur = tray.querySelector('#v2-adur');
    if (adur) adur.oninput = () => { ly.animDur = parseFloat(adur.value) || 0.4; adur.nextElementSibling.textContent = `${ly.animDur.toFixed(2)}s`; drawFrame(); scheduleSave(); };
    tray.querySelectorAll('[data-trid]').forEach(b => b.onclick = () => {
      snapHist();
      if (animDir === 'in') ly.animIn = b.dataset.trid === 'none' ? '' : b.dataset.trid;
      else if (animDir === 'out') ly.animOut = b.dataset.trid === 'none' ? '' : b.dataset.trid;
      else ly.animCombo = b.dataset.trid === 'none' ? '' : b.dataset.trid;
      renderCtxTray(); drawFrame(); scheduleSave();
    });

    // Ratio / Format handlers
    tray.querySelectorAll('[data-ratio]').forEach(b => b.onclick = () => {
      snapHist(); state.aspect = b.dataset.ratio;
      const aspSel = modal.querySelector('#v2-asp'); if (aspSel) aspSel.value = state.aspect;
      renderCtxTray(); fitStageCanvas(); drawFrame(); scheduleSave();
    });

    // Speed & Speed Curve handlers
    tray.querySelectorAll('[data-spdtab]').forEach(b => b.onclick = () => { speedTab = b.dataset.spdtab; renderCtxTray(); });
    const spVal = tray.querySelector('#v2-sp-val');
    if (spVal) spVal.oninput = () => {
      applyVideoSpeed(ly, parseFloat(spVal.value) || 1);
      spVal.nextElementSibling.textContent = `${ly.speed.toFixed(1)}×`;
      const dEl = tray.querySelector('#v2-sp-dur');
      if (dEl) {
        const len = Math.max(0.2, (ly.endT > (ly.startT || 0) ? ly.endT : duration) - (ly.startT || 0));
        dEl.textContent = `${len.toFixed(1)}s`;
      }
      drawFrame(); if (tlOpen) renderTimeline(); scheduleSave();
    };
    const spRev = tray.querySelector('#v2-sp-rev');
    if (spRev) spRev.onclick = () => { snapHist(); ly.reverse = !ly.reverse; renderCtxTray(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave(); };
    tray.querySelectorAll('[data-qspd]').forEach(b => b.onclick = () => {
      snapHist(); applyVideoSpeed(ly, parseFloat(b.dataset.qspd) || 1); renderCtxTray(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });
    tray.querySelectorAll('[data-spcv]').forEach(b => b.onclick = () => {
      snapHist(); ly.speedCurve = b.dataset.spcv; renderCtxTray(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });

    // Color Adjustment handlers (CapCut Ajustar)
    tray.querySelectorAll('[data-adj]').forEach(r => r.oninput = () => {
      if (!ly.adj) ly.adj = {};
      const val = parseFloat(r.value) || 0;
      ly.adj[r.dataset.adj] = val;
      r.nextElementSibling.textContent = val > 0 ? `+${Math.round(val)}` : `${Math.round(val)}`;
      drawFrame(); scheduleSave();
    });

    // Cutout / Mask / Chroma Key handlers
    tray.querySelectorAll('[data-cuttab]').forEach(b => b.onclick = () => { cutoutTab = b.dataset.cuttab; renderCtxTray(); });
    tray.querySelectorAll('[data-mask]').forEach(b => b.onclick = () => {
      snapHist(); ly.maskShape = b.dataset.mask; renderCtxTray(); drawFrame(); scheduleSave();
    });
    const mkInv = tray.querySelector('#v2-mk-inv');
    if (mkInv) mkInv.onclick = () => { snapHist(); ly.maskInvert = !ly.maskInvert; renderCtxTray(); drawFrame(); scheduleSave(); };
    const mkSc = tray.querySelector('#v2-mk-sc');
    if (mkSc) mkSc.oninput = () => { ly.maskScale = +mkSc.value; mkSc.nextElementSibling.textContent = `${mkSc.value}%`; drawFrame(); scheduleSave(); };
    const mkRot = tray.querySelector('#v2-mk-rot');
    if (mkRot) mkRot.oninput = () => { ly.maskRot = +mkRot.value; mkRot.nextElementSibling.textContent = `${mkRot.value}°`; drawFrame(); scheduleSave(); };
    const ckOn = tray.querySelector('#v2-ck-on');
    if (ckOn) ckOn.onclick = () => { snapHist(); ly.ckOn = !ly.ckOn; renderCtxTray(); drawFrame(); scheduleSave(); };
    const ckCol = tray.querySelector('#v2-ck-col');
    if (ckCol) ckCol.oninput = () => { ly.ckColor = ckCol.value; drawFrame(); scheduleSave(); };
    const ckStr = tray.querySelector('#v2-ck-str');
    if (ckStr) ckStr.oninput = () => { ly.ckStrength = +ckStr.value; ckStr.nextElementSibling.textContent = `${ckStr.value}%`; drawFrame(); scheduleSave(); };
    const ckShd = tray.querySelector('#v2-ck-shd');
    if (ckShd) ckShd.oninput = () => { ly.ckShadow = +ckShd.value; ckShd.nextElementSibling.textContent = `${ckShd.value}%`; drawFrame(); scheduleSave(); };

    // Quick Keyframe sheet handlers
    tray.querySelectorAll('[data-kfpk]').forEach(b => b.onclick = () => { kfProp = b.dataset.kfpk; renderCtxTray(); });
    const qkfRng = tray.querySelector('#v2-qkf-rng');
    if (qkfRng) qkfRng.oninput = () => {
      const v = parseFloat(qkfRng.value) || 0;
      const lane = (ly.propKf && ly.propKf[kfProp]) || [];
      const atNow = lane.find(k => Math.abs(k.t - curSec) < 0.08);
      if (atNow || lane.length > 0) upsertKeyframe(ly, kfProp, curSec, v);
      else setPropRawValue(ly, kfProp, v);
      const u = qkfRng.nextElementSibling.textContent.replace(/^-?[\d.]+/, '');
      qkfRng.nextElementSibling.textContent = `${Math.round(v * 100) / 100}${u}`;
      drawFrame(); if (tlOpen) renderTimeline(); renderCtxBar(); scheduleSave();
    };
    const qkfTog = tray.querySelector('#v2-qkf-tog');
    if (qkfTog) qkfTog.onclick = () => { toggleKeyframeAtNow(ly, kfProp); renderCtxBar(); };
    const qkfPrev = tray.querySelector('#v2-qkf-prev');
    if (qkfPrev) qkfPrev.onclick = () => {
      const lane = ((ly.propKf && ly.propKf[kfProp]) || []).slice().sort((a, b) => a.t - b.t);
      const prev = lane.filter(k => k.t < curSec - 0.05).pop();
      if (prev) seekTo(prev.t); else if (lane.length) seekTo(lane[0].t);
    };
    const qkfNext = tray.querySelector('#v2-qkf-next');
    if (qkfNext) qkfNext.onclick = () => {
      const lane = ((ly.propKf && ly.propKf[kfProp]) || []).slice().sort((a, b) => a.t - b.t);
      const nxt = lane.find(k => k.t > curSec + 0.05);
      if (nxt) seekTo(nxt.t); else if (lane.length) seekTo(lane[lane.length - 1].t);
    };
    const qkfEz = tray.querySelector('#v2-qkf-ez');
    if (qkfEz) qkfEz.onchange = () => {
      const lane = ((ly.propKf && ly.propKf[kfProp]) || []).slice().sort((a, b) => a.t - b.t);
      const atNow = lane.find(k => Math.abs(k.t - curSec) < 0.08) || lane.filter(k => k.t <= curSec).pop() || lane[0];
      if (!atNow) { toastMsg('Grave um keyframe primeiro'); return; }
      snapHist(); atNow.ease = qkfEz.value; drawFrame(); scheduleSave();
    };

    // Blend handlers
    tray.querySelectorAll('[data-bl]').forEach(b => b.onclick = () => {
      snapHist(); ly.blend = b.dataset.bl; renderCtxTray(); drawFrame(); if (dockOpen) renderDock(); scheduleSave();
    });

    // Quick Opacity / Fade / Transform handlers
    const trOp = tray.querySelector('#v2-tr-op');
    if (trOp) trOp.oninput = () => { ly.opacity = +trOp.value; trOp.nextElementSibling.textContent = `${trOp.value}%`; drawFrame(); if (dockOpen) renderDock(); scheduleSave(); };
    const trFin = tray.querySelector('#v2-tr-fin');
    if (trFin) trFin.oninput = () => { ly.fadeIn = parseFloat(trFin.value) || 0; trFin.nextElementSibling.textContent = `${ly.fadeIn.toFixed(1)}s`; drawFrame(); if (tlOpen) renderTimeline(); scheduleSave(); };
    const trFout = tray.querySelector('#v2-tr-fout');
    if (trFout) trFout.oninput = () => { ly.fadeOut = parseFloat(trFout.value) || 0; trFout.nextElementSibling.textContent = `${ly.fadeOut.toFixed(1)}s`; drawFrame(); if (tlOpen) renderTimeline(); scheduleSave(); };
    tray.querySelectorAll('[data-qop]').forEach(b => b.onclick = () => { snapHist(); ly.opacity = +b.dataset.qop; renderCtxTray(); drawFrame(); if (dockOpen) renderDock(); scheduleSave(); });
    const trSz = tray.querySelector('#v2-tr-sz');
    if (trSz) trSz.oninput = () => { const v = +trSz.value; ly.scaleX = v; ly.scaleY = v; trSz.nextElementSibling.textContent = `${v}%`; drawFrame(); if (dockOpen) renderDock(); scheduleSave(); };
    tray.querySelectorAll('[data-qsz]').forEach(b => b.onclick = () => { snapHist(); const v = +b.dataset.qsz; ly.scaleX = v; ly.scaleY = v; renderCtxTray(); drawFrame(); if (dockOpen) renderDock(); scheduleSave(); });
    const trRot = tray.querySelector('#v2-tr-rot');
    if (trRot) trRot.oninput = () => { ly.rot = +trRot.value; trRot.nextElementSibling.textContent = `${trRot.value}°`; drawFrame(); if (dockOpen) renderDock(); scheduleSave(); };
    tray.querySelectorAll('[data-tr-fit]').forEach(b => b.onclick = () => {
      snapHist(); ly.fitMode = b.dataset.trFit; ly.scaleX = 100; ly.scaleY = 100; ly.x = 50; ly.y = 50;
      renderCtxTray(); drawFrame(); if (dockOpen) renderDock(); scheduleSave();
    });
    tray.querySelectorAll('[data-tr-rot90]').forEach(b => b.onclick = () => {
      snapHist();
      let nr = Math.round(((ly.rot || 0) + (+b.dataset.trRot90)) / 90) * 90;
      while (nr > 180) nr -= 360;
      while (nr < -180) nr += 360;
      ly.rot = nr;
      renderCtxTray(); drawFrame(); if (dockOpen) renderDock(); scheduleSave();
    });
    const trFh = tray.querySelector('#v2-tr-fliph');
    if (trFh) trFh.onclick = () => { snapHist(); ly.flipX = !ly.flipX; renderCtxTray(); drawFrame(); scheduleSave(); };
    const trFv = tray.querySelector('#v2-tr-flipv');
    if (trFv) trFv.onclick = () => { snapHist(); ly.flipY = !ly.flipY; renderCtxTray(); drawFrame(); scheduleSave(); };
    tray.querySelectorAll('[data-tr-al]').forEach(b => b.onclick = () => {
      snapHist(); E().alignLayer(ly, b.dataset.trAl); drawFrame(); if (dockOpen) renderDock(); scheduleSave();
    });

    // Tabbed Text quick edit handlers
    tray.querySelectorAll('[data-txttab]').forEach(b => b.onclick = () => { txtTab = b.dataset.txttab; renderCtxTray(); });
    const trT = tray.querySelector('#v2-tr-t');
    if (trT) trT.oninput = () => { ly.title = trT.value; drawFrame(); if (dockOpen) renderDock(); scheduleSave(); };
    const trS = tray.querySelector('#v2-tr-s');
    if (trS) trS.oninput = () => { ly.sub = trS.value; drawFrame(); if (dockOpen) renderDock(); scheduleSave(); };
    const trTc = tray.querySelector('#v2-tr-tc');
    if (trTc) trTc.oninput = () => { ly.color = trTc.value; drawFrame(); if (dockOpen) renderDock(); scheduleSave(); };
    const trTsz = tray.querySelector('#v2-tr-tsz');
    if (trTsz) trTsz.oninput = () => { ly.size = +trTsz.value; trTsz.nextElementSibling.textContent = `${trTsz.value}px`; drawFrame(); if (dockOpen) renderDock(); scheduleSave(); };
    const trSw = tray.querySelector('#v2-tr-sw');
    if (trSw) trSw.oninput = () => { ly.strokeW = +trSw.value; trSw.nextElementSibling.textContent = `${trSw.value}px`; drawFrame(); if (dockOpen) renderDock(); scheduleSave(); };
    const trSc = tray.querySelector('#v2-tr-sc');
    if (trSc) trSc.oninput = () => { ly.strokeColor = trSc.value; drawFrame(); if (dockOpen) renderDock(); scheduleSave(); };
    tray.querySelectorAll('[data-txtal]').forEach(b => b.onclick = () => {
      snapHist(); ly.align = b.dataset.txtal; renderCtxTray(); drawFrame(); if (dockOpen) renderDock(); scheduleSave();
    });
    const trUp = tray.querySelector('#v2-tr-up');
    if (trUp) trUp.onclick = () => { snapHist(); ly.uppercase = !ly.uppercase; renderCtxTray(); drawFrame(); scheduleSave(); };
    const trBgb = tray.querySelector('#v2-tr-bgb');
    if (trBgb) trBgb.onclick = () => { snapHist(); ly.bgBox = !ly.bgBox; renderCtxTray(); drawFrame(); scheduleSave(); };
    tray.querySelectorAll('[data-qfont]').forEach(b => b.onclick = () => {
      snapHist(); ly.font = b.dataset.qfont; renderCtxTray(); drawFrame(); scheduleSave();
    });

    // Direct Scenery / BG handlers
    tray.querySelectorAll('[data-bgmode]').forEach(b => b.onclick = () => {
      snapHist(); ly.mode = b.dataset.bgmode; renderCtxTray(); drawFrame(); scheduleSave();
    });
    const bgImgBtn = tray.querySelector('#v2-tr-bgimg');
    if (bgImgBtn) bgImgBtn.onclick = () => modal.querySelector('#v2-bgimgfi').click();
    const bgC1 = tray.querySelector('#v2-tr-bgc1');
    if (bgC1) bgC1.oninput = () => { ly.c1 = bgC1.value; drawFrame(); scheduleSave(); };
    const bgC2 = tray.querySelector('#v2-tr-bgc2');
    if (bgC2) bgC2.oninput = () => { ly.c2 = bgC2.value; drawFrame(); scheduleSave(); };
    const bgBlur = tray.querySelector('#v2-tr-bgblur');
    if (bgBlur) bgBlur.oninput = () => { ly.bgBlur = +bgBlur.value; bgBlur.nextElementSibling.textContent = `${bgBlur.value}px`; drawFrame(); scheduleSave(); };
    const bgDim = tray.querySelector('#v2-tr-bgdim');
    if (bgDim) bgDim.oninput = () => { ly.dim = +bgDim.value; bgDim.nextElementSibling.textContent = `${bgDim.value}%`; drawFrame(); scheduleSave(); };
    tray.querySelectorAll('[data-bgpre]').forEach(b => b.onclick = () => {
      const p = SCENERY_PRESETS.find(x => x.id === b.dataset.bgpre); if (!p) return;
      snapHist(); Object.assign(ly, p, { id: ly.id, type: 'bg', name: p.name || 'Cenário' });
      renderCtxTray(); drawFrame(); scheduleSave();
    });

    // Direct Visualizer handlers
    const vC1 = tray.querySelector('#v2-tr-vc1');
    if (vC1) vC1.oninput = () => { ly.c1 = vC1.value; drawFrame(); scheduleSave(); };
    const vC2 = tray.querySelector('#v2-tr-vc2');
    if (vC2) vC2.oninput = () => { ly.c2 = vC2.value; drawFrame(); scheduleSave(); };
    const vSens = tray.querySelector('#v2-tr-vsens');
    if (vSens) vSens.oninput = () => { ly.sens = parseFloat(vSens.value) || 1.25; vSens.nextElementSibling.textContent = `${ly.sens.toFixed(2)}x`; drawFrame(); scheduleSave(); };
    const vTh = tray.querySelector('#v2-tr-vth');
    if (vTh) vTh.oninput = () => { ly.thickness = parseFloat(vTh.value) || 4; vTh.nextElementSibling.textContent = `${ly.thickness}px`; drawFrame(); scheduleSave(); };
    tray.querySelectorAll('[data-qvis]').forEach(b => b.onclick = () => {
      const v = C().VISUALIZERS.find(x => x.id === b.dataset.qvis); if (!v) return;
      snapHist(); ly.visKind = v.id; ly.name = v.name;
      renderCtxTray(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave();
    });

    // Direct Shape handlers
    const shC1 = tray.querySelector('#v2-tr-shc1');
    if (shC1) shC1.oninput = () => { ly.c1 = shC1.value; drawFrame(); scheduleSave(); };
    const shC2 = tray.querySelector('#v2-tr-shc2');
    if (shC2) shC2.oninput = () => { ly.c2 = shC2.value; drawFrame(); scheduleSave(); };
    tray.querySelectorAll('[data-shmode]').forEach(b => b.onclick = () => {
      snapHist(); ly.mode = b.dataset.shmode; renderCtxTray(); drawFrame(); scheduleSave();
    });
    tray.querySelectorAll('[data-qshp]').forEach(b => b.onclick = () => {
      snapHist(); ly.shape = b.dataset.qshp; renderCtxTray(); drawFrame(); scheduleSave();
    });

    // Direct Particles handlers
    tray.querySelectorAll('[data-qpst]').forEach(b => b.onclick = () => {
      snapHist(); ly.pStyle = b.dataset.qpst; renderCtxTray(); drawFrame(); scheduleSave();
    });
    const ptC = tray.querySelector('#v2-tr-ptc');
    if (ptC) ptC.oninput = () => { ly.c1 = ptC.value; drawFrame(); scheduleSave(); };
    const ptN = tray.querySelector('#v2-tr-ptn');
    if (ptN) ptN.oninput = () => { ly.count = +ptN.value; ptN.nextElementSibling.textContent = `${ptN.value}`; drawFrame(); scheduleSave(); };
    const ptS = tray.querySelector('#v2-tr-pts');
    if (ptS) ptS.oninput = () => { ly.speed = parseFloat(ptS.value) || 0.9; ptS.nextElementSibling.textContent = `${ly.speed.toFixed(1)}x`; drawFrame(); scheduleSave(); };

    // Direct Media & Crop handlers
    tray.querySelectorAll('[data-mtab]').forEach(b => b.onclick = () => { mediaTab = b.dataset.mtab; renderCtxTray(); });
    tray.querySelectorAll('[data-crop]').forEach(r => r.oninput = () => {
      ly[r.dataset.crop] = +r.value; r.nextElementSibling.textContent = `${r.value}%`; drawFrame(); scheduleSave();
    });
    const repImg = tray.querySelector('#v2-tr-repimg');
    if (repImg) repImg.onclick = () => { replaceMode = true; modal.querySelector('#v2-vidfi').click(); };
    const fromCv = tray.querySelector('#v2-tr-fromcv');
    if (fromCv) fromCv.onclick = () => {
      const url = typeof window.__TF_SNAPSHOT_CANVAS === 'function' ? window.__TF_SNAPSHOT_CANVAS() : null;
      if (!url) { toastMsg(_t('No drawing on canvas')); return; }
      snapHist(); ly.imgUrl = url; drawFrame(); scheduleSave(); toastMsg(_t('Canvas imported!'));
    };
    tray.querySelectorAll('[data-tr-jump]').forEach(b => b.onclick = () => {
      ctxTool = b.dataset.trJump; renderCtxBar();
    });

    // Audio Fade / Vol / Speed / Voice FX handlers
    const afIn = tray.querySelector('#v2-af-in');
    if (afIn) afIn.oninput = () => { tr.fadeIn = parseFloat(afIn.value) || 0; afIn.nextElementSibling.textContent = `${tr.fadeIn.toFixed(1)}s`; audio.syncLiveParams(state.audioTracks); if (tlOpen) renderTimeline(); scheduleSave(); };
    const afOut = tray.querySelector('#v2-af-out');
    if (afOut) afOut.oninput = () => { tr.fadeOut = parseFloat(afOut.value) || 0; afOut.nextElementSibling.textContent = `${tr.fadeOut.toFixed(1)}s`; audio.syncLiveParams(state.audioTracks); if (tlOpen) renderTimeline(); scheduleSave(); };
    const avV = tray.querySelector('#v2-av-v');
    if (avV) avV.oninput = () => { tr.volume = +avV.value; avV.nextElementSibling.textContent = `${tr.volume}%`; audio.syncLiveParams(state.audioTracks); if (tlOpen) renderTimeline(); scheduleSave(); };
    const avP = tray.querySelector('#v2-av-p');
    if (avP) avP.oninput = () => { tr.pan = +avP.value; avP.nextElementSibling.textContent = `${tr.pan}`; audio.syncLiveParams(state.audioTracks); if (tlOpen) renderTimeline(); scheduleSave(); };
    const asV = tray.querySelector('#v2-as-v');
    if (asV) asV.oninput = () => {
      tr.speed = parseFloat(asV.value) || 1;
      asV.nextElementSibling.textContent = `${tr.speed.toFixed(2)}×`;
      recomputeDuration(); if (tlOpen) renderTimeline(); scheduleSave();
      if (audio && audio.isPlaying) startPlayback();
    };
    tray.querySelectorAll('[data-qasp]').forEach(b => b.onclick = () => {
      snapHist(); tr.speed = parseFloat(b.dataset.qasp) || 1;
      recomputeDuration(); renderCtxTray(); if (tlOpen) renderTimeline(); scheduleSave();
      if (audio && audio.isPlaying) startPlayback();
    });
    tray.querySelectorAll('[data-vfx]').forEach(b => b.onclick = () => {
      snapHist(); tr.voiceFx = b.dataset.vfx;
      renderCtxTray(); if (tlOpen) renderTimeline(); scheduleSave();
      if (audio && audio.isPlaying) startPlayback();
    });

    startCtxThumbLoop();
  }

  function renderCtxBar() {
    if (!modal) return;
    syncTlToolBtns();
    const bar = modal.querySelector('#v2-ctxbar');
    if (!bar) return;

    const ly = getSelLayer();
    const tr = getSelAudio();
    const btn = (act, iconName, label, cls = '') =>
      `<button type="button" class="v2-cbtn${cls ? ' ' + cls : ''}" data-cact="${act}">${ic(iconName)}<span>${_esc(label)}</span></button>`;

    if (ly) {
      const isMod = ly.type === 'boom' || ly.type === 'flash' || ly.type === 'screen';
      const isVis = !isMod && ly.type !== 'bg' && ly.type !== 'group';
      const hasKfNow = isVis && ly.propKf && Object.values(ly.propKf).some(arr => Array.isArray(arr) && arr.some(k => Math.abs(k.t - curSec) < 0.08));
      const items = [
        btn('desel', 'left', 'Voltar', 'back'),
        btn('split', 'split', 'Dividir'),
      ];
      if (isVis) {
        items.push(btn('kf_quick', 'diamond', 'Keyframe', (ctxTool === 'kf_quick' ? 'on' : '') + (hasKfNow ? ' has-kf' : '')));
      }
      if (ly.type === 'video') {
        items.push(btn('speed', 'speed', 'Velocidade', ctxTool === 'speed' ? 'on' : ''));
      }
      if (isVis) {
        items.push(btn('anim', 'zap', 'Animação', ctxTool === 'anim' ? 'on' : ''));
      }
      if (ly.type === 'text') {
        items.push(btn('edit', 'type', 'Texto', ctxTool === 'edit' ? 'on' : ''));
      } else if (ly.type === 'screen' || ly.type === 'flash') {
        items.push(btn('screenfx', 'screenFx', 'Efeitos', (ctxTool === 'screenfx' || ctxTool === 'edit') ? 'on' : ''));
      } else if (ly.type === 'boom') {
        items.push(btn('edit', 'boom', 'Batida', ctxTool === 'edit' ? 'on' : ''));
      } else if (ly.type === 'bg') {
        items.push(btn('edit', 'scenery', 'Tela', ctxTool === 'edit' ? 'on' : ''));
      } else {
        items.push(btn('edit', 'crop', ly.type === 'video' || ly.type === 'image' ? 'Recortar' : 'Editar', ctxTool === 'edit' ? 'on' : ''));
      }
      if (ly.type === 'video') {
        items.push(btn('extract_aud', 'audioExtract', 'Extrair Áudio'));
        items.push(btn('freeze', 'freeze', 'Congelar'));
      }
      if (isVis) {
        items.push(btn('adjust', 'adjust', 'Ajustar', ctxTool === 'adjust' ? 'on' : ''));
        items.push(btn('fx', 'sparkle', 'Filtros', ctxTool === 'layerfx' ? 'on' : ''));
        items.push(btn('cutout', 'cutout', 'Recorte', ctxTool === 'cutout' ? 'on' : ''));
        items.push(btn('blend', 'blend', 'Mistura', ctxTool === 'blend' ? 'on' : ''));
        items.push(btn('opacity', 'eye', 'Opacidade', ctxTool === 'opacity' ? 'on' : ''));
        items.push(btn('size', 'expand', 'Transformar', ctxTool === 'size' ? 'on' : ''));
      }
      if (ly.type === 'video' || ly.type === 'image') {
        items.push(btn('replace_media', 'replace', 'Substituir'));
      }
      if (ly.type !== 'bg') {
        items.push(btn('dup', 'copy', 'Duplicar'));
        items.push(btn('ripple_del', 'rippleDel', 'Excluir e puxar', 'danger'));
        items.push(btn('del', 'trash', 'Excluir', 'danger'));
      }
      bar.innerHTML = items.join('');
    } else if (tr) {
      bar.innerHTML = [
        btn('desel', 'left', 'Voltar', 'back'),
        btn('split', 'split', 'Dividir'),
        btn('aud_vol', 'volume', 'Volume', ctxTool === 'aud_vol' ? 'on' : ''),
        btn('aud_fade', 'fade', 'Fade', ctxTool === 'aud_fade' ? 'on' : ''),
        btn('aud_speed', 'speed', 'Velocidade', ctxTool === 'aud_speed' ? 'on' : ''),
        btn('aud_voice', 'voice', 'Voz FX', ctxTool === 'aud_voice' ? 'on' : ''),
        btn('aud_beats', 'boom', 'Batidas'),
        btn('aud_mute', 'eyeOff', 'Mute', tr.mute ? 'on' : ''),
        btn('aud_solo', 'star', 'Solo', tr.solo ? 'on' : ''),
        btn('dup_aud', 'copy', 'Duplicar'),
        btn('ripple_del', 'rippleDel', 'Excluir e puxar', 'danger'),
        btn('del', 'trash', 'Excluir', 'danger'),
      ].join('');
    } else {
      bar.innerHTML = [
        btn('add_media_all', 'video', 'Mídia'),
        btn('add_aud', 'music', 'Áudio'),
        btn('add_txt', 'type', 'Texto'),
        btn('add_sfx', 'screenFx', 'Efeitos'),
        btn('ratio', 'ratio', 'Proporção', ctxTool === 'ratio' ? 'on' : ''),
        btn('bg', 'scenery', 'Tela'),
        btn('add_vis', 'zap', 'Visualizer'),
        btn('add_boom', 'boom', 'Batida'),
        btn('add_shp', 'shapes', 'Stickers'),
        btn('add_draw', 'brush', 'Desenho'),
        btn('add_pt', 'sparkle', 'Partículas'),
      ].join('');
    }

    bar.querySelectorAll('[data-cact]').forEach(el => {
      el.onclick = () => {
        const a = el.dataset.cact;
        if (a === 'desel') selectItem(null, null, null);
        else if (a === 'split') splitAtPlayhead();
        else if (a === 'edit') {
          ctxTool = ctxTool === 'edit' ? null : 'edit';
          renderCtxBar();
        }
        else if (a === 'fx') {
          ctxTool = ctxTool === 'layerfx' ? null : 'layerfx';
          renderCtxBar();
        }
        else if (['anim', 'speed', 'adjust', 'cutout', 'kf_quick', 'ratio', 'blend', 'opacity', 'size', 'screenfx', 'aud_fade', 'aud_vol', 'aud_speed', 'aud_voice'].includes(a)) {
          if (a === 'screenfx' && ly) sfxCat = ly.type === 'flash' ? 'Flash' : 'All';
          ctxTool = ctxTool === a ? null : a;
          renderCtxBar();
        }
        else if (a === 'extract_aud' && ly) extractAudioFromVideo(ly);
        else if (a === 'freeze' && ly) freezeSelVideo(ly);
        else if (a === 'replace_media' && ly) { replaceMode = true; modal.querySelector('#v2-vidfi').click(); }
        else if (a === 'aud_beats' && tr) {
          const buf = audio && audio.buffers.get(tr.id);
          if (buf) {
            snapHist();
            state.bpm = audio.detectBpm(buf);
            const beatDur = 60 / Math.max(40, state.bpm);
            if (!Array.isArray(state.markers)) state.markers = [];
            for (let t = tr.startT || 0; t < duration; t += beatDur * 4) {
              const rt = Math.round(t * 100) / 100;
              if (!state.markers.some(m => Math.abs(m.t - rt) < 0.12)) {
                state.markers.push({ id: uid('mk'), t: rt, label: `B${state.markers.length + 1}` });
              }
            }
            state.markers.sort((x, y) => x.t - y.t);
            syncHeader(); renderTimeline(); scheduleSave();
            toastMsg(`Auto Batidas: ${state.bpm} BPM`);
          }
        }
        else if (a === 'dup') dupSelLayer();
        else if (a === 'dup_aud') dupSelAudio();
        else if (a === 'ripple_del') rippleDelSelItem();
        else if (a === 'del') delSelItem();
        else if (a === 'aud_mute' && tr) { tr.mute = !tr.mute; audio.syncLiveParams(state.audioTracks); renderCtxBar(); if (tlOpen) renderTimeline(); scheduleSave(); }
        else if (a === 'aud_solo' && tr) { tr.solo = !tr.solo; audio.syncLiveParams(state.audioTracks); renderCtxBar(); if (tlOpen) renderTimeline(); scheduleSave(); }
        else if (a === 'add_aud') modal.querySelector('#v2-audfi').click();
        else if (a === 'add_media_all') { replaceMode = false; modal.querySelector('#v2-vidfi').click(); }
        else if (a === 'add_draw') {
          const url = typeof window.__TF_SNAPSHOT_CANVAS === 'function' ? window.__TF_SNAPSHOT_CANVAS() : null;
          if (!url) { toastMsg(_t('No drawing on canvas')); return; }
          addLayer('draw', { name: 'Desenho', imgUrl: url }); toastMsg(_t('Canvas imported!'));
        }
        else if (a === 'add_vis') { addLayer('visualizer'); ctxTool = 'edit'; renderCtxBar(); }
        else if (a === 'add_txt') addLayer('text', { name: 'Título', title: 'MY TRACK', sub: '' });
        else if (a === 'add_shp') addLayer('shape');
        else if (a === 'add_boom') { boomTab = 'presets'; addLayer('boom'); }
        else if (a === 'add_sfx') { sfxCat = 'All'; addLayer('screen'); }
        else if (a === 'add_pt') addLayer('particles');
        else if (a === 'bg') { const bg = getOrCreateBgLayer(); selectItem(bg.id, null, 'edit'); }
      };
    });

    renderCtxTray();
  }

  // =========================================================================
  // Unified Multi-Track Playlist Timeline (Spacious, Zoomable, FX + AM + Drag!)
  // =========================================================================
  function getLayerTypeIcon(type) {
    if (type === 'bg') return 'scenery';
    if (type === 'video') return 'video';
    if (type === 'visualizer') return 'zap';
    if (type === 'text') return 'type';
    if (type === 'group') return 'folder';
    if (type === 'shape') return 'shapes';
    if (type === 'particles') return 'sparkle';
    if (type === 'boom') return 'boom';
    if (type === 'flash') return 'flash';
    if (type === 'screen') return 'screenFx';
    return 'image';
  }
  function getPropLabel(pk, ly) {
    if (pk.startsWith('fx:')) {
      const fid = pk.split(':')[1] || '';
      const def = C().EFFECTS.find(e => e.id === fid);
      return `FX: ${def ? def.name : fid}`;
    }
    const meta = ANIMATABLE_PROPS.find(p => p[0] === pk);
    return meta ? _t(meta[1]) : pk;
  }

  function renderTimeline() {
    if (!modal || !isOpen || !tlOpen) return;
    const host = modal.querySelector('#v2-tlbody');
    if (!host) return;
    syncTimelineZoomUi();
    const { tickSec, gridSec } = getTimelineGridSec(tlZoom);
    const gridPx = Math.max(12, Math.round(gridSec * tlZoom));
    const thWNow = parseFloat(getComputedStyle(modal).getPropertyValue('--v2-th-w')) || (thSlim ? 44 : 196);
    const totalW = Math.max(host.clientWidth > thWNow + 60 ? host.clientWidth - thWNow : 320, Math.ceil(duration * tlZoom) + 80);
    const beatDur = 60 / Math.max(40, state.bpm || 126);

    // Ruler ticks (adaptive density) + subtle beat notches
    let ticks = '';
    for (let s = 0; s <= duration + 0.001; s = Math.round((s + tickSec) * 100) / 100) {
      ticks += `<span class="v2-tick" style="left:${Math.round(s * tlZoom)}px">${tickSec < 1 ? s.toFixed(1) + 's' : fmtTime(s)}</span>`;
    }
    let beatTicks = '';
    if (beatDur * tlZoom >= 14) {
      for (let b = 0; b <= duration; b += beatDur) {
        const px = Math.round((b + (state.beatOffset || 0)) * tlZoom);
        if (px >= 0) beatTicks += `<i class="v2-bt" style="left:${px}px"></i>`;
      }
    }
    const mks = (state.markers || []).map(m => `<button type="button" class="v2-mk" data-mkj="${m.t}" data-mkd="${m.id}" style="left:${Math.round(m.t * tlZoom)}px" title="${_esc(m.label)}">${ic('down')}</button>`).join('');

    // Master / Global FX Strip right below the ruler
    const gFx = Array.isArray(state.globalEffects) ? state.globalEffects : [];
    const gFxHtml = gFx.length
      ? gFx.map((fx, i) => {
          const def = C().EFFECTS.find(e => e.id === fx.id);
          return `<span class="v2-fxchip${fx.on ? '' : ' off'}" data-gfxopen="${i}">` +
            `<button type="button" class="v2-fxdot" data-gfxtog="${i}" title="${fx.on ? 'On' : 'Off'}"></button>` +
            `<span>${_esc(def ? def.name : fx.id)}</span>` +
          `</span>`;
        }).join('')
      : `<button type="button" class="v2-gfx-empty" data-gfxadd="1">${_t('No global effects')}</button>`;
    const masterRow = `<div class="v2-tlrow master">` +
      `<div class="v2-th master-th" data-gfxadd="1">` +
        `<div class="v2-th-top">` +
          `<span class="v2-type-ic">${ic('sparkle')}</span>` +
          `<b>${_t('Master FX')}${gFx.length ? ` (${gFx.length})` : ''}</b>` +
          `<button type="button" data-gfxadd="1" title="${_t('Add Effect')}">${ic('plus')}</button>` +
        `</div>` +
      `</div>` +
      `<div class="v2-lane v2-master-lane" style="width:${totalW}px">${gFxHtml}</div>` +
    `</div>`;

    // Audio Track Rows
    const audRows = (state.audioTracks || []).map(tr => {
      const an = audio && audio.analyses.get(tr.id);
      const startPx = Math.round((tr.startT || 0) * tlZoom);
      const clipDur = Math.max(0.2, (tr.trimOut > (tr.trimIn || 0) ? tr.trimOut : (tr.duration || 4)) - (tr.trimIn || 0));
      const clipW = Math.max(24, Math.round(clipDur * tlZoom));
      let bars = '';
      if (an && an.peaks) {
        const cnt = Math.min(120, Math.max(12, Math.floor(clipW / 4)));
        for (let i = 0; i < cnt; i++) {
          const idx = Math.floor((i / cnt) * an.peaks.length);
          bars += `<i style="height:${Math.max(12, Math.round(an.peaks[idx] * 92))}%"></i>`;
        }
      }
      return `<div class="v2-tlrow audio${tr.id === selAudioId ? ' on' : ''}">` +
        `<div class="v2-th" data-asel="${tr.id}">` +
          `<div class="v2-th-top">` +
            `<span class="v2-type-ic aud">${ic('music')}</span>` +
            `<b title="${_esc(tr.name)}">${_esc(tr.name)}</b>` +
            `<button type="button" data-amute="${tr.id}" class="${tr.mute ? 'on' : ''}">M</button>` +
            `<button type="button" data-asolo="${tr.id}" class="${tr.solo ? 'on' : ''}">S</button>` +
            `<button type="button" data-adup="${tr.id}" title="${_t('Duplicate')}">${ic('copy')}</button>` +
            `<button type="button" data-adel="${tr.id}" title="${_t('Delete')}">${ic('x')}</button>` +
          `</div>` +
          `<div class="v2-th-mix">` +
            `<label class="v2-mix-l"><span>Vol</span><input type="range" data-avol="${tr.id}" min="0" max="150" value="${tr.volume ?? 100}" title="Vol ${tr.volume ?? 100}%"></label>` +
            `<label class="v2-mix-l"><span>Pan</span><input type="range" data-apan="${tr.id}" min="-100" max="100" value="${tr.pan ?? 0}" title="Pan ${tr.pan ?? 0}"></label>` +
          `</div>` +
        `</div>` +
        `<div class="v2-lane" style="width:${totalW}px">` +
          `<div class="v2-clip aud" data-aclip="${tr.id}" style="left:${startPx}px;width:${clipW}px">` +
            `<span class="v2-trim-l" data-atriml="${tr.id}"></span>` +
            `<div class="v2-wave">${bars}</div>` +
            ((tr.fadeIn || 0) > 0 ? `<span class="v2-afade-in" style="width:${Math.min(clipW * 0.48, Math.round((tr.fadeIn || 0) * tlZoom))}px"></span>` : '') +
            ((tr.fadeOut || 0) > 0 ? `<span class="v2-afade-out" style="width:${Math.min(clipW * 0.48, Math.round((tr.fadeOut || 0) * tlZoom))}px"></span>` : '') +
            `<span class="v2-cl-lbl">${_esc(tr.name)}</span>` +
            (tr.speed && Math.abs(tr.speed - 1) > 0.04 ? `<span class="v2-cl-badge spd">${tr.speed.toFixed(1)}×</span>` : '') +
            (tr.voiceFx && tr.voiceFx !== 'none' ? `<span class="v2-cl-badge am">${_esc(tr.voiceFx)}</span>` : '') +
            `<span class="v2-trim-r" data-atrimr="${tr.id}"></span>` +
          `</div>` +
        `</div>` +
      `</div>`;
    }).join('');

    // Ordered Layer Hierarchy (Top-most layer rendered first)
    const ordered = [];
    const byId = new Map(state.layers.map(l => [l.id, l]));
    state.layers.filter(l => !l.parentId || !byId.has(l.parentId)).slice().reverse().forEach(r => {
      ordered.push({ ly: r, depth: 0 });
      if (r.type === 'group') state.layers.filter(ch => ch.parentId === r.id).reverse().forEach(ch => ordered.push({ ly: ch, depth: 1 }));
    });

    const layRows = ordered.map(({ ly, depth }) => {
      const s = ly.startT || 0, e = ly.endT > s ? ly.endT : duration;
      const leftPx = Math.round(s * tlZoom), clipW = Math.max(24, Math.round((e - s) * tlZoom));
      const fxList = Array.isArray(ly.effects) ? ly.effects : [];
      const amList = Array.isArray(ly.audioMaps) ? ly.audioMaps : [];
      const kfEntries = Object.entries(ly.propKf || {}).filter(([, arr]) => Array.isArray(arr) && arr.length > 0);
      const allKfs = [];
      kfEntries.forEach(([pk, arr]) => arr.forEach(k => allKfs.push({ t: k.t, pk })));
      const hasDetails = fxList.length > 0 || amList.length > 0 || kfEntries.length > 0;
      const isExp = hasDetails && expandedAuto.has(ly.id);
      const typeIc = getLayerTypeIcon(ly.type);
      const kfDots = allKfs.map(k => `<i class="v2-kd" style="left:${Math.round(clamp(k.t - s, 0, duration) * tlZoom)}px" title="${_esc(getPropLabel(k.pk, ly))} ${fmtTime(k.t, true)}"></i>`).join('');
      const vRec = ly.type === 'video' && ly.videoId && renderer && renderer.cache ? renderer.cache.getVideo(ly.videoId) : null;
      const filmHtml = vRec && Array.isArray(vRec.thumbs) && vRec.thumbs.length
        ? `<div class="v2-vfilm">${vRec.thumbs.map(u => `<span style="background-image:url(${u})"></span>`).join('')}</div>` : '';

      let subRows = '';
      if (isExp) {
        if (fxList.length > 0) {
          const chips = fxList.map((fx, fi) => {
            const def = C().EFFECTS.find(x => x.id === fx.id);
            return `<span class="v2-fxchip${fx.on ? '' : ' off'}" data-lfxedit="${ly.id}">` +
              `<button type="button" class="v2-fxdot" data-lfxtog="${ly.id}" data-fi="${fi}" title="${fx.on ? 'On' : 'Off'}"></button>` +
              `<span>${_esc(def ? def.name : fx.id)}</span>` +
            `</span>`;
          }).join('');
          subRows += `<div class="v2-tlrow fxsub">` +
            `<div class="v2-th child" data-lfxopen="${ly.id}"><div class="v2-th-top"><span class="v2-type-ic fx">${ic('sparkle')}</span><small>FX (${fxList.length})</small><button type="button" data-lfxopen="${ly.id}" title="${_t('Add Effect')}">${ic('plus')}</button></div></div>` +
            `<div class="v2-lane v2-fx-lane" style="width:${totalW}px">${chips}</div>` +
          `</div>`;
        }
        if (amList.length > 0) {
          const mchips = amList.map((m, mi) =>
            `<span class="v2-fxchip am${m.enabled ? '' : ' off'}" data-lamopen="${ly.id}">` +
              `<button type="button" class="v2-fxdot" data-lamtog="${ly.id}" data-mi="${mi}" title="${m.enabled ? 'On' : 'Off'}"></button>` +
              `<span>${_esc(m.prop)} &larr; ${_esc(m.band)}</span>` +
            `</span>`
          ).join('');
          subRows += `<div class="v2-tlrow fxsub">` +
            `<div class="v2-th child" data-lamopen="${ly.id}"><div class="v2-th-top"><span class="v2-type-ic am">${ic('zap')}</span><small>AM (${amList.length})</small><button type="button" data-lamopen="${ly.id}" title="${_t('Add Mapping')}">${ic('plus')}</button></div></div>` +
            `<div class="v2-lane v2-fx-lane" style="width:${totalW}px">${mchips}</div>` +
          `</div>`;
        }
        subRows += kfEntries.map(([pk, arr]) =>
          `<div class="v2-tlrow auto">` +
            `<div class="v2-th child" data-pkopen="${ly.id}" data-pk="${_esc(pk)}">` +
              `<div class="v2-th-top"><span class="v2-type-ic kf">${ic('diamond')}</span><small>${_esc(getPropLabel(pk, ly))} (${arr.length})</small></div>` +
            `</div>` +
            `<div class="v2-lane" style="width:${totalW}px">` +
              arr.map((k, ki) => `<button type="button" class="v2-akd" data-akf-ly="${ly.id}" data-akf-pk="${_esc(pk)}" data-akf-i="${ki}" style="left:${Math.round(k.t * tlZoom)}px" title="${_esc(getPropLabel(pk, ly))} ${fmtTime(k.t, true)} = ${Math.round(k.v * 100) / 100}">${ic('diamond')}</button>`).join('') +
            `</div>` +
          `</div>`
        ).join('');
      }

      return `<div class="v2-tlrow layer${ly.id === selLayerId ? ' on' : ''}" data-lrow="${ly.id}" data-ltype="${ly.type}">` +
        `<div class="v2-th${depth ? ' child' : ''}" data-lsel="${ly.id}">` +
          `<div class="v2-th-top">` +
            (hasDetails
              ? `<button type="button" class="v2-chev${isExp ? ' on' : ''}" data-lauto="${ly.id}" title="${_t('Events')}">${ic(isExp ? 'down' : 'right')}</button>`
              : `<span class="v2-chev-sp"></span>`) +
            `<span class="v2-grip" data-lgrab="${ly.id}" title="${_t('Drag to reorder')}">${ic('grip')}</span>` +
            `<button type="button" data-leye="${ly.id}" class="${ly.on ? '' : 'dim'}" title="Visible">${ic(ly.on ? 'eye' : 'eyeOff')}</button>` +
            `<span class="v2-type-ic ${ly.type}">${ic(typeIc)}</span>` +
            `<b title="${_esc(ly.name)}">${_esc(ly.name)}</b>` +
            (fxList.length ? `<button type="button" class="v2-tbadge fx" data-lfxopen="${ly.id}" title="${_t('Effects')}">FX ${fxList.length}</button>` : '') +
            (amList.length ? `<button type="button" class="v2-tbadge am" data-lamopen="${ly.id}" title="${_t('Audio Mapping')}">AM ${amList.length}</button>` : '') +
            `<button type="button" data-llock="${ly.id}" class="${ly.lock ? 'on' : ''}" title="Lock">${ic(ly.lock ? 'lock' : 'unlock')}</button>` +
            `<button type="button" data-ldel="${ly.id}" title="${_t('Delete')}">${ic('x')}</button>` +
          `</div>` +
        `</div>` +
        `<div class="v2-lane" style="width:${totalW}px">` +
          `<div class="v2-clip ${ly.type}${ly.id === selLayerId ? ' on' : ''}" data-lclip="${ly.id}" style="left:${leftPx}px;width:${clipW}px">` +
            filmHtml +
            ((ly.fadeIn || 0) > 0.01 ? `<span class="v2-cfade-in" style="width:${Math.min(clipW * 0.48, Math.round((ly.fadeIn || 0) * tlZoom))}px"></span>` : '') +
            ((ly.fadeOut || 0) > 0.01 ? `<span class="v2-cfade-out" style="width:${Math.min(clipW * 0.48, Math.round((ly.fadeOut || 0) * tlZoom))}px"></span>` : '') +
            `<span class="v2-trim-l" data-triml="${ly.id}"></span>` +
            `<span class="v2-cl-ic">${ic(typeIc)}</span>` +
            `<span class="v2-cl-lbl">${_esc(ly.name)}</span>` +
            (ly.speed && Math.abs(ly.speed - 1) > 0.04 ? `<span class="v2-cl-badge spd">${ly.speed.toFixed(1)}×</span>` : '') +
            (ly.reverse ? `<span class="v2-cl-badge rev">REV</span>` : '') +
            (ly.freezeFrameT != null ? `<span class="v2-cl-badge frz">FIX</span>` : '') +
            (fxList.length ? `<span class="v2-cl-badge fx">FX ${fxList.length}</span>` : '') +
            (amList.length ? `<span class="v2-cl-badge am">AM ${amList.length}</span>` : '') +
            kfDots +
            `<span class="v2-trim-r" data-trimr="${ly.id}"></span>` +
          `</div>` +
        `</div>` +
      `</div>` + subRows;
    }).join('');

    host.innerHTML =
      `<div class="v2-tlgrid" style="--v2-grid-px:${gridPx}px">` +
        `<div class="v2-tlrow ruler"><div class="v2-th v2-th-corner"><b class="v2-th-lbl">${_t('Markers')}</b><button type="button" class="v2-th-tog" id="v2-th-tog" title="${thSlim ? 'Expand' : 'Compact'}">${ic(thSlim ? 'right' : 'left')}</button></div>` +
        `<div class="v2-lane v2-ruler" id="v2-ruler" style="width:${totalW}px">${beatTicks}${ticks}${mks}</div></div>` +
        masterRow + audRows + layRows +
        `<div class="v2-tl-quick">` +
          `<button type="button" class="v2-mini" id="v2-tlq-aud">${ic('plus')}<span>Adicionar áudio</span></button>` +
          `<button type="button" class="v2-mini" id="v2-tlq-img">${ic('video')}<span>Adicionar mídia</span></button>` +
          `<button type="button" class="v2-mini" id="v2-tlq-fx">${ic('screenFx')}<span>Adicionar efeito</span></button>` +
        `</div>` +
        `<div class="v2-snap-line" id="v2-snap-line"></div>` +
        `<div class="v2-tl-ph" id="v2-tl-ph" style="left:${Math.round(curSec * tlZoom)}px"></div>` +
      `</div>`;

    const tlqAud = host.querySelector('#v2-tlq-aud');
    if (tlqAud) tlqAud.onclick = () => modal.querySelector('#v2-audfi').click();
    const tlqImg = host.querySelector('#v2-tlq-img');
    if (tlqImg) tlqImg.onclick = () => { replaceMode = false; modal.querySelector('#v2-vidfi').click(); };
    const tlqFx = host.querySelector('#v2-tlq-fx');
    if (tlqFx) tlqFx.onclick = () => { sfxCat = 'All'; addLayer('screen'); };

    const thTog = host.querySelector('#v2-th-tog');
    if (thTog) thTog.onclick = e => {
      e.stopPropagation();
      thSlim = !thSlim;
      try { localStorage.setItem('tf_vis_th_slim', thSlim ? '1' : '0'); } catch (_) {}
      modal.classList.toggle('th-slim', thSlim);
      renderTimeline();
    };

    const ph = host.querySelector('#v2-tl-ph');
    if (ph) ph.style.transform = `translateX(var(--v2-th-w, ${thWNow}px))`;

    // Ruler scrub & markers
    const ruler = host.querySelector('#v2-ruler');
    if (ruler) {
      let sc = false;
      const toS = e => { const r = ruler.getBoundingClientRect(); return clamp((e.clientX - r.left) / tlZoom, 0, duration); };
      ruler.addEventListener('pointerdown', e => {
        if (e.button === 2) return;
        const mkBtn = e.target.closest('[data-mkj]');
        if (mkBtn) { seekTo(+mkBtn.dataset.mkj); return; }
        sc = true; try { ruler.setPointerCapture(e.pointerId); } catch (_) {} seekTo(toS(e));
      });
      ruler.addEventListener('contextmenu', e => {
        const mkBtn = e.target.closest('[data-mkd]');
        if (!mkBtn) return;
        e.preventDefault(); snapHist();
        state.markers = (state.markers || []).filter(m => m.id !== mkBtn.dataset.mkd);
        renderTimeline(); scheduleSave();
      });
      ruler.addEventListener('pointermove', e => { if (sc) seekTo(toS(e)); });
      ruler.addEventListener('pointerup', () => { sc = false; });
    }

    // Master / Global FX Strip handlers (direct to Effects clip, no Inspector)
    host.querySelectorAll('[data-gfxadd]').forEach(el => el.onclick = e => {
      e.stopPropagation(); sfxCat = 'All'; addLayer('screen');
    });
    host.querySelectorAll('[data-gfxopen]').forEach(el => el.onclick = e => {
      if (e.target.closest('[data-gfxtog]')) return;
      e.stopPropagation(); sfxCat = 'All'; addLayer('screen');
    });
    host.querySelectorAll('[data-gfxtog]').forEach(b => b.onclick = e => {
      e.stopPropagation(); const fx = (state.globalEffects || [])[+b.dataset.gfxtog];
      if (fx) { snapHist(); fx.on = !fx.on; renderTimeline(); if (dockOpen && inspTab === 'fx') renderDock(); drawFrame(); scheduleSave(); }
    });

    // Audio Track handlers
    const snapStep = Math.min(0.25, beatDur / 4);
    host.querySelectorAll('[data-asel]').forEach(el => el.onclick = () => selectItem(null, el.dataset.asel));
    host.querySelectorAll('[data-amute]').forEach(b => b.onclick = e => { e.stopPropagation(); const tr = state.audioTracks.find(x => x.id === b.dataset.amute); if (tr) { tr.mute = !tr.mute; audio.syncLiveParams(state.audioTracks); renderCtxBar(); renderTimeline(); scheduleSave(); } });
    host.querySelectorAll('[data-asolo]').forEach(b => b.onclick = e => { e.stopPropagation(); const tr = state.audioTracks.find(x => x.id === b.dataset.asolo); if (tr) { tr.solo = !tr.solo; audio.syncLiveParams(state.audioTracks); renderCtxBar(); renderTimeline(); scheduleSave(); } });
    host.querySelectorAll('[data-avol]').forEach(r => r.oninput = () => { const tr = state.audioTracks.find(x => x.id === r.dataset.avol); if (tr) { tr.volume = +r.value; r.title = `Vol ${tr.volume}%`; audio.syncLiveParams(state.audioTracks); scheduleSave(); } });
    host.querySelectorAll('[data-apan]').forEach(r => r.oninput = () => { const tr = state.audioTracks.find(x => x.id === r.dataset.apan); if (tr) { tr.pan = +r.value; r.title = `Pan ${tr.pan}`; audio.syncLiveParams(state.audioTracks); scheduleSave(); } });
    host.querySelectorAll('[data-adup]').forEach(b => b.onclick = e => {
      e.stopPropagation(); const tr = state.audioTracks.find(x => x.id === b.dataset.adup); if (!tr) return;
      snapHist(); const nid = uid('aud'); const buf = audio.buffers.get(tr.id); const an = audio.analyses.get(tr.id);
      if (buf) audio.buffers.set(nid, buf); if (an) audio.analyses.set(nid, an);
      state.audioTracks.push(Object.assign({}, tr, { id: nid, name: `${tr.name} 2`, startT: (tr.startT || 0) + 1 }));
      recomputeDuration(); renderTimeline(); scheduleSave();
    });
    host.querySelectorAll('[data-adel]').forEach(b => b.onclick = e => {
      e.stopPropagation(); const id = b.dataset.adel; snapHist();
      audio.removeTrack(id); state.audioTracks = state.audioTracks.filter(x => x.id !== id);
      if (selAudioId === id) { selAudioId = null; ctxTool = null; }
      recomputeDuration(); renderCtxBar(); renderTimeline(); if (dockOpen) renderDock(); scheduleSave();
    });

    host.querySelectorAll('[data-aclip]').forEach(cl => {
      cl.addEventListener('pointerdown', e => {
        const tr = state.audioTracks.find(x => x.id === cl.dataset.aclip); if (!tr) return;
        const mode = e.target.dataset.atriml ? 'l' : (e.target.dataset.atrimr ? 'r' : 'm');
        const startDrag = (evStart, isLp) => {
          const sx = evStart.clientX, oStart = tr.startT || 0, oIn = tr.trimIn || 0, fullDur = tr.duration || 4;
          const oOut = tr.trimOut > oIn ? tr.trimOut : fullDur;
          selLayerId = null; selAudioId = tr.id;
          if (isLp) { cl.classList.add('lpress'); if (navigator.vibrate) try { navigator.vibrate(25); } catch (_) {} }
          try { cl.setPointerCapture(evStart.pointerId); } catch (_) {}
          const targets = collectSnapTargets(tr.id);
          let didSnap = false;
          const mv = ev => {
            const dt = (ev.clientX - sx) / tlZoom;
            if (!didSnap && Math.abs(ev.clientX - sx) >= 2) { snapHist(); didSnap = true; }
            let snappedAt = null;
            if (mode === 'l') {
              const rawS = Math.max(0, oStart + dt);
              const sn = snapTimeValue(rawS, targets, snapStep);
              const d = clamp(sn.t - oStart, -oIn, Math.max(0, oOut - oIn - 0.3));
              tr.trimIn = Math.round((oIn + d) * 100) / 100;
              tr.startT = Math.max(0, Math.round((oStart + d) * 100) / 100);
              if (sn.snappedAt !== null && Math.abs(tr.startT - sn.snappedAt) < 0.02) snappedAt = sn.snappedAt;
            } else if (mode === 'r') {
              const rawE = oStart + (oOut - oIn) + dt;
              const sn = snapTimeValue(rawE, targets, snapStep);
              const dEnd = sn.t - oStart;
              tr.trimOut = clamp(Math.round((oIn + dEnd) * 100) / 100, oIn + 0.3, fullDur);
              if (sn.snappedAt !== null && Math.abs((oStart + (tr.trimOut - oIn)) - sn.snappedAt) < 0.02) snappedAt = sn.snappedAt;
            } else {
              const rawS = Math.max(0, oStart + dt);
              const cLen = Math.max(0.2, oOut - oIn);
              const snL = snapTimeValue(rawS, targets, snapStep);
              const snR = snapTimeValue(rawS + cLen, targets, snapStep);
              if (snL.snappedAt !== null && (snR.snappedAt === null || Math.abs(rawS - snL.snappedAt) <= Math.abs((rawS + cLen) - snR.snappedAt))) {
                tr.startT = Math.max(0, snL.t); snappedAt = snL.snappedAt;
              } else if (snR.snappedAt !== null) {
                tr.startT = Math.max(0, Math.round((snR.t - cLen) * 100) / 100); snappedAt = snR.snappedAt;
              } else {
                tr.startT = Math.max(0, snL.t);
              }
            }
            const cDur = Math.max(0.2, (tr.trimOut > (tr.trimIn || 0) ? tr.trimOut : fullDur) - (tr.trimIn || 0));
            cl.style.left = `${Math.round((tr.startT || 0) * tlZoom)}px`;
            cl.style.width = `${Math.max(24, Math.round(cDur * tlZoom))}px`;
            if (snappedAt !== null) showSnapLine(snappedAt); else hideSnapLine();
            showTrimTip(ev.clientX, cl.getBoundingClientRect().top, `${fmtTime(tr.startT || 0, true)} · ${cDur.toFixed(1)}s`);
          };
          const up = () => {
            hideSnapLine(); hideTrimTip();
            cl.classList.remove('lpress');
            cl.removeEventListener('pointermove', mv); cl.removeEventListener('pointerup', up); cl.removeEventListener('pointercancel', up);
            recomputeDuration(); renderCtxBar(); renderTimeline(); scheduleSave();
          };
          cl.addEventListener('pointermove', mv); cl.addEventListener('pointerup', up); cl.addEventListener('pointercancel', up);
        };
        if (e.pointerType === 'touch' && mode === 'm') {
          cl._tapStart = { x: e.clientX, y: e.clientY };
          let lpActive = false;
          const lpTimer = setTimeout(() => { lpActive = true; startDrag(e, true); }, 350);
          const cancelLp = ev => {
            if (!lpActive && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) > 8) { clearTimeout(lpTimer); cleanup(); }
          };
          const endLp = () => { clearTimeout(lpTimer); cleanup(); };
          const cleanup = () => { cl.removeEventListener('pointermove', cancelLp); cl.removeEventListener('pointerup', endLp); cl.removeEventListener('pointercancel', endLp); };
          cl.addEventListener('pointermove', cancelLp); cl.addEventListener('pointerup', endLp); cl.addEventListener('pointercancel', endLp);
          return;
        }
        startDrag(e, false);
      });
      cl.addEventListener('click', e => {
        if (e.target.dataset.triml || e.target.dataset.trimr || e.target.dataset.atriml || e.target.dataset.atrimr) return;
        const ts = cl._tapStart; cl._tapStart = null;
        if (ts && Math.hypot(e.clientX - ts.x, e.clientY - ts.y) > 8) return;
        selectItem(null, cl.dataset.aclip);
      });
    });

    // Layer row buttons & badges
    host.querySelectorAll('[data-lsel]').forEach(el => el.onclick = e => {
      if (e.target.closest('button, [data-lgrab]')) return;
      selectItem(el.dataset.lsel, null);
    });
    host.querySelectorAll('[data-leye]').forEach(b => b.onclick = e => { e.stopPropagation(); const ly = state.layers.find(x => x.id === b.dataset.leye); if (ly) { snapHist(); ly.on = !ly.on; renderTimeline(); drawFrame(); } });
    host.querySelectorAll('[data-llock]').forEach(b => b.onclick = e => { e.stopPropagation(); const ly = state.layers.find(x => x.id === b.dataset.llock); if (ly) { snapHist(); ly.lock = !ly.lock; renderTimeline(); drawFrame(); } });
    host.querySelectorAll('[data-lauto]').forEach(b => b.onclick = e => { e.stopPropagation(); const id = b.dataset.lauto; if (expandedAuto.has(id)) expandedAuto.delete(id); else expandedAuto.add(id); renderTimeline(); });
    host.querySelectorAll('[data-ldel]').forEach(b => b.onclick = e => { e.stopPropagation(); snapHist(); const id = b.dataset.ldel; state.layers = state.layers.filter(x => x.id !== id && x.parentId !== id); if (selLayerId === id) selLayerId = null; renderAll(); drawFrame(); });

    host.querySelectorAll('[data-lfxopen]').forEach(el => el.onclick = e => {
      e.stopPropagation(); selectItem(el.dataset.lfxopen, null, 'layerfx');
    });
    host.querySelectorAll('[data-lfxedit]').forEach(el => el.onclick = e => {
      if (e.target.closest('[data-lfxtog]')) return;
      e.stopPropagation(); selectItem(el.dataset.lfxedit, null, 'layerfx');
    });
    host.querySelectorAll('[data-lfxtog]').forEach(b => b.onclick = e => {
      e.stopPropagation(); const ly = state.layers.find(x => x.id === b.dataset.lfxtog);
      const fx = ly && ly.effects && ly.effects[+b.dataset.fi];
      if (fx) { snapHist(); fx.on = !fx.on; renderTimeline(); drawFrame(); scheduleSave(); }
    });
    host.querySelectorAll('[data-lamopen]').forEach(el => el.onclick = e => {
      if (e.target.closest('[data-lamtog]')) return;
      e.stopPropagation(); selectItem(el.dataset.lamopen, null, 'edit');
    });
    host.querySelectorAll('[data-lamtog]').forEach(b => b.onclick = e => {
      e.stopPropagation(); const ly = state.layers.find(x => x.id === b.dataset.lamtog);
      const m = ly && ly.audioMaps && ly.audioMaps[+b.dataset.mi];
      if (m) { snapHist(); m.enabled = !m.enabled; renderTimeline(); drawFrame(); scheduleSave(); }
    });
    host.querySelectorAll('[data-pkopen]').forEach(el => el.onclick = e => {
      e.stopPropagation(); selectItem(el.dataset.pkopen, null, 'edit');
    });

    // Draggable Keyframe Diamonds in Property Sub-lanes (click to seek, drag to move, right-click to delete)
    host.querySelectorAll('[data-akf-ly]').forEach(btn => {
      btn.addEventListener('pointerdown', e => {
        if (e.button === 2) return;
        e.stopPropagation();
        const ly = state.layers.find(x => x.id === btn.dataset.akfLy);
        const pk = btn.dataset.akfPk;
        const arr = ly && ly.propKf && ly.propKf[pk];
        const kf = arr && arr[+btn.dataset.akfI];
        if (!kf) return;
        selLayerId = ly.id;
        const sx = e.clientX, origT = kf.t;
        let moved = false;
        try { btn.setPointerCapture(e.pointerId); } catch (_) {}
        const mv = ev => {
          const dx = ev.clientX - sx;
          if (!moved && Math.abs(dx) < 3) return;
          if (!moved) { snapHist(); moved = true; btn.classList.add('dragging'); }
          let nt = clamp(origT + dx / tlZoom, 0, duration);
          if (snapEnabled) nt = Math.round(nt / Math.min(0.25, beatDur / 2)) * Math.min(0.25, beatDur / 2);
          kf.t = Math.round(nt * 100) / 100;
          btn.style.left = `${Math.round(kf.t * tlZoom)}px`;
          drawFrame();
        };
        const up = () => {
          btn.classList.remove('dragging');
          btn.removeEventListener('pointermove', mv);
          btn.removeEventListener('pointerup', up);
          btn.removeEventListener('pointercancel', up);
          if (moved) {
            arr.sort((a, b) => a.t - b.t);
            renderTimeline(); if (dockOpen && inspTab === 'events') renderDock(); drawFrame(); scheduleSave();
          } else {
            evProp = pk; evSubTab = 'kf';
            seekTo(kf.t);
            if (dockOpen && inspTab === 'events') renderDock();
          }
        };
        btn.addEventListener('pointermove', mv);
        btn.addEventListener('pointerup', up);
        btn.addEventListener('pointercancel', up);
      });
      btn.addEventListener('contextmenu', e => {
        e.preventDefault(); e.stopPropagation();
        const ly = state.layers.find(x => x.id === btn.dataset.akfLy);
        const pk = btn.dataset.akfPk;
        const arr = ly && ly.propKf && ly.propKf[pk];
        if (!arr) return;
        snapHist(); arr.splice(+btn.dataset.akfI, 1);
        if (!arr.length) delete ly.propKf[pk];
        renderTimeline(); if (dockOpen && inspTab === 'events') renderDock(); drawFrame(); scheduleSave();
      });
    });

    // Pointer Drag-to-Reorder Layer Tracks (+ drop inside Group header!)
    host.querySelectorAll('[data-lgrab]').forEach(grip => {
      grip.addEventListener('pointerdown', e => {
        e.stopPropagation(); e.preventDefault();
        const dragId = grip.dataset.lgrab;
        const dragLy = state.layers.find(x => x.id === dragId);
        if (!dragLy) return;
        const dragRow = grip.closest('[data-lrow]');
        if (dragRow) dragRow.classList.add('dragging-row');
        let dropTargetId = null, dropMode = null; // 'before' | 'after' | 'into'
        const clearMarks = () => host.querySelectorAll('.v2-drop-above,.v2-drop-below,.v2-drop-grp').forEach(el => el.classList.remove('v2-drop-above', 'v2-drop-below', 'v2-drop-grp'));
        try { grip.setPointerCapture(e.pointerId); } catch (_) {}

        const mv = ev => {
          clearMarks();
          dropTargetId = null; dropMode = null;
          const rows = Array.from(host.querySelectorAll('[data-lrow]'));
          for (const rEl of rows) {
            const rid = rEl.dataset.lrow;
            if (rid === dragId) continue;
            const rect = rEl.getBoundingClientRect();
            if (ev.clientY >= rect.top && ev.clientY <= rect.bottom) {
              dropTargetId = rid;
              const relY = (ev.clientY - rect.top) / Math.max(1, rect.height);
              if (rEl.dataset.ltype === 'group' && dragLy.type !== 'group' && relY > 0.25 && relY < 0.75) {
                dropMode = 'into';
                rEl.classList.add('v2-drop-grp');
              } else if (relY < 0.5) {
                dropMode = 'above';
                rEl.classList.add('v2-drop-above');
              } else {
                dropMode = 'below';
                rEl.classList.add('v2-drop-below');
              }
              break;
            }
          }
        };
        const up = () => {
          clearMarks();
          if (dragRow) dragRow.classList.remove('dragging-row');
          grip.removeEventListener('pointermove', mv);
          grip.removeEventListener('pointerup', up);
          grip.removeEventListener('pointercancel', up);
          if (!dropTargetId || !dropMode) return;
          const tgtLy = state.layers.find(x => x.id === dropTargetId);
          if (!tgtLy) return;
          snapHist();
          if (dropMode === 'into') {
            dragLy.parentId = tgtLy.id;
          } else {
            // Unparent if moved to a top-level track, or inherit target's parentId
            dragLy.parentId = tgtLy.parentId || null;
            const fromIdx = state.layers.findIndex(x => x.id === dragId);
            if (fromIdx < 0) return;
            const [item] = state.layers.splice(fromIdx, 1);
            let toIdx = state.layers.findIndex(x => x.id === dropTargetId);
            if (toIdx < 0) { state.layers.push(item); }
            else {
              // Timeline lists layers in reverse draw order: 'above' visually = higher z-index = after tgt in array
              if (dropMode === 'above') state.layers.splice(toIdx + 1, 0, item);
              else state.layers.splice(toIdx, 0, item);
            }
          }
          renderTimeline(); if (dockOpen) renderDock(); drawFrame(); scheduleSave();
        };
        grip.addEventListener('pointermove', mv);
        grip.addEventListener('pointerup', up);
        grip.addEventListener('pointercancel', up);
      });
    });

    // Layer clip move / trim (touch scroll pans natively; trim handles & 350ms long-press drag!)
    host.querySelectorAll('[data-lclip]').forEach(cl => {
      cl.addEventListener('pointerdown', e => {
        const ly = state.layers.find(x => x.id === cl.dataset.lclip); if (!ly) return;
        const mode = e.target.dataset.triml ? 'l' : (e.target.dataset.trimr ? 'r' : 'm');
        const startDrag = (evStart, isLp) => {
          selAudioId = null; selLayerId = ly.id;
          const sx = evStart.clientX, os = ly.startT || 0, oe = ly.endT > os ? ly.endT : duration;
          const isRealVid = ly.type === 'video' && ly.freezeFrameT == null;
          const vRec = isRealVid && renderer && renderer.cache ? renderer.cache.getVideo(ly.videoId) : null;
          const vFullDur = vRec ? vRec.duration : (ly.vDuration || 10);
          const vSpd = Math.max(0.1, ly.speed ?? 1);
          const oTrimIn = ly.trimIn || 0;
          const oTrimOut = ly.trimOut > oTrimIn ? ly.trimOut : vFullDur;
          const targets = collectSnapTargets(ly.id);
          let didSnap = false;
          if (isLp) { cl.classList.add('lpress'); if (navigator.vibrate) try { navigator.vibrate(25); } catch (_) {} }
          try { cl.setPointerCapture(evStart.pointerId); } catch (_) {}
          const mv = ev => {
            const dt = (ev.clientX - sx) / tlZoom;
            if (!didSnap && Math.abs(ev.clientX - sx) >= 2) { snapHist(); didSnap = true; }
            let snappedAt = null;
            if (mode === 'l') {
              const rawS = clamp(os + dt, 0, Math.max(0, oe - 0.25));
              const sn = snapTimeValue(rawS, targets, snapStep);
              let ns = clamp(sn.t, 0, Math.max(0, oe - 0.25));
              if (isRealVid) {
                const maxBack = ly.reverse ? (vFullDur - oTrimOut) / vSpd : oTrimIn / vSpd;
                const dShift = clamp(ns - os, -maxBack, Math.max(0, oe - os - 0.25));
                ns = Math.max(0, Math.round((os + dShift) * 100) / 100);
                if (ly.reverse) {
                  ly.trimOut = clamp(Math.round((oTrimOut - dShift * vSpd) * 100) / 100, oTrimIn + 0.1, vFullDur);
                } else {
                  ly.trimIn = clamp(Math.round((oTrimIn + dShift * vSpd) * 100) / 100, 0, Math.max(0, oTrimOut - 0.1));
                }
              }
              ly.startT = Math.round(ns * 100) / 100;
              if (sn.snappedAt !== null && Math.abs(ly.startT - sn.snappedAt) < 0.02) snappedAt = sn.snappedAt;
            } else if (mode === 'r') {
              const maxEnd = isRealVid
                ? os + Math.max(0.25, (ly.reverse ? oTrimOut : (vFullDur - oTrimIn)) / vSpd)
                : Math.max(duration + 120, oe + 120);
              const rawE = clamp(oe + dt, os + 0.25, maxEnd);
              const sn = snapTimeValue(rawE, targets, snapStep);
              const ne = clamp(sn.t, os + 0.25, maxEnd);
              if (isRealVid) {
                const dShift = ne - oe;
                if (ly.reverse) {
                  ly.trimIn = clamp(Math.round((oTrimIn - dShift * vSpd) * 100) / 100, 0, Math.max(0, oTrimOut - 0.1));
                } else {
                  ly.trimOut = clamp(Math.round((oTrimOut + dShift * vSpd) * 100) / 100, oTrimIn + 0.1, vFullDur);
                }
              }
              ly.endT = Math.round(ne * 100) / 100;
              if (sn.snappedAt !== null && Math.abs(ly.endT - sn.snappedAt) < 0.02) snappedAt = sn.snappedAt;
            } else {
              const len = Math.max(0.25, oe - os);
              const rawS = Math.max(0, os + dt);
              const snL = snapTimeValue(rawS, targets, snapStep);
              const snR = snapTimeValue(rawS + len, targets, snapStep);
              let ns;
              if (snL.snappedAt !== null && (snR.snappedAt === null || Math.abs(rawS - snL.snappedAt) <= Math.abs((rawS + len) - snR.snappedAt))) {
                ns = Math.max(0, snL.t); snappedAt = snL.snappedAt;
              } else if (snR.snappedAt !== null) {
                ns = Math.max(0, Math.round((snR.t - len) * 100) / 100); snappedAt = snR.snappedAt;
              } else {
                ns = Math.max(0, snL.t);
              }
              ly.startT = Math.round(ns * 100) / 100;
              ly.endT = Math.round((ly.startT + len) * 100) / 100;
            }
            const cs = ly.startT || 0, ce = ly.endT > cs ? ly.endT : duration;
            cl.style.left = `${Math.round(cs * tlZoom)}px`; cl.style.width = `${Math.max(24, Math.round((ce - cs) * tlZoom))}px`;
            if (snappedAt !== null) showSnapLine(snappedAt); else hideSnapLine();
            showTrimTip(ev.clientX, cl.getBoundingClientRect().top, `${fmtTime(cs, true)} – ${fmtTime(ce, true)} (${(ce - cs).toFixed(1)}s)`);
          };
          const up = () => {
            hideSnapLine(); hideTrimTip();
            cl.classList.remove('lpress');
            cl.removeEventListener('pointermove', mv); cl.removeEventListener('pointerup', up); cl.removeEventListener('pointercancel', up);
            recomputeDuration(); renderCtxBar(); renderTimeline(); drawFrame(); if (dockOpen) renderDock(); scheduleSave();
          };
          cl.addEventListener('pointermove', mv); cl.addEventListener('pointerup', up); cl.addEventListener('pointercancel', up);
        };
        if (e.pointerType === 'touch' && mode === 'm') {
          cl._tapStart = { x: e.clientX, y: e.clientY };
          let lpActive = false;
          const lpTimer = setTimeout(() => { lpActive = true; startDrag(e, true); }, 350);
          const cancelLp = ev => {
            if (!lpActive && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) > 8) { clearTimeout(lpTimer); cleanup(); }
          };
          const endLp = () => { clearTimeout(lpTimer); cleanup(); };
          const cleanup = () => { cl.removeEventListener('pointermove', cancelLp); cl.removeEventListener('pointerup', endLp); cl.removeEventListener('pointercancel', endLp); };
          cl.addEventListener('pointermove', cancelLp); cl.addEventListener('pointerup', endLp); cl.addEventListener('pointercancel', endLp);
          return;
        }
        startDrag(e, false);
      });
      cl.addEventListener('click', e => {
        if (e.target.dataset.triml || e.target.dataset.trimr) return;
        const ts = cl._tapStart;
        cl._tapStart = null;
        if (ts && Math.hypot(e.clientX - ts.x, e.clientY - ts.y) > 8) return;
        selectItem(cl.dataset.lclip, null);
      });
    });
  }

  // ---- BPM & Pulo da Tela Modal ----
  function renderBpmModal() {
    const md = modal.querySelector('#v2-bpmmd');
    md.classList.remove('off');
    const bm = state.beatMode || 'hybrid';
    const bz = state.beatZoom || 0;
    const modeInfo = {
      bpm: 'Pula fixo no BPM — ignora totalmente o volume/grave do áudio.',
      hybrid: 'Mistura o BPM fixo com o grave real do áudio.',
      audio: 'Pula apenas conforme o grave e o volume do áudio.',
    };
    md.innerHTML = `<div class="v2-mcard"><h3>${_t('Tempo')} (${state.bpm || 126} BPM)</h3>` +
      `<div class="v2-row2"><input type="number" class="v2-inp" id="v2-bpm-in" min="40" max="240" value="${state.bpm || 126}"><button type="button" class="v2-btn" id="v2-bpm-tap">Tap</button></div>` +
      `<div class="v2-chips"><button type="button" class="v2-btn" id="v2-bpm-h">÷2</button><button type="button" class="v2-btn" id="v2-bpm-d">×2</button><button type="button" class="v2-primary" id="v2-bpm-auto">Auto BPM</button></div>` +
      `<div class="v2-sec v2-bnc-card">` +
        `<div class="v2-st">Pulo da Tela (Beat Zoom)</div>` +
        `<div class="v2-seg">` +
          `<button type="button" data-bm="bpm" class="${bm === 'bpm' ? 'on' : ''}">Só BPM</button>` +
          `<button type="button" data-bm="hybrid" class="${bm === 'hybrid' ? 'on' : ''}">Misto</button>` +
          `<button type="button" data-bm="audio" class="${bm === 'audio' ? 'on' : ''}">Só Áudio</button>` +
        `</div>` +
        `<div class="v2-evhint" id="v2-bm-hint">${modeInfo[bm] || modeInfo.hybrid}</div>` +
        `<label class="v2-row"><span>Força do pulo</span><input type="range" id="v2-bpm-z" min="0" max="24" step="1" value="${bz}"><b>${bz}%</b></label>` +
        `<div class="v2-cats">${[0, 6, 10, 16, 22].map(v => `<button type="button" data-bzq="${v}" class="${bz === v ? 'on' : ''}">${v === 0 ? 'Desligar' : v + '%'}</button>`).join('')}</div>` +
      `</div>` +
      `<label class="v2-row"><span>${_t('Offset')}</span><input type="range" id="v2-bpm-off" min="-0.25" max="0.25" step="0.01" value="${state.beatOffset || 0}"><b>${(state.beatOffset || 0).toFixed(2)}s</b></label>` +
      `<div class="v2-mfoot"><button type="button" class="v2-primary" id="v2-bpm-ok">${_t('Close')}</button></div></div>`;
    const apply = v => { state.bpm = clamp(Math.round(v || 126), 40, 240); md.querySelector('#v2-bpm-in').value = state.bpm; syncHeader(); renderCtxBar(); if (tlOpen) renderTimeline(); drawFrame(); scheduleSave(); };
    md.querySelector('#v2-bpm-in').oninput = e => apply(+e.target.value);
    md.querySelector('#v2-bpm-h').onclick = () => apply((state.bpm || 126) / 2);
    md.querySelector('#v2-bpm-d').onclick = () => apply((state.bpm || 126) * 2);
    md.querySelector('#v2-bpm-tap').onclick = () => {
      const now = performance.now();
      if (tapTimes.length && now - tapTimes[tapTimes.length - 1] > 2000) tapTimes = [];
      tapTimes.push(now); if (tapTimes.length > 6) tapTimes.shift();
      if (tapTimes.length >= 2) { let s = 0; for (let i = 1; i < tapTimes.length; i++) s += tapTimes[i] - tapTimes[i - 1]; apply(60000 / (s / (tapTimes.length - 1))); }
    };
    md.querySelector('#v2-bpm-auto').onclick = () => {
      const first = (state.audioTracks || []).find(t => audio.buffers.has(t.id));
      if (!first) { toastMsg(_t('No audio tracks')); return; }
      apply(audio.detectBpm(audio.buffers.get(first.id)));
      toastMsg(`${state.bpm} BPM`);
    };
    md.querySelectorAll('[data-bm]').forEach(b => b.onclick = () => {
      state.beatMode = b.dataset.bm;
      if (state.beatMode === 'bpm' && !(state.beatZoom > 0)) state.beatZoom = 8;
      syncHeader(); if (dockOpen && inspTab === 'bg') renderSceneryTab(modal.querySelector('#v2-dbody'));
      drawFrame(); scheduleSave(); renderBpmModal();
    });
    md.querySelectorAll('[data-bzq]').forEach(b => b.onclick = () => {
      state.beatZoom = +b.dataset.bzq;
      syncHeader(); if (dockOpen && inspTab === 'bg') renderSceneryTab(modal.querySelector('#v2-dbody'));
      drawFrame(); scheduleSave(); renderBpmModal();
    });
    md.querySelector('#v2-bpm-off').oninput = e => { state.beatOffset = parseFloat(e.target.value) || 0; e.target.nextElementSibling.textContent = `${state.beatOffset.toFixed(2)}s`; drawFrame(); scheduleSave(); };
    md.querySelector('#v2-bpm-z').oninput = e => {
      state.beatZoom = +e.target.value;
      e.target.nextElementSibling.textContent = `${state.beatZoom}%`;
      md.querySelectorAll('[data-bzq]').forEach(x => x.classList.toggle('on', +x.dataset.bzq === state.beatZoom));
      syncHeader(); if (dockOpen && inspTab === 'bg') renderSceneryTab(modal.querySelector('#v2-dbody'));
      drawFrame(); scheduleSave();
    };
    md.querySelector('#v2-bpm-ok').onclick = () => md.classList.add('off');
    md.onclick = e => { if (e.target === md) md.classList.add('off'); };
  }

  // ---- Export Studio Modal ----
  function formatExportDest(res, filename) {
    if (!res) return `${_t('Downloaded')}: ${filename}`;
    if (res.path) return `${_t('Saved to')} ${res.path}`;
    if (res.savedTo === 'folder') return `${_t('Saved to folder')}: ${filename}`;
    if (res.savedTo === 'share') return `${_t('Shared / saved')}: ${filename}`;
    return `${_t('Saved to')} ${filename}`;
  }

  function renderExportModal() {
    const md = modal.querySelector('#v2-expmd');
    if (!exportModalOpen) { md.classList.add('off'); return; }
    md.classList.remove('off');
    expCfg.vMbps = getAutoBitrateMbps(expCfg.res, expCfg.fps, expCfg.quality);
    const [ew, eh] = getExportRes(expCfg.res);
    const hasAud = (state.audioTracks || []).length > 0;
    const estDur = expCfg.range === '15s' ? Math.min(duration, 15) : (expCfg.range === 'custom' ? Math.max(0.5, (expCfg.end || duration) - (expCfg.start || 0)) : duration);
    const estMb = (expCfg.format === 'mp4' || expCfg.format === 'webm')
      ? ((expCfg.vMbps * 1000 + (hasAud ? expCfg.aKbps : 0)) / 8 / 1024 * estDur).toFixed(1)
      : (expCfg.format === 'mp3' ? ((expCfg.aKbps / 8 / 1024) * estDur).toFixed(1) : '');
    const hasLast = !!(lastExported && lastExported.blob);
    const lastText = hasLast ? `${formatExportDest(lastExported, lastExported.filename)} (${(lastExported.blob.size / (1024 * 1024)).toFixed(2)} MB)` : '';
    md.innerHTML =
      `<div class="v2-mcard"><h3>${_t('Export Studio')}</h3>` +
        `<div class="v2-selrow"><span>${_t('Format')}</span><select id="vx-fmt">` +
          `<option value="mp4"${expCfg.format === 'mp4' ? ' selected' : ''}>MP4 (${_t('Video')})</option>` +
          `<option value="webm"${expCfg.format === 'webm' ? ' selected' : ''}>WebM (${_t('Video')})</option>` +
          `<option value="gif"${expCfg.format === 'gif' ? ' selected' : ''}>${_t('GIF (10s)')}</option>` +
          `<option value="mp3"${expCfg.format === 'mp3' ? ' selected' : ''}>${_t('Audio (MP3)')}</option>` +
          `<option value="png"${expCfg.format === 'png' ? ' selected' : ''}>${_t('Frame (PNG)')}</option>` +
        `</select></div>` +
        `<div class="v2-selrow"><span>${_t('Resolution')}</span><select id="vx-res"><option value="480"${expCfg.res === '480' ? ' selected' : ''}>480p (${_t('Fast')})</option><option value="720"${expCfg.res === '720' ? ' selected' : ''}>720p</option><option value="1080"${expCfg.res === '1080' ? ' selected' : ''}>1080p</option><option value="1440"${expCfg.res === '1440' ? ' selected' : ''}>1440p</option></select></div>` +
        `<div class="v2-selrow"><span>Peso / Qualidade</span><select id="vx-q"><option value="compact"${expCfg.quality === 'compact' ? ' selected' : ''}>Compacto (mais leve)</option><option value="balanced"${expCfg.quality === 'balanced' ? ' selected' : ''}>Equilibrado</option><option value="high"${expCfg.quality === 'high' ? ' selected' : ''}>Alta</option></select></div>` +
        `<div class="v2-selrow"><span>FPS</span><select id="vx-fps"><option value="24"${expCfg.fps === 24 ? ' selected' : ''}>24 FPS</option><option value="30"${expCfg.fps === 30 ? ' selected' : ''}>30 FPS</option><option value="60"${expCfg.fps === 60 ? ' selected' : ''}>60 FPS</option></select></div>` +
        `<div class="v2-selrow"><span>${_t('Range')}</span><select id="vx-rng"><option value="full"${expCfg.range === 'full' ? ' selected' : ''}>${_t('Full')} (${fmtTime(duration)})</option><option value="15s"${expCfg.range === '15s' ? ' selected' : ''}>15s (${_t('Fast')})</option><option value="custom"${expCfg.range === 'custom' ? ' selected' : ''}>${_t('Custom')}</option></select></div>` +
        (expCfg.range === 'custom' ? `<div class="v2-row2"><label class="v2-num">${_t('Start (s)')}<input type="number" id="vx-s" min="0" max="${duration}" value="${expCfg.start}"></label><label class="v2-num">${_t('End (s)')}<input type="number" id="vx-e" min="1" max="${duration}" value="${expCfg.end}"></label></div>` : '') +
        `<div class="v2-selrow"><span>${_t('Audio Bitrate')}</span><select id="vx-ak"><option value="96"${expCfg.aKbps === 96 ? ' selected' : ''}>96 kbps (leve)</option><option value="128"${expCfg.aKbps === 128 ? ' selected' : ''}>128 kbps</option><option value="192"${expCfg.aKbps === 192 ? ' selected' : ''}>192 kbps</option><option value="256"${expCfg.aKbps === 256 ? ' selected' : ''}>256 kbps</option></select></div>` +
        `<div class="v2-exinfo">${ew}×${eh} · ${expCfg.fps} FPS · ${expCfg.vMbps} Mbps${estMb ? ` · ~${estMb} MB` : ''}</div>` +
        `<div class="v2-prog"><div id="vx-bar" style="width:${hasLast ? 100 : 0}%"></div></div>` +
        `<div class="v2-exstat" id="vx-stat">${_esc(lastText)}</div>` +
        `<div class="v2-mfoot">` +
          (hasLast ? `<button type="button" class="v2-btn" id="vx-resave">${ic('download')}<span>${_t('Save / Share again')}</span></button>` : '') +
          `<button type="button" class="v2-btn" id="vx-close">${_t(exporting ? 'Cancel' : 'Close')}</button>` +
          `<button type="button" class="v2-primary" id="vx-go"${exporting ? ' disabled' : ''}>${_t('Start Export')}</button>` +
        `</div>` +
      `</div>`;
    md.querySelector('#vx-fmt').onchange = e => { expCfg.format = e.target.value; renderExportModal(); };
    md.querySelector('#vx-res').onchange = e => { expCfg.res = e.target.value; expCfg.vMbps = getAutoBitrateMbps(expCfg.res, expCfg.fps, expCfg.quality); renderExportModal(); };
    md.querySelector('#vx-q').onchange = e => { expCfg.quality = e.target.value; expCfg.vMbps = getAutoBitrateMbps(expCfg.res, expCfg.fps, expCfg.quality); renderExportModal(); };
    md.querySelector('#vx-fps').onchange = e => { expCfg.fps = +e.target.value; expCfg.vMbps = getAutoBitrateMbps(expCfg.res, expCfg.fps, expCfg.quality); renderExportModal(); };
    md.querySelector('#vx-rng').onchange = e => { expCfg.range = e.target.value; renderExportModal(); };
    md.querySelector('#vx-ak').onchange = e => { expCfg.aKbps = +e.target.value; renderExportModal(); };
    const vs = md.querySelector('#vx-s'), ve = md.querySelector('#vx-e');
    if (vs) vs.onchange = () => { expCfg.start = clamp(+vs.value || 0, 0, duration - 1); renderExportModal(); };
    if (ve) ve.onchange = () => { expCfg.end = clamp(+ve.value || duration, expCfg.start + 0.5, duration); renderExportModal(); };
    const rs = md.querySelector('#vx-resave');
    if (rs) rs.onclick = async () => {
      if (!lastExported || !lastExported.blob) return;
      const saved = await X().saveBlob(lastExported.blob, lastExported.filename, lastExported.kind);
      Object.assign(lastExported, saved || {});
      const stEl = md.querySelector('#vx-stat');
      if (stEl) stEl.textContent = `${formatExportDest(saved, lastExported.filename)} (${(lastExported.blob.size / (1024 * 1024)).toFixed(2)} MB)`;
      toastMsg(_t('Saved!'));
    };
    md.querySelector('#vx-close').onclick = () => { if (exporting) exportAbort = true; else { exportModalOpen = false; md.classList.add('off'); } };
    md.querySelector('#vx-go').onclick = runExport;
    md.onclick = e => { if (e.target === md && !exporting) { exportModalOpen = false; md.classList.add('off'); } };
  }

  async function runExport() {
    if (exporting) return;
    stopPlayback(); exporting = true; exportAbort = false;
    if (window.TFLoad) window.TFLoad.begin(expCfg.format === 'gif' ? 'export_frames' : 'export_video');
    let expOk = false;
    const bar = modal.querySelector('#vx-bar'), stat = modal.querySelector('#vx-stat');
    const go = modal.querySelector('#vx-go'), cl = modal.querySelector('#vx-close');
    if (go) go.disabled = true; if (cl) cl.textContent = _t('Cancel');
    const startSec = expCfg.range === 'custom' ? clamp(expCfg.start, 0, Math.max(0, duration - 0.5)) : 0;
    const endSec = expCfg.range === '15s' ? Math.min(duration, 15) : (expCfg.range === 'custom' ? clamp(expCfg.end, startSec + 0.5, duration) : duration);
    const baseName = (state.name || 'editor').replace(/[^\w-]+/g, '_');
    const projName = state.name || 'Video';
    const th = makeThumb();
    let unsubPhrase = null;
    let lastPct = 0, lastExtra = '';
    const syncExportVideos = async t => {
      for (const ly of (state.layers || [])) {
        if (ly && ly.type === 'video' && ly.on) await renderer.cache.seekVideoAsync(ly, t, duration);
      }
    };
    const updateStat = (pct, phase, extra = '') => {
      lastPct = clamp(pct, 0, 100);
      lastExtra = extra;
      if (bar) bar.style.width = `${lastPct}%`;
      if (stat) stat.textContent = `${lastPct}% · ${phase}${extra ? ` · ${extra}` : ''}`;
    };
    const curAbby = () => (window.TFLoad && typeof window.TFLoad.currentPhrase === 'function' ? window.TFLoad.currentPhrase() : _t('Rendering'));
    if ((expCfg.format === 'gif' || expCfg.format === 'mp4' || expCfg.format === 'webm' || !expCfg.format) && window.TFLoad && typeof window.TFLoad.onPhrase === 'function') {
      unsubPhrase = window.TFLoad.onPhrase(ph => {
        if (stat && lastPct < 100) stat.textContent = `${lastPct}% · ${ph}${lastExtra ? ` · ${lastExtra}` : ''}`;
      });
    }
    const registerMovie = async (filename, fmt, blob, durSec, fpsVal, frames, w, h) => {
      if (typeof window.movPut !== 'function' || !blob) return;
      try {
        await window.movPut({ name: projName, filename, fmt, blob, durSec, fps: fpsVal, frames, W: w, H: h, th });
        if (typeof window.renderHub === 'function') window.renderHub();
      } catch (_) {}
    };
    try {
      expCfg.vMbps = getAutoBitrateMbps(expCfg.res, expCfg.fps, expCfg.quality);
      if (expCfg.format === 'png') {
        await syncExportVideos(curSec);
        const [rw, rh] = getExportRes(expCfg.res);
        const cv = document.createElement('canvas'); cv.width = rw; cv.height = rh;
        renderer.render(cv.getContext('2d', { alpha: false }) || cv.getContext('2d'), rw, rh, curSec, state, { isExport: true, duration });
        const blob = await new Promise(res => cv.toBlob(res, 'image/png'));
        cv.width = 0; cv.height = 0;
        const fn = `${baseName}.png`;
        if (blob) {
          const saved = await X().saveBlob(blob, fn, 'PNG');
          lastExported = Object.assign({ blob, filename: fn, kind: 'PNG' }, saved || {});
          await registerMovie(fn, 'PNG', blob, 0, 1, 1, rw, rh);
          updateStat(100, formatExportDest(saved, fn));
        }
      } else if (expCfg.format === 'mp3') {
        updateStat(5, _t('Mixing Audio'));
        const mixed = await audio.renderMixedBuffer(state.audioTracks, startSec, endSec, 44100);
        if (!mixed) { toastMsg(_t('No audio tracks')); throw new Error('NO_AUDIO'); }
        const blob = await X().encodeMp3(mixed, 0, mixed.duration, expCfg.aKbps, p => updateStat(p, 'MP3'), () => exportAbort);
        if (blob && !exportAbort) {
          const fn = `${baseName}.mp3`;
          const saved = await X().saveBlob(blob, fn, 'MP3');
          lastExported = Object.assign({ blob, filename: fn, kind: 'MP3' }, saved || {});
          updateStat(100, formatExportDest(saved, fn));
        }
      } else if (expCfg.format === 'gif') {
        const gEnd = Math.min(endSec, startSec + 10);
        const [rw, rh] = getExportRes('720');
        const gw = expCfg.res === '480' ? 320 : 420, gh = Math.max(120, Math.round((gw * rh) / rw) & ~1);
        const blob = await X().encodeGifStream({
          prepareFrame: syncExportVideos,
          renderFrame: (ctx, w, h, t) => renderer.render(ctx, w, h, t, state, { isExport: true, duration }),
          width: gw, height: gh, startSec, endSec: gEnd, fps: 10,
          onProgress: p => updateStat(p.pct, curAbby()),
          isAborted: () => exportAbort,
        });
        if (unsubPhrase) { unsubPhrase(); unsubPhrase = null; }
        if (blob && !exportAbort) {
          const fn = `${baseName}.gif`;
          const saved = await X().saveBlob(blob, fn, 'GIF');
          lastExported = Object.assign({ blob, filename: fn, kind: 'GIF' }, saved || {});
          await registerMovie(fn, 'GIF', blob, Math.round((gEnd - startSec) * 10) / 10, 10, Math.round((gEnd - startSec) * 10), gw, gh);
          updateStat(100, formatExportDest(saved, fn));
        }
      } else {
        updateStat(2, curAbby());
        const hasAudio = (state.audioTracks || []).length > 0;
        const mixed = hasAudio ? await audio.renderMixedBuffer(state.audioTracks, startSec, endSec, 44100) : null;
        const [rw, rh] = getExportRes(expCfg.res);
        const off = document.createElement('canvas');
        const res = await X().exportVideoStream({
          canvas: off,
          prepareFrame: syncExportVideos,
          onVideoPlayStart: t0 => {
            for (const ly of (state.layers || [])) {
              if (ly && ly.type === 'video' && ly.on) renderer.cache.syncVideoElement(ly, t0, duration, true);
            }
          },
          onVideoStop: () => renderer.cache.pauseAllVideos(),
          renderFrame: (ctx, w, h, t) => renderer.render(ctx, w, h, t, state, { isExport: true, duration }),
          width: rw, height: rh, startSec, endSec, fps: expCfg.fps,
          videoBitsPerSecond: expCfg.vMbps * 1000000, audioBitsPerSecond: expCfg.aKbps * 1000,
          preferFormat: expCfg.format, mixedAudioBuffer: mixed,
          onProgress: p => updateStat(p.pct, p.phase === 'fixing' ? _t("Packing your video! Okay, you can brag a little!") : curAbby(), p.phase === 'fixing' ? '' : `${_t('Elapsed')} ${fmtTime(p.elapsed)} · ${_t('Remaining')} ${fmtTime(p.eta)}`),
          isAborted: () => exportAbort,
        });
        if (unsubPhrase) { unsubPhrase(); unsubPhrase = null; }
        if (res && res.blob && !exportAbort) {
          const fmt = res.ext.toUpperCase();
          const fn = `${baseName}.${res.ext}`;
          const saved = await X().saveBlob(res.blob, fn, fmt);
          lastExported = Object.assign({ blob: res.blob, filename: fn, kind: fmt }, saved || {});
          const clipDur = Math.round((endSec - startSec) * 10) / 10;
          await registerMovie(fn, fmt, res.blob, clipDur, expCfg.fps, Math.max(1, Math.round(clipDur * expCfg.fps)), rw, rh);
          updateStat(100, `${formatExportDest(saved, fn)} · ${_t('Movies')}`);
        }
      }
      if (!exportAbort) { expOk = true; toastMsg(_t('Done!')); }
    } catch (err) {
      if (stat && err && err.message !== 'NO_AUDIO') stat.textContent = err.message || 'Erro';
    } finally {
      if (unsubPhrase) { unsubPhrase(); unsubPhrase = null; }
      if (window.TFLoad) window.TFLoad.end({ silent: !expOk });
    }
    exporting = false; exportAbort = false;
    renderExportModal();
  }

  function renderAll() {
    syncHeader();
    renderCtxBar();
    if (dockOpen) renderDock();
    if (tlOpen) renderTimeline();
    drawFrame();
  }

  // ---- Public API ----
  async function openProject(opts = {}) {
    ensureEngines(); buildDOM();
    projectHooks = { onSave: opts.onSave || null, onClose: opts.onClose || null };
    activeVisId = opts.id || uid('p');
    histUndo = []; histRedo = []; selLayerId = null; selAudioId = null; ctxTool = null; replaceMode = false; curSec = 0;
    // Spacious auto-fit Visualizer + full Playlist Timeline open by default! Dock closed!
    dockOpen = false; tlOpen = true; dockTall = false;

    let incoming = opts.visState && Array.isArray(opts.visState.layers) ? JSON.parse(JSON.stringify(opts.visState)) : null;
    if (!incoming && !opts.isNew) {
      try {
        const rec = await E().idbGet('autosave', activeVisId);
        if (rec && rec.state && Array.isArray(rec.state.layers)) { incoming = rec.state; toastMsg(_t('Recovered unsaved session')); }
      } catch (_) {}
    }
    if (!incoming) {
      incoming = makeComposition('blank');
      if (opts.name) incoming.name = opts.name;
      if (opts.aspect) incoming.aspect = opts.aspect;
    } else {
      incoming.audioTracks = Array.isArray(incoming.audioTracks) ? incoming.audioTracks : [];
      incoming.markers = Array.isArray(incoming.markers) ? incoming.markers : [];
      incoming.globalEffects = Array.isArray(incoming.globalEffects) ? incoming.globalEffects : [];
      incoming.customFonts = Array.isArray(incoming.customFonts) ? incoming.customFonts : [];
      incoming.layers = incoming.layers.map(l => {
        if (!l.propKf) l.propKf = {};
        if (!Array.isArray(l.audioMaps)) l.audioMaps = [];
        if (!Array.isArray(l.effects)) l.effects = [];
        if (l.scaleX == null) l.scaleX = l.scale ?? 100;
        if (l.scaleY == null) l.scaleY = l.scale ?? 100;
        if (l.type === 'bars' || l.type === 'wave' || l.type === 'radial') {
          const mapKind = l.type === 'bars' ? 'classic_spectrum' : (l.type === 'wave' ? 'waveform_mirror' : 'circular_spectrum');
          return Object.assign(makeBaseLayer('visualizer', { visKind: mapKind }), l, { type: 'visualizer', visKind: l.visKind || mapKind });
        }
        return Object.assign(makeBaseLayer(l.type || 'shape'), l);
      });
    }
    state = incoming;
    if (opts.name) state.name = opts.name;
    if (opts.aspect) state.aspect = opts.aspect;
    // Guarantee an animated scenery layer exists
    getOrCreateBgLayer();

    for (const ly of (state.layers || [])) {
      if (ly && ly.type === 'video' && ly.videoId) await renderer.cache.restoreVideoFromIdb(ly.videoId);
    }
    for (const tr of (state.audioTracks || [])) await audio.restoreTrackFromIdb(tr.id);
    await restoreCustomFonts();
    recomputeDuration();
    isOpen = true;
    document.body.classList.add('vis-open');
    modal.classList.remove('off');
    syncUndoBtns();
    syncLayoutClasses();
    requestAnimationFrame(() => { fitStageCanvas(); renderAll(); fitTimelineZoom(); });
  }

  function open(visId) {
    if (visId === '__new__') { openProject({ isNew: true }); return; }
    const found = loadStore().find(x => x.id === visId);
    openProject({ id: found?.id || visId, name: found?.name, visState: found?.state, aspect: found?.aspect });
  }

  function close() {
    clearTimeout(autosaveTimer);
    stopCtxThumbLoop();
    ctxTool = null;
    isOpen = false; exporting = false; exportAbort = true;
    document.body.classList.remove('vis-open');
    stopPlayback();
    if (renderer) renderer.cache.clearLayerCache();
    if (modal) modal.classList.add('off');
    const cb = projectHooks && projectHooks.onClose;
    projectHooks = null;
    if (typeof cb === 'function') cb();
  }

  function createInitialState(name, aspect, opts = {}) {
    const st = makeComposition('blank');
    if (name) st.name = name;
    if (aspect) st.aspect = aspect;
    if (opts && opts.bgColor) {
      st.bgColor = opts.bgColor;
      const bg = st.layers.find(l => l.type === 'bg');
      if (bg) { bg.mode = 'solid'; bg.c1 = opts.bgColor; bg.c2 = opts.bgColor; bg.bgFx = 'none'; bg.dim = 0; }
    }
    return st;
  }

  let _closingVis = false;
  async function closeWithDoor() {
    if (_closingVis) return;
    _closingVis = true;
    const pFile = ((state && state.name) ? String(state.name).trim().slice(0, 28) : 'video') + '.forgue';
    const door = window.TFDoor
      ? await window.TFDoor.close('Saving project...', pFile)
      : { progress() {}, async open() {} };
    try {
      door.progress(0.4, 'Saving project...', pFile);
      saveCurrent(false);
      door.progress(0.75, 'Loading projects...', 'hub.db');
      close();
      if (window.TFDoor && typeof window.TFDoor.waitHubReady === 'function') await window.TFDoor.waitHubReady();
      await door.open({ label: 'Ready', file: 'hub.db' });
    } catch (_) {
      try { close(); } catch (_) {}
      await door.open({ immediate: true });
    } finally {
      _closingVis = false;
    }
  }

  window.TFVisualizer = {
    open, openProject, importForgeVisProject, packForgeVisState, createInitialState, close, closeWithDoor,
    listSaved: () => loadStore().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)),
    saveCurrent, deleteSaved,
    refreshLang: () => { if (isOpen) renderAll(); },
    isOpen: () => isOpen,
  };
  window.TFEditor = window.TFVisualizer;
})();
