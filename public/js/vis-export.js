/* Toon Forge — Visualizer Low-Memory Streaming Exporter (MP4-priority Video, 2-Pass Streaming GIF89a, Multi-Track MP3, PNG) */
(() => {
  'use strict';

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function pickVideoMime(preferFormat = 'mp4', hasAudio = true) {
    const candidates = preferFormat === 'webm'
      ? (hasAudio
        ? ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']
        : ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'])
      : (hasAudio
        ? [
          'video/mp4;codecs=avc1.640028,mp4a.40.2',
          'video/mp4;codecs=avc1.4D4028,mp4a.40.2',
          'video/mp4;codecs=avc1.4D401F,mp4a.40.2',
          'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
          'video/mp4;codecs=avc1,mp4a',
          'video/mp4',
          'video/webm;codecs=vp9,opus',
          'video/webm;codecs=vp8,opus',
          'video/webm',
        ]
        : [
          'video/mp4;codecs=avc1.640028',
          'video/mp4;codecs=avc1.4D4028',
          'video/mp4;codecs=avc1.4D401F',
          'video/mp4;codecs=avc1.42E01E',
          'video/mp4',
          'video/webm;codecs=vp9',
          'video/webm;codecs=vp8',
          'video/webm',
        ]);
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
    const outChunks = [];
    let bitBuf = 0, bitCount = 0;
    const block = new Uint8Array(256);
    let blockLen = 0;
    const flush = () => {
      if (!blockLen) return;
      const chunk = new Uint8Array(blockLen + 1);
      chunk[0] = blockLen;
      chunk.set(block.subarray(0, blockLen), 1);
      outChunks.push(chunk);
      blockLen = 0;
    };
    const write = (code, bits) => {
      bitBuf |= code << bitCount; bitCount += bits;
      while (bitCount >= 8) {
        block[blockLen++] = bitBuf & 255;
        if (blockLen === 255) flush();
        bitBuf >>= 8; bitCount -= 8;
      }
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
    if (bitCount > 0) { block[blockLen++] = bitBuf & 255; if (blockLen === 255) flush(); }
    flush();
    let total = 1;
    for (let i = 0; i < outChunks.length; i++) total += outChunks[i].length;
    const out = new Uint8Array(total);
    let p = 0;
    for (let i = 0; i < outChunks.length; i++) { out.set(outChunks[i], p); p += outChunks[i].length; }
    out[p] = 0;
    return out;
  }

  function pushStr(a, s) { for (let i = 0; i < s.length; i++) a.push(s.charCodeAt(i)); }
  function pushU16(a, n) { a.push(n & 255, (n >> 8) & 255); }

  // Streaming 2-pass GIF encoder — never holds all RGBA frames in RAM at once!
  async function encodeGifStream({ renderFrame, prepareFrame, width, height, startSec, endSec, fps = 12, onProgress, isAborted }) {
    const dur = Math.max(0.5, endSec - startSec);
    const totalFrames = Math.max(4, Math.round(dur * fps));
    const sampleCount = Math.min(8, totalFrames);
    const sampleW = 104, sampleH = Math.max(58, Math.round((104 * height) / width));
    const sampleCv = document.createElement('canvas');
    sampleCv.width = sampleW; sampleCv.height = sampleH;
    const sc = sampleCv.getContext('2d', { willReadFrequently: true });
    const samples = [];

    // Pass 1: Build palette from 8 fast samples
    for (let i = 0; i < sampleCount; i++) {
      if (isAborted && isAborted()) return null;
      const t = startSec + (i / Math.max(1, sampleCount - 1)) * dur;
      if (typeof prepareFrame === 'function') await prepareFrame(t);
      renderFrame(sc, sampleW, sampleH, t);
      samples.push(sc.getImageData(0, 0, sampleW, sampleH).data.slice());
      if (onProgress) onProgress({ pct: Math.round(((i + 1) / sampleCount) * 10), phase: 'palette' });
    }
    await new Promise(r => setTimeout(r, 0));
    const { palette, mapRgb } = buildPaletteFromSamples(samples);
    samples.length = 0;
    sampleCv.width = 0; sampleCv.height = 0;

    // Pass 2: Encode one frame at a time and discard immediately
    const off = document.createElement('canvas');
    off.width = width; off.height = height;
    const oc = off.getContext('2d', { willReadFrequently: true, alpha: false });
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
      if (isAborted && isAborted()) { off.width = 0; off.height = 0; return null; }
      const t = startSec + (f / fps);
      if (typeof prepareFrame === 'function') await prepareFrame(t);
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
      if (onProgress) onProgress({ pct: 10 + Math.round(((f + 1) / totalFrames) * 90), phase: 'encoding', frame: f + 1, totalFrames });
      if (f % 6 === 0) await new Promise(r => setTimeout(r, 0));
    }
    off.width = 0; off.height = 0;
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

  // ---- Fragmented MP4 -> Standard Seekable MP4 (ftyp + moov + mdat) Zero-Copy Remuxer ----
  // Ensures MediaRecorder MP4 outputs seek & play properly across Android Gallery, iOS, and desktop players.
  function fixMp4Parts(bytes) {
    if (!bytes || bytes.length < 24) return null;
    const V = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const u = p => V.getUint32(p);
    const kids = (s, e) => {
      const r = [];
      while (s + 8 <= e) {
        let n = u(s), h = 8;
        if (n === 1) { n = u(s + 8) * 4294967296 + u(s + 12); h = 16; }
        if (!n) n = e - s;
        if (n < h || s + n > e) break;
        r.push({ t: String.fromCharCode(bytes[s + 4], bytes[s + 5], bytes[s + 6], bytes[s + 7]), s, p: s + h, e: s + n });
        s += n;
      }
      return r;
    };
    const get = (b, t) => kids(b.p, b.e).find(x => x.t === t);
    const all = (b, t) => kids(b.p, b.e).filter(x => x.t === t);

    const top = kids(0, bytes.length);
    const ftyp = top.find(b => b.t === 'ftyp');
    const moov = top.find(b => b.t === 'moov');
    const moofs = top.filter(b => b.t === 'moof');
    if (!ftyp || !moov || !moofs.length) return null;

    const mvhd = get(moov, 'mvhd');
    const mvex = get(moov, 'mvex');
    if (!mvhd || !mvex) return bytes;
    const mvts = u(mvhd.p + (bytes[mvhd.p] ? 20 : 12)) || 1000;
    const tr = {};
    for (const k of all(moov, 'trak')) {
      const h = get(k, 'tkhd');
      const mdia = get(k, 'mdia');
      const m = mdia ? get(mdia, 'mdhd') : null;
      if (!h || !m) continue;
      const tid = u(h.p + (bytes[h.p] ? 20 : 12));
      tr[tid] = { ts: u(m.p + (bytes[m.p] ? 20 : 12)) || 1000, s: [], chunks: [], time: 0, def: [0, 0, 0] };
    }
    for (const x of all(mvex, 'trex')) {
      const t = tr[u(x.p + 4)];
      if (t) t.def = [u(x.p + 12), u(x.p + 16), u(x.p + 20)];
    }

    for (const mf of moofs) {
      let end = mf.s;
      for (const tf of all(mf, 'traf')) {
        const h = get(tf, 'tfhd');
        if (!h) continue;
        const fl = u(h.p) & 0xffffff;
        const t = tr[u(h.p + 4)];
        if (!t) continue;
        let q = h.p + 8;
        let base = (fl & 0x20000) ? mf.s : end;
        if (fl & 1) { base = u(q) * 4294967296 + u(q + 4); q += 8; }
        if (fl & 2) q += 4;
        let [dd, ds, df] = t.def;
        if (fl & 8) { dd = u(q); q += 4; }
        if (fl & 16) { ds = u(q); q += 4; }
        if (fl & 32) df = u(q);
        const td = get(tf, 'tfdt');
        if (td) {
          const at = bytes[td.p] ? u(td.p + 4) * 4294967296 + u(td.p + 8) : u(td.p + 4);
          if (t.s.length) {
            const gap = at - t.time;
            const last = t.s[t.s.length - 1];
            if (last.dur + gap > 0) { last.dur += gap; t.time = at; }
          } else {
            t.time = at;
          }
        }
        let off = base;
        for (const r of all(tf, 'trun')) {
          const f = u(r.p) & 0xffffff;
          const n = u(r.p + 4);
          let p = r.p + 8;
          let first = null;
          if (f & 1) { off = base + V.getInt32(p); p += 4; }
          if (f & 4) { first = u(p); p += 4; }
          const chunk = { off, size: 0, n, at: 0 };
          t.chunks.push(chunk);
          for (let i = 0; i < n; i++) {
            let sDur = dd, sSize = ds, sFlags = (i === 0 && first !== null) ? first : df, cts = 0;
            if (f & 256) { sDur = u(p); p += 4; }
            if (f & 512) { sSize = u(p); p += 4; }
            if (f & 1024) { sFlags = u(p); p += 4; }
            if (f & 2048) { cts = V.getInt32(p); p += 4; }
            t.s.push({ dur: sDur, size: sSize, cts, sync: !(sFlags & 0x10000) });
            t.time += sDur;
            off += sSize;
            chunk.size += sSize;
          }
        }
        end = off;
      }
    }

    const trackVals = Object.values(tr).filter(t => t.s.length > 0);
    if (!trackVals.length) return null;

    const cat = a => {
      let tot = 0;
      for (let i = 0; i < a.length; i++) tot += a[i].length;
      const o = new Uint8Array(tot);
      let p = 0;
      for (let i = 0; i < a.length; i++) { o.set(a[i], p); p += a[i].length; }
      return o;
    };
    const box = (t, ...c) => {
      const b = cat(c);
      const out = new Uint8Array(b.length + 8);
      const dv = new DataView(out.buffer);
      dv.setUint32(0, b.length + 8);
      out[4] = t.charCodeAt(0); out[5] = t.charCodeAt(1); out[6] = t.charCodeAt(2); out[7] = t.charCodeAt(3);
      out.set(b, 8);
      return out;
    };
    const runBytes = (samples, field, headerVal) => {
      const counts = [], vals = [];
      for (let i = 0; i < samples.length; i++) {
        const x = samples[i][field];
        const last = counts.length - 1;
        if (last >= 0 && vals[last] === x) counts[last]++;
        else { counts.push(1); vals.push(x); }
      }
      const out = new Uint8Array((2 + counts.length * 2) * 4);
      const dv = new DataView(out.buffer);
      dv.setUint32(0, headerVal >>> 0);
      dv.setUint32(4, counts.length >>> 0);
      for (let i = 0; i < counts.length; i++) {
        dv.setUint32((2 + i * 2) * 4, counts[i] >>> 0);
        dv.setUint32((3 + i * 2) * 4, vals[i] >>> 0);
      }
      return out;
    };

    const order = trackVals.flatMap(t => t.chunks).sort((a, b) => a.off - b.off);
    const trackDur = t => { let sum = 0; for (let i = 0; i < t.s.length; i++) sum += t.s[i].dur; return sum; };

    function buildStbl(k, t) {
      const stsd = get(k, 'stsd');
      if (!stsd) return bytes.subarray(k.s, k.e);
      const out = [bytes.subarray(stsd.s, stsd.e), box('stts', runBytes(t.s, 'dur', 0))];
      if (t.s.some(x => x.cts)) out.push(box('ctts', runBytes(t.s, 'cts', 0x01000000)));
      if (t.s.some(x => !x.sync)) {
        let syncCount = 0;
        for (let i = 0; i < t.s.length; i++) if (t.s[i].sync) syncCount++;
        const stssData = new Uint8Array((2 + syncCount) * 4);
        const dv = new DataView(stssData.buffer);
        dv.setUint32(4, syncCount >>> 0);
        let p = 2;
        for (let i = 0; i < t.s.length; i++) if (t.s[i].sync) dv.setUint32((p++) * 4, (i + 1) >>> 0);
        out.push(box('stss', stssData));
      }
      const stscData = new Uint8Array((2 + t.chunks.length * 3) * 4);
      const stcoData = new Uint8Array((2 + t.chunks.length) * 4);
      const dvSc = new DataView(stscData.buffer), dvCo = new DataView(stcoData.buffer);
      dvSc.setUint32(4, t.chunks.length >>> 0);
      dvCo.setUint32(4, t.chunks.length >>> 0);
      for (let i = 0; i < t.chunks.length; i++) {
        dvSc.setUint32((2 + i * 3) * 4, (i + 1) >>> 0);
        dvSc.setUint32((3 + i * 3) * 4, t.chunks[i].n >>> 0);
        dvSc.setUint32((4 + i * 3) * 4, 1);
        dvCo.setUint32((2 + i) * 4, t.chunks[i].at >>> 0);
      }
      const stszData = new Uint8Array((3 + t.s.length) * 4);
      const dvSz = new DataView(stszData.buffer);
      dvSz.setUint32(8, t.s.length >>> 0);
      for (let i = 0; i < t.s.length; i++) dvSz.setUint32((3 + i) * 4, t.s[i].size >>> 0);
      out.push(box('stsc', stscData), box('stsz', stszData), box('stco', stcoData));
      return box('stbl', ...out);
    }

    const setDur = (b, o0, o1, val) => {
      const c = bytes.slice(b.s, b.e);
      const dv = new DataView(c.buffer);
      const o = b.p - b.s;
      if (c[o]) { dv.setUint32(o + o1, 0); dv.setUint32(o + o1 + 4, val >>> 0); }
      else dv.setUint32(o + o0, val >>> 0);
      return c;
    };

    const maxSec = Math.max(...trackVals.map(x => trackDur(x) / x.ts));
    function walk(b, t) {
      if (b.t === 'trak') {
        const h = get(b, 'tkhd');
        if (h) t = tr[u(h.p + (bytes[h.p] ? 20 : 12))] || t;
      }
      if (b.t === 'stbl' && t && t.s.length) return buildStbl(b, t);
      if (b.t === 'moov' || b.t === 'trak' || b.t === 'mdia' || b.t === 'minf') {
        return box(b.t, ...kids(b.p, b.e).filter(x => x.t !== 'mvex').map(x => walk(x, t)));
      }
      if (b.t === 'mvhd') return setDur(b, 16, 24, Math.round(maxSec * mvts));
      if (b.t === 'tkhd' && t) return setDur(b, 20, 28, Math.round((trackDur(t) / t.ts) * mvts));
      if (b.t === 'mdhd' && t) return setDur(b, 16, 24, trackDur(t));
      return bytes.subarray(b.s, b.e);
    }

    const head = bytes.subarray(ftyp.s, ftyp.e);
    // Single pass: build moov once with placeholder stco offsets, then patch chunk offsets in place
    const moovOut = walk(moov, null);
    let pos = head.length + moovOut.length + 8;
    let mdatSize = 8;
    for (let i = 0; i < order.length; i++) {
      order[i].at = pos;
      pos += order[i].size;
      mdatSize += order[i].size;
    }
    // Patch stco tables inside moovOut without rebuilding moov
    const mvDv = new DataView(moovOut.buffer, moovOut.byteOffset, moovOut.byteLength);
    const findAndPatchStco = (s, e, curTrack) => {
      let p = s;
      while (p + 8 <= e) {
        const len = mvDv.getUint32(p);
        if (len < 8 || p + len > e) break;
        const type = String.fromCharCode(moovOut[p + 4], moovOut[p + 5], moovOut[p + 6], moovOut[p + 7]);
        if (type === 'trak') {
          let tk = null;
          let cp = p + 8;
          while (cp + 8 <= p + len) {
            const cl = mvDv.getUint32(cp);
            if (cl < 8) break;
            if (String.fromCharCode(moovOut[cp + 4], moovOut[cp + 5], moovOut[cp + 6], moovOut[cp + 7]) === 'tkhd') {
              const id = mvDv.getUint32(cp + 8 + (moovOut[cp + 8] ? 20 : 12));
              tk = tr[id] || null;
              break;
            }
            cp += cl;
          }
          findAndPatchStco(p + 8, p + len, tk);
        } else if (type === 'mdia' || type === 'minf' || type === 'stbl') {
          findAndPatchStco(p + 8, p + len, curTrack);
        } else if (type === 'stco' && curTrack) {
          const n = mvDv.getUint32(p + 12);
          for (let i = 0; i < n && i < curTrack.chunks.length; i++) {
            mvDv.setUint32(p + 16 + i * 4, curTrack.chunks[i].at >>> 0);
          }
        }
        p += len;
      }
    };
    findAndPatchStco(8, moovOut.length, null);

    const mdatHdr = new Uint8Array(8);
    new DataView(mdatHdr.buffer).setUint32(0, mdatSize >>> 0);
    mdatHdr[4] = 109; mdatHdr[5] = 100; mdatHdr[6] = 97; mdatHdr[7] = 116; // 'mdat'
    const parts = [head, moovOut, mdatHdr];
    for (let i = 0; i < order.length; i++) {
      parts.push(bytes.subarray(order[i].off, order[i].off + order[i].size));
    }
    return parts;
  }

  function fixMp4(bytes) {
    const parts = fixMp4Parts(bytes);
    if (!parts) return bytes;
    let tot = 0;
    for (let i = 0; i < parts.length; i++) tot += parts[i].length;
    const out = new Uint8Array(tot);
    let p = 0;
    for (let i = 0; i < parts.length; i++) { out.set(parts[i], p); p += parts[i].length; }
    return out;
  }

  // ---- Streaming Video Exporter (MP4 Priority + FPS Pacing + MP4 Remux + Safe Abort) ----
  async function exportVideoStream({
    canvas, renderFrame, prepareFrame, onVideoPlayStart, onVideoStop, width, height, startSec, endSec, fps = 30,
    videoBitsPerSecond = 6000000, audioBitsPerSecond = 192000,
    preferFormat = 'mp4', mixedAudioBuffer = null,
    onProgress, isAborted,
  }) {
    if (!canvas || typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
      throw new Error('UNSUPPORTED');
    }
    const { mime, ext } = pickVideoMime(preferFormat, !!mixedAudioBuffer);
    const dur = Math.max(0.25, endSec - startSec);
    const totalFrames = Math.max(2, Math.ceil(dur * fps));
    // Force even dimensions so hardware H.264/VP9 encoders stay on the fast path
    const ew = Math.max(16, Math.round(width) & ~1);
    const eh = Math.max(16, Math.round(height) & ~1);
    canvas.width = ew; canvas.height = eh;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true }) || canvas.getContext('2d');

    if (typeof prepareFrame === 'function') await prepareFrame(startSec);

    const stream = canvas.captureStream(fps);
    const vTrack = typeof stream.getVideoTracks === 'function' ? stream.getVideoTracks()[0] : null;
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

    const opts = mixedAudioBuffer
      ? { mimeType: mime, videoBitsPerSecond, audioBitsPerSecond }
      : { mimeType: mime, videoBitsPerSecond };
    let rec;
    try { rec = new MediaRecorder(stream, opts); } catch (_) { rec = new MediaRecorder(stream); }
    const chunks = [];
    rec.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };
    const stopped = new Promise(res => { rec.onstop = () => res(new Blob(chunks, { type: rec.mimeType || mime })); });

    // Pre-draw frame 0 before starting recorder
    renderFrame(ctx, ew, eh, startSec);
    if (vTrack && typeof vTrack.requestFrame === 'function') { try { vTrack.requestFrame(); } catch (_) {} }
    rec.start(1000);
    if (recSrc) recSrc.start(0);
    if (typeof onVideoPlayStart === 'function') onVideoPlayStart(startSec);

    const tWall0 = performance.now();
    const frameMs = 1000 / Math.max(1, fps);
    let nextFrameMs = frameMs;

    await new Promise(resolve => {
      const tick = () => {
        if (isAborted && isAborted()) { resolve(); return; }
        const elapsedMs = performance.now() - tWall0;
        const elapsed = elapsedMs / 1000;
        if (elapsed >= dur) {
          renderFrame(ctx, ew, eh, startSec + dur);
          if (vTrack && typeof vTrack.requestFrame === 'function') { try { vTrack.requestFrame(); } catch (_) {} }
          if (onProgress) onProgress({ pct: 96, phase: 'rendering', frame: totalFrames, totalFrames, elapsed: dur, eta: 0 });
          resolve();
          return;
        }
        // Only render at the configured export FPS instead of saturating 60-120Hz monitor refreshes
        if (elapsedMs >= nextFrameMs) {
          nextFrameMs = Math.max(nextFrameMs + frameMs, elapsedMs);
          renderFrame(ctx, ew, eh, startSec + elapsed);
          if (vTrack && typeof vTrack.requestFrame === 'function') { try { vTrack.requestFrame(); } catch (_) {} }
          const pct = clamp(Math.round((elapsed / dur) * 95), 0, 95);
          const frame = Math.min(totalFrames, Math.floor(elapsed * fps));
          if (onProgress) onProgress({ pct, phase: 'rendering', frame, totalFrames, elapsed, eta: Math.max(0, dur - elapsed) });
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    if (typeof onVideoStop === 'function') onVideoStop();
    try { if (rec.state !== 'inactive') rec.stop(); } catch (_) {}
    if (recSrc) try { recSrc.stop(); } catch (_) {}
    if (recCtx) try { recCtx.close(); } catch (_) {}
    try { stream.getTracks().forEach(t => t.stop()); } catch (_) {}
    canvas.width = 0; canvas.height = 0;
    if (isAborted && isAborted()) { chunks.length = 0; return null; }

    let blob = await stopped;
    chunks.length = 0;
    if (ext === 'mp4' && blob && blob.size > 0) {
      if (onProgress) onProgress({ pct: 98, phase: 'fixing', frame: totalFrames, totalFrames, elapsed: dur, eta: 0 });
      try {
        const rawBytes = new Uint8Array(await blob.arrayBuffer());
        const parts = fixMp4Parts(rawBytes);
        if (parts && parts.length) blob = new Blob(parts, { type: rec.mimeType || mime });
      } catch (_) {}
    }
    if (onProgress) onProgress({ pct: 100, phase: 'done', frame: totalFrames, totalFrames, elapsed: dur, eta: 0 });
    return { blob, ext, mime: rec.mimeType || mime };
  }

  async function saveBlob(blob, filename, kind = 'MP4') {
    if (!blob) return null;
    if (window.TFStorage && typeof window.TFStorage.saveFile === 'function') {
      try {
        const storageKind = kind === 'FILE' ? 'project' : 'movie';
        const res = await window.TFStorage.saveFile(filename, blob, storageKind, { prompt: true });
        if (res) return res;
      } catch (err) {
        console.warn('TFStorage.saveFile failed, using browser download fallback:', err);
      }
    }
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 2500);
    return { blob, savedTo: 'download', path: filename, filename };
  }

  window.TFVisExport = { pickVideoMime, fixMp4, fixMp4Parts, encodeGif, encodeGifStream, encodeMp3, exportVideoStream, saveBlob };
})();
