/* Toon Forge — Interactive Easing Graph Editor (Bezier, Spring & Step) */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const _esc = s => (typeof window.esc === 'function'
    ? window.esc(s)
    : String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])));

  const BEZ_PRESETS = [
    { n: 'Linear', v: [0, 0, 1, 1] },
    { n: 'Smooth', v: [0.42, 0, 0.58, 1] },
    { n: 'Ease in', v: [0.55, 0, 1, 0.45] },
    { n: 'Ease out', v: [0, 0.55, 0.45, 1] },
    { n: 'Snappy', v: [0.2, 0.9, 0.25, 1] },
    { n: 'Overshoot', v: [0.34, 1.35, 0.64, 1] },
    { n: 'Anticipate', v: [0.55, -0.35, 0.75, 0.9] },
    { n: 'Expo', v: [0.85, 0, 0.15, 1] },
    { n: 'Fast out', v: [0.08, 0.88, 0.18, 1] },
    { n: 'Slow mid', v: [0.1, 0.75, 0.9, 0.25] },
    { n: 'Elastic', v: [0.4, 1.5, 0.55, 0.88] },
    { n: 'Drop', v: [0.7, 0, 0.95, 0.2] },
  ];

  const SPR_PRESETS = [
    { n: 'Gentle', v: [10, 0.72] },
    { n: 'Snappy', v: [18, 0.55] },
    { n: 'Bouncy', v: [16, 0.3] },
    { n: 'Wobbly', v: [22, 0.18] },
  ];

  const STEP_PRESETS = [
    { n: 'Hold', v: [1, 'end'] },
    { n: '2 steps', v: [2, 'end'] },
    { n: '4 steps', v: [4, 'end'] },
    { n: '8 steps', v: [8, 'end'] },
  ];

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function sampleBezier(a, b, t) {
    const it = 1 - t;
    return 3 * it * it * t * a + 3 * it * t * t * b + t * t * t;
  }

  function sampleSlope(a, b, t) {
    const it = 1 - t;
    return 3 * it * it * a + 6 * it * t * (b - a) + 3 * t * t * (1 - b);
  }

  function solveTForX(x1, x2, x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = sampleBezier(x1, x2, t) - x;
      if (Math.abs(err) < 1e-5) return t;
      const d = sampleSlope(x1, x2, t);
      if (Math.abs(d) < 1e-5) break;
      t = clamp(t - err / d, 0, 1);
    }
    let lo = 0, hi = 1;
    t = x;
    for (let i = 0; i < 14; i++) {
      const v = sampleBezier(x1, x2, t);
      if (Math.abs(v - x) < 1e-5) break;
      if (v < x) lo = t; else hi = t;
      t = (lo + hi) * 0.5;
    }
    return t;
  }

  function evalBezier(x1, y1, x2, y2, u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    if (x1 === y1 && x2 === y2) return u;
    return sampleBezier(y1, y2, solveTForX(x1, x2, u));
  }

  function evalSpring(freq, damp, u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    const w = clamp(Number(freq) || 14, 2, 40);
    const z = clamp(Number(damp) || 0.45, 0.08, 1.4);
    if (z < 1) {
      const wd = w * Math.sqrt(1 - z * z);
      const env = Math.exp(-z * w * u);
      return 1 - env * (Math.cos(wd * u) + (z * w / wd) * Math.sin(wd * u));
    }
    return 1 - Math.exp(-w * u) * (1 + w * u);
  }

  function evalStep(n, jump, u) {
    if (u <= 0) return jump === 'start' || jump === 'both' ? 1 / Math.max(1, n + (jump === 'both' ? 1 : 0)) : 0;
    if (u >= 1) return 1;
    const steps = Math.max(1, Math.min(32, Math.round(Number(n) || 1)));
    let cur = Math.floor(u * steps);
    if (jump === 'start' || jump === 'both') cur += 1;
    const denom = jump === 'both' ? steps + 1 : (jump === 'none' ? Math.max(1, steps - 1) : steps);
    return clamp(cur / denom, 0, 1);
  }

  function evalCurve(str, u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    const s = String(str || '').trim();
    if (!s || s === 'linear:in' || s === 'linear') return u;
    if (s.startsWith('bez:')) {
      const p = s.slice(4).split(',').map(Number);
      if (p.length === 4 && p.every(Number.isFinite)) {
        return evalBezier(clamp(p[0], 0, 1), clamp(p[1], -0.8, 1.8), clamp(p[2], 0, 1), clamp(p[3], -0.8, 1.8), u);
      }
    }
    if (s.startsWith('spr:')) {
      const p = s.slice(4).split(',').map(Number);
      if (p.length >= 2 && p.every(Number.isFinite)) return evalSpring(p[0], p[1], u);
    }
    if (s.startsWith('step:')) {
      const parts = s.slice(5).split(',');
      const n = Number(parts[0]);
      const jump = ['end', 'start', 'both', 'none'].includes(parts[1]) ? parts[1] : 'end';
      if (Number.isFinite(n)) return evalStep(n, jump, u);
    }
    const [x1, y1, x2, y2] = parse(s);
    return evalBezier(x1, y1, x2, y2, u);
  }

  function parse(str) {
    const s = String(str || '').trim();
    if (s.startsWith('bez:')) {
      const p = s.slice(4).split(',').map(Number);
      if (p.length === 4 && p.every(Number.isFinite)) {
        return [clamp(p[0], 0, 1), clamp(p[1], -0.8, 1.8), clamp(p[2], 0, 1), clamp(p[3], -0.8, 1.8)];
      }
    }
    if (s === 'linear:in') return [0, 0, 1, 1];
    if (s === 'cubic:in' || s === 'quad:in' || s === 'sine:in') return [0.55, 0, 1, 0.45];
    if (s === 'cubic:out' || s === 'quad:out' || s === 'sine:out') return [0, 0.55, 0.45, 1];
    if (s === 'back:out') return [0.34, 1.35, 0.64, 1];
    return [0.42, 0, 0.58, 1];
  }

  function format(x1, y1, x2, y2) {
    const r = v => Math.round(v * 100) / 100;
    return `bez:${r(clamp(x1, 0, 1))},${r(clamp(y1, -0.8, 1.8))},${r(clamp(x2, 0, 1))},${r(clamp(y2, -0.8, 1.8))}`;
  }

  function formatSpring(freq, damp) {
    return `spr:${Math.round(clamp(freq, 2, 40) * 10) / 10},${Math.round(clamp(damp, 0.08, 1.4) * 100) / 100}`;
  }

  function formatStep(n, jump) {
    const j = ['end', 'start', 'both', 'none'].includes(jump) ? jump : 'end';
    return `step:${Math.max(1, Math.min(32, Math.round(n)))},${j}`;
  }

  function label(str) {
    const s = String(str || '').trim();
    if (!s || s === '0') return _t('None');
    if (s.startsWith('spr:')) return _t('Spring');
    if (s.startsWith('step:')) {
      const n = Number(s.slice(5).split(',')[0]) || 1;
      return n === 1 ? _t('Hold') : `${n} ${_t('steps')}`;
    }
    if (s.startsWith('bez:')) {
      const hit = BEZ_PRESETS.find(p => format(...p.v) === s);
      return hit ? _t(hit.n) : _t('Custom curve');
    }
    return s;
  }

  function currentSpec() {
    if (mode === 'spr') return formatSpring(spr[0], spr[1]);
    if (mode === 'step') return formatStep(stp[0], stp[1]);
    return format(pts[0], pts[1], pts[2], pts[3]);
  }

  let mode = 'bez';
  let pts = [0.42, 0, 0.58, 1];
  let spr = [16, 0.4];
  let stp = [4, 'end'];
  let copiedSpec = '';
  let dragPt = 0;
  let onApplyCb = null;
  let rafId = 0;
  let animStart = 0;
  let mounted = false;

  const PAD_X = 28;
  const PAD_Y = 48;

  function cssVar(name, fb) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;
  }

  function miniCurveSvg(spec) {
    const ptsArr = [];
    for (let i = 0; i <= 18; i++) {
      const u = i / 18;
      const y = clamp(evalCurve(spec, u), -0.45, 1.45);
      const px = (3 + u * 26).toFixed(1);
      const py = (21 - y * 14).toFixed(1);
      ptsArr.push(`${i === 0 ? 'M' : 'L'}${px} ${py}`);
    }
    return `<svg viewBox="0 0 32 26" class="bez-mini" aria-hidden="true"><path d="${ptsArr.join('')}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function loadSpec(curVal) {
    const s = String(curVal || '').trim();
    if (s.startsWith('spr:')) {
      const p = s.slice(4).split(',').map(Number);
      mode = 'spr';
      spr = [clamp(p[0] || 16, 2, 40), clamp(p[1] || 0.4, 0.08, 1.4)];
    } else if (s.startsWith('step:')) {
      const p = s.slice(5).split(',');
      mode = 'step';
      stp = [clamp(Math.round(Number(p[0]) || 4), 1, 32), ['end', 'start', 'both', 'none'].includes(p[1]) ? p[1] : 'end'];
    } else {
      mode = 'bez';
      pts = parse(s);
    }
  }

  function ensureModal() {
    const host = document.getElementById('bezmd');
    if (!host || mounted) return host;
    mounted = true;
    host.innerHTML =
      `<div class="card bez-card">` +
        `<div class="mhead">` +
          `<h2>${_esc(_t('Motion curve'))}</h2>` +
          `<div class="mhead-r">` +
            `<button type="button" class="ibtn sm" id="bez-flip" title="${_esc(_t('Flip curve'))}" aria-label="${_esc(_t('Flip curve'))}" data-ic="swap"></button>` +
            `<button type="button" class="ibtn sm" id="bez-copy" title="${_esc(_t('Copy curve'))}" aria-label="${_esc(_t('Copy curve'))}" data-ic="copy"></button>` +
            `<button type="button" class="ibtn sm" id="bez-paste" title="${_esc(_t('Paste curve'))}" aria-label="${_esc(_t('Paste curve'))}" data-ic="paste" disabled></button>` +
            `<button type="button" class="ibtn sm" id="bez-x" aria-label="${_esc(_t('Close'))}" data-ic="x"></button>` +
          `</div>` +
        `</div>` +
        `<div class="bez-modes" id="bez-modes" role="tablist">` +
          `<button type="button" data-bm="bez" class="on">${_esc(_t('Bezier'))}</button>` +
          `<button type="button" data-bm="spr">${_esc(_t('Spring'))}</button>` +
          `<button type="button" data-bm="step">${_esc(_t('Step'))}</button>` +
        `</div>` +
        `<div class="bez-stage">` +
          `<canvas id="bez-cv" width="320" height="240"></canvas>` +
          `<div class="bez-prev" aria-hidden="true"><span class="bez-dot" id="bez-dot"></span></div>` +
        `</div>` +
        `<div class="bez-read" id="bez-read">cubic-bezier(0.42, 0, 0.58, 1)</div>` +
        `<div class="bez-ctrls" id="bez-ctrls"></div>` +
        `<div class="bez-presets" id="bez-presets"></div>` +
        `<div class="mfoot">` +
          `<button type="button" class="btn-ghost" id="bez-cancel">${_esc(_t('Cancel'))}</button>` +
          `<button type="button" class="btn-primary" id="bez-ok">${_esc(_t('Apply curve'))}</button>` +
        `</div>` +
      `</div>`;

    if (typeof renderIcons === 'function') renderIcons(host);

    const cvEl = document.getElementById('bez-cv');
    const getGeo = () => {
      const r = cvEl.getBoundingClientRect();
      const w = Math.max(120, r.width);
      const h = Math.max(120, r.height);
      return { r, w, h, gw: w - PAD_X * 2, gh: h - PAD_Y * 2 };
    };
    const toPx = (u, v, g) => [PAD_X + u * g.gw, PAD_Y + (1 - v) * g.gh];
    const fromPx = (px, py, g) => [
      clamp((px - PAD_X) / g.gw, 0, 1),
      clamp(1 - (py - PAD_Y) / g.gh, -0.7, 1.7),
    ];

    cvEl.addEventListener('pointerdown', e => {
      if (mode !== 'bez') return;
      e.preventDefault();
      const g = getGeo();
      const px = e.clientX - g.r.left;
      const py = e.clientY - g.r.top;
      const [p1x, p1y] = toPx(pts[0], pts[1], g);
      const [p2x, p2y] = toPx(pts[2], pts[3], g);
      dragPt = Math.hypot(px - p1x, py - p1y) <= Math.hypot(px - p2x, py - p2y) ? 1 : 2;
      try { cvEl.setPointerCapture(e.pointerId); } catch (_) {}
      const [u, v] = fromPx(px, py, g);
      if (dragPt === 1) { pts[0] = u; pts[1] = v; } else { pts[2] = u; pts[3] = v; }
      animStart = performance.now();
      drawGraph(0);
    });
    cvEl.addEventListener('pointermove', e => {
      if (!dragPt || mode !== 'bez') return;
      const g = getGeo();
      const [u, v] = fromPx(e.clientX - g.r.left, e.clientY - g.r.top, g);
      if (dragPt === 1) { pts[0] = u; pts[1] = v; } else { pts[2] = u; pts[3] = v; }
      drawGraph(0);
    });
    const end = () => { dragPt = 0; };
    cvEl.addEventListener('pointerup', end);
    cvEl.addEventListener('pointercancel', end);

    document.getElementById('bez-modes').onclick = e => {
      const b = e.target.closest('[data-bm]');
      if (!b) return;
      mode = b.dataset.bm;
      animStart = performance.now();
      syncModeUI();
      drawGraph(0);
    };
    document.getElementById('bez-flip').onclick = () => {
      if (mode === 'bez') {
        pts = [1 - pts[2], 1 - pts[3], 1 - pts[0], 1 - pts[1]];
      } else if (mode === 'step') {
        stp[1] = stp[1] === 'end' ? 'start' : 'end';
      } else {
        spr[1] = clamp(1.1 - spr[1], 0.12, 1.2);
      }
      animStart = performance.now();
      syncModeUI();
      drawGraph(0);
    };
    document.getElementById('bez-copy').onclick = () => {
      copiedSpec = currentSpec();
      const pb = document.getElementById('bez-paste');
      if (pb) pb.disabled = false;
      if (typeof window.toast === 'function') window.toast(_t('Curve copied'));
    };
    document.getElementById('bez-paste').onclick = () => {
      if (!copiedSpec) return;
      loadSpec(copiedSpec);
      animStart = performance.now();
      syncModeUI();
      drawGraph(0);
    };
    document.getElementById('bez-x').onclick = close;
    document.getElementById('bez-cancel').onclick = close;
    document.getElementById('bez-ok').onclick = () => {
      const val = currentSpec();
      const cb = onApplyCb;
      close();
      if (cb) cb(val);
    };
    host.addEventListener('click', e => { if (e.target === host) close(); });
    syncModeUI();
    return host;
  }

  function syncModeUI() {
    document.querySelectorAll('#bez-modes button').forEach(b => b.classList.toggle('on', b.dataset.bm === mode));
    const ctrls = document.getElementById('bez-ctrls');
    const cvEl = document.getElementById('bez-cv');
    if (cvEl) cvEl.style.cursor = mode === 'bez' ? 'grab' : 'default';
    if (ctrls) {
      if (mode === 'spr') {
        ctrls.innerHTML =
          `<label class="row"><span>${_esc(_t('Tension'))} <small id="bez-sf-v">${spr[0]}</small></span>` +
          `<input type="range" id="bez-sf" min="4" max="36" step="1" value="${spr[0]}"></label>` +
          `<label class="row"><span>${_esc(_t('Damping'))} <small id="bez-sd-v">${spr[1].toFixed(2)}</small></span>` +
          `<input type="range" id="bez-sd" min="0.1" max="1.2" step="0.02" value="${spr[1]}"></label>`;
        document.getElementById('bez-sf').oninput = e => {
          spr[0] = +e.target.value;
          document.getElementById('bez-sf-v').textContent = spr[0];
          animStart = performance.now();
          renderPresets();
        };
        document.getElementById('bez-sd').oninput = e => {
          spr[1] = +e.target.value;
          document.getElementById('bez-sd-v').textContent = spr[1].toFixed(2);
          animStart = performance.now();
          renderPresets();
        };
      } else if (mode === 'step') {
        ctrls.innerHTML =
          `<label class="row"><span>${_esc(_t('Steps'))} <small id="bez-sn-v">${stp[0]}</small></span>` +
          `<input type="range" id="bez-sn" min="1" max="24" step="1" value="${stp[0]}"></label>` +
          `<label class="row"><span>${_esc(_t('Jump'))}</span>` +
          `<select id="bez-sj">` +
            `<option value="end"${stp[1] === 'end' ? ' selected' : ''}>${_esc(_t('End (hold)'))}</option>` +
            `<option value="start"${stp[1] === 'start' ? ' selected' : ''}>${_esc(_t('Start'))}</option>` +
            `<option value="both"${stp[1] === 'both' ? ' selected' : ''}>${_esc(_t('Both'))}</option>` +
            `<option value="none"${stp[1] === 'none' ? ' selected' : ''}>${_esc(_t('None'))}</option>` +
          `</select></label>`;
        document.getElementById('bez-sn').oninput = e => {
          stp[0] = +e.target.value;
          document.getElementById('bez-sn-v').textContent = stp[0];
          animStart = performance.now();
          renderPresets();
        };
        document.getElementById('bez-sj').onchange = e => {
          stp[1] = e.target.value;
          animStart = performance.now();
          renderPresets();
        };
      } else {
        ctrls.innerHTML = '';
      }
    }
    const pb = document.getElementById('bez-paste');
    if (pb) pb.disabled = !copiedSpec;
    renderPresets();
  }

  function renderPresets() {
    const el = document.getElementById('bez-presets');
    if (!el) return;
    const curStr = currentSpec();
    if (mode === 'spr') {
      el.innerHTML = SPR_PRESETS.map((p, i) => {
        const sp = formatSpring(...p.v);
        return `<button type="button" class="bez-pcard${sp === curStr ? ' on' : ''}" data-bp="${i}">${miniCurveSvg(sp)}<span>${_esc(_t(p.n))}</span></button>`;
      }).join('');
    } else if (mode === 'step') {
      el.innerHTML = STEP_PRESETS.map((p, i) => {
        const sp = formatStep(...p.v);
        return `<button type="button" class="bez-pcard${sp === curStr ? ' on' : ''}" data-bp="${i}">${miniCurveSvg(sp)}<span>${_esc(_t(p.n))}</span></button>`;
      }).join('');
    } else {
      el.innerHTML = BEZ_PRESETS.map((p, i) => {
        const sp = format(...p.v);
        return `<button type="button" class="bez-pcard${sp === curStr ? ' on' : ''}" data-bp="${i}">${miniCurveSvg(sp)}<span>${_esc(_t(p.n))}</span></button>`;
      }).join('');
    }
    el.onclick = e => {
      const b = e.target.closest('[data-bp]');
      if (!b) return;
      const idx = +b.dataset.bp;
      if (mode === 'spr' && SPR_PRESETS[idx]) spr = [...SPR_PRESETS[idx].v];
      else if (mode === 'step' && STEP_PRESETS[idx]) stp = [...STEP_PRESETS[idx].v];
      else if (mode === 'bez' && BEZ_PRESETS[idx]) pts = [...BEZ_PRESETS[idx].v];
      animStart = performance.now();
      syncModeUI();
      drawGraph(0);
    };
  }

  function drawGraph(uNow) {
    const cvEl = document.getElementById('bez-cv');
    if (!cvEl) return;
    const r = cvEl.getBoundingClientRect();
    const w = Math.max(120, Math.round(r.width));
    const h = Math.max(120, Math.round(r.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (cvEl.width !== Math.round(w * dpr) || cvEl.height !== Math.round(h * dpr)) {
      cvEl.width = Math.round(w * dpr);
      cvEl.height = Math.round(h * dpr);
    }
    const g = cvEl.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);

    const gw = w - PAD_X * 2;
    const gh = h - PAD_Y * 2;
    const toPx = (u, v) => [PAD_X + u * gw, PAD_Y + (1 - v) * gh];
    const c1 = cssVar('--c1', '#ff4d6d');
    const c3 = cssVar('--c3', '#22b8a6');
    const ln = cssVar('--ln2', 'rgba(255,255,255,0.16)');
    const mut = cssVar('--mut', '#9ca3af');
    const ink = cssVar('--ink', '#ffffff');

    g.strokeStyle = ln;
    g.lineWidth = 1;
    g.strokeRect(PAD_X, PAD_Y, gw, gh);
    g.globalAlpha = 0.45;
    g.beginPath();
    for (let i = 1; i < 4; i++) {
      const gx = PAD_X + (gw * i) / 4;
      const gy = PAD_Y + (gh * i) / 4;
      g.moveTo(gx, PAD_Y); g.lineTo(gx, PAD_Y + gh);
      g.moveTo(PAD_X, gy); g.lineTo(PAD_X + gw, gy);
    }
    g.stroke();
    g.setLineDash([4, 4]);
    g.beginPath();
    g.moveTo(PAD_X, PAD_Y + gh);
    g.lineTo(PAD_X + gw, PAD_Y);
    g.stroke();
    g.setLineDash([]);
    g.globalAlpha = 1;

    const spec = currentSpec();
    const [p0x, p0y] = toPx(0, 0);
    const [p3x, p3y] = toPx(1, 1);

    if (mode === 'bez') {
      const [p1x, p1y] = toPx(pts[0], pts[1]);
      const [p2x, p2y] = toPx(pts[2], pts[3]);
      g.lineWidth = 1.6;
      g.strokeStyle = c1;
      g.beginPath(); g.moveTo(p0x, p0y); g.lineTo(p1x, p1y); g.stroke();
      g.strokeStyle = c3;
      g.beginPath(); g.moveTo(p3x, p3y); g.lineTo(p2x, p2y); g.stroke();
      g.lineWidth = 3;
      g.strokeStyle = ink;
      g.beginPath();
      g.moveTo(p0x, p0y);
      g.bezierCurveTo(p1x, p1y, p2x, p2y, p3x, p3y);
      g.stroke();
      [[p1x, p1y, c1], [p2x, p2y, c3]].forEach(([x, y, col]) => {
        g.fillStyle = col;
        g.beginPath(); g.arc(x, y, 8.5, 0, Math.PI * 2); g.fill();
        g.lineWidth = 2.5;
        g.strokeStyle = '#ffffff';
        g.stroke();
      });
    } else {
      g.lineWidth = 3;
      g.strokeStyle = ink;
      g.beginPath();
      const samples = 120;
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const y = evalCurve(spec, u);
        const [px, py] = toPx(u, y);
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
    }

    if (uNow >= 0 && uNow <= 1) {
      const yNow = evalCurve(spec, uNow);
      const [dx, dy] = toPx(uNow, yNow);
      g.fillStyle = c1;
      g.beginPath();
      g.arc(dx, dy, 4.5, 0, Math.PI * 2);
      g.fill();
      const dot = document.getElementById('bez-dot');
      if (dot) dot.style.left = (clamp(yNow, -0.2, 1.2) * 100) + '%';
    }

    g.fillStyle = mut;
    g.beginPath(); g.arc(p0x, p0y, 4, 0, Math.PI * 2); g.arc(p3x, p3y, 4, 0, Math.PI * 2); g.fill();

    const rd = document.getElementById('bez-read');
    if (rd) {
      if (mode === 'spr') rd.textContent = `spring(tension ${spr[0]}, damping ${spr[1].toFixed(2)})`;
      else if (mode === 'step') rd.textContent = `steps(${stp[0]}, ${stp[1]})`;
      else {
        const f = v => (Math.round(v * 100) / 100).toFixed(2);
        rd.textContent = `cubic-bezier(${f(pts[0])}, ${f(pts[1])}, ${f(pts[2])}, ${f(pts[3])})`;
      }
    }
  }

  function loop(now) {
    const host = document.getElementById('bezmd');
    if (!host || host.classList.contains('off')) { rafId = 0; return; }
    const elapsed = (now - animStart) % 1450;
    drawGraph(clamp(elapsed / 950, 0, 1));
    rafId = requestAnimationFrame(loop);
  }

  function open(curVal, onApply) {
    const host = ensureModal();
    if (!host) return;
    loadSpec(curVal);
    onApplyCb = typeof onApply === 'function' ? onApply : null;
    dragPt = 0;
    host.classList.remove('off');
    syncModeUI();
    animStart = performance.now();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
  }

  function close() {
    cancelAnimationFrame(rafId);
    rafId = 0;
    dragPt = 0;
    const host = document.getElementById('bezmd');
    if (host) host.classList.add('off');
  }

  window.TFBezier = {
    open,
    close,
    eval: evalBezier,
    evalCurve,
    evalSpring,
    evalStep,
    parse,
    format,
    formatSpring,
    formatStep,
    label,
    refreshLang: () => { if (mounted) syncModeUI(); },
  };
})();
