/* Toon Forge — Customizable Animated Backgrounds (Backdrop + Stackable FX Layers + Native Stage Layers) */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const _esc = s => (typeof window.esc === 'function' ? window.esc(s) : String(s ?? ''));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  let items = [];
  let activeId = null;
  let tab = 'backdrop'; // 'backdrop' | 'fx'
  let win = null;

  // Per-item media caches
  const gifCache = new Map(); // url -> { frames: [{ canvas, delayMs }], totalMs, loading }
  const imgCache = new Map(); // url -> { img, ready }

  function defaultItem(id, name, initialBgType) {
    return {
      id: id || ('ab_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
      name: name || _t('Animated background'),
      bgType: initialBgType || 'gradient', // 'gradient' | 'solid' | 'gif' | 'image'
      c1: '#0f172a',
      c2: '#1e1b4b',
      c3: '#ec4899',
      useC3: false,
      gradAngle: 135,
      colorShift: 0, // 0..100 hue/gradient pulse
      solidColor: '#0f172a',
      gifDataUrl: '',
      imgDataUrl: '',
      motion: 'scroll-angle', // 'static' | 'scroll-angle' | 'float' | 'zoom-pulse' | 'sway' | 'spin'
      moveAngle: 0,
      speed: 1,
      scale: 1,
      tile: true,
      blur: 0,
      opacity: 100,
      tintColor: '#000000',
      tintOpacity: 0,
      fx: 'stars', // 'none' | 'stars' | 'rain' | 'snow' | 'clouds' | 'bokeh' | 'embers' | 'speed-lines' | 'synth-grid'
      fxColor: '#38bdf8',
      fxCount: 45,
      fxSize: 1,
      fxAngle: 105,
      fxSpeed: 1,
      fxOpacity: 80,
      dim: 0,
    };
  }

  function getItem(id) {
    if (!items.length) return null;
    if (id) return items.find(x => x.id === id) || null;
    return items.find(x => x.id === activeId) || items[0];
  }

  // ===== Pure-JS Offline GIF87a/89a LZW Decoder =====
  function lzwDecode(minCodeSize, data, pixelCount) {
    const out = new Uint8Array(pixelCount);
    const clearCode = 1 << minCodeSize;
    const eoiCode = clearCode + 1;
    let codeSize = minCodeSize + 1;
    let dictSize = clearCode + 2;
    const prefix = new Int32Array(4096);
    const suffix = new Uint8Array(4096);
    const stack = new Uint8Array(4096);
    const resetDict = () => {
      codeSize = minCodeSize + 1;
      dictSize = clearCode + 2;
      for (let i = 0; i < clearCode; i++) { prefix[i] = -1; suffix[i] = i; }
    };
    resetDict();
    let bitPos = 0;
    const readCode = () => {
      let code = 0;
      for (let i = 0; i < codeSize; i++) {
        const byteIdx = bitPos >> 3;
        if (byteIdx >= data.length) return -1;
        code |= ((data[byteIdx] >> (bitPos & 7)) & 1) << i;
        bitPos++;
      }
      return code;
    };
    let outPos = 0, prevCode = -1, firstChar = 0;
    while (outPos < pixelCount) {
      const code = readCode();
      if (code < 0 || code === eoiCode) break;
      if (code === clearCode) { resetDict(); prevCode = -1; continue; }
      let cur = code, stackTop = 0;
      if (cur >= dictSize) {
        if (prevCode < 0) break;
        stack[stackTop++] = firstChar;
        cur = prevCode;
      }
      while (cur >= clearCode && stackTop < 4096) {
        stack[stackTop++] = suffix[cur];
        cur = prefix[cur];
      }
      if (cur < 0) break;
      firstChar = suffix[cur];
      stack[stackTop++] = firstChar;
      for (let i = stackTop - 1; i >= 0 && outPos < pixelCount; i--) out[outPos++] = stack[i];
      if (prevCode >= 0 && dictSize < 4096) {
        prefix[dictSize] = prevCode;
        suffix[dictSize] = firstChar;
        dictSize++;
        if (dictSize === (1 << codeSize) && codeSize < 12) codeSize++;
      }
      prevCode = code;
    }
    return out;
  }

  function decodeGifBytes(bytes) {
    if (bytes.length < 13) return [];
    const hdr = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5]);
    if (hdr !== 'GIF87a' && hdr !== 'GIF89a') return [];
    let p = 6;
    const u16 = () => { const v = bytes[p] | (bytes[p + 1] << 8); p += 2; return v; };
    const screenW = Math.max(1, u16()), screenH = Math.max(1, u16());
    const packed = bytes[p++], hasGct = !!(packed & 0x80), gctSize = 1 << ((packed & 0x07) + 1);
    p += 2;
    let gct = null;
    if (hasGct) { gct = bytes.subarray(p, p + gctSize * 3); p += gctSize * 3; }
    const readSubBlocks = () => {
      const chunks = []; let total = 0;
      while (p < bytes.length) {
        const len = bytes[p++]; if (!len) break;
        const slice = bytes.subarray(p, Math.min(bytes.length, p + len));
        chunks.push(slice); total += slice.length; p += slice.length;
      }
      const joined = new Uint8Array(total); let off = 0;
      for (const ch of chunks) { joined.set(ch, off); off += ch.length; }
      return joined;
    };
    const compC = document.createElement('canvas'); compC.width = screenW; compC.height = screenH;
    const compG = compC.getContext('2d', { willReadFrequently: true });
    let prevSnap = null, delayMs = 80, transIdx = -1, disposal = 0;
    const outFrames = [];
    while (p < bytes.length) {
      const blockId = bytes[p++];
      if (blockId === 0x3b) break;
      if (blockId === 0x21) {
        const label = bytes[p++];
        if (label === 0xf9) {
          const bSize = bytes[p++];
          if (bSize >= 4) {
            const gcePacked = bytes[p];
            disposal = (gcePacked >> 2) & 0x07;
            delayMs = Math.max(20, (bytes[p + 1] | (bytes[p + 2] << 8)) * 10 || 80);
            transIdx = (gcePacked & 0x01) ? bytes[p + 3] : -1;
          }
          p += bSize; if (bytes[p] === 0) p++;
        } else readSubBlocks();
      } else if (blockId === 0x2c) {
        const ix = u16(), iy = u16(), iw = Math.max(1, u16()), ih = Math.max(1, u16());
        const ipacked = bytes[p++], hasLct = !!(ipacked & 0x80), interlaced = !!(ipacked & 0x40), lctSize = 1 << ((ipacked & 0x07) + 1);
        let ct = gct; if (hasLct) { ct = bytes.subarray(p, p + lctSize * 3); p += lctSize * 3; }
        const minCode = bytes[p++], lzwData = readSubBlocks();
        const pixels = lzwDecode(clamp(minCode, 2, 11), lzwData, iw * ih);
        if (disposal === 3) prevSnap = compG.getImageData(0, 0, screenW, screenH);
        const patch = compG.getImageData(ix, iy, iw, ih), pd = patch.data;
        const rowMap = interlaced ? (() => {
          const o = []; for (const [st, sp] of [[0, 8], [4, 8], [2, 4], [1, 2]]) for (let y = st; y < ih; y += sp) o.push(y); return o;
        })() : null;
        for (let r = 0; r < ih; r++) {
          const dstY = rowMap ? rowMap[r] : r;
          for (let x = 0; x < iw; x++) {
            const ci = pixels[r * iw + x]; if (ci === transIdx) continue;
            const di = (dstY * iw + x) * 4;
            if (ct && ci * 3 + 2 < ct.length) { pd[di] = ct[ci * 3]; pd[di + 1] = ct[ci * 3 + 1]; pd[di + 2] = ct[ci * 3 + 2]; pd[di + 3] = 255; }
          }
        }
        compG.putImageData(patch, ix, iy);
        const snapC = document.createElement('canvas'); snapC.width = screenW; snapC.height = screenH;
        snapC.getContext('2d').drawImage(compC, 0, 0);
        outFrames.push({ canvas: snapC, delayMs });
        if (disposal === 2) compG.clearRect(ix, iy, iw, ih);
        else if (disposal === 3 && prevSnap) { compG.putImageData(prevSnap, 0, 0); prevSnap = null; }
        delayMs = 80; transIdx = -1; disposal = 0;
      } else break;
    }
    return outFrames;
  }

  async function ensureGif(url) {
    if (!url) return null;
    let rec = gifCache.get(url);
    if (rec) return rec;
    rec = { frames: [], totalMs: 100, loading: true };
    gifCache.set(url, rec);
    try {
      const res = await fetch(url);
      const buf = new Uint8Array(await res.arrayBuffer());
      let decoded = [];
      if (typeof window.ImageDecoder === 'function') {
        try {
          const dec = new window.ImageDecoder({ data: buf.buffer, type: 'image/gif' });
          await dec.tracks.ready;
          const cnt = dec.tracks.selectedTrack ? dec.tracks.selectedTrack.frameCount : 0;
          for (let i = 0; i < Math.min(cnt, 240); i++) {
            const { image } = await dec.decode({ frameIndex: i });
            const c = document.createElement('canvas');
            c.width = image.displayWidth || image.codedWidth || 128;
            c.height = image.displayHeight || image.codedHeight || 128;
            c.getContext('2d').drawImage(image, 0, 0);
            decoded.push({ canvas: c, delayMs: Math.max(20, Math.round((image.duration || 80000) / 1000)) });
            image.close();
          }
          dec.close();
        } catch (_) { decoded = []; }
      }
      if (!decoded.length) decoded = decodeGifBytes(buf);
      rec.frames = decoded;
      rec.totalMs = Math.max(40, decoded.reduce((a, f) => a + (f.delayMs || 80), 0));
      rec.loading = false;
      if (typeof drawFast === 'function') drawFast();
    } catch (_) { rec.loading = false; }
    return rec;
  }

  function ensureImg(url) {
    if (!url) return null;
    let rec = imgCache.get(url);
    if (rec) return rec;
    const img = new Image();
    rec = { img, ready: false };
    img.onload = () => { rec.ready = true; if (typeof drawFast === 'function') drawFast(); };
    img.src = url;
    imgCache.set(url, rec);
    return rec;
  }

  function drawMediaWithMotion(c, w, h, media, mw, mh, sec, it) {
    const coverScale = Math.max(w / Math.max(1, mw), h / Math.max(1, mh)) * clamp(it.scale || 1, 0.3, 3.5);
    const dw = mw * coverScale;
    const dh = mh * coverScale;
    const spd = it.speed == null ? 1 : it.speed;
    const mot = it.motion || 'static';
    const rad = ((it.moveAngle || 0) * Math.PI) / 180;

    c.save();
    if (it.blur > 0) c.filter = `blur(${clamp(it.blur, 0, 30)}px)`;
    if (mot === 'scroll-angle') {
      const dist = sec * 110 * spd;
      const vx = Math.cos(rad) * dist;
      const vy = Math.sin(rad) * dist;
      if (it.tile !== false) {
        const ox = ((vx % dw) + dw) % dw;
        const oy = ((vy % dh) + dh) % dh;
        for (let x = ox - dw * 2; x < w + dw; x += dw) {
          for (let y = oy - dh * 2; y < h + dh; y += dh) {
            if (x + dw >= -2 && y + dh >= -2 && x <= w + 2 && y <= h + 2) {
              c.drawImage(media, x, y, dw + 0.6, dh + 0.6);
            }
          }
        }
      } else {
        c.drawImage(media, (w - dw) / 2 + Math.sin(sec * spd) * Math.cos(rad) * w * 0.2, (h - dh) / 2 + Math.sin(sec * spd) * Math.sin(rad) * h * 0.2, dw, dh);
      }
    } else if (mot === 'float') {
      const s = coverScale * 1.12;
      const px = (w - mw * s) / 2 + Math.sin(sec * 1.5 * spd) * w * 0.05;
      const py = (h - mh * s) / 2 + Math.cos(sec * 1.1 * spd) * h * 0.05;
      c.drawImage(media, px, py, mw * s, mh * s);
    } else if (mot === 'zoom-pulse') {
      const p = 1.02 + (Math.sin(sec * 2.4 * spd) * 0.5 + 0.5) * 0.16;
      const s = coverScale * p;
      c.drawImage(media, (w - mw * s) / 2, (h - mh * s) / 2, mw * s, mh * s);
    } else if (mot === 'spin') {
      const s = coverScale * 1.45;
      c.translate(w / 2, h / 2);
      c.rotate(sec * 0.55 * spd);
      c.drawImage(media, -(mw * s) / 2, -(mh * s) / 2, mw * s, mh * s);
    } else if (mot === 'sway') {
      const s = coverScale * 1.18;
      c.translate(w / 2, h / 2);
      c.rotate(Math.sin(sec * 1.5 * spd) * 0.09);
      c.drawImage(media, -(mw * s) / 2, -(mh * s) / 2, mw * s, mh * s);
    } else {
      c.drawImage(media, (w - dw) / 2, (h - dh) / 2, dw, dh);
    }
    c.restore();
  }

  function drawOverlayFx(c, w, h, sec, it) {
    const fx = it.fx || 'none';
    if (fx === 'none') return;
    const count = clamp(Math.round(it.fxCount || 45), 6, 160);
    const szMul = clamp(it.fxSize || 1, 0.3, 3);
    const spd = clamp(it.fxSpeed || 1, 0.1, 4);
    const op = clamp((it.fxOpacity == null ? 80 : it.fxOpacity) / 100, 0.05, 1);
    const ang = ((it.fxAngle == null ? 105 : it.fxAngle) * Math.PI) / 180;
    const col = it.fxColor || '#38bdf8';

    c.save();
    c.globalAlpha *= op;

    if (fx === 'stars') {
      const cx0 = w / 2, cy0 = h / 2;
      for (let i = 0; i < count; i++) {
        const z = ((((i * 0.071) - sec * 0.38 * spd) % 1) + 1) % 1 || 0.01;
        const a = i * 2.39996 + ang * 0.15;
        const dist = (0.06 + ((i * 37) % 100) / 130) / z;
        const sx = cx0 + Math.cos(a) * dist * w * 0.42;
        const sy = cy0 + Math.sin(a) * dist * h * 0.42;
        if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;
        const rad = Math.max(1, (1 - z) * 4.2 * szMul);
        c.fillStyle = i % 3 === 0 ? '#ffffff' : col;
        c.beginPath(); c.arc(sx, sy, rad, 0, Math.PI * 2); c.fill();
      }
    } else if (fx === 'rain') {
      const dx = Math.cos(ang), dy = Math.sin(ang);
      c.strokeStyle = col;
      c.lineCap = 'round';
      for (let i = 0; i < count; i++) {
        const prog = ((i * 0.173 + sec * (0.9 + (i % 5) * 0.18) * spd) % 1 + 1) % 1;
        const bx = ((i * 97.3) % (w + 160)) - 80;
        const by = -60 + prog * (h + 140);
        const len = (18 + (i % 4) * 9) * szMul;
        c.lineWidth = Math.max(1.2, 1.8 * szMul);
        c.beginPath();
        c.moveTo(bx + dx * prog * 180, by);
        c.lineTo(bx + dx * prog * 180 + dx * len, by + dy * len);
        c.stroke();
      }
    } else if (fx === 'snow' || fx === 'bokeh' || fx === 'embers') {
      for (let i = 0; i < count; i++) {
        const dirY = fx === 'embers' ? -1 : 1;
        const prog = ((i * 0.137 + sec * (0.14 + (i % 5) * 0.04) * spd) % 1 + 1) % 1;
        const baseX = (i * 151.7) % w;
        const drift = Math.sin(sec * 1.4 + i) * 28 * szMul + Math.cos(ang) * prog * 90;
        const px = ((baseX + drift) % (w + 80) + w + 80) % (w + 80) - 40;
        const py = dirY > 0 ? (-30 + prog * (h + 60)) : (h + 30 - prog * (h + 60));
        const r = fx === 'bokeh'
          ? Math.min(w, h) * (0.02 + (i % 4) * 0.015) * szMul
          : (2.5 + (i % 4) * 1.6) * szMul;
        c.fillStyle = fx === 'embers' && i % 2 ? '#fde047' : (i % 4 === 0 ? '#ffffff' : col);
        c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill();
      }
    } else if (fx === 'clouds') {
      for (let i = 0; i < Math.min(count, 28); i++) {
        const prog = ((i * 0.21 + sec * (0.05 + (i % 4) * 0.015) * spd) % 1 + 1) % 1;
        const cx_ = -w * 0.25 + prog * w * 1.5;
        const cy_ = h * (0.12 + ((i * 61) % 75) / 100);
        const rw_ = Math.min(w, h) * (0.16 + (i % 3) * 0.06) * szMul;
        c.fillStyle = col;
        c.beginPath();
        c.ellipse(cx_, cy_, rw_, rw_ * 0.36, 0, 0, Math.PI * 2);
        c.ellipse(cx_ - rw_ * 0.38, cy_ + rw_ * 0.06, rw_ * 0.55, rw_ * 0.28, 0, 0, Math.PI * 2);
        c.ellipse(cx_ + rw_ * 0.38, cy_ + rw_ * 0.08, rw_ * 0.52, rw_ * 0.25, 0, 0, Math.PI * 2);
        c.fill();
      }
    } else if (fx === 'speed-lines') {
      c.translate(w / 2, h / 2);
      const step = Math.round(sec * 16 * spd);
      const nLines = Math.max(16, Math.round(count * 0.8));
      for (let i = 0; i < nLines; i++) {
        const a = (i / nLines) * Math.PI * 2 + ((step % 3) * 0.04);
        const r0 = Math.min(w, h) * (0.22 + ((i * 17 + step * 3) % 15) * 0.015);
        const r1 = Math.max(w, h) * 0.9;
        c.strokeStyle = i % 2 ? col : '#ffffff';
        c.lineWidth = (1.5 + (i % 3)) * szMul;
        c.beginPath();
        c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
        c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
        c.stroke();
      }
    } else if (fx === 'synth-grid') {
      const horizon = h * 0.5;
      c.strokeStyle = col;
      c.lineWidth = Math.max(1.2, (w / 620) * szMul);
      const cols = 12;
      for (let i = -cols; i <= cols; i++) {
        c.beginPath();
        c.moveTo(w / 2 + i * (w * 0.03), horizon);
        c.lineTo(w / 2 + i * (w * 0.2), h);
        c.stroke();
      }
      const phase = ((sec * 0.9 * spd) % 1 + 1) % 1;
      for (let i = 0; i < 10; i++) {
        const p = Math.pow((i + phase) / 10, 2);
        const y = horizon + p * (h - horizon);
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
    }
    c.restore();
  }

  function renderItemCanvas(c, w, h, sec, it) {
    if (!it) return;
    c.save();
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();

    const op = clamp((it.opacity == null ? 100 : it.opacity) / 100, 0, 1);
    c.globalAlpha *= op;

    // 1. Backdrop
    if (it.bgType === 'solid') {
      c.fillStyle = it.solidColor || it.c1 || '#0f172a';
      c.fillRect(0, 0, w, h);
    } else if (it.bgType === 'gif' && it.gifDataUrl) {
      const rec = ensureGif(it.gifDataUrl);
      if (rec && rec.frames.length) {
        const ms = ((sec * 1000 * (it.speed || 1)) % rec.totalMs + rec.totalMs) % rec.totalMs;
        let acc = 0, fr = rec.frames[0];
        for (const f of rec.frames) { acc += f.delayMs || 80; if (ms <= acc) { fr = f; break; } }
        drawMediaWithMotion(c, w, h, fr.canvas, fr.canvas.width, fr.canvas.height, sec, it);
      } else {
        c.fillStyle = it.c1 || '#0f172a'; c.fillRect(0, 0, w, h);
      }
    } else if (it.bgType === 'image' && it.imgDataUrl) {
      const rec = ensureImg(it.imgDataUrl);
      if (rec && rec.ready && rec.img.naturalWidth) {
        drawMediaWithMotion(c, w, h, rec.img, rec.img.naturalWidth, rec.img.naturalHeight, sec, it);
      } else {
        c.fillStyle = it.c1 || '#0f172a'; c.fillRect(0, 0, w, h);
      }
    } else {
      // Dynamic angle gradient + optional color pulse shift
      const shift = (it.colorShift || 0) > 0 ? Math.sin(sec * 2.2) * (it.colorShift / 100) * 0.25 : 0;
      const rad = (((it.gradAngle == null ? 135 : it.gradAngle) + shift * 80) * Math.PI) / 180;
      const cx = w / 2, cy = h / 2, r = Math.hypot(w, h) * 0.5;
      const g = c.createLinearGradient(cx - Math.cos(rad) * r, cy - Math.sin(rad) * r, cx + Math.cos(rad) * r, cy + Math.sin(rad) * r);
      g.addColorStop(0, it.c1 || '#0f172a');
      if (it.useC3) g.addColorStop(clamp(0.5 + shift, 0.15, 0.85), it.c2 || '#1e1b4b');
      g.addColorStop(1, it.useC3 ? (it.c3 || '#ec4899') : (it.c2 || '#1e1b4b'));
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }

    // Optional color tint over backdrop
    if ((it.tintOpacity || 0) > 0) {
      c.save();
      c.fillStyle = it.tintColor || '#000000';
      c.globalAlpha *= clamp(it.tintOpacity / 100, 0, 0.9);
      c.fillRect(0, 0, w, h);
      c.restore();
    }

    // 2. Stackable Overlay FX
    drawOverlayFx(c, w, h, sec, it);

    // 3. Darken / Dim finish
    if ((it.dim || 0) > 0) {
      c.fillStyle = `rgba(0,0,0,${clamp(it.dim / 100, 0, 0.88)})`;
      c.fillRect(0, 0, w, h);
    }
    c.restore();
  }

  function makeLayerThumb(it) {
    const cv = document.createElement('canvas');
    cv.width = 96; cv.height = 54;
    renderItemCanvas(cv.getContext('2d'), 96, 54, 0.4, it);
    try { return cv.toDataURL('image/png'); } catch (_) { return ''; }
  }

  function updateLayerThumb(itemId) {
    if (typeof layers === 'undefined' || typeof syms === 'undefined') return;
    const it = getItem(itemId);
    if (!it) return;
    const l = layers.find(x => x && x.animBgId === itemId);
    if (!l || !syms[l.s]) return;
    syms[l.s].th = makeLayerThumb(it);
    if (typeof renderLayersList === 'function') renderLayersList(true);
    if (window.TFKF?.renderTimeline) window.TFKF.renderTimeline();
  }

  function paintLayer(c, s, l, t) {
    const it = getItem(l.animBgId);
    if (!it) return false;
    const rate = Math.max(1, typeof fps !== 'undefined' ? fps : 12);
    const sec = (t || 0) / rate;
    renderItemCanvas(c, s.w || 1280, s.h || 720, sec, it);
    return true;
  }

  // Create a native stage layer in layers[] so it can be dragged, scaled, reordered, keyframed, or toggled!
  function addLayer(initialType = 'gradient') {
    const rw = typeof W !== 'undefined' ? W : 1280;
    const rh = typeof H !== 'undefined' ? H : 720;
    const it = defaultItem(null, _t('Animated background') + (items.length ? ' ' + (items.length + 1) : ''), initialType);
    items.push(it);
    activeId = it.id;

    if (typeof syms !== 'undefined' && typeof layers !== 'undefined' && typeof mkc === 'function' && typeof defPose === 'function') {
      if (typeof snap === 'function') snap(0);
      const placeholder = mkc(rw, rh);
      const pg = placeholder.getContext('2d');
      pg.fillStyle = '#0f172a'; pg.fillRect(0, 0, rw, rh);
      const sIdx = syms.length;
      syms.push({
        name: it.name,
        w: rw,
        h: rh,
        fr: [placeholder],
        th: makeLayerThumb(it),
        createdAt: Date.now(),
      });
      const nid = typeof nextLayerId !== 'undefined' ? nextLayerId++ : Date.now();
      const lay = {
        id: nid,
        s: sIdx,
        n: it.name,
        animBgId: it.id,
        vis: 1,
        lk: 0,
        f: { 0: defPose(sIdx, rw / 2, rh / 2) },
      };
      // Insert behind character layers at bottom by default so user immediately sees their drawing on top!
      layers.unshift(lay);
      if (typeof sel !== 'undefined') sel = 0;
      if (typeof dirty !== 'undefined') dirty++;
      if (typeof scheduleSave === 'function') scheduleSave();
      if (typeof draw === 'function') draw(true);
      if (typeof ui === 'function') ui();
      if (window.TFKF?.sync) window.TFKF.sync();
    }
    openStudio(it.id);
    if (typeof toast === 'function') toast(_t('Animated background layer added!'));
    return it;
  }

  function renderStudio() {
    if (!win || !win.isOpen()) return;
    const b = win.body;
    const it = getItem(activeId);

    if (!it) {
      b.innerHTML =
        `<p class="tf-note">${_t('Add an Animated Background as a real layer — combine GIFs, moving images or gradients with rain, snow, stars & lighting, and move/scale it anywhere.')}</p>` +
        `<button type="button" class="tf-chip acc" id="tf-ab-new" style="height:36px">+ ${_t('Add Animated Background Layer')}</button>`;
      b.querySelector('#tf-ab-new').onclick = () => addLayer('gradient');
      return;
    }

    const bgTypes = [['gradient', _t('Gradient')], ['image', _t('Image')], ['gif', 'GIF'], ['solid', _t('Solid')]];
    const motions = [
      ['scroll-angle', _t('Scroll Angle')],
      ['float', _t('Floating drift')],
      ['zoom-pulse', _t('Zoom pulse')],
      ['sway', _t('Gentle sway')],
      ['spin', _t('Slow spin')],
      ['static', _t('Static / GIF')],
    ];
    const fxList = [
      ['none', _t('None')],
      ['stars', _t('Starfield Warp')],
      ['rain', _t('Rain')],
      ['snow', _t('Snow')],
      ['clouds', _t('Drifting Clouds')],
      ['bokeh', _t('Floating Bokeh')],
      ['embers', _t('Floating Embers')],
      ['speed-lines', _t('Speed Lines')],
      ['synth-grid', _t('Synthwave Grid')],
    ];

    const gifRec = it.gifDataUrl ? gifCache.get(it.gifDataUrl) : null;
    const gifCnt = gifRec ? gifRec.frames.length : 0;

    b.innerHTML =
      `<div class="tf-row">` +
        `<select id="tf-ab-sel" style="flex:1">${items.map(x => `<option value="${_esc(x.id)}"${x.id === it.id ? ' selected' : ''}>${_esc(x.name)}</option>`).join('')}</select>` +
        `<button type="button" class="tf-chip acc" id="tf-ab-addlay">+ ${_t('Layer')}</button>` +
      `</div>` +
      `<div class="tf-seg">` +
        `<button type="button" class="${tab === 'backdrop' ? 'on' : ''}" data-abt="backdrop">${_t('Backdrop')}</button>` +
        `<button type="button" class="${tab === 'fx' ? 'on' : ''}" data-abt="fx">${_t('Overlay FX')}</button>` +
      `</div>` +
      (tab === 'backdrop' ? (
        `<div class="tf-seg">` +
          bgTypes.map(([k, lb]) => `<button type="button" class="${it.bgType === k ? 'on' : ''}" data-abbt="${k}">${lb}</button>`).join('') +
        `</div>` +
        (it.bgType === 'gradient' ? (
          `<div class="tf-sec">` +
            `<div class="tf-row"><span>${_t('Colors')}</span><span style="display:flex;gap:6px;align-items:center">` +
              `<input type="color" id="tf-ab-c1" value="${it.c1}">` +
              `<input type="color" id="tf-ab-c2" value="${it.c2}">` +
              (it.useC3 ? `<input type="color" id="tf-ab-c3" value="${it.c3}">` : '') +
              `<button type="button" class="tf-chip${it.useC3 ? ' on' : ''}" id="tf-ab-uc3" style="height:26px">+3</button>` +
            `</span></div>` +
            `<label class="tf-row"><span>${_t('Angle')}</span><input type="range" min="0" max="360" step="5" id="tf-ab-gang" value="${it.gradAngle}"><span class="tf-val">${it.gradAngle}°</span></label>` +
            `<label class="tf-row"><span>${_t('Color Pulse')}</span><input type="range" min="0" max="100" step="5" id="tf-ab-cshift" value="${it.colorShift}"><span class="tf-val">${it.colorShift}%</span></label>` +
          `</div>`
        ) : it.bgType === 'solid' ? (
          `<div class="tf-sec"><div class="tf-row"><span>${_t('Color')}</span><input type="color" id="tf-ab-scol" value="${it.solidColor}"></div></div>`
        ) : it.bgType === 'gif' ? (
          `<div class="tf-sec">` +
            `<div class="tf-sec-title"><span>${_t('Animated GIF Background')}</span><span class="tf-val">${gifCnt}f</span></div>` +
            `<button type="button" class="tf-chip acc" id="tf-ab-gifbtn">${it.gifDataUrl ? _t('Change animated GIF') : _t('Import animated GIF')}</button>` +
            `<input type="file" id="tf-ab-giffi" accept="image/gif" hidden>` +
            `<label class="tf-row"><span>${_t('Extra motion')}</span><select id="tf-ab-mot">${motions.map(([v, lb]) => `<option value="${v}"${it.motion === v ? ' selected' : ''}>${lb}</option>`).join('')}</select></label>` +
            `<label class="tf-row"><span>${_t('Speed')}</span><input type="range" min="0.2" max="4" step="0.1" id="tf-ab-spd" value="${it.speed}"><span class="tf-val">${it.speed}×</span></label>` +
            `<label class="tf-row"><span>${_t('Scale')}</span><input type="range" min="0.4" max="2.5" step="0.05" id="tf-ab-scl" value="${it.scale}"><span class="tf-val">${Math.round(it.scale * 100)}%</span></label>` +
          `</div>`
        ) : (
          `<div class="tf-sec">` +
            `<button type="button" class="tf-chip acc" id="tf-ab-imgbtn">${it.imgDataUrl ? _t('Change image') : _t('Import background image')}</button>` +
            `<input type="file" id="tf-ab-imgfi" accept="image/*" hidden>` +
            `<label class="tf-row"><span>${_t('Motion type')}</span><select id="tf-ab-mot">${motions.map(([v, lb]) => `<option value="${v}"${it.motion === v ? ' selected' : ''}>${lb}</option>`).join('')}</select></label>` +
            `<label class="tf-row"><span>${_t('Direction')}</span><input type="range" min="0" max="360" step="5" id="tf-ab-mang" value="${it.moveAngle}"><span class="tf-val">${it.moveAngle}°</span></label>` +
            `<label class="tf-row"><span>${_t('Speed')}</span><input type="range" min="0" max="4" step="0.1" id="tf-ab-spd" value="${it.speed}"><span class="tf-val">${it.speed}×</span></label>` +
            `<label class="tf-row"><span>${_t('Scale')}</span><input type="range" min="0.4" max="2.5" step="0.05" id="tf-ab-scl" value="${it.scale}"><span class="tf-val">${Math.round(it.scale * 100)}%</span></label>` +
            `<label class="tf-row"><span>${_t('Blur')}</span><input type="range" min="0" max="20" step="1" id="tf-ab-blur" value="${it.blur}"><span class="tf-val">${it.blur}px</span></label>` +
            `<label class="tf-row"><span>${_t('Repeat Tile')}</span><input type="checkbox" id="tf-ab-tile"${it.tile !== false ? ' checked' : ''}></label>` +
          `</div>`
        )) +
        `<div class="tf-sec">` +
          `<div class="tf-row"><span>${_t('Color Tint')}</span><span style="display:flex;gap:8px;align-items:center"><input type="color" id="tf-ab-tc" value="${it.tintColor}"><input type="range" min="0" max="80" step="2" id="tf-ab-top" value="${it.tintOpacity}" style="width:90px"><span class="tf-val">${it.tintOpacity}%</span></span></div>` +
          `<label class="tf-row"><span>${_t('Dim / Darken')}</span><input type="range" min="0" max="85" step="2" id="tf-ab-dim" value="${it.dim}"><span class="tf-val">${it.dim}%</span></label>` +
        `</div>`
      ) : (
        `<div class="tf-sec">` +
          `<label class="tf-row"><span>${_t('Effect')}</span><select id="tf-ab-fx">${fxList.map(([v, lb]) => `<option value="${v}"${it.fx === v ? ' selected' : ''}>${lb}</option>`).join('')}</select></label>` +
          (it.fx !== 'none' ? (
            `<div class="tf-row"><span>${_t('Color')}</span><input type="color" id="tf-ab-fxc" value="${it.fxColor}"></div>` +
            `<label class="tf-row"><span>${_t('Quantity')}</span><input type="range" min="10" max="150" step="5" id="tf-ab-fxcnt" value="${it.fxCount}"><span class="tf-val">${it.fxCount}</span></label>` +
            `<label class="tf-row"><span>${_t('Size')}</span><input type="range" min="0.4" max="2.5" step="0.1" id="tf-ab-fxsz" value="${it.fxSize}"><span class="tf-val">${it.fxSize}×</span></label>` +
            `<label class="tf-row"><span>${_t('Angle')}</span><input type="range" min="0" max="360" step="5" id="tf-ab-fxang" value="${it.fxAngle}"><span class="tf-val">${it.fxAngle}°</span></label>` +
            `<label class="tf-row"><span>${_t('Speed')}</span><input type="range" min="0.2" max="4" step="0.1" id="tf-ab-fxspd" value="${it.fxSpeed}"><span class="tf-val">${it.fxSpeed}×</span></label>` +
            `<label class="tf-row"><span>${_t('Opacity')}</span><input type="range" min="10" max="100" step="5" id="tf-ab-fxop" value="${it.fxOpacity}"><span class="tf-val">${it.fxOpacity}%</span></label>`
          ) : `<p class="tf-note">${_t('Choose an overlay effect to combine rain, snow, stars, clouds, bokeh, or grid on top of your backdrop.')}</p>`) +
        `</div>`
      ));

    const q = sel => b.querySelector(sel);
    const touch = (fast = false, refreshThumb = false) => {
      if (typeof dirty !== 'undefined') dirty++;
      if (refreshThumb) updateLayerThumb(it.id);
      if (typeof scheduleSave === 'function') scheduleSave();
      if (fast && typeof drawFast === 'function') drawFast();
      else if (typeof draw === 'function') draw(true);
    };

    q('#tf-ab-sel').onchange = e => { activeId = e.target.value; renderStudio(); };
    q('#tf-ab-addlay').onclick = () => addLayer('gradient');
    b.querySelectorAll('[data-abt]').forEach(x => { x.onclick = () => { tab = x.dataset.abt; renderStudio(); }; });
    b.querySelectorAll('[data-abbt]').forEach(x => {
      x.onclick = () => {
        it.bgType = x.dataset.abbt;
        if (it.bgType === 'gif' && it.motion === 'scroll-angle') it.motion = 'static';
        else if (it.bgType === 'image' && it.motion === 'static') it.motion = 'scroll-angle';
        touch(false, true);
        renderStudio();
      };
    });

    if (q('#tf-ab-c1')) q('#tf-ab-c1').oninput = e => { it.c1 = e.target.value; touch(true, true); };
    if (q('#tf-ab-c2')) q('#tf-ab-c2').oninput = e => { it.c2 = e.target.value; touch(true, true); };
    if (q('#tf-ab-c3')) q('#tf-ab-c3').oninput = e => { it.c3 = e.target.value; touch(true, true); };
    if (q('#tf-ab-uc3')) q('#tf-ab-uc3').onclick = () => { it.useC3 = !it.useC3; touch(false, true); renderStudio(); };
    if (q('#tf-ab-gang')) q('#tf-ab-gang').oninput = e => { it.gradAngle = +e.target.value; e.target.nextElementSibling.textContent = it.gradAngle + '°'; touch(true); };
    if (q('#tf-ab-cshift')) q('#tf-ab-cshift').oninput = e => { it.colorShift = +e.target.value; e.target.nextElementSibling.textContent = it.colorShift + '%'; touch(true); };
    if (q('#tf-ab-scol')) q('#tf-ab-scol').oninput = e => { it.solidColor = e.target.value; touch(true, true); };

    if (q('#tf-ab-gifbtn')) q('#tf-ab-gifbtn').onclick = () => q('#tf-ab-giffi').click();
    if (q('#tf-ab-giffi')) q('#tf-ab-giffi').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = async () => {
        it.gifDataUrl = String(r.result || '');
        gifCache.delete(it.gifDataUrl);
        await ensureGif(it.gifDataUrl);
        touch(false, true); renderStudio();
        if (typeof toast === 'function') toast(_t('Animated GIF background loaded'));
      };
      r.readAsDataURL(f);
    };

    if (q('#tf-ab-imgbtn')) q('#tf-ab-imgbtn').onclick = () => q('#tf-ab-imgfi').click();
    if (q('#tf-ab-imgfi')) q('#tf-ab-imgfi').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        it.imgDataUrl = String(r.result || '');
        ensureImg(it.imgDataUrl);
        touch(false, true); renderStudio();
        if (typeof toast === 'function') toast(_t('Background image updated'));
      };
      r.readAsDataURL(f);
    };

    if (q('#tf-ab-mot')) q('#tf-ab-mot').onchange = e => { it.motion = e.target.value; touch(); };
    if (q('#tf-ab-mang')) q('#tf-ab-mang').oninput = e => { it.moveAngle = +e.target.value; e.target.nextElementSibling.textContent = it.moveAngle + '°'; touch(true); };
    if (q('#tf-ab-spd')) q('#tf-ab-spd').oninput = e => { it.speed = +e.target.value; e.target.nextElementSibling.textContent = it.speed + '×'; touch(true); };
    if (q('#tf-ab-scl')) q('#tf-ab-scl').oninput = e => { it.scale = +e.target.value; e.target.nextElementSibling.textContent = Math.round(it.scale * 100) + '%'; touch(true); };
    if (q('#tf-ab-blur')) q('#tf-ab-blur').oninput = e => { it.blur = +e.target.value; e.target.nextElementSibling.textContent = it.blur + 'px'; touch(true); };
    if (q('#tf-ab-tile')) q('#tf-ab-tile').onchange = e => { it.tile = e.target.checked; touch(); };
    if (q('#tf-ab-tc')) q('#tf-ab-tc').oninput = e => { it.tintColor = e.target.value; touch(true); };
    if (q('#tf-ab-top')) q('#tf-ab-top').oninput = e => { it.tintOpacity = +e.target.value; e.target.nextElementSibling.textContent = it.tintOpacity + '%'; touch(true); };
    if (q('#tf-ab-dim')) q('#tf-ab-dim').oninput = e => { it.dim = +e.target.value; e.target.nextElementSibling.textContent = it.dim + '%'; touch(true); };

    if (q('#tf-ab-fx')) q('#tf-ab-fx').onchange = e => { it.fx = e.target.value; touch(false, true); renderStudio(); };
    if (q('#tf-ab-fxc')) q('#tf-ab-fxc').oninput = e => { it.fxColor = e.target.value; touch(true, true); };
    if (q('#tf-ab-fxcnt')) q('#tf-ab-fxcnt').oninput = e => { it.fxCount = +e.target.value; e.target.nextElementSibling.textContent = it.fxCount; touch(true); };
    if (q('#tf-ab-fxsz')) q('#tf-ab-fxsz').oninput = e => { it.fxSize = +e.target.value; e.target.nextElementSibling.textContent = it.fxSize + '×'; touch(true); };
    if (q('#tf-ab-fxang')) q('#tf-ab-fxang').oninput = e => { it.fxAngle = +e.target.value; e.target.nextElementSibling.textContent = it.fxAngle + '°'; touch(true); };
    if (q('#tf-ab-fxspd')) q('#tf-ab-fxspd').oninput = e => { it.fxSpeed = +e.target.value; e.target.nextElementSibling.textContent = it.fxSpeed + '×'; touch(true); };
    if (q('#tf-ab-fxop')) q('#tf-ab-fxop').oninput = e => { it.fxOpacity = +e.target.value; e.target.nextElementSibling.textContent = it.fxOpacity + '%'; touch(true); };
  }

  function openStudio(id) {
    if (!window.TFFloat) return;
    if (id) activeId = id;
    if (!items.length) {
      addLayer('gradient');
      return;
    }
    if (!win) {
      win = window.TFFloat.create({
        id: 'anim-bg',
        title: _t('Animated background'),
        width: 332,
        defaultX: 16,
        defaultY: 64,
      });
    }
    win.setTitle(_t('Animated background'));
    win.open();
    renderStudio();
  }

  window.TFAnimBg = {
    open: openStudio,
    addLayer,
    paintLayer,
    isActive: () => items.length > 0,
    // Keep global render() for legacy o.bgAnim without touching native stage layers
    render(c, w, h, t) {
      const leg = items.find(x => x._legacyGlobal);
      if (!leg) return false;
      const rate = Math.max(1, typeof fps !== 'undefined' ? fps : 12);
      renderItemCanvas(c, w, h, (t || 0) / rate, leg);
      return true;
    },
    getData() {
      return items.map(x => ({ ...x }));
    },
    loadData(d) {
      gifCache.clear();
      imgCache.clear();
      items = [];
      activeId = null;
      if (Array.isArray(d)) {
        items = d.map(x => ({ ...defaultItem(x.id, x.name), ...x }));
      } else if (d && typeof d === 'object' && d.mode && d.mode !== 'off') {
        // Migrate legacy v1 bgAnim object cleanly
        const leg = defaultItem('ab_legacy', _t('Animated background'), d.mode === 'gif' ? 'gif' : d.mode === 'motion' ? 'image' : 'gradient');
        leg._legacyGlobal = true;
        leg.gifDataUrl = d.gifDataUrl || '';
        leg.imgDataUrl = d.imgDataUrl || '';
        leg.speed = d.speed || 1;
        leg.scale = d.scale || 1;
        leg.dim = d.dim || 0;
        leg.c1 = d.c1 || '#0f172a';
        leg.c2 = d.c2 || '#ec4899';
        leg.fx = d.mode === 'preset' ? (d.preset === 'starfield' ? 'stars' : d.preset || 'synth-grid') : 'none';
        items = [leg];
      }
      activeId = items[0] ? items[0].id : null;
      items.forEach(it => {
        if (it.gifDataUrl) ensureGif(it.gifDataUrl);
        if (it.imgDataUrl) ensureImg(it.imgDataUrl);
      });
    },
    reset() {
      this.loadData([]);
    },
  };
})();
