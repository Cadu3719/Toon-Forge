/* Toon Forge — Visualizer Studio Catalog: 54 Visualizers, 54 Effects, 54 Animations, 36 Fonts, 36 Shapes & Presets */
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
    // +24 Brand-New Distinct Visualizers
    { id: 'matrix_rain', name: 'Matrix Rain', cat: 'Particles', def: { c1: '#22c55e', c2: '#a7f3d0', count: 28, thickness: 3.5, sens: 1.35, speed: 1.1 } },
    { id: 'lissajous', name: 'Lissajous Figure', cat: 'Waves', def: { c1: '#22d3ee', c2: '#f472b6', count: 140, thickness: 2.6, sens: 1.3, speed: 1.0 } },
    { id: 'radar_sweep', name: 'Radar Sweep', cat: 'Circular', def: { c1: '#34d399', c2: '#059669', count: 24, thickness: 2.5, sens: 1.35, radius: 42, speed: 1.0 } },
    { id: 'vinyl_disc', name: 'Vinyl Disc', cat: 'Circular', def: { c1: '#ff4d6d', c2: '#f59e0b', count: 36, thickness: 2.5, sens: 1.3, radius: 40, spin: 0.5 } },
    { id: 'heart_beat_ecg', name: 'Heartbeat ECG', cat: 'Waves', def: { c1: '#fb7185', c2: '#ffffff', count: 120, thickness: 3, sens: 1.35, speed: 1.1 } },
    { id: 'starburst', name: 'Starburst', cat: 'Geometric', def: { c1: '#fde047', c2: '#f97316', count: 32, thickness: 3, sens: 1.35, spin: 0.25 } },
    { id: 'sound_pillars', name: '3D Sound Pillars', cat: 'Bars', def: { c1: '#6366f1', c2: '#22d3ee', count: 20, thickness: 4, sens: 1.3, gap: 22 } },
    { id: 'step_pyramid', name: 'Step Pyramid', cat: 'Bars', def: { c1: '#f59e0b', c2: '#ef4444', count: 20, thickness: 3, sens: 1.3, gap: 20 } },
    { id: 'dna_helix', name: 'DNA Helix', cat: 'Waves', def: { c1: '#38bdf8', c2: '#a855f7', count: 32, thickness: 3.5, sens: 1.3, speed: 1.0 } },
    { id: 'compass_rose', name: 'Compass Rose', cat: 'Circular', def: { c1: '#fbbf24', c2: '#ffffff', count: 16, thickness: 3, sens: 1.3, radius: 34, spin: 0.15 } },
    { id: 'waveform_fill', name: 'Filled Waveform', cat: 'Waves', def: { c1: '#ec4899', c2: '#8b5cf6', count: 96, thickness: 2.5, sens: 1.3 } },
    { id: 'audio_kaleidoscope', name: 'Audio Kaleidoscope', cat: 'Geometric', def: { c1: '#22d3ee', c2: '#ff4d6d', count: 12, thickness: 2.5, sens: 1.35, spin: 0.22 } },
    { id: 'neon_hexgrid', name: 'Neon Hexgrid', cat: 'Geometric', def: { c1: '#14b8a6', c2: '#a855f7', count: 10, thickness: 2.2, sens: 1.35 } },
    { id: 'vu_meters', name: 'Stereo VU Meters', cat: 'Bars', def: { c1: '#22c55e', c2: '#ef4444', count: 18, thickness: 3.5, sens: 1.35 } },
    { id: 'audio_mountains', name: 'Audio Mountains', cat: 'Waves', def: { c1: '#38bdf8', c2: '#312e81', count: 48, thickness: 2.5, sens: 1.35 } },
    { id: 'laser_beams', name: 'Laser Beams', cat: 'Particles', def: { c1: '#f43f5e', c2: '#38bdf8', count: 14, thickness: 2.5, sens: 1.35, speed: 1.1 } },
    { id: 'prism_diamond', name: 'Prism Diamond', cat: 'Geometric', def: { c1: '#c084fc', c2: '#22d3ee', count: 10, thickness: 2.6, sens: 1.35, spin: 0.3 } },
    { id: 'aurora_curtain', name: 'Aurora Curtain', cat: 'Waves', def: { c1: '#2dd4bf', c2: '#818cf8', count: 40, thickness: 3, sens: 1.3, speed: 0.9 } },
    { id: 'circular_dots', name: 'Circular Dots', cat: 'Circular', def: { c1: '#fb7185', c2: '#fde047', count: 36, thickness: 4, sens: 1.35, spin: 0.2 } },
    { id: 'bubble_pop', name: 'Bubble Pop', cat: 'Particles', def: { c1: '#67e8f9', c2: '#c4b5fd', count: 34, thickness: 2.5, sens: 1.35, speed: 0.9 } },
    { id: 'checker_pulse', name: 'Checker Pulse', cat: 'Geometric', def: { c1: '#f472b6', c2: '#22d3ee', count: 10, thickness: 2, sens: 1.3 } },
    { id: 'arc_gauge', name: 'Arc Gauge', cat: 'Circular', def: { c1: '#22d3ee', c2: '#ff4d6d', count: 8, thickness: 6, sens: 1.35, radius: 42 } },
    { id: 'ribbon_wave_3d', name: 'Waterfall 3D', cat: 'Waves', def: { c1: '#38bdf8', c2: '#ec4899', count: 42, thickness: 2.2, sens: 1.3, speed: 1.0 } },
    { id: 'lightning_bolt', name: 'Lightning Arc', cat: 'Particles', def: { c1: '#93c5fd', c2: '#ffffff', count: 36, thickness: 3, sens: 1.4, speed: 1.3 } },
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

      case 'matrix_rain': {
        const cols = clamp(Math.round(n), 8, 60);
        const colW = bw / cols;
        const cellH = Math.max(8, bh / 16);
        for (let i = 0; i < cols; i++) {
          const v = bandVal(bands, i, cols, sens, freqLo, freqHi);
          const colSpd = 0.25 + hash01(i * 4.3 + 1) * 0.55;
          const head = (((hash01(i * 9.7) + sec * colSpd * spd) % 1.4) - 0.2) * bh - bh / 2;
          const tailLen = 4 + Math.round(v * 10);
          const x = -bw / 2 + i * colW + colW / 2;
          for (let k = 0; k < tailLen; k++) {
            const y = head - k * cellH;
            if (y < -bh / 2 || y > bh / 2) continue;
            const alpha = (1 - k / tailLen) * (0.45 + v * 0.55);
            c.fillStyle = k === 0 ? c2 : rgba(c1, alpha);
            const sz = Math.max(3, Math.min(colW * 0.55, cellH * 0.65));
            c.fillRect(x - sz / 2, y - sz / 2, sz, sz * 0.8);
          }
        }
        break;
      }

      case 'lissajous': {
        const segs = clamp(Math.round(n), 40, 180);
        const shift = Math.max(4, Math.floor(wave.length * 0.25));
        c.beginPath();
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const wi = Math.floor(u * (wave.length - 1));
          const sx = (wave[wi] || 0) * sens + Math.sin(u * TAU * 3 + sec * spd * 1.4) * (0.28 + bass * 0.25);
          const sy = (wave[(wi + shift) % wave.length] || 0) * sens + Math.cos(u * TAU * 2 + sec * spd * 1.1) * (0.28 + mid * 0.25);
          const px = sx * bw * 0.34, py = sy * bh * 0.34;
          if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.strokeStyle = rgba(c2, 0.35); c.lineWidth = thick * 2.5; c.stroke();
        c.strokeStyle = c1; c.lineWidth = thick; c.stroke();
        break;
      }

      case 'radar_sweep': {
        const rr = minD * clamp((p.radius ?? 42) / 100, 0.15, 0.48);
        c.strokeStyle = rgba(c1, 0.28); c.lineWidth = Math.max(1, thick * 0.6);
        for (let r = 1; r <= 3; r++) { c.beginPath(); c.arc(0, 0, (rr * r) / 3, 0, TAU); c.stroke(); }
        c.beginPath(); c.moveTo(-rr, 0); c.lineTo(rr, 0); c.moveTo(0, -rr); c.lineTo(0, rr); c.stroke();
        const sweep = sec * spd * 1.4;
        for (let k = 0; k < 14; k++) {
          const a0 = sweep - (k + 1) * 0.055;
          c.fillStyle = rgba(c1, (1 - k / 14) * 0.22);
          c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, rr, a0, a0 + 0.06); c.closePath(); c.fill();
        }
        c.strokeStyle = c1; c.lineWidth = Math.max(2, thick);
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(sweep) * rr, Math.sin(sweep) * rr); c.stroke();
        for (let i = 0; i < n; i++) {
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const ba = hash01(i * 5.7) * TAU;
          const dist = (0.2 + hash01(i * 11.3) * 0.72) * rr;
          const diff = (((sweep - ba) % TAU) + TAU) % TAU;
          const fade = Math.max(0.1, 1 - diff / (TAU * 0.75));
          c.fillStyle = rgba(c2, fade * (0.4 + v * 0.6));
          c.beginPath(); c.arc(Math.cos(ba) * dist, Math.sin(ba) * dist, (2.5 + v * 6) * (minD / 360), 0, TAU); c.fill();
        }
        break;
      }

      case 'vinyl_disc': {
        const vr = minD * clamp((p.radius ?? 40) / 100, 0.2, 0.46) * (0.95 + bass * 0.08 * sens);
        c.rotate(spin || sec * 0.7 * spd);
        c.fillStyle = '#09090b';
        c.beginPath(); c.arc(0, 0, vr, 0, TAU); c.fill();
        for (let g = 0; g < 8; g++) {
          const gr = vr * (0.42 + g * 0.068);
          c.strokeStyle = g % 2 ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.04)';
          c.lineWidth = 1.2;
          c.beginPath(); c.arc(0, 0, gr, 0, TAU); c.stroke();
        }
        // Subtle specular sheen
        c.fillStyle = 'rgba(255,255,255,0.07)';
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, vr * 0.96, -0.5, 0.15); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, vr * 0.96, Math.PI - 0.5, Math.PI + 0.15); c.closePath(); c.fill();
        // Reactive ring around rim
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU;
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          c.strokeStyle = lerpColor(c1, c2, i / n);
          c.lineWidth = Math.max(1.5, thick * 0.8);
          c.beginPath();
          c.moveTo(Math.cos(a) * vr * 1.02, Math.sin(a) * vr * 1.02);
          c.lineTo(Math.cos(a) * (vr * 1.02 + v * vr * 0.24), Math.sin(a) * (vr * 1.02 + v * vr * 0.24));
          c.stroke();
        }
        // Center label
        c.fillStyle = c1;
        c.beginPath(); c.arc(0, 0, vr * 0.34, 0, TAU); c.fill();
        c.fillStyle = c2;
        c.beginPath(); c.arc(0, 0, vr * 0.16, 0, TAU); c.fill();
        c.fillStyle = '#09090b';
        c.beginPath(); c.arc(0, 0, vr * 0.055, 0, TAU); c.fill();
        break;
      }

      case 'heart_beat_ecg': {
        const pts = clamp(Math.round(n), 48, 180);
        const scroll = sec * 0.8 * spd;
        c.beginPath();
        for (let i = 0; i <= pts; i++) {
          const u = i / pts;
          const ph = (((u * 2.4 - scroll) % 1) + 1) % 1;
          let y = 0;
          if (ph > 0.38 && ph < 0.43) y = -0.22;
          else if (ph >= 0.43 && ph < 0.46) y = 0.28;
          else if (ph >= 0.46 && ph < 0.5) y = -1.0;
          else if (ph >= 0.5 && ph < 0.54) y = 0.52;
          else if (ph >= 0.54 && ph < 0.58) y = -0.18;
          else if (ph >= 0.66 && ph < 0.74) y = -0.2 * Math.sin(((ph - 0.66) / 0.08) * Math.PI);
          const wv = (wave[Math.floor(u * (wave.length - 1))] || 0) * 0.16;
          const amp = (0.35 + bass * 0.65) * sens * bh * 0.42;
          const px = (u - 0.5) * bw, py = (y + wv) * amp;
          if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.strokeStyle = rgba(c1, 0.3); c.lineWidth = thick * 3; c.stroke();
        c.strokeStyle = c1; c.lineWidth = thick; c.stroke();
        c.fillStyle = c2;
        c.beginPath(); c.arc(bw * 0.5, 0, Math.max(3, thick * 1.4), 0, TAU); c.fill();
        break;
      }

      case 'starburst': {
        c.rotate(spin || sec * 0.18 * spd);
        const spikes = clamp(Math.round(n), 8, 72);
        c.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const a = (i / (spikes * 2)) * TAU;
          const isTip = i % 2 === 0;
          const v = bandVal(bands, Math.floor(i / 2), spikes, sens, freqLo, freqHi);
          const r = isTip ? minD * (0.18 + v * 0.34) : minD * (0.06 + bass * 0.06);
          const px = Math.cos(a) * r, py = Math.sin(a) * r;
          if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.closePath();
        const g = c.createRadialGradient(0, 0, 2, 0, 0, minD * 0.5);
        g.addColorStop(0, c2); g.addColorStop(1, c1);
        c.fillStyle = g; c.fill();
        c.strokeStyle = rgba('#ffffff', 0.45); c.lineWidth = Math.max(1, thick * 0.5); c.stroke();
        break;
      }

      case 'sound_pillars': {
        const cols = clamp(Math.round(n), 6, 48);
        const step = bw / cols;
        const pw = Math.max(4, step * (1 - gapF));
        const depth = Math.max(4, pw * 0.45);
        const baseY = bh * 0.42;
        for (let i = 0; i < cols; i++) {
          const v = bandVal(bands, i, cols, sens, freqLo, freqHi);
          const ph = Math.max(8, v * bh * 0.72);
          const x = -bw / 2 + i * step + (step - pw) / 2;
          const topY = baseY - ph;
          const baseCol = lerpColor(c1, c2, i / Math.max(1, cols - 1));
          // Front face
          c.fillStyle = baseCol;
          c.fillRect(x, topY, pw, ph);
          // Side face (shaded)
          c.fillStyle = 'rgba(0,0,0,0.34)';
          c.beginPath();
          c.moveTo(x + pw, topY); c.lineTo(x + pw + depth * 0.55, topY - depth * 0.42);
          c.lineTo(x + pw + depth * 0.55, baseY - depth * 0.42); c.lineTo(x + pw, baseY);
          c.closePath(); c.fill();
          // Top cap (lit)
          c.fillStyle = 'rgba(255,255,255,0.4)';
          c.beginPath();
          c.moveTo(x, topY); c.lineTo(x + depth * 0.55, topY - depth * 0.42);
          c.lineTo(x + pw + depth * 0.55, topY - depth * 0.42); c.lineTo(x + pw, topY);
          c.closePath(); c.fill();
        }
        break;
      }

      case 'step_pyramid': {
        const rows = clamp(Math.round(n), 6, 36);
        const rh = (bh * 0.88) / rows;
        const barH = Math.max(2, rh * (1 - gapF * 0.7));
        for (let i = 0; i < rows; i++) {
          const u = i / Math.max(1, rows - 1);
          const v = bandVal(bands, rows - 1 - i, rows, sens, freqLo, freqHi);
          const halfW = Math.max(8, bw * 0.48 * (0.18 + 0.82 * u) * (0.35 + v * 0.75));
          const y = -bh * 0.44 + i * rh + (rh - barH) / 2;
          c.fillStyle = lerpColor(c1, c2, u);
          if (c.roundRect) { c.beginPath(); c.roundRect(-halfW, y, halfW * 2, barH, barH * 0.35); c.fill(); }
          else c.fillRect(-halfW, y, halfW * 2, barH);
        }
        break;
      }

      case 'dna_helix': {
        const nodes = clamp(Math.round(n), 10, 64);
        for (let i = 0; i < nodes; i++) {
          const u = i / Math.max(1, nodes - 1);
          const x = (u - 0.5) * bw * 0.92;
          const v = bandVal(bands, i, nodes, sens, freqLo, freqHi);
          const ph = u * TAU * 2.2 + sec * 2.4 * spd;
          const amp = bh * (0.18 + v * 0.24);
          const y1 = Math.sin(ph) * amp, y2 = -y1;
          c.strokeStyle = rgba(lerpColor(c1, c2, u), 0.5 + v * 0.4);
          c.lineWidth = Math.max(1, thick * 0.65);
          c.beginPath(); c.moveTo(x, y1); c.lineTo(x, y2); c.stroke();
          const r1 = Math.max(3, (3.5 + v * 5) * (minD / 340) * (0.7 + 0.3 * Math.cos(ph)));
          const r2 = Math.max(3, (3.5 + v * 5) * (minD / 340) * (0.7 - 0.3 * Math.cos(ph)));
          c.fillStyle = c1; c.beginPath(); c.arc(x, y1, r1, 0, TAU); c.fill();
          c.fillStyle = c2; c.beginPath(); c.arc(x, y2, r2, 0, TAU); c.fill();
        }
        break;
      }

      case 'compass_rose': {
        c.rotate(spin || sec * 0.14 * spd);
        const pts = clamp(Math.round(n), 8, 32);
        c.strokeStyle = rgba(c2, 0.55); c.lineWidth = Math.max(1.5, thick * 0.7);
        c.beginPath(); c.arc(0, 0, baseR * 0.95, 0, TAU); c.stroke();
        c.beginPath(); c.arc(0, 0, baseR * 0.65, 0, TAU); c.stroke();
        for (let i = 0; i < pts; i++) {
          const a = (i / pts) * TAU;
          const major = i % 4 === 0;
          const v = bandVal(bands, i, pts, sens, freqLo, freqHi);
          const len = baseR * (major ? 0.9 : 0.45) + v * maxLen * (major ? 1.0 : 0.65);
          const half = baseR * (major ? 0.12 : 0.06);
          c.save(); c.rotate(a);
          c.fillStyle = major ? c1 : rgba(c2, 0.75);
          c.beginPath(); c.moveTo(0, -half); c.lineTo(len, 0); c.lineTo(0, half); c.closePath(); c.fill();
          c.restore();
        }
        c.fillStyle = c2; c.beginPath(); c.arc(0, 0, baseR * 0.14 * (1 + beatPulse * 0.25), 0, TAU); c.fill();
        break;
      }

      case 'waveform_fill': {
        const pts = clamp(Math.round(n), 24, 180);
        c.beginPath();
        for (let i = 0; i <= pts; i++) {
          const u = i / pts;
          const wv = Math.abs(wave[Math.floor(u * (wave.length - 1))] || 0);
          const env = Math.pow(Math.sin(u * Math.PI), 0.4);
          const y = -(0.04 + wv * 0.42 * sens) * bh * env;
          if (i === 0) c.moveTo((u - 0.5) * bw, y); else c.lineTo((u - 0.5) * bw, y);
        }
        for (let i = pts; i >= 0; i--) {
          const u = i / pts;
          const wv = Math.abs(wave[Math.floor(u * (wave.length - 1))] || 0);
          const env = Math.pow(Math.sin(u * Math.PI), 0.4);
          const y = (0.04 + wv * 0.42 * sens) * bh * env;
          c.lineTo((u - 0.5) * bw, y);
        }
        c.closePath();
        const g = c.createLinearGradient(0, -bh * 0.45, 0, bh * 0.45);
        g.addColorStop(0, c1); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, c2);
        c.fillStyle = g; c.fill();
        break;
      }

      case 'audio_kaleidoscope': {
        const folds = clamp(Math.round(n), 6, 20);
        c.rotate(spin || sec * 0.22 * spd);
        for (let f = 0; f < folds; f++) {
          c.save();
          c.rotate((f / folds) * TAU);
          if (f % 2) c.scale(1, -1);
          const v1 = bandVal(bands, f, folds, sens, freqLo, (freqLo + freqHi) * 0.5);
          const v2 = bandVal(bands, f + 2, folds, sens, (freqLo + freqHi) * 0.4, freqHi);
          const r1 = minD * (0.1 + v1 * 0.26);
          const r2 = minD * (0.2 + v2 * 0.26);
          c.strokeStyle = lerpColor(c1, c2, f / folds);
          c.fillStyle = rgba(lerpColor(c1, c2, f / folds), 0.22);
          c.lineWidth = Math.max(1.5, thick * 0.8);
          c.beginPath();
          c.moveTo(0, 0); c.lineTo(r1, -r1 * 0.34); c.lineTo(r2, 0); c.lineTo(r1 * 0.8, r1 * 0.28);
          c.closePath(); c.fill(); c.stroke();
          c.restore();
        }
        break;
      }

      case 'neon_hexgrid': {
        const cols = clamp(Math.round(n), 4, 16);
        const rad = (bw / (cols * 1.55)) * 0.92;
        const dx = rad * 1.5, dy = rad * Math.sqrt(3);
        const rows = Math.max(2, Math.round(bh / dy));
        for (let col = -Math.floor(cols / 2); col <= Math.floor(cols / 2); col++) {
          for (let row = -Math.floor(rows / 2); row <= Math.floor(rows / 2); row++) {
            const cx = col * dx;
            const cy = row * dy + (Math.abs(col) % 2 === 1 ? dy / 2 : 0);
            if (Math.abs(cx) > bw * 0.5 || Math.abs(cy) > bh * 0.5) continue;
            const d = Math.hypot(cx / (bw * 0.5), cy / (bh * 0.5));
            const v = bandVal(bands, d * 16, 16, sens, freqLo, freqHi);
            c.strokeStyle = rgba(lerpColor(c1, c2, clamp(d, 0, 1)), 0.3 + v * 0.7);
            c.fillStyle = rgba(lerpColor(c1, c2, clamp(d, 0, 1)), v * 0.36);
            c.lineWidth = Math.max(1.2, thick * 0.7);
            drawPoly(c, cx, cy, rad * (0.45 + v * 0.45), 6, 0);
            c.fill(); c.stroke();
          }
        }
        break;
      }

      case 'vu_meters': {
        const gaugeR = Math.min(bw * 0.24, bh * 0.72);
        const centers = [[-bw * 0.24, bh * 0.28, bass * 0.7 + mid * 0.3], [bw * 0.24, bh * 0.28, mid * 0.5 + high * 0.5]];
        for (const [cx, cy, level] of centers) {
          c.save(); c.translate(cx, cy);
          const lv = clamp(level * sens * 1.1, 0, 1);
          // Background arc ticks
          for (let i = 0; i <= 16; i++) {
            const a = Math.PI + (i / 16) * Math.PI;
            const hot = i / 16 > 0.74;
            c.strokeStyle = hot ? c2 : (i / 16 <= lv ? c1 : 'rgba(255,255,255,0.28)');
            c.lineWidth = i % 4 === 0 ? Math.max(2.5, thick) : Math.max(1.5, thick * 0.6);
            const r0 = gaugeR * (i % 4 === 0 ? 0.78 : 0.85);
            c.beginPath();
            c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
            c.lineTo(Math.cos(a) * gaugeR, Math.sin(a) * gaugeR);
            c.stroke();
          }
          // Needle
          const na = Math.PI + lv * Math.PI;
          c.strokeStyle = '#ffffff'; c.lineWidth = Math.max(2, thick * 0.9);
          c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(na) * gaugeR * 0.88, Math.sin(na) * gaugeR * 0.88); c.stroke();
          c.fillStyle = c2; c.beginPath(); c.arc(0, 0, Math.max(5, gaugeR * 0.1), 0, TAU); c.fill();
          c.restore();
        }
        break;
      }

      case 'audio_mountains': {
        const layers = 4;
        const pts = clamp(Math.round(n), 18, 96);
        for (let k = 0; k < layers; k++) {
          const baseY = bh * (0.04 + k * 0.12);
          const energy = k === 0 ? high : (k === 1 ? mid : bass);
          c.beginPath();
          c.moveTo(-bw / 2, bh * 0.5);
          for (let i = 0; i <= pts; i++) {
            const u = i / pts;
            const v = bandVal(bands, i + k * 5, pts + layers * 5, sens, freqLo, freqHi);
            const ridge = Math.sin(u * Math.PI * (3 + k * 0.8) + k * 2.1 + sec * 0.35 * (k % 2 ? -1 : 1)) * 0.4 + 0.6;
            const hPeak = (0.14 + v * 0.32 + energy * 0.14) * ridge * bh * (1 - k * 0.12);
            c.lineTo((u - 0.5) * bw, baseY - hPeak + bh * 0.16);
          }
          c.lineTo(bw / 2, bh * 0.5);
          c.closePath();
          c.fillStyle = rgba(lerpColor(c1, c2, k / (layers - 1)), 0.4 + k * 0.15);
          c.fill();
          c.strokeStyle = lerpColor(c1, c2, k / (layers - 1));
          c.lineWidth = Math.max(1.2, thick * 0.7); c.stroke();
        }
        break;
      }

      case 'laser_beams': {
        const beams = clamp(Math.round(n), 4, 32);
        c.save(); c.globalCompositeOperation = 'screen';
        for (let i = 0; i < beams; i++) {
          const left = i % 2 === 0;
          const ox = left ? -bw * 0.48 : bw * 0.48;
          const oy = bh * 0.48;
          const v = bandVal(bands, i, beams, sens, freqLo, freqHi);
          const spread = (i / beams) * 1.15 - 0.15 + Math.sin(sec * spd * (1.2 + (i % 3) * 0.35) + i) * 0.25;
          const ang = left ? (-Math.PI * 0.48 + spread) : (-Math.PI * 0.52 - spread);
          const len = Math.hypot(bw, bh) * (0.7 + v * 0.4);
          const g = c.createLinearGradient(ox, oy, ox + Math.cos(ang) * len, oy + Math.sin(ang) * len);
          const col = lerpColor(c1, c2, i / beams);
          g.addColorStop(0, rgba(col, 0.35 + v * 0.55));
          g.addColorStop(1, rgba(col, 0));
          c.strokeStyle = g;
          c.lineWidth = Math.max(2, thick * (1.2 + v * 2.2));
          c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + Math.cos(ang) * len, oy + Math.sin(ang) * len); c.stroke();
        }
        c.restore();
        break;
      }

      case 'prism_diamond': {
        const rings = clamp(Math.round(n), 3, 22);
        c.rotate(spin || sec * 0.22 * spd);
        for (let i = 0; i < rings; i++) {
          const f = (i + 1) / rings;
          const v = bandVal(bands, i, rings, sens, freqLo, freqHi);
          const rad = f * minD * 0.46 * (0.9 + v * 0.18);
          c.save(); c.rotate(i * 0.12 + Math.sin(sec * spd + i * 0.4) * 0.22);
          c.strokeStyle = rgba(lerpColor(c1, c2, f), 0.35 + v * 0.65);
          c.lineWidth = Math.max(1.4, thick * (1.2 - f * 0.5));
          drawPoly(c, 0, 0, rad, 4, Math.PI / 4);
          c.stroke();
          c.restore();
        }
        break;
      }

      case 'aurora_curtain': {
        const strands = clamp(Math.round(n), 12, 80);
        const step = bw / strands;
        for (let i = 0; i < strands; i++) {
          const u = i / Math.max(1, strands - 1);
          const v = bandVal(bands, i, strands, sens, freqLo, freqHi);
          const x = (u - 0.5) * bw;
          const sway = Math.sin(u * 5 + sec * 1.4 * spd) * bh * 0.1;
          const hTop = -bh * 0.44 + sway;
          const hBot = hTop + bh * (0.34 + v * 0.52);
          const g = c.createLinearGradient(0, hTop, 0, hBot);
          const col = lerpColor(c1, c2, u);
          g.addColorStop(0, rgba(col, 0));
          g.addColorStop(0.5, rgba(col, 0.35 + v * 0.5));
          g.addColorStop(1, rgba(col, 0));
          c.fillStyle = g;
          c.fillRect(x, hTop, Math.max(3, step * 1.6), hBot - hTop);
        }
        break;
      }

      case 'circular_dots': {
        c.rotate(spin || sec * 0.2 * spd);
        const rings = 4;
        const perRing = Math.max(8, Math.round(n / rings));
        for (let r = 0; r < rings; r++) {
          const rr = minD * (0.14 + r * 0.1) * (1 + bass * 0.08 * (r % 2 ? -1 : 1));
          for (let i = 0; i < perRing; i++) {
            const a = (i / perRing) * TAU + r * 0.35;
            const v = bandVal(bands, r * perRing + i, rings * perRing, sens, freqLo, freqHi);
            const dotR = Math.max(2, (2.2 + v * 8) * (minD / 360));
            c.fillStyle = lerpColor(c1, c2, (i / perRing + r / rings) % 1);
            c.beginPath(); c.arc(Math.cos(a) * rr, Math.sin(a) * rr, dotR, 0, TAU); c.fill();
          }
        }
        break;
      }

      case 'bubble_pop': {
        for (let i = 0; i < n; i++) {
          const rx = hash01(i * 4.9 + 2);
          const rs = 0.45 + hash01(i * 9.3 + 5) * 0.85;
          const v = bandVal(bands, i, n, sens, freqLo, freqHi);
          const prog = (hash01(i * 13.7) + sec * 0.16 * rs * spd) % 1;
          const bx = (rx - 0.5) * bw + Math.sin(sec * 1.5 * rs + i) * bw * 0.05;
          const by = (0.55 - prog * 1.1) * bh;
          const rad = Math.max(4, (5 + rs * 10 + v * 12) * (minD / 420));
          const col = lerpColor(c1, c2, rx);
          c.fillStyle = rgba(col, 0.14 + v * 0.14);
          c.strokeStyle = rgba(col, 0.5 + v * 0.45);
          c.lineWidth = Math.max(1.2, thick * 0.6);
          c.beginPath(); c.arc(bx, by, rad, 0, TAU); c.fill(); c.stroke();
          c.fillStyle = 'rgba(255,255,255,0.55)';
          c.beginPath(); c.arc(bx - rad * 0.32, by - rad * 0.32, rad * 0.2, 0, TAU); c.fill();
        }
        break;
      }

      case 'checker_pulse': {
        const cols = clamp(Math.round(n), 4, 16);
        const rows = Math.max(3, Math.round(cols * (bh / Math.max(1, bw))));
        const cw = bw / cols, ch = bh / rows;
        for (let r = 0; r < rows; r++) {
          for (let q = 0; q < cols; q++) {
            const v = bandVal(bands, (q + r) % cols, cols, sens, freqLo, freqHi);
            const active = (q + r) % 2 === 0;
            const sz = Math.min(cw, ch) * (active ? 0.55 + v * 0.42 : 0.2 + v * 0.5);
            c.fillStyle = rgba(active ? c1 : c2, 0.25 + v * 0.72);
            c.fillRect(-bw / 2 + q * cw + (cw - sz) / 2, -bh / 2 + r * ch + (ch - sz) / 2, sz, sz);
          }
        }
        break;
      }

      case 'arc_gauge': {
        const arcs = clamp(Math.round(n), 3, 14);
        const maxR = minD * clamp((p.radius ?? 42) / 100, 0.2, 0.48);
        const step = (maxR * 0.76) / arcs;
        c.lineCap = 'round';
        for (let i = 0; i < arcs; i++) {
          const r = maxR - i * step;
          const v = bandVal(bands, i, arcs, sens, freqLo, freqHi);
          c.strokeStyle = 'rgba(255,255,255,0.12)';
          c.lineWidth = Math.max(3, step * 0.62);
          c.beginPath(); c.arc(0, 0, r, -Math.PI * 0.75, Math.PI * 0.75); c.stroke();
          c.strokeStyle = lerpColor(c1, c2, i / Math.max(1, arcs - 1));
          c.beginPath(); c.arc(0, 0, r, -Math.PI * 0.75, -Math.PI * 0.75 + Math.PI * 1.5 * clamp(v, 0.05, 1)); c.stroke();
        }
        break;
      }

      case 'ribbon_wave_3d': {
        const rows = 9;
        const pts = clamp(Math.round(n), 18, 84);
        for (let r = rows - 1; r >= 0; r--) {
          const depth = r / Math.max(1, rows - 1);
          const sc = 1 - depth * 0.42;
          const yOff = (depth - 0.5) * bh * -0.62 + bh * 0.14;
          c.beginPath();
          for (let i = 0; i <= pts; i++) {
            const u = i / pts;
            const v = bandVal(bands, i + r * 2, pts + rows * 2, sens, freqLo, freqHi);
            const env = Math.sin(u * Math.PI);
            const x = (u - 0.5) * bw * sc;
            const y = yOff - (v * bh * 0.24 * env * sc + Math.sin(u * 8 + sec * 2.5 * spd + r * 0.6) * 6 * sc);
            if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.strokeStyle = rgba(lerpColor(c1, c2, depth), 1 - depth * 0.65);
          c.lineWidth = Math.max(1.2, thick * (1 - depth * 0.45));
          c.stroke();
        }
        break;
      }

      case 'lightning_bolt': {
        const segs = clamp(Math.round(n), 12, 60);
        const bolts = 2 + (beatPulse > 0.35 ? 1 : 0);
        const seed = Math.floor(sec * 18 * spd);
        for (let b = 0; b < bolts; b++) {
          c.beginPath();
          for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            const wv = wave[Math.floor(u * (wave.length - 1))] || 0;
            const jag = (hash01(i * 17.3 + seed * 11.7 + b * 41.1) - 0.5) * (0.28 + bass * 0.65) * sens;
            const env = Math.sin(u * Math.PI);
            const x = (u - 0.5) * bw;
            const y = (jag + wv * 0.45) * bh * 0.58 * env;
            if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.strokeStyle = rgba(c1, 0.38 + beatPulse * 0.3);
          c.lineWidth = thick * (3.0 - b * 0.5); c.stroke();
          c.strokeStyle = b === 0 ? c2 : c1;
          c.lineWidth = Math.max(1.2, thick * (1.0 - b * 0.25)); c.stroke();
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
    // +24 Brand-New Distinct Effects
    // Blur & Focus (+4)
    { id: 'tilt_shift', name: 'Tilt Shift', cat: 'Blur', heavy: false, def: { amount: 55 } },
    { id: 'zoom_blur', name: 'Zoom Blur', cat: 'Blur', heavy: true, def: { amount: 45 } },
    { id: 'soft_focus', name: 'Soft Focus', cat: 'Blur', heavy: false, def: { amount: 48 } },
    { id: 'echo_trail', name: 'Echo Trail', cat: 'Blur', heavy: false, def: { amount: 45, angle: 0 } },
    // Light & Glow (+4)
    { id: 'bloom', name: 'Bloom', cat: 'Light', heavy: false, def: { amount: 50 } },
    { id: 'light_leak', name: 'Light Leak', cat: 'Light', heavy: false, def: { amount: 52, color: '#fb923c' } },
    { id: 'spotlight', name: 'Spotlight', cat: 'Light', heavy: false, def: { amount: 58, color: '#000000' } },
    { id: 'sunburst', name: 'Sun Rays', cat: 'Light', heavy: false, def: { amount: 42, color: '#fde68a' } },
    // Color & Tone (+6)
    { id: 'sepia', name: 'Sepia', cat: 'Color', heavy: false, def: { amount: 85 } },
    { id: 'duotone', name: 'Duotone', cat: 'Color', heavy: true, def: { amount: 85, color: '#1e1b4b', color2: '#f43f5e' } },
    { id: 'temperature', name: 'Warm / Cool', cat: 'Color', heavy: false, def: { amount: 68, color: '#f59e0b' } },
    { id: 'fade_film', name: 'Matte Fade', cat: 'Color', heavy: false, def: { amount: 45, color: '#27272a' } },
    { id: 'solarize', name: 'Solarize', cat: 'Color', heavy: true, def: { amount: 75 } },
    { id: 'channel_swap', name: 'Channel Swap', cat: 'Color', heavy: true, def: { amount: 100 } },
    // Distort & Glitch (+5)
    { id: 'vhs_tracking', name: 'VHS Tracking', cat: 'Distort', heavy: true, def: { amount: 50, speed: 1 } },
    { id: 'kaleidoscope', name: 'Kaleidoscope', cat: 'Distort', heavy: false, def: { amount: 100 } },
    { id: 'mirror_x', name: 'Mirror X', cat: 'Distort', heavy: false, def: { amount: 100 } },
    { id: 'mirror_y', name: 'Mirror Y', cat: 'Distort', heavy: false, def: { amount: 100 } },
    { id: 'wave_shear', name: 'Wave Shear', cat: 'Distort', heavy: true, def: { amount: 45, freq: 10, speed: 1 } },
    // Stylize & Texture (+5)
    { id: 'scanlines', name: 'CRT Scanlines', cat: 'Stylize', heavy: false, def: { amount: 48 } },
    { id: 'halftone', name: 'Halftone Dots', cat: 'Stylize', heavy: false, def: { amount: 42, color: '#000000' } },
    { id: 'letterbox', name: 'Cinema Bars', cat: 'Stylize', heavy: false, def: { amount: 45, color: '#000000' } },
    { id: 'film_frame', name: 'Film Frame', cat: 'Stylize', heavy: false, def: { amount: 60, color: '#09090b' } },
    { id: 'edge_detect', name: 'Edge Detect', cat: 'Stylize', heavy: true, def: { amount: 85 } },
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
      else if (fx.id === 'sepia' && a > 0) parts.push(`sepia(${clamp(a, 0, 100)}%)`);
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
      } else if (fx.id === 'tilt_shift' && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        const band = h * 0.28;
        c.save();
        if (c.filter !== undefined) c.filter = `blur(${(2 + amt * 10).toFixed(1)}px)`;
        c.beginPath(); c.rect(0, 0, w, h * 0.5 - band * 0.5); c.rect(0, h * 0.5 + band * 0.5, w, h);
        c.clip();
        c.drawImage(tmp, 0, 0);
        c.restore();
      } else if (fx.id === 'zoom_blur' && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        c.save();
        for (let k = 1; k <= 5; k++) {
          const z = 1 + amt * 0.045 * k;
          c.globalAlpha = 0.22 * (1 - k * 0.14);
          c.save(); c.translate(w / 2, h / 2); c.scale(z, z); c.translate(-w / 2, -h / 2);
          c.drawImage(tmp, 0, 0); c.restore();
        }
        c.restore();
      } else if ((fx.id === 'soft_focus' || fx.id === 'bloom') && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        c.save();
        c.globalCompositeOperation = fx.id === 'bloom' ? 'lighter' : 'screen';
        c.globalAlpha = amt * (fx.id === 'bloom' ? 0.5 : 0.42);
        if (c.filter !== undefined) c.filter = `blur(${(6 + amt * 18).toFixed(1)}px)${fx.id === 'bloom' ? ' brightness(130%)' : ''}`;
        c.drawImage(tmp, 0, 0);
        c.restore();
      } else if (fx.id === 'echo_trail' && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        const ang = ((fx.angle || 0) * Math.PI) / 180;
        const step = amt * 18 * (Math.min(w, h) / 720);
        c.save();
        for (let k = 1; k <= 4; k++) {
          c.globalAlpha = (0.34 / k) * amt + 0.06;
          c.drawImage(tmp, -Math.cos(ang) * step * k, -Math.sin(ang) * step * k);
        }
        c.restore();
      } else if (fx.id === 'light_leak' && amt > 0) {
        const col = fx.color || '#fb923c';
        c.save(); c.globalCompositeOperation = 'screen';
        const px = w * (0.12 + 0.08 * Math.sin(sec * 0.5));
        const g1 = c.createRadialGradient(px, h * 0.14, 10, px, h * 0.14, Math.hypot(w, h) * 0.52);
        g1.addColorStop(0, rgba(col, amt * 0.65)); g1.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g1; c.fillRect(0, 0, w, h);
        const g2 = c.createRadialGradient(w * 0.9, h * 0.85, 10, w * 0.9, h * 0.85, Math.hypot(w, h) * 0.36);
        g2.addColorStop(0, rgba('#fde047', amt * 0.36)); g2.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g2; c.fillRect(0, 0, w, h);
        c.restore();
      } else if (fx.id === 'spotlight' && amt > 0) {
        const col = fx.color || '#000000';
        const g = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * (0.28 - amt * 0.12), w / 2, h / 2, Math.hypot(w, h) * 0.52);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, rgba(col, clamp(amt * 0.95, 0, 0.96)));
        c.save(); c.fillStyle = g; c.fillRect(0, 0, w, h); c.restore();
      } else if (fx.id === 'sunburst' && amt > 0) {
        const col = fx.color || '#fde68a';
        const rays = 12, R = Math.hypot(w, h) * 0.65;
        c.save(); c.translate(w / 2, h / 2); c.rotate(sec * 0.12);
        c.globalCompositeOperation = 'screen';
        c.fillStyle = rgba(col, amt * 0.22);
        for (let i = 0; i < rays; i++) {
          const a0 = (i / rays) * Math.PI * 2;
          c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R, a0, a0 + Math.PI / rays * 0.72); c.closePath(); c.fill();
        }
        c.restore();
      } else if (fx.id === 'temperature' && amt > 0) {
        c.save(); c.globalCompositeOperation = 'soft-light';
        c.fillStyle = rgba(fx.color || '#f59e0b', amt * 0.65);
        c.fillRect(0, 0, w, h);
        c.restore();
      } else if (fx.id === 'fade_film' && amt > 0) {
        c.save(); c.globalCompositeOperation = 'lighten';
        c.fillStyle = rgba(fx.color || '#27272a', amt * 0.72);
        c.fillRect(0, 0, w, h);
        c.restore();
      } else if (fx.id === 'mirror_x' && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        c.save(); c.translate(w, 0); c.scale(-1, 1);
        c.drawImage(tmp, 0, 0, w / 2, h, 0, 0, w / 2, h);
        c.restore();
      } else if (fx.id === 'mirror_y' && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        c.save(); c.translate(0, h); c.scale(1, -1);
        c.drawImage(tmp, 0, 0, w, h / 2, 0, 0, w, h / 2);
        c.restore();
      } else if (fx.id === 'kaleidoscope' && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        c.save();
        c.translate(w, 0); c.scale(-1, 1); c.drawImage(tmp, 0, 0, w / 2, h / 2, 0, 0, w / 2, h / 2);
        c.restore();
        c.save();
        c.translate(0, h); c.scale(1, -1); c.drawImage(tmp, 0, 0, w / 2, h / 2, 0, 0, w / 2, h / 2);
        c.restore();
        c.save();
        c.translate(w, h); c.scale(-1, -1); c.drawImage(tmp, 0, 0, w / 2, h / 2, 0, 0, w / 2, h / 2);
        c.restore();
      } else if (fx.id === 'wave_shear' && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        const sw_ = Math.max(4, Math.round(w / 44));
        const freq = fx.freq || 10, spd = fx.speed || 1;
        c.save(); c.clearRect(0, 0, w, h);
        for (let x = 0; x < w; x += sw_) {
          const dy = Math.sin((x / w) * freq + sec * 5 * spd) * amt * 28 * (h / 720);
          c.drawImage(tmp, x, 0, sw_, h, x, dy, sw_, h);
        }
        c.restore();
      } else if (fx.id === 'vhs_tracking' && amt > 0) {
        const tmp = getScratch('fx_src', w, h);
        const tg = tmp.getContext('2d'); tg.clearRect(0, 0, w, h); tg.drawImage(c.canvas, 0, 0);
        const bandY = ((sec * 0.25 * (fx.speed || 1)) % 1) * h;
        const bandH = Math.max(12, h * 0.14 * (0.5 + amt));
        c.save();
        for (let y = bandY; y < bandY + bandH; y += 6) {
          const off = (hash01(Math.floor(y) + Math.floor(sec * 20)) - 0.5) * amt * 46;
          c.drawImage(tmp, 0, y % h, w, 6, off, y % h, w, 6);
        }
        c.fillStyle = `rgba(255,255,255,${(amt * 0.18).toFixed(2)})`;
        c.fillRect(0, bandY, w, Math.max(3, bandH * 0.12));
        c.restore();
      } else if (fx.id === 'scanlines' && amt > 0) {
        const step = Math.max(3, Math.round(h / 180));
        c.save(); c.fillStyle = `rgba(0,0,0,${(amt * 0.45).toFixed(2)})`;
        for (let y = 0; y < h; y += step * 2) c.fillRect(0, y, w, step);
        c.restore();
      } else if (fx.id === 'halftone' && amt > 0) {
        const step = Math.max(8, Math.round(16 - amt * 6));
        const r = Math.max(1, step * 0.28 * amt);
        c.save(); c.fillStyle = rgba(fx.color || '#000000', amt * 0.38);
        for (let y = step / 2; y < h; y += step) {
          const ox = ((y / step) | 0) % 2 ? step / 2 : 0;
          for (let x = ox; x < w; x += step) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
        }
        c.restore();
      } else if (fx.id === 'letterbox' && amt > 0) {
        const barH = h * (0.04 + amt * 0.18);
        c.save(); c.fillStyle = fx.color || '#000000';
        c.fillRect(0, 0, w, barH); c.fillRect(0, h - barH, w, barH);
        c.restore();
      } else if (fx.id === 'film_frame' && amt > 0) {
        const pad = Math.min(w, h) * (0.025 + amt * 0.045);
        c.save();
        c.strokeStyle = fx.color || '#09090b';
        c.lineWidth = pad * 2;
        c.strokeRect(0, 0, w, h);
        c.strokeStyle = 'rgba(255,255,255,0.22)';
        c.lineWidth = 2;
        c.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        c.restore();
      } else if ((fx.id === 'duotone' || fx.id === 'solarize' || fx.id === 'channel_swap' || fx.id === 'edge_detect') && amt > 0) {
        const scale = Math.min(1, 360 / Math.max(w, h));
        const sw = Math.max(16, Math.round(w * scale)), sh = Math.max(16, Math.round(h * scale));
        const tmp = getScratch('fx_px', sw, sh);
        const tg = tmp.getContext('2d', { willReadFrequently: true });
        tg.clearRect(0, 0, sw, sh); tg.drawImage(c.canvas, 0, 0, sw, sh);
        const img = tg.getImageData(0, 0, sw, sh);
        const d = img.data;
        if (fx.id === 'duotone') {
          const A = hexToRgb(fx.color || '#1e1b4b'), B = hexToRgb(fx.color2 || '#f43f5e');
          for (let i = 0; i < d.length; i += 4) {
            const l = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
            d[i] = d[i] + (A[0] + (B[0] - A[0]) * l - d[i]) * amt;
            d[i + 1] = d[i + 1] + (A[1] + (B[1] - A[1]) * l - d[i + 1]) * amt;
            d[i + 2] = d[i + 2] + (A[2] + (B[2] - A[2]) * l - d[i + 2]) * amt;
          }
        } else if (fx.id === 'solarize') {
          const thr = 255 * (1 - amt * 0.65);
          for (let i = 0; i < d.length; i += 4) {
            if (d[i] > thr) d[i] = 255 - d[i];
            if (d[i + 1] > thr) d[i + 1] = 255 - d[i + 1];
            if (d[i + 2] > thr) d[i + 2] = 255 - d[i + 2];
          }
        } else if (fx.id === 'channel_swap') {
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i], g = d[i + 1], b = d[i + 2];
            d[i] = r + (b - r) * amt;
            d[i + 1] = g + (r - g) * amt;
            d[i + 2] = b + (g - b) * amt;
          }
        } else if (fx.id === 'edge_detect') {
          const src = new Uint8ClampedArray(d);
          for (let y = 1; y < sh - 1; y++) {
            for (let x = 1; x < sw - 1; x++) {
              const i = (y * sw + x) * 4;
              const l = (yy, xx) => { const j = (yy * sw + xx) * 4; return src[j] * 0.3 + src[j + 1] * 0.59 + src[j + 2] * 0.11; };
              const gx = -l(y - 1, x - 1) - 2 * l(y, x - 1) - l(y + 1, x - 1) + l(y - 1, x + 1) + 2 * l(y, x + 1) + l(y + 1, x + 1);
              const gy = -l(y - 1, x - 1) - 2 * l(y - 1, x) - l(y - 1, x + 1) + l(y + 1, x - 1) + 2 * l(y + 1, x) + l(y + 1, x + 1);
              const mag = clamp(Math.hypot(gx, gy) * 1.4, 0, 255);
              d[i] = src[i] + (mag - src[i]) * amt;
              d[i + 1] = src[i + 1] + (mag - src[i + 1]) * amt;
              d[i + 2] = src[i + 2] + (mag - src[i + 2]) * amt;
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
    // +24 Brand-New Distinct Animations
    // Entrance (+6)
    { id: 'drop_in', name: 'Drop In', cat: 'Entrance', dur: 0.8 },
    { id: 'rise_fade', name: 'Rise Fade', cat: 'Entrance', dur: 0.7 },
    { id: 'spin_zoom_in', name: 'Spin Zoom In', cat: 'Entrance', dur: 0.8 },
    { id: 'flip_in_x', name: 'Flip In X', cat: 'Entrance', dur: 0.7 },
    { id: 'flip_in_y', name: 'Flip In Y', cat: 'Entrance', dur: 0.7 },
    { id: 'blur_pop', name: 'Snap Pop', cat: 'Entrance', dur: 0.5 },
    // Exit (+4)
    { id: 'drop_out', name: 'Drop Out', cat: 'Exit', dur: 0.7 },
    { id: 'spin_out', name: 'Spin Out', cat: 'Exit', dur: 0.7 },
    { id: 'slide_out_left', name: 'Slide Out Left', cat: 'Exit', dur: 0.7 },
    { id: 'slide_out_right', name: 'Slide Out Right', cat: 'Exit', dur: 0.7 },
    // Loop (+10)
    { id: 'figure_eight', name: 'Figure Eight', cat: 'Loop', dur: 0 },
    { id: 'heartbeat', name: 'Heartbeat', cat: 'Loop', dur: 0 },
    { id: 'wobble', name: 'Wobble', cat: 'Loop', dur: 0 },
    { id: 'jiggle', name: 'Jiggle', cat: 'Loop', dur: 0 },
    { id: 'orbit_tilt', name: 'Orbit Tilt', cat: 'Loop', dur: 0 },
    { id: 'glitch_hop', name: 'Glitch Hop', cat: 'Loop', dur: 0 },
    { id: 'rubber_band', name: 'Rubber Band', cat: 'Loop', dur: 0 },
    { id: 'sway_slow', name: 'Slow Sway', cat: 'Loop', dur: 0 },
    { id: 'strobe', name: 'Strobe Flash', cat: 'Loop', dur: 0 },
    { id: 'counter_spin', name: 'Counter Spin', cat: 'Loop', dur: 0 },
    // Audio (+4)
    { id: 'bass_punch', name: 'Bass Punch', cat: 'Audio', dur: 0 },
    { id: 'beat_shake', name: 'Beat Shake', cat: 'Audio', dur: 0 },
    { id: 'audio_spin', name: 'Audio Spin', cat: 'Audio', dur: 0 },
    { id: 'treble_spark', name: 'Treble Spark', cat: 'Audio', dur: 0 },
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
      case 'drop_in': {
        const p = clamp(localT / 0.8, 0, 1);
        const bnc = p < 0.65 ? (p / 0.65) * (p / 0.65) : 1 - Math.abs(Math.sin((p - 0.65) / 0.35 * Math.PI)) * 0.18 * (1 - p);
        out.dy = (bnc - 1) * 44 * amt; out.op = clamp(p * 2.5, 0, 1); break;
      }
      case 'rise_fade': { const e = easeOut(pIn); out.dy = (1 - e) * 18 * amt; out.op = e; break; }
      case 'spin_zoom_in': { const e = easeOut(clamp(localT / 0.8, 0, 1)); out.sx = out.sy = 0.12 + 0.88 * e; out.rot = (1 - e) * -360 * amt; out.op = clamp(e * 1.4, 0, 1); break; }
      case 'flip_in_x': { const e = easeOut(pIn); out.sx = Math.max(0.02, Math.abs(Math.sin(e * Math.PI * 0.5))); out.op = clamp(pIn * 2, 0, 1); break; }
      case 'flip_in_y': { const e = easeOut(pIn); out.sy = Math.max(0.02, Math.abs(Math.sin(e * Math.PI * 0.5))); out.op = clamp(pIn * 2, 0, 1); break; }
      case 'blur_pop': { const p = clamp(localT / 0.45, 0, 1); const s = backOut(p); out.sx = out.sy = Math.max(0.05, 1.35 - 0.35 * s); out.op = clamp(p * 2.8, 0, 1); break; }
      case 'drop_out': { const e = easeIn(1 - pOut); out.dy = e * 46 * amt; out.op = pOut; break; }
      case 'spin_out': { const e = easeIn(pOut); out.sx = out.sy = Math.max(0.04, e); out.rot = (1 - e) * 240 * amt; out.op = e; break; }
      case 'slide_out_left': { const e = easeIn(1 - pOut); out.dx = -e * 48 * amt; out.op = pOut; break; }
      case 'slide_out_right': { const e = easeIn(1 - pOut); out.dx = e * 48 * amt; out.op = pOut; break; }
      case 'figure_eight': { out.dx = Math.sin(sec * 1.5) * 9 * amt; out.dy = Math.sin(sec * 3.0) * 4.5 * amt; break; }
      case 'heartbeat': {
        const ph = (sec * 1.15) % 1;
        const beat = (ph < 0.14 ? Math.sin(ph / 0.14 * Math.PI) : (ph > 0.22 && ph < 0.34 ? Math.sin((ph - 0.22) / 0.12 * Math.PI) * 0.72 : 0));
        out.sx = out.sy = 1 + beat * 0.18 * amt; break;
      }
      case 'wobble': {
        const w = Math.sin(sec * 4.2);
        out.rot = w * 10 * amt; out.sx = 1 + Math.abs(w) * 0.08 * amt; out.sy = 1 - Math.abs(w) * 0.06 * amt; break;
      }
      case 'jiggle': {
        out.dy = Math.sin(sec * 9.5) * 2.2 * amt; out.rot = Math.cos(sec * 7.5) * 4.5 * amt; break;
      }
      case 'orbit_tilt': {
        out.dx = Math.cos(sec * 1.8) * 8 * amt; out.dy = Math.sin(sec * 1.8) * 5 * amt; out.rot = Math.sin(sec * 1.8) * 14 * amt; break;
      }
      case 'glitch_hop': {
        const step = Math.floor(sec * 12);
        const on = hash01(step * 7.3) > 0.72;
        if (on) {
          out.dx = (hash01(step * 3.1) - 0.5) * 14 * amt;
          out.dy = (hash01(step * 11.9) - 0.5) * 8 * amt;
          out.op = 0.55 + hash01(step * 19.3) * 0.45;
        }
        break;
      }
      case 'rubber_band': {
        const w = Math.sin(sec * 3.6);
        out.sx = 1 + w * 0.2 * amt; out.sy = 1 / Math.max(0.5, 1 + w * 0.18 * amt); break;
      }
      case 'sway_slow': {
        out.dx = Math.sin(sec * 0.9) * 11 * amt; out.dy = -Math.cos(sec * 1.8) * 2.4 * amt; out.rot = Math.sin(sec * 0.9) * 6 * amt; break;
      }
      case 'strobe': {
        out.op = Math.sin(sec * 24) > 0 ? 1 : clamp(1 - 0.78 * amt, 0.1, 1); break;
      }
      case 'counter_spin': out.rot = -sec * 32 * amt; break;
      case 'bass_punch': {
        const punch = Math.pow(clamp(bass, 0, 1), 1.6);
        out.sx = out.sy = 1 + punch * 0.24 * amt; out.dy = -punch * 4.5 * amt; break;
      }
      case 'beat_shake': {
        const amp = bp * 4.2 * amt;
        out.dx = Math.sin(sec * 64) * amp; out.dy = Math.cos(sec * 73) * amp * 0.8; break;
      }
      case 'audio_spin': out.rot = (sec * 24 + bass * 45) * amt; break;
      case 'treble_spark': {
        const hi = au ? clamp(au.high || 0, 0, 1) : 0;
        out.sx = out.sy = 1 + Math.sin(sec * 28) * hi * 0.09 * amt;
        out.op = clamp(0.7 + hi * 0.3, 0.4, 1); break;
      }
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
    // +24 More Curated Google Fonts across all styles
    { id: 'Poppins', name: 'Poppins', cat: 'Geometric', g: 'Poppins:wght@500;700;900' },
    { id: 'Raleway', name: 'Raleway', cat: 'Sans Serif', g: 'Raleway:wght@500;700;900' },
    { id: 'Sora', name: 'Sora', cat: 'Geometric', g: 'Sora:wght@500;700;800' },
    { id: 'Kanit', name: 'Kanit', cat: 'Bold', g: 'Kanit:wght@600;800;900' },
    { id: 'Rubik', name: 'Rubik', cat: 'Rounded', g: 'Rubik:wght@600;800;900' },
    { id: 'Barlow Condensed', name: 'Barlow Condensed', cat: 'Condensed', g: 'Barlow+Condensed:wght@600;800' },
    { id: 'Fjalla One', name: 'Fjalla One', cat: 'Condensed', g: 'Fjalla+One' },
    { id: 'Staatliches', name: 'Staatliches', cat: 'Display', g: 'Staatliches' },
    { id: 'Titan One', name: 'Titan One', cat: 'Bold', g: 'Titan+One' },
    { id: 'Luckiest Guy', name: 'Luckiest Guy', cat: 'Display', g: 'Luckiest+Guy' },
    { id: 'Alfa Slab One', name: 'Alfa Slab One', cat: 'Bold', g: 'Alfa+Slab+One' },
    { id: 'Bodoni Moda', name: 'Bodoni Moda', cat: 'Serif', g: 'Bodoni+Moda:wght@600;900' },
    { id: 'Cormorant Garamond', name: 'Cormorant Garamond', cat: 'Serif', g: 'Cormorant+Garamond:wght@600;700' },
    { id: 'DM Serif Display', name: 'DM Serif Display', cat: 'Serif', g: 'DM+Serif+Display' },
    { id: 'Fraunces', name: 'Fraunces', cat: 'Vintage', g: 'Fraunces:wght@600;900' },
    { id: 'Chakra Petch', name: 'Chakra Petch', cat: 'Retro', g: 'Chakra+Petch:wght@600;700' },
    { id: 'Michroma', name: 'Michroma', cat: 'Retro', g: 'Michroma' },
    { id: 'Syncopate', name: 'Syncopate', cat: 'Retro', g: 'Syncopate:wght@700' },
    { id: 'Space Mono', name: 'Space Mono', cat: 'Pixel', g: 'Space+Mono:wght@400;700' },
    { id: 'JetBrains Mono', name: 'JetBrains Mono', cat: 'Pixel', g: 'JetBrains+Mono:wght@500;700;800' },
    { id: 'Satisfy', name: 'Satisfy', cat: 'Handwritten', g: 'Satisfy' },
    { id: 'Great Vibes', name: 'Great Vibes', cat: 'Handwritten', g: 'Great+Vibes' },
    { id: 'Yellowtail', name: 'Yellowtail', cat: 'Handwritten', g: 'Yellowtail' },
    { id: 'Nosifer', name: 'Nosifer', cat: 'Decorative', g: 'Nosifer' },
    // +50 More Verified Google Fonts
    { id: 'Inter', name: 'Inter', cat: 'Sans Serif', g: 'Inter:wght@500;700;900' },
    { id: 'Manrope', name: 'Manrope', cat: 'Sans Serif', g: 'Manrope:wght@500;700;800' },
    { id: 'Urbanist', name: 'Urbanist', cat: 'Sans Serif', g: 'Urbanist:wght@500;700;900' },
    { id: 'Work Sans', name: 'Work Sans', cat: 'Sans Serif', g: 'Work+Sans:wght@500;700;900' },
    { id: 'Plus Jakarta', name: 'Jakarta Light', cat: 'Sans Serif', g: 'Plus+Jakarta+Sans:wght@400;600' },
    { id: 'Epilogue', name: 'Epilogue', cat: 'Sans Serif', g: 'Epilogue:wght@500;700;900' },
    { id: 'Saira', name: 'Saira', cat: 'Geometric', g: 'Saira:wght@500;700;900' },
    { id: 'Lexend', name: 'Lexend', cat: 'Geometric', g: 'Lexend:wght@500;700;900' },
    { id: 'Figtree', name: 'Figtree', cat: 'Sans Serif', g: 'Figtree:wght@500;700;900' },
    { id: 'Quicksand', name: 'Quicksand', cat: 'Rounded', g: 'Quicksand:wght@500;700' },
    { id: 'Comfortaa', name: 'Comfortaa', cat: 'Rounded', g: 'Comfortaa:wght@500;700' },
    { id: 'Varela Round', name: 'Varela Round', cat: 'Rounded', g: 'Varela+Round' },
    { id: 'Sniglet', name: 'Sniglet', cat: 'Rounded', g: 'Sniglet:wght@400;800' },
    { id: 'Changa One', name: 'Changa One', cat: 'Bold', g: 'Changa+One' },
    { id: 'Passion One', name: 'Passion One', cat: 'Bold', g: 'Passion+One:wght@700;900' },
    { id: 'Fugaz One', name: 'Fugaz One', cat: 'Display', g: 'Fugaz+One' },
    { id: 'Bungee Shade', name: 'Bungee Shade', cat: 'Decorative', g: 'Bungee+Shade' },
    { id: 'Bungee Inline', name: 'Bungee Inline', cat: 'Decorative', g: 'Bungee+Inline' },
    { id: 'Shrikhand', name: 'Shrikhand', cat: 'Vintage', g: 'Shrikhand' },
    { id: 'Ultra', name: 'Ultra', cat: 'Bold', g: 'Ultra' },
    { id: 'Bowlby One SC', name: 'Bowlby One SC', cat: 'Bold', g: 'Bowlby+One+SC' },
    { id: 'Sigmar One', name: 'Sigmar One', cat: 'Display', g: 'Sigmar+One' },
    { id: 'Lilita One', name: 'Lilita One', cat: 'Bold', g: 'Lilita+One' },
    { id: 'Anton SC', name: 'Anton SC', cat: 'Condensed', g: 'Anton+SC' },
    { id: 'Six Caps', name: 'Six Caps', cat: 'Condensed', g: 'Six+Caps' },
    { id: 'Pathway Gothic One', name: 'Pathway Gothic', cat: 'Condensed', g: 'Pathway+Gothic+One' },
    { id: 'Saira Condensed', name: 'Saira Condensed', cat: 'Condensed', g: 'Saira+Condensed:wght@600;800' },
    { id: 'Lora', name: 'Lora', cat: 'Serif', g: 'Lora:wght@600;700' },
    { id: 'Prata', name: 'Prata', cat: 'Serif', g: 'Prata' },
    { id: 'Libre Baskerville', name: 'Libre Baskerville', cat: 'Serif', g: 'Libre+Baskerville:wght@400;700' },
    { id: 'Bree Serif', name: 'Bree Serif', cat: 'Serif', g: 'Bree+Serif' },
    { id: 'Rozha One', name: 'Rozha One', cat: 'Vintage', g: 'Rozha+One' },
    { id: 'Yeseva One', name: 'Yeseva One', cat: 'Vintage', g: 'Yeseva+One' },
    { id: 'Limelight', name: 'Limelight', cat: 'Vintage', g: 'Limelight' },
    { id: 'Poiret One', name: 'Poiret One', cat: 'Vintage', g: 'Poiret+One' },
    { id: 'Major Mono Display', name: 'Major Mono', cat: 'Retro', g: 'Major+Mono+Display' },
    { id: 'Oxanium', name: 'Oxanium', cat: 'Retro', g: 'Oxanium:wght@500;700;800' },
    { id: 'Rajdhani', name: 'Rajdhani', cat: 'Retro', g: 'Rajdhani:wght@600;700' },
    { id: 'Exo 2', name: 'Exo 2', cat: 'Geometric', g: 'Exo+2:wght@600;800;900' },
    { id: 'Tektur', name: 'Tektur', cat: 'Retro', g: 'Tektur:wght@600;800' },
    { id: 'Fira Code', name: 'Fira Code', cat: 'Pixel', g: 'Fira+Code:wght@500;700' },
    { id: 'DotGothic16', name: 'DotGothic16', cat: 'Pixel', g: 'DotGothic16' },
    { id: 'Kaushan Script', name: 'Kaushan Script', cat: 'Handwritten', g: 'Kaushan+Script' },
    { id: 'Dancing Script', name: 'Dancing Script', cat: 'Handwritten', g: 'Dancing+Script:wght@600;700' },
    { id: 'Kalam', name: 'Kalam', cat: 'Handwritten', g: 'Kalam:wght@400;700' },
    { id: 'Indie Flower', name: 'Indie Flower', cat: 'Handwritten', g: 'Indie+Flower' },
    { id: 'Shadows Into Light', name: 'Shadows Light', cat: 'Handwritten', g: 'Shadows+Into+Light' },
    { id: 'Amatic SC', name: 'Amatic SC', cat: 'Handwritten', g: 'Amatic+SC:wght@700' },
    { id: 'Gloria Hallelujah', name: 'Gloria Hallelujah', cat: 'Handwritten', g: 'Gloria+Hallelujah' },
    { id: 'Metal Mania', name: 'Metal Mania', cat: 'Decorative', g: 'Metal+Mania' },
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
    // +20 Brand-New Crisp Vector Shapes & Symbols
    ['crescent', 'Crescent'], ['bolt', 'Bolt'], ['diamond_ring', 'Four-Star'], ['cloud', 'Cloud'],
    ['drop', 'Drop'], ['leaf', 'Leaf'], ['crown', 'Crown'], ['shield', 'Shield'],
    ['chevron', 'Chevron'], ['plus_thick', 'Plus'], ['minus', 'Bar'], ['parallelogram', 'Slant Box'],
    ['trapezoid', 'Trapezoid'], ['burst8', 'Burst 8'], ['burst12', 'Burst 12'], ['arch', 'Arch'],
    ['play_tri', 'Play'], ['pause_bars', 'Pause'], ['wave_badge', 'Wave Badge'], ['vinyl', 'Vinyl'],
    // +14 More Crisp Vector Shapes
    ['frame_sq', 'Frame'], ['frame_circ', 'Frame Round'], ['ribbon', 'Ribbon'], ['tag', 'Tag'],
    ['speech', 'Speech'], ['moon_full', 'Half Moon'], ['gear8', 'Gear'], ['clover', 'Clover'],
    ['spade', 'Spade'], ['infinity', 'Infinity'], ['house', 'House'], ['gem', 'Gem'],
    ['bookmark', 'Bookmark'], ['hexagon_ring', 'Hex Ring'],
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
      case 'crescent':
        c.arc(0, 0, r, 0.35, TAU - 0.35);
        c.quadraticCurveTo(r * 0.15, 0, Math.cos(0.35) * r, Math.sin(0.35) * r);
        c.closePath(); break;
      case 'bolt':
        c.moveTo(r * 0.15, -r); c.lineTo(-r * 0.55, r * 0.08); c.lineTo(-r * 0.05, r * 0.08);
        c.lineTo(-r * 0.25, r); c.lineTo(r * 0.55, -r * 0.14); c.lineTo(r * 0.04, -r * 0.14); c.closePath(); break;
      case 'diamond_ring':
        for (let i = 0; i < 8; i++) {
          const rad = i % 2 === 0 ? r : r * 0.36;
          const a = -Math.PI / 2 + (i * Math.PI) / 4;
          if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        c.closePath(); break;
      case 'cloud':
        c.moveTo(-w * 0.36, h * 0.28);
        c.bezierCurveTo(-w * 0.54, h * 0.28, -w * 0.52, -h * 0.08, -w * 0.26, -h * 0.08);
        c.bezierCurveTo(-w * 0.22, -h * 0.38, w * 0.18, -h * 0.42, w * 0.24, -h * 0.1);
        c.bezierCurveTo(w * 0.5, -h * 0.12, w * 0.54, h * 0.28, w * 0.3, h * 0.28);
        c.closePath(); break;
      case 'drop':
        c.moveTo(0, -r);
        c.bezierCurveTo(r * 0.8, -r * 0.1, r * 0.85, r * 0.9, 0, r);
        c.bezierCurveTo(-r * 0.85, r * 0.9, -r * 0.8, -r * 0.1, 0, -r);
        c.closePath(); break;
      case 'leaf':
        c.moveTo(0, -r);
        c.bezierCurveTo(r * 0.9, -r * 0.45, r * 0.85, r * 0.55, 0, r);
        c.bezierCurveTo(-r * 0.85, r * 0.55, -r * 0.9, -r * 0.45, 0, -r);
        c.closePath(); break;
      case 'crown':
        c.moveTo(-w * 0.46, h * 0.34); c.lineTo(-w * 0.46, -h * 0.22);
        c.lineTo(-w * 0.18, h * 0.04); c.lineTo(0, -h * 0.36);
        c.lineTo(w * 0.18, h * 0.04); c.lineTo(w * 0.46, -h * 0.22);
        c.lineTo(w * 0.46, h * 0.34); c.closePath(); break;
      case 'shield':
        c.moveTo(0, -r); c.lineTo(r * 0.78, -r * 0.62);
        c.bezierCurveTo(r * 0.82, r * 0.15, r * 0.42, r * 0.72, 0, r);
        c.bezierCurveTo(-r * 0.42, r * 0.72, -r * 0.82, r * 0.15, -r * 0.78, -r * 0.62);
        c.closePath(); break;
      case 'chevron':
        c.moveTo(-w * 0.42, -h * 0.18); c.lineTo(0, h * 0.28); c.lineTo(w * 0.42, -h * 0.18);
        c.lineTo(w * 0.42, -h * 0.42); c.lineTo(0, h * 0.02); c.lineTo(-w * 0.42, -h * 0.42); c.closePath(); break;
      case 'plus_thick': {
        const t = r * 0.24;
        c.moveTo(-t, -r * 0.85); c.lineTo(t, -r * 0.85); c.lineTo(t, -t); c.lineTo(r * 0.85, -t);
        c.lineTo(r * 0.85, t); c.lineTo(t, t); c.lineTo(t, r * 0.85); c.lineTo(-t, r * 0.85);
        c.lineTo(-t, t); c.lineTo(-r * 0.85, t); c.lineTo(-r * 0.85, -t); c.lineTo(-t, -t); c.closePath(); break;
      }
      case 'minus':
        if (c.roundRect) c.roundRect(-w * 0.46, -h * 0.12, w * 0.92, h * 0.24, h * 0.12);
        else c.rect(-w * 0.46, -h * 0.12, w * 0.92, h * 0.24);
        break;
      case 'parallelogram':
        c.moveTo(-w * 0.34, -h * 0.38); c.lineTo(w * 0.48, -h * 0.38);
        c.lineTo(w * 0.34, h * 0.38); c.lineTo(-w * 0.48, h * 0.38); c.closePath(); break;
      case 'trapezoid':
        c.moveTo(-w * 0.28, -h * 0.38); c.lineTo(w * 0.28, -h * 0.38);
        c.lineTo(w * 0.48, h * 0.38); c.lineTo(-w * 0.48, h * 0.38); c.closePath(); break;
      case 'burst8':
        for (let i = 0; i < 16; i++) {
          const rad = i % 2 === 0 ? r : r * 0.62;
          const a = -Math.PI / 2 + (i * Math.PI) / 8;
          if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        c.closePath(); break;
      case 'burst12':
        for (let i = 0; i < 24; i++) {
          const rad = i % 2 === 0 ? r : r * 0.72;
          const a = -Math.PI / 2 + (i * Math.PI) / 12;
          if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        c.closePath(); break;
      case 'arch':
        c.arc(0, h * 0.1, r * 0.85, Math.PI, 0);
        c.lineTo(r * 0.85, h * 0.45); c.lineTo(-r * 0.85, h * 0.45); c.closePath(); break;
      case 'play_tri':
        c.moveTo(-r * 0.55, -r * 0.72); c.lineTo(r * 0.78, 0); c.lineTo(-r * 0.55, r * 0.72); c.closePath(); break;
      case 'pause_bars':
        c.rect(-r * 0.55, -r * 0.72, r * 0.38, r * 1.44);
        c.rect(r * 0.17, -r * 0.72, r * 0.38, r * 1.44); break;
      case 'wave_badge':
        c.moveTo(-w * 0.45, 0);
        c.quadraticCurveTo(-w * 0.22, -h * 0.5, 0, 0);
        c.quadraticCurveTo(w * 0.22, h * 0.5, w * 0.45, 0);
        c.lineTo(w * 0.45, h * 0.35);
        c.lineTo(-w * 0.45, h * 0.35); c.closePath(); break;
      case 'vinyl':
        c.arc(0, 0, r, 0, TAU);
        c.moveTo(r * 0.28, 0); c.arc(0, 0, r * 0.28, 0, TAU, true);
        break;
      case 'frame_sq': {
        const iw = w * 0.72, ih = h * 0.72;
        c.rect(-w / 2, -h / 2, w, h);
        c.moveTo(-iw / 2, -ih / 2); c.lineTo(-iw / 2, ih / 2); c.lineTo(iw / 2, ih / 2); c.lineTo(iw / 2, -ih / 2); c.closePath();
        break;
      }
      case 'frame_circ':
        c.arc(0, 0, r, 0, TAU);
        c.moveTo(r * 0.72, 0); c.arc(0, 0, r * 0.72, 0, TAU, true);
        break;
      case 'ribbon':
        c.moveTo(-w * 0.48, -h * 0.28); c.lineTo(w * 0.48, -h * 0.28);
        c.lineTo(w * 0.36, 0); c.lineTo(w * 0.48, h * 0.28);
        c.lineTo(-w * 0.48, h * 0.28); c.lineTo(-w * 0.36, 0); c.closePath(); break;
      case 'tag':
        c.moveTo(-w * 0.46, -h * 0.28); c.lineTo(w * 0.2, -h * 0.28); c.lineTo(w * 0.48, 0);
        c.lineTo(w * 0.2, h * 0.28); c.lineTo(-w * 0.46, h * 0.28); c.closePath();
        c.moveTo(w * 0.16, 0); c.arc(w * 0.1, 0, Math.min(w, h) * 0.08, 0, TAU, true);
        break;
      case 'speech':
        c.moveTo(-w * 0.32, -h * 0.38); c.lineTo(w * 0.32, -h * 0.38);
        c.quadraticCurveTo(w * 0.48, -h * 0.38, w * 0.48, -h * 0.18);
        c.lineTo(w * 0.48, h * 0.08); c.quadraticCurveTo(w * 0.48, h * 0.24, w * 0.3, h * 0.24);
        c.lineTo(-w * 0.05, h * 0.24); c.lineTo(-w * 0.28, h * 0.46); c.lineTo(-w * 0.22, h * 0.24);
        c.lineTo(-w * 0.32, h * 0.24); c.quadraticCurveTo(-w * 0.48, h * 0.24, -w * 0.48, h * 0.08);
        c.lineTo(-w * 0.48, -h * 0.18); c.quadraticCurveTo(-w * 0.48, -h * 0.38, -w * 0.32, -h * 0.38);
        c.closePath(); break;
      case 'moon_full':
        c.arc(0, 0, r * 0.9, -Math.PI / 2, Math.PI / 2); c.closePath(); break;
      case 'gear8':
        for (let i = 0; i < 16; i++) {
          const rad = i % 2 === 0 ? r * 0.96 : r * 0.72;
          const a = (i * Math.PI) / 8;
          if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        c.closePath(); c.moveTo(r * 0.34, 0); c.arc(0, 0, r * 0.34, 0, TAU, true);
        break;
      case 'clover':
        [[0, -0.34], [0.34, 0], [0, 0.34], [-0.34, 0]].forEach(([dx, dy]) => {
          c.moveTo(r * (dx + 0.38), r * dy); c.arc(r * dx, r * dy, r * 0.38, 0, TAU);
        });
        break;
      case 'spade':
        c.moveTo(0, -r * 0.9);
        c.bezierCurveTo(r * 0.95, -r * 0.1, r * 0.85, r * 0.55, r * 0.12, r * 0.36);
        c.lineTo(r * 0.24, r * 0.88); c.lineTo(-r * 0.24, r * 0.88); c.lineTo(-r * 0.12, r * 0.36);
        c.bezierCurveTo(-r * 0.85, r * 0.55, -r * 0.95, -r * 0.1, 0, -r * 0.9);
        c.closePath(); break;
      case 'infinity':
        c.ellipse(-r * 0.42, 0, r * 0.42, r * 0.28, 0, 0, TAU);
        c.moveTo(r * 0.84, 0); c.ellipse(r * 0.42, 0, r * 0.42, r * 0.28, 0, 0, TAU);
        break;
      case 'house':
        c.moveTo(0, -h * 0.46); c.lineTo(w * 0.48, -h * 0.04); c.lineTo(w * 0.36, -h * 0.04);
        c.lineTo(w * 0.36, h * 0.46); c.lineTo(-w * 0.36, h * 0.46); c.lineTo(-w * 0.36, -h * 0.04);
        c.lineTo(-w * 0.48, -h * 0.04); c.closePath(); break;
      case 'gem':
        c.moveTo(-w * 0.28, -h * 0.38); c.lineTo(w * 0.28, -h * 0.38); c.lineTo(w * 0.48, -h * 0.08);
        c.lineTo(0, h * 0.46); c.lineTo(-w * 0.48, -h * 0.08); c.closePath(); break;
      case 'bookmark':
        c.moveTo(-w * 0.32, -h * 0.46); c.lineTo(w * 0.32, -h * 0.46);
        c.lineTo(w * 0.32, h * 0.46); c.lineTo(0, h * 0.2); c.lineTo(-w * 0.32, h * 0.46); c.closePath(); break;
      case 'hexagon_ring':
        drawPoly(c, 0, 0, r, 6, -Math.PI / 2);
        for (let i = 5; i >= 0; i--) {
          const a = -Math.PI / 2 + (i * TAU) / 6;
          if (i === 5) c.moveTo(Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68);
          else c.lineTo(Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68);
        }
        c.closePath(); break;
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
    { id: 'warm_sunset', name: 'Warm Sunset', fx: [{ id: 'temperature', amount: 65, color: '#f97316', on: true }, { id: 'light_leak', amount: 48, color: '#fb923c', on: true }, { id: 'bloom', amount: 35, on: true }] },
    { id: 'crt_monitor', name: 'CRT Monitor', fx: [{ id: 'scanlines', amount: 52, on: true }, { id: 'rgb_split', amount: 26, on: true }, { id: 'vignette', amount: 50, on: true }] },
    { id: 'cinema_scope', name: 'Cinema Scope', fx: [{ id: 'letterbox', amount: 42, color: '#000000', on: true }, { id: 'contrast', amount: 122, on: true }, { id: 'fade_film', amount: 24, color: '#18181b', on: true }] },
    { id: 'comic_print', name: 'Comic Print', fx: [{ id: 'halftone', amount: 44, color: '#000000', on: true }, { id: 'posterize', amount: 5, on: true }, { id: 'contrast', amount: 135, on: true }] },
    { id: 'cyber_duo', name: 'Cyber Duotone', fx: [{ id: 'duotone', amount: 88, color: '#0f172a', color2: '#22d3ee', on: true }, { id: 'bloom', amount: 32, on: true }] },
    { id: 'vhs_90s', name: 'VHS 90s', fx: [{ id: 'vhs_tracking', amount: 50, speed: 1, on: true }, { id: 'scanlines', amount: 28, on: true }, { id: 'grain', amount: 32, on: true }] },
    { id: 'vintage_sepia', name: 'Vintage Sepia', fx: [{ id: 'sepia', amount: 88, on: true }, { id: 'film_frame', amount: 45, color: '#1c1917', on: true }, { id: 'grain', amount: 24, on: true }] },
    { id: 'neon_edges', name: 'Neon Edges', fx: [{ id: 'edge_detect', amount: 90, on: true }, { id: 'glow', amount: 55, color: '#22d3ee', radius: 14, on: true }] },
    // +10 New FX Presets
    { id: 'vapor_pink', name: 'Vaporwave', fx: [{ id: 'duotone', amount: 85, color: '#2e1065', color2: '#f472b6', on: true }, { id: 'chromatic_aberration', amount: 24, on: true }] },
    { id: 'gold_bloom', name: 'Golden Bloom', fx: [{ id: 'temperature', amount: 72, color: '#f59e0b', on: true }, { id: 'bloom', amount: 65, on: true }, { id: 'vignette', amount: 38, on: true }] },
    { id: 'arctic_ice', name: 'Arctic Ice', fx: [{ id: 'temperature', amount: 68, color: '#38bdf8', on: true }, { id: 'sharpen', amount: 45, on: true }, { id: 'contrast', amount: 118, on: true }] },
    { id: 'super_kaleido', name: 'Kaleidoscope', fx: [{ id: 'kaleidoscope', amount: 48, on: true }, { id: 'saturation', amount: 135, on: true }] },
    { id: 'tilt_mini', name: 'Tilt Focus', fx: [{ id: 'tilt_shift', amount: 60, on: true }, { id: 'saturation', amount: 128, on: true }] },
    { id: 'soft_angel', name: 'Soft Focus', fx: [{ id: 'soft_focus', amount: 58, on: true }, { id: 'bloom', amount: 42, on: true }] },
    { id: 'solar_pop', name: 'Solarize', fx: [{ id: 'solarize', amount: 65, on: true }, { id: 'contrast', amount: 132, on: true }] },
    { id: 'mirror_split', name: 'Mirror Split', fx: [{ id: 'mirror_x', amount: 100, on: true }, { id: 'contrast', amount: 120, on: true }] },
    { id: 'red_leak', name: 'Film Leak', fx: [{ id: 'light_leak', amount: 72, color: '#ef4444', on: true }, { id: 'grain', amount: 34, on: true }, { id: 'fade_film', amount: 28, color: '#1c1917', on: true }] },
    { id: 'channel_trippy', name: 'Channel Shift', fx: [{ id: 'channel_swap', amount: 85, on: true }, { id: 'rgb_split', amount: 32, on: true }] },
    // +50 More Curated FX Presets
    { id: 'fx_cyber_glow', name: 'Cyan Glow', fx: [{ id: 'glow', amount: 65, color: '#06b6d4', radius: 22, on: true }] },
    { id: 'fx_rose_glow', name: 'Rose Glow', fx: [{ id: 'glow', amount: 62, color: '#f43f5e', radius: 20, on: true }] },
    { id: 'fx_gold_glow', name: 'Gold Glow', fx: [{ id: 'glow', amount: 58, color: '#facc15', radius: 18, on: true }] },
    { id: 'fx_lime_glow', name: 'Acid Glow', fx: [{ id: 'glow', amount: 64, color: '#84cc16', radius: 20, on: true }] },
    { id: 'fx_purple_halo', name: 'Violet Halo', fx: [{ id: 'outer_glow', amount: 72, color: '#a855f7', radius: 26, on: true }] },
    { id: 'fx_inner_fire', name: 'Inner Fire', fx: [{ id: 'inner_glow', amount: 65, color: '#f97316', on: true }] },
    { id: 'fx_deep_shadow', name: 'Drop Shadow', fx: [{ id: 'shadow', amount: 80, x: 0, y: 12, blur: 20, color: '#000000', on: true }] },
    { id: 'fx_hard_shadow', name: 'Hard Shadow', fx: [{ id: 'shadow', amount: 95, x: 6, y: 6, blur: 0, color: '#09090b', on: true }] },
    { id: 'fx_white_stick', name: 'White Sticker', fx: [{ id: 'outline', amount: 6, color: '#ffffff', on: true }] },
    { id: 'fx_black_ink', name: 'Ink Outline', fx: [{ id: 'outline', amount: 5, color: '#09090b', on: true }] },
    { id: 'fx_cyan_edge', name: 'Cyan Outline', fx: [{ id: 'outline', amount: 4, color: '#22d3ee', on: true }, { id: 'glow', amount: 40, color: '#22d3ee', radius: 12, on: true }] },
    { id: 'fx_pink_edge', name: 'Pink Outline', fx: [{ id: 'outline', amount: 4, color: '#ec4899', on: true }, { id: 'glow', amount: 40, color: '#ec4899', radius: 12, on: true }] },
    { id: 'fx_heavy_blur', name: 'Heavy Blur', fx: [{ id: 'blur', amount: 22, on: true }] },
    { id: 'fx_motion_fast', name: 'Speed Blur', fx: [{ id: 'motion_blur', amount: 55, on: true }] },
    { id: 'fx_radial_spin', name: 'Radial Spin', fx: [{ id: 'radial_blur', amount: 45, on: true }] },
    { id: 'fx_zoom_punch', name: 'Zoom Punch', fx: [{ id: 'zoom_blur', amount: 42, on: true }, { id: 'contrast', amount: 118, on: true }] },
    { id: 'fx_dir_blur', name: 'Dir Blur', fx: [{ id: 'directional_blur', amount: 48, on: true }] },
    { id: 'fx_pop_color', name: 'Vivid Pop', fx: [{ id: 'saturation', amount: 185, on: true }, { id: 'contrast', amount: 116, on: true }] },
    { id: 'fx_muted_fade', name: 'Muted Film', fx: [{ id: 'saturation', amount: 58, on: true }, { id: 'fade_film', amount: 38, color: '#27272a', on: true }] },
    { id: 'fx_bright_air', name: 'Airy Bright', fx: [{ id: 'brightness', amount: 124, on: true }, { id: 'soft_focus', amount: 35, on: true }] },
    { id: 'fx_moody_dark', name: 'Moody Dark', fx: [{ id: 'brightness', amount: 76, on: true }, { id: 'contrast', amount: 132, on: true }, { id: 'vignette', amount: 55, on: true }] },
    { id: 'fx_hue_90', name: 'Hue +90°', fx: [{ id: 'hue', amount: 90, on: true }] },
    { id: 'fx_hue_180', name: 'Hue Flip', fx: [{ id: 'hue', amount: 180, on: true }] },
    { id: 'fx_hue_270', name: 'Hue -90°', fx: [{ id: 'hue', amount: 270, on: true }] },
    { id: 'fx_invert_neg', name: 'Negative', fx: [{ id: 'invert', amount: 100, on: true }] },
    { id: 'fx_invert_pop', name: 'Acid Invert', fx: [{ id: 'invert', amount: 100, on: true }, { id: 'saturation', amount: 165, on: true }] },
    { id: 'fx_duo_red', name: 'Red Noir', fx: [{ id: 'duotone', amount: 90, color: '#09090b', color2: '#ef4444', on: true }] },
    { id: 'fx_duo_gold', name: 'Obsidian Gold', fx: [{ id: 'duotone', amount: 90, color: '#09090b', color2: '#facc15', on: true }] },
    { id: 'fx_duo_mint', name: 'Forest Mint', fx: [{ id: 'duotone', amount: 88, color: '#022c22', color2: '#34d399', on: true }] },
    { id: 'fx_duo_sunset', name: 'Purple Sun', fx: [{ id: 'duotone', amount: 88, color: '#1e1b4b', color2: '#fb923c', on: true }] },
    { id: 'fx_duo_ice', name: 'Deep Ice', fx: [{ id: 'duotone', amount: 88, color: '#082f49', color2: '#7dd3fc', on: true }] },
    { id: 'fx_chroma_hi', name: 'Chroma Max', fx: [{ id: 'chromatic_aberration', amount: 72, on: true }] },
    { id: 'fx_rgb_hard', name: 'Hard RGB', fx: [{ id: 'rgb_split', amount: 82, on: true }] },
    { id: 'fx_ripple_w', name: 'Water Ripple', fx: [{ id: 'ripple', amount: 52, on: true }] },
    { id: 'fx_lens_fish', name: 'Fisheye', fx: [{ id: 'lens_distortion', amount: 62, on: true }] },
    { id: 'fx_displace', name: 'Warp Liquid', fx: [{ id: 'displacement', amount: 55, on: true }] },
    { id: 'fx_wave_sh', name: 'Wave Shear', fx: [{ id: 'wave_shear', amount: 48, on: true }] },
    { id: 'fx_mosaic_big', name: 'Big Mosaic', fx: [{ id: 'mosaic', amount: 54, on: true }] },
    { id: 'fx_pixel_8bit', name: '8-Bit Retro', fx: [{ id: 'pixelation', amount: 48, on: true }, { id: 'posterize', amount: 6, on: true }] },
    { id: 'fx_noise_heavy', name: 'TV Static', fx: [{ id: 'noise', amount: 62, on: true }, { id: 'grayscale', amount: 75, on: true }] },
    { id: 'fx_grain_film', name: '35mm Grain', fx: [{ id: 'grain', amount: 52, on: true }, { id: 'contrast', amount: 118, on: true }] },
    { id: 'fx_emboss_st', name: 'Stone Emboss', fx: [{ id: 'emboss', amount: 78, on: true }] },
    { id: 'fx_sharp_hd', name: 'Crisp HD', fx: [{ id: 'sharpen', amount: 78, on: true }, { id: 'contrast', amount: 112, on: true }] },
    { id: 'fx_echo_tr', name: 'Echo Trail', fx: [{ id: 'echo_trail', amount: 64, on: true }] },
    { id: 'fx_spot_dr', name: 'Spotlight', fx: [{ id: 'spotlight', amount: 68, color: '#fef9c3', on: true }] },
    { id: 'fx_sunburst', name: 'Sunburst', fx: [{ id: 'sunburst', amount: 58, color: '#fde047', on: true }] },
    { id: 'fx_mir_y', name: 'Mirror Vert', fx: [{ id: 'mirror_y', amount: 100, on: true }] },
    { id: 'fx_frame_film', name: 'Film Frame', fx: [{ id: 'film_frame', amount: 68, color: '#09090b', on: true }, { id: 'grain', amount: 28, on: true }] },
    { id: 'fx_letter_cin', name: 'Wide Cinema', fx: [{ id: 'letterbox', amount: 58, color: '#000000', on: true }, { id: 'color_correction', amount: 120, on: true }] },
    { id: 'fx_poster_pop', name: 'Poster Pop', fx: [{ id: 'posterize', amount: 4, on: true }, { id: 'saturation', amount: 165, on: true }] },
  ];

  const TEXT_PRESETS = [
    { id: 'bold_title', name: 'Bold Title', font: 'Anton', size: 68, color: '#ffffff', strokeW: 6, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'editorial', name: 'Editorial Serif', font: 'Playfair Display', size: 56, color: '#fef3c7', strokeW: 0, strokeColor: '#09090b', uppercase: false, bgBox: false },
    { id: 'retro_synth', name: 'Retro Synth', font: 'Orbitron', size: 52, color: '#22d3ee', strokeW: 4, strokeColor: '#1e1b4b', uppercase: true, bgBox: false },
    { id: 'pixel_hud', name: 'Pixel HUD', font: 'Press Start 2P', size: 32, color: '#fde047', strokeW: 4, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'street_tag', name: 'Street Tag', font: 'Permanent Marker', size: 58, color: '#fb7185', strokeW: 5, strokeColor: '#09090b', uppercase: false, bgBox: false },
    { id: 'pill_label', name: 'Card Label', font: 'Plus Jakarta Sans', size: 40, color: '#ffffff', strokeW: 0, strokeColor: '#09090b', uppercase: true, bgBox: true, bgColor: '#09090b', bgOpacity: 68 },
    { id: 'ink_clean', name: 'Ink Clean', font: 'Space Grotesk', size: 52, color: '#111827', strokeW: 0, strokeColor: '#ffffff', uppercase: false, bgBox: false },
    { id: 'poster_caps', name: 'Poster Caps', font: 'Bebas Neue', size: 78, color: '#fde047', strokeW: 5, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'royal_gold', name: 'Royal Gold', font: 'Cinzel', size: 52, color: '#fef3c7', strokeW: 3, strokeColor: '#451a03', uppercase: true, bgBox: false },
    { id: 'comic_pop', name: 'Comic Pop', font: 'Bangers', size: 72, color: '#fb7185', strokeW: 6, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'script_soft', name: 'Soft Script', font: 'Pacifico', size: 56, color: '#ffffff', strokeW: 2, strokeColor: '#312e81', uppercase: false, bgBox: false },
    { id: 'tape_badge', name: 'Tape Badge', font: 'VT323', size: 54, color: '#22c55e', strokeW: 0, strokeColor: '#000000', uppercase: true, bgBox: true, bgColor: '#052e16', bgOpacity: 82 },
    // +10 New Text Presets
    { id: 'glitch_cyber', name: 'Cyber Glitch', font: 'Rubik Glitch', size: 58, color: '#22d3ee', strokeW: 3, strokeColor: '#ec4899', uppercase: true, bgBox: false },
    { id: 'wide_futu', name: 'Wide Sci-Fi', font: 'Syncopate', size: 42, color: '#f8fafc', strokeW: 0, strokeColor: '#09090b', uppercase: true, spacing: 6, bgBox: false },
    { id: 'luxury_serif', name: 'Luxury Serif', font: 'Bodoni Moda', size: 60, color: '#fde68a', strokeW: 0, strokeColor: '#09090b', uppercase: false, bgBox: false },
    { id: 'caption_white', name: 'Caption White', font: 'Poppins', size: 42, color: '#111827', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: true, bgColor: '#ffffff', bgOpacity: 92 },
    { id: 'caption_red', name: 'Impact Tag', font: 'Kanit', size: 46, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: true, bgBox: true, bgColor: '#e11d48', bgOpacity: 92 },
    { id: 'code_hud', name: 'Code Mono', font: 'JetBrains Mono', size: 36, color: '#a3e635', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: true, bgColor: '#09090b', bgOpacity: 78 },
    { id: 'arcade_bold', name: 'Arcade Punch', font: 'Titan One', size: 60, color: '#facc15', strokeW: 6, strokeColor: '#1e1b4b', uppercase: true, bgBox: false },
    { id: 'horror_drip', name: 'Spooky Drip', font: 'Nosifer', size: 46, color: '#ef4444', strokeW: 4, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'signature_gold', name: 'Signature', font: 'Great Vibes', size: 70, color: '#fef08a', strokeW: 1, strokeColor: '#451a03', uppercase: false, bgBox: false },
    { id: 'news_strip', name: 'News Strip', font: 'Barlow Condensed', size: 58, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: true, bgBox: true, bgColor: '#18181b', bgOpacity: 88 },
    // +50 More Distinct Text Presets
    { id: 'tp_clean_white', name: 'Clean White', font: 'Inter', size: 50, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: false },
    { id: 'tp_clean_dark', name: 'Clean Dark', font: 'Inter', size: 50, color: '#09090b', strokeW: 0, strokeColor: '#ffffff', uppercase: false, bgBox: false },
    { id: 'tp_bold_red', name: 'Crimson Impact', font: 'Anton', size: 74, color: '#ef4444', strokeW: 6, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'tp_bold_cyan', name: 'Cyan Impact', font: 'Archivo Black', size: 64, color: '#22d3ee', strokeW: 5, strokeColor: '#083344', uppercase: true, bgBox: false },
    { id: 'tp_bold_lime', name: 'Lime Impact', font: 'Black Ops One', size: 58, color: '#a3e635', strokeW: 5, strokeColor: '#052e16', uppercase: true, bgBox: false },
    { id: 'tp_yellow_box', name: 'Yellow Banner', font: 'Anton', size: 48, color: '#09090b', strokeW: 0, strokeColor: '#000000', uppercase: true, bgBox: true, bgColor: '#facc15', bgOpacity: 96 },
    { id: 'tp_cyan_box', name: 'Cyan Tag', font: 'Sora', size: 42, color: '#042f2e', strokeW: 0, strokeColor: '#000000', uppercase: true, bgBox: true, bgColor: '#22d3ee', bgOpacity: 94 },
    { id: 'tp_pink_box', name: 'Pink Tag', font: 'Outfit', size: 42, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: true, bgBox: true, bgColor: '#ec4899', bgOpacity: 92 },
    { id: 'tp_violet_box', name: 'Violet Tag', font: 'Manrope', size: 42, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: true, bgBox: true, bgColor: '#7c3aed', bgOpacity: 92 },
    { id: 'tp_black_bar', name: 'Subtitle Bar', font: 'Work Sans', size: 38, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: true, bgColor: '#09090b', bgOpacity: 76 },
    { id: 'tp_cinema_sub', name: 'Cinema Yellow', font: 'Inter', size: 36, color: '#fde047', strokeW: 3, strokeColor: '#000000', uppercase: false, bgBox: false },
    { id: 'tp_caps_tall', name: 'Tall Poster', font: 'Six Caps', size: 108, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: true, spacing: 4, bgBox: false },
    { id: 'tp_cond_red', name: 'Breaking Red', font: 'Anton SC', size: 68, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: true, bgBox: true, bgColor: '#dc2626', bgOpacity: 96 },
    { id: 'tp_sports', name: 'Sports Hero', font: 'Saira Condensed', size: 74, color: '#f8fafc', strokeW: 5, strokeColor: '#1d4ed8', uppercase: true, bgBox: false },
    { id: 'tp_racing', name: 'Turbo Italic', font: 'Fugaz One', size: 62, color: '#fb923c', strokeW: 5, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'tp_comic_y', name: 'Boom Yellow', font: 'Luckiest Guy', size: 68, color: '#facc15', strokeW: 7, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'tp_comic_b', name: 'Pow Blue', font: 'Bangers', size: 74, color: '#38bdf8', strokeW: 7, strokeColor: '#0f172a', uppercase: true, bgBox: false },
    { id: 'tp_bubbly_p', name: 'Bubble Pink', font: 'Fredoka', size: 62, color: '#f472b6', strokeW: 5, strokeColor: '#ffffff', uppercase: false, bgBox: false },
    { id: 'tp_bubbly_m', name: 'Mint Candy', font: 'Baloo 2', size: 62, color: '#34d399', strokeW: 5, strokeColor: '#022c22', uppercase: false, bgBox: false },
    { id: 'tp_soft_round', name: 'Soft Round', font: 'Quicksand', size: 52, color: '#f8fafc', strokeW: 0, strokeColor: '#000000', uppercase: false, spacing: 2, bgBox: false },
    { id: 'tp_comfort', name: 'Comfortaa Air', font: 'Comfortaa', size: 46, color: '#bae6fd', strokeW: 0, strokeColor: '#000000', uppercase: false, spacing: 3, bgBox: false },
    { id: 'tp_ultra_blk', name: 'Ultra Heavy', font: 'Ultra', size: 54, color: '#ffffff', strokeW: 4, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'tp_slab_gold', name: 'Slab Gold', font: 'Alfa Slab One', size: 56, color: '#fbbf24', strokeW: 4, strokeColor: '#451a03', uppercase: true, bgBox: false },
    { id: 'tp_staat_pop', name: 'Staat Poster', font: 'Staatliches', size: 74, color: '#f43f5e', strokeW: 0, strokeColor: '#000000', uppercase: true, spacing: 3, bgBox: false },
    { id: 'tp_passion', name: 'Passion Caps', font: 'Passion One', size: 72, color: '#fde047', strokeW: 4, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'tp_bungee_sh', name: 'Neon Shade', font: 'Bungee Shade', size: 48, color: '#22d3ee', strokeW: 0, strokeColor: '#000000', uppercase: true, bgBox: false },
    { id: 'tp_bungee_in', name: 'Inline Retro', font: 'Bungee Inline', size: 50, color: '#fb7185', strokeW: 2, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'tp_vogue', name: 'Vogue Serif', font: 'Cormorant Garamond', size: 64, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: false, spacing: 2, bgBox: false },
    { id: 'tp_prata', name: 'Atelier', font: 'Prata', size: 58, color: '#f5f0e6', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: false },
    { id: 'tp_lora_ink', name: 'Novel Ink', font: 'Lora', size: 54, color: '#1c1917', strokeW: 0, strokeColor: '#ffffff', uppercase: false, bgBox: false },
    { id: 'tp_fraunces', name: 'Retro Editorial', font: 'Fraunces', size: 56, color: '#fde68a', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: false },
    { id: 'tp_abril', name: 'Magazine', font: 'Abril Fatface', size: 62, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: false },
    { id: 'tp_limelight', name: 'Art Deco', font: 'Limelight', size: 56, color: '#fcd34d', strokeW: 2, strokeColor: '#1c1917', uppercase: true, bgBox: false },
    { id: 'tp_poiret', name: 'Airy Deco', font: 'Poiret One', size: 62, color: '#f8fafc', strokeW: 0, strokeColor: '#000000', uppercase: true, spacing: 6, bgBox: false },
    { id: 'tp_western', name: 'Western Rye', font: 'Rye', size: 46, color: '#fbbf24', strokeW: 4, strokeColor: '#451a03', uppercase: true, bgBox: false },
    { id: 'tp_disco', name: 'Disco Glow', font: 'Monoton', size: 50, color: '#ec4899', strokeW: 0, strokeColor: '#000000', uppercase: true, bgBox: false },
    { id: 'tp_cyber_sq', name: 'Mecha Title', font: 'Oxanium', size: 56, color: '#38bdf8', strokeW: 3, strokeColor: '#0f172a', uppercase: true, spacing: 3, bgBox: false },
    { id: 'tp_hud_tech', name: 'Cyber HUD', font: 'Chakra Petch', size: 52, color: '#2dd4bf', strokeW: 0, strokeColor: '#000000', uppercase: true, spacing: 4, bgBox: false },
    { id: 'tp_michroma', name: 'Wide Chrome', font: 'Michroma', size: 38, color: '#e2e8f0', strokeW: 0, strokeColor: '#000000', uppercase: true, spacing: 5, bgBox: false },
    { id: 'tp_tektur', name: 'Game Block', font: 'Tektur', size: 56, color: '#facc15', strokeW: 4, strokeColor: '#09090b', uppercase: true, bgBox: false },
    { id: 'tp_major', name: 'Mono Art', font: 'Major Mono Display', size: 44, color: '#a5b4fc', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: false },
    { id: 'tp_silk', name: 'Pixel Clean', font: 'Silkscreen', size: 38, color: '#ffffff', strokeW: 4, strokeColor: '#4c1d95', uppercase: true, bgBox: false },
    { id: 'tp_dotg', name: 'Tokyo Dot', font: 'DotGothic16', size: 48, color: '#22d3ee', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: true, bgColor: '#09090b', bgOpacity: 84 },
    { id: 'tp_fira', name: 'Terminal', font: 'Fira Code', size: 34, color: '#34d399', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: true, bgColor: '#022c22', bgOpacity: 88 },
    { id: 'tp_kaushan', name: 'Brush Script', font: 'Kaushan Script', size: 60, color: '#fb923c', strokeW: 2, strokeColor: '#09090b', uppercase: false, bgBox: false },
    { id: 'tp_dance', name: 'Love Script', font: 'Dancing Script', size: 66, color: '#fda4af', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: false },
    { id: 'tp_yellowt', name: 'Retro Script', font: 'Yellowtail', size: 62, color: '#fde047', strokeW: 3, strokeColor: '#7c2d12', uppercase: false, bgBox: false },
    { id: 'tp_caveat', name: 'Sticky Note', font: 'Caveat', size: 64, color: '#18181b', strokeW: 0, strokeColor: '#000000', uppercase: false, bgBox: true, bgColor: '#fef08a', bgOpacity: 96 },
    { id: 'tp_amatic', name: 'Indie Sketch', font: 'Amatic SC', size: 78, color: '#ffffff', strokeW: 0, strokeColor: '#000000', uppercase: true, spacing: 3, bgBox: false },
    { id: 'tp_metal', name: 'Heavy Metal', font: 'Metal Mania', size: 62, color: '#e2e8f0', strokeW: 4, strokeColor: '#991b1b', uppercase: true, bgBox: false },
  ];

  const VIS_PRESETS = [
    { id: 'studio_dual', name: 'Studio Dual', visKind: 'waveform_mirror', c1: '#ffffff', c2: '#ff4d6d', count: 96, thickness: 3.5, sens: 1.3 },
    { id: 'eq_club', name: 'Club Equalizer', visKind: 'audio_equalizer', c1: '#22c55e', c2: '#ef4444', count: 18, thickness: 10, sens: 1.35 },
    { id: 'halo_gold', name: 'Golden Halo', visKind: 'audio_halo', c1: '#fde68a', c2: '#f97316', count: 64, thickness: 4.5, sens: 1.3 },
    { id: 'tunnel_cyber', name: 'Hex Tunnel', visKind: 'frequency_tunnel', c1: '#22d3ee', c2: '#a855f7', count: 18, thickness: 2.6, sens: 1.3 },
    { id: 'spiral_pop', name: 'Spiral Pop', visKind: 'spiral_spectrum', c1: '#f59e0b', c2: '#ec4899', count: 72, thickness: 3, sens: 1.3 },
    { id: 'scope_retro', name: 'Green Scope', visKind: 'oscilloscope', c1: '#34d399', c2: '#10b981', count: 128, thickness: 2.5, sens: 1.5 },
    { id: 'matrix_drop', name: 'Matrix Drop', visKind: 'matrix_rain', c1: '#22c55e', c2: '#dcfce7', count: 32, thickness: 3.5, sens: 1.4 },
    { id: 'vinyl_gold', name: 'Vinyl Gold', visKind: 'vinyl_disc', c1: '#f59e0b', c2: '#fef08a', count: 40, thickness: 2.5, sens: 1.35 },
    { id: 'dna_neon', name: 'Neon DNA', visKind: 'dna_helix', c1: '#22d3ee', c2: '#f472b6', count: 36, thickness: 3.5, sens: 1.3 },
    { id: 'ecg_pulse', name: 'Pulse Monitor', visKind: 'heart_beat_ecg', c1: '#fb7185', c2: '#ffe4e6', count: 120, thickness: 3, sens: 1.4 },
    { id: 'pillars_ice', name: 'Ice Pillars', visKind: 'sound_pillars', c1: '#38bdf8', c2: '#e0f2fe', count: 22, thickness: 4, sens: 1.35 },
    { id: 'mountains_dusk', name: 'Dusk Peaks', visKind: 'audio_mountains', c1: '#fb7185', c2: '#312e81', count: 52, thickness: 2.5, sens: 1.35 },
    { id: 'laser_club', name: 'Club Lasers', visKind: 'laser_beams', c1: '#ec4899', c2: '#22d3ee', count: 16, thickness: 2.5, sens: 1.4 },
    { id: 'storm_arc', name: 'Storm Arc', visKind: 'lightning_bolt', c1: '#60a5fa', c2: '#ffffff', count: 40, thickness: 3, sens: 1.45 },
    // +8 New Visualizer Presets
    { id: 'ink_bars', name: 'Minimal Ink', visKind: 'classic_spectrum', c1: '#18181b', c2: '#ff4d6d', count: 32, thickness: 6, sens: 1.3 },
    { id: 'aurora_ribbon', name: 'Aurora Ribbon', visKind: 'aurora_curtain', c1: '#2dd4bf', c2: '#818cf8', count: 48, thickness: 3, sens: 1.35 },
    { id: 'pink_ring', name: 'Sakura Ring', visKind: 'circular_spectrum', c1: '#f472b6', c2: '#fff1f2', count: 64, thickness: 4, sens: 1.3 },
    { id: 'sunset_waves', name: 'Sunset Waves', visKind: 'multi_wave_spectrum', c1: '#fb923c', c2: '#db2777', count: 68, thickness: 3, sens: 1.3 },
    { id: 'ruby_mirror', name: 'Ruby Mirror', visKind: 'mirrored_spectrum', c1: '#e11d48', c2: '#fda4af', count: 52, thickness: 4, sens: 1.35 },
    { id: 'mono_scope', name: 'White Scope', visKind: 'oscilloscope', c1: '#ffffff', c2: '#94a3b8', count: 128, thickness: 2.5, sens: 1.45 },
    { id: 'acid_pillars', name: 'Acid Bars', visKind: 'sound_pillars', c1: '#a3e635', c2: '#10b981', count: 28, thickness: 5, sens: 1.4 },
    { id: 'ember_halo', name: 'Ember Halo', visKind: 'audio_halo', c1: '#ef4444', c2: '#fde047', count: 72, thickness: 4, sens: 1.35 },
    // +50 More Distinct Audio Visualizer Presets (covering all 54 real engines)
    { id: 'vp_classic_gold', name: 'Classic Gold', visKind: 'classic_spectrum', c1: '#facc15', c2: '#f97316', count: 44, thickness: 5, sens: 1.3 },
    { id: 'vp_classic_ice', name: 'Classic Ice', visKind: 'classic_spectrum', c1: '#38bdf8', c2: '#e0f2fe', count: 48, thickness: 4, sens: 1.3 },
    { id: 'vp_circ_cyan', name: 'Neon Ring', visKind: 'circular_spectrum', c1: '#22d3ee', c2: '#a855f7', count: 64, thickness: 4, sens: 1.35 },
    { id: 'vp_circ_gold', name: 'Solar Ring', visKind: 'circular_spectrum', c1: '#fde047', c2: '#ef4444', count: 56, thickness: 5, sens: 1.3 },
    { id: 'vp_radial_rose', name: 'Radial Rose', visKind: 'radial_spectrum', c1: '#fb7185', c2: '#881337', count: 60, thickness: 4, sens: 1.3 },
    { id: 'vp_radial_mint', name: 'Radial Mint', visKind: 'radial_spectrum', c1: '#34d399', c2: '#06b6d4', count: 72, thickness: 3, sens: 1.35 },
    { id: 'vp_wave_white', name: 'Pure Wave', visKind: 'waveform', c1: '#ffffff', c2: '#cbd5e1', count: 96, thickness: 3, sens: 1.4 },
    { id: 'vp_wave_pink', name: 'Pink Wave', visKind: 'waveform', c1: '#f472b6', c2: '#c084fc', count: 96, thickness: 4, sens: 1.4 },
    { id: 'vp_cwave_cyan', name: 'Orbit Wave', visKind: 'circular_waveform', c1: '#22d3ee', c2: '#ffffff', count: 100, thickness: 3.5, sens: 1.4 },
    { id: 'vp_cwave_fire', name: 'Fire Wave', visKind: 'circular_waveform', c1: '#f97316', c2: '#facc15', count: 100, thickness: 3.5, sens: 1.4 },
    { id: 'vp_scope_pink', name: 'Pink Scope', visKind: 'oscilloscope', c1: '#ec4899', c2: '#f9a8d4', count: 128, thickness: 3, sens: 1.5 },
    { id: 'vp_scope_gold', name: 'Gold Scope', visKind: 'oscilloscope', c1: '#facc15', c2: '#fef08a', count: 128, thickness: 2.5, sens: 1.5 },
    { id: 'vp_mirror_cyan', name: 'Mirror Cyan', visKind: 'mirrored_spectrum', c1: '#06b6d4', c2: '#3b82f6', count: 52, thickness: 4, sens: 1.35 },
    { id: 'vp_vert_neon', name: 'Side Bars', visKind: 'vertical_spectrum', c1: '#a855f7', c2: '#ec4899', count: 36, thickness: 5, sens: 1.3 },
    { id: 'vp_horiz_bars', name: 'Horiz EQ', visKind: 'horizontal_spectrum', c1: '#34d399', c2: '#10b981', count: 32, thickness: 5, sens: 1.35 },
    { id: 'vp_freq_ring', name: 'Pulse Ring', visKind: 'frequency_ring', c1: '#f43f5e', c2: '#fde047', count: 64, thickness: 3.5, sens: 1.35 },
    { id: 'vp_tunnel_red', name: 'Red Tunnel', visKind: 'frequency_tunnel', c1: '#ef4444', c2: '#fb923c', count: 20, thickness: 2.8, sens: 1.35 },
    { id: 'vp_particles_w', name: 'Snow Dust', visKind: 'audio_particles', c1: '#ffffff', c2: '#bae6fd', count: 64, thickness: 4, sens: 1.35 },
    { id: 'vp_particles_g', name: 'Gold Dust', visKind: 'audio_particles', c1: '#facc15', c2: '#f97316', count: 60, thickness: 4, sens: 1.35 },
    { id: 'vp_dots_rainbow', name: 'Pop Dots', visKind: 'audio_dots', c1: '#ec4899', c2: '#22d3ee', count: 48, thickness: 5, sens: 1.35 },
    { id: 'vp_lines_cyber', name: 'Cyber Lines', visKind: 'audio_lines', c1: '#06b6d4', c2: '#f472b6', count: 48, thickness: 3, sens: 1.35 },
    { id: 'vp_rings_echo', name: 'Echo Rings', visKind: 'audio_rings', c1: '#a855f7', c2: '#38bdf8', count: 14, thickness: 3.5, sens: 1.35 },
    { id: 'vp_grid_synth', name: 'Audio Grid', visKind: 'audio_grid', c1: '#22d3ee', c2: '#ec4899', count: 24, thickness: 3, sens: 1.35 },
    { id: 'vp_eq_sunset', name: 'Sunset EQ', visKind: 'audio_equalizer', c1: '#facc15', c2: '#e11d48', count: 20, thickness: 9, sens: 1.4 },
    { id: 'vp_dual_bars', name: 'Dual Mirror', visKind: 'dual_spectrum', c1: '#38bdf8', c2: '#fb7185', count: 44, thickness: 4, sens: 1.35 },
    { id: 'vp_spiral_ice', name: 'Ice Spiral', visKind: 'spiral_spectrum', c1: '#7dd3fc', c2: '#818cf8', count: 72, thickness: 3, sens: 1.35 },
    { id: 'vp_rwave_pink', name: 'Radial Wave', visKind: 'radial_waveform', c1: '#f472b6', c2: '#ffffff', count: 96, thickness: 3, sens: 1.4 },
    { id: 'vp_scirc_lime', name: 'Acid Circle', visKind: 'spectrum_circle', c1: '#a3e635', c2: '#22c55e', count: 56, thickness: 4, sens: 1.35 },
    { id: 'vp_stunnel_v', name: 'Void Tunnel', visKind: 'spectrum_tunnel', c1: '#8b5cf6', c2: '#f43f5e', count: 20, thickness: 2.8, sens: 1.35 },
    { id: 'vp_fbars_min', name: 'Clean Bars', visKind: 'frequency_bars', c1: '#ffffff', c2: '#ff4d6d', count: 40, thickness: 5, sens: 1.3 },
    { id: 'vp_pulse_core', name: 'Bass Core', visKind: 'audio_pulse', c1: '#ff4d6d', c2: '#facc15', count: 16, thickness: 4, sens: 1.5 },
    { id: 'vp_vortex_blu', name: 'Blue Vortex', visKind: 'audio_vortex', c1: '#3b82f6', c2: '#22d3ee', count: 52, thickness: 3, sens: 1.35 },
    { id: 'vp_ribbon_pk', name: 'Silk Ribbon', visKind: 'audio_ribbon', c1: '#f472b6', c2: '#fde047', count: 64, thickness: 4, sens: 1.35 },
    { id: 'vp_orbit_gold', name: 'Gold Orbit', visKind: 'frequency_orbit', c1: '#fbbf24', c2: '#ffffff', count: 36, thickness: 4, sens: 1.35 },
    { id: 'vp_lissajous', name: 'Lissajous', visKind: 'lissajous', c1: '#2dd4bf', c2: '#f472b6', count: 120, thickness: 2.8, sens: 1.45 },
    { id: 'vp_radar_grn', name: 'Sonar Radar', visKind: 'radar_sweep', c1: '#22c55e', c2: '#86efac', count: 24, thickness: 2.5, sens: 1.35 },
    { id: 'vp_vinyl_blk', name: 'Dark Vinyl', visKind: 'vinyl_disc', c1: '#ff4d6d', c2: '#ffffff', count: 44, thickness: 2.5, sens: 1.35 },
    { id: 'vp_starburst', name: 'Starburst', visKind: 'starburst', c1: '#fde047', c2: '#fb923c', count: 48, thickness: 3, sens: 1.4 },
    { id: 'vp_pyramid', name: 'Step Pyramid', visKind: 'step_pyramid', c1: '#a855f7', c2: '#22d3ee', count: 24, thickness: 4, sens: 1.35 },
    { id: 'vp_compass', name: 'Compass Rose', visKind: 'compass_rose', c1: '#f8fafc', c2: '#f59e0b', count: 36, thickness: 3, sens: 1.35 },
    { id: 'vp_wavefill', name: 'Wave Fill', visKind: 'waveform_fill', c1: '#ec4899', c2: '#6366f1', count: 80, thickness: 3, sens: 1.35 },
    { id: 'vp_kaleido', name: 'Kaleido Beat', visKind: 'audio_kaleidoscope', c1: '#22d3ee', c2: '#f43f5e', count: 36, thickness: 3, sens: 1.4 },
    { id: 'vp_hexgrid', name: 'Neon Hexgrid', visKind: 'neon_hexgrid', c1: '#818cf8', c2: '#2dd4bf', count: 24, thickness: 2.5, sens: 1.35 },
    { id: 'vp_vu_studio', name: 'VU Studio', visKind: 'vu_meters', c1: '#22c55e', c2: '#ef4444', count: 16, thickness: 6, sens: 1.35 },
    { id: 'vp_prism_dia', name: 'Prism Core', visKind: 'prism_diamond', c1: '#c084fc', c2: '#38bdf8', count: 28, thickness: 3, sens: 1.4 },
    { id: 'vp_circ_dots', name: 'Ring Dots', visKind: 'circular_dots', c1: '#ffffff', c2: '#ff4d6d', count: 52, thickness: 5, sens: 1.35 },
    { id: 'vp_bubbles', name: 'Bubble Pop', visKind: 'bubble_pop', c1: '#67e8f9', c2: '#f472b6', count: 36, thickness: 3, sens: 1.4 },
    { id: 'vp_checker', name: 'Checker Pulse', visKind: 'checker_pulse', c1: '#f8fafc', c2: '#ff4d6d', count: 16, thickness: 3, sens: 1.35 },
    { id: 'vp_arc_gauge', name: 'Arc Gauge', visKind: 'arc_gauge', c1: '#facc15', c2: '#22c55e', count: 32, thickness: 6, sens: 1.35 },
    { id: 'vp_ribbon3d', name: 'Ribbon 3D', visKind: 'ribbon_wave_3d', c1: '#38bdf8', c2: '#ec4899', count: 60, thickness: 3, sens: 1.4 },
  ];

  // =========================================================================
  // 7. MODULAR QUICK ENGINE: CURVES, BOOM BEAT GRID, TRANSITIONS & SCREEN FX
  // =========================================================================
  const EASE_CURVES = [
    ['lin', 'Linear', [0, 0, 1, 1]],
    ['in', 'Acelera', [0.42, 0, 1, 1]],
    ['out', 'Freia', [0, 0, 0.58, 1]],
    ['io', 'Suave', [0.42, 0, 0.58, 1]],
    ['def', 'Padrão', [0.25, 0.1, 0.25, 1]],
    ['exi', 'Expo In', [0.7, 0, 0.84, 0]],
    ['exo', 'Expo Out', [0.16, 1, 0.3, 1]],
    ['exio', 'Expo Ambos', [0.87, 0, 0.13, 1]],
    ['bi', 'Antecipar', [0.36, 0, 0.66, -0.56]],
    ['bo', 'Passar', [0.34, 1.56, 0.64, 1]],
    ['bnc', 'Quicar', 'b'],
    ['stp', 'Degraus', 's'],
  ];

  function evalCurve(spec, t) {
    const u = clamp(t, 0, 1);
    let cp = spec;
    if (typeof spec === 'string') {
      const found = EASE_CURVES.find(c => c[0] === spec);
      if (found) cp = found[2];
    }
    if (cp === 's') return Math.floor(u * 6) / 6;
    if (cp === 'b') {
      const n1 = 7.5625, d1 = 2.75;
      if (u < 1 / d1) return n1 * u * u;
      if (u < 2 / d1) { const k = u - 1.5 / d1; return n1 * k * k + 0.75; }
      if (u < 2.5 / d1) { const k = u - 2.25 / d1; return n1 * k * k + 0.9375; }
      const k = u - 2.625 / d1; return n1 * k * k + 0.984375;
    }
    if (Array.isArray(cp) && cp.length === 4) {
      const [x1, y1, x2, y2] = cp;
      if (x1 === y1 && x2 === y2) return u;
      let tv = u;
      const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
      const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
      for (let i = 0; i < 6; i++) {
        const sx = ((ax * tv + bx) * tv + cx) * tv - u;
        const dx = (3 * ax * tv + 2 * bx) * tv + cx;
        if (Math.abs(dx) < 1e-4) break;
        tv = clamp(tv - sx / dx, 0, 1);
      }
      return ((ay * tv + by) * tv + cy) * tv;
    }
    return u * (2 - u);
  }

  const BOOM_PRESETS = [
    ['2000200020002000', 'Cada batida'],
    ['2010201020102010', 'Forte / Fraco'],
    ['0020002000200020', 'Contratempo'],
    ['2222222222222222', 'Drop forte'],
    ['2002002020020020', 'Trap'],
    ['2012201220122012', 'Galope'],
    ['2000002000200010', 'Funk BR'],
    ['2001201020012012', 'Phonk'],
    ['2000100020001000', 'Suave'],
    ['2200220022002200', 'Duplo kick'],
    ['2000200020022012', 'Build-up'],
    ['1010101010101010', 'Hi-Hat'],
    // +50 More 16-Step Rhythm Patterns
    ['2000000020000000', 'Meio tempo'],
    ['2000200020002222', 'Virada fim'],
    ['2001002000200100', 'Groove A'],
    ['2010002020100020', 'Groove B'],
    ['2201002022010020', 'Drill UK'],
    ['2001002010200100', 'Drill BR'],
    ['2000200100200100', 'Boom Bap 1'],
    ['2010001020001020', 'Boom Bap 2'],
    ['2000001020000020', 'Lo-Fi Chill'],
    ['2001010020010100', 'Reggaeton'],
    ['2001002020010010', 'Dembow'],
    ['2000202020002020', 'Jersey Club'],
    ['2002002020022020', 'Mandelão'],
    ['2000020000200020', 'Tamborzão'],
    ['2012012020120120', 'Baile Fast'],
    ['2002020020020200', 'House Bounce'],
    ['2111211121112111', 'Tech House'],
    ['2020202020202020', 'Techno Hard'],
    ['2200002022000020', 'Dubstep'],
    ['2000110020001100', 'DnB Soft'],
    ['2010020010200100', 'DnB Jump'],
    ['2002000020020000', 'Breakbeat'],
    ['2000201120002011', 'Garage 2S'],
    ['2001100020011000', 'Synthwave'],
    ['2020102020201020', 'Hardstyle'],
    ['2220222022202220', 'Rave Stomp'],
    ['2010201010201020', 'Electro'],
    ['2001001020010010', 'Afrobeat'],
    ['2010012001020010', 'Amapiano'],
    ['2000010020000100', 'Samba Pulse'],
    ['2002001020002010', 'Salsa Hit'],
    ['2010200020102000', 'Funk Carioca'],
    ['2000200020102200', 'Drop Build'],
    ['1000100010001000', 'Pulse Leve'],
    ['1100110011001100', 'Double Tap'],
    ['2000000000000000', '1 Hit Bar'],
    ['2000000020000010', 'Trap Slow'],
    ['2021002020210020', 'Phonk Hard'],
    ['2100210021002100', 'Syncope'],
    ['2000102000102010', 'Shuffle'],
    ['2200200022002010', 'Heavy Kick'],
    ['0010001000100010', 'Off Soft'],
    ['0120012001200120', 'Wave Hit'],
    ['2000120020001200', 'Rock Beat'],
    ['2011201120112011', 'Punk Fast'],
    ['2002010220020102', 'IDM Glitch'],
    ['2020212020202120', 'Trance'],
    ['2102010221020102', 'Future Bass'],
    ['2000200000002000', 'Skip Beat'],
    ['2010101020101010', 'Disco 4/4'],
    ['0000000000000000', 'Vazio'],
  ];

  const TRANSITIONS = [
    { id: 'none', name: 'Nenhuma' },
    { id: 'fade', name: 'Fade' },
    { id: 'zoom', name: 'Zoom' },
    { id: 'zoomOut', name: 'Zoom longe' },
    { id: 'pop', name: 'Pop' },
    { id: 'left', name: 'Esquerda' },
    { id: 'right', name: 'Direita' },
    { id: 'bottom', name: 'De baixo' },
    { id: 'top', name: 'De cima' },
    { id: 'tl', name: 'Canto sup-esq' },
    { id: 'tr', name: 'Canto sup-dir' },
    { id: 'bl', name: 'Canto inf-esq' },
    { id: 'br', name: 'Canto inf-dir' },
    { id: 'spin', name: 'Girar' },
    { id: 'spinR', name: 'Girar inv.' },
    { id: 'spinZ', name: 'Girar + Zoom' },
    { id: 'roll', name: 'Rolar' },
    { id: 'flipX', name: 'Virar X' },
    { id: 'flipY', name: 'Virar Y' },
    { id: 'stretchX', name: 'Esticar X' },
    { id: 'stretchY', name: 'Esticar Y' },
    { id: 'blur', name: 'Desfocar' },
    { id: 'blurZ', name: 'Blur + Zoom' },
    { id: 'bounce', name: 'Quicar' },
    { id: 'drop', name: 'Cair' },
    { id: 'elastic', name: 'Elástico' },
    { id: 'swing', name: 'Balanço' },
    { id: 'shake', name: 'Tremida' },
    { id: 'flicker', name: 'Piscar' },
    { id: 'squash', name: 'Achatar' },
    { id: 'whip', name: 'Chicote' },
  ];

  // Returns resolution-independent transition transforms:
  // u = 0..1 within the transition window (for 'in': 0 hidden -> 1 settled; for 'out': 0 settled -> 1 hidden)
  function evalTransition(id, u, dir = 'in') {
    const out = { op: 1, dxPct: 0, dyPct: 0, sx: 1, sy: 1, rotDeg: 0, blur: 0 };
    if (!id || id === 'none') return out;
    const p = clamp(u, 0, 1);
    const v = dir === 'out' ? p : (1 - p); // amount of distortion/offset (0 = settled, 1 = fully off)
    const easeOut = 1 - Math.pow(1 - p, 3);
    const vEased = dir === 'out' ? Math.pow(p, 2.2) : Math.pow(1 - easeOut, 1);
    switch (id) {
      case 'fade': out.op = 1 - v; break;
      case 'zoom': { const s = 0.08 + 0.92 * (1 - vEased); out.sx = s; out.sy = s; out.op = clamp((1 - v) * 2.2, 0, 1); break; }
      case 'zoomOut': { const s = 1 + vEased * 1.45; out.sx = s; out.sy = s; out.op = 1 - v; break; }
      case 'pop': {
        const k = dir === 'out' ? (1 - p) : p;
        const c1 = 1.70158, c3 = c1 + 1;
        const bk = 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
        const s = Math.max(0.05, bk);
        out.sx = s; out.sy = s; out.op = clamp(k * 2.8, 0, 1); break;
      }
      case 'left': out.dxPct = -92 * vEased; out.op = clamp((1 - v) * 2.5, 0, 1); break;
      case 'right': out.dxPct = 92 * vEased; out.op = clamp((1 - v) * 2.5, 0, 1); break;
      case 'bottom': out.dyPct = 92 * vEased; out.op = clamp((1 - v) * 2.5, 0, 1); break;
      case 'top': out.dyPct = -92 * vEased; out.op = clamp((1 - v) * 2.5, 0, 1); break;
      case 'tl': out.dxPct = -80 * vEased; out.dyPct = -80 * vEased; out.op = 1 - v; break;
      case 'tr': out.dxPct = 80 * vEased; out.dyPct = -80 * vEased; out.op = 1 - v; break;
      case 'bl': out.dxPct = -80 * vEased; out.dyPct = 80 * vEased; out.op = 1 - v; break;
      case 'br': out.dxPct = 80 * vEased; out.dyPct = 80 * vEased; out.op = 1 - v; break;
      case 'spin': out.rotDeg = (dir === 'out' ? 240 : -240) * vEased; out.op = 1 - v; break;
      case 'spinR': out.rotDeg = (dir === 'out' ? -240 : 240) * vEased; out.op = 1 - v; break;
      case 'spinZ': { const s = 0.08 + 0.92 * (1 - vEased); out.sx = s; out.sy = s; out.rotDeg = (dir === 'out' ? 270 : -270) * vEased; out.op = 1 - v; break; }
      case 'roll': out.dxPct = (dir === 'out' ? 88 : -88) * vEased; out.rotDeg = (dir === 'out' ? 240 : -240) * vEased; out.op = 1 - v; break;
      case 'flipX': out.sx = Math.max(0.02, 1 - vEased * 0.98); out.op = 1 - v; break;
      case 'flipY': out.sy = Math.max(0.02, 1 - vEased * 0.98); out.op = 1 - v; break;
      case 'stretchX': out.sx = 1 + vEased * 2.2; out.sy = Math.max(0.06, 1 - vEased * 0.92); out.op = 1 - v; break;
      case 'stretchY': out.sx = Math.max(0.06, 1 - vEased * 0.92); out.sy = 1 + vEased * 2.2; out.op = 1 - v; break;
      case 'blur': out.blur = v * 16; out.op = 1 - v; break;
      case 'blurZ': { out.blur = v * 16; const s = 0.25 + 0.75 * (1 - v); out.sx = s; out.sy = s; out.op = 1 - v; break; }
      case 'bounce': {
        const k = dir === 'out' ? (1 - p) : p;
        const n1 = 7.5625, d1 = 2.75;
        let b;
        if (k < 1 / d1) b = n1 * k * k;
        else if (k < 2 / d1) { const q = k - 1.5 / d1; b = n1 * q * q + 0.75; }
        else if (k < 2.5 / d1) { const q = k - 2.25 / d1; b = n1 * q * q + 0.9375; }
        else { const q = k - 2.625 / d1; b = n1 * q * q + 0.984375; }
        const s = 0.1 + 0.9 * b;
        out.sx = s; out.sy = s; out.op = clamp(k * 3, 0, 1); break;
      }
      case 'drop': {
        const b = evalCurve('bnc', dir === 'out' ? 1 - p : p);
        out.dyPct = -86 * (1 - b);
        out.op = clamp((1 - v) * 3, 0, 1); break;
      }
      case 'elastic': {
        const k = dir === 'out' ? (1 - p) : p;
        const s = k === 0 ? 0.05 : k === 1 ? 1 : Math.pow(2, -9 * k) * Math.sin((k * 10 - 0.75) * (TAU / 3)) + 1;
        out.sx = Math.max(0.05, s); out.sy = Math.max(0.05, s); out.op = clamp(k * 3.2, 0, 1); break;
      }
      case 'swing': out.rotDeg = Math.sin(v * Math.PI * 3) * 26 * v; out.op = 1 - v; break;
      case 'shake': out.dxPct = Math.sin(v * 34) * 9 * v; out.dyPct = Math.cos(v * 27) * 5 * v; out.op = 1 - v; break;
      case 'flicker': out.op = (1 - v) * (0.4 + 0.6 * Math.abs(Math.sin(p * 30))); break;
      case 'squash': out.sx = 1 + v * 0.65; out.sy = Math.max(0.04, 1 - v * 0.96); out.op = 1 - v; break;
      case 'whip': {
        const s = 1 - vEased * 0.65;
        out.dxPct = (dir === 'out' ? 98 : -98) * vEased;
        out.sx = 1 + vEased * 1.4; out.sy = Math.max(0.25, s);
        out.op = clamp((1 - v) * 2.2, 0, 1); break;
      }
      default: break;
    }
    return out;
  }

  const FLASH_KINDS = [
    ['white', 'Branco'],
    ['bloom', 'Brilho Bloom'],
    ['color', 'Colorido'],
    ['black', 'Escurecer'],
  ];

  const SCREEN_FX_LIST = [
    { id: 'shake', name: 'Tremida', cat: 'Motion' },
    { id: 'shake2', name: 'Terremoto', cat: 'Motion' },
    { id: 'glitch', name: 'Glitch', cat: 'Motion' },
    { id: 'pulse', name: 'Pulso', cat: 'Motion' },
    { id: 'swing', name: 'Balanço', cat: 'Motion' },
    { id: 'spin', name: 'Giro', cat: 'Motion' },
    { id: 'rgb', name: 'RGB Split', cat: 'Distort' },
    { id: 'vhs', name: 'VHS / CRT', cat: 'Distort' },
    { id: 'mirror', name: 'Espelho', cat: 'Distort' },
    { id: 'blur', name: 'Desfoque', cat: 'Blur' },
    { id: 'vignette', name: 'Vinheta', cat: 'Light' },
    { id: 'bloom', name: 'Bloom', cat: 'Light' },
    { id: 'bw', name: 'P&B', cat: 'Color' },
    { id: 'noir', name: 'Noir', cat: 'Color' },
    { id: 'sepia', name: 'Sépia', cat: 'Color' },
    { id: 'vivid', name: 'Vívido', cat: 'Color' },
    { id: 'faded', name: 'Desbotado', cat: 'Color' },
    { id: 'contrast', name: 'Contraste', cat: 'Color' },
    { id: 'bright', name: 'Claro', cat: 'Color' },
    { id: 'dark', name: 'Escuro', cat: 'Color' },
    { id: 'neon', name: 'Neon', cat: 'Color' },
    { id: 'warm', name: 'Quente', cat: 'Color' },
    { id: 'cold', name: 'Frio', cat: 'Color' },
    { id: 'hue', name: 'Matiz', cat: 'Color' },
    { id: 'invert', name: 'Negativo', cat: 'Color' },
  ];

  // Fast real-time screen FX pass over target canvas context
  function applyScreenFxPass(c, w, h, fxId, intensity01 = 0.7, sec = 0, seed = 'sfx') {
    const k = clamp(intensity01, 0, 2);
    if (!fxId || k <= 0.005) return;
    const tmp = getScratch('sfx_src', w, h);
    const tg = tmp.getContext('2d');
    const snap = () => {
      tg.setTransform(1, 0, 0, 1, 0, 0);
      tg.clearRect(0, 0, w, h);
      tg.drawImage(c.canvas, 0, 0);
    };

    const filterCssMap = {
      blur: `blur(${(6 * k).toFixed(1)}px)`,
      bw: `grayscale(${clamp(k * 100, 0, 100).toFixed(0)}%)`,
      noir: `grayscale(100%) contrast(${(100 + k * 90).toFixed(0)}%)`,
      sepia: `sepia(${clamp(k * 100, 0, 100).toFixed(0)}%)`,
      vivid: `saturate(${(100 + k * 140).toFixed(0)}%) contrast(${(100 + k * 16).toFixed(0)}%)`,
      faded: `contrast(${clamp(100 - k * 28, 45, 100).toFixed(0)}%) brightness(${(100 + k * 14).toFixed(0)}%) saturate(${clamp(100 - k * 34, 30, 100).toFixed(0)}%)`,
      contrast: `contrast(${(100 + k * 110).toFixed(0)}%)`,
      bright: `brightness(${(100 + k * 75).toFixed(0)}%)`,
      dark: `brightness(${clamp(100 - k * 56, 20, 100).toFixed(0)}%)`,
      neon: `saturate(${(100 + k * 170).toFixed(0)}%) contrast(${(100 + k * 46).toFixed(0)}%) hue-rotate(${(Math.sin(sec * 3) * 28 * k).toFixed(0)}deg)`,
      warm: `sepia(${clamp(k * 42, 0, 100).toFixed(0)}%) saturate(${(100 + k * 58).toFixed(0)}%)`,
      cold: `hue-rotate(${(180 * clamp(k * 0.28, 0, 0.4)).toFixed(0)}deg) saturate(${(100 + k * 25).toFixed(0)}%)`,
      hue: `hue-rotate(${((sec * 160 * k) % 360).toFixed(0)}deg)`,
      invert: `invert(${clamp(k * 100, 0, 100).toFixed(0)}%)`,
    };

    if (filterCssMap[fxId]) {
      snap();
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, w, h);
      if (c.filter !== undefined) c.filter = filterCssMap[fxId];
      c.drawImage(tmp, 0, 0);
      c.restore();
      return;
    }

    if (fxId === 'shake' || fxId === 'shake2') {
      snap();
      const mag = (fxId === 'shake2' ? 28 : 11) * k * (Math.min(w, h) / 720);
      const tStep = Math.floor(sec * 42);
      const dx = (hash01(tStep * 13.7 + 1) - 0.5) * 2 * mag;
      const dy = (hash01(tStep * 29.3 + 2) - 0.5) * 2 * mag;
      const sc = fxId === 'shake2' ? 1.07 : 1.025;
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
      c.translate(w / 2 + dx, h / 2 + dy); c.scale(sc, sc);
      c.drawImage(tmp, -w / 2, -h / 2); c.restore();
    } else if (fxId === 'pulse') {
      snap();
      const sc = 1 + Math.sin(sec * 10) * 0.08 * k;
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
      c.translate(w / 2, h / 2); c.scale(sc, sc); c.drawImage(tmp, -w / 2, -h / 2); c.restore();
    } else if (fxId === 'swing') {
      snap();
      const a = Math.sin(sec * 5.2) * 0.14 * k;
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
      c.translate(w / 2, h / 2); c.rotate(a); c.scale(1.12, 1.12); c.drawImage(tmp, -w / 2, -h / 2); c.restore();
    } else if (fxId === 'spin') {
      snap();
      const a = sec * 1.8 * k;
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
      c.translate(w / 2, h / 2); c.rotate(a); c.scale(1.22, 1.22); c.drawImage(tmp, -w / 2, -h / 2); c.restore();
    } else if (fxId === 'glitch') {
      snap();
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
      c.drawImage(tmp, 0, 0);
      const bands = 10;
      const tick = Math.floor(sec * 24);
      const bh = Math.max(4, Math.ceil(h / bands));
      for (let i = 0; i < bands; i++) {
        if (hash01(tick * 7.1 + i * 3.9) < 0.45) continue;
        const dx = (hash01(tick * 19.3 + i * 11.7) - 0.5) * 44 * k * (w / 720);
        c.drawImage(tmp, 0, i * bh, w, bh, dx, i * bh, w, bh);
      }
      c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.25 * clamp(k, 0, 1);
      c.fillStyle = '#ff0055'; c.fillRect(4 * k, 0, w, h);
      c.fillStyle = '#00e5ff'; c.fillRect(-4 * k, 0, w, h);
      c.restore();
    } else if (fxId === 'rgb') {
      applyPostEffects(c, w, h, [{ id: 'rgb_split', on: true, amount: clamp(k * 70, 0, 100) }], sec, false);
    } else if (fxId === 'vhs') {
      applyPostEffects(c, w, h, [
        { id: 'rgb_split', on: true, amount: clamp(k * 36, 0, 80) },
        { id: 'scanlines', on: true, amount: clamp(k * 64, 0, 100) },
        { id: 'grain', on: true, amount: clamp(k * 35, 0, 100) },
      ], sec, false);
    } else if (fxId === 'mirror') {
      applyPostEffects(c, w, h, [{ id: 'mirror_x', on: true, amount: 100 }], sec, false);
    } else if (fxId === 'vignette') {
      applyPostEffects(c, w, h, [{ id: 'vignette', on: true, amount: clamp(k * 85, 0, 100), color: '#000000' }], sec, false);
    } else if (fxId === 'bloom') {
      applyPostEffects(c, w, h, [{ id: 'bloom', on: true, amount: clamp(k * 85, 0, 100) }], sec, false);
    }
  }

  // =========================================================================
  // 8. CAPCUT EDITOR M EXTENSIONS: COMBO ANIM, SPEED CURVES, ADJUST, MASKS, CHROMA KEY, VOICE FX
  // =========================================================================
  const COMBO_TRANSITIONS = [
    { id: 'none', name: 'Nenhuma' },
    { id: 'pendulum', name: 'Pêndulo' },
    { id: 'wobble', name: 'Balanço' },
    { id: 'bounceZoom', name: 'Bounce Zoom' },
    { id: 'spinZoom', name: 'Giro Zoom' },
    { id: 'distortL', name: 'Distorção Esq' },
    { id: 'distortR', name: 'Distorção Dir' },
    { id: 'train', name: 'Trem Lateral' },
    { id: 'stretch', name: 'Elástico' },
    { id: 'flip3d', name: 'Giro 3D' },
    { id: 'pulseBeat', name: 'Pulso Zoom' },
    { id: 'shakeHard', name: 'Tremida Forte' },
  ];

  function evalComboTransition(id, u) {
    const out = { op: 1, dxPct: 0, dyPct: 0, sx: 1, sy: 1, rotDeg: 0, skewX: 0, blur: 0 };
    if (!id || id === 'none') return out;
    const p = clamp(u, 0, 1);
    const bell = Math.sin(p * Math.PI);
    switch (id) {
      case 'pendulum': {
        out.rotDeg = Math.sin(p * Math.PI * 2) * 18 * bell;
        out.sx = 1 + 0.14 * bell; out.sy = out.sx;
        break;
      }
      case 'wobble': {
        out.rotDeg = Math.sin(p * Math.PI * 4) * 10 * bell;
        out.dxPct = Math.cos(p * Math.PI * 3) * 4 * bell;
        break;
      }
      case 'bounceZoom': {
        const s = 1 + Math.abs(Math.sin(p * Math.PI * 2)) * 0.34 * (1 - p * 0.35);
        out.sx = s; out.sy = s;
        break;
      }
      case 'spinZoom': {
        const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        out.rotDeg = e * 360;
        const s = 1 + Math.sin(p * Math.PI) * 0.45;
        out.sx = s; out.sy = s;
        break;
      }
      case 'distortL': {
        out.skewX = -Math.sin(p * Math.PI) * 28;
        out.dxPct = Math.sin(p * Math.PI * 2) * -14 * bell;
        out.sx = 1 + 0.18 * bell;
        break;
      }
      case 'distortR': {
        out.skewX = Math.sin(p * Math.PI) * 28;
        out.dxPct = Math.sin(p * Math.PI * 2) * 14 * bell;
        out.sx = 1 + 0.18 * bell;
        break;
      }
      case 'train': {
        const slide = p < 0.5 ? (p * 2) : (p * 2 - 2);
        out.dxPct = slide * 36 * Math.sin(p * Math.PI);
        out.blur = bell * 4;
        break;
      }
      case 'stretch': {
        out.sx = 1 + Math.sin(p * Math.PI * 2) * 0.35 * bell;
        out.sy = 1 - Math.sin(p * Math.PI * 2) * 0.24 * bell;
        break;
      }
      case 'flip3d': {
        const c = Math.cos(p * Math.PI * 2);
        out.sx = Math.max(0.06, Math.abs(c));
        out.rotDeg = Math.sin(p * Math.PI) * 12;
        break;
      }
      case 'pulseBeat': {
        const s = 1 + Math.pow(Math.abs(Math.sin(p * Math.PI * 3)), 2) * 0.25;
        out.sx = s; out.sy = s;
        break;
      }
      case 'shakeHard': {
        out.dxPct = Math.sin(p * 42) * 8 * bell;
        out.dyPct = Math.cos(p * 37) * 6 * bell;
        out.rotDeg = Math.sin(p * 28) * 5 * bell;
        out.sx = 1.08; out.sy = 1.08;
        break;
      }
      default: break;
    }
    return out;
  }

  // CapCut Speed Curve Presets: control points [tNorm, speedMultiplier]
  const SPEED_CURVES = [
    { id: 'none', name: 'Normal', pts: [[0, 1], [1, 1]] },
    { id: 'montage', name: 'Montagem', pts: [[0, 2.2], [0.22, 0.45], [0.55, 0.45], [0.78, 2.4], [1, 1]] },
    { id: 'hero', name: 'Herói', pts: [[0, 2.8], [0.32, 0.35], [0.68, 0.35], [1, 2.8]] },
    { id: 'bullet', name: 'Bala', pts: [[0, 3.2], [0.25, 0.5], [0.75, 0.5], [1, 3.2]] },
    { id: 'jump', name: 'Salto', pts: [[0, 0.5], [0.28, 2.6], [0.5, 0.4], [0.78, 2.6], [1, 0.5]] },
    { id: 'flash_in', name: 'Flash In', pts: [[0, 3.4], [0.45, 0.9], [1, 1]] },
    { id: 'flash_out', name: 'Flash Out', pts: [[0, 1], [0.55, 0.9], [1, 3.4]] },
  ];

  function evalSpeedRemap(ly, timelineSec, fallbackDur = 8) {
    const sT = ly.startT || 0;
    const eT = ly.endT > sT ? ly.endT : fallbackDur;
    const clipDur = Math.max(0.05, eT - sT);
    const localT = clamp(timelineSec - sT, 0, clipDur);
    const baseSpd = clamp(ly.speed == null ? 1 : ly.speed, 0.1, 8);
    const curve = ly.speedCurve && ly.speedCurve !== 'none'
      ? SPEED_CURVES.find(x => x.id === ly.speedCurve)
      : null;
    if (!curve || !curve.pts || curve.pts.length < 2) {
      return localT * baseSpd;
    }
    const uTarget = localT / clipDur;
    const pts = curve.pts;
    let integral = 0;
    let prevT = 0, prevV = pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      const [nt, nv] = pts[i];
      if (uTarget <= nt) {
        const segLen = Math.max(1e-4, nt - prevT);
        const f = clamp((uTarget - prevT) / segLen, 0, 1);
        const vAtU = prevV + (nv - prevV) * f;
        integral += 0.5 * (prevV + vAtU) * (uTarget - prevT);
        break;
      }
      integral += 0.5 * (prevV + nv) * (nt - prevT);
      prevT = nt; prevV = nv;
    }
    return integral * clipDur * baseSpd;
  }

  const ADJ_FIELDS = [
    ['brightness', 'Brilho', -50, 50, 1],
    ['contrast', 'Contraste', -50, 50, 1],
    ['saturation', 'Saturação', -50, 50, 1],
    ['exposure', 'Exposição', -50, 50, 1],
    ['sharpen', 'Nitidez', 0, 100, 1],
    ['temp', 'Temperatura', -50, 50, 1],
    ['hue', 'Matiz', -180, 180, 1],
    ['highlights', 'Destaques', -50, 50, 1],
    ['shadows', 'Sombras', -50, 50, 1],
    ['vignette', 'Vinheta', 0, 100, 1],
    ['grain', 'Grão', 0, 100, 1],
  ];

  function hasAdjustments(adj) {
    if (!adj || typeof adj !== 'object') return false;
    return ADJ_FIELDS.some(([k]) => Math.abs(adj[k] || 0) > 0.5);
  }

  function buildAdjustCssFilter(adj) {
    if (!adj) return '';
    const parts = [];
    const br = clamp(100 + (adj.brightness || 0) * 1.4 + (adj.exposure || 0) * 0.9, 15, 240);
    const ct = clamp(100 + (adj.contrast || 0) * 1.5, 20, 250);
    const st = clamp(100 + (adj.saturation || 0) * 2, 0, 260);
    const hu = adj.hue || 0;
    if (Math.abs(br - 100) > 0.5) parts.push(`brightness(${br.toFixed(0)}%)`);
    if (Math.abs(ct - 100) > 0.5) parts.push(`contrast(${ct.toFixed(0)}%)`);
    if (Math.abs(st - 100) > 0.5) parts.push(`saturate(${st.toFixed(0)}%)`);
    if (Math.abs(hu) > 0.5) parts.push(`hue-rotate(${hu.toFixed(0)}deg)`);
    return parts.join(' ');
  }

  function applyAdjustOverlay(c, w, h, adj, sec, perfMode) {
    if (!adj) return;
    if (Math.abs(adj.temp || 0) > 1) {
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalCompositeOperation = 'soft-light';
      const warm = adj.temp > 0;
      c.fillStyle = warm ? `rgba(255,148,40,${clamp(Math.abs(adj.temp) / 95, 0, 0.55)})` : `rgba(56,189,248,${clamp(Math.abs(adj.temp) / 95, 0, 0.55)})`;
      c.fillRect(0, 0, w, h);
      c.restore();
    }
    if (Math.abs(adj.highlights || 0) > 1 || Math.abs(adj.shadows || 0) > 1) {
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      if ((adj.highlights || 0) > 0) {
        c.globalCompositeOperation = 'screen';
        c.fillStyle = `rgba(255,255,255,${clamp(adj.highlights / 220, 0, 0.3)})`;
        c.fillRect(0, 0, w, h);
      } else if ((adj.highlights || 0) < 0) {
        c.globalCompositeOperation = 'multiply';
        c.fillStyle = `rgba(210,215,225,${clamp(Math.abs(adj.highlights) / 140, 0, 0.45)})`;
        c.fillRect(0, 0, w, h);
      }
      if ((adj.shadows || 0) > 0) {
        c.globalCompositeOperation = 'lighten';
        c.fillStyle = `rgba(48,54,68,${clamp(adj.shadows / 95, 0, 0.55)})`;
        c.fillRect(0, 0, w, h);
      } else if ((adj.shadows || 0) < 0) {
        c.globalCompositeOperation = 'color-burn';
        c.fillStyle = `rgba(255,255,255,${clamp(Math.abs(adj.shadows) / 160, 0, 0.35)})`;
        c.fillRect(0, 0, w, h);
      }
      c.restore();
    }
    if ((adj.sharpen || 0) > 2 && !perfMode) {
      applyPostEffects(c, w, h, [{ id: 'sharpen', on: true, amount: adj.sharpen }], sec, perfMode);
    }
    if ((adj.vignette || 0) > 1) {
      applyPostEffects(c, w, h, [{ id: 'vignette', on: true, amount: adj.vignette, color: '#000000' }], sec, perfMode);
    }
    if ((adj.grain || 0) > 2 && !perfMode) {
      applyPostEffects(c, w, h, [{ id: 'grain', on: true, amount: adj.grain }], sec, perfMode);
    }
  }

  // CapCut Geometric Masks (Split, Filmstrip, Circle, Rect, Heart, Star)
  const MASK_MODES = [
    ['none', 'Nenhuma'],
    ['split', 'Dividir'],
    ['filmstrip', 'Película'],
    ['circle', 'Círculo'],
    ['rect', 'Retângulo'],
    ['heart', 'Coração'],
    ['star', 'Estrela'],
  ];

  function drawCapCutMaskPath(ctx, mode, bw, bh, cfg = {}) {
    const sc = clamp((cfg.maskScale ?? 72) / 100, 0.15, 2.2);
    const mw = bw * sc, mh = bh * sc;
    ctx.save();
    ctx.translate(((cfg.maskX || 0) / 100) * bw, ((cfg.maskY || 0) / 100) * bh);
    ctx.rotate(((cfg.maskRot || 0) * Math.PI) / 180);
    if (mode === 'split') {
      ctx.beginPath();
      ctx.rect(-bw * 2, -bh * 2, bw * 4, bh * 2);
    } else if (mode === 'filmstrip') {
      const stripH = Math.max(12, mh * 0.48);
      ctx.beginPath();
      ctx.rect(-bw * 2, -stripH / 2, bw * 4, stripH);
    } else if (mode === 'circle') {
      ctx.beginPath();
      ctx.ellipse(0, 0, mw / 2, mh / 2, 0, 0, Math.PI * 2);
    } else if (mode === 'rect') {
      const rad = Math.min(mw, mh) * 0.08;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-mw / 2, -mh / 2, mw, mh, rad);
      else ctx.rect(-mw / 2, -mh / 2, mw, mh);
    } else {
      drawShape(ctx, mode, mw, mh);
    }
    ctx.restore();
  }

  function applyChromaKey(ctx, w, h, keyHex = '#00ff00', strength = 45, shadow = 20) {
    const k = clamp((strength || 0) / 100, 0, 1);
    if (k <= 0.01 || w < 2 || h < 2) return;
    const [kr, kg, kb] = hexToRgb(keyHex || '#00ff00');
    const thresh = 22 + k * 145;
    const ramp = 16 + clamp((shadow || 0) / 100, 0, 1) * 70;
    const id = ctx.getImageData(0, 0, w, h);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] === 0) continue;
      const dr = d[i] - kr, dg = d[i + 1] - kg, db = d[i + 2] - kb;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      if (dist < thresh) {
        d[i + 3] = 0;
      } else if (dist < thresh + ramp) {
        const aFactor = (dist - thresh) / ramp;
        d[i + 3] = Math.round(d[i + 3] * aFactor);
      }
    }
    ctx.putImageData(id, 0, 0);
  }

  const VOICE_FX = [
    { id: 'none', name: 'Original', pitch: 1.0 },
    { id: 'deep', name: 'Grave', pitch: 0.72 },
    { id: 'chipmunk', name: 'Esquilo', pitch: 1.48 },
    { id: 'robot', name: 'Robô', pitch: 0.96 },
    { id: 'radio', name: 'Megafone', pitch: 1.0 },
    { id: 'echo', name: 'Eco', pitch: 1.0 },
    { id: 'stadium', name: 'Estádio', pitch: 1.0 },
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
    EASE_CURVES,
    BOOM_PRESETS,
    TRANSITIONS,
    COMBO_TRANSITIONS,
    SPEED_CURVES,
    ADJ_FIELDS,
    MASK_MODES,
    VOICE_FX,
    FLASH_KINDS,
    SCREEN_FX_LIST,
    renderVisualizer,
    buildCssFilter,
    buildAdjustCssFilter,
    hasAdjustments,
    applyAdjustOverlay,
    applyPostEffects,
    evalAnimOffset,
    stampAnimKeyframes,
    evalCurve,
    evalTransition,
    evalComboTransition,
    evalSpeedRemap,
    drawCapCutMaskPath,
    applyChromaKey,
    applyScreenFxPass,
    ensureGoogleFont,
    preloadFontCategory,
    drawShape,
    hexToRgb,
    rgba,
    lerpColor,
    hash01,
  };
})();
