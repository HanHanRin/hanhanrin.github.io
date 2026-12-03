var e={html:`<!doctype html><!--
SPDX-License-Identifier: MIT
Original research HTML Copyright (c) 2026 particle dance contributors.
This is an independent native Web API research implementation based only on public
behavior descriptions, official demonstrations, or visual style references.
No upstream component, translated component, or upstream source file is distributed.
Upstream names, fixed reference URLs and license restrictions are retained below.
Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions: The above copyright notice and this
permission notice shall be included in all copies or substantial portions of
the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
-->
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>沿弧流动的可拖文字环 · 线索实验室</title>
<style>
:root{color-scheme:light;--paper:#f2f5f8;--ink:#182b40;--muted:#607388;--accent:#2867c7;--teal:#18a7a0;--coral:#df7455;--line:#cfdae5}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:var(--paper);color:var(--ink)}
body{font-size:14px;line-height:1.5}
button,input{font:inherit}
button,a{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button{color:inherit;background:#fff;border:1px solid #b9c8d7;border-radius:8px;padding:6px 11px;font-size:12px;font-weight:500;cursor:pointer;transition:background .16s,border-color .16s,color .16s,transform .16s}
button:hover{background:#e8f0f8;border-color:#6e8ead}
button[aria-pressed="true"]{background:var(--ink);color:#fff;border-color:var(--ink)}
button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #d77555;outline-offset:2px}
main{width:min(900px,100%);margin:auto;padding:14px 20px 12px}
main>header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}
main>header>div{min-width:0}
h1{font-size:clamp(18px,2.8vw,26px);line-height:1.15;letter-spacing:-.035em;margin:3px 0 0}
.eyebrow{display:block;color:var(--muted);font:600 10px/1.3 ui-monospace,SFMono-Regular,monospace;letter-spacing:.07em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.status{font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#1d6c6a;border:1px solid #9cc8c4;background:#f3fffd;border-radius:999px;padding:4px 10px;white-space:nowrap;max-width:42vw;overflow:hidden;text-overflow:ellipsis}
.stage{position:relative;height:clamp(286px,54vh,372px);overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:14px;background:radial-gradient(circle at 50% 24%, #ffffff 0%, #eaf1f9 62%, #dce7f3 100%);user-select:none;-webkit-user-select:none;touch-action:none}
.controls{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:9px;min-height:34px}
.controls label{display:flex;align-items:center;gap:7px;font-size:11px;color:var(--muted);margin-left:auto}
.controls input[type=range]{accent-color:var(--accent);width:142px;min-width:78px}
.controls input[type=text]{border:1px solid #b9c8d7;border-radius:8px;padding:5px 9px;font:600 12px ui-monospace,SFMono-Regular,monospace;width:140px;background:#fff;color:var(--ink)}
.controls output{font:600 11px ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums;min-width:34px;color:var(--ink)}
.help{font-size:12px;color:var(--muted);margin:7px 0 0}
.credits{font-size:11px;color:#6e7e8f;margin-top:6px}
.credits summary{cursor:pointer;width:max-content}
.credits p{margin:4px 0}
.credits a{color:#2f5c8f}
.overlay-label{position:absolute;left:15px;top:13px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.09em;text-transform:uppercase;color:#5d738d}
.overlay-value{position:absolute;right:15px;bottom:13px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#254266;background:rgba(255,255,255,.88);border:1px solid #c8d7e8;border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}
@media (max-width:520px){main{padding:11px 12px}.stage{height:270px}.controls label{margin-left:0}}

.curve-svg{width:100%;height:100%;display:block;cursor:grab}
.curve-svg.dragging{cursor:grabbing}
.cl-text{font:800 44px/1 Inter,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:.03em;dominant-baseline:middle}
.cl-hint-pill{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);font:500 11px ui-monospace,SFMono-Regular,monospace;color:#5a708a;background:rgba(255,255,255,.78);border:1px solid #cddbe9;border-radius:999px;padding:4px 12px;pointer-events:none}
[data-preview="true"] .cl-hint-pill{display:none}
</style>
</head>
<body>
<main>
  <header>
    <div>
      <span class="eyebrow">CLUE LAB · CURVEDLOOP · TEXT RESEARCH</span>
      <h1>沿弧流动的可拖文字环</h1>
    </div>
    <span class="status" id="status-pill">CURVE +95 · RIGHT</span>
  </header>
  <div class="stage" id="stage" data-preview="false">
    <span class="overlay-label">CURVED LOOP · SVG TEXTPATH</span>
    
  <svg class="curve-svg" id="curve-svg" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" aria-label="沿弧线循环流动的文字带">
    <defs>
      <linearGradient id="cl-ink" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#19335c"/>
        <stop offset="50%" stop-color="#2867c7"/>
        <stop offset="100%" stop-color="#159194"/>
      </linearGradient>
      <path id="cl-path" d="M -120 205 Q 400 300 920 205"/>
    </defs>
    <path id="cl-guide" d="M -120 205 Q 400 300 920 205" fill="none" stroke="rgba(40,103,199,.18)" stroke-width="2" stroke-dasharray="6 8"/>
    <circle id="cl-ctrl-dot" cx="400" cy="300" r="5" fill="#df7455" opacity="0.65"/>
    <text class="cl-text" fill="url(#cl-ink)">
      <textPath id="cl-tp" href="#cl-path" startOffset="0"></textPath>
    </text>
  </svg>
  <div class="cl-hint-pill" id="cl-drag-hint">← 左右拖动文字带 →</div>
    <span class="overlay-value" id="readout">CURVE +95 · RIGHT</span>
  </div>
  <div class="controls" id="controls">
    <button type="button" id="btn-dir">反向流动</button>
    <button type="button" id="btn-pause">暂停</button>
    <button type="button" id="btn-reset">重置弧线</button>
    <label>弧度 <input type="range" id="rng-curve" min="-140" max="150" value="95"><output id="out-curve">+95</output></label></div>
  <p class="help">在弧线文字上左右拖动可加速或反向滑行；调节「弧度」滑杆改变曲线弯曲程度，或点击按钮切换方向。</p>
  <details class="credits">
    <summary>行为灵感与原创实现说明</summary>
    <p>本页为 particle dance 线索实验室的独立原生实现（MIT），仅参考 React Bits 公开行为描述与演示，未复制或移植上游组件。</p>
    <p>行为灵感：<a href="https://github.com/DavidHDev/react-bits/blob/a30a9da9b40a91c5672fc8cd77785719e8e5b1e6/src/content/TextAnimations/CurvedLoop/CurvedLoop.jsx" target="_blank" rel="noopener noreferrer">DavidHDev / CurvedLoop</a> · <a href="https://reactbits.dev/text-animations/curved-loop" target="_blank" rel="noopener noreferrer">官方行为示例</a>（上游采用 MIT + Commons Clause）</p>
  </details>
</main>
<script>
(() => {
  const IS_PREVIEW = false;
  const stage = document.getElementById('stage');
  const readout = document.getElementById('readout');
  const statusPill = document.getElementById('status-pill');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function setBadge(text) {
    if (readout) readout.textContent = text;
    if (statusPill) statusPill.textContent = text;
  }

  const svg = document.getElementById('curve-svg');
  const pathEl = document.getElementById('cl-path');
  const guideEl = document.getElementById('cl-guide');
  const ctrlDot = document.getElementById('cl-ctrl-dot');
  const tp = document.getElementById('cl-tp');
  const phrase = 'PARTICLE DANCE ✦ 沿弧流动字带 ✦ CURVED LOOP ✦ ';
  tp.textContent = phrase.repeat(5);

  let curve = 95;
  let dir = -1;
  let paused = false;
  let offset = 0;
  let unitWidth = 760;
  let dragging = false;
  let lastX = 0;
  let velocity = 0;
  let lastTs = performance.now();

  // 测量单个重复单元的精确宽度，确保无缝衔接
  function measureUnit() {
    const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    tmp.setAttribute('class', 'cl-text');
    tmp.setAttribute('opacity', '0');
    tmp.textContent = phrase;
    svg.appendChild(tmp);
    const w = tmp.getComputedTextLength();
    tmp.remove();
    if (w > 40) unitWidth = w;
  }

  function applyCurve(c) {
    const cy = 165 + c * 0.95;
    const baseY = 165 - c * 0.28;
    const d = \`M -160 \${baseY.toFixed(1)} Q 400 \${cy.toFixed(1)} 960 \${baseY.toFixed(1)}\`;
    pathEl.setAttribute('d', d);
    guideEl.setAttribute('d', d);
    ctrlDot.setAttribute('cy', String(Math.max(24, Math.min(336, cy))));
    const sign = c >= 0 ? '+' : '';
    setBadge(\`CURVE \${sign}\${Math.round(c)} · \${dir < 0 ? 'LEFT' : 'RIGHT'}\`);
  }

  function wrapOffset(val) {
    let v = val % unitWidth;
    if (v > 0) v -= unitWidth;
    return v - unitWidth;
  }

  const rngCurve = document.getElementById('rng-curve');
  const outCurve = document.getElementById('out-curve');
  const btnDir = document.getElementById('btn-dir');
  const btnPause = document.getElementById('btn-pause');
  const btnReset = document.getElementById('btn-reset');

  if (rngCurve) {
    rngCurve.oninput = () => {
      curve = Number(rngCurve.value);
      outCurve.textContent = (curve >= 0 ? '+' : '') + curve;
      applyCurve(curve);
    };
  }
  if (btnDir) {
    btnDir.onclick = () => {
      dir *= -1;
      applyCurve(curve);
    };
  }
  if (btnPause) {
    btnPause.onclick = () => {
      paused = !paused;
      btnPause.textContent = paused ? '继续' : '暂停';
      btnPause.setAttribute('aria-pressed', String(paused));
    };
  }
  if (btnReset) {
    btnReset.onclick = () => {
      curve = 95;
      dir = -1;
      paused = false;
      velocity = 0;
      if (rngCurve) { rngCurve.value = '95'; outCurve.textContent = '+95'; }
      if (btnPause) { btnPause.textContent = '暂停'; btnPause.setAttribute('aria-pressed', 'false'); }
      applyCurve(curve);
    };
  }

  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    velocity = 0;
    svg.classList.add('dragging');
    stage.setPointerCapture?.(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = (e.clientX - lastX) * 1.45;
    lastX = e.clientX;
    offset = wrapOffset(offset + dx);
    velocity = dx;
    if (Math.abs(dx) > 0.6) dir = dx > 0 ? 1 : -1;
    tp.setAttribute('startOffset', offset.toFixed(1) + 'px');
    applyCurve(curve);
  });
  function endDrag() {
    dragging = false;
    svg.classList.remove('dragging');
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  measureUnit();
  offset = -unitWidth * 1.25;
  applyCurve(curve);
  tp.setAttribute('startOffset', offset.toFixed(1) + 'px');

  if (!reduced.matches) {
    function tick(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (IS_PREVIEW) {
        const dynCurve = 78 * Math.sin(now * 0.00085) + 42;
        applyCurve(dynCurve);
      }
      if (!dragging && !paused) {
        velocity *= Math.exp(-5 * dt);
        offset = wrapOffset(offset + dir * 88 * dt + velocity);
        tp.setAttribute('startOffset', offset.toFixed(1) + 'px');
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
<\/script>
</body>
</html>
`};export{e as default};