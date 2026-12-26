/* Toon Forge — Visualizer Low-Memory Streaming Exporter (MP4-priority Video, 2-Pass Streaming GIF89a, Multi-Track MP3, PNG) */
(() => {
  'use strict';

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function pickVideoMime(preferFormat = 'mp4') {
    const candidates = preferFormat === 'webm'
      ? ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']
      : ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') return { mime: 'video/webm', ext: 'webm' };
    for (const m of candidates) {
      try { if (MediaRecorder.isTypeSupported(m)) return { mime: m, ext: m.includes('mp4') ? 'mp4' : 'webm' }; } catch (_) {}
    }
    return { mime: 'video/webm', ext: 'webm' };
  }

  // ---- Build Adaptive 256-Color Palette from tiny sampled thumbnails (low memory!) ----
  function buildPaletteFromSamples(samples) {
    const hist = new Uint32Array(32768);
    for (let s = 0; s < samples.length; s++) {
      const d = samples[s];
      for (let i = 0; i < d.length; i += 8) {
        hist[((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3)]++;
      }
    }
    const buckets = [];
    for (let k = 0; k < 32768; k++) if (hist[k] > 0) buckets.push([hist[k], k]);
    buckets.sort((a, b) => b[0] - a[0]);

    const palette = new Uint8Array(256 * 3);
    const used = [];
    const minDistSq = 16 * 16;
    for (let i = 0; i < buckets.length && used.length < 256 * 3; i++) {
      const k = buckets[i][1];
      const r = ((k >> 10) & 31) * 8 + 4;
      const g = ((k >> 5) & 31) * 8 + 4;
      const b = (k & 31) * 8 + 4;
      let close = false;
      for (let j = 0; j < used.length; j += 3) {
        const dr = r - used[j], dg = g - used[j + 1], db = b - used[j + 2];
        if (dr * dr + dg * dg + db * db < minDistSq) { close = true; break; }
      }
      if (!close) used.push(r, g, b);
    }
    for (let i = 0; i < buckets.length && used.length < 256 * 3; i++) {
      const k = buckets[i][1];
      used.push(((k >> 10) & 31) * 8 + 4, ((k >> 5) & 31) * 8 + 4, (k & 31) * 8 + 4);
    }
    while (used.length < 256 * 3) used.push(0, 0, 0);
    for (let i = 0; i < 256 * 3; i++) palette[i] = used[i];

    const lut = new Uint8Array(4096);
    const seen = new Uint8Array(4096);
    const mapRgb = (r, g, b) => {
      const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
      if (seen[key]) return lut[key];
      let best = 0, bestD = 1e9;
      for (let i = 0; i < 256; i++) {
        const p = i * 3;
        const dr = r - palette[p], dg = g - palette[p + 1], db = b - palette[p + 2];
        const dist = dr * dr + dg * dg + db * db;
        if (dist < bestD) { bestD = dist; best = i; if (!dist) break; }
      }
      seen[key] = 1; lut[key] = best;
      return best;
    };
    return { palette, mapRgb };
  }

  function lzwEncode(indexed, minCodeSize) {
    const clearCode = 1 << minCodeSize;
    const eofCode = clearCode + 1;
    let codeSize = minCodeSize + 1;
    let nextCode = eofCode + 1;
    const hashSize = 5003;
    const hashKeys = new Int32Array(hashSize);
    const hashVals = new Int32Array(hashSize);
    hashKeys.fill(-1);
    const out = [];
    let bitBuf = 0, bitCount = 0;
    const block = [];
    const flush = () => { if (!block.length) return; out.push(block.length); for (let i = 0; i < block.length; i++) out.push(block[i]); block.length = 0; };
    const write = (code, bits) => {
      bitBuf |= code << bitCount; bitCount += bits;
      while (bitCount >= 8) { block.push(bitBuf & 255); if (block.length === 255) flush(); bitBuf >>= 8; bitCount -= 8; }
    };
    write(clearCode, codeSize);
    if (indexed.length > 0) {
      let prefix = indexed[0];
      for (let i = 1; i < indexed.length; i++) {
        const suffix = indexed[i];
        const key = (prefix << 8) | suffix;
        let idx = ((key * 2654435761) >>> 0) % hashSize;
        let found = -1;
        while (hashKeys[idx] !== -1) {
          if (hashKeys[idx] === key) { found = hashVals[idx]; break; }
          idx = (idx + 1) % hashSize;
        }
        if (found !== -1) prefix = found;
        else {
          write(prefix, codeSize);
          if (nextCode < 4096) {
            hashKeys[idx] = key; hashVals[idx] = nextCode++;
            if (nextCode > (1 << codeSize) && codeSize < 12) codeSize++;
          } else { write(clearCode, codeSize); hashKeys.fill(-1); codeSize = minCodeSize + 1; nextCode = eofCode + 1; }
          prefix = suffix;
        }
      }
      write(prefix, codeSize);
    }
    write(eofCode, codeSize);
    if (bitCount > 0) { block.push(bitBuf & 255); if (block.length === 255) flush(); }
    flush(); out.push(0);
    return new Uint8Array(out);
  }

  function pushStr(a, s) { for (let i = 0; i < s.length; i++) a.push(s.charCodeAt(i)); }
  function pushU16(a, n) { a.push(n & 255, (n >> 8) & 255); }

  // Streaming 2-pass GIF encoder — never holds all RGBA frames in RAM at once!
  async function encodeGifStream({ renderFrame, width, height, startSec, endSec, fps = 12, onProgress, isAborted }) {
    const dur = Math.max(0.5, endSec - startSec);
    const totalFrames = Math.max(4, Math.round(dur * fps));
    const sampleCount = Math.min(12, totalFrames);
    const sampleW = 120, sampleH = Math.max(68, Math.round((120 * height) / width));
    const sampleCv = document.createElement('canvas');
    sampleCv.width = sampleW; sampleCv.height = sampleH;
    const sc = sampleCv.getContext('2d', { willReadFrequently: true });
    const samples = [];

    // Pass 1: Build palette from 12 tiny samples
    for (let i = 0; i < sampleCount; i++) {
      if (isAborted && isAborted()) return null;
      const t = startSec + (i / Math.max(1, sampleCount - 1)) * dur;
      renderFrame(sc, sampleW, sampleH, t);
      samples.push(sc.getImageData(0, 0, sampleW, sampleH).data.slice());
      if (onProgress) onProgress({ pct: Math.round(((i + 1) / sampleCount) * 12), phase: 'palette' });
      await new Promise(r => setTimeout(r, 0));
    }
    const { palette, mapRgb } = buildPaletteFromSamples(samples);
    samples.length = 0;

    // Pass 2: Encode one frame at a time and discard immediately
    const off = document.createElement('canvas');
    off.width = width; off.height = height;
    const oc = off.getContext('2d', { willReadFrequently: true });
    const chunks = [];
    const header = [];
    pushStr(header, 'GIF89a'); pushU16(header, width); pushU16(header, height);
    header.push(0xF7, 0x00, 0x00);
    for (let i = 0; i < palette.length; i++) header.push(palette[i]);
    header.push(0x21, 0xFF, 0x0B); pushStr(header, 'NETSCAPE2.0'); header.push(0x03, 0x01, 0x00, 0x00, 0x00);
    chunks.push(new Uint8Array(header));

    const delayCs = Math.max(2, Math.round(100 / fps));
    const totalPx = width * height;
    const indexed = new Uint8Array(totalPx);

    for (let f = 0; f < totalFrames; f++) {
      if (isAborted && isAborted()) return null;
      const t = startSec + (f / fps);
      renderFrame(oc, width, height, t);
      const d = oc.getImageData(0, 0, width, height).data;
      for (let p = 0; p < totalPx; p++) {
        const i = p * 4;
        indexed[p] = mapRgb(d[i], d[i + 1], d[i + 2]);
      }
      const gce = [0x21, 0xF9, 0x04, 0x04];
      pushU16(gce, delayCs); gce.push(0x00, 0x00, 0x2C);
      pushU16(gce, 0); pushU16(gce, 0); pushU16(gce, width); pushU16(gce, height);
      gce.push(0x00, 0x08);
      chunks.push(new Uint8Array(gce));
      chunks.push(lzwEncode(indexed, 8));
      if (onProgress) onProgress({ pct: 12 + Math.round(((f + 1) / totalFrames) * 88), phase: 'encoding', frame: f + 1, totalFrames });
      if (f % 2 === 0) await new Promise(r => setTimeout(r, 0));
    }
    chunks.push(new Uint8Array([0x3B]));
    return new Blob(chunks, { type: 'image/gif' });
  }

  // Backward-compatible wrapper
  async function encodeGif(rgbaFrames, width, height, delayMs = 80, onProgress = null) {
    const fps = Math.max(4, Math.round(1000 / Math.max(20, delayMs)));
    return encodeGifStream({
      renderFrame: (ctx, w, h, t) => {
        const idx = clamp(Math.floor(t * fps), 0, rgbaFrames.length - 1);
        const im = new ImageData(rgbaFrames[idx], w, h);
        ctx.putImageData(im, 0, 0);
      },
      width, height, startSec: 0, endSec: rgbaFrames.length / fps, fps,
      onProgress: onProgress ? p => onProgress(p.pct) : null,
    });
  }

  // ---- Real MP3 Encoder (lamejs) ----
  function floatTo16BitPCM(floatArr) {
    const out = new Int16Array(floatArr.length);
    for (let i = 0; i < floatArr.length; i++) {
      const s = Math.max(-1, Math.min(1, floatArr[i]));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return out;
  }

  async function encodeMp3(audioBuffer, startSec = 0, endSec = 0, kbps = 192, onProgress = null, isAborted = null) {
    if (!audioBuffer) throw new Error('NO_AUDIO');
    if (typeof window.lamejs === 'undefined' || typeof window.lamejs.Mp3Encoder !== 'function') throw new Error('NO_LAME');
    const sr = audioBuffer.sampleRate;
    const ch = Math.min(2, audioBuffer.numberOfChannels || 1);
    const totalSamples = audioBuffer.length;
    const iStart = Math.max(0, Math.min(totalSamples - 1, Math.floor(startSec * sr)));
    const iEnd = endSec > startSec ? Math.min(totalSamples, Math.floor(endSec * sr)) : totalSamples;
    const len = Math.max(1, iEnd - iStart);
    const left = floatTo16BitPCM(audioBuffer.getChannelData(0).subarray(iStart, iEnd));
    const right = ch === 2 ? floatTo16BitPCM(audioBuffer.getChannelData(1).subarray(iStart, iEnd)) : null;
    const enc = new window.lamejs.Mp3Encoder(ch, sr, kbps);
    const blockSize = 1152;
    const mp3Data = [];
    for (let i = 0; i < len; i += blockSize) {
      if (isAborted && isAborted()) return null;
      const lChunk = left.subarray(i, i + blockSize);
      const buf = ch === 2 ? enc.encodeBuffer(lChunk, right.subarray(i, i + blockSize)) : enc.encodeBuffer(lChunk);
      if (buf && buf.length > 0) mp3Data.push(new Uint8Array(buf));
      if (i % (blockSize * 20) === 0) {
        if (onProgress) onProgress(Math.round((i / len) * 100));
        await new Promise(r => setTimeout(r, 0));
      }
    }
    const flush = enc.flush();
    if (flush && flush.length > 0) mp3Data.push(new Uint8Array(flush));
    if (onProgress) onProgress(100);
    return new Blob(mp3Data, { type: 'audio/mp3' });
  }

  // ---- Streaming Video Exporter (MP4 Priority + Offline Mixed Multi-Track Audio + Safe Abort) ----
  async function exportVideoStream({
    canvas, renderFrame, width, height, startSec, endSec, fps = 30,
    videoBitsPerSecond = 8000000, audioBitsPerSecond = 192000,
    preferFormat = 'mp4', mixedAudioBuffer = null,
    onProgress, isAborted,
  }) {
    if (!canvas || typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
      throw new Error('UNSUPPORTED');
    }
    const { mime, ext } = pickVideoMime(preferFormat);
    const dur = Math.max(0.25, endSec - startSec);
    const totalFrames = Math.max(2, Math.ceil(dur * fps));
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext('2d');

    const stream = canvas.captureStream(fps);
    let recCtx = null, recSrc = null;
    if (mixedAudioBuffer) {
      const AC = window.AudioContext || window.webkitAudioContext;
      recCtx = new AC();
      const dest = recCtx.createMediaStreamDestination();
      recSrc = recCtx.createBufferSource();
      recSrc.buffer = mixedAudioBuffer;
      recSrc.connect(dest);
      dest.stream.getAudioTracks().forEach(t => stream.addTrack(t));
    }

    const opts = { mimeType: mime, videoBitsPerSecond, audioBitsPerSecond };
    let rec;
    try { rec = new MediaRecorder(stream, opts); } catch (_) { rec = new MediaRecorder(stream); }
    const chunks = [];
    rec.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };
    const stopped = new Promise(res => { rec.onstop = () => res(new Blob(chunks, { type: rec.mimeType || mime })); });

    // Pre-draw frame 0 before starting recorder
    renderFrame(ctx, width, height, startSec);
    rec.start(250);
    if (recSrc) recSrc.start(0);

    const tWall0 = performance.now();
    await new Promise(resolve => {
      const tick = () => {
        if (isAborted && isAborted()) { resolve(); return; }
        const elapsed = (performance.now() - tWall0) / 1000;
        const sec = startSec + Math.min(dur, elapsed);
        renderFrame(ctx, width, height, sec);
        const pct = clamp(Math.round((elapsed / dur) * 100), 0, 99);
        const frame = Math.min(totalFrames, Math.floor(elapsed * fps));
        if (onProgress) onProgress({ pct, phase: 'rendering', frame, totalFrames, elapsed, eta: Math.max(0, dur - elapsed) });
        if (elapsed >= dur) { resolve(); return; }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    try { rec.stop(); } catch (_) {}
    if (recSrc) try { recSrc.stop(); } catch (_) {}
    if (recCtx) try { recCtx.close(); } catch (_) {}
    if (isAborted && isAborted()) return null;

    const blob = await stopped;
    if (onProgress) onProgress({ pct: 100, phase: 'done', frame: totalFrames, totalFrames, elapsed: dur, eta: 0 });
    return { blob, ext, mime: rec.mimeType || mime };
  }

  async function saveBlob(blob, filename, kind = 'MP4') {
    if (!blob) return;
    if (kind !== 'FILE' && window.TFStorage && typeof window.TFStorage.saveMovieBlob === 'function') {
      try { await window.TFStorage.saveMovieBlob(filename, blob, kind); return; } catch (_) {}
    }
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 2500);
  }

  window.TFVisExport = { pickVideoMime, encodeGif, encodeGifStream, encodeMp3, exportVideoStream, saveBlob };
})();
