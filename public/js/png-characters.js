/* Toon Forge — Custom Unlimited PNG Characters (Native Stage Layers + Audio/Mic Reactivity) */
(() => {
  const _t = (s, v) => (typeof window.tr === 'function' ? window.tr(s, v) : s);
  const _esc = s => (typeof window.esc === 'function' ? window.esc(s) : String(s ?? ''));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const CHAR_BOX = 440;
  let chars = [];
  let activeId = null;
  let win = null;

  // Live Microphone state
  let micStream = null, micCtx = null, micAnalyser = null, micData = null;
  let micLevel = 0, micActive = false, micRaf = 0;
  let meterBarEl = null, meterStateEl = null;

  const imgCache = new Map();

  function getCachedImg(url) {
    if (!url) return null;
    let rec = imgCache.get(url);
    if (rec) return rec;
    const img = new Image();
    rec = { img, ready: false };
    img.onload = () => {
      rec.ready = true;
      if (typeof drawFast === 'function') drawFast();
    };
    img.src = url;
    imgCache.set(url, rec);
    return rec;
  }

  function makeStateObj(url) {
    return { frames: url ? [url] : [], fps: 8 };
  }

  function createChar(name) {
    return {
      id: 'pc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: name || (_t('Character') + ' ' + (chars.length + 1)),
      enabled: true,
      threshold: 0.06,
      bounce: 18,
      squash: 10,
      blinkEvery: 3.2,
      blinkDur: 140,
      audioSource: 'both', // 'editor' | 'mic' | 'both'
      states: {
        idle: makeStateObj(),
        talk: makeStateObj(),
        blink: makeStateObj(),
        talkBlink: makeStateObj(),
      },
      custom: [],
      cues: [],
      activeExpr: 'auto',
    };
  }

  function getActiveChar(id) {
    if (!chars.length) return null;
    if (id) {
      const f = chars.find(x => x.id === id);
      if (f) return f;
    }
    let c = chars.find(x => x.id === activeId);
    if (!c) { c = chars[0]; activeId = c.id; }
    return c;
  }

  function readMicLevel() {
    if (!micActive || !micAnalyser || !micData) { micLevel = 0; return 0; }
    micAnalyser.getByteTimeDomainData(micData);
    let sum = 0;
    for (let i = 0; i < micData.length; i++) {
      const d = (micData[i] - 128) / 128;
      sum += d * d;
    }
    micLevel = clamp(Math.sqrt(sum / micData.length) * 3.2, 0, 1);
    return micLevel;
  }

  function micLoop() {
    if (!micActive) return;
    readMicLevel();
    if (meterBarEl) meterBarEl.style.width = `${Math.round(micLevel * 100)}%`;
    if (typeof playing === 'undefined' || !playing) {
      if (typeof drawFast === 'function') drawFast();
    }
    micRaf = requestAnimationFrame(micLoop);
  }

  async function toggleMic() {
    if (micActive) { stopMic(); renderStudio(); return; }
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (typeof toast === 'function') toast(_t('Microphone not available in this browser'));
        return;
      }
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AC = window.AudioContext || window.webkitAudioContext;
      micCtx = new AC();
      const src = micCtx.createMediaStreamSource(micStream);
      micAnalyser = micCtx.createAnalyser();
      micAnalyser.fftSize = 512;
      src.connect(micAnalyser);
      micData = new Uint8Array(micAnalyser.fftSize);
      micActive = true;
      micLoop();
      renderStudio();
    } catch (_) {
      stopMic();
      if (typeof toast === 'function') toast(_t('Could not access microphone'));
    }
  }

  function stopMic() {
    micActive = false;
    micLevel = 0;
    if (micRaf) { cancelAnimationFrame(micRaf); micRaf = 0; }
    if (micStream) { try { micStream.getTracks().forEach(tr => tr.stop()); } catch (_) {} micStream = null; }
    if (micCtx) { try { micCtx.close(); } catch (_) {} micCtx = null; }
    micAnalyser = null; micData = null;
  }

  function getLevelForChar(ch, sec) {
    const edLvl = window.__TF_AUDIO && typeof window.__TF_AUDIO.getLevelAt === 'function'
      ? window.__TF_AUDIO.getLevelAt(sec) : 0;
    if (window.__TF_EXPORTING || ch.audioSource === 'editor') return edLvl;
    if (ch.audioSource === 'mic') return micActive ? micLevel : 0;
    return Math.max(edLvl, micActive ? micLevel : 0);
  }

  function resolveExpression(ch, t, isTalking, isBlinking) {
    const fIdx = Math.floor(Math.max(0, t || 0) + 0.0001);
    let exprMode = ch.activeExpr || 'auto';
    if (Array.isArray(ch.cues) && ch.cues.length) {
      let bestFrame = -1;
      for (const q of ch.cues) {
        if (q.frame <= fIdx && q.frame >= bestFrame) {
          bestFrame = q.frame;
          exprMode = q.exprId || 'auto';
        }
      }
    }
    if (exprMode && exprMode !== 'auto') {
      const cust = (ch.custom || []).find(x => x.id === exprMode);
      if (cust && cust.frames && cust.frames.length) return { label: cust.name, st: cust };
    }
    const st = ch.states || {};
    if (isTalking && isBlinking && st.talkBlink && st.talkBlink.frames.length) return { label: _t('Talk + Blink'), st: st.talkBlink };
    if (isTalking && st.talk && st.talk.frames.length) return { label: _t('Talking'), st: st.talk };
    if (isBlinking && st.blink && st.blink.frames.length) return { label: _t('Blinking'), st: st.blink };
    return { label: _t('Idle'), st: st.idle || { frames: [], fps: 8 } };
  }

  function drawCharBox(c, ch, boxW, boxH, t, idx) {
    const rate = Math.max(1, typeof fps !== 'undefined' ? fps : 12);
    const sec = (t || 0) / rate;
    const nowSec = (typeof playing !== 'undefined' && playing) || window.__TF_EXPORTING ? sec : (performance.now() / 1000);

    const lvl = getLevelForChar(ch, sec);
    const thresh = ch.threshold == null ? 0.06 : ch.threshold;
    const isTalking = lvl >= thresh;
    const blinkEvery = Math.max(0.6, ch.blinkEvery || 3.2);
    const blinkDur = clamp((ch.blinkDur || 140) / 1000, 0.04, 0.6);
    const blinkPhase = ((sec + idx * 0.7) % blinkEvery + blinkEvery) % blinkEvery;
    const isBlinking = blinkPhase < blinkDur;

    const resolved = resolveExpression(ch, t, isTalking, isBlinking);
    if (meterStateEl && ch.id === activeId) meterStateEl.textContent = resolved.label;
    if (meterBarEl && ch.id === activeId && !micActive) {
      meterBarEl.style.width = `${Math.round(clamp(lvl, 0, 1) * 100)}%`;
    }

    const framesArr = resolved.st && resolved.st.frames ? resolved.st.frames : [];
    const fallbackUrl = ch.states && ch.states.idle && ch.states.idle.frames[0];
    const useFrames = framesArr.length ? framesArr : (fallbackUrl ? [fallbackUrl] : []);

    if (!useFrames.length) {
      if (!window.__TF_EXPORTING) {
        c.save();
        c.strokeStyle = 'rgba(56,189,248,0.85)';
        c.setLineDash([8, 6]);
        c.lineWidth = 3;
        c.strokeRect(6, 6, boxW - 12, boxH - 12);
        c.fillStyle = 'rgba(56,189,248,0.12)';
        c.fillRect(6, 6, boxW - 12, boxH - 12);
        c.fillStyle = '#e2e8f0';
        c.font = '700 20px "Plus Jakarta Sans", sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(ch.name || 'PNG', boxW / 2, boxH / 2 - 14);
        c.font = '500 13px sans-serif';
        c.fillStyle = '#94a3b8';
        c.fillText(_t('Add PNG sprites'), boxW / 2, boxH / 2 + 16);
        c.restore();
      }
      return;
    }

    const sfps = Math.max(1, resolved.st.fps || 8);
    const fi = Math.floor(sec * sfps) % useFrames.length;
    const rec = getCachedImg(useFrames[fi]);
    if (!rec || !rec.ready || !rec.img.naturalWidth) return;

    const img = rec.img;
    const fitSc = Math.min(boxW / img.naturalWidth, boxH / img.naturalHeight);
    const dw = img.naturalWidth * fitSc;
    const dh = img.naturalHeight * fitSc;

    const hopPhase = isTalking ? Math.abs(Math.sin(nowSec * 16)) : 0;
    const talkGain = isTalking ? clamp((lvl - thresh) / Math.max(0.05, 1 - thresh) + 0.35, 0.25, 1.25) : 0;
    const hopY = -(ch.bounce == null ? 18 : ch.bounce) * hopPhase * talkGain;
    const sqAmt = ((ch.squash == null ? 10 : ch.squash) / 100) * hopPhase * talkGain;

    c.save();
    c.translate(boxW / 2, boxH + hopY);
    c.scale(1 + sqAmt * 0.65, Math.max(0.55, 1 - sqAmt));
    c.drawImage(img, -dw / 2, -dh, dw, dh);
    c.restore();
  }

  // Native Layer Paint Hook (runs inside layers[] transform!)
  function paintLayer(c, s, l, t) {
    const ch = chars.find(x => x.id === l.pngCharId);
    if (!ch || !ch.enabled) return true;
    const idx = Math.max(0, chars.indexOf(ch));
    drawCharBox(c, ch, s.w || CHAR_BOX, s.h || CHAR_BOX, t, idx);
    return true;
  }

  // Legacy global fallback (only draws chars that are NOT already bound to a layer)
  function renderChars(c, rw, rh, t, zLayer) {
    if (!chars.length) return;
    const bound = new Set(typeof layers !== 'undefined' ? layers.map(l => l && l.pngCharId).filter(Boolean) : []);
    for (let idx = 0; idx < chars.length; idx++) {
      const ch = chars[idx];
      if (!ch || !ch.enabled || bound.has(ch.id)) continue;
      if ((ch.zLayer || 'front') !== zLayer) continue;
      c.save();
      const sc = (ch.scale == null ? 100 : ch.scale) / 100;
      c.translate((ch.x || rw / 2) - (CHAR_BOX * sc) / 2, (ch.y || rh * 0.72) - CHAR_BOX * sc * 0.85);
      c.scale(sc, sc);
      drawCharBox(c, ch, CHAR_BOX, CHAR_BOX, t, idx);
      c.restore();
    }
  }

  function updateLayerThumb(charId) {
    if (typeof layers === 'undefined' || typeof syms === 'undefined') return;
    const ch = getActiveChar(charId);
    if (!ch) return;
    const l = layers.find(x => x && x.pngCharId === charId);
    if (!l || !syms[l.s]) return;
    l.n = ch.name || l.n;
    const url = (ch.states.idle && ch.states.idle.frames[0]) || (ch.states.talk && ch.states.talk.frames[0]) || '';
    if (url) {
      const rec = getCachedImg(url);
      if (rec && rec.ready && typeof makeMiniSymThumb === 'function') {
        syms[l.s].th = makeMiniSymThumb(rec.img);
      } else {
        syms[l.s].th = url;
      }
    }
    if (typeof renderLayersList === 'function') renderLayersList(true);
    if (window.TFKF?.renderTimeline) window.TFKF.renderTimeline();
  }

  // Create a native stage layer in layers[] immediately so user drags/scales/keyframes naturally!
  function addLayer() {
    const rw = typeof W !== 'undefined' ? W : 1280;
    const rh = typeof H !== 'undefined' ? H : 720;
    const ch = createChar();
    chars.push(ch);
    activeId = ch.id;

    if (typeof syms !== 'undefined' && typeof layers !== 'undefined' && typeof mkc === 'function' && typeof defPose === 'function') {
      if (typeof snap === 'function') snap(0);
      const c = mkc(CHAR_BOX, CHAR_BOX);
      const g = c.getContext('2d');
      g.strokeStyle = '#38bdf8'; g.lineWidth = 4; g.strokeRect(8, 8, CHAR_BOX - 16, CHAR_BOX - 16);
      const sIdx = syms.length;
      syms.push({
        name: ch.name,
        w: CHAR_BOX,
        h: CHAR_BOX,
        fr: [c],
        th: typeof makeMiniSymThumb === 'function' ? makeMiniSymThumb(c) : '',
        createdAt: Date.now(),
      });
      const nid = typeof nextLayerId !== 'undefined' ? nextLayerId++ : Date.now();
      const lay = {
        id: nid,
        s: sIdx,
        n: ch.name,
        pngCharId: ch.id,
        vis: 1,
        lk: 0,
        f: { 0: defPose(sIdx, Math.round(rw * 0.5), Math.round(rh * 0.55)) },
      };
      layers.push(lay);
      if (typeof sel !== 'undefined') sel = layers.length - 1;
      if (typeof dirty !== 'undefined') dirty++;
      if (typeof scheduleSave === 'function') scheduleSave();
      if (typeof draw === 'function') draw(true);
      if (typeof ui === 'function') ui();
      if (window.TFKF?.sync) window.TFKF.sync();
    }
    openStudio(ch.id);
    if (typeof toast === 'function') toast(_t('PNG Character layer added! Drag/resize on stage or upload sprites.'));
    return ch;
  }

  function readFilesAsDataUrls(fileList) {
    const files = [...fileList].filter(f => /^image\//i.test(f.type) || /\.(png|webp|jpg|jpeg|gif)$/i.test(f.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    return Promise.all(files.map(f => new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result || ''));
      r.onerror = rej;
      r.readAsDataURL(f);
    })));
  }

  function stateCardHTML(label, st, targetKey) {
    const thumb = st && st.frames && st.frames[0]
      ? `<img src="${_esc(st.frames[0])}" alt="">`
      : `<span style="font-size:16px;font-weight:700;color:var(--c1)">+</span>`;
    const cnt = st && st.frames ? st.frames.length : 0;
    return (
      `<div class="tf-state-card" data-upst="${_esc(targetKey)}" role="button" tabindex="0" style="cursor:pointer;min-height:54px">` +
        `<div class="tf-state-thumb" style="width:44px;height:44px">${thumb}</div>` +
        `<div style="flex:1;min-width:0">` +
          `<div style="font-size:12.5px;font-weight:700;color:var(--ink)">${_esc(label)}</div>` +
          `<div style="font-size:11px;color:var(--mut)">${cnt ? `${cnt} ${_t(cnt > 1 ? 'frames' : 'PNG')}` : _t('Tap to choose PNG(s)')}</div>` +
        `</div>` +
        (cnt ? `<button type="button" class="tf-chip danger" data-clrst="${_esc(targetKey)}" title="${_t('Clear')}">✕</button>` : '') +
      `</div>`
    );
  }

  function renderStudio() {
    if (!win || !win.isOpen()) return;
    const b = win.body;
    const ch = getActiveChar();
    const curFrame = typeof cur !== 'undefined' ? cur : 0;

    if (!ch) {
      b.innerHTML =
        `<p class="tf-note">${_t('Add a PNG Character as a real layer on your stage — upload Idle / Talking / Blinking PNGs and move or resize it right on canvas.')}</p>` +
        `<button type="button" class="tf-chip acc" id="tf-pc-add" style="height:36px">+ ${_t('Add PNG Character Layer')}</button>`;
      b.querySelector('#tf-pc-add').onclick = () => addLayer();
      return;
    }

    const exprOpts = [
      ['auto', _t('Auto (Idle / Talk / Blink)')],
      ...(ch.custom || []).map(x => [x.id, x.name]),
    ];

    b.innerHTML =
      `<div class="tf-row">` +
        `<select id="tf-pc-sel" style="flex:1">${chars.map(c => `<option value="${_esc(c.id)}"${c.id === ch.id ? ' selected' : ''}>${_esc(c.name)}</option>`).join('')}</select>` +
        `<button type="button" class="tf-chip acc" id="tf-pc-add">+ ${_t('New')}</button>` +
      `</div>` +
      `<div class="tf-row">` +
        `<input type="text" id="tf-pc-name" value="${_esc(ch.name)}" style="flex:1" placeholder="${_t('Character name')}">` +
        `<label style="display:flex;align-items:center;gap:4px;font-size:11.5px"><input type="checkbox" id="tf-pc-en"${ch.enabled ? ' checked' : ''}>${_t('Active')}</label>` +
      `</div>` +
      `<div class="tf-sec">` +
        `<div class="tf-sec-title"><span>${_t('Sprites & Sequences')}</span><span style="font-size:10.5px">${_t('Tap any card to upload')}</span></div>` +
        stateCardHTML(_t('Idle'), ch.states.idle, 'idle') +
        stateCardHTML(_t('Talking'), ch.states.talk, 'talk') +
        stateCardHTML(_t('Blinking'), ch.states.blink, 'blink') +
        stateCardHTML(_t('Talk + Blink'), ch.states.talkBlink, 'talkBlink') +
      `</div>` +
      `<div class="tf-sec">` +
        `<div class="tf-sec-title"><span>${_t('Audio Reactivity')}</span><span id="tf-pc-stbadge" class="tf-val">${_t('Idle')}</span></div>` +
        `<div class="tf-meter"><div class="tf-meter-fill" id="tf-pc-meter"></div></div>` +
        `<div class="tf-grid-2">` +
          `<button type="button" class="tf-chip${micActive ? ' on' : ''}" id="tf-pc-mic">${micActive ? _t('Stop Mic') : _t('Test Live Mic')}</button>` +
          `<select id="tf-pc-src">` +
            `<option value="both"${ch.audioSource === 'both' ? ' selected' : ''}>${_t('Audio + Mic')}</option>` +
            `<option value="editor"${ch.audioSource === 'editor' ? ' selected' : ''}>${_t('Audio Editor')}</option>` +
            `<option value="mic"${ch.audioSource === 'mic' ? ' selected' : ''}>${_t('Live Mic only')}</option>` +
          `</select>` +
        `</div>` +
        `<label class="tf-row"><span>${_t('Threshold')}</span><input type="range" min="0.01" max="0.45" step="0.01" id="tf-pc-thr" value="${ch.threshold}"><span class="tf-val">${Math.round(ch.threshold * 100)}%</span></label>` +
        `<label class="tf-row"><span>${_t('Talk Hop')}</span><input type="range" min="0" max="60" step="1" id="tf-pc-bnc" value="${ch.bounce}"><span class="tf-val">${ch.bounce}px</span></label>` +
        `<label class="tf-row"><span>${_t('Squash')}</span><input type="range" min="0" max="30" step="1" id="tf-pc-sq" value="${ch.squash}"><span class="tf-val">${ch.squash}%</span></label>` +
      `</div>` +
      `<div class="tf-sec">` +
        `<div class="tf-sec-title"><span>${_t('Custom Expressions')}</span><button type="button" class="tf-chip" id="tf-pc-addexpr" style="height:26px">+ ${_t('Add')}</button></div>` +
        (ch.custom.length ? ch.custom.map((ex, i) => (
          `<div class="tf-state-card">` +
            `<div class="tf-state-thumb" data-upst="custom:${_esc(ex.id)}" style="cursor:pointer;width:40px;height:40px">${ex.frames[0] ? `<img src="${_esc(ex.frames[0])}" alt="">` : '+'}</div>` +
            `<div style="flex:1;min-width:0">` +
              `<input type="text" data-exname="${_esc(ex.id)}" value="${_esc(ex.name)}" style="width:100%;height:26px;font-size:12px;margin-bottom:2px">` +
              `<div style="font-size:10px;color:var(--mut)">[${i + 1}] · ${ex.frames.length}f</div>` +
            `</div>` +
            `<button type="button" class="tf-chip${ch.activeExpr === ex.id ? ' on' : ''}" data-exprev="${_esc(ex.id)}">▶</button>` +
            `<button type="button" class="tf-chip danger" data-exdel="${_esc(ex.id)}">✕</button>` +
          `</div>`
        )).join('') : `<p class="tf-note">${_t('Add unlimited angry, happy, shocked, or singing poses and switch them on any frame.')}</p>`) +
        `<div class="tf-row" style="margin-top:4px">` +
          `<select id="tf-pc-cueexpr" style="flex:1">${exprOpts.map(([v, lb]) => `<option value="${_esc(v)}"${ch.activeExpr === v ? ' selected' : ''}>${_esc(lb)}</option>`).join('')}</select>` +
          `<button type="button" class="tf-chip acc" id="tf-pc-addcue">${_t('+ Cue F{f}', { f: curFrame + 1 })}</button>` +
        `</div>` +
        (ch.cues.length ? (
          `<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">` +
            ch.cues.slice().sort((a, b) => a.frame - b.frame).map(q => {
              const nm = q.exprId === 'auto' ? 'Auto' : ((ch.custom.find(x => x.id === q.exprId) || {}).name || 'Pose');
              return `<span class="tf-cam-ev-row" style="padding:3px 6px"><span class="tf-cam-ev-f">F${q.frame + 1}</span><span>${_esc(nm)}</span><button type="button" data-delcue="${q.frame}" style="color:#f87171;font-weight:700">×</button></span>`;
            }).join('') +
          `</div>`
        ) : '') +
      `</div>` +
      `<p class="tf-note">${_t('Tip: Drag, resize, rotate & keyframe this character directly on canvas like any normal layer!')}</p>` +
      `<input type="file" id="tf-pc-fi" accept="image/*" multiple hidden>`;

    meterBarEl = b.querySelector('#tf-pc-meter');
    meterStateEl = b.querySelector('#tf-pc-stbadge');
    const fi = b.querySelector('#tf-pc-fi');
    let pendingUploadKey = '';

    b.querySelector('#tf-pc-sel').onchange = e => { activeId = e.target.value; renderStudio(); };
    b.querySelector('#tf-pc-add').onclick = () => addLayer();
    b.querySelector('#tf-pc-name').oninput = e => {
      ch.name = e.target.value;
      updateLayerThumb(ch.id);
      if (typeof dirty !== 'undefined') dirty++;
    };
    b.querySelector('#tf-pc-en').onchange = e => {
      ch.enabled = e.target.checked;
      if (typeof dirty !== 'undefined') dirty++;
      if (typeof draw === 'function') draw(true);
    };
    b.querySelector('#tf-pc-mic').onclick = toggleMic;
    b.querySelector('#tf-pc-src').onchange = e => { ch.audioSource = e.target.value; if (typeof dirty !== 'undefined') dirty++; };
    b.querySelector('#tf-pc-thr').oninput = e => { ch.threshold = parseFloat(e.target.value); e.target.nextElementSibling.textContent = `${Math.round(ch.threshold * 100)}%`; if (typeof drawFast === 'function') drawFast(); };
    b.querySelector('#tf-pc-bnc').oninput = e => { ch.bounce = parseInt(e.target.value, 10) || 0; e.target.nextElementSibling.textContent = `${ch.bounce}px`; if (typeof drawFast === 'function') drawFast(); };
    b.querySelector('#tf-pc-sq').oninput = e => { ch.squash = parseInt(e.target.value, 10) || 0; e.target.nextElementSibling.textContent = `${ch.squash}%`; if (typeof drawFast === 'function') drawFast(); };

    b.querySelector('#tf-pc-addexpr').onclick = () => {
      const idx = ch.custom.length + 1;
      ch.custom.push({ id: 'ex_' + Date.now().toString(36) + idx, name: _t('Pose') + ' ' + idx, key: String(idx), frames: [], fps: 8 });
      if (typeof dirty !== 'undefined') dirty++;
      renderStudio();
    };

    b.querySelectorAll('[data-upst]').forEach(el => {
      el.onclick = e => {
        if (e.target.closest('[data-clrst]')) return;
        pendingUploadKey = el.dataset.upst;
        fi.value = '';
        fi.click();
      };
    });
    b.querySelectorAll('[data-clrst]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const k = btn.dataset.clrst;
        if (ch.states[k]) ch.states[k].frames = [];
        updateLayerThumb(ch.id);
        if (typeof draw === 'function') draw(true);
        renderStudio();
      };
    });

    fi.onchange = async e => {
      const urls = await readFilesAsDataUrls(e.target.files);
      if (!urls.length) return;
      urls.forEach(getCachedImg);
      if (pendingUploadKey.startsWith('custom:')) {
        const exId = pendingUploadKey.slice(7);
        const ex = ch.custom.find(x => x.id === exId);
        if (ex) ex.frames = urls;
      } else if (ch.states[pendingUploadKey]) {
        ch.states[pendingUploadKey].frames = urls;
      }
      updateLayerThumb(ch.id);
      if (typeof dirty !== 'undefined') dirty++;
      if (typeof scheduleSave === 'function') scheduleSave();
      if (typeof draw === 'function') draw(true);
      renderStudio();
    };

    b.querySelectorAll('[data-exname]').forEach(inp => {
      inp.oninput = () => { const ex = ch.custom.find(x => x.id === inp.dataset.exname); if (ex) ex.name = inp.value; };
    });
    b.querySelectorAll('[data-exprev]').forEach(btn => {
      btn.onclick = () => { const id = btn.dataset.exprev; ch.activeExpr = ch.activeExpr === id ? 'auto' : id; if (typeof drawFast === 'function') drawFast(); renderStudio(); };
    });
    b.querySelectorAll('[data-exdel]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.exdel;
        ch.custom = ch.custom.filter(x => x.id !== id);
        ch.cues = ch.cues.filter(q => q.exprId !== id);
        if (ch.activeExpr === id) ch.activeExpr = 'auto';
        if (typeof draw === 'function') draw(true);
        renderStudio();
      };
    });

    const cueSel = b.querySelector('#tf-pc-cueexpr');
    cueSel.onchange = () => { ch.activeExpr = cueSel.value; if (typeof drawFast === 'function') drawFast(); };
    b.querySelector('#tf-pc-addcue').onclick = () => {
      const fr = typeof cur !== 'undefined' ? cur : 0;
      ch.cues = ch.cues.filter(q => q.frame !== fr);
      ch.cues.push({ frame: fr, exprId: cueSel.value });
      ch.cues.sort((a, b2) => a.frame - b2.frame);
      if (typeof dirty !== 'undefined') dirty++;
      if (typeof scheduleSave === 'function') scheduleSave();
      if (typeof draw === 'function') draw(true);
      renderStudio();
    };
    b.querySelectorAll('[data-delcue]').forEach(btn => {
      btn.onclick = () => {
        const fr = parseInt(btn.dataset.delcue, 10);
        ch.cues = ch.cues.filter(q => q.frame !== fr);
        if (typeof draw === 'function') draw(true);
        renderStudio();
      };
    });
  }

  function openStudio(id) {
    if (!window.TFFloat) return;
    if (id) activeId = id;
    if (!chars.length) {
      addLayer();
      return;
    }
    if (!win) {
      win = window.TFFloat.create({
        id: 'png-chars',
        title: _t('PNG Characters'),
        width: 344,
        defaultX: 20,
        defaultY: 64,
      });
    }
    win.setTitle(_t('PNG Characters'));
    win.open();
    renderStudio();
  }

  window.TFPngChars = {
    open: openStudio,
    addLayer,
    paintLayer,
    render: renderChars,
    isActive: () => chars.some(c => c && c.enabled),
    onStageDown: () => false,
    onStageMove: () => false,
    onStageUp: () => false,
    getData() {
      return chars.map(c => ({
        ...c,
        states: {
          idle: { ...(c.states.idle || {}), frames: [...((c.states.idle && c.states.idle.frames) || [])] },
          talk: { ...(c.states.talk || {}), frames: [...((c.states.talk && c.states.talk.frames) || [])] },
          blink: { ...(c.states.blink || {}), frames: [...((c.states.blink && c.states.blink.frames) || [])] },
          talkBlink: { ...(c.states.talkBlink || {}), frames: [...((c.states.talkBlink && c.states.talkBlink.frames) || [])] },
        },
        custom: (c.custom || []).map(x => ({ ...x, frames: [...(x.frames || [])] })),
        cues: (c.cues || []).map(q => ({ ...q })),
      }));
    },
    loadData(list) {
      stopMic();
      if (!Array.isArray(list)) { chars = []; activeId = null; return; }
      chars = list.map(c => {
        const base = createChar(c.name);
        const merged = { ...base, ...c };
        Object.values(merged.states || {}).forEach(st => (st.frames || []).forEach(getCachedImg));
        (merged.custom || []).forEach(ex => (ex.frames || []).forEach(getCachedImg));
        return merged;
      });
      activeId = chars[0] ? chars[0].id : null;
    },
    reset() {
      this.loadData([]);
    },
  };
})();
