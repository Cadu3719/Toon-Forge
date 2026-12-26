/* Toon Forge — Visualizer Studio Catalog: 30 Visualizers, 30 Effects, 30 Animations, 36 Fonts, Shapes & Presets */
(() => {
  'use strict';

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const TAU = Math.PI * 2;

  function hash01(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function hexToRgb(hex) {
    const h = String(hex || '#ffffff').replace('#', '');
    const v = h.length === 3 ? h.split('').map(c => c + c).join('') : h.padEnd(6, '0');
    const n = parseInt(v, 16) || 0;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rgba(hex, a) {
    const [r, g, b] = hexToRgb(hex);
    return `rgba(${r},${g},${b},${clamp(a, 0, 1).toFixed(3)})`;
  }

  function lerpColor(a, b, t) {
    const u = clamp(t, 0, 1);
    const A = hexToRgb(a), B = hexToRgb(b);
    return `rgb(${Math.round(A[0] + (B[0] - A[0]) * u)},${Math.round(A[1] + (B[1] - A[1]) * u)},${Math.round(A[2] + (B[2] - A[2]) * u)})`;
  }

  function bandVal(bands, i, n, sens, lo = 0, hi = 0.85) {
    const f = lo + (clamp(i / Math.max(1, n), 0, 1)) * (hi - lo);
    const idx = clamp(Math.floor(f * bands.length), 0, bands.length - 1);
    return clamp((bands[idx] || 0) * sens, 0.02, 1);
  }

  function drawPoly(c, x, y, r, sides, rot = 0) {
    c.beginPath();
    for (let i = 0; i < sides; i++) {
      const a = rot + (i * TAU) / sides;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
  }

  // Helper: draw wave polyline across width w centered at y=0
  function wavePoints(wave, count, w, amp, sec, jag, shift = 0, flip = 1) {
    const pts = new Array(count);
    for (let i = 0; i < count; i++) {
      const u = i / Math.max(1, count - 1);
      const wi = Math.floor(u * (wave.length - 1));
      const s = wave[(wi + shift) % wave.length] || 0;
      const ripple = jag > 0 ? Math.sin(u * 26 + sec * 10 + shift) * 0.14 * jag : 0;
      pts[i] = [(u - 0.5) * w, (s + ripple) * amp * flip];
    }
    return pts;
  }

  // =========================================================================
  // 1. VISUALIZERS LIBRARY — 30 Genuinely Distinct Audio-Reactive Models
  //    Each renders in local coordinates centered at (0, 0) with box (bw x bh)
  // =========================================================================
  const VISUALIZERS = [
    { id: 'classic_spectrum', name: 'Classic Spectrum', cat: 'Bars', def: { c1: '#38bdf8', c2: '#ff4d6d', count: 40, thickness: 4, sens: 1.25, smooth: 0.55, gap: 22, rounded: true, peaks: true } },
    { id: 'circular_spectrum', name: 'Circular Spectrum', cat: 'Circular', def: { c1: '#8b5cf6', c2: '#22d3ee', count: 56, thickness: 4, sens: 1.3, smooth: 0.6, gap: 28, radius: 34, spin: 0.18 } },
    { id: 'radial_spectrum', name: 'Radial Spectrum', cat: 'Circular', def: { c1: '#ff4d6d', c2: '#f59e0b', count: 48, thickness: 5, sens: 1.35, smooth: 0.5, gap: 18, radius: 22, spin: 0.25 } },
    { id: 'waveform', name: 'Waveform', cat: 'Waves', def: { c1: '#ffffff', c2: '#ff4d6d', count: 96, thickness: 3.5, sens: 1.2, smooth: 0.45, jag: 0.4 } },
    { id: 'circular_waveform', name: 'Circular Waveform', cat: 'Circular', def: { c1: '#22d3ee', c2: '#a855f7', count: 120, thickness: 3, sens: 1.35, smooth: 0.55, radius: 34, spin: 0.2 } },
    { id: 'oscilloscope', name: 'Oscilloscope', cat: 'Waves', def: { c1: '#34d399', c2: '#10b981', count: 128, thickness: 2.5, sens: 1.5, smooth: 0.25, grid: true } },
    { id: 'mirrored_spectrum', name: 'Mirrored Spectrum', cat: 'Bars', def: { c1: '#ff4d6d', c2: '#38bdf8', count: 48, thickness: 4, sens: 1.3, smooth: 0.55, gap: 24, rounded: true } },
    { id: 'vertical_spectrum', name: 'Vertical Spectrum', cat: 'Bars', def: { c1: '#f97316', c2: '#ef4444', count: 30, thickness: 6, sens: 1.3, smooth: 0.5, gap: 28, rounded: true } },
    { id: 'horizontal_spectrum', name: 'Horizontal Spectrum', cat: 'Bars', def: { c1: '#60a5fa', c2: '#818cf8', count: 36, thickness: 5, sens: 1.25, smooth: 0.5, gap: 20, rounded: false } },
    { id: 'frequency_ring', name: 'Frequency Ring', cat: 'Circular', def: { c1: '#f472b6', c2: '#38bdf8', count: 64, thickness: 4, sens: 1.3, smooth: 0.65, radius: 36, spin: -0.15 } },
    { id: 'frequency_tunnel', name: 'Frequency Tunnel', cat: 'Geometric', def: { c1: '#a855f7', c2: '#22d3ee', count: 16, thickness: 2.5, sens: 1.3, smooth: 0.6, spin: 0.3, speed: 1.0 } },
    { id: 'audio_particles', name: 'Audio Particles', cat: 'Particles', def: { c1: '#fde047', c2: '#ff4d6d', count: 64, thickness: 4, sens: 1.4, smooth: 0.4, speed: 1.0 } },
    { id: 'audio_dots', name: 'Audio Dots', cat: 'Particles', def: { c1: '#22d3ee', c2: '#ffffff', count: 42, thickness: 5, sens: 1.35, smooth: 0.5, gap: 18 } },
    { id: 'audio_lines', name: 'Audio Lines', cat: 'Waves', def: { c1: '#ffffff', c2: '#6366f1', count: 28, thickness: 2, sens: 1.25, smooth: 0.55, gap: 20 } },
    { id: 'audio_rings', name: 'Audio Rings', cat: 'Geometric', def: { c1: '#38bdf8', c2: '#ff4d6d', count: 12, thickness: 3, sens: 1.35, smooth: 0.6, speed: 1.0 } },
    { id: 'audio_grid', name: 'Audio Grid', cat: 'Geometric', def: { c1: '#10b981', c2: '#22d3ee', count: 12, thickness: 2, sens: 1.3, smooth: 0.5 } },
    { id: 'audio_equalizer', name: 'Audio Equalizer', cat: 'Bars', def: { c1: '#22c55e', c2: '#ef4444', count: 18, thickness: 10, sens: 1.35, smooth: 0.5, gap: 26, segments: 12 } },
    { id: 'dual_spectrum', name: 'Dual Spectrum', cat: 'Bars', def: { c1: '#ff4d6d', c2: '#22d3ee', count: 40, thickness: 4, sens: 1.3, smooth: 0.55, gap: 24 } },
    { id: 'spiral_spectrum', name: 'Spiral Spectrum', cat: 'Circular', def: { c1: '#f59e0b', c2: '#ec4899', count: 72, thickness: 3, sens: 1.3, smooth: 0.5, spin: 0.45 } },
    { id: 'waveform_mirror', name: 'Waveform Mirror', cat: 'Waves', def: { c1: '#ffffff', c2: '#a855f7', count: 96, thickness: 3, sens: 1.25, smooth: 0.5 } },
    { id: 'radial_waveform', name: 'Radial Waveform', cat: 'Circular', def: { c1: '#38bdf8', c2: '#f43f5e', count: 120, thickness: 3, sens: 1.4, smooth: 0.45, radius: 30, spin: 0.2 } },
    { id: 'spectrum_circle', name: 'Spectrum Circle', cat: 'Circular', def: { c1: '#ff4d6d', c2: '#fbbf24', count: 48, thickness: 4, sens: 1.3, smooth: 0.6, radius: 32, spin: 0.12 } },
    { id: 'spectrum_tunnel', name: 'Spectrum Tunnel', cat: 'Geometric', def: { c1: '#22d3ee', c2: '#ec4899', count: 14, thickness: 3, sens: 1.35, smooth: 0.55, speed: 1.1 } },
    { id: 'frequency_bars', name: 'Frequency Bars', cat: 'Bars', def: { c1: '#fb7185', c2: '#fbbf24', count: 28, thickness: 6, sens: 1.3, smooth: 0.55, gap: 30, rounded: true } },
    { id: 'audio_pulse', name: 'Audio Pulse', cat: 'Geometric', def: { c1: '#ff4d6d', c2: '#ffffff', count: 8, thickness: 4, sens: 1.4, smooth: 0.65, radius: 28 } },
    { id: 'audio_halo', name: 'Audio Halo', cat: 'Circular', def: { c1: '#fde68a', c2: '#f97316', count: 64, thickness: 5, sens: 1.3, smooth: 0.7, radius: 36, spin: 0.15 } },
    { id: 'audio_vortex', name: 'Audio Vortex', cat: 'Particles', def: { c1: '#818cf8', c2: '#22d3ee', count: 56, thickness: 3, sens: 1.35, smooth: 0.5, speed: 1.1 } },
    { id: 'audio_ribbon', name: 'Audio Ribbon', cat: 'Waves', def: { c1: '#ec4899', c2: '#38bdf8', count: 84, thickness: 3, sens: 1.25, smooth: 0.6 } },
    { id: 'frequency_orbit', name: 'Frequency Orbit', cat: 'Circular', def: { c1: '#34d399', c2: '#60a5fa', count: 10, thickness: 4, sens: 1.3, smooth: 0.5, spin: 0.45 } },
    { id: 'multi_wave_spectrum', name: 'Multi-Wave Spectrum', cat: 'Waves', def: { c1: '#ff4d6d', c2: '#38bdf8', count: 80, thickness: 2.8, sens: 1.25, smooth: 0.55 } },
  ];

  function renderVisualizer(c, kind, bw, bh, au, sec, p, peakBuf) {
    const { bands, wave, bass, mid, high, beatPulse } = au;
    const c1 = p.c1 || '#38bdf8';
    const c2 = p.c2 || '#ff4d6d';
    const n = clamp(Math.round(p.count || 40), 4, 180);
    const thick = Math.max(1, (p.thickness || 3.5) * (Math.min(bw, bh) / 360));
    const sens = clamp(p.sens ?? 1.25, 0.2, 4);
    const gapF = clamp((p.gap ?? 22) / 100, 0.02, 0.78);
    const minD = Math.min(bw, bh);
    const freqLo = clamp((p.freqMin ?? 0) / 100, 0, 0.85);
    const freqHi = clamp((p.freqMax ?? 88) / 100, freqLo + 0.1, 1);
    const spd = clamp(p.speed ?? 1, 0.1, 4);
    const spin = (p.spin || 0) * sec;
    const baseR = minD * clamp((p.radius ?? 32) / 100, 0.08, 0.46);
    const maxLen = minD * 0.28;

    c.save();
    c.lineCap = 'round';
    c.lineJoin = 'round';

    switch (kind) {
      case 'classic_spectrum': {
        const step = bw / n;
        const barW = Math.max(2, step * (1 - gapF));
        const baseY = bh * 0.44;
        for (let i = 0; i < n; i++) {
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const hBar = Math.max(4, v * bh * 0.82);
          const x = -bw / 2 + i * step + (step - barW) / 2;
          c.fillStyle = lerpColor(c1, c2, i / Math.max(1, n - 1));
          c.beginPath();
          if (p.rounded && c.roundRect) c.roundRect(x, baseY - hBar, barW, hBar, Math.min(barW, hBar) * 0.45);
          else c.rect(x, baseY - hBar, barW, hBar);
          c.fill();
          if (p.peaks) {
            const pk = peakBuf ? clamp((peakBuf[clamp(Math.floor((i / n) * 64), 0, 63)] || v) * sens, v, 1) : v;
            c.fillStyle = '#ffffff';
            c.fillRect(x, baseY - Math.max(hBar, pk * bh * 0.82) - 5, barW, Math.max(2, thick * 0.7));
          }
        }
        break;
      }

      case 'mirrored_spectrum': {
        const step = bw / n;
        const barW = Math.max(2, step * (1 - gapF));
        for (let i = 0; i < n; i++) {
          const mir = Math.abs(i - (n - 1) / 2) / Math.max(1, (n - 1) / 2);
          const v = bandVal(bands, mir * n, n, sens, freqLo, freqHi);
          const hBar = Math.max(4, v * bh * 0.84);
          const x = -bw / 2 + i * step + (step - barW) / 2;
          c.fillStyle = lerpColor(c1, c2, mir);
          c.beginPath();
          if (p.rounded && c.roundRect) c.roundRect(x, -hBar / 2, barW, hBar, Math.min(barW, hBar) * 0.45);
          else c.rect(x, -hBar / 2, barW, hBar);
          c.fill();
        }
        break;
      }

      case 'vertical_spectrum': {
        const step = bh / n;
        const barH = Math.max(2, step * (1 - gapF));
        for (let i = 0; i < n; i++) {
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const len = Math.max(6, v * bw * 0.9);
          const y = -bh / 2 + i * step + (step - barH) / 2;
          c.fillStyle = lerpColor(c1, c2, i / Math.max(1, n - 1));
          c.beginPath();
          if (p.rounded && c.roundRect) c.roundRect(-bw / 2, y, len, barH, Math.min(barH, len) * 0.4);
          else c.rect(-bw / 2, y, len, barH);
          c.fill();
        }
        break;
      }

      case 'horizontal_spectrum': {
        const step = bw / n;
        const barW = Math.max(2, step * (1 - gapF));
        for (let i = 0; i < n; i++) {
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const hBar = Math.max(4, v * bh * 0.44);
          const x = -bw / 2 + i * step + (step - barW) / 2;
          const g = c.createLinearGradient(0, -hBar, 0, hBar);
          g.addColorStop(0, c1); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, c2);
          c.fillStyle = g;
          c.fillRect(x, -hBar, barW, hBar * 2);
        }
        break;
      }

      case 'dual_spectrum': {
        const step = bw / n;
        const barW = Math.max(2, step * (1 - gapF));
        for (let i = 0; i < n; i++) {
          const v1 = bandVal(bands, i, n, sens, freqLo, (freqLo + freqHi) * 0.55);
          const v2 = bandVal(bands, n - i, n, sens, (freqLo + freqHi) * 0.35, freqHi);
          const x = -bw / 2 + i * step + (step - barW) / 2;
          c.fillStyle = c1;
          c.fillRect(x, -bh * 0.45, barW, Math.max(4, v1 * bh * 0.4));
          c.fillStyle = c2;
          const h2 = Math.max(4, v2 * bh * 0.4);
          c.fillRect(x, bh * 0.45 - h2, barW, h2);
        }
        break;
      }

      case 'audio_equalizer': {
        const segs = clamp(Math.round(p.segments || 12), 5, 24);
        const step = bw / n;
        const barW = Math.max(4, step * (1 - gapF));
        const segH = (bh * 0.86) / segs;
        for (let i = 0; i < n; i++) {
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const active = Math.max(1, Math.round(v * segs));
          const x = -bw / 2 + i * step + (step - barW) / 2;
          for (let s = 0; s < segs; s++) {
            const y = bh * 0.43 - (s + 1) * segH;
            if (s < active) {
              const t = s / Math.max(1, segs - 1);
              c.fillStyle = t > 0.78 ? c2 : (t > 0.5 ? '#f59e0b' : c1);
              c.globalAlpha = 1;
            } else {
              c.fillStyle = 'rgba(255,255,255,0.1)';
              c.globalAlpha = 0.5;
            }
            c.fillRect(x, y + 2, barW, Math.max(2, segH - 3));
          }
        }
        c.globalAlpha = 1;
        break;
      }

      case 'frequency_bars': {
        const step = bw / n;
        const barW = Math.max(3, step * (1 - gapF));
        for (let i = 0; i < n; i++) {
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const hBar = Math.max(8, v * bh * 0.78);
          const x = -bw / 2 + i * step + (step - barW) / 2;
          const g = c.createLinearGradient(0, bh * 0.4 - hBar, 0, bh * 0.4);
          g.addColorStop(0, c2); g.addColorStop(1, c1);
          c.fillStyle = g;
          c.beginPath();
          if (c.roundRect) c.roundRect(x, bh * 0.4 - hBar, barW, hBar, barW * 0.48);
          else c.rect(x, bh * 0.4 - hBar, barW, hBar);
          c.fill();
        }
        break;
      }

      case 'circular_spectrum': {
        c.rotate(spin);
        const barW = Math.max(2, (TAU * baseR) / n * (1 - gapF));
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU - Math.PI / 2;
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const len = Math.max(5, v * maxLen);
          c.save();
          c.rotate(a);
          c.fillStyle = lerpColor(c1, c2, i / n);
          c.beginPath();
          if (c.roundRect) c.roundRect(baseR, -barW / 2, len, barW, barW * 0.45);
          else c.rect(baseR, -barW / 2, len, barW);
          c.fill();
          c.restore();
        }
        break;
      }

      case 'radial_spectrum': {
        c.rotate(spin);
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU;
          const v = bandVal(bands, Math.abs(i - n / 2), n / 2, sens, freqLo, freqHi);
          const len = Math.max(8, v * maxLen * 1.15);
          const half = Math.max(1.5, (TAU * baseR) / n * 0.36);
          c.save();
          c.rotate(a);
          c.fillStyle = lerpColor(c1, c2, v);
          c.beginPath();
          c.moveTo(baseR, -half);
          c.lineTo(baseR + len, 0);
          c.lineTo(baseR, half);
          c.closePath();
          c.fill();
          c.restore();
        }
        break;
      }

      case 'spectrum_circle': {
        c.rotate(spin);
        // Inner solid circle pulsing with bass + mirrored inner & outer bars
        const r = baseR * (0.9 + bass * 0.14);
        c.strokeStyle = c1;
        c.lineWidth = Math.max(2, thick);
        c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU;
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const len = v * maxLen * 0.85;
          c.save(); c.rotate(a);
          c.strokeStyle = lerpColor(c1, c2, i / n);
          c.lineWidth = Math.max(2, thick * 0.9);
          c.beginPath();
          c.moveTo(r - len * 0.35, 0);
          c.lineTo(r + len * 0.75, 0);
          c.stroke();
          c.restore();
        }
        break;
      }

      case 'frequency_ring': {
        c.rotate(spin);
        const segs = 3;
        for (let ring = 0; ring < segs; ring++) {
          const rr = baseR * (0.72 + ring * 0.28);
          c.beginPath();
          for (let i = 0; i <= n; i++) {
            const idx = i % n;
            const a = (idx / n) * TAU;
            const v = bandVal(bands, idx, n, sens, freqLo, freqHi);
            const r = rr + v * maxLen * (0.42 + ring * 0.16) * Math.sin(idx * 0.5 + sec * 3 + ring);
            const px = Math.cos(a) * r, py = Math.sin(a) * r;
            if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.closePath();
          c.strokeStyle = lerpColor(c1, c2, ring / (segs - 1));
          c.lineWidth = Math.max(1.5, thick * (1 - ring * 0.2));
          c.stroke();
        }
        break;
      }

      case 'circular_waveform': {
        c.rotate(spin);
        c.beginPath();
        for (let i = 0; i <= n; i++) {
          const idx = i % n;
          const a = (idx / n) * TAU;
          const wv = wave[Math.floor((idx / n) * (wave.length - 1))] || 0;
          const r = baseR + wv * maxLen * 0.95 * sens;
          const px = Math.cos(a) * r, py = Math.sin(a) * r;
          if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.closePath();
        c.strokeStyle = c1; c.lineWidth = thick; c.stroke();
        c.fillStyle = rgba(c2, 0.16 + bass * 0.18);
        c.fill();
        break;
      }

      case 'radial_waveform': {
        c.rotate(spin);
        for (let layer = 0; layer < 2; layer++) {
          c.beginPath();
          const dir = layer === 0 ? 1 : -0.6;
          for (let i = 0; i <= n; i++) {
            const idx = i % n;
            const a = (idx / n) * TAU;
            const wv = wave[(Math.floor((idx / n) * wave.length) + layer * 16) % wave.length] || 0;
            const r = baseR + Math.abs(wv) * maxLen * sens * dir;
            const px = Math.cos(a) * r, py = Math.sin(a) * r;
            if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.closePath();
          c.strokeStyle = layer === 0 ? c1 : c2;
          c.lineWidth = Math.max(1.5, thick * (layer === 0 ? 1 : 0.75));
          c.stroke();
        }
        break;
      }

      case 'spiral_spectrum': {
        c.rotate(spin);
        const turns = 2.6;
        c.beginPath();
        for (let i = 0; i < n; i++) {
          const u = i / Math.max(1, n - 1);
          const a = u * TAU * turns;
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const r = minD * 0.06 + u * minD * 0.34 + v * maxLen * 0.4;
          const px = Math.cos(a) * r, py = Math.sin(a) * r;
          if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        const sg = c.createLinearGradient(-minD * 0.4, -minD * 0.4, minD * 0.4, minD * 0.4);
        sg.addColorStop(0, c1); sg.addColorStop(1, c2);
        c.strokeStyle = sg;
        c.lineWidth = thick;
        c.stroke();
        for (let i = 0; i < n; i += 2) {
          const u = i / Math.max(1, n - 1);
          const a = u * TAU * turns;
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const r = minD * 0.06 + u * minD * 0.34;
          const r2 = r + v * maxLen * 0.52;
          c.strokeStyle = lerpColor(c1, c2, u);
          c.lineWidth = Math.max(1.5, thick * 0.65);
          c.beginPath();
          c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          c.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
          c.stroke();
        }
        break;
      }

      case 'audio_halo': {
        c.rotate(spin);
        const haloR = baseR * (0.94 + bass * 0.14);
        const g = c.createRadialGradient(0, 0, haloR * 0.55, 0, 0, haloR + maxLen * 0.9);
        g.addColorStop(0, rgba(c1, 0.0));
        g.addColorStop(0.45, rgba(c1, 0.25 + beatPulse * 0.28));
        g.addColorStop(0.75, rgba(c2, 0.18 + mid * 0.2));
        g.addColorStop(1, rgba(c2, 0.0));
        c.fillStyle = g;
        c.beginPath(); c.arc(0, 0, haloR + maxLen * 0.9, 0, TAU); c.fill();
        c.strokeStyle = c1; c.lineWidth = Math.max(2, thick * 1.1);
        c.beginPath(); c.arc(0, 0, haloR, 0, TAU); c.stroke();
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU;
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          if (v < 0.25) continue;
          const len = (v - 0.2) * maxLen * 0.85;
          c.strokeStyle = rgba(lerpColor(c1, c2, i / n), 0.72);
          c.lineWidth = Math.max(1.2, thick * 0.55);
          c.beginPath();
          c.moveTo(Math.cos(a) * haloR, Math.sin(a) * haloR);
          c.lineTo(Math.cos(a) * (haloR + len), Math.sin(a) * (haloR + len));
          c.stroke();
        }
        break;
      }

      case 'frequency_orbit': {
        c.rotate(spin * 0.4);
        const orbs = clamp(Math.round(n), 3, 14);
        for (let i = 0; i < orbs; i++) {
          const v = bandVal(bands, i, orbs, sens, freqLo, freqHi);
          const rr = minD * (0.1 + (i / orbs) * 0.34);
          const ang = sec * spd * (0.8 - i * 0.05) * (i % 2 === 0 ? 1 : -1) + i * 1.1;
          c.strokeStyle = rgba(lerpColor(c1, c2, i / orbs), 0.38 + v * 0.45);
          c.lineWidth = Math.max(1.2, thick * 0.48);
          c.beginPath(); c.arc(0, 0, rr, ang, ang + Math.PI * (1.1 + v * 0.7)); c.stroke();
          const pr = Math.max(4, (4 + v * 12) * (minD / 360));
          c.fillStyle = lerpColor(c1, c2, i / orbs);
          c.beginPath(); c.arc(Math.cos(ang) * rr, Math.sin(ang) * rr, pr, 0, TAU); c.fill();
        }
        break;
      }

      case 'waveform': {
        const pts = wavePoints(wave, n, bw, bh * 0.38 * sens, sec, p.jag ?? 0.35, 0, 1);
        c.beginPath();
        pts.forEach((pt, i) => { if (i === 0) c.moveTo(pt[0], pt[1]); else c.lineTo(pt[0], pt[1]); });
        const g = c.createLinearGradient(-bw / 2, 0, bw / 2, 0);
        g.addColorStop(0, c1); g.addColorStop(1, c2);
        c.strokeStyle = g; c.lineWidth = thick; c.stroke();
        break;
      }

      case 'waveform_mirror': {
        const top = wavePoints(wave, n, bw, bh * 0.34 * sens, sec, 0.25, 0, 1);
        const bot = wavePoints(wave, n, bw, bh * 0.34 * sens, sec, 0.25, 11, -1);
        c.beginPath();
        top.forEach((pt, i) => { if (i === 0) c.moveTo(pt[0], pt[1]); else c.lineTo(pt[0], pt[1]); });
        c.strokeStyle = c1; c.lineWidth = thick; c.stroke();
        c.beginPath();
        bot.forEach((pt, i) => { if (i === 0) c.moveTo(pt[0], pt[1]); else c.lineTo(pt[0], pt[1]); });
        c.strokeStyle = c2; c.lineWidth = thick; c.stroke();
        break;
      }

      case 'oscilloscope': {
        if (p.grid !== false) {
          c.strokeStyle = rgba(c1, 0.16);
          c.lineWidth = 1;
          for (let gx = -4; gx <= 4; gx++) {
            const x = (gx / 4) * (bw / 2);
            c.beginPath(); c.moveTo(x, -bh / 2); c.lineTo(x, bh / 2); c.stroke();
          }
          for (let gy = -2; gy <= 2; gy++) {
            const y = (gy / 2) * (bh / 2);
            c.beginPath(); c.moveTo(-bw / 2, y); c.lineTo(bw / 2, y); c.stroke();
          }
        }
        const pts = wavePoints(wave, n, bw, bh * 0.4 * sens, sec, 0, 0, 1);
        c.beginPath();
        pts.forEach((pt, i) => { if (i === 0) c.moveTo(pt[0], pt[1]); else c.lineTo(pt[0], pt[1]); });
        c.strokeStyle = rgba(c2, 0.35); c.lineWidth = thick * 2.8; c.stroke();
        c.strokeStyle = c1; c.lineWidth = thick; c.stroke();
        break;
      }

      case 'audio_lines': {
        const lines = clamp(Math.round(n), 6, 48);
        const gap = bh * 0.86 / lines;
        for (let i = 0; i < lines; i++) {
          const y = -bh * 0.43 + i * gap;
          const v = bandVal(bands, i, lines, sens, freqLo, freqHi);
          const halfW = v * bw * 0.48;
          c.strokeStyle = lerpColor(c1, c2, i / lines);
          c.lineWidth = Math.max(1.4, thick);
          c.beginPath(); c.moveTo(-halfW, y); c.lineTo(halfW, y); c.stroke();
        }
        break;
      }

      case 'audio_ribbon': {
        const bandsCnt = 4;
        for (let b = 0; b < bandsCnt; b++) {
          const ph = b * 0.9 + sec * 2.1 * spd;
          const amp = bh * (0.14 + (b + 1) * 0.055) * (0.4 + bass * 0.9) * sens;
          c.beginPath();
          for (let i = 0; i <= n; i++) {
            const u = i / n;
            const env = Math.sin(u * Math.PI);
            const wv = wave[Math.floor(u * (wave.length - 1))] || 0;
            const y = Math.sin(u * 8 + ph) * amp * env + wv * bh * 0.14 * env;
            const x = (u - 0.5) * bw;
            if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.strokeStyle = rgba(lerpColor(c1, c2, b / (bandsCnt - 1)), 0.85 - b * 0.12);
          c.lineWidth = Math.max(1.8, thick * (1.2 - b * 0.15));
          c.stroke();
        }
        break;
      }

      case 'multi_wave_spectrum': {
        const layers = 3;
        for (let k = 0; k < layers; k++) {
          const fMul = 1 + k * 0.7;
          const bandEnergy = k === 0 ? bass : (k === 1 ? mid : high);
          const amp = bh * (0.28 - k * 0.05) * (0.35 + bandEnergy * 1.15) * sens;
          c.beginPath();
          c.moveTo(-bw / 2, bh * 0.44);
          for (let i = 0; i <= n; i++) {
            const u = i / n;
            const x = (u - 0.5) * bw;
            const env = Math.pow(Math.sin(u * Math.PI), 0.75);
            const bV = bandVal(bands, i, n, sens, freqLo, freqHi);
            const y = bh * 0.44 - (bV * amp * 0.65 + Math.abs(Math.sin(u * 7 * fMul + sec * (2 + k))) * amp * 0.55) * env;
            c.lineTo(x, y);
          }
          c.lineTo(bw / 2, bh * 0.44);
          c.closePath();
          c.fillStyle = rgba(lerpColor(c1, c2, k / (layers - 1)), 0.22);
          c.fill();
          c.strokeStyle = lerpColor(c1, c2, k / (layers - 1));
          c.lineWidth = thick;
          c.stroke();
        }
        break;
      }

      case 'frequency_tunnel': {
        const rings = clamp(Math.round(n), 5, 28);
        c.rotate(spin * 0.5);
        for (let i = 0; i < rings; i++) {
          const life = ((i / rings) + sec * 0.28 * spd) % 1;
          const sz = Math.pow(life, 1.5) * minD * 0.92;
          const v = bandVal(bands, i, rings, sens, freqLo, freqHi);
          c.strokeStyle = rgba(lerpColor(c1, c2, life), life * (0.4 + v * 0.6));
          c.lineWidth = Math.max(1.2, thick * (0.5 + life * 1.3));
          drawPoly(c, 0, 0, sz * (0.5 + v * 0.14), 6, life * 0.8 + sec * 0.2);
          c.stroke();
        }
        break;
      }

      case 'spectrum_tunnel': {
        const rings = clamp(Math.round(n), 5, 24);
        for (let i = 0; i < rings; i++) {
          const life = ((i / rings) + sec * 0.3 * spd) % 1;
          const s = Math.pow(life, 1.45);
          const rw = bw * s * (0.9 + bass * 0.14);
          const rh = bh * s * (0.9 + mid * 0.14);
          c.strokeStyle = rgba(lerpColor(c1, c2, life), life * 0.85);
          c.lineWidth = Math.max(1.2, thick * (0.4 + life * 1.1));
          c.strokeRect(-rw / 2, -rh / 2, rw, rh);
        }
        break;
      }

      case 'audio_rings': {
        const rings = clamp(Math.round(n), 4, 24);
        for (let i = 0; i < rings; i++) {
          const life = ((i / rings) + sec * 0.32 * spd) % 1;
          const r = life * minD * 0.48 * (1 + beatPulse * 0.08);
          c.strokeStyle = rgba(lerpColor(c1, c2, life), (1 - life * 0.65) * (0.5 + bass * 0.5));
          c.lineWidth = Math.max(1.4, thick * (1 - life * 0.45));
          c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
        }
        break;
      }

      case 'audio_pulse': {
        const pulses = clamp(Math.round(n), 3, 14);
        const coreR = baseR * (0.65 + bass * 0.55 * sens);
        for (let i = pulses; i >= 1; i--) {
          const f = i / pulses;
          const r = coreR * (1 + f * 1.15) * (1 + beatPulse * 0.12 * f);
          c.fillStyle = rgba(lerpColor(c1, c2, 1 - f), (1 - f) * 0.22 + beatPulse * 0.08);
          c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
        }
        c.fillStyle = c1;
        c.beginPath(); c.arc(0, 0, coreR, 0, TAU); c.fill();
        c.strokeStyle = c2; c.lineWidth = thick;
        c.beginPath(); c.arc(0, 0, coreR * 1.12, 0, TAU); c.stroke();
        break;
      }

      case 'audio_grid': {
        const cols = clamp(Math.round(n), 4, 20);
        const rows = Math.max(3, Math.round(cols * (bh / Math.max(1, bw))));
        const cw = bw / cols, ch = bh / rows;
        for (let r = 0; r < rows; r++) {
          for (let q = 0; q < cols; q++) {
            const d = Math.hypot((q + 0.5) / cols - 0.5, (r + 0.5) / rows - 0.5);
            const v = bandVal(bands, d * cols * 2, cols * 1.5, sens, freqLo, freqHi);
            const sz = Math.min(cw, ch) * 0.78 * (0.25 + v * 0.75);
            const cx = -bw / 2 + q * cw + cw / 2;
            const cy = -bh / 2 + r * ch + ch / 2;
            c.fillStyle = rgba(lerpColor(c1, c2, clamp(d * 1.8, 0, 1)), 0.28 + v * 0.72);
            c.fillRect(cx - sz / 2, cy - sz / 2, sz, sz);
          }
        }
        break;
      }

      case 'audio_dots': {
        const step = bw / n;
        const maxR = Math.max(3, Math.min(step * 0.42, (p.thickness || 5) * 2.2));
        for (let i = 0; i < n; i++) {
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const x = -bw / 2 + i * step + step / 2;
          const rows = Math.max(1, Math.round(v * 8));
          for (let r = 0; r < rows; r++) {
            const y = bh * 0.42 - r * (bh * 0.1);
            c.fillStyle = lerpColor(c1, c2, r / 7);
            c.beginPath(); c.arc(x, y, maxR * (0.7 + 0.3 * v), 0, TAU); c.fill();
          }
        }
        break;
      }

      case 'audio_particles': {
        for (let i = 0; i < n; i++) {
          const rx = hash01(i * 3.1 + 1), ry = hash01(i * 7.3 + 2), rs = 0.4 + hash01(i * 11.7 + 3);
          const bx = (rx - 0.5) * bw + Math.sin(sec * spd * rs + i) * bw * 0.08;
          const by = ((ry + sec * 0.08 * spd * rs) % 1 - 0.5) * bh;
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const rad = (2 + rs * 5 + v * 8 * sens) * (minD / 420);
          c.fillStyle = rgba(lerpColor(c1, c2, rx), 0.35 + v * 0.65);
          c.beginPath(); c.arc(bx, by, Math.max(1.5, rad), 0, TAU); c.fill();
        }
        break;
      }

      case 'audio_vortex': {
        for (let i = 0; i < n; i++) {
          const frac = i / n;
          const ang = frac * TAU * 3 + sec * spd * (1.2 + bass * 0.8) + (1 - frac) * 2.5;
          const r = (0.08 + frac * 0.44) * minD * (1 + mid * 0.14 * sens);
          const px = Math.cos(ang) * r, py = Math.sin(ang) * r;
          const sz = Math.max(2, (2 + (1 - frac) * 5 + bass * 4) * (minD / 420));
          c.fillStyle = rgba(lerpColor(c1, c2, frac), 0.4 + (1 - frac) * 0.6);
          c.beginPath(); c.arc(px, py, sz, 0, TAU); c.fill();
        }
        break;
      }

      default:
        break;
    }
    c.restore();
  }

  // =========================================================================
  // 2. EFFECTS LIBRARY — 30 Distinct Categorized Effects
  //    Modes: 'css' (fast GPU canvas filter), 'post' (canvas composite pass),
  //           'pixel' (imageData kernel — bypassed in Performance Mode if heavy)
  // =========================================================================
  const EFFECTS = [
    // Blur & Focus
    { id: 'blur', name: 'Blur', cat: 'Blur', heavy: false, def: { amount: 4 } },
    { id: 'motion_blur', name: 'Motion Blur', cat: 'Blur', heavy: false, def: { amount: 45, angle: 0 } },
    { id: 'radial_blur', name: 'Radial Blur', cat: 'Blur', heavy: true, def: { amount: 35 } },
    { id: 'directional_blur', name: 'Directional Blur', cat: 'Blur', heavy: false, def: { amount: 40, angle: 45 } },
    // Light & Glow
    { id: 'glow', name: 'Glow', cat: 'Light', heavy: false, def: { amount: 45, color: '#ff4d6d', radius: 18 } },
    { id: 'inner_glow', name: 'Inner Glow', cat: 'Light', heavy: false, def: { amount: 50, color: '#22d3ee' } },
    { id: 'outer_glow', name: 'Outer Glow', cat: 'Light', heavy: false, def: { amount: 55, color: '#ffffff', radius: 22 } },
    { id: 'shadow', name: 'Shadow', cat: 'Light', heavy: false, def: { amount: 60, x: 6, y: 10, blur: 16, color: '#000000' } },
    { id: 'outline', name: 'Outline', cat: 'Light', heavy: false, def: { amount: 4, color: '#ffffff' } },
    { id: 'vignette', name: 'Vignette', cat: 'Light', heavy: false, def: { amount: 50, color: '#000000' } },
    // Color & Tone
    { id: 'brightness', name: 'Brightness', cat: 'Color', heavy: false, def: { amount: 120 } },
    { id: 'contrast', name: 'Contrast', cat: 'Color', heavy: false, def: { amount: 130 } },
    { id: 'saturation', name: 'Saturation', cat: 'Color', heavy: false, def: { amount: 150 } },
    { id: 'hue', name: 'Hue Shift', cat: 'Color', heavy: false, def: { amount: 90 } },
    { id: 'grayscale', name: 'Grayscale', cat: 'Color', heavy: false, def: { amount: 100 } },
    { id: 'invert', name: 'Invert', cat: 'Color', heavy: false, def: { amount: 100 } },
    { id: 'color_correction', name: 'Color Correction', cat: 'Color', heavy: false, def: { brightness: 105, contrast: 118, saturation: 125, hue: 10 } },
    { id: 'posterize', name: 'Posterize', cat: 'Color', heavy: true, def: { amount: 5 } },
    // Glitch & Distortion
    { id: 'chromatic_aberration', name: 'Chromatic Aberration', cat: 'Distort', heavy: true, def: { amount: 35 } },
    { id: 'rgb_split', name: 'RGB Split', cat: 'Distort', heavy: true, def: { amount: 45, angle: 0 } },
    { id: 'distortion', name: 'Distortion', cat: 'Distort', heavy: true, def: { amount: 40, speed: 1 } },
    { id: 'ripple', name: 'Ripple', cat: 'Distort', heavy: true, def: { amount: 35, freq: 14, speed: 1 } },
    { id: 'displacement', name: 'Displacement', cat: 'Distort', heavy: true, def: { amount: 35, freq: 8 } },
    { id: 'lens_distortion', name: 'Lens Distortion', cat: 'Distort', heavy: true, def: { amount: 35 } },
    // Stylize & Texture
    { id: 'pixelation', name: 'Pixelation', cat: 'Stylize', heavy: false, def: { amount: 30 } },
    { id: 'mosaic', name: 'Mosaic', cat: 'Stylize', heavy: false, def: { amount: 28 } },
    { id: 'noise', name: 'Noise', cat: 'Stylize', heavy: false, def: { amount: 30 } },
    { id: 'grain', name: 'Grain', cat: 'Stylize', heavy: false, def: { amount: 35 } },
    { id: 'sharpen', name: 'Sharpen', cat: 'Stylize', heavy: true, def: { amount: 55 } },
    { id: 'emboss', name: 'Emboss', cat: 'Stylize', heavy: true, def: { amount: 65 } },
  ];

  // Build CSS filter string from all enabled CSS-compatible effects
  function buildCssFilter(fxList) {
    if (!Array.isArray(fxList) || !fxList.length) return '';
    const parts = [];
    for (const fx of fxList) {
      if (!fx || !fx.on) continue;
      const a = fx.amount ?? 0;
      if (fx.id === 'blur' && a > 0) parts.push(`blur(${(a * 0.25).toFixed(1)}px)`);
      else if (fx.id === 'brightness') parts.push(`brightness(${clamp(a, 10, 300)}%)`);
      else if (fx.id === 'contrast') parts.push(`contrast(${clamp(a, 10, 300)}%)`);
      else if (fx.id === 'saturation') parts.push(`saturate(${clamp(a, 0, 300)}%)`);
      else if (fx.id === 'hue') parts.push(`hue-rotate(${a}deg)`);
      else if (fx.id === 'grayscale' && a > 0) parts.push(`grayscale(${clamp(a, 0, 100)}%)`);
      else if (fx.id === 'invert' && a > 0) parts.push(`invert(${clamp(a, 0, 100)}%)`);
      else if (fx.id === 'color_correction') {
        parts.push(`brightness(${fx.brightness ?? 105}%) contrast(${fx.contrast ?? 118}%) saturate(${fx.saturation ?? 125}%) hue-rotate(${fx.hue ?? 0}deg)`);
      } else if ((fx.id === 'glow' || fx.id === 'outer_glow') && a > 0) {
        const r = Math.max(2, (fx.radius ?? 18) * (a / 60));
        parts.push(`drop-shadow(0 0 ${r.toFixed(1)}px ${fx.color || '#ff4d6d'})`);
      } else if (fx.id === 'shadow' && a > 0) {
        parts.push(`drop-shadow(${fx.x ?? 6}px ${fx.y ?? 10}px ${Math.max(1, fx.blur ?? 16)}px ${rgba(fx.color || '#000000', a / 100)})`);
      } else if (fx.id === 'outline' && a > 0) {
        const d = Math.max(1, Math.round(a));
        const col = fx.color || '#ffffff';
        parts.push(`drop-shadow(${d}px 0 0 ${col}) drop-shadow(-${d}px 0 0 ${col}) drop-shadow(0 ${d}px 0 ${col}) drop-shadow(0 -${d}px 0 ${col})`);
      }
    }
    return parts.join(' ');
  }

  // Reusable scratch canvas pool to avoid per-frame allocations
  const _scratch = new Map();
  function getScratch(name, w, h) {
    let cv = _scratch.get(name);
    if (!cv) { cv = document.createElement('canvas'); _scratch.set(name, cv); }
    if (cv.width !== w || cv.height !== h) { cv.width = Math.max(1, w); cv.height = Math.max(1, h); }
    return cv;
  }

  // Apply post-canvas effects onto target canvas in place (reusing pooled buffers)
  function applyPostEffects(c, w, h, fxList, sec, perfMode) {
    if (!Array.isArray(fxList) || !fxList.length) return;
    for (const fx of fxList) {
      if (!fx || !fx.on) continue;
      if (perfMode && EFFECTS.find(e => e.id === fx.id)?.heavy) continue;
      const amt = clamp((fx.amount ?? 0) / 100, 0, 1);

      if (fx.id === 'vignette' && amt > 0) {
        const g = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.24, w / 2, h / 2, Math.hypot(w, h) * 0.56);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(1, rgba(fx.color || '#000000', amt * 0.92));
        c.save(); c.fillStyle = g; c.fillRect(0, 0, w, h); c.restore();
      } else if (fx.id === 'inner_glow' && amt > 0) {
        const g = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, Math.hypot(w, h) * 0.56);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(1, rgba(fx.color || '#22d3ee', amt * 0.65));
        c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(0, 0, w, h); c.restore();
      } else if ((fx.id === 'pixelation' || fx.id === 'mosaic') && amt > 0) {
        const block = Math.max(2, Math.round(2 + amt * (fx.id === 'mosaic' ? 32 : 22) * (h / 720)));
        const sw = Math.max(8, Math.round(w / block)), sh = Math.max(8, Math.round(h / block));
        const tmp = getScratch('pix', sw, sh);
        const tg = tmp.getContext('2d');
        tg.imageSmoothingEnabled = false;
        tg.clearRect(0, 0, sw, sh);
        tg.drawImage(c.canvas, 0, 0, sw, sh);
        c.save();
        c.imageSmoothingEnabled = false;
        c.clearRect(0, 0, w, h);
        c.drawImage(tmp, 0, 0, w, h);
        c.restore();
      } else if ((fx.id === 'noise' || fx.id === 'grain') && amt > 0) {
        const count = Math.round((fx.id === 'grain' ? 180 : 320) * amt);
        const seed = Math.floor(sec * 24);
        c.save();
        for (let i = 0; i < count; i++) {
          const gx = hash01(i * 19.3 + seed * 3.1) * w;
          const gy = hash01(i * 7.7 + seed * 11.9) * h;
          const lum = hash01(i * 31.7 + seed) > 0.5 ? 255 : 0;
          c.fillStyle = `rgba(${lum},${lum},${lum},${(amt * (fx.id === 'grain' ? 0.2 : 0.34)).toFixed(2)})`;
          c.fillRect(gx, gy, fx.id === 'grain' ? 2 : 3, fx.id === 'grain' ? 2 : 3);
        }
        c.restore();
      } else if ((fx.id === 'motion_blur' || fx.id === 'directional_blur') && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        const ang = ((fx.angle || 0) * Math.PI) / 180;
        const dist = amt * 18 * (Math.min(w, h) / 720);
        c.save(); c.globalAlpha = 0.26;
        for (let k = -2; k <= 2; k++) {
          if (k === 0) continue;
          c.drawImage(tmp, Math.cos(ang) * k * dist * 0.5, Math.sin(ang) * k * dist * 0.5);
        }
        c.restore();
      } else if (fx.id === 'radial_blur' && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        c.save(); c.globalAlpha = 0.22;
        for (let k = 1; k <= 3; k++) {
          const z = 1 + amt * 0.04 * k;
          c.save(); c.translate(w / 2, h / 2); c.scale(z, z); c.translate(-w / 2, -h / 2);
          c.drawImage(tmp, 0, 0); c.restore();
        }
        c.restore();
      } else if ((fx.id === 'rgb_split' || fx.id === 'chromatic_aberration') && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        const sh = amt * (fx.id === 'rgb_split' ? 20 : 12) * (w / 1000);
        const ang = ((fx.angle || 0) * Math.PI) / 180;
        const dx = Math.cos(ang) * sh, dy = Math.sin(ang) * sh;
        c.save();
        c.globalCompositeOperation = 'screen';
        c.globalAlpha = 0.38;
        c.drawImage(tmp, dx, dy);
        c.drawImage(tmp, -dx, -dy);
        c.fillStyle = `rgba(255,0,60,${(0.14 * amt).toFixed(2)})`; c.fillRect(dx, dy, w, h);
        c.fillStyle = `rgba(0,220,255,${(0.14 * amt).toFixed(2)})`; c.fillRect(-dx, -dy, w, h);
        c.restore();
      } else if ((fx.id === 'ripple' || fx.id === 'distortion' || fx.id === 'displacement' || fx.id === 'lens_distortion') && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        const stripH = Math.max(4, Math.round(h / 42));
        const freq = fx.freq || (fx.id === 'ripple' ? 14 : 8);
        const spd = fx.speed || 1;
        c.save(); c.clearRect(0, 0, w, h);
        for (let y = 0; y < h; y += stripH) {
          const u = y / h;
          let dx = 0;
          if (fx.id === 'ripple') dx = Math.sin(u * freq + sec * 6 * spd) * amt * 26 * (w / 1000);
          else if (fx.id === 'distortion') dx = (Math.sin(u * 22 + sec * 9 * spd) * 0.6 + Math.cos(u * 53 - sec * 13) * 0.4) * amt * 34 * (w / 1000);
          else if (fx.id === 'displacement') dx = (hash01(Math.floor(u * freq) + Math.floor(sec * 10)) - 0.5) * amt * 52 * (w / 1000);
          else {
            // lens_distortion barrel bulge horizontally
            const d = (u - 0.5) * 2;
            const scaleX = 1 + amt * 0.22 * (1 - d * d);
            const dw = w * scaleX;
            c.drawImage(tmp, 0, y, w, stripH, (w - dw) / 2, y, dw, stripH);
            continue;
          }
          c.drawImage(tmp, 0, y, w, stripH, dx, y, w, stripH);
        }
        c.restore();
      } else if ((fx.id === 'posterize' || fx.id === 'sharpen' || fx.id === 'emboss') && amt > 0) {
        // Operate at bounded resolution for speed & memory safety
        const scale = Math.min(1, 360 / Math.max(w, h));
        const sw = Math.max(16, Math.round(w * scale)), sh = Math.max(16, Math.round(h * scale));
        const tmp = getScratch('fx_px', sw, sh);
        const tg = tmp.getContext('2d', { willReadFrequently: true });
        tg.clearRect(0, 0, sw, sh);
        tg.drawImage(c.canvas, 0, 0, sw, sh);
        const img = tg.getImageData(0, 0, sw, sh);
        const d = img.data;
        if (fx.id === 'posterize') {
          const levels = Math.max(2, Math.round(fx.amount || 5));
          const step = 255 / (levels - 1);
          for (let i = 0; i < d.length; i += 4) {
            d[i] = Math.round(d[i] / step) * step;
            d[i + 1] = Math.round(d[i + 1] / step) * step;
            d[i + 2] = Math.round(d[i + 2] / step) * step;
          }
        } else {
          const src = new Uint8ClampedArray(d);
          const k = fx.id === 'sharpen'
            ? [0, -1, 0, -1, 5, -1, 0, -1, 0]
            : [-2, -1, 0, -1, 1, 1, 0, 1, 2];
          const mix = fx.id === 'sharpen' ? amt * 0.85 : amt;
          for (let y = 1; y < sh - 1; y++) {
            for (let x = 1; x < sw - 1; x++) {
              const idx = (y * sw + x) * 4;
              for (let ch = 0; ch < 3; ch++) {
                let sum = 0;
                for (let ky = -1; ky <= 1; ky++) {
                  for (let kx = -1; kx <= 1; kx++) {
                    sum += src[((y + ky) * sw + (x + kx)) * 4 + ch] * k[(ky + 1) * 3 + (kx + 1)];
                  }
                }
                const res = fx.id === 'emboss' ? clamp(sum + 128, 0, 255) : clamp(sum, 0, 255);
                d[idx + ch] = src[idx + ch] + (res - src[idx + ch]) * mix;
              }
            }
          }
        }
        tg.putImageData(img, 0, 0);
        c.save(); c.clearRect(0, 0, w, h); c.drawImage(tmp, 0, 0, w, h); c.restore();
      }
    }
  }

  // =========================================================================
  // 3. ANIMATIONS & PRESETS — 30 Genuinely Distinct Behaviors
  //    Each returns procedural offsets OR stamps real keyframes onto propKf!
  // =========================================================================
  const ANIMATIONS = [
    { id: 'fade_in', name: 'Fade In', cat: 'Entrance', dur: 0.7 },
    { id: 'fade_out', name: 'Fade Out', cat: 'Exit', dur: 0.7 },
    { id: 'zoom_in', name: 'Zoom In', cat: 'Entrance', dur: 0.7 },
    { id: 'zoom_out', name: 'Zoom Out', cat: 'Exit', dur: 0.7 },
    { id: 'rotation', name: 'Rotation', cat: 'Entrance', dur: 0.8 },
    { id: 'continuous_rotation', name: 'Continuous Rotation', cat: 'Loop', dur: 0 },
    { id: 'bounce', name: 'Bounce', cat: 'Loop', dur: 0 },
    { id: 'shake', name: 'Shake', cat: 'Loop', dur: 0 },
    { id: 'floating', name: 'Floating', cat: 'Loop', dur: 0 },
    { id: 'pulse', name: 'Pulse', cat: 'Loop', dur: 0 },
    { id: 'breathing', name: 'Breathing', cat: 'Loop', dur: 0 },
    { id: 'swing', name: 'Swing', cat: 'Loop', dur: 0 },
    { id: 'pendulum', name: 'Pendulum', cat: 'Loop', dur: 0 },
    { id: 'elastic_scale', name: 'Elastic Scale', cat: 'Entrance', dur: 0.9 },
    { id: 'slide_left', name: 'Slide Left', cat: 'Entrance', dur: 0.7 },
    { id: 'slide_right', name: 'Slide Right', cat: 'Entrance', dur: 0.7 },
    { id: 'slide_up', name: 'Slide Up', cat: 'Entrance', dur: 0.7 },
    { id: 'slide_down', name: 'Slide Down', cat: 'Entrance', dur: 0.7 },
    { id: 'spiral_movement', name: 'Spiral Movement', cat: 'Loop', dur: 0 },
    { id: 'circular_movement', name: 'Circular Movement', cat: 'Loop', dur: 0 },
    { id: 'random_drift', name: 'Random Drift', cat: 'Loop', dur: 0 },
    { id: 'wave_movement', name: 'Wave Movement', cat: 'Loop', dur: 0 },
    { id: 'flicker', name: 'Flicker', cat: 'Loop', dur: 0 },
    { id: 'stretch', name: 'Stretch', cat: 'Loop', dur: 0 },
    { id: 'squash', name: 'Squash', cat: 'Loop', dur: 0 },
    { id: 'pop_in', name: 'Pop In', cat: 'Entrance', dur: 0.6 },
    { id: 'pop_out', name: 'Pop Out', cat: 'Exit', dur: 0.6 },
    { id: 'looping_zoom', name: 'Looping Zoom', cat: 'Loop', dur: 0 },
    { id: 'audio_reactive', name: 'Audio Reactive Movement', cat: 'Audio', dur: 0 },
    { id: 'smooth_floating', name: 'Smooth Floating', cat: 'Loop', dur: 0 },
  ];

  // Apply non-destructive real procedural motion delta for a given animPreset
  function evalAnimOffset(presetId, sec, dur, clipStart, clipEnd, au, amt = 1.0) {
    const out = { dx: 0, dy: 0, sx: 1, sy: 1, rot: 0, op: 1 };
    if (!presetId || presetId === 'none') return out;
    const t0 = clipStart || 0;
    const t1 = clipEnd > t0 ? clipEnd : dur;
    const localT = sec - t0;
    const remT = t1 - sec;
    const pIn = clamp(localT / 0.7, 0, 1);
    const pOut = clamp(remT / 0.7, 0, 1);
    const easeOut = u => 1 - Math.pow(1 - u, 3);
    const easeIn = u => u * u * u;
    const backOut = u => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
    const elastic = u => u === 0 ? 0 : (u === 1 ? 1 : Math.pow(2, -10 * u) * Math.sin((u * 10 - 0.75) * (TAU / 3)) + 1);
    const bp = au ? au.beatPulse : 0;
    const bass = au ? au.bass : 0;

    switch (presetId) {
      case 'fade_in': out.op = easeOut(pIn); break;
      case 'fade_out': out.op = easeOut(pOut); break;
      case 'zoom_in': { const e = easeOut(pIn); out.sx = out.sy = 0.25 + 0.75 * e; out.op = Math.min(1, pIn * 1.6); break; }
      case 'zoom_out': { const e = easeOut(pOut); out.sx = out.sy = 1.8 - 0.8 * e; out.op = e; break; }
      case 'rotation': { const e = easeOut(pIn); out.rot = (1 - e) * -180 * amt; out.op = Math.min(1, pIn * 1.8); break; }
      case 'continuous_rotation': out.rot = sec * 48 * amt; break;
      case 'bounce': out.dy = -Math.abs(Math.sin(sec * 3.8)) * 7 * amt; break;
      case 'shake': out.dx = Math.sin(sec * 42) * 1.8 * amt; out.dy = Math.cos(sec * 51) * 1.4 * amt; break;
      case 'floating': out.dy = Math.sin(sec * 1.9) * 3.2 * amt; out.dx = Math.cos(sec * 1.1) * 1.4 * amt; break;
      case 'smooth_floating': out.dy = Math.sin(sec * 1.2) * 4.2 * amt; out.rot = Math.sin(sec * 0.7) * 3 * amt; break;
      case 'pulse': { const s = 1 + (0.09 * Math.pow(0.5 + 0.5 * Math.sin(sec * 5.2), 2)) * amt; out.sx = out.sy = s; break; }
      case 'breathing': { const s = 1 + Math.sin(sec * 1.6) * 0.065 * amt; out.sx = out.sy = s; break; }
      case 'swing': out.rot = Math.sin(sec * 2.4) * 14 * amt; break;
      case 'pendulum': out.rot = Math.sin(sec * 1.8) * 22 * amt; out.dx = Math.sin(sec * 1.8) * 3 * amt; break;
      case 'elastic_scale': { const e = elastic(clamp(localT / 0.9, 0, 1)); out.sx = out.sy = Math.max(0.05, e); break; }
      case 'slide_left': { const e = easeOut(pIn); out.dx = (1 - e) * 36 * amt; out.op = e; break; }
      case 'slide_right': { const e = easeOut(pIn); out.dx = -(1 - e) * 36 * amt; out.op = e; break; }
      case 'slide_up': { const e = easeOut(pIn); out.dy = (1 - e) * 32 * amt; out.op = e; break; }
      case 'slide_down': { const e = easeOut(pIn); out.dy = -(1 - e) * 32 * amt; out.op = e; break; }
      case 'spiral_movement': { const r = (2 + 4 * (0.5 + 0.5 * Math.sin(sec * 1.4))) * amt; out.dx = Math.cos(sec * 2.8) * r; out.dy = Math.sin(sec * 2.8) * r; out.rot = sec * 32; break; }
      case 'circular_movement': { const r = 6 * amt; out.dx = Math.cos(sec * 2.1) * r; out.dy = Math.sin(sec * 2.1) * r; break; }
      case 'random_drift': out.dx = (Math.sin(sec * 1.3) + Math.sin(sec * 2.9)) * 2.6 * amt; out.dy = (Math.cos(sec * 1.7) + Math.sin(sec * 3.1)) * 2.2 * amt; break;
      case 'wave_movement': out.dx = Math.sin(sec * 1.6) * 8 * amt; out.dy = Math.sin(sec * 3.2) * 3.5 * amt; break;
      case 'flicker': out.op = 0.55 + 0.45 * (hash01(Math.floor(sec * 18)) > 0.28 ? 1 : 0.15); break;
      case 'stretch': { const w = Math.sin(sec * 3.4) * 0.14 * amt; out.sx = 1 + w; out.sy = 1 - w * 0.65; break; }
      case 'squash': { const w = Math.abs(Math.sin(sec * 3.4)) * 0.18 * amt; out.sx = 1 + w; out.sy = 1 - w * 0.72; break; }
      case 'pop_in': { const p = clamp(localT / 0.55, 0, 1); out.sx = out.sy = Math.max(0.05, backOut(p)); out.op = clamp(p * 2.2, 0, 1); break; }
      case 'pop_out': { const p = clamp(remT / 0.55, 0, 1); out.sx = out.sy = Math.max(0.05, easeIn(p)); out.op = p; break; }
      case 'looping_zoom': { const z = 1 + (0.14 * Math.sin(sec * 2.2)) * amt; out.sx = out.sy = z; break; }
      case 'audio_reactive': out.sx = out.sy = 1 + bp * 0.16 * amt; out.dy = -bass * 5.5 * amt; out.rot = Math.sin(sec * 5) * bp * 4 * amt; break;
      default: break;
    }
    return out;
  }

  // Stamp actual editable keyframes onto a layer's propKf for keyframeable presets
  function stampAnimKeyframes(ly, presetId, startSec, endSec) {
    if (!ly.propKf) ly.propKf = {};
    const t0 = Math.max(0, startSec || 0);
    const t1 = Math.max(t0 + 0.8, endSec || t0 + 0.8);
    const setK = (prop, arr) => { ly.propKf[prop] = arr; };
    const bx = ly.x ?? 50, by = ly.y ?? 50, bsx = ly.scaleX ?? ly.scale ?? 100, bsy = ly.scaleY ?? ly.scale ?? 100, br = ly.rot ?? 0, bo = ly.opacity ?? 100;

    if (presetId === 'rotation' || presetId === 'continuous_rotation') {
      setK('rot', [{ t: t0, v: br, ease: 'linear' }, { t: t1, v: br + 360, ease: 'linear' }]);
    } else if (presetId === 'fade_in') {
      setK('opacity', [{ t: t0, v: 0, ease: 'easeOut' }, { t: t0 + 0.8, v: bo, ease: 'smooth' }]);
    } else if (presetId === 'fade_out') {
      setK('opacity', [{ t: Math.max(t0, t1 - 0.8), v: bo, ease: 'easeIn' }, { t: t1, v: 0, ease: 'smooth' }]);
    } else if (presetId === 'zoom_in' || presetId === 'pop_in' || presetId === 'elastic_scale') {
      const ez = presetId === 'pop_in' ? 'back' : 'easeOut';
      setK('scaleX', [{ t: t0, v: Math.max(5, Math.round(bsx * 0.2)), ease: ez }, { t: t0 + 0.7, v: bsx, ease: 'smooth' }]);
      setK('scaleY', [{ t: t0, v: Math.max(5, Math.round(bsy * 0.2)), ease: ez }, { t: t0 + 0.7, v: bsy, ease: 'smooth' }]);
      setK('opacity', [{ t: t0, v: 0, ease: 'easeOut' }, { t: t0 + 0.35, v: bo, ease: 'smooth' }]);
    } else if (presetId === 'slide_left') {
      setK('x', [{ t: t0, v: bx + 35, ease: 'easeOut' }, { t: t0 + 0.7, v: bx, ease: 'smooth' }]);
    } else if (presetId === 'slide_right') {
      setK('x', [{ t: t0, v: bx - 35, ease: 'easeOut' }, { t: t0 + 0.7, v: bx, ease: 'smooth' }]);
    } else if (presetId === 'slide_up') {
      setK('y', [{ t: t0, v: by + 30, ease: 'easeOut' }, { t: t0 + 0.7, v: by, ease: 'smooth' }]);
    } else if (presetId === 'slide_down') {
      setK('y', [{ t: t0, v: by - 30, ease: 'easeOut' }, { t: t0 + 0.7, v: by, ease: 'smooth' }]);
    } else if (presetId === 'bounce') {
      setK('y', [
        { t: t0, v: by, ease: 'easeOut' },
        { t: t0 + 0.4, v: by - 12, ease: 'bounce' },
        { t: t0 + 0.9, v: by, ease: 'smooth' },
      ]);
    } else {
      ly.animPreset = presetId;
      return false;
    }
    ly.animPreset = 'none';
    return true;
  }

  // =========================================================================
  // 4. FONTS LIBRARY — 36 Functional Fonts across 12 Categories
  // =========================================================================
  const FONTS = [
    // Sans Serif
    { id: 'DM Sans', name: 'DM Sans', cat: 'Sans Serif', g: 'DM+Sans:wght@500;700' },
    { id: 'Plus Jakarta Sans', name: 'Plus Jakarta Sans', cat: 'Sans Serif', g: 'Plus+Jakarta+Sans:wght@600;800' },
    { id: 'Outfit', name: 'Outfit', cat: 'Sans Serif', g: 'Outfit:wght@500;700;900' },
    // Bold
    { id: 'Anton', name: 'Anton', cat: 'Bold', g: 'Anton' },
    { id: 'Archivo Black', name: 'Archivo Black', cat: 'Bold', g: 'Archivo+Black' },
    { id: 'Black Ops One', name: 'Black Ops One', cat: 'Bold', g: 'Black+Ops+One' },
    // Rounded
    { id: 'Fredoka', name: 'Fredoka', cat: 'Rounded', g: 'Fredoka:wght@500;700' },
    { id: 'Nunito', name: 'Nunito', cat: 'Rounded', g: 'Nunito:wght@600;800' },
    { id: 'Baloo 2', name: 'Baloo 2', cat: 'Rounded', g: 'Baloo+2:wght@600;800' },
    // Geometric
    { id: 'Montserrat', name: 'Montserrat', cat: 'Geometric', g: 'Montserrat:wght@600;800;900' },
    { id: 'Syne', name: 'Syne', cat: 'Geometric', g: 'Syne:wght@600;800' },
    { id: 'Space Grotesk', name: 'Space Grotesk', cat: 'Geometric', g: 'Space+Grotesk:wght@500;700' },
    // Serif
    { id: 'Playfair Display', name: 'Playfair Display', cat: 'Serif', g: 'Playfair+Display:wght@700;900' },
    { id: 'Cinzel', name: 'Cinzel', cat: 'Serif', g: 'Cinzel:wght@600;800' },
    { id: 'Merriweather', name: 'Merriweather', cat: 'Serif', g: 'Merriweather:wght@700;900' },
    // Display
    { id: 'Bangers', name: 'Bangers', cat: 'Display', g: 'Bangers' },
    { id: 'Righteous', name: 'Righteous', cat: 'Display', g: 'Righteous' },
    { id: 'Russo One', name: 'Russo One', cat: 'Display', g: 'Russo+One' },
    // Retro
    { id: 'Audiowide', name: 'Audiowide', cat: 'Retro', g: 'Audiowide' },
    { id: 'Orbitron', name: 'Orbitron', cat: 'Retro', g: 'Orbitron:wght@600;900' },
    { id: 'Monoton', name: 'Monoton', cat: 'Retro', g: 'Monoton' },
    // Vintage
    { id: 'Abril Fatface', name: 'Abril Fatface', cat: 'Vintage', g: 'Abril+Fatface' },
    { id: 'Lobster', name: 'Lobster', cat: 'Vintage', g: 'Lobster' },
    { id: 'Rye', name: 'Rye', cat: 'Vintage', g: 'Rye' },
    // Pixel
    { id: 'Press Start 2P', name: 'Press Start 2P', cat: 'Pixel', g: 'Press+Start+2P' },
    { id: 'Silkscreen', name: 'Silkscreen', cat: 'Pixel', g: 'Silkscreen:wght@400;700' },
    { id: 'VT323', name: 'VT323', cat: 'Pixel', g: 'VT323' },
    // Handwritten
    { id: 'Permanent Marker', name: 'Permanent Marker', cat: 'Handwritten', g: 'Permanent+Marker' },
    { id: 'Caveat', name: 'Caveat', cat: 'Handwritten', g: 'Caveat:wght@600;700' },
    { id: 'Pacifico', name: 'Pacifico', cat: 'Handwritten', g: 'Pacifico' },
    // Decorative
    { id: 'Creepster', name: 'Creepster', cat: 'Decorative', g: 'Creepster' },
    { id: 'Bungee', name: 'Bungee', cat: 'Decorative', g: 'Bungee' },
    { id: 'Rubik Glitch', name: 'Rubik Glitch', cat: 'Decorative', g: 'Rubik+Glitch' },
    // Condensed
    { id: 'Bebas Neue', name: 'Bebas Neue', cat: 'Condensed', g: 'Bebas+Neue' },
    { id: 'Oswald', name: 'Oswald', cat: 'Condensed', g: 'Oswald:wght@500;700' },
    { id: 'Teko', name: 'Teko', cat: 'Condensed', g: 'Teko:wght@500;700' },
  ];

  const _loadedGoogleFonts = new Set();
  function ensureGoogleFont(fontId) {
    const f = FONTS.find(x => x.id === fontId);
    if (!f || !f.g || _loadedGoogleFonts.has(f.id)) return;
    _loadedGoogleFonts.add(f.id);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${f.g}&display=swap`;
    document.head.appendChild(link);
  }

  function preloadFontCategory(cat) {
    const list = cat && cat !== 'All' ? FONTS.filter(f => f.cat === cat) : FONTS.slice(0, 12);
    list.forEach(f => ensureGoogleFont(f.id));
  }

  // =========================================================================
  // 5. SHAPES & SYMBOLS LIBRARY
  // =========================================================================
  const SHAPES = [
    ['circle', 'Circle'], ['rect', 'Square'], ['rrect', 'Rounded Rect'], ['pill', 'Capsule'],
    ['diamond', 'Diamond'], ['triangle', 'Triangle'], ['pentagon', 'Pentagon'], ['hexagon', 'Hexagon'],
    ['octagon', 'Octagon'], ['star', 'Star'], ['sparkle', 'Sparkle'], ['ring', 'Ring'],
    ['cross', 'Cross'], ['heart', 'Heart'], ['arrow', 'Arrow'], ['note', 'Music Note'],
  ];

  function drawShape(c, kind, w, h) {
    const r = Math.min(w, h) / 2;
    c.beginPath();
    switch (kind) {
      case 'circle': case 'ring': c.ellipse(0, 0, w / 2, h / 2, 0, 0, TAU); break;
      case 'rect': c.rect(-w / 2, -h / 2, w, h); break;
      case 'rrect': if (c.roundRect) c.roundRect(-w / 2, -h / 2, w, h, Math.min(w, h) * 0.18); else c.rect(-w / 2, -h / 2, w, h); break;
      case 'pill': if (c.roundRect) c.roundRect(-w / 2, -h / 2, w, h, Math.min(w, h) * 0.5); else c.rect(-w / 2, -h / 2, w, h); break;
      case 'diamond': c.moveTo(0, -h / 2); c.lineTo(w / 2, 0); c.lineTo(0, h / 2); c.lineTo(-w / 2, 0); c.closePath(); break;
      case 'triangle': c.moveTo(0, -h / 2); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.closePath(); break;
      case 'pentagon': drawPoly(c, 0, 0, r, 5, -Math.PI / 2); break;
      case 'hexagon': drawPoly(c, 0, 0, r, 6, -Math.PI / 2); break;
      case 'octagon': drawPoly(c, 0, 0, r, 8, Math.PI / 8); break;
      case 'star':
        for (let i = 0; i < 10; i++) {
          const rad = i % 2 === 0 ? r : r * 0.44;
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        c.closePath(); break;
      case 'sparkle':
        for (let i = 0; i < 8; i++) {
          const rad = i % 2 === 0 ? r : r * 0.25;
          const a = -Math.PI / 2 + (i * Math.PI) / 4;
          if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        c.closePath(); break;
      case 'cross': {
        const t = r * 0.34;
        c.moveTo(-t, -r); c.lineTo(t, -r); c.lineTo(t, -t); c.lineTo(r, -t);
        c.lineTo(r, t); c.lineTo(t, t); c.lineTo(t, r); c.lineTo(-t, r);
        c.lineTo(-t, t); c.lineTo(-r, t); c.lineTo(-r, -t); c.lineTo(-t, -t); c.closePath(); break;
      }
      case 'heart':
        c.moveTo(0, r * 0.85);
        c.bezierCurveTo(-r * 1.15, r * 0.1, -r * 0.9, -r * 0.82, 0, -r * 0.28);
        c.bezierCurveTo(r * 0.9, -r * 0.82, r * 1.15, r * 0.1, 0, r * 0.85);
        c.closePath(); break;
      case 'arrow':
        c.moveTo(-w * 0.45, -h * 0.18); c.lineTo(w * 0.1, -h * 0.18); c.lineTo(w * 0.1, -h * 0.42);
        c.lineTo(w * 0.48, 0); c.lineTo(w * 0.1, h * 0.42); c.lineTo(w * 0.1, h * 0.18);
        c.lineTo(-w * 0.45, h * 0.18); c.closePath(); break;
      case 'note':
        c.ellipse(-r * 0.28, r * 0.45, r * 0.28, r * 0.2, -0.3, 0, TAU);
        c.moveTo(-r * 0.04, r * 0.4); c.lineTo(-r * 0.04, -r * 0.55); c.lineTo(r * 0.52, -r * 0.7);
        c.lineTo(r * 0.52, r * 0.25); c.ellipse(r * 0.28, r * 0.3, r * 0.26, r * 0.19, -0.3, 0, TAU);
        break;
      default: c.ellipse(0, 0, w / 2, h / 2, 0, 0, TAU);
    }
  }

  // =========================================================================
  // 6. BLEND MODES & PRESETS
  // =========================================================================
  const BLEND_MODES = [
    ['source-over', 'Normal'],
    ['multiply', 'Multiply'],
    ['screen', 'Screen'],
    ['overlay', 'Overlay'],
    ['lighter', 'Add'],
    ['darken', 'Darken'],
    ['lighten', 'Lighten'],
    ['color-dodge', 'Color Dodge'],
    ['hard-light', 'Hard Light'],
    ['soft-light', 'Soft Light'],
    ['difference', 'Difference'],
    ['exclusion', 'Exclusion'],
  ];

  const FX_PRESETS = [
    { id: 'clean_glow', name: 'Soft Glow', fx: [{ id: 'glow', amount: 45, color: '#ff4d6d', radius: 18, on: true }] },
    { id: 'retro_vhs', name: 'Retro Tape', fx: [{ id: 'chromatic_aberration', amount: 30, on: true }, { id: 'grain', amount: 35, on: true }, { id: 'vignette', amount: 45, on: true }] },
    { id: 'dream_blur', name: 'Dreamy Soft', fx: [{ id: 'blur', amount: 10, on: true }, { id: 'outer_glow', amount: 55, color: '#38bdf8', radius: 22, on: true }, { id: 'saturation', amount: 135, on: true }] },
    { id: 'punchy_cinema', name: 'Cinema Punch', fx: [{ id: 'contrast', amount: 128, on: true }, { id: 'vignette', amount: 52, on: true }, { id: 'grain', amount: 22, on: true }] },
    { id: 'pixel_arcade', name: 'Pixel Arcade', fx: [{ id: 'pixelation', amount: 28, on: true }, { id: 'contrast', amount: 125, on: true }, { id: 'saturation', amount: 145, on: true }] },
    { id: 'glitch_rgb', name: 'RGB Glitch', fx: [{ id: 'rgb_split', amount: 50, on: true }, { id: 'distortion', amount: 28, on: true }] },
    { id: 'noir_mono', name: 'Noir B&W', fx: [{ id: 'grayscale', amount: 100, on: true }, { id: 'contrast', amount: 140, on: true }, { id: 'vignette', amount: 60, on: true }] },
    { id: 'neon_outline', name: 'Sticker Outline', fx: [{ id: 'outline', amount: 4, color: '#ffffff', on: true }, { id: 'shadow', amount: 60, x: 0, y: 8, blur: 16, color: '#000000', on: true }] },
  ];

  const TEXT_PRESETS = [
    { id: 'bold_title', name: 'Bold Title', font: 'Anton', size: 68, color: '#ffffff', strokeW: 6, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'editorial', name: 'Editorial Serif', font: 'Playfair Display', size: 56, color: '#fef3c7', strokeW: 0, strokeColor: '#09090b', uppercase: false, bgBox: false },
    { id: 'retro_synth', name: 'Retro Synth', font: 'Orbitron', size: 52, color: '#22d3ee', strokeW: 4, strokeColor: '#1e1b4b', uppercase: true, bgBox: false },
    { id: 'pixel_hud', name: 'Pixel HUD', font: 'Press Start 2P', size: 32, color: '#fde047', strokeW: 4, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'street_tag', name: 'Street Tag', font: 'Permanent Marker', size: 58, color: '#fb7185', strokeW: 5, strokeColor: '#09090b', uppercase: false, bgBox: false },
    { id: 'pill_label', name: 'Card Label', font: 'Plus Jakarta Sans', size: 40, color: '#ffffff', strokeW: 0, strokeColor: '#09090b', uppercase: true, bgBox: true, bgColor: '#09090b', bgOpacity: 68 },
  ];

  const VIS_PRESETS = [
    { id: 'studio_dual', name: 'Studio Dual', visKind: 'waveform_mirror', c1: '#ffffff', c2: '#ff4d6d', count: 96, thickness: 3.5, sens: 1.3 },
    { id: 'eq_club', name: 'Club Equalizer', visKind: 'audio_equalizer', c1: '#22c55e', c2: '#ef4444', count: 18, thickness: 10, sens: 1.35 },
    { id: 'halo_gold', name: 'Golden Halo', visKind: 'audio_halo', c1: '#fde68a', c2: '#f97316', count: 64, thickness: 4.5, sens: 1.3 },
    { id: 'tunnel_cyber', name: 'Hex Tunnel', visKind: 'frequency_tunnel', c1: '#22d3ee', c2: '#a855f7', count: 18, thickness: 2.6, sens: 1.3 },
    { id: 'spiral_pop', name: 'Spiral Pop', visKind: 'spiral_spectrum', c1: '#f59e0b', c2: '#ec4899', count: 72, thickness: 3, sens: 1.3 },
    { id: 'scope_retro', name: 'Green Scope', visKind: 'oscilloscope', c1: '#34d399', c2: '#10b981', count: 128, thickness: 2.5, sens: 1.5 },
  ];

  window.TFVisCatalog = {
    VISUALIZERS,
    EFFECTS,
    ANIMATIONS,
    FONTS,
    SHAPES,
    BLEND_MODES,
    FX_PRESETS,
    TEXT_PRESETS,
    VIS_PRESETS,
    renderVisualizer,
    buildCssFilter,
    applyPostEffects,
    evalAnimOffset,
    stampAnimKeyframes,
    ensureGoogleFont,
    preloadFontCategory,
    drawShape,
    hexToRgb,
    rgba,
    lerpColor,
    hash01,
  };
})();
