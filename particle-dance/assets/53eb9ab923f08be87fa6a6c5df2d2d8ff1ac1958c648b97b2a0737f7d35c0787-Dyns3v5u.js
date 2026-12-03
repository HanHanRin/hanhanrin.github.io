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
.stage{position:relative;height:clamp(286px,54vh,372px);overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:14px;background:linear-gradient(145deg, #101d34 0%, #172b4d 52%, #0e1a30 100%);user-select:none;-webkit-user-select:none;touch-action:none}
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
.overlay-label{position:absolute;left:15px;top:13px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.09em;text-transform:uppercase;color:#8eb1da}
.overlay-value{position:absolute;right:15px;bottom:13px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#d9eeff;background:rgba(13,26,48,.82);border:1px solid rgba(118,167,228,.35);border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}
@media (max-width:520px){main{padding:11px 12px}.stage{height:270px}.controls label{margin-left:0}}

.tl-svg{display:block;width:100%;height:100%}
.tl-t1{font:800 30px/1 Inter,"PingFang SC","Microsoft YaHei",sans-serif;fill:#eef6ff;letter-spacing:.06em;dominant-baseline:middle}
.tl-t2{font:800 30px/1 Inter,"PingFang SC","Microsoft YaHei",sans-serif;fill:#6cece2;letter-spacing:.06em;dominant-baseline:middle}
</style>
</head>
<body>
<main>
  <header>
    <div>
      <span class="eyebrow">CLUE LAB · TEXTLOOP · TEXT RESEARCH</span>
      <h1>双曲路径无缝文字跑马灯</h1>
    </div>
    <span class="status" id="status-pill">PATH · WAVE · 1.0×</span>
  </header>
  <div class="stage" id="stage" data-preview="false">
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
  <div class="controls" id="controls">
    <button type="button" id="btn-wave" aria-pressed="true">正弦波浪</button>
    <button type="button" id="btn-arch" aria-pressed="false">双拱交错</button>
    <button type="button" id="btn-ribbon" aria-pressed="false">倾斜缎带</button>
    <label>流速 <input type="range" id="rng-speed" min="4" max="24" value="12"><output id="out-speed">1.2×</output></label></div>
  <p class="help">把指针移入画布可丝滑减速细读；点击切换「波浪 / 双拱 / 回环」三种曲线路径，或拖动滑杆调节流速。</p>
  <details class="credits">
    <summary>行为灵感与原创实现说明</summary>
    <p>本页为 particle dance 线索实验室的独立原生实现（MIT），仅参考 React Bits 公开行为描述与演示，未复制或移植上游组件。</p>
    <p>行为灵感：<a href="https://github.com/DavidHDev/react-bits/blob/a30a9da9b40a91c5672fc8cd77785719e8e5b1e6/src/content/TextAnimations/TextLoop/TextLoop.jsx" target="_blank" rel="noopener noreferrer">DavidHDev / TextLoop</a> · <a href="https://reactbits.dev/text-animations/text-loop" target="_blank" rel="noopener noreferrer">官方行为示例</a>（上游采用 MIT + Commons Clause）</p>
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