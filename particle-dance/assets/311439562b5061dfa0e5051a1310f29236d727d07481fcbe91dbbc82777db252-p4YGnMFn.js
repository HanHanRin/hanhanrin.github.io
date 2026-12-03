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
<title>双曲路径无缝文字跑马灯 · 线索实验室</title>
<style>
:root{color-scheme:dark}
*{box-sizing:border-box}
html,body{margin:0;width:100%;height:100%;overflow:hidden;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(145deg, #101d34 0%, #172b4d 52%, #0e1a30 100%)}
.stage{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:linear-gradient(145deg, #101d34 0%, #172b4d 52%, #0e1a30 100%);user-select:none;-webkit-user-select:none}
.overlay-label{position:absolute;left:16px;top:14px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.1em;text-transform:uppercase;color:#8eb1da}
.overlay-value{position:absolute;right:16px;bottom:14px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#d9eeff;background:rgba(13,26,48,.82);border:1px solid rgba(118,167,228,.35);border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}

.tl-svg{display:block;width:100%;height:100%}
.tl-t1{font:800 30px/1 Inter,"PingFang SC","Microsoft YaHei",sans-serif;fill:#eef6ff;letter-spacing:.06em;dominant-baseline:middle}
.tl-t2{font:800 30px/1 Inter,"PingFang SC","Microsoft YaHei",sans-serif;fill:#6cece2;letter-spacing:.06em;dominant-baseline:middle}
</style>
</head>
<body>
<div class="stage" id="stage" data-preview="true">
  <span class="overlay-label">TEXT LOOP · CURVED MARQUEE</span>
  
  <svg class="tl-svg" id="tl-svg" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" aria-label="沿弯曲SVG路径循环流动的文字跑马灯">
    <defs>
      <path id="tl-p1" d=""/>
      <path id="tl-p2" d=""/>
    </defs>
    <path id="tl-g1" fill="none" stroke="rgba(104,179,255,.16)" stroke-width="46" stroke-linecap="round"/>
    <path id="tl-g2" fill="none" stroke="rgba(34,211,197,.14)" stroke-width="46" stroke-linecap="round"/>
    <text class="tl-t1"><textPath id="tl-tp1" href="#tl-p1" startOffset="0"></textPath></text>
    <text class="tl-t2"><textPath id="tl-tp2" href="#tl-p2" startOffset="0"></textPath></text>
  </svg>
  <span class="overlay-value" id="readout">PATH · WAVE · 1.0×</span>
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

  const svg = document.getElementById('tl-svg');
  const p1 = document.getElementById('tl-p1');
  const p2 = document.getElementById('tl-p2');
  const g1 = document.getElementById('tl-g1');
  const g2 = document.getElementById('tl-g2');
  const tp1 = document.getElementById('tl-tp1');
  const tp2 = document.getElementById('tl-tp2');

  const unitA = 'SEAMLESS TEXT LOOP ✦ 弯曲路径无缝跑马灯 ✦ ';
  const unitB = 'PARTICLE DANCE ◈ CURVED SVG MARQUEE ◈ ';
  tp1.textContent = unitA.repeat(6);
  tp2.textContent = unitB.repeat(6);

  const SHAPES = {
    wave: {
      name: 'WAVE',
      d1: 'M -180 125 C 20 45, 220 205, 420 125 C 620 45, 820 205, 1020 125',
      d2: 'M -180 242 C 20 322, 220 162, 420 242 C 620 322, 820 162, 1020 242',
    },
    arch: {
      name: 'ARCH',
      d1: 'M -160 250 Q 400 10 960 250',
      d2: 'M -160 115 Q 400 355 960 115',
    },
    ribbon: {
      name: 'RIBBON',
      d1: 'M -160 72 C 180 102, 540 200, 960 240',
      d2: 'M -160 278 C 220 248, 560 150, 960 110',
    },
  };

  let shapeKey = 'wave';
  let baseSpeed = 1.2;
  let hoverSlow = 1;
  let hovered = false;
  let lenA = 620;
  let lenB = 620;
  let off1 = -620;
  let off2 = -620;

  function measure(cls, str) {
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    t.setAttribute('class', cls);
    t.setAttribute('opacity', '0');
    t.textContent = str;
    svg.appendChild(t);
    const w = t.getComputedTextLength();
    t.remove();
    return w > 40 ? w : 620;
  }

  function applyShape(k) {
    shapeKey = k;
    const s = SHAPES[k];
    p1.setAttribute('d', s.d1);
    g1.setAttribute('d', s.d1);
    p2.setAttribute('d', s.d2);
    g2.setAttribute('d', s.d2);
    for (const id of ['wave', 'arch', 'ribbon']) {
      const b = document.getElementById('btn-' + id);
      if (b) b.setAttribute('aria-pressed', String(id === k));
    }
    setBadge(\`PATH · \${s.name} · \${baseSpeed.toFixed(1)}×\`);
  }

  function wrap(v, unit) {
    let r = v % unit;
    if (r > 0) r -= unit;
    return r - unit;
  }

  stage.addEventListener('pointerenter', () => { hovered = true; });
  stage.addEventListener('pointerleave', () => { hovered = false; });

  for (const id of ['wave', 'arch', 'ribbon']) {
    const b = document.getElementById('btn-' + id);
    if (b) b.onclick = () => applyShape(id);
  }
  const rngSpeed = document.getElementById('rng-speed');
  const outSpeed = document.getElementById('out-speed');
  if (rngSpeed) {
    rngSpeed.oninput = () => {
      baseSpeed = Number(rngSpeed.value) / 10;
      outSpeed.textContent = baseSpeed.toFixed(1) + '×';
      setBadge(\`PATH · \${SHAPES[shapeKey].name} · \${baseSpeed.toFixed(1)}×\`);
    };
  }

  lenA = measure('tl-t1', unitA);
  lenB = measure('tl-t2', unitB);
  off1 = -lenA * 1.1;
  off2 = -lenB * 1.25;
  applyShape('wave');
  tp1.setAttribute('startOffset', off1.toFixed(1) + 'px');
  tp2.setAttribute('startOffset', off2.toFixed(1) + 'px');

  if (!reduced.matches) {
    let last = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const targetSlow = (!IS_PREVIEW && hovered) ? 0.24 : 1;
      hoverSlow += (targetSlow - hoverSlow) * (1 - Math.exp(-7 * dt));
      const v = 78 * baseSpeed * hoverSlow * dt;
      off1 = wrap(off1 - v, lenA);
      off2 = wrap(off2 + v * 0.92, lenB);
      tp1.setAttribute('startOffset', off1.toFixed(1) + 'px');
      tp2.setAttribute('startOffset', off2.toFixed(1) + 'px');
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
<\/script>
</body>
</html>
`};export{e as default};