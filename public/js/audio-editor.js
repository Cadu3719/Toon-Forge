/* Toon Forge — Inner Multi-Track Waveform Audio Editor & Synced Web Audio Mixer */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const MAX_AUDIO_BYTES = 40 * 1024 * 1024;
  const MAX_EMBED_BYTES = 18 * 1024 * 1024;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const uid = pfx => `${pfx}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

  const defaultTracks = () => [
    { id: 'at_1', name: 'A1', muted: false, locked: false, vol: 1 },
    { id: 'at_2', name: 'A2', muted: false, locked: false, vol: 1 },
    { id: 'at_3', name: 'A3', muted: false, locked: false, vol: 1 },
    { id: 'at_4', name: 'A4', muted: false, locked: false, vol: 1 },
  ];

  let tracks = defaultTracks();
  let clips = [];
  let masterMuted = false;
  let masterVol = 1;
  let selClipId = null;
  let playSec = 0;
  let pxPerSec = 90;
  let isOpen = false;
  let isPlaying = false;
  let playRaf = 0;
  let playCtxStart = 0;
  let playBaseSec = 0;
  let mounted = false;

  let aHist = [];
  let aRedo = [];

  let actx = null;
  let activeNodes = [];
  const bufCache = new Map(); // assetId -> AudioBuffer
  const memBlobs = new Map(); // fallback if IDB unavailable

  let mediaRec = null;
  let recStream = null;
  let recChunks = [];
  let recStartMs = 0;
  let recTimer = 0;

  function ensureCtx() {
    if (!actx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      actx = new Ctor();
    }
    if (actx.state === 'suspended') actx.resume().catch(() => {});
    return actx;
  }

  // ---- IndexedDB asset helpers ----
  async function idbPutAsset(rec) {
    memBlobs.set(rec.id, rec);
    if (typeof window.__TF_AIO === 'function') {
      try { await window.__TF_AIO('ac', 'readwrite', s => s.put(rec)); } catch (_) {}
    }
  }
  async function idbGetAsset(id) {
    if (memBlobs.has(id)) return memBlobs.get(id);
    if (typeof window.__TF_AIO === 'function') {
      try {
        const rec = await window.__TF_AIO('ac', 'readonly', s => s.get(id));
        if (rec) { memBlobs.set(id, rec); return rec; }
      } catch (_) {}
    }
    return null;
  }

  function computePeaks(audioBuffer, count = 180) {
    const ch = audioBuffer.getChannelData(0);
    const len = ch.length;
    if (!len) return [];
    const block = Math.max(1, Math.floor(len / count));
    const peaks = [];
    let maxV = 0.01;
    for (let i = 0; i < count; i++) {
      const start = i * block;
      const end = Math.min(len, start + block);
      let mx = 0;
      const stride = Math.max(1, Math.floor((end - start) / 48));
      for (let j = start; j < end; j += stride) {
        const v = Math.abs(ch[j]);
        if (v > mx) mx = v;
      }
      peaks.push(mx);
      if (mx > maxV) maxV = mx;
    }
    return peaks.map(v => Math.round((v / maxV) * 100) / 100);
  }

  async function decodeAsset(assetId) {
    if (bufCache.has(assetId)) return bufCache.get(assetId);
    const rec = await idbGetAsset(assetId);
    if (!rec || !rec.blob) return null;
    const c = ensureCtx();
    if (!c) return null;
    try {
      const ab = await rec.blob.arrayBuffer();
      const buf = await c.decodeAudioData(ab.slice(0));
      bufCache.set(assetId, buf);
      return buf;
    } catch (_) {
      return null;
    }
  }

  function totalAnimSec() {
    return Math.max(1, tot() / Math.max(1, fps || 12));
  }
  function timelineDurSec() {
    let end = Math.max(totalAnimSec(), 6);
    clips.forEach(c => {
      const ce = c.start + Math.max(0.05, c.trimOut - c.trimIn);
      if (ce + 2 > end) end = ce + 2;
    });
    return Math.ceil(end);
  }

  function fmtTc(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    const whole = Math.floor(rem);
    const ms = Math.floor((rem - whole) * 1000);
    return `${m}:${String(whole).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
  }
  function fmtRuler(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  // ---- Audio undo/redo ----
  function pushAHist() {
    aHist.push(JSON.stringify({ tracks, clips, selClipId }));
    if (aHist.length > 30) aHist.shift();
    aRedo = [];
    dirty++;
    scheduleSave();
    syncUndoBtns();
  }
  function applyAHist(raw) {
    try {
      const s = JSON.parse(raw);
      tracks = s.tracks || defaultTracks();
      clips = s.clips || [];
      selClipId = s.selClipId || null;
      dirty++;
      scheduleSave();
      renderTimeline();
      syncClipBar();
      syncUndoBtns();
    } catch (_) {}
  }
  function syncUndoBtns() {
    const u = document.getElementById('ae-undo');
    const r = document.getElementById('ae-redo');
    if (u) u.disabled = !aHist.length;
    if (r) r.disabled = !aRedo.length;
  }

  // ---- Scheduled Web Audio Playback & Video Export Mixing ----
  function stopNodes() {
    activeNodes.forEach(n => {
      try { n.stop(); } catch (_) {}
      try { n.disconnect(); } catch (_) {}
    });
    activeNodes = [];
  }

  async function scheduleClips(destNode, ctx, fromSec, maxDurSec) {
    const created = [];
    if (masterMuted || masterVol <= 0.001 || !clips.length) return created;
    const trackMap = new Map(tracks.map(t => [t.id, t]));
    const now = ctx.currentTime + 0.02;

    for (const c of clips) {
      const trk = trackMap.get(c.trackId);
      if (trk && trk.muted) continue;
      const clipDur = Math.max(0.05, c.trimOut - c.trimIn);
      const clipEnd = c.start + clipDur;
      if (!c.loop && clipEnd <= fromSec) continue;
      if (maxDurSec != null && c.start >= fromSec + maxDurSec) continue;

      const buf = await decodeAsset(c.assetId);
      if (!buf) continue;

      const src = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      const baseGain = clamp((c.vol ?? 1) * (trk ? (trk.vol ?? 1) : 1) * masterVol, 0, 2);

      let when = now + Math.max(0, c.start - fromSec);
      let offset = c.trimIn + Math.max(0, fromSec - c.start);
      let dur = Math.max(0.01, clipEnd - Math.max(fromSec, c.start));
      if (maxDurSec != null) {
        dur = Math.min(dur, (fromSec + maxDurSec) - Math.max(fromSec, c.start));
      }

      if (c.loop) {
        src.loop = true;
        src.loopStart = clamp(c.trimIn, 0, Math.max(0.05, buf.duration - 0.05));
        src.loopEnd = clamp(c.trimOut, src.loopStart + 0.05, buf.duration);
        const span = src.loopEnd - src.loopStart;
        if (fromSec > c.start) offset = src.loopStart + ((fromSec - c.start) % span);
        dur = maxDurSec != null ? Math.max(0.05, maxDurSec - Math.max(0, c.start - fromSec)) : Math.max(dur, 120);
      }

      if (offset >= buf.duration) continue;

      // Envelope with fade in / fade out
      const fiS = clamp(c.fadeIn || 0, 0, clipDur * 0.5);
      const foS = clamp(c.fadeOut || 0, 0, clipDur * 0.5);
      const playRelStart = Math.max(0, fromSec - c.start);
      if (fiS > 0.01 && playRelStart < fiS) {
        gain.gain.setValueAtTime(baseGain * (playRelStart / fiS), when);
        gain.gain.linearRampToValueAtTime(baseGain, when + (fiS - playRelStart));
      } else {
        gain.gain.setValueAtTime(baseGain, when);
      }
      if (foS > 0.01 && !c.loop) {
        const foStart = when + Math.max(0, (clipDur - foS) - playRelStart);
        const foEnd = when + Math.max(0.02, clipDur - playRelStart);
        gain.gain.setValueAtTime(baseGain, foStart);
        gain.gain.linearRampToValueAtTime(0.0001, foEnd);
      }

      src.connect(gain).connect(destNode);
      try { src.start(when, offset, dur); } catch (_) {}
      created.push(src);
    }
    return created;
  }

  let analyser = null;
  let fftBins = null;

  function ensureAnalyser(c) {
    if (!c) return null;
    if (!analyser) {
      analyser = c.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.72;
      analyser.connect(c.destination);
      fftBins = new Uint8Array(analyser.frequencyBinCount);
    }
    return analyser;
  }

  async function playFrom(sec, loopDur = null) {
    stopNodes();
    if (!clips.length) return;
    const c = ensureCtx();
    if (!c) return;
    const anNode = ensureAnalyser(c);
    activeNodes = await scheduleClips(anNode || c.destination, c, Math.max(0, sec || 0), loopDur);
  }

  // Deterministic RMS amplitude [0..1] at exact timeline seconds (works for live scrubbing & offline MP4/GIF exports!)
  function getLevelAt(sec) {
    if (masterMuted || masterVol <= 0.001 || !clips.length) return 0;
    const t = Math.max(0, sec || 0);
    const trackMap = new Map(tracks.map(tr => [tr.id, tr]));
    let total = 0;

    for (const c of clips) {
      const trk = trackMap.get(c.trackId);
      if (trk && trk.muted) continue;
      const clipDur = Math.max(0.05, c.trimOut - c.trimIn);
      if (!c.loop && (t < c.start || t > c.start + clipDur)) continue;
      if (c.loop && t < c.start) continue;

      let localRel = t - c.start;
      if (c.loop) localRel = localRel % clipDur;
      const audioPos = c.trimIn + localRel;
      const norm = clamp(audioPos / Math.max(0.05, c.dur || clipDur), 0, 1);

      let amp = 0;
      const buf = bufCache.get(c.assetId);
      if (buf && buf.length) {
        const ch = buf.getChannelData(0);
        const sIdx = Math.floor(clamp(audioPos * buf.sampleRate, 0, buf.length - 1));
        const win = Math.min(256, buf.length - sIdx);
        let sum = 0;
        for (let k = 0; k < win; k++) sum += ch[sIdx + k] * ch[sIdx + k];
        amp = clamp(Math.sqrt(sum / Math.max(1, win)) * 2.4, 0, 1);
      } else if (Array.isArray(c.peaks) && c.peaks.length) {
        const fi = norm * (c.peaks.length - 1);
        const i0 = Math.floor(fi);
        const i1 = Math.min(c.peaks.length - 1, i0 + 1);
        amp = c.peaks[i0] + (c.peaks[i1] - c.peaks[i0]) * (fi - i0);
      }
      const gain = clamp((c.vol ?? 1) * (trk ? (trk.vol ?? 1) : 1) * masterVol, 0, 2);
      total = Math.max(total, clamp(amp * gain, 0, 1));
    }
    return total;
  }

  function getSpectrumAt(sec, count = 24) {
    const out = new Array(count).fill(0);
    if (masterMuted || masterVol <= 0.001) return out;
    const t = Math.max(0, sec || 0);
    const livePlaying = typeof playing !== 'undefined' && playing && analyser && fftBins && activeNodes.length;
    if (livePlaying) {
      analyser.getByteFrequencyData(fftBins);
      const step = Math.max(1, Math.floor(fftBins.length / count));
      let hasSig = false;
      for (let i = 0; i < count; i++) {
        const v = (fftBins[Math.min(fftBins.length - 1, i * step)] || 0) / 255;
        if (v > 0.01) hasSig = true;
        out[i] = v;
      }
      if (hasSig) return out;
    }

    // Deterministic audio-driven spectrum curve from clip waveform RMS + harmonic band envelope (exact in exports)
    const lvl = getLevelAt(t);
    if (lvl <= 0.005) return out;
    const trackMap = new Map(tracks.map(tr => [tr.id, tr]));
    let rawSample = 0;
    for (const c of clips) {
      const trk = trackMap.get(c.trackId);
      if (trk && trk.muted) continue;
      const buf = bufCache.get(c.assetId);
      if (buf && t >= c.start) {
        const clipDur = Math.max(0.05, c.trimOut - c.trimIn);
        const rel = c.loop ? ((t - c.start) % clipDur) : (t - c.start);
        if (c.loop || rel <= clipDur) {
          const ap = c.trimIn + rel;
          const idx = Math.floor(clamp(ap * buf.sampleRate, 0, buf.length - 1));
          rawSample = buf.getChannelData(0)[idx] || 0;
          break;
        }
      }
    }
    for (let i = 0; i < count; i++) {
      const fNorm = i / Math.max(1, count - 1);
      const tilt = 1.05 - fNorm * 0.58;
      const wave = 0.65 + 0.35 * Math.sin(t * (9 + i * 2.1) + rawSample * 6.0 + i * 0.8);
      out[i] = clamp(lvl * tilt * wave, 0, 1);
    }
    return out;
  }

  function stop() {
    stopNodes();
    if (isPlaying) {
      isPlaying = false;
      cancelAnimationFrame(playRaf);
      playRaf = 0;
      syncPlayBtn();
    }
  }

  async function attachToStream(mediaStream, startSec, durSec) {
    if (!clips.length || masterMuted) return () => {};
    const c = ensureCtx();
    if (!c || typeof c.createMediaStreamDestination !== 'function') return () => {};
    try {
      const dest = c.createMediaStreamDestination();
      const nodes = await scheduleClips(dest, c, startSec || 0, durSec || totalAnimSec());
      dest.stream.getAudioTracks().forEach(trk => mediaStream.addTrack(trk));
      return () => {
        nodes.forEach(n => { try { n.stop(); } catch (_) {} try { n.disconnect(); } catch (_) {} });
        dest.stream.getAudioTracks().forEach(trk => trk.stop());
      };
    } catch (_) {
      return () => {};
    }
  }

  // ---- Import & Microphone Recording ----
  async function addBlobAsClip(blob, name, atSec = playSec, trackId = null) {
    const assetId = uid('as');
    let dur = 2;
    let peaks = [];
    const c = ensureCtx();
    if (c) {
      try {
        const ab = await blob.arrayBuffer();
        const buf = await c.decodeAudioData(ab.slice(0));
        bufCache.set(assetId, buf);
        dur = Math.max(0.1, buf.duration);
        peaks = computePeaks(buf, Math.min(320, Math.max(60, Math.round(dur * 24))));
      } catch (_) {}
    }
    const cleanName = String(name || 'Audio').replace(/\.[^.]+$/, '').trim().slice(0, 60) || 'Audio';
    await idbPutAsset({ id: assetId, name: cleanName, mime: blob.type || 'audio/mpeg', blob, dur, peaks, createdAt: Date.now() });
    const targetTrack = trackId || (tracks.find(t => !t.locked) || tracks[0]).id;
    pushAHist();
    const clip = {
      id: uid('cl'),
      assetId,
      trackId: targetTrack,
      name: cleanName,
      start: Math.max(0, Math.round(atSec * 100) / 100),
      dur,
      trimIn: 0,
      trimOut: dur,
      vol: 1,
      fadeIn: 0,
      fadeOut: 0,
      loop: false,
      peaks,
    };
    clips.push(clip);
    selClipId = clip.id;
    renderTimeline();
    syncClipBar();
    updateStageBadge();
    toast('Audio clip added');
  }

  async function toggleRecord() {
    const btn = document.getElementById('ae-rec');
    if (mediaRec && mediaRec.state === 'recording') {
      mediaRec.stop();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      return toast('Microphone recording is not supported on this device');
    }
    try {
      const nb = window.ToonForgeNative;
      if (nb && typeof nb.hasMicPermission === 'function' && !nb.hasMicPermission()) {
        if (typeof nb.requestPermissions === 'function') nb.requestPermissions(false);
        await new Promise(r => setTimeout(r, 450));
      }
      recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(m => MediaRecorder.isTypeSupported(m)) || '';
      mediaRec = mime ? new MediaRecorder(recStream, { mimeType: mime }) : new MediaRecorder(recStream);
      recChunks = [];
      mediaRec.ondataavailable = e => { if (e.data && e.data.size) recChunks.push(e.data); };
      mediaRec.onstop = async () => {
        clearInterval(recTimer); recTimer = 0;
        if (btn) { btn.classList.remove('recording'); btn.innerHTML = icHTML('mic'); }
        const recLbl = document.getElementById('ae-rec-t');
        if (recLbl) recLbl.textContent = '';
        if (recStream) { recStream.getTracks().forEach(t => t.stop()); recStream = null; }
        const blob = new Blob(recChunks, { type: mediaRec.mimeType || 'audio/webm' });
        mediaRec = null;
        if (blob.size > 100) {
          await addBlobAsClip(blob, _t('Recording') + ' ' + (clips.length + 1), playSec);
        }
      };
      recStartMs = Date.now();
      mediaRec.start();
      if (btn) { btn.classList.add('recording'); btn.innerHTML = icHTML('pause'); }
      const recLbl = document.getElementById('ae-rec-t');
      recTimer = setInterval(() => {
        if (recLbl) recLbl.textContent = fmtRuler((Date.now() - recStartMs) / 1000);
      }, 250);
    } catch (_) {
      toast('Microphone permission denied or unavailable');
    }
  }

  // ---- Inner Editor UI ----
  function ensureMounted() {
    const host = document.getElementById('auded');
    if (!host || mounted) return host;
    mounted = true;
    host.innerHTML =
      `<div class="ae-shell">` +
        `<header class="ae-top">` +
          `<button type="button" class="ibtn" id="ae-close" aria-label="${esc(_t('Close audio editor'))}" data-ic="caretdown"></button>` +
          `<div class="ae-top-r">` +
            `<button type="button" class="ibtn" id="ae-undo" aria-label="${esc(_t('Undo'))}" data-ic="undo" disabled></button>` +
            `<button type="button" class="ibtn" id="ae-redo" aria-label="${esc(_t('Redo'))}" data-ic="redo" disabled></button>` +
            `<button type="button" class="ibtn" id="ae-exp" aria-label="${esc(_t('Export'))}" data-ic="up"></button>` +
          `</div>` +
        `</header>` +
        `<div class="ae-stage">` +
          `<canvas id="ae-pv" width="480" height="270"></canvas>` +
          `<div class="ae-tc" id="ae-tc">0:00.000</div>` +
        `</div>` +
        `<div class="ae-trans">` +
          `<div class="ae-tr-l">` +
            `<button type="button" class="ibtn sm" id="ae-mute" aria-label="${esc(_t('Mute all'))}" data-ic="volume"></button>` +
            `<button type="button" class="ibtn sm" id="ae-zm" aria-label="${esc(_t('Zoom out'))}">−</button>` +
            `<button type="button" class="ibtn sm" id="ae-zp" aria-label="${esc(_t('Zoom in'))}">+</button>` +
          `</div>` +
          `<div class="ae-tr-m">` +
            `<button type="button" class="trans-btn" id="ae-prev" aria-label="${esc(_t('Previous frame'))}" data-ic="prevf"></button>` +
            `<button type="button" class="trans-btn play-main" id="ae-play" aria-label="${esc(_t('Play or pause'))}" data-ic="play"></button>` +
            `<button type="button" class="trans-btn" id="ae-next" aria-label="${esc(_t('Next frame'))}" data-ic="nextf"></button>` +
          `</div>` +
          `<div class="ae-tr-r">` +
            `<span class="ae-rec-t" id="ae-rec-t"></span>` +
            `<button type="button" class="ibtn sm" id="ae-rec" aria-label="${esc(_t('Record audio'))}" title="${esc(_t('Record microphone'))}" data-ic="mic"></button>` +
            `<button type="button" class="btn-primary ae-add-btn" id="ae-add" aria-label="${esc(_t('Add audio'))}" title="${esc(_t('Import audio'))}" data-ic="plus"></button>` +
          `</div>` +
        `</div>` +
        `<div class="ae-clipbar off" id="ae-clipbar"></div>` +
        `<div class="ae-tl-wrap" id="ae-tl-wrap">` +
          `<div class="ae-heads" id="ae-heads"></div>` +
          `<div class="ae-scroll" id="ae-scroll"><div class="ae-lanes" id="ae-lanes"></div></div>` +
        `</div>` +
        `<div class="ae-frames" id="ae-frames"></div>` +
      `</div>`;

    renderIcons(host);

    document.getElementById('ae-close').onclick = close;
    document.getElementById('ae-undo').onclick = () => {
      if (!aHist.length) return;
      aRedo.push(JSON.stringify({ tracks, clips, selClipId }));
      applyAHist(aHist.pop());
    };
    document.getElementById('ae-redo').onclick = () => {
      if (!aRedo.length) return;
      aHist.push(JSON.stringify({ tracks, clips, selClipId }));
      applyAHist(aRedo.pop());
    };
    document.getElementById('ae-exp').onclick = () => { close(); if (typeof window.openExport === 'function') window.openExport(); };
    document.getElementById('ae-mute').onclick = () => {
      masterMuted = !masterMuted;
      const b = document.getElementById('ae-mute');
      b.dataset.ic = masterMuted ? 'musicoff' : 'volume';
      b.innerHTML = icHTML(masterMuted ? 'musicoff' : 'volume');
      b.classList.toggle('on', masterMuted);
      if (masterMuted) stopNodes();
      else if (isPlaying) playFrom(playSec);
    };
    document.getElementById('ae-zm').onclick = () => { pxPerSec = clamp(pxPerSec - 20, 30, 260); renderTimeline(); };
    document.getElementById('ae-zp').onclick = () => { pxPerSec = clamp(pxPerSec + 20, 30, 260); renderTimeline(); };
    document.getElementById('ae-prev').onclick = () => {
      stop();
      playSec = Math.max(0, playSec - 1 / Math.max(1, fps || 12));
      syncPlayheadUI();
    };
    document.getElementById('ae-next').onclick = () => {
      stop();
      playSec = Math.min(timelineDurSec(), playSec + 1 / Math.max(1, fps || 12));
      syncPlayheadUI();
    };
    document.getElementById('ae-play').onclick = toggleEditorPlay;
    document.getElementById('ae-rec').onclick = toggleRecord;
    document.getElementById('ae-add').onclick = () => document.getElementById('audfi')?.click();

    bindTimelineInteractions();
    return host;
  }

  function syncPlayBtn() {
    const b = document.getElementById('ae-play');
    if (!b) return;
    b.dataset.ic = isPlaying ? 'pause' : 'play';
    b.innerHTML = icHTML(isPlaying ? 'pause' : 'play');
    b.classList.toggle('on', isPlaying);
  }

  async function toggleEditorPlay() {
    if (isPlaying) { stop(); return; }
    const c = ensureCtx();
    isPlaying = true;
    playBaseSec = playSec;
    playCtxStart = c ? c.currentTime : performance.now() / 1000;
    syncPlayBtn();
    await playFrom(playSec);
    const loopEnd = Math.max(totalAnimSec(), timelineDurSec() - 1);
    const step = () => {
      if (!isPlaying) return;
      const now = c ? c.currentTime : performance.now() / 1000;
      playSec = playBaseSec + (now - playCtxStart);
      if (playSec >= loopEnd) {
        playSec = 0;
        playBaseSec = 0;
        playCtxStart = now;
        playFrom(0);
      }
      syncPlayheadUI();
      playRaf = requestAnimationFrame(step);
    };
    playRaf = requestAnimationFrame(step);
  }

  function renderPreview() {
    const pv = document.getElementById('ae-pv');
    if (!pv || !W || !H) return;
    const maxW = 480, maxH = 220;
    const k = Math.min(maxW / W, maxH / H, 1);
    const pw = Math.max(64, Math.round(W * k)), ph = Math.max(48, Math.round(H * k));
    if (pv.width !== pw || pv.height !== ph) { pv.width = pw; pv.height = ph; }
    const g = pv.getContext('2d');
    const tick = Math.min(Math.max(0, tot() - 1), Math.floor(playSec * Math.max(1, fps || 12)));
    const prevBK = BK;
    BK = { m: new DOMMatrix().scale(pw / W, ph / H), w: pw, h: ph };
    try {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, pw, ph);
      render(g, tick, cfg.bgt ? 0 : 2);
    } finally {
      BK = prevBK;
    }
    const tc = document.getElementById('ae-tc');
    if (tc) tc.textContent = fmtTc(playSec);
  }

  let _scrubRaf = 0;
  let _lastScrubAudioAt = 0;
  let _scrubSrcs = [];

  function stopScrubAudio() {
    _scrubSrcs.forEach(s => { try { s.stop(); } catch (_) {} });
    _scrubSrcs = [];
  }

  function scrubAudioSlice(sec) {
    const now = performance.now();
    if (now - _lastScrubAudioAt < 65) return;
    _lastScrubAudioAt = now;
    try {
      const ctx = ensureAudioCtx();
      if (!ctx || ctx.state === 'suspended') return;
      stopScrubAudio();
      const t0 = ctx.currentTime;
      clips.forEach(c => {
        const trk = tracks.find(t => t.id === c.trackId);
        if (trk && trk.muted) return;
        const len = Math.max(0.05, c.trimOut - c.trimIn);
        if (sec < c.start || sec > c.start + len) return;
        const buf = assets.get(c.assetId)?.buffer;
        if (!buf) return;
        const offset = clamp(c.trimIn + (sec - c.start), 0, Math.max(0, buf.duration - 0.05));
        const dur = Math.min(0.075, Math.max(0.02, buf.duration - offset));
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const g = ctx.createGain();
        const vol = clamp((c.vol ?? 1) * (trk?.vol ?? 1) * 0.55, 0, 1);
        g.gain.setValueAtTime(0.001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        src.connect(g);
        g.connect(ctx.destination);
        src.start(t0, offset, dur);
        _scrubSrcs.push(src);
      });
    } catch (_) {}
  }

  function syncPlayheadUI(fast = false) {
    const ph = document.getElementById('ae-ph');
    if (ph) ph.style.left = Math.round(playSec * pxPerSec) + 'px';
    const tc = document.getElementById('ae-tc');
    if (tc) tc.textContent = fmtTc(playSec);
    const updateRest = () => {
      _scrubRaf = 0;
      renderPreview();
      const tick = Math.floor(playSec * Math.max(1, fps || 12));
      const fr = Math.max(0, Math.min(frames - 1, fi(tick)));
      const frBox = document.getElementById('ae-frames');
      if (frBox) {
        frBox.querySelectorAll('.ae-fc.on').forEach(el => el.classList.remove('on'));
        const c = frBox.querySelector(`.ae-fc[data-af="${fr}"]`);
        if (c) {
          c.classList.add('on');
          const l = c.offsetLeft, r = l + c.offsetWidth;
          if (l < frBox.scrollLeft || r > frBox.scrollLeft + frBox.clientWidth) {
            frBox.scrollLeft = Math.max(0, l - frBox.clientWidth / 2 + c.offsetWidth / 2);
          }
        }
      }
    };
    if (fast) {
      if (!_scrubRaf) _scrubRaf = requestAnimationFrame(updateRest);
    } else {
      updateRest();
    }
  }

  function drawClipWave(canvas, clip) {
    const w = canvas.width, h = canvas.height;
    const g = canvas.getContext('2d');
    g.clearRect(0, 0, w, h);
    const peaks = clip.peaks && clip.peaks.length ? clip.peaks : [];
    const col = getComputedStyle(document.documentElement).getPropertyValue('--c1').trim() || '#ff4d6d';
    g.fillStyle = col;
    if (!peaks.length) {
      g.fillRect(0, h / 2 - 1, w, 2);
      return;
    }
    const startU = clamp(clip.trimIn / Math.max(0.05, clip.dur), 0, 1);
    const endU = clamp(clip.trimOut / Math.max(0.05, clip.dur), startU + 0.01, 1);
    const bars = Math.max(8, Math.floor(w / 3));
    const mid = h / 2;
    for (let i = 0; i < bars; i++) {
      const u = startU + (i / bars) * (endU - startU);
      const pi = Math.min(peaks.length - 1, Math.floor(u * peaks.length));
      const bh = Math.max(2, peaks[pi] * (h - 6));
      g.fillRect(i * 3, mid - bh / 2, 2, bh);
    }
  }

  function renderFrameStrip() {
    const box = document.getElementById('ae-frames');
    if (!box) return;
    const parts = [];
    for (let i = 0; i < frames; i++) {
      parts.push(`<button type="button" class="ae-fc" data-af="${i}"><canvas width="88" height="50" data-afc="${i}"></canvas><span>${i + 1}</span></button>`);
    }
    box.innerHTML = parts.join('');
    box.onclick = e => {
      const b = e.target.closest('[data-af]');
      if (!b) return;
      stop();
      const fr = +b.dataset.af;
      playSec = ts(fr) / Math.max(1, fps || 12);
      syncPlayheadUI();
    };
    const prevBK = BK;
    for (let i = 0; i < Math.min(frames, 60); i++) {
      const c = box.querySelector(`canvas[data-afc="${i}"]`);
      if (!c) continue;
      const g = c.getContext('2d');
      BK = { m: new DOMMatrix().scale(c.width / Math.max(1, W), c.height / Math.max(1, H)), w: c.width, h: c.height };
      try { g.clearRect(0, 0, c.width, c.height); render(g, ts(i), cfg.bgt ? 0 : 2); } catch (_) {}
    }
    BK = prevBK;
  }

  function renderTimeline() {
    const heads = document.getElementById('ae-heads');
    const lanes = document.getElementById('ae-lanes');
    if (!heads || !lanes) return;
    const dur = timelineDurSec();
    const totalW = Math.max(480, Math.round(dur * pxPerSec) + 120);
    const animEndX = Math.round(totalAnimSec() * pxPerSec);

    heads.innerHTML =
      `<div class="ae-rh-sp"></div>` +
      tracks.map(t =>
        `<div class="ae-th" data-tid="${esc(t.id)}">` +
          `<button type="button" class="ae-tb${t.muted ? ' on' : ''}" data-ta="mute" aria-label="${esc(_t('Mute track'))}" data-ic="${t.muted ? 'musicoff' : 'volume'}"></button>` +
          `<button type="button" class="ae-tb${t.locked ? ' on' : ''}" data-ta="lock" aria-label="${esc(_t('Lock track'))}" data-ic="${t.locked ? 'lock' : 'unlock'}"></button>` +
        `</div>`
      ).join('') +
      (tracks.length < 12 ? `<button type="button" class="ae-add-trk" id="ae-add-trk" title="${esc(_t('Add track'))}">+ ${esc(_t('Track'))}</button>` : '');

    let ruler = `<div class="ae-ruler" id="ae-ruler" style="width:${totalW}px">`;
    const stepSec = pxPerSec < 50 ? 2 : 1;
    for (let s = 0; s <= dur; s += stepSec) {
      ruler += `<span class="ae-tick" style="left:${Math.round(s * pxPerSec)}px">${fmtRuler(s)}</span>`;
    }
    ruler += `<span class="ae-endmark" style="left:${animEndX}px" title="${esc(_t('Animation end'))}"></span></div>`;

    const laneHtml = tracks.map(t => {
      const tClips = clips.filter(c => c.trackId === t.id);
      return `<div class="ae-lane${t.muted ? ' muted' : ''}${t.locked ? ' locked' : ''}" data-lane="${esc(t.id)}" style="width:${totalW}px">` +
        tClips.map(c => {
          const left = Math.round(c.start * pxPerSec);
          const cw = Math.max(20, Math.round(Math.max(0.05, c.trimOut - c.trimIn) * pxPerSec));
          const on = c.id === selClipId;
          return `<div class="ae-clip${on ? ' on' : ''}" data-cid="${esc(c.id)}" style="left:${left}px;width:${cw}px">` +
            `<canvas class="ae-wave" width="${Math.min(1200, Math.max(40, cw))}" height="38" data-wc="${esc(c.id)}"></canvas>` +
            `<span class="ae-cname">${esc(c.name)}${c.loop ? ' ↻' : ''}</span>` +
            `<i class="ae-grip l" data-trim="l" aria-hidden="true"></i>` +
            `<i class="ae-grip r" data-trim="r" aria-hidden="true"></i>` +
          `</div>`;
        }).join('') +
      `</div>`;
    }).join('');

    lanes.style.width = totalW + 'px';
    lanes.innerHTML =
      ruler +
      laneHtml +
      `<div class="ae-ph" id="ae-ph" style="left:${Math.round(playSec * pxPerSec)}px"><div class="ae-ph-head" id="ae-ph-head" aria-label="${esc(_t('Playhead'))}"></div></div>`;
    renderIcons(heads);

    lanes.querySelectorAll('canvas[data-wc]').forEach(cvEl => {
      const c = clips.find(x => x.id === cvEl.dataset.wc);
      if (c) drawClipWave(cvEl, c);
    });

    heads.onclick = e => {
      const btn = e.target.closest('[data-ta]');
      const row = e.target.closest('[data-tid]');
      if (btn && row) {
        const t = tracks.find(x => x.id === row.dataset.tid);
        if (!t) return;
        pushAHist();
        if (btn.dataset.ta === 'mute') t.muted = !t.muted;
        else if (btn.dataset.ta === 'lock') t.locked = !t.locked;
        renderTimeline();
        if (isPlaying) playFrom(playSec);
        return;
      }
      if (e.target.closest('#ae-add-trk') && tracks.length < 12) {
        pushAHist();
        tracks.push({ id: uid('at'), name: 'A' + (tracks.length + 1), muted: false, locked: false, vol: 1 });
        renderTimeline();
      }
    };
  }

  function syncClipBar() {
    const bar = document.getElementById('ae-clipbar');
    if (!bar) return;
    const c = clips.find(x => x.id === selClipId);
    bar.classList.toggle('off', !c);
    if (!c) { bar.innerHTML = ''; return; }
    bar.innerHTML =
      `<button type="button" class="fbtn" data-ca="split"><span data-ic="split"></span>${esc(_t('Split'))}</button>` +
      `<button type="button" class="fbtn" data-ca="dup">${esc(_t('Duplicate'))}</button>` +
      `<button type="button" class="fbtn${c.loop ? ' on' : ''}" data-ca="loop">${esc(_t('Loop'))}</button>` +
      `<label class="dsub-rng"><span>${esc(_t('Vol'))}</span><input type="range" id="ae-cvol" min="0" max="150" value="${Math.round((c.vol ?? 1) * 100)}"><b>${Math.round((c.vol ?? 1) * 100)}%</b></label>` +
      `<label class="dsub-rng"><span>${esc(_t('Fade'))}</span><input type="range" id="ae-cfade" min="0" max="3" step="0.1" value="${(c.fadeIn || 0).toFixed(1)}"><b>${(c.fadeIn || 0).toFixed(1)}s</b></label>` +
      `<button type="button" class="fbtn danger-txt" data-ca="del">${esc(_t('Delete'))}</button>`;
    renderIcons(bar);

    bar.onclick = e => {
      const b = e.target.closest('[data-ca]');
      if (!b) return;
      const a = b.dataset.ca;
      const trk = tracks.find(t => t.id === c.trackId);
      if (trk && trk.locked && a !== 'dup') return toast('Track is locked');
      if (a === 'split') {
        const rel = playSec - c.start;
        const len = c.trimOut - c.trimIn;
        if (rel <= 0.08 || rel >= len - 0.08) return toast('Move playhead inside the clip to split');
        pushAHist();
        const right = { ...c, id: uid('cl'), start: c.start + rel, trimIn: c.trimIn + rel };
        c.trimOut = c.trimIn + rel;
        clips.push(right);
        selClipId = right.id;
        renderTimeline(); syncClipBar();
      } else if (a === 'dup') {
        pushAHist();
        const copy = { ...c, id: uid('cl'), start: c.start + (c.trimOut - c.trimIn) + 0.1 };
        clips.push(copy);
        selClipId = copy.id;
        renderTimeline(); syncClipBar();
      } else if (a === 'loop') {
        pushAHist();
        c.loop = !c.loop;
        renderTimeline(); syncClipBar();
      } else if (a === 'del') {
        pushAHist();
        clips = clips.filter(x => x.id !== c.id);
        selClipId = null;
        renderTimeline(); syncClipBar();
        updateStageBadge();
      }
    };
    const cvInp = document.getElementById('ae-cvol');
    if (cvInp) {
      cvInp.onpointerdown = () => pushAHist();
      cvInp.oninput = e => { c.vol = clamp(+e.target.value / 100, 0, 1.5); e.target.nextElementSibling.textContent = e.target.value + '%'; };
    }
    const cfInp = document.getElementById('ae-cfade');
    if (cfInp) {
      cfInp.onpointerdown = () => pushAHist();
      cfInp.oninput = e => { const v = clamp(+e.target.value, 0, 3); c.fadeIn = v; c.fadeOut = v; e.target.nextElementSibling.textContent = v.toFixed(1) + 's'; };
    }
  }

  function bindTimelineInteractions() {
    const scroll = document.getElementById('ae-scroll');
    const heads = document.getElementById('ae-heads');
    if (!scroll) return;
    scroll.addEventListener('scroll', () => { if (heads) heads.scrollTop = scroll.scrollTop; });

    let dg = null;
    const secAtX = clientX => {
      const lanes = document.getElementById('ae-lanes');
      const r = lanes.getBoundingClientRect();
      return Math.max(0, (clientX - r.left) / pxPerSec);
    };

    const autoEdgeScroll = clientX => {
      const sr = scroll.getBoundingClientRect();
      if (clientX < sr.left + 32) scroll.scrollLeft = Math.max(0, scroll.scrollLeft - 14);
      else if (clientX > sr.right - 32) scroll.scrollLeft += 14;
    };

    scroll.addEventListener('pointerdown', e => {
      // Top priority: Playhead knob (#ae-ph-head) or Ruler (#ae-ruler) always scrubs immediately!
      if (e.target.closest('#ae-ph-head') || e.target.closest('#ae-ruler')) {
        e.preventDefault();
        stop();
        playSec = secAtX(e.clientX);
        syncPlayheadUI(false);
        scrubAudioSlice(playSec);
        dg = { mode: 'scrub', pid: e.pointerId };
        try { scroll.setPointerCapture(e.pointerId); } catch (_) {}
        return;
      }

      const grip = e.target.closest('.ae-grip[data-trim]');
      const clipEl = e.target.closest('.ae-clip[data-cid]');
      if (clipEl) {
        const c = clips.find(x => x.id === clipEl.dataset.cid);
        if (!c) return;
        selClipId = c.id;
        syncClipBar();
        scroll.querySelectorAll('.ae-clip.on').forEach(el => el.classList.remove('on'));
        clipEl.classList.add('on');
        const trk = tracks.find(t => t.id === c.trackId);
        if (trk && trk.locked) return;
        stop();
        dg = {
          mode: grip ? ('trim_' + grip.dataset.trim) : 'move',
          pid: e.pointerId,
          clip: c,
          el: clipEl,
          sx: e.clientX,
          sy: e.clientY,
          origStart: c.start,
          origIn: c.trimIn,
          origOut: c.trimOut,
          origTrack: c.trackId,
          pushed: false,
        };
        try { scroll.setPointerCapture(e.pointerId); } catch (_) {}
        return;
      }
      if (e.target.closest('.ae-lane')) {
        e.preventDefault();
        stop();
        if (selClipId) {
          selClipId = null;
          syncClipBar();
          scroll.querySelectorAll('.ae-clip.on').forEach(el => el.classList.remove('on'));
        }
        playSec = secAtX(e.clientX);
        syncPlayheadUI(false);
        scrubAudioSlice(playSec);
        dg = { mode: 'scrub', pid: e.pointerId };
        try { scroll.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    scroll.addEventListener('pointermove', e => {
      if (!dg || e.pointerId !== dg.pid) return;
      if (dg.mode === 'scrub') {
        e.preventDefault();
        autoEdgeScroll(e.clientX);
        playSec = secAtX(e.clientX);
        syncPlayheadUI(true);
        scrubAudioSlice(playSec);
        return;
      }
      const dxSec = (e.clientX - dg.sx) / pxPerSec;
      if (!dg.pushed && Math.abs(e.clientX - dg.sx) > 4) {
        pushAHist();
        dg.pushed = true;
      }
      const c = dg.clip;
      if (dg.mode === 'move') {
        c.start = Math.max(0, Math.round((dg.origStart + dxSec) * 100) / 100);
        dg.el.style.left = Math.round(c.start * pxPerSec) + 'px';
        const laneEl = document.elementsFromPoint(e.clientX, e.clientY).find(el => el.classList && el.classList.contains('ae-lane'));
        if (laneEl && laneEl.dataset.lane && laneEl.dataset.lane !== c.trackId) {
          const nt = tracks.find(t => t.id === laneEl.dataset.lane);
          if (nt && !nt.locked) {
            c.trackId = nt.id;
            laneEl.appendChild(dg.el);
          }
        }
      } else if (dg.mode === 'trim_l') {
        const delta = clamp(dxSec, -dg.origIn, dg.origOut - dg.origIn - 0.1);
        c.trimIn = dg.origIn + delta;
        c.start = Math.max(0, dg.origStart + delta);
        const cw = Math.max(20, Math.round((c.trimOut - c.trimIn) * pxPerSec));
        dg.el.style.left = Math.round(c.start * pxPerSec) + 'px';
        dg.el.style.width = cw + 'px';
      } else if (dg.mode === 'trim_r') {
        c.trimOut = clamp(dg.origOut + dxSec, dg.origIn + 0.1, c.dur);
        const cw = Math.max(20, Math.round((c.trimOut - c.trimIn) * pxPerSec));
        dg.el.style.width = cw + 'px';
      }
    });

    const end = e => {
      if (!dg || e.pointerId !== dg.pid) return;
      const d = dg; dg = null;
      if (d.mode === 'scrub') {
        stopScrubAudio();
        syncPlayheadUI(false);
      } else if (d.pushed) {
        renderTimeline();
      }
    };
    scroll.addEventListener('pointerup', end);
    scroll.addEventListener('pointercancel', end);
  }

  function updateStageBadge() {
    const b = document.getElementById('baud');
    if (b) b.classList.toggle('on', clips.length > 0);
  }

  // ---- Project Serialization (.forge & IndexedDB) ----
  function getProjectMeta() {
    return {
      audioTracks: JSON.parse(JSON.stringify(tracks)),
      audioClips: JSON.parse(JSON.stringify(clips)),
    };
  }

  async function exportProjectAssets() {
    const out = {};
    const ids = [...new Set(clips.map(c => c.assetId).filter(Boolean))];
    let total = 0;
    for (const id of ids) {
      const rec = await idbGetAsset(id);
      if (!rec || !rec.blob || rec.blob.size > MAX_EMBED_BYTES) continue;
      if (total + rec.blob.size > MAX_EMBED_BYTES * 1.4) continue;
      try {
        const dataUrl = await new Promise((ok, no) => {
          const r = new FileReader();
          r.onload = () => ok(String(r.result || ''));
          r.onerror = () => no(r.error);
          r.readAsDataURL(rec.blob);
        });
        if (!window.TFStorage || window.TFStorage.isSafeAudioDataUrl(dataUrl)) {
          out[id] = dataUrl;
          total += rec.blob.size;
        }
      } catch (_) {}
    }
    return out;
  }

  async function loadProjectData(o) {
    stop();
    aHist = []; aRedo = []; selClipId = null;
    tracks = Array.isArray(o && o.audioTracks) && o.audioTracks.length ? JSON.parse(JSON.stringify(o.audioTracks)) : defaultTracks();
    clips = Array.isArray(o && o.audioClips) ? JSON.parse(JSON.stringify(o.audioClips)) : [];
    if (o && o.audioAssets && typeof o.audioAssets === 'object') {
      for (const [id, dataUrl] of Object.entries(o.audioAssets)) {
        if (window.TFStorage && !window.TFStorage.isSafeAudioDataUrl(dataUrl)) continue;
        try {
          const res = await fetch(dataUrl);
          const blob = await res.blob();
          await idbPutAsset({ id, name: 'Audio', mime: blob.type || 'audio/mpeg', blob, createdAt: Date.now() });
        } catch (_) {}
      }
    }
    updateStageBadge();
    if (isOpen) { renderTimeline(); syncClipBar(); renderFrameStrip(); renderPreview(); }
  }

  function reset() {
    stop();
    tracks = defaultTracks();
    clips = [];
    selClipId = null;
    aHist = []; aRedo = [];
    playSec = 0;
    updateStageBadge();
  }

  function open() {
    stopPlay();
    const host = ensureMounted();
    if (!host) return;
    isOpen = true;
    playSec = t0() / Math.max(1, fps || 12);
    host.classList.remove('off');
    syncUndoBtns();
    renderTimeline();
    syncClipBar();
    renderFrameStrip();
    syncPlayheadUI();
  }

  function close() {
    stop();
    if (mediaRec && mediaRec.state === 'recording') mediaRec.stop();
    isOpen = false;
    const host = document.getElementById('auded');
    if (host) host.classList.add('off');
  }

  // Bind hidden audio file input & stage trigger
  const audFi = document.getElementById('audfi');
  if (audFi) {
    audFi.onchange = async e => {
      const files = [...(e.target.files || [])];
      e.target.value = '';
      for (const f of files) {
        if (f.size > MAX_AUDIO_BYTES) { toast('File exceeds 40 MB limit'); continue; }
        await addBlobAsClip(f, f.name, playSec);
      }
    };
  }
  const audBtn = document.getElementById('baud');
  if (audBtn) audBtn.onclick = open;

  window.__TF_AUDIO = {
    get openState() { return isOpen; },
    open,
    close,
    getProjectMeta,
    exportProjectAssets,
    loadProjectData,
    reset,
    playFrom,
    stop,
    attachToStream,
    getLevelAt,
    getSpectrumAt,
    getTimelineClips: () => {
      const trackMap = new Map(tracks.map(tr => [tr.id, tr]));
      return clips.map(c => {
        const trk = trackMap.get(c.trackId);
        return {
          id: c.id,
          name: c.name || 'Audio',
          start: c.start || 0,
          trimIn: c.trimIn || 0,
          trimOut: c.trimOut > (c.trimIn || 0) ? c.trimOut : (c.dur || 2),
          dur: c.dur || 2,
          peaks: Array.isArray(c.peaks) ? c.peaks : [],
          muted: !!(masterMuted || (trk && trk.muted)),
        };
      });
    },
    hasClips: () => clips.length > 0,
    refreshLang: () => { if (isOpen) { renderTimeline(); syncClipBar(); } },
  };
})();
