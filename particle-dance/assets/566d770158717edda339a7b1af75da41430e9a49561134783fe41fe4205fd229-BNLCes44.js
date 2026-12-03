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
:root{color-scheme:light}
*{box-sizing:border-box}
html,body{margin:0;width:100%;height:100%;overflow:hidden;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:radial-gradient(circle at 50% 24%, #ffffff 0%, #eaf1f9 62%, #dce7f3 100%)}
.stage{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(circle at 50% 24%, #ffffff 0%, #eaf1f9 62%, #dce7f3 100%);user-select:none;-webkit-user-select:none}
.overlay-label{position:absolute;left:16px;top:14px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.1em;text-transform:uppercase;color:#5d738d}
.overlay-value{position:absolute;right:16px;bottom:14px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#254266;background:rgba(255,255,255,.88);border:1px solid #c8d7e8;border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}

.curve-svg{width:100%;height:100%;display:block;cursor:grab}
.curve-svg.dragging{cursor:grabbing}
.cl-text{font:800 44px/1 Inter,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:.03em;dominant-baseline:middle}
.cl-hint-pill{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);font:500 11px ui-monospace,SFMono-Regular,monospace;color:#5a708a;background:rgba(255,255,255,.78);border:1px solid #cddbe9;border-radius:999px;padding:4px 12px;pointer-events:none}
[data-preview="true"] .cl-hint-pill{display:none}
</style>
</head>
<body>
<div class="stage" id="stage" data-preview="true">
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
<script>
(() => {
  const IS_PREVIEW = true;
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