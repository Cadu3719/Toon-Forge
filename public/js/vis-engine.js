/* Toon Forge — Visualizer Core Engine: IndexedDB Store, Multi-Track Audio, Automation (Keyframes + Custom Bezier + Audio Mapping), Hierarchical Cached Renderer */
(() => {
  'use strict';

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const uid = p => `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const CAT = () => window.TFVisCatalog;

  // =========================================================================
  // 1. IndexedDB Asset & Crash-Recovery Autosave Store
  // =========================================================================
  const DB_NAME = 'tf_vis_studio_db';
  const DB_VER = 1;
  let _dbPromise = null;

  function openDB() {
    if (_dbPromise) return _dbPromise;
    _dbPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { resolve(null); return; }
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('assets')) db.createObjectStore('assets', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('autosave')) db.createObjectStore('autosave', { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    return _dbPromise;
  }

  async function idbPut(store, rec) {
    const db = await openDB();
    if (!db) return false;
    return new Promise(res => {
      try {
        const tx = db.transaction(store, 'readwrite');
        tx.objectStore(store).put(rec);
        tx.oncomplete = () => res(true);
        tx.onerror = () => res(false);
      } catch (_) { res(false); }
    });
  }

  async function idbGet(store, id) {
    const db = await openDB();
    if (!db) return null;
    return new Promise(res => {
      try {
        const tx = db.transaction(store, 'readonly');
        const r = tx.objectStore(store).get(id);
        r.onsuccess = () => res(r.result || null);
        r.onerror = () => res(null);
      } catch (_) { res(null); }
    });
  }

  async function idbDel(store, id) {
    const db = await openDB();
    if (!db) return;
    try {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(id);
    } catch (_) {}
  }

  // =========================================================================
  // 2. Easing & Custom Cubic-Bezier Solver
  // =========================================================================
  function solveCubicBezier(u, x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const sx = t => ((ax * t + bx) * t + cx) * t;
    const sy = t => ((ay * t + by) * t + cy) * t;
    const dx = t => (3 * ax * t + 2 * bx) * t + cx;
    let t = clamp(u, 0, 1);
    for (let i = 0; i < 6; i++) {
      const err = sx(t) - u;
      if (Math.abs(err) < 0.0005) break;
      const d = dx(t);
      if (Math.abs(d) < 0.0001) break;
      t = clamp(t - err / d, 0, 1);
    }
    return sy(t);
  }

  function applyEase(t, name = 'smooth', cp = null) {
    const u = clamp(t, 0, 1);
    if (name === 'hold') return u >= 1 ? 1 : 0;
    if (name === 'linear') return u;
    if (name === 'easeIn') return u * u * u;
    if (name === 'easeOut') return 1 - Math.pow(1 - u, 3);
    if (name === 'easeInOut' || name === 'smooth') return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    if (name === 'back') { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); }
    if (name === 'bounce') {
      const n1 = 7.5625, d1 = 2.75;
      if (u < 1 / d1) return n1 * u * u;
      if (u < 2 / d1) { const k = u - 1.5 / d1; return n1 * k * k + 0.75; }
      if (u < 2.5 / d1) { const k = u - 2.25 / d1; return n1 * k * k + 0.9375; }
      const k = u - 2.625 / d1; return n1 * k * k + 0.984375;
    }
    if (name === 'custom' && Array.isArray(cp) && cp.length === 4) {
      return solveCubicBezier(u, clamp(cp[0], 0, 1), clamp(cp[1], -0.5, 1.5), clamp(cp[2], 0, 1), clamp(cp[3], -0.5, 1.5));
    }
    return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  }

  // Evaluate a single scalar keyframe lane [{t, v, ease, cp}]
  function evalPropLane(lane, baseVal, sec) {
    if (!Array.isArray(lane) || !lane.length) return baseVal;
    const sorted = lane.slice().sort((a, b) => a.t - b.t);
    if (sec <= sorted[0].t) return sorted[0].v;
    if (sec >= sorted[sorted.length - 1].t) return sorted[sorted.length - 1].v;
    for (let i = 0; i < sorted.length - 1; i++) {
      const a = sorted[i], b = sorted[i + 1];
      if (sec >= a.t && sec <= b.t) {
        const span = Math.max(0.0001, b.t - a.t);
        const u = applyEase((sec - a.t) / span, a.ease || 'smooth', a.cp);
        return a.v + (b.v - a.v) * u;
      }
    }
    return baseVal;
  }

  function applyCurve(x, curve) {
    const u = clamp(x, 0, 1);
    if (curve === 'exp') return u * u;
    if (curve === 'log') return Math.sqrt(u);
    if (curve === 'step') return u > 0.5 ? 1 : 0;
    if (curve === 'smooth') return u * u * (3 - 2 * u);
    return u;
  }

  // =========================================================================
  // 3. Multi-Track Synchronized Audio Engine
  //    Precomputes downsampled waveform + energy envelope ONCE per track.
  // =========================================================================
  const ANALYSIS_FPS = 30;
  const BANDS_COUNT = 64;
  const WAVE_LEN = 128;

  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.masterAnalyser = null;
      this.buffers = new Map();       // trackId -> AudioBuffer
      this.analyses = new Map();      // trackId -> { peaks, fps, bass, mid, high, rms, frames }
      this.activeNodes = new Map();   // trackId -> { src, gain, pan, analyser, fft, time }
      this.smoothMap = new Map();     // mapId -> lastSmoothedVal
      this.masterFft = null;
      this.masterTime = null;
      this.isPlaying = false;
      this.startWall = 0;
      this.startOffset = 0;
      this.peakHold = new Map();      // layerId -> Float32Array(64)
      this.lastPeakSec = 0;
      this._bPool = [new Float32Array(BANDS_COUNT), new Float32Array(BANDS_COUNT), new Float32Array(BANDS_COUNT), new Float32Array(BANDS_COUNT)];
      this._wPool = [new Float32Array(WAVE_LEN), new Float32Array(WAVE_LEN), new Float32Array(WAVE_LEN), new Float32Array(WAVE_LEN)];
      this._poolIdx = 0;
    }

    ensureCtx() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
        this.masterGain = this.ctx.createGain();
        this.masterAnalyser = this.ctx.createAnalyser();
        this.masterAnalyser.fftSize = 256;
        this.masterAnalyser.smoothingTimeConstant = 0.72;
        this.masterGain.connect(this.masterAnalyser);
        this.masterAnalyser.connect(this.ctx.destination);
        this.masterFft = new Uint8Array(this.masterAnalyser.frequencyBinCount);
        this.masterTime = new Uint8Array(this.masterAnalyser.fftSize);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    }

    // Precompute fast waveform peaks + 30fps bass/mid/high/rms energy arrays (1x on load!)
    analyzeBuffer(buf) {
      const sr = buf.sampleRate || 44100;
      const ch = buf.getChannelData(0);
      const dur = Math.max(0.1, buf.duration || (ch.length / sr));
      const peakBins = 420;
      const pStep = Math.max(1, Math.floor(ch.length / peakBins));
      const peaks = new Float32Array(peakBins);
      for (let i = 0; i < peakBins; i++) {
        let mx = 0;
        const off = i * pStep;
        const stride = Math.max(1, Math.floor(pStep / 20));
        for (let j = 0; j < pStep && off + j < ch.length; j += stride) {
          const v = Math.abs(ch[off + j]);
          if (v > mx) mx = v;
        }
        peaks[i] = mx;
      }

      // 30fps energy envelope separated into low/mid/high via simple 1-pole filters
      const frames = Math.max(1, Math.ceil(dur * ANALYSIS_FPS));
      const hop = Math.max(1, Math.floor(sr / ANALYSIS_FPS));
      const bass = new Float32Array(frames);
      const mid = new Float32Array(frames);
      const high = new Float32Array(frames);
      const rms = new Float32Array(frames);
      const aLo = (1 / sr) / ((1 / (2 * Math.PI * 165)) + 1 / sr);
      const aHi = (1 / sr) / ((1 / (2 * Math.PI * 2200)) + 1 / sr);
      let lpLo = 0, lpHi = 0;
      for (let f = 0; f < frames; f++) {
        const s0 = f * hop;
        const s1 = Math.min(ch.length, s0 + hop);
        const step = Math.max(1, Math.floor((s1 - s0) / 160));
        let sumR = 0, sumB = 0, sumM = 0, sumH = 0, cnt = 0;
        for (let i = s0; i < s1; i += step) {
          const x = ch[i] || 0;
          lpLo += aLo * (x - lpLo);
          lpHi += aHi * (x - lpHi);
          const b = lpLo;
          const h = x - lpHi;
          const m = lpHi - lpLo;
          sumR += x * x; sumB += b * b; sumM += m * m; sumH += h * h;
          cnt++;
        }
        if (cnt > 0) {
          rms[f] = clamp(Math.sqrt(sumR / cnt) * 2.8, 0, 1);
          bass[f] = clamp(Math.sqrt(sumB / cnt) * 3.8, 0, 1);
          mid[f] = clamp(Math.sqrt(sumM / cnt) * 4.4, 0, 1);
          high[f] = clamp(Math.sqrt(sumH / cnt) * 5.6, 0, 1);
        }
      }
      return { peaks, fps: ANALYSIS_FPS, bass, mid, high, rms, frames, duration: dur };
    }

    detectBpm(buf) {
      if (!buf) return 126;
      try {
        const ch = buf.getChannelData(0);
        const sr = buf.sampleRate || 44100;
        const rc = 1 / (2 * Math.PI * 160);
        const alpha = (1 / sr) / (rc + 1 / sr);
        const win = Math.max(256, Math.floor(sr * 0.02));
        const startOffset = ch.length > sr * 50 ? Math.floor(sr * 8) : 0;
        const endOffset = Math.min(ch.length, startOffset + Math.floor(sr * 42));
        const env = [];
        let lp = 0;
        for (let i = startOffset; i < endOffset - win; i += win) {
          let sum = 0, cnt = 0;
          for (let j = 0; j < win; j += 4) { lp += alpha * (ch[i + j] - lp); sum += lp * lp; cnt++; }
          env.push(Math.sqrt(sum / Math.max(1, cnt)));
        }
        if (env.length < 40) return 126;
        const onset = new Float32Array(env.length);
        let maxO = 0;
        for (let i = 1; i < env.length; i++) {
          const d = Math.max(0, env[i] - env[i - 1] * 0.88);
          onset[i] = d; if (d > maxO) maxO = d;
        }
        if (maxO > 1e-4) for (let i = 0; i < onset.length; i++) onset[i] /= maxO;
        const hopSec = win / sr;
        let bestBpm = 126, bestScore = -1;
        for (let bpm = 70; bpm <= 186; bpm++) {
          const l1 = Math.round((60 / bpm) / hopSec);
          const l2 = l1 * 2, l4 = l1 * 4;
          let sc = 0, cnt = 0;
          for (let i = 0; i + l2 < onset.length; i++) {
            sc += onset[i] * (onset[i + l1] + onset[i + l2] * 0.7 + (i + l4 < onset.length ? onset[i + l4] * 0.4 : 0));
            cnt++;
          }
          if (cnt > 0) {
            const total = (sc / cnt) * (1 - Math.abs(bpm - 126) / 480);
            if (total > bestScore) { bestScore = total; bestBpm = bpm; }
          }
        }
        return clamp(Math.round(bestBpm), 40, 240);
      } catch (_) { return 126; }
    }

    async loadBufferFromBytes(trackId, arrayBuffer, name = 'Audio', mime = 'audio/mp4', persistToIdb = true) {
      const ctx = this.ensureCtx();
      if (!ctx) throw new Error('AudioContext unavailable');
      const buf = await ctx.decodeAudioData(arrayBuffer.slice(0));
      const analysis = this.analyzeBuffer(buf);
      this.buffers.set(trackId, buf);
      this.analyses.set(trackId, analysis);
      if (persistToIdb) {
        await idbPut('assets', { id: `aud_${trackId}`, type: 'audio', name, mime, data: arrayBuffer });
      }
      return { duration: buf.duration, bpm: this.detectBpm(buf), analysis };
    }

    async loadTrackFile(trackId, file, persistToIdb = true) {
      const arr = await file.arrayBuffer();
      return this.loadBufferFromBytes(trackId, arr, file.name, file.type || 'audio/mpeg', persistToIdb);
    }

    async restoreTrackFromIdb(trackId) {
      if (this.buffers.has(trackId)) return this.analyses.get(trackId) || null;
      const rec = await idbGet('assets', `aud_${trackId}`);
      if (!rec || !rec.data) return null;
      const ctx = this.ensureCtx();
      if (!ctx) return null;
      try {
        const buf = await ctx.decodeAudioData(rec.data.slice(0));
        const analysis = this.analyzeBuffer(buf);
        this.buffers.set(trackId, buf);
        this.analyses.set(trackId, analysis);
        return analysis;
      } catch (_) { return null; }
    }

    removeTrack(trackId) {
      this.stopTrackNode(trackId);
      this.buffers.delete(trackId);
      this.analyses.delete(trackId);
      idbDel('assets', `aud_${trackId}`);
    }

    stopTrackNode(trackId) {
      const node = this.activeNodes.get(trackId);
      if (!node) return;
      try { node.src.onended = null; node.src.stop(); } catch (_) {}
      try { (node.cleanup || []).forEach(n => { try { n.disconnect(); } catch (_) {} }); } catch (_) {}
      try { node.src.disconnect(); node.gain.disconnect(); node.pan.disconnect(); node.analyser.disconnect(); } catch (_) {}
      this.activeNodes.delete(trackId);
    }

    stop() {
      this.isPlaying = false;
      for (const id of Array.from(this.activeNodes.keys())) this.stopTrackNode(id);
    }

    hasSolo(tracks) {
      return (tracks || []).some(t => t.solo);
    }

    buildVoiceFxChain(ctx, tr, headNode, tailNode) {
      const fx = tr.voiceFx || 'none';
      const cleanup = [];
      if (!fx || fx === 'none' || fx === 'deep' || fx === 'chipmunk') {
        headNode.connect(tailNode);
        return cleanup;
      }
      if (fx === 'radio') {
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 540;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1350; bp.Q.value = 1.1;
        const ws = ctx.createWaveShaper();
        const curve = new Float32Array(256);
        for (let i = 0; i < 256; i++) { const x = (i * 2) / 256 - 1; curve[i] = Math.tanh(x * 3.2); }
        ws.curve = curve;
        headNode.connect(hp); hp.connect(bp); bp.connect(ws); ws.connect(tailNode);
        cleanup.push(hp, bp, ws);
      } else if (fx === 'robot') {
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 880; bp.Q.value = 2.4;
        const d1 = ctx.createDelay(); d1.delayTime.value = 0.018;
        const fb = ctx.createGain(); fb.gain.value = 0.65;
        headNode.connect(bp); bp.connect(d1); d1.connect(fb); fb.connect(d1);
        bp.connect(tailNode); d1.connect(tailNode);
        cleanup.push(bp, d1, fb);
      } else if (fx === 'echo' || fx === 'stadium') {
        const dly = ctx.createDelay(); dly.delayTime.value = fx === 'stadium' ? 0.24 : 0.34;
        const fb = ctx.createGain(); fb.gain.value = fx === 'stadium' ? 0.42 : 0.32;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = fx === 'stadium' ? 2600 : 3800;
        const wet = ctx.createGain(); wet.gain.value = fx === 'stadium' ? 0.55 : 0.44;
        headNode.connect(tailNode);
        headNode.connect(dly); dly.connect(lp); lp.connect(fb); fb.connect(dly);
        lp.connect(wet); wet.connect(tailNode);
        cleanup.push(dly, fb, lp, wet);
      } else {
        headNode.connect(tailNode);
      }
      return cleanup;
    }

    getTrackRate(tr) {
      const spd = clamp(tr.speed == null ? 1 : tr.speed, 0.25, 4);
      const vFx = tr.voiceFx || 'none';
      const pitchMul = vFx === 'deep' ? 0.76 : (vFx === 'chipmunk' ? 1.42 : 1.0);
      return clamp(spd * pitchMul, 0.25, 4);
    }

    start(tracks, fromSec) {
      this.stop();
      this.isPlaying = true;
      this.startOffset = fromSec;
      this.startWall = performance.now() - fromSec * 1000;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const soloActive = this.hasSolo(tracks);
      const now = ctx.currentTime;

      for (const tr of (tracks || [])) {
        const buf = this.buffers.get(tr.id);
        if (!buf) continue;
        const muted = tr.mute || (soloActive && !tr.solo);
        const startT = Math.max(0, tr.startT || 0);
        const trimIn = clamp(tr.trimIn || 0, 0, Math.max(0, buf.duration - 0.05));
        const trimOut = tr.trimOut > trimIn ? Math.min(buf.duration, tr.trimOut) : buf.duration;
        const rate = this.getTrackRate(tr);
        const srcSpan = Math.max(0.05, trimOut - trimIn);
        const clipDur = srcSpan / rate;
        const clipEnd = startT + clipDur;
        if (fromSec >= clipEnd) continue;

        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = rate;
        const gain = ctx.createGain();
        const targetVol = muted ? 0 : clamp((tr.volume ?? 100) / 100, 0, 2);
        const fi = clamp(tr.fadeIn || 0, 0, Math.min(6, clipDur * 0.48));
        const fo = clamp(tr.fadeOut || 0, 0, Math.min(6, clipDur * 0.48));
        const pan = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : ctx.createGain();
        if ('pan' in pan) pan.pan.value = clamp((tr.pan || 0) / 100, -1, 1);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        const cleanup = this.buildVoiceFxChain(ctx, tr, src, gain);
        gain.connect(pan);
        pan.connect(analyser);
        analyser.connect(this.masterGain);

        const playPos = Math.max(0, fromSec - startT);
        const whenStart = fromSec < startT ? now + (startT - fromSec) : now;
        const whenEnd = whenStart + Math.max(0.02, clipDur - playPos);
        if (targetVol > 0 && (fi > 0 || fo > 0)) {
          let initG = targetVol;
          if (fi > 0 && playPos < fi) initG = targetVol * (playPos / fi);
          else if (fo > 0 && playPos > clipDur - fo) initG = targetVol * Math.max(0, (clipDur - playPos) / fo);
          gain.gain.setValueAtTime(initG, whenStart);
          if (fi > 0 && playPos < fi) {
            gain.gain.linearRampToValueAtTime(targetVol, whenStart + (fi - playPos));
          }
          if (fo > 0) {
            const fadeOutStartAt = Math.max(whenStart, whenEnd - fo);
            if (fadeOutStartAt > whenStart + 0.005) gain.gain.setValueAtTime(targetVol, fadeOutStartAt);
            gain.gain.linearRampToValueAtTime(0, whenEnd);
          }
        } else {
          gain.gain.value = targetVol;
        }

        if (fromSec < startT) {
          src.start(now + (startT - fromSec), trimIn, srcSpan);
        } else {
          const offset = trimIn + (fromSec - startT) * rate;
          const remainSrc = Math.max(0.02, srcSpan - (fromSec - startT) * rate);
          src.start(now, offset, remainSrc);
        }
        this.activeNodes.set(tr.id, {
          src, gain, pan, analyser, cleanup,
          fft: new Uint8Array(analyser.frequencyBinCount),
          time: new Uint8Array(analyser.fftSize),
        });
      }
    }

    syncLiveParams(tracks) {
      const soloActive = this.hasSolo(tracks);
      for (const tr of (tracks || [])) {
        const node = this.activeNodes.get(tr.id);
        if (!node) continue;
        const muted = tr.mute || (soloActive && !tr.solo);
        node.gain.gain.value = muted ? 0 : clamp((tr.volume ?? 100) / 100, 0, 2);
        if ('pan' in node.pan) node.pan.pan.value = clamp((tr.pan || 0) / 100, -1, 1);
      }
    }

    // Ultra-fast audio sampling: live Analyser when playing, cached 30fps envelope when paused/exporting
    sample(sourceId, sec, state, isExport = false) {
      const bpm = clamp(state.bpm || 126, 40, 240);
      const bSec = sec + (state.beatOffset || 0);
      const beatPos = bSec * (bpm / 60);
      const beatFrac = ((beatPos % 1) + 1) % 1;
      const bpmBeat = Math.pow(1 - beatFrac, 2.5);
      const beatIdx = Math.floor(beatPos);
      const beatMode = state.beatMode || 'hybrid';

      const pSlot = (this._poolIdx = (this._poolIdx + 1) & 3);
      const bands = this._bPool[pSlot];
      const wave = this._wPool[pSlot];
      bands.fill(0);
      wave.fill(0);
      let bass = bpmBeat * 0.72, mid = bpmBeat * 0.45, high = bpmBeat * 0.32, rms = bpmBeat * 0.52;

      const tracks = state.audioTracks || [];
      const hasBuffers = tracks.some(t => this.buffers.has(t.id));

      if (!isExport && this.isPlaying && hasBuffers) {
        let analyser = this.masterAnalyser, fft = this.masterFft, time = this.masterTime;
        if (sourceId && sourceId !== 'master') {
          const nd = this.activeNodes.get(sourceId);
          if (nd) { analyser = nd.analyser; fft = nd.fft; time = nd.time; }
        }
        if (analyser && fft && time) {
          analyser.getByteFrequencyData(fft);
          analyser.getByteTimeDomainData(time);
          let bS = 0, mS = 0, hS = 0, rS = 0;
          for (let i = 0; i < BANDS_COUNT; i++) {
            const idx = Math.min(fft.length - 1, Math.floor(Math.pow(i / BANDS_COUNT, 1.25) * (fft.length * 0.68)));
            const v = fft[idx] / 255;
            bands[i] = v;
            rS += v;
            if (i < 10) bS += v; else if (i < 34) mS += v; else hS += v;
          }
          bass = clamp((bS / 10) * 1.15, 0, 1);
          mid = clamp((mS / 24) * 1.18, 0, 1);
          high = clamp((hS / 30) * 1.3, 0, 1);
          rms = clamp((rS / BANDS_COUNT) * 1.4, 0, 1);
          for (let i = 0; i < WAVE_LEN; i++) {
            wave[i] = (time[Math.floor((i / WAVE_LEN) * time.length)] - 128) / 128;
          }
          const gate = 0.64 + 0.36 * Math.max(bass, rms);
          const beatPulse = beatMode === 'bpm' ? bpmBeat : (beatMode === 'audio' ? clamp(Math.max(bass, rms * 1.1), 0, 1) : clamp(Math.max(bpmBeat * gate, bass * 0.92), 0, 1));
          return { bands, wave, bass, mid, high, rms, peak: Math.max(bass, mid, high), beatPulse, beatIdx };
        }
      }

      // Offline cached envelope path (zero raw buffer scanning during scrub or export!)
      if (hasBuffers) {
        const soloActive = this.hasSolo(tracks);
        const list = sourceId && sourceId !== 'master' ? tracks.filter(t => t.id === sourceId) : tracks;
        let tb = 0, tm = 0, th = 0, tr = 0, activeCnt = 0;
        for (const t of list) {
          if (sourceId === 'master' && (t.mute || (soloActive && !t.solo))) continue;
          const an = this.analyses.get(t.id);
          if (!an) continue;
          const local = sec - (t.startT || 0) + (t.trimIn || 0);
          const clipEnd = (t.trimOut > (t.trimIn || 0)) ? t.trimOut : an.duration;
          if (local < (t.trimIn || 0) || local > clipEnd) continue;
          const fi = clamp(Math.floor(local * an.fps), 0, an.frames - 1);
          const vol = clamp((t.volume ?? 100) / 100, 0, 2);
          tb += an.bass[fi] * vol; tm += an.mid[fi] * vol; th += an.high[fi] * vol; tr += an.rms[fi] * vol;
          activeCnt++;
        }
        if (activeCnt > 0) {
          bass = clamp(tb, 0, 1); mid = clamp(tm, 0, 1); high = clamp(th, 0, 1); rms = clamp(tr, 0, 1);
        } else {
          bass = mid = high = rms = 0;
        }
        for (let i = 0; i < BANDS_COUNT; i++) {
          const f = i / BANDS_COUNT;
          const base = f < 0.2 ? bass : (f < 0.58 ? mid : high);
          const wob = 0.58 + 0.42 * Math.abs(Math.sin(sec * (5 + i * 0.45) + i * 0.8));
          bands[i] = clamp(base * wob, 0.02, 1);
        }
        for (let i = 0; i < WAVE_LEN; i++) {
          const u = i / (WAVE_LEN - 1);
          const env = 0.4 + 0.6 * Math.sin(u * Math.PI);
          wave[i] = (Math.sin(u * 34 + sec * 16) * 0.45 * bass + Math.sin(u * 78 - sec * 24) * 0.35 * mid + Math.cos(u * 120 + sec * 32) * 0.2 * high) * env;
        }
        const gate = 0.64 + 0.36 * Math.max(bass, rms);
        const beatPulse = beatMode === 'bpm' ? bpmBeat : (beatMode === 'audio' ? clamp(bass, 0, 1) : clamp(Math.max(bpmBeat * gate, bass * 0.9), 0, 1));
        return { bands, wave, bass, mid, high, rms, peak: Math.max(bass, mid, high), beatPulse, beatIdx };
      }

      // No audio loaded — crisp animated demo synced to BPM
      for (let i = 0; i < BANDS_COUNT; i++) {
        const f = i / BANDS_COUNT;
        const wv = 0.55 + 0.45 * Math.sin(sec * (4.5 + i * 0.62) + i * 0.9);
        bands[i] = clamp((0.22 + 0.72 * bpmBeat * (0.45 + 0.55 * Math.pow(1 - f, 1.4))) * wv, 0.05, 1);
      }
      for (let i = 0; i < WAVE_LEN; i++) {
        const u = i / (WAVE_LEN - 1);
        const env = 0.35 + 0.65 * Math.sin(u * Math.PI);
        wave[i] = (Math.sin(u * 38 + sec * 18) * 0.48 + Math.sin(u * 88 - sec * 26) * 0.32 + Math.cos(u * 18 + sec * 11) * 0.2) * (0.28 + bpmBeat * 0.62) * env;
      }
      return { bands, wave, bass, mid, high, rms, peak: bass, beatPulse: bpmBeat, beatIdx };
    }

    // Mix all active audio tracks cleanly via OfflineAudioContext for exact MP4/WebM/MP3 export
    async renderMixedBuffer(tracks, startSec = 0, endSec = 10, sampleRate = 44100) {
      const lenSec = Math.max(0.25, endSec - startSec);
      const valid = (tracks || []).filter(t => this.buffers.has(t.id));
      if (!valid.length) return null;
      const soloActive = this.hasSolo(valid);
      const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!OfflineCtx) return this.buffers.get(valid[0].id) || null;
      const oCtx = new OfflineCtx(2, Math.ceil(lenSec * sampleRate), sampleRate);
      for (const tr of valid) {
        if (tr.mute || (soloActive && !tr.solo)) continue;
        const buf = this.buffers.get(tr.id);
        const startT = Math.max(0, tr.startT || 0);
        const trimIn = clamp(tr.trimIn || 0, 0, Math.max(0, buf.duration - 0.05));
        const trimOut = tr.trimOut > trimIn ? Math.min(buf.duration, tr.trimOut) : buf.duration;
        const rate = this.getTrackRate(tr);
        const srcSpan = Math.max(0.05, trimOut - trimIn);
        const clipDur = srcSpan / rate;
        const clipEnd = startT + clipDur;
        if (clipEnd <= startSec || startT >= endSec) continue;

        const src = oCtx.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = rate;
        const gain = oCtx.createGain();
        const targetVol = clamp((tr.volume ?? 100) / 100, 0, 2);
        const fi = clamp(tr.fadeIn || 0, 0, Math.min(6, clipDur * 0.48));
        const fo = clamp(tr.fadeOut || 0, 0, Math.min(6, clipDur * 0.48));
        const pan = typeof oCtx.createStereoPanner === 'function' ? oCtx.createStereoPanner() : oCtx.createGain();
        if ('pan' in pan) pan.pan.value = clamp((tr.pan || 0) / 100, -1, 1);
        this.buildVoiceFxChain(oCtx, tr, src, gain);
        gain.connect(pan); pan.connect(oCtx.destination);

        const relStart = startT - startSec;
        const whenS = Math.max(0, relStart);
        const skipStart = relStart < 0 ? -relStart : 0;
        const playLen = Math.max(0.02, Math.min(clipDur - skipStart, lenSec - whenS));
        if (targetVol > 0 && (fi > 0 || fo > 0)) {
          let initG = targetVol;
          if (fi > 0 && skipStart < fi) initG = targetVol * (skipStart / fi);
          else if (fo > 0 && skipStart > clipDur - fo) initG = targetVol * Math.max(0, (clipDur - skipStart) / fo);
          gain.gain.setValueAtTime(initG, whenS);
          if (fi > 0 && skipStart < fi) {
            gain.gain.linearRampToValueAtTime(targetVol, Math.min(whenS + playLen, whenS + (fi - skipStart)));
          }
          if (fo > 0) {
            const clipEndInMix = whenS + (clipDur - skipStart);
            const fadeOutS = clipEndInMix - fo;
            if (fadeOutS > whenS) gain.gain.setValueAtTime(targetVol, fadeOutS);
            gain.gain.linearRampToValueAtTime(0, clipEndInMix);
          }
        } else {
          gain.gain.value = targetVol;
        }
        if (relStart >= 0) {
          src.start(relStart, trimIn, Math.min(srcSpan, (lenSec - relStart) * rate));
        } else {
          src.start(0, trimIn + skipStart * rate, Math.min(srcSpan - skipStart * rate, lenSec * rate));
        }
      }
      return await oCtx.startRendering();
    }

    updatePeakHold(layerId, bands, sec) {
      let arr = this.peakHold.get(layerId);
      if (!arr) { arr = new Float32Array(64); this.peakHold.set(layerId, arr); }
      const dt = Math.abs(sec - this.lastPeakSec);
      const decay = dt > 0.005 ? Math.min(0.6, dt * 1.35) : 0;
      for (let i = 0; i < 64; i++) {
        if (bands[i] >= arr[i]) arr[i] = bands[i];
        else arr[i] = Math.max(0, arr[i] - decay);
      }
      this.lastPeakSec = sec;
      return arr;
    }
  }

  // =========================================================================
  // 4. LRU Image, Video Pool & Static Layer Cache
  // =========================================================================
  class AssetCache {
    constructor(maxImages = 48, maxLayers = 32) {
      this.imgs = new Map();
      this.videos = new Map(); // videoAssetId -> { el, url, ready, w, h, duration, thumbs: [], bytes }
      this.layers = new Map();
      this.maxImages = maxImages;
      this.maxLayers = maxLayers;
    }

    async loadVideoFile(videoAssetId, file, persistToIdb = true) {
      const bytes = await file.arrayBuffer();
      const blob = new Blob([bytes], { type: file.type || 'video/mp4' });
      const rec = await this._createVideoRec(videoAssetId, blob, bytes);
      if (persistToIdb) {
        await idbPut('assets', { id: `vid_${videoAssetId}`, type: 'video', name: file.name, mime: file.type || 'video/mp4', data: bytes });
      }
      return rec;
    }

    async restoreVideoFromIdb(videoAssetId) {
      if (!videoAssetId) return null;
      if (this.videos.has(videoAssetId)) return this.videos.get(videoAssetId);
      const rec = await idbGet('assets', `vid_${videoAssetId}`);
      if (!rec || !rec.data) return null;
      const blob = new Blob([rec.data], { type: rec.mime || 'video/mp4' });
      return this._createVideoRec(videoAssetId, blob, rec.data);
    }

    async getVideoBytes(videoAssetId) {
      const hit = this.videos.get(videoAssetId);
      if (hit && hit.bytes) return hit.bytes;
      const rec = await idbGet('assets', `vid_${videoAssetId}`);
      return rec ? rec.data : null;
    }

    _createVideoRec(videoAssetId, blob, bytes = null) {
      return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(blob);
        const v = document.createElement('video');
        v.muted = true;
        v.playsInline = true;
        v.preload = 'auto';
        v.crossOrigin = 'anonymous';
        const rec = { el: v, url, ready: false, w: 1280, h: 720, duration: 5, thumbs: [], bytes };
        const onReady = async () => {
          v.removeEventListener('loadeddata', onReady);
          rec.ready = true;
          rec.w = v.videoWidth || 1280;
          rec.h = v.videoHeight || 720;
          rec.duration = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 5;
          this.videos.set(videoAssetId, rec);
          // Generate up to 8 lightweight filmstrip thumbs sequentially in background
          try {
            const tv = document.createElement('video');
            tv.muted = true; tv.playsInline = true; tv.src = url;
            await new Promise(r => { tv.onloadeddata = r; tv.onerror = r; });
            const cv = document.createElement('canvas');
            cv.width = 64; cv.height = 40;
            const c = cv.getContext('2d');
            const cnt = 8;
            for (let i = 0; i < cnt; i++) {
              const targetT = clamp((i + 0.5) / cnt * rec.duration, 0.05, Math.max(0.05, rec.duration - 0.05));
              tv.currentTime = targetT;
              await new Promise(r => { const ok = () => { tv.removeEventListener('seeked', ok); r(); }; tv.addEventListener('seeked', ok); setTimeout(ok, 280); });
              c.drawImage(tv, 0, 0, 64, 40);
              rec.thumbs.push(cv.toDataURL('image/jpeg', 0.58));
            }
            tv.src = '';
          } catch (_) {}
          resolve(rec);
        };
        v.addEventListener('loadeddata', onReady);
        v.addEventListener('error', () => reject(new Error('Invalid video file')));
        v.src = url;
      });
    }

    getVideo(videoAssetId) {
      return videoAssetId ? (this.videos.get(videoAssetId) || null) : null;
    }

    computeVideoSourceTime(ly, timelineSec, dur) {
      const sT = ly.startT || 0;
      const tIn = ly.trimIn || 0;
      const rec = this.getVideo(ly.videoId);
      const vidDur = rec ? rec.duration : (ly.vDuration || 10);
      if (ly.freezeFrameT != null) return clamp(ly.freezeFrameT, 0, Math.max(0.05, vidDur - 0.02));
      const remapped = typeof CAT().evalSpeedRemap === 'function'
        ? CAT().evalSpeedRemap(ly, timelineSec, dur)
        : (Math.max(0, timelineSec - sT) * (ly.speed ?? 1));
      const maxSpan = ly.trimOut > tIn ? ly.trimOut : vidDur;
      if (ly.reverse) {
        return clamp(maxSpan - remapped, tIn, Math.max(tIn, maxSpan - 0.02));
      }
      return clamp(tIn + remapped, 0, Math.max(0.05, vidDur - 0.02));
    }

    syncVideoElement(ly, timelineSec, dur, isPlaying = false) {
      const rec = this.getVideo(ly.videoId);
      if (!rec || !rec.el || !rec.ready) return null;
      const v = rec.el;
      const targetT = this.computeVideoSourceTime(ly, timelineSec, dur);
      const playingForward = isPlaying && !ly.reverse && ly.freezeFrameT == null;
      if (playingForward) {
        const spd = clamp(ly.speed ?? 1, 0.1, 8);
        if (Math.abs((v.playbackRate || 1) - spd) > 0.04) {
          try { v.playbackRate = spd; } catch (_) {}
        }
        if (v.paused) {
          try { v.currentTime = targetT; } catch (_) {}
          v.play().catch(() => {});
        } else if (Math.abs(v.currentTime - targetT) > 0.24) {
          try { v.currentTime = targetT; } catch (_) {}
        }
      } else {
        if (!v.paused) try { v.pause(); } catch (_) {}
        if (Math.abs(v.currentTime - targetT) > 0.03) {
          try { v.currentTime = targetT; } catch (_) {}
        }
      }
      return v;
    }

    async seekVideoAsync(ly, timelineSec, dur) {
      const rec = this.getVideo(ly.videoId);
      if (!rec || !rec.el || !rec.ready) return;
      const v = rec.el;
      if (!v.paused) try { v.pause(); } catch (_) {}
      const targetT = this.computeVideoSourceTime(ly, timelineSec, dur);
      if (Math.abs(v.currentTime - targetT) <= 0.02) return;
      await new Promise(resolve => {
        const done = () => { v.removeEventListener('seeked', done); resolve(); };
        v.addEventListener('seeked', done);
        try { v.currentTime = targetT; } catch (_) { resolve(); }
        setTimeout(done, 160);
      });
    }

    pauseAllVideos() {
      for (const rec of this.videos.values()) {
        if (rec.el && !rec.el.paused) try { rec.el.pause(); } catch (_) {}
      }
    }

    getImg(url, onLoad) {
      if (!url) return null;
      const hit = this.imgs.get(url);
      if (hit) {
        // refresh LRU order
        this.imgs.delete(url);
        this.imgs.set(url, hit);
        return hit.loaded ? (hit.thumb || hit.img) : null;
      }
      const im = new Image();
      const rec = { img: im, thumb: null, loaded: false };
      im.onload = () => {
        rec.loaded = true;
        // Pre-downscale giant images to max 1440px to prevent GPU/RAM spikes
        const maxD = 1440;
        if (Math.max(im.naturalWidth, im.naturalHeight) > maxD) {
          const sc = maxD / Math.max(im.naturalWidth, im.naturalHeight);
          const cv = document.createElement('canvas');
          cv.width = Math.max(1, Math.round(im.naturalWidth * sc));
          cv.height = Math.max(1, Math.round(im.naturalHeight * sc));
          cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
          rec.thumb = cv;
        }
        if (typeof onLoad === 'function') onLoad();
      };
      im.src = url;
      this.imgs.set(url, rec);
      if (this.imgs.size > this.maxImages) {
        const firstKey = this.imgs.keys().next().value;
        this.imgs.delete(firstKey);
      }
      return null;
    }

    releaseUnused(activeUrls) {
      for (const k of Array.from(this.imgs.keys())) {
        if (!activeUrls.has(k)) this.imgs.delete(k);
      }
    }

    clearLayerCache() {
      this.layers.clear();
    }

    clearAll() {
      this.imgs.clear();
      this.pauseAllVideos();
      for (const rec of this.videos.values()) { try { URL.revokeObjectURL(rec.url); } catch (_) {} }
      this.videos.clear();
      this.layers.clear();
    }
  }

  // =========================================================================
  // 5. Layer / Transform / Audio-Mapping Evaluation & Renderer
  // =========================================================================
  function evalLayerState(ly, sec, dur, audioEngine, state, isExport) {
    const au = audioEngine.sample(ly.audioSource || 'master', sec, state, isExport);
    const props = {
      x: ly.x ?? 50,
      y: ly.y ?? 50,
      scaleX: ly.scaleX ?? ly.scale ?? 100,
      scaleY: ly.scaleY ?? ly.scale ?? 100,
      rot: ly.rot ?? 0,
      skewX: ly.skewX ?? 0,
      skewY: ly.skewY ?? 0,
      opacity: ly.opacity ?? 100,
      sens: ly.sens ?? 1.25,
      thickness: ly.thickness ?? 3.5,
      count: ly.count ?? 40,
      size: ly.size ?? 54,
      fxAmount: 1,
    };

    // 1) Keyframe automation lanes (FL Studio style)
    if (ly.propKf && typeof ly.propKf === 'object') {
      for (const [k, lane] of Object.entries(ly.propKf)) {
        if (!Array.isArray(lane) || !lane.length) continue;
        if (k.startsWith('fx:')) {
          props[k] = evalPropLane(lane, props[k] ?? 50, sec);
        } else {
          props[k] = evalPropLane(lane, props[k] ?? 0, sec);
        }
      }
    }
    // Legacy pose keyframe fallback for older saved projects
    if (Array.isArray(ly.kf) && ly.kf.length && (!ly.propKf || !Object.keys(ly.propKf).length)) {
      const sorted = ly.kf.slice().sort((a, b) => a.t - b.t);
      const getLegacy = (k, def) => {
        if (sec <= sorted[0].t) return sorted[0][k] ?? def;
        if (sec >= sorted[sorted.length - 1].t) return sorted[sorted.length - 1][k] ?? def;
        for (let i = 0; i < sorted.length - 1; i++) {
          const a = sorted[i], b = sorted[i + 1];
          if (sec >= a.t && sec <= b.t) {
            const u = applyEase((sec - a.t) / Math.max(0.0001, b.t - a.t), a.ease || 'smooth');
            const av = a[k] ?? def, bv = b[k] ?? av;
            return av + (bv - av) * u;
          }
        }
        return def;
      };
      props.x = getLegacy('x', props.x);
      props.y = getLegacy('y', props.y);
      const sc = getLegacy('scale', props.scaleX);
      props.scaleX = sc; props.scaleY = sc;
      props.rot = getLegacy('rot', props.rot);
      props.opacity = getLegacy('op', props.opacity);
    }

    // 2) Separate Audio Mapping system (combines non-destructively with keyframes!)
    if (Array.isArray(ly.audioMaps) && ly.audioMaps.length) {
      for (const m of ly.audioMaps) {
        if (!m || !m.enabled) continue;
        const mAu = (m.source && m.source !== (ly.audioSource || 'master'))
          ? audioEngine.sample(m.source, sec, state, isExport)
          : au;
        const raw = m.band === 'bass' ? mAu.bass
          : m.band === 'mid' ? mAu.mid
          : m.band === 'high' ? mAu.high
          : m.band === 'rms' ? mAu.rms
          : m.band === 'beat' ? mAu.beatPulse
          : mAu.peak;
        const shaped = applyCurve(raw * (m.sens ?? 1.2), m.curve || 'linear');
        const sm = clamp(m.smooth ?? 0.35, 0, 0.95);
        const prev = audioEngine.smoothMap.get(m.id);
        const val = (prev != null && !isExport) ? prev * sm + shaped * (1 - sm) : shaped;
        audioEngine.smoothMap.set(m.id, val);
        const lo = m.min ?? 0, hi = m.max ?? 100;
        const mapped = lo + (hi - lo) * val;
        if (m.prop === 'scale') {
          if (m.mode === 'replace') { props.scaleX = props.scaleY = mapped; }
          else { props.scaleX = props.scaleX * (mapped / 100); props.scaleY = props.scaleY * (mapped / 100); }
        } else if (m.mode === 'add') {
          props[m.prop] = (props[m.prop] ?? 0) + mapped;
        } else {
          props[m.prop] = mapped;
        }
      }
    }

    // 3) Procedural animation preset overlay (30 real behaviors)
    const animOff = CAT().evalAnimOffset(ly.animPreset, sec, dur, ly.startT || 0, ly.endT || 0, au, ly.animAmt ?? 1.0);
    props.x += animOff.dx;
    props.y += animOff.dy;
    props.scaleX *= animOff.sx;
    props.scaleY *= animOff.sy;
    props.rot += animOff.rot;
    props.opacity = clamp(props.opacity * animOff.op, 0, 100);

    // 4) Per-clip Entrada / Saida / Combinação transitions (CapCut-style smooth intro, outro & combo)
    props._tBlur = 0;
    if (ly.type !== 'bg' && ly.type !== 'boom' && ly.type !== 'flash' && ly.type !== 'screen' && typeof CAT().evalTransition === 'function') {
      const sT = ly.startT || 0;
      const eT = ly.endT > sT ? ly.endT : dur;
      const clipLen = Math.max(0.05, eT - sT);
      const td = clamp(ly.animDur ?? 0.4, 0.05, clipLen * 0.48);
      if (ly.animCombo && ly.animCombo !== 'none' && typeof CAT().evalComboTransition === 'function' && sec >= sT && sec <= eT) {
        const cb = CAT().evalComboTransition(ly.animCombo, (sec - sT) / clipLen);
        props.x += cb.dxPct;
        props.y += cb.dyPct;
        props.scaleX *= cb.sx;
        props.scaleY *= cb.sy;
        props.rot += cb.rotDeg;
        props.skewX += cb.skewX || 0;
        props.opacity = clamp(props.opacity * cb.op, 0, 100);
        props._tBlur = Math.max(props._tBlur, cb.blur || 0);
      }
      if (ly.animIn && ly.animIn !== 'none' && sec >= sT && sec < sT + td) {
        const tr = CAT().evalTransition(ly.animIn, (sec - sT) / td, 'in');
        props.x += tr.dxPct;
        props.y += tr.dyPct;
        props.scaleX *= tr.sx;
        props.scaleY *= tr.sy;
        props.rot += tr.rotDeg;
        props.opacity = clamp(props.opacity * tr.op, 0, 100);
        props._tBlur = Math.max(props._tBlur, tr.blur || 0);
      }
      if (ly.animOut && ly.animOut !== 'none' && sec > eT - td && sec <= eT) {
        const tr = CAT().evalTransition(ly.animOut, (sec - (eT - td)) / td, 'out');
        props.x += tr.dxPct;
        props.y += tr.dyPct;
        props.scaleX *= tr.sx;
        props.scaleY *= tr.sy;
        props.rot += tr.rotDeg;
        props.opacity = clamp(props.opacity * tr.op, 0, 100);
        props._tBlur = Math.max(props._tBlur, tr.blur || 0);
      }
    }

    // 5) Smooth per-clip Fade In / Fade Out dissolve (video, image, text, layers)
    if (ly.type !== 'bg' && ly.type !== 'boom' && ly.type !== 'flash' && ly.type !== 'screen') {
      const fIn = Math.max(0, ly.fadeIn || 0);
      const fOut = Math.max(0, ly.fadeOut || 0);
      if (fIn > 0.01 || fOut > 0.01) {
        const sT = ly.startT || 0;
        const eT = ly.endT > sT ? ly.endT : dur;
        const clipLen = Math.max(0.05, eT - sT);
        const effIn = Math.min(fIn, clipLen * 0.95);
        const effOut = Math.min(fOut, clipLen * 0.95);
        if (effIn > 0.01 && sec >= sT && sec < sT + effIn) {
          props.opacity *= clamp((sec - sT) / effIn, 0, 1);
        }
        if (effOut > 0.01 && sec > eT - effOut && sec <= eT) {
          props.opacity *= clamp((eT - sec) / effOut, 0, 1);
        }
      }
    }

    return { props, au };
  }

  function makeLayerFxList(ly, props, perfMode) {
    if (!Array.isArray(ly.effects) || !ly.effects.length) return [];
    return ly.effects.map(fx => {
      const k = `fx:${fx.id}:amount`;
      if (props[k] != null) return Object.assign({}, fx, { amount: props[k] });
      return fx;
    }).filter(fx => !(perfMode && CAT().EFFECTS.find(e => e.id === fx.id)?.heavy));
  }

  class VisRenderer {
    constructor(audioEngine) {
      this.audio = audioEngine;
      this.cache = new AssetCache();
      this.layerBuf = document.createElement('canvas');
      this.maskBuf = document.createElement('canvas');
      this.lastBoxes = new Map(); // layerId -> { cx, cy, w, h, rot, ax, ay }
    }

    render(c, w, h, sec, state, opts = {}) {
      const isExport = !!opts.isExport;
      const perfMode = !!opts.perfMode && !isExport;
      const showGuides = !!opts.showGuides && !isExport;
      const showGizmo = !!opts.showGizmo && !isExport;
      const selLayerId = opts.selLayerId || null;
      const snapGuides = opts.snapGuides || [];
      const dur = opts.duration || 16;
      const onImgLoad = opts.onImgLoad || null;

      this.lastBoxes.clear();
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, w, h);
      c.fillStyle = state.bgColor || '#0a0b10';
      c.fillRect(0, 0, w, h);

      // Camera subtle zoom / global beat pulse
      const masterAu = this.audio.sample('master', sec, state, isExport);
      const bz = clamp((state.beatZoom || 0) / 220, 0, 0.25) * masterAu.beatPulse;
      if (bz > 0.001) {
        c.translate(w / 2, h / 2);
        c.scale(1 + bz, 1 + bz);
        c.translate(-w / 2, -h / 2);
      }

      const layers = Array.isArray(state.layers) ? state.layers : [];
      const layerById = new Map(layers.map(l => [l.id, l]));
      const usedMaskIds = new Set(layers.map(l => l.maskLayerId).filter(Boolean));
      const rootLayers = layers.filter(l => !l.parentId || !layerById.has(l.parentId));

      const drawNode = (ly, ctx) => {
        if (!ly || !ly.on) return;
        if (usedMaskIds.has(ly.id) && ly.hideAsMask !== false && ly.type !== 'bg') return;
        if ((ly.startT || 0) > 0 && sec < ly.startT) return;
        if ((ly.endT || 0) > 0 && sec > ly.endT) return;

        // Modular Timeline Pass 1: Boom (16-step pure BPM beat pulse + beat flash, zero audio interference!)
        if (ly.type === 'boom') {
          const bpm = clamp(state.bpm || 126, 40, 240);
          const stepsStr = String(ly.steps || '2000200020002000').padEnd(16, '0');
          const relT = Math.max(0, sec - (ly.startT || 0) + (state.beatOffset || 0));
          const stepFloat = relT * bpm / 15;
          const totalIdx = Math.floor(stepFloat);
          let hit = 0;
          for (let k = 0; k < 16; k++) {
            const idx = ((totalIdx - k) % 16 + 16) % 16;
            const v = parseInt(stepsStr[idx] || '0', 10);
            if (v > 0) {
              const ageSteps = stepFloat - (totalIdx - k);
              const tNorm = clamp(ageSteps / 2.8, 0, 1);
              const curveVal = typeof CAT().evalCurve === 'function' ? CAT().evalCurve(ly.ease || [0.16, 1, 0.3, 1], tNorm) : tNorm;
              const decay = clamp(1 - curveVal, 0, 1);
              hit = (v === 2 ? 1 : 0.45) * clamp(ly.force ?? 38, 0, 100) * decay;
              break;
            }
          }
          if (hit > 0.05) {
            if (this.layerBuf.width !== w || this.layerBuf.height !== h) { this.layerBuf.width = w; this.layerBuf.height = h; }
            const lg = this.layerBuf.getContext('2d');
            lg.setTransform(1, 0, 0, 1, 0, 0);
            lg.clearRect(0, 0, w, h);
            lg.drawImage(ctx.canvas, 0, 0);
            const zoom = 1 + hit / 560;
            ctx.save();
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, w, h);
            ctx.translate(w / 2, h / 2);
            ctx.scale(zoom, zoom);
            ctx.drawImage(this.layerBuf, -w / 2, -h / 2);
            ctx.restore();
            if ((ly.flash || 0) > 0) {
              ctx.save();
              ctx.setTransform(1, 0, 0, 1, 0, 0);
              ctx.fillStyle = `rgba(255,255,255,${clamp((hit / 100) * (ly.flash / 100) * 0.72, 0, 0.88).toFixed(3)})`;
              ctx.fillRect(0, 0, w, h);
              ctx.restore();
            }
          }
          return;
        }

        // Modular Timeline Pass 2: Flash / Bloom Drop Clip
        if (ly.type === 'flash') {
          const sT = ly.startT || 0;
          const eT = ly.endT > sT ? ly.endT : dur;
          const u = clamp((sec - sT) / Math.max(0.05, eT - sT), 0, 1);
          const curveVal = typeof CAT().evalCurve === 'function' ? CAT().evalCurve(ly.ease || [0.16, 1, 0.3, 1], u) : u;
          const val = clamp((ly.force ?? 75) / 100, 0, 1.5) * clamp(1 - curveVal, 0, 1);
          if (val > 0.005) {
            ctx.save();
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            if (ly.kind === 'black') {
              ctx.fillStyle = `rgba(0,0,0,${clamp(val, 0, 0.96).toFixed(3)})`;
              ctx.fillRect(0, 0, w, h);
            } else if (ly.kind === 'color') {
              ctx.globalCompositeOperation = 'screen';
              ctx.fillStyle = CAT().rgba(ly.color || '#38bdf8', clamp(val * 0.9, 0, 0.95));
              ctx.fillRect(0, 0, w, h);
            } else if (ly.kind === 'bloom') {
              const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) * 0.62);
              grad.addColorStop(0, `rgba(255,255,255,${clamp(val * 0.92, 0, 0.98).toFixed(3)})`);
              grad.addColorStop(0.55, CAT().rgba(ly.color || '#fde68a', clamp(val * 0.48, 0, 0.7)));
              grad.addColorStop(1, 'rgba(255,255,255,0)');
              ctx.globalCompositeOperation = 'lighter';
              ctx.fillStyle = grad;
              ctx.fillRect(0, 0, w, h);
            } else {
              ctx.fillStyle = `rgba(255,255,255,${clamp(val * 0.92, 0, 0.96).toFixed(3)})`;
              ctx.fillRect(0, 0, w, h);
            }
            ctx.restore();
          }
          return;
        }

        // Modular Timeline Pass 3: Screen FX Clip (runs over everything below it!)
        if (ly.type === 'screen') {
          if (typeof CAT().applyScreenFxPass === 'function') {
            CAT().applyScreenFxPass(ctx, w, h, ly.screenFx || 'shake', (ly.fxi ?? 70) / 100, sec, ly.id);
          }
          if (Array.isArray(ly.effects) && ly.effects.length) {
            const extraFx = ly.effects.filter(f => f && f.on && !(perfMode && CAT().EFFECTS.find(e => e.id === f.id)?.heavy));
            if (extraFx.length) CAT().applyPostEffects(ctx, w, h, extraFx, sec, perfMode);
          }
          return;
        }

        const { props, au } = evalLayerState(ly, sec, dur, this.audio, state, isExport);
        const op = clamp(props.opacity / 100, 0, 1);
        if (op <= 0.002) return;

        const activeFx = makeLayerFxList(ly, props, perfMode);
        const hasAdj = typeof CAT().hasAdjustments === 'function' && CAT().hasAdjustments(ly.adj);
        const hasChroma = !!(ly.ckOn && (ly.ckStrength || 0) > 1);
        const hasPostFx = hasAdj || hasChroma || activeFx.some(fx => fx.on && ['vignette', 'inner_glow', 'pixelation', 'mosaic', 'noise', 'grain', 'motion_blur', 'directional_blur', 'radial_blur', 'rgb_split', 'chromatic_aberration', 'ripple', 'distortion', 'displacement', 'lens_distortion', 'posterize', 'sharpen', 'emboss', 'tilt_shift', 'zoom_blur', 'soft_focus', 'echo_trail', 'bloom', 'light_leak', 'spotlight', 'sunburst', 'temperature', 'fade_film', 'mirror_x', 'mirror_y', 'kaleidoscope', 'wave_shear', 'scanlines', 'halftone', 'letterbox', 'film_frame', 'edge_detect', 'duotone', 'solarize', 'channel_swap'].includes(fx.id));
        const hasMask = ly.maskLayerId && layerById.has(ly.maskLayerId);

        if (ly.type === 'group') {
          ctx.save();
          ctx.globalAlpha *= op;
          if (ly.blend && ly.blend !== 'source-over') ctx.globalCompositeOperation = ly.blend;
          const gcx = (props.x / 100) * w, gcy = (props.y / 100) * h;
          ctx.translate(gcx, gcy);
          ctx.rotate((props.rot * Math.PI) / 180);
          if (props.skewX || props.skewY) ctx.transform(1, Math.tan((props.skewY * Math.PI) / 180), Math.tan((props.skewX * Math.PI) / 180), 1, 0, 0);
          ctx.scale((ly.flipX ? -1 : 1) * (props.scaleX / 100), (ly.flipY ? -1 : 1) * (props.scaleY / 100));
          ctx.translate(-gcx, -gcy);
          const children = layers.filter(ch => ch.parentId === ly.id);
          for (const ch of children) drawNode(ch, ctx);
          ctx.restore();
          this.lastBoxes.set(ly.id, { cx: gcx, cy: gcy, w: w * 0.45 * (props.scaleX / 100), h: h * 0.45 * (props.scaleY / 100), rot: props.rot, ax: gcx, ay: gcy });
          return;
        }

        // Fast path: draw directly onto target ctx unless post-FX or mask needs offscreen isolation
        let cssFilter = CAT().buildCssFilter(activeFx);
        if (hasAdj && typeof CAT().buildAdjustCssFilter === 'function') {
          const adjCss = CAT().buildAdjustCssFilter(ly.adj);
          if (adjCss) cssFilter = cssFilter ? `${cssFilter} ${adjCss}` : adjCss;
        }
        if ((props._tBlur || 0) > 0.2) {
          const bPx = ((props._tBlur || 0) * (Math.min(w, h) / 720)).toFixed(1);
          cssFilter = cssFilter ? `${cssFilter} blur(${bPx}px)` : `blur(${bPx}px)`;
        }
        const renderSelf = (tc, tw, th, skipGlobalPos = false) => {
          const cx = skipGlobalPos ? tw / 2 : (props.x / 100) * tw;
          const cy = skipGlobalPos ? th / 2 : (props.y / 100) * th;
          const sx = (ly.flipX ? -1 : 1) * (props.scaleX / 100);
          const sy = (ly.flipY ? -1 : 1) * (props.scaleY / 100);
          const axOff = ((ly.anchorX ?? 0) / 100);
          const ayOff = ((ly.anchorY ?? 0) / 100);
          const minD = Math.min(tw, th);
          let bw = 200, bh = 200;

          tc.save();
          if (!skipGlobalPos) {
            if (ly.blend && ly.blend !== 'source-over') tc.globalCompositeOperation = ly.blend;
            tc.globalAlpha *= op;
          }
          if (cssFilter) tc.filter = cssFilter;

          if (ly.type === 'bg') {
            this.drawBackground(tc, ly, tw, th, sec, au, state, dur);
            bw = tw; bh = th;
          } else {
            tc.translate(cx, cy);
            tc.rotate((props.rot * Math.PI) / 180);
            if (props.skewX || props.skewY) tc.transform(1, Math.tan((props.skewY * Math.PI) / 180), Math.tan((props.skewX * Math.PI) / 180), 1, 0, 0);
            tc.scale(sx, sy);

            const drawMediaWithMask = (srcEl, srcW, srcH, targetW, targetH) => {
              const cL = clamp((ly.cropL || 0) / 100, 0, 0.45);
              const cR = clamp((ly.cropR || 0) / 100, 0, 0.45);
              const cT = clamp((ly.cropT || 0) / 100, 0, 0.45);
              const cB = clamp((ly.cropB || 0) / 100, 0, 0.45);
              const sx0 = cL * srcW, sy0 = cT * srcH;
              const sw0 = Math.max(2, srcW * (1 - cL - cR));
              const sh0 = Math.max(2, srcH * (1 - cT - cB));
              const dw = targetW * (1 - cL - cR);
              const dh = targetH * (1 - cT - cB);
              if (ly.maskShape && ly.maskShape !== 'none') {
                tc.save();
                if (typeof CAT().drawCapCutMaskPath === 'function') {
                  CAT().drawCapCutMaskPath(tc, ly.maskShape, dw, dh, ly);
                } else {
                  CAT().drawShape(tc, ly.maskShape, dw, dh);
                }
                if (ly.maskInvert) {
                  tc.rect(-dw * 4, -dh * 4, dw * 8, dh * 8);
                  tc.clip('evenodd');
                } else {
                  tc.clip();
                }
                tc.drawImage(srcEl, sx0, sy0, sw0, sh0, -dw / 2, -dh / 2, dw, dh);
                tc.restore();
              } else {
                tc.drawImage(srcEl, sx0, sy0, sw0, sh0, -dw / 2, -dh / 2, dw, dh);
              }
              return [dw, dh];
            };

            if (ly.type === 'video') {
              const isPlayingNow = !!(!isExport && this.audio && this.audio.isPlaying);
              const vEl = this.cache.syncVideoElement(ly, sec, dur, isPlayingNow);
              if (vEl && (vEl.videoWidth || 0) > 0) {
                const vw = vEl.videoWidth, vh = vEl.videoHeight;
                const fitScale = ly.fitMode === 'cover'
                  ? Math.max(tw / vw, th / vh)
                  : Math.min(tw / vw, th / vh);
                const fullW = vw * fitScale, fullH = vh * fitScale;
                tc.translate(-axOff * fullW, -ayOff * fullH);
                const [dw, dh] = drawMediaWithMask(vEl, vw, vh, fullW, fullH);
                bw = dw; bh = dh;
              } else if (!isExport) {
                bw = tw * 0.68; bh = th * 0.56;
                tc.setLineDash([7, 5]);
                tc.strokeStyle = 'rgba(255,255,255,0.34)';
                tc.lineWidth = 2;
                tc.strokeRect(-bw / 2, -bh / 2, bw, bh);
                tc.setLineDash([]);
                tc.fillStyle = 'rgba(255,255,255,0.72)';
                tc.font = `600 ${Math.max(12, Math.round(th * 0.024))}px "DM Sans", sans-serif`;
                tc.textAlign = 'center'; tc.textBaseline = 'middle';
                tc.fillText(ly.name || 'VIDEO', 0, 0);
              }
            } else if (ly.type === 'visualizer') {
              bw = tw * clamp((ly.boxW ?? 72) / 100, 0.1, 1.5);
              bh = th * clamp((ly.boxH ?? 42) / 100, 0.1, 1.5);
              tc.translate(-axOff * bw, -ayOff * bh);
              const pk = this.audio.updatePeakHold(ly.id, au.bands, sec);
              const params = Object.assign({}, ly, { sens: props.sens, thickness: props.thickness, count: props.count });
              CAT().renderVisualizer(tc, ly.visKind || 'classic_spectrum', bw, bh, au, sec, params, pk);
            } else if (ly.type === 'image' || ly.type === 'char' || ly.type === 'draw') {
              const im = this.cache.getImg(ly.imgUrl, onImgLoad);
              const baseH = minD * 0.56;
              if (im) {
                const iw = im.naturalWidth || im.width || 1;
                const ih = im.naturalHeight || im.height || 1;
                if (ly.fitMode === 'cover' || ly.fitMode === 'contain') {
                  const fitScale = ly.fitMode === 'cover'
                    ? Math.max(tw / iw, th / ih)
                    : Math.min(tw / iw, th / ih);
                  bw = iw * fitScale; bh = ih * fitScale;
                } else {
                  const asp = iw / Math.max(1, ih);
                  bh = baseH; bw = bh * asp;
                }
                tc.translate(-axOff * bw, -ayOff * bh);
                const [dw, dh] = drawMediaWithMask(im, iw, ih, bw, bh);
                bw = dw; bh = dh;
              } else if (!isExport) {
                bw = baseH * 0.72; bh = baseH * 0.72;
                tc.setLineDash([7, 5]);
                tc.strokeStyle = 'rgba(255,255,255,0.34)';
                tc.lineWidth = 2;
                tc.strokeRect(-bw / 2, -bh / 2, bw, bh);
                tc.setLineDash([]);
                tc.fillStyle = 'rgba(255,255,255,0.68)';
                tc.font = `600 ${Math.max(12, Math.round(th * 0.024))}px "DM Sans", sans-serif`;
                tc.textAlign = 'center'; tc.textBaseline = 'middle';
                tc.fillText(ly.name || 'PNG', 0, 0);
              }
            } else if (ly.type === 'shape') {
              bw = minD * clamp((ly.boxW ?? 34) / 100, 0.05, 1.5);
              bh = minD * clamp((ly.boxH ?? 34) / 100, 0.05, 1.5);
              tc.translate(-axOff * bw, -ayOff * bh);
              CAT().drawShape(tc, ly.shape || 'star', bw, bh);
              const g = tc.createLinearGradient(-bw / 2, -bh / 2, bw / 2, bh / 2);
              g.addColorStop(0, ly.c1 || '#ff4d6d');
              g.addColorStop(1, ly.c2 || ly.c1 || '#22d3ee');
              if (ly.mode === 'stroke') {
                tc.strokeStyle = g;
                tc.lineWidth = Math.max(1.5, (ly.strokeW || 5) * (th / 720));
                tc.stroke();
              } else {
                tc.fillStyle = g; tc.fill();
              }
            } else if (ly.type === 'text') {
              const fId = ly.font || 'Plus Jakarta Sans';
              CAT().ensureGoogleFont(fId);
              const fs = Math.max(14, Math.round((props.size || ly.size || 54) * (th / 720)));
              const fam = `"${String(fId).replace(/"/g, '')}", "Plus Jakarta Sans", sans-serif`;
              const align = ly.align || 'center';
              tc.font = `700 ${fs}px ${fam}`;
              tc.textAlign = align; tc.textBaseline = 'middle';
              const sp = (ly.spacing || 0) * (th / 720);
              if ('letterSpacing' in tc) tc.letterSpacing = `${sp}px`;
              let txt = String(ly.title || 'TITLE');
              let sub = String(ly.sub || '');
              if (ly.uppercase) { txt = txt.toUpperCase(); sub = sub.toUpperCase(); }
              const lines = txt.split('\n');
              const lh = fs * 1.12;
              let maxW = 80;
              for (const ln of lines) maxW = Math.max(maxW, tc.measureText(ln || ' ').width);
              const subFs = Math.round(fs * 0.36);
              if (sub) {
                tc.save(); tc.font = `600 ${subFs}px ${fam}`;
                maxW = Math.max(maxW, tc.measureText(sub).width);
                tc.restore();
              }
              bw = maxW + 30;
              bh = lines.length * lh + (sub ? subFs * 1.7 : 0) + 18;
              tc.translate(-axOff * bw, -ayOff * bh);
              if (ly.bgBox) {
                const [br, bg, bb] = CAT().hexToRgb(ly.bgColor || '#09090b');
                tc.fillStyle = `rgba(${br},${bg},${bb},${clamp((ly.bgOpacity ?? 62) / 100, 0.05, 0.96)})`;
                const bx = align === 'left' ? -15 : (align === 'right' ? -bw + 15 : -bw / 2);
                tc.beginPath();
                if (tc.roundRect) tc.roundRect(bx, -bh / 2, bw, bh, Math.max(8, fs * 0.2));
                else tc.rect(bx, -bh / 2, bw, bh);
                tc.fill();
              }
              const topY = -bh / 2 + 9 + lh / 2;
              lines.forEach((ln, li) => {
                const yy = topY + li * lh;
                if ((ly.strokeW || 0) > 0) {
                  tc.lineJoin = 'round';
                  tc.strokeStyle = ly.strokeColor || '#09090b';
                  tc.lineWidth = Math.max(1, ly.strokeW * (th / 720));
                  tc.strokeText(ln, 0, yy);
                }
                tc.fillStyle = ly.color || '#ffffff';
                tc.fillText(ln, 0, yy);
              });
              if (sub) {
                tc.font = `600 ${subFs}px ${fam}`;
                const sy = topY + lines.length * lh + subFs * 0.12;
                if ((ly.strokeW || 0) > 0) {
                  tc.strokeStyle = ly.strokeColor || '#09090b';
                  tc.lineWidth = Math.max(1, ly.strokeW * 0.55 * (th / 720));
                  tc.strokeText(sub, 0, sy);
                }
                tc.fillStyle = ly.color || '#ffffff';
                tc.fillText(sub, 0, sy);
              }
              if ('letterSpacing' in tc) tc.letterSpacing = '0px';
            } else if (ly.type === 'particles') {
              bw = tw; bh = th;
              this.drawParticles(tc, ly, tw, th, sec, au);
            }
          }
          tc.restore();

          if (!skipGlobalPos && ly.type !== 'bg' && ly.type !== 'particles') {
            let boxCx = cx, boxCy = cy;
            if (ly.type === 'text') {
              const al = ly.align || 'center';
              const dxLocal = al === 'left' ? (bw / 2 - 15) : (al === 'right' ? (-bw / 2 + 15) : 0);
              if (dxLocal) {
                const rad = (props.rot * Math.PI) / 180;
                const dxs = (dxLocal - axOff * bw) * (props.scaleX / 100);
                boxCx = cx + dxs * Math.cos(rad);
                boxCy = cy + dxs * Math.sin(rad);
              }
            }
            this.lastBoxes.set(ly.id, {
              cx: boxCx, cy: boxCy,
              w: Math.max(24, bw * Math.abs(props.scaleX / 100)),
              h: Math.max(24, bh * Math.abs(props.scaleY / 100)),
              rot: props.rot,
              ax: cx, ay: cy,
            });
          }
        };

        if (hasPostFx || hasMask) {
          if (this.layerBuf.width !== w || this.layerBuf.height !== h) { this.layerBuf.width = w; this.layerBuf.height = h; }
          const lg = this.layerBuf.getContext('2d', { willReadFrequently: true });
          lg.setTransform(1, 0, 0, 1, 0, 0);
          lg.clearRect(0, 0, w, h);
          renderSelf(lg, w, h, true);
          if (hasChroma && typeof CAT().applyChromaKey === 'function') {
            CAT().applyChromaKey(lg, w, h, ly.ckColor || '#00ff00', ly.ckStrength ?? 45, ly.ckShadow ?? 20);
          }
          if (hasAdj && typeof CAT().applyAdjustOverlay === 'function') {
            CAT().applyAdjustOverlay(lg, w, h, ly.adj, sec, perfMode);
          }
          if (activeFx.some(f => f && f.on)) CAT().applyPostEffects(lg, w, h, activeFx, sec, perfMode);
          if (hasMask) {
            const mLy = layerById.get(ly.maskLayerId);
            if (this.maskBuf.width !== w || this.maskBuf.height !== h) { this.maskBuf.width = w; this.maskBuf.height = h; }
            const mg = this.maskBuf.getContext('2d');
            mg.setTransform(1, 0, 0, 1, 0, 0);
            mg.clearRect(0, 0, w, h);
            const mRes = evalLayerState(mLy, sec, dur, this.audio, state, isExport);
            mg.save();
            mg.translate((mRes.props.x / 100) * w, (mRes.props.y / 100) * h);
            mg.rotate((mRes.props.rot * Math.PI) / 180);
            mg.scale(mRes.props.scaleX / 100, mRes.props.scaleY / 100);
            const mw = Math.min(w, h) * ((mLy.boxW ?? 45) / 100);
            const mh = Math.min(w, h) * ((mLy.boxH ?? 45) / 100);
            CAT().drawShape(mg, mLy.shape || 'circle', mw, mh);
            mg.fillStyle = '#fff'; mg.fill();
            mg.restore();
            lg.save();
            lg.globalCompositeOperation = 'destination-in';
            lg.drawImage(this.maskBuf, 0, 0);
            lg.restore();
          }
          ctx.save();
          if (ly.blend && ly.blend !== 'source-over') ctx.globalCompositeOperation = ly.blend;
          ctx.globalAlpha *= op;
          ctx.drawImage(this.layerBuf, 0, 0);
          ctx.restore();
        } else {
          renderSelf(ctx, w, h, false);
        }
      };

      for (const root of rootLayers) drawNode(root, c);

      // Global master effects stack
      if (Array.isArray(state.globalEffects) && state.globalEffects.length) {
        const gFx = state.globalEffects.filter(f => f && f.on);
        if (gFx.length) CAT().applyPostEffects(c, w, h, gFx, sec, perfMode);
      }

      // Studio-only guides, snap lines & interactive gizmo
      if (showGuides) {
        c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
        c.strokeStyle = 'rgba(255,255,255,0.2)'; c.lineWidth = 1; c.setLineDash([6, 6]);
        c.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke();
        c.restore();
      }
      if (snapGuides.length && !isExport) {
        c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
        c.strokeStyle = '#38bdf8'; c.lineWidth = 1.5; c.setLineDash([4, 3]);
        for (const sg of snapGuides) {
          c.beginPath();
          if (sg.axis === 'x') { const x = (sg.pos / 100) * w; c.moveTo(x, 0); c.lineTo(x, h); }
          else { const y = (sg.pos / 100) * h; c.moveTo(0, y); c.lineTo(w, y); }
          c.stroke();
        }
        c.restore();
      }
      if (showGizmo && selLayerId && this.lastBoxes.has(selLayerId)) {
        const ly = layerById.get(selLayerId);
        if (ly && !ly.lock) {
          const g = this.lastBoxes.get(selLayerId);
          const accent = getComputedStyle(document.documentElement).getPropertyValue('--c1').trim() || '#ff4d6d';
          const hr = Math.max(6, h / 95);
          c.save();
          c.translate(g.cx, g.cy);
          c.rotate((g.rot * Math.PI) / 180);
          c.strokeStyle = accent; c.lineWidth = Math.max(1.5, h / 460); c.setLineDash([5, 4]);
          c.strokeRect(-g.w / 2, -g.h / 2, g.w, g.h);
          c.setLineDash([]);
          c.fillStyle = '#ffffff'; c.strokeStyle = accent; c.lineWidth = 2;
          // 4 corner handles
          [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
            c.beginPath(); c.arc((sx * g.w) / 2, (sy * g.h) / 2, hr * 0.85, 0, Math.PI * 2); c.fill(); c.stroke();
          });
          // Rotate handle
          c.beginPath(); c.moveTo(0, -g.h / 2); c.lineTo(0, -g.h / 2 - hr * 3.1); c.stroke();
          c.beginPath(); c.arc(0, -g.h / 2 - hr * 3.1, hr, 0, Math.PI * 2); c.fill(); c.stroke();
          // Anchor crosshair
          c.strokeStyle = '#ffffff'; c.lineWidth = 1.5;
          c.beginPath(); c.arc(0, 0, hr * 0.55, 0, Math.PI * 2); c.stroke();
          c.restore();
        }
      }
      c.restore();
    }

    drawBackground(c, ly, w, h, sec, au, state, dur) {
      const mode = ly.mode || 'grad';
      const spd = clamp(ly.bgSpeed == null ? 1 : ly.bgSpeed, 0, 4);
      const t = sec * spd;
      const beatAmt = clamp(ly.beatReact == null ? 0.5 : ly.beatReact, 0, 2);
      const bp = (au ? au.beatPulse : 0) * beatAmt;
      const c1 = ly.c1 || '#0c0d16';
      const c2 = ly.c2 || '#22142b';
      const c3 = ly.c3 || '#ff4d6d';

      c.save();
      if (mode === 'blur-bg') {
        const layersList = (state && Array.isArray(state.layers)) ? state.layers : [];
        const srcLy = layersList.find(l => l && l.on && (l.type === 'video' || l.type === 'image') && ((l.startT || 0) <= sec) && (!(l.endT > 0) || sec <= l.endT))
          || layersList.find(l => l && l.on && (l.type === 'video' || l.type === 'image'));
        let drawn = false;
        if (srcLy) {
          const blurPx = clamp(ly.bgBlur > 0 ? ly.bgBlur : 18, 4, 42);
          if (c.filter !== undefined) c.filter = `blur(${blurPx}px) brightness(0.76)`;
          if (srcLy.type === 'video') {
            const vEl = this.cache.syncVideoElement(srcLy, sec, dur || 16, !!(this.audio && this.audio.isPlaying));
            if (vEl && (vEl.videoWidth || 0) > 0) {
              const sc = Math.max(w / vEl.videoWidth, h / vEl.videoHeight) * 1.1;
              const dw = vEl.videoWidth * sc, dh = vEl.videoHeight * sc;
              c.drawImage(vEl, (w - dw) / 2, (h - dh) / 2, dw, dh);
              drawn = true;
            }
          } else {
            const im = this.cache.getImg(srcLy.imgUrl);
            if (im) {
              const iw = im.naturalWidth || im.width || 1, ih = im.naturalHeight || im.height || 1;
              const sc = Math.max(w / iw, h / ih) * 1.1;
              c.drawImage(im, (w - iw * sc) / 2, (h - ih * sc) / 2, iw * sc, ih * sc);
              drawn = true;
            }
          }
        }
        if (!drawn) { c.fillStyle = c1; c.fillRect(0, 0, w, h); }
        c.restore();
        return;
      }
      if ((ly.bgBlur || 0) > 0 && c.filter !== undefined) {
        c.filter = `blur(${clamp(ly.bgBlur, 0, 28)}px)`;
      }

      if (mode === 'solid') {
        c.fillStyle = c1;
        c.fillRect(0, 0, w, h);
      } else if (mode === 'radial') {
        const pulse = 1 + bp * 0.16 + Math.sin(t * 1.4) * 0.05;
        const g = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.04, w / 2, h / 2, Math.hypot(w, h) * 0.58 * pulse);
        g.addColorStop(0, c1);
        if (ly.useC3) g.addColorStop(0.55, c3);
        g.addColorStop(1, c2);
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
      } else if (mode === 'grid') {
        const sky = c.createLinearGradient(0, 0, 0, h * 0.56);
        sky.addColorStop(0, c1);
        sky.addColorStop(1, CAT().rgba(c2, 0.85));
        c.fillStyle = sky;
        c.fillRect(0, 0, w, h);
        const hy = h * 0.52;
        // Retro horizon sun pulsing with the beat
        const sunR = Math.min(w, h) * (0.21 + bp * 0.04);
        const sg = c.createLinearGradient(0, hy - sunR, 0, hy);
        sg.addColorStop(0, c3);
        sg.addColorStop(1, c2);
        c.save();
        c.fillStyle = sg;
        c.beginPath(); c.arc(w / 2, hy - sunR * 0.12, sunR, Math.PI, 0); c.closePath(); c.fill();
        c.restore();
        // Floor base
        c.fillStyle = c1;
        c.fillRect(0, hy, w, h - hy);
        // Perspective grid lines
        c.strokeStyle = CAT().rgba(c2, 0.65);
        c.lineWidth = Math.max(1, h * 0.0028);
        for (let i = -12; i <= 12; i++) {
          c.beginPath(); c.moveTo(w / 2 + i * w * 0.03, hy); c.lineTo(w / 2 + i * w * 0.24, h); c.stroke();
        }
        const scroll = ((t * 0.55) % 1 + 1) % 1;
        for (let i = 0; i < 12; i++) {
          const p = (i + scroll) / 12;
          const y = hy + Math.pow(p, 2.2) * (h - hy);
          c.save();
          c.globalAlpha = 0.16 + p * 0.72;
          c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
          c.restore();
        }
        // Horizon glow line
        c.fillStyle = CAT().rgba(c3, 0.32 + bp * 0.25);
        c.fillRect(0, hy - h * 0.012, w, h * 0.024);
      } else if (mode === 'aurora') {
        c.fillStyle = c1;
        c.fillRect(0, 0, w, h);
        c.save();
        c.globalCompositeOperation = 'screen';
        for (let k = 0; k < 4; k++) {
          const rx = w * (0.2 + k * 0.22) + Math.cos(t * (0.35 + k * 0.12) + k) * w * 0.09;
          const ry = h * (0.26 + (k % 3) * 0.22) + Math.sin(t * (0.5 + k * 0.18) + k * 2) * h * 0.1;
          const rad = Math.hypot(w, h) * (0.45 + bp * 0.08);
          const g = c.createRadialGradient(rx, ry, 10, rx, ry, rad);
          const col = k % 3 === 0 ? c2 : (k % 3 === 1 ? c3 : c1);
          g.addColorStop(0, CAT().rgba(col, 0.42 + bp * 0.2));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          c.fillStyle = g;
          c.fillRect(0, 0, w, h);
        }
        c.restore();
      } else if (mode === 'starfield') {
        c.fillStyle = c1;
        c.fillRect(0, 0, w, h);
        const cx0 = w / 2, cy0 = h / 2;
        const cnt = 90;
        for (let i = 0; i < cnt; i++) {
          const z = ((((i * 0.071) - t * 0.42) % 1) + 1) % 1 || 0.01;
          const a = i * 2.39996;
          const dist = (0.05 + CAT().hash01(i * 19.1) * 0.65) / z;
          const sx = cx0 + Math.cos(a) * dist * w * 0.45;
          const sy = cy0 + Math.sin(a) * dist * h * 0.45;
          if (sx < -24 || sx > w + 24 || sy < -24 || sy > h + 24) continue;
          const r = Math.max(0.8, (1 - z) * (3.6 + bp * 1.8));
          const pDist = dist * 0.9;
          const px = cx0 + Math.cos(a) * pDist * w * 0.45;
          const py = cy0 + Math.sin(a) * pDist * h * 0.45;
          c.strokeStyle = i % 3 === 0 ? '#ffffff' : (i % 2 === 0 ? c2 : c3);
          c.lineWidth = r;
          c.lineCap = 'round';
          c.beginPath(); c.moveTo(px, py); c.lineTo(sx, sy); c.stroke();
        }
      } else if (mode === 'waves') {
        const bg = c.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, c1);
        bg.addColorStop(1, c2);
        c.fillStyle = bg;
        c.fillRect(0, 0, w, h);
        const layers = 4;
        for (let k = 0; k < layers; k++) {
          const baseY = h * (0.42 + k * 0.14);
          const amp = h * (0.035 + k * 0.008 + bp * 0.025);
          c.beginPath();
          c.moveTo(0, h);
          for (let x = 0; x <= w; x += Math.max(12, Math.floor(w / 48))) {
            const ph = (x / w) * Math.PI * (2.5 + k * 0.7) + t * (0.8 + k * 0.35) * (k % 2 ? -1 : 1);
            c.lineTo(x, baseY + Math.sin(ph) * amp);
          }
          c.lineTo(w, h);
          c.closePath();
          c.fillStyle = CAT().rgba(k % 2 === 0 ? c2 : c3, 0.22 + k * 0.12);
          c.fill();
        }
      } else if (mode === 'tunnel') {
        c.fillStyle = c1;
        c.fillRect(0, 0, w, h);
        const cx0 = w / 2, cy0 = h / 2;
        const maxR = Math.hypot(w, h) * 0.6;
        const rings = 12;
        const ph = ((t * 0.6) % 1 + 1) % 1;
        for (let i = 0; i < rings; i++) {
          const p = (i + ph) / rings;
          const r = Math.pow(p, 2.1) * maxR * (1 + bp * 0.08);
          c.save();
          c.translate(cx0, cy0);
          c.rotate(t * 0.18 + (i * 0.08));
          c.strokeStyle = i % 2 === 0 ? c2 : c3;
          c.globalAlpha = 0.12 + (1 - Math.abs(p - 0.65)) * 0.62;
          c.lineWidth = Math.max(1.2, p * 4);
          c.strokeRect(-r, -r * 0.72, r * 2, r * 1.44);
          c.restore();
        }
      } else if (mode === 'halftone') {
        c.fillStyle = c1;
        c.fillRect(0, 0, w, h);
        const step = Math.max(18, Math.round(Math.min(w, h) / 16));
        for (let y = step / 2; y < h + step; y += step) {
          for (let x = step / 2; x < w + step; x += step) {
            const dx = x - w / 2, dy = y - h / 2;
            const d = Math.hypot(dx, dy) / Math.hypot(w / 2, h / 2);
            const wave = Math.sin(d * 6 - t * 2.4) * 0.5 + 0.5;
            const rad = step * (0.12 + wave * 0.28 + bp * 0.12);
            c.fillStyle = CAT().rgba(wave > 0.5 ? c2 : c3, 0.28 + wave * 0.45);
            c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2); c.fill();
          }
        }
      } else if (mode === 'image' && ly.imgUrl) {
        const im = this.cache.getImg(ly.imgUrl);
        if (im) {
          const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
          const baseSc = Math.max(w / Math.max(1, iw), h / Math.max(1, ih)) * clamp(ly.bgScale || 1, 0.5, 3);
          const mot = ly.bgMotion || 'static';
          const ang = ((ly.angle ?? 0) * Math.PI) / 180;
          const dw = iw * baseSc, dh = ih * baseSc;
          if (mot === 'scroll-angle') {
            const ox = (((Math.cos(ang) * t * 90) % dw) + dw) % dw;
            const oy = (((Math.sin(ang) * t * 90) % dh) + dh) % dh;
            for (let x = ox - dw * 2; x < w + dw; x += dw) {
              for (let y = oy - dh * 2; y < h + dh; y += dh) {
                if (x + dw >= -2 && y + dh >= -2 && x <= w + 2 && y <= h + 2) c.drawImage(im, x, y, dw + 1, dh + 1);
              }
            }
          } else if (mot === 'float') {
            const s = baseSc * 1.12;
            c.drawImage(im, (w - iw * s) / 2 + Math.sin(t * 1.2) * w * 0.04, (h - ih * s) / 2 + Math.cos(t * 0.9) * h * 0.04, iw * s, ih * s);
          } else if (mot === 'zoom-pulse') {
            const s = baseSc * (1.03 + Math.sin(t * 1.8) * 0.05 + bp * 0.08);
            c.drawImage(im, (w - iw * s) / 2, (h - ih * s) / 2, iw * s, ih * s);
          } else if (mot === 'sway') {
            const s = baseSc * 1.18;
            c.translate(w / 2, h / 2); c.rotate(Math.sin(t * 1.2) * 0.06);
            c.drawImage(im, -(iw * s) / 2, -(ih * s) / 2, iw * s, ih * s);
          } else if (mot === 'spin') {
            const s = baseSc * 1.48;
            c.translate(w / 2, h / 2); c.rotate(t * 0.35);
            c.drawImage(im, -(iw * s) / 2, -(ih * s) / 2, iw * s, ih * s);
          } else {
            c.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
          }
        } else {
          c.fillStyle = c1; c.fillRect(0, 0, w, h);
        }
      } else {
        // Animated linear gradient with optional 3rd color & hue shift motion
        const shift = (ly.colorShift || 0) > 0 ? Math.sin(t * 1.8) * (ly.colorShift / 100) * 0.25 : 0;
        const rad = (((ly.angle ?? 135) + shift * 95) * Math.PI) / 180;
        const dx = Math.cos(rad) * w * 0.58, dy = Math.sin(rad) * h * 0.58;
        const g = c.createLinearGradient(w / 2 - dx, h / 2 - dy, w / 2 + dx, h / 2 + dy);
        g.addColorStop(0, c1);
        if (ly.useC3) g.addColorStop(clamp(0.5 + shift, 0.15, 0.85), c3);
        g.addColorStop(1, c2);
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
      }
      c.restore();

      // Optional tint over backdrop
      if ((ly.tintOpacity || 0) > 0) {
        c.save();
        c.fillStyle = ly.tintColor || '#000000';
        c.globalAlpha *= clamp(ly.tintOpacity / 100, 0, 0.9);
        c.fillRect(0, 0, w, h);
        c.restore();
      }

      // Integrated Animated Scenery FX overlay (same rich presets as Toon Forge Cenário Animado)
      const fx = ly.bgFx || 'none';
      if (fx !== 'none') {
        const fxCnt = clamp(Math.round(ly.fxCount || 45), 6, 150);
        const fxSz = clamp(ly.fxSize || 1, 0.3, 3);
        const fxSpd = clamp(ly.fxSpeed == null ? 1 : ly.fxSpeed, 0.1, 4);
        const fxOp = clamp((ly.fxOpacity == null ? 72 : ly.fxOpacity) / 100, 0.05, 1);
        const fxAng = ((ly.fxAngle == null ? 105 : ly.fxAngle) * Math.PI) / 180;
        const fxCol = ly.fxColor || '#38bdf8';
        const ft = sec * fxSpd;
        c.save();
        c.globalAlpha *= fxOp;
        if (fx === 'stars') {
          const cx0 = w / 2, cy0 = h / 2;
          for (let i = 0; i < fxCnt; i++) {
            const z = ((((i * 0.071) - ft * 0.35) % 1) + 1) % 1 || 0.01;
            const a = i * 2.39996 + fxAng * 0.12;
            const dist = (0.06 + ((i * 37) % 100) / 130) / z;
            const sx = cx0 + Math.cos(a) * dist * w * 0.42;
            const sy = cy0 + Math.sin(a) * dist * h * 0.42;
            if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;
            c.fillStyle = i % 3 === 0 ? '#ffffff' : fxCol;
            c.beginPath(); c.arc(sx, sy, Math.max(1, (1 - z) * 4 * fxSz * (1 + bp * 0.35)), 0, Math.PI * 2); c.fill();
          }
        } else if (fx === 'rain') {
          const dx = Math.cos(fxAng), dy = Math.sin(fxAng);
          c.strokeStyle = fxCol; c.lineCap = 'round';
          for (let i = 0; i < fxCnt; i++) {
            const prog = ((i * 0.173 + ft * (0.9 + (i % 5) * 0.18)) % 1 + 1) % 1;
            const bx = ((i * 97.3) % (w + 160)) - 80;
            const by = -60 + prog * (h + 140);
            const len = (18 + (i % 4) * 9) * fxSz;
            c.lineWidth = Math.max(1.1, 1.7 * fxSz);
            c.beginPath(); c.moveTo(bx + dx * prog * 180, by); c.lineTo(bx + dx * prog * 180 + dx * len, by + dy * len); c.stroke();
          }
        } else if (fx === 'snow' || fx === 'bokeh' || fx === 'embers') {
          for (let i = 0; i < fxCnt; i++) {
            const dirY = fx === 'embers' ? -1 : 1;
            const prog = ((i * 0.137 + ft * (0.14 + (i % 5) * 0.04)) % 1 + 1) % 1;
            const baseX = (i * 151.7) % w;
            const drift = Math.sin(ft * 1.4 + i) * 28 * fxSz + Math.cos(fxAng) * prog * 90;
            const px = ((baseX + drift) % (w + 80) + w + 80) % (w + 80) - 40;
            const py = dirY > 0 ? (-30 + prog * (h + 60)) : (h + 30 - prog * (h + 60));
            const r = fx === 'bokeh' ? Math.min(w, h) * (0.02 + (i % 4) * 0.015) * fxSz : (2.3 + (i % 4) * 1.5) * fxSz;
            c.fillStyle = fx === 'embers' && i % 2 ? '#fde047' : (i % 4 === 0 ? '#ffffff' : fxCol);
            c.beginPath(); c.arc(px, py, r * (1 + bp * 0.18), 0, Math.PI * 2); c.fill();
          }
        } else if (fx === 'clouds') {
          for (let i = 0; i < Math.min(fxCnt, 24); i++) {
            const prog = ((i * 0.21 + ft * (0.05 + (i % 4) * 0.015)) % 1 + 1) % 1;
            const cx_ = -w * 0.25 + prog * w * 1.5;
            const cy_ = h * (0.12 + ((i * 61) % 75) / 100);
            const rw_ = Math.min(w, h) * (0.16 + (i % 3) * 0.06) * fxSz;
            c.fillStyle = fxCol;
            c.beginPath();
            c.ellipse(cx_, cy_, rw_, rw_ * 0.36, 0, 0, Math.PI * 2);
            c.ellipse(cx_ - rw_ * 0.38, cy_ + rw_ * 0.06, rw_ * 0.55, rw_ * 0.28, 0, 0, Math.PI * 2);
            c.ellipse(cx_ + rw_ * 0.38, cy_ + rw_ * 0.08, rw_ * 0.52, rw_ * 0.25, 0, 0, Math.PI * 2);
            c.fill();
          }
        } else if (fx === 'speed-lines') {
          c.translate(w / 2, h / 2);
          const step = Math.round(ft * 16);
          const nLines = Math.max(16, Math.round(fxCnt * 0.8));
          for (let i = 0; i < nLines; i++) {
            const a = (i / nLines) * Math.PI * 2 + ((step % 3) * 0.04);
            const r0 = Math.min(w, h) * (0.22 + ((i * 17 + step * 3) % 15) * 0.015);
            const r1 = Math.max(w, h) * 0.9;
            c.strokeStyle = i % 2 ? fxCol : '#ffffff';
            c.lineWidth = (1.5 + (i % 3)) * fxSz * (1 + bp * 0.4);
            c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke();
          }
        } else if (fx === 'synth-grid') {
          const horizon = h * 0.5;
          c.strokeStyle = fxCol; c.lineWidth = Math.max(1.2, (w / 620) * fxSz);
          for (let i = -12; i <= 12; i++) {
            c.beginPath(); c.moveTo(w / 2 + i * (w * 0.03), horizon); c.lineTo(w / 2 + i * (w * 0.2), h); c.stroke();
          }
          const ph = ((ft * 0.9) % 1 + 1) % 1;
          for (let i = 0; i < 10; i++) {
            const p = Math.pow((i + ph) / 10, 2);
            const y = horizon + p * (h - horizon);
            c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
          }
        }
        c.restore();
      }

      if ((ly.dim || 0) > 0) {
        c.fillStyle = `rgba(0,0,0,${clamp(ly.dim / 100, 0, 0.9)})`;
        c.fillRect(0, 0, w, h);
      }
    }

    drawParticles(c, ly, w, h, sec, au) {
      const cnt = clamp(Math.round(ly.count || 32), 4, 120);
      const sz = clamp(ly.pSize || 1, 0.3, 3);
      const spd = clamp(ly.speed || 1, 0.1, 3);
      const st = ly.pStyle || 'stars';
      c.fillStyle = ly.c1 || '#ffffff';
      c.strokeStyle = ly.c1 || '#ffffff';
      for (let i = 0; i < cnt; i++) {
        const rx = CAT().hash01(i * 3.1 + 1), ry = CAT().hash01(i * 7.3 + 2), rs = 0.4 + CAT().hash01(i * 11.7 + 3);
        const x = (rx * w - w / 2) + Math.sin(sec * spd * rs + i) * 18;
        const y = (((ry + sec * (st === 'embers' || st === 'bubbles' ? -0.14 : 0.12) * spd * rs) % 1 + 1) % 1) * h - h / 2;
        if (st === 'rain') {
          c.lineWidth = Math.max(1, 1.6 * sz);
          c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y + 18 * sz); c.stroke();
        } else if (st === 'bubbles' || st === 'rings') {
          c.lineWidth = 1.6;
          c.beginPath(); c.arc(x, y, (4 + rs * 9) * sz * (1 + au.beatPulse * 0.25), 0, Math.PI * 2); c.stroke();
        } else {
          const tw = st === 'stars' ? (0.4 + 0.6 * Math.sin(sec * 2.5 + i * 3)) : 1;
          c.globalAlpha = tw;
          c.beginPath(); c.arc(x, y, (1.8 + rs * 3.2) * sz * (1 + au.beatPulse * 0.35), 0, Math.PI * 2); c.fill();
        }
      }
    }
  }

  // =========================================================================
  // 6. Alignment, Distribution & Non-Destructive Element Replace Helpers
  // =========================================================================
  function alignLayer(ly, mode) {
    if (!ly) return;
    if (mode === 'centerX') ly.x = 50;
    else if (mode === 'centerY') ly.y = 50;
    else if (mode === 'center') { ly.x = 50; ly.y = 50; }
    else if (mode === 'left') ly.x = 18;
    else if (mode === 'right') ly.x = 82;
    else if (mode === 'top') ly.y = 18;
    else if (mode === 'bottom') ly.y = 82;
  }

  function distributeLayers(layers, axis = 'x') {
    const mov = (layers || []).filter(l => l && l.type !== 'bg' && l.type !== 'group');
    if (mov.length < 3) return;
    mov.sort((a, b) => (a[axis] ?? 50) - (b[axis] ?? 50));
    const start = 16, end = 84;
    mov.forEach((l, i) => { l[axis] = Math.round((start + (end - start) * (i / (mov.length - 1))) * 10) / 10; });
  }

  // Non-destructive replacement: swaps type/source/media/visKind while keeping transforms, effects, keyframes & audio mappings
  function replaceElement(ly, patch) {
    if (!ly || !patch) return;
    const preserve = {
      id: ly.id,
      parentId: ly.parentId,
      x: ly.x, y: ly.y,
      scaleX: ly.scaleX, scaleY: ly.scaleY, scale: ly.scale,
      rot: ly.rot, skewX: ly.skewX, skewY: ly.skewY,
      anchorX: ly.anchorX, anchorY: ly.anchorY,
      flipX: ly.flipX, flipY: ly.flipY,
      opacity: ly.opacity, blend: ly.blend,
      startT: ly.startT, endT: ly.endT,
      effects: ly.effects, propKf: ly.propKf, audioMaps: ly.audioMaps,
      animPreset: ly.animPreset, animAmt: ly.animAmt,
      animIn: ly.animIn, animOut: ly.animOut, animDur: ly.animDur,
      maskLayerId: ly.maskLayerId,
      audioSource: ly.audioSource,
      on: ly.on, lock: ly.lock,
    };
    Object.assign(ly, patch, preserve);
    if (patch.name) ly.name = patch.name;
    if (patch.imgUrl !== undefined) ly.imgUrl = patch.imgUrl;
    if (patch.visKind) ly.visKind = patch.visKind;
    if (patch.font) ly.font = patch.font;
    if (patch.shape) ly.shape = patch.shape;
  }

  window.TFVisEngine = {
    uid,
    clamp,
    applyEase,
    solveCubicBezier,
    evalPropLane,
    evalLayerState,
    AudioEngine,
    AssetCache,
    VisRenderer,
    alignLayer,
    distributeLayers,
    replaceElement,
    idbPut,
    idbGet,
    idbDel,
  };
})();
