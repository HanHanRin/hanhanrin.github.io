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
<title>流动色网遮罩逐词揭示 · 线索实验室</title>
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
.stage{position:relative;height:clamp(286px,54vh,372px);overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:14px;background:#0c111d;user-select:none;-webkit-user-select:none;touch-action:none}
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
.overlay-label{position:absolute;left:15px;top:13px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.09em;text-transform:uppercase;color:#8aa0bc}
.overlay-value{position:absolute;right:15px;bottom:13px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#d7e8ff;background:rgba(18,26,43,.8);border:1px solid rgba(128,162,212,.3);border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}
@media (max-width:520px){main{padding:11px 12px}.stage{height:270px}.controls label{margin-left:0}}
.mh-canvas{display:block;width:100%;height:100%}
</style>
</head>
<body>
<main>
  <header>
    <div>
      <span class="eyebrow">CLUE LAB · MASKEDHEADING · TEXT RESEARCH</span>
      <h1>流动色网遮罩逐词揭示</h1>
    </div>
    <span class="status" id="status-pill">MESH · AURORA</span>
  </header>
  <div class="stage" id="stage" data-preview="false">
    <span class="overlay-label">MASKED HEADING · COLOR MESH</span>
    <canvas id="mh-canvas" class="mh-canvas" aria-label="带有流动渐变色网遮罩的大号逐词揭示标题"></canvas>
    <span class="overlay-value" id="readout">MESH · AURORA</span>
  </div>
  <div class="controls" id="controls">
    <button type="button" id="btn-replay">重播揭示</button>
    <button type="button" id="btn-palette">切换色网</button>
    <label>流速 <input type="range" id="rng-speed" min="4" max="26" value="12"><output id="out-speed">1.2×</output></label></div>
  <p class="help">移动指针引导字内色流中心；点击「重播揭示」观看逐词上浮，或点击「切换色网」体验极光/熔金/翡翠配色。</p>
  <details class="credits">
    <summary>行为灵感与原创实现说明</summary>
    <p>本页为 particle dance 线索实验室的独立原生实现（MIT），仅参考 React Bits 公开行为描述与演示，未复制或移植上游组件。</p>
    <p>行为灵感：<a href="https://github.com/DavidHDev/react-bits/blob/a30a9da9b40a91c5672fc8cd77785719e8e5b1e6/src/content/TextAnimations/MaskedHeading/MaskedHeading.jsx" target="_blank" rel="noopener noreferrer">DavidHDev / MaskedHeading</a> · <a href="https://reactbits.dev/text-animations/masked-heading" target="_blank" rel="noopener noreferrer">官方行为示例</a>（上游采用 MIT + Commons Clause）</p>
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

  const canvas = document.getElementById('mh-canvas');
  const ctx = canvas.getContext('2d');
  const maskCanvas = document.createElement('canvas');
  const mctx = maskCanvas.getContext('2d');

  const palettes = [
    { name: 'AURORA', colors: ['#52f2d8', '#3e8bff', '#9a6bff', '#ff6ec7', '#4de1ff', '#7cffb2'] },
    { name: 'SOLAR', colors: ['#ffe066', '#ff8e47', '#ff4d6d', '#c74bff', '#ffb84d', '#ffd6a5'] },
    { name: 'EMERALD', colors: ['#a7ff83', '#17d7a0', '#00b4d8', '#48bfe3', '#72efdd', '#56cfe1'] },
  ];
  const lines = [
    ['FLOW', 'THROUGH'],
    ['字里', '流光'],
  ];

  let palIdx = 0;
  let speed = 1.2;
  let revealStart = performance.now();
  let pointer = { x: 0.5, y: 0.5, active: false };

  function resize() {
    const r = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.round(r.width * dpr));
    const h = Math.max(200, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      maskCanvas.width = w;
      maskCanvas.height = h;
    }
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function drawFrame(now) {
    resize();
    const w = canvas.width;
    const h = canvas.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const t = reduced.matches ? 2.4 : (now / 1000) * speed;

    // 1. 离屏层绘制逐词揭示的字形遮罩
    mctx.clearRect(0, 0, w, h);
    const fontSize = Math.round(Math.min(w * 0.104, h * 0.255));
    mctx.font = \`900 \${fontSize}px Inter,"PingFang SC","Microsoft YaHei",sans-serif\`;
    mctx.textBaseline = 'middle';
    mctx.textAlign = 'left';

    const elapsed = (reduced.matches ? 10 : (now - revealStart) / 1000) + (IS_PREVIEW ? 1.5 : 0);
    const lineGap = fontSize * 1.24;
    const startY = h * 0.5 - lineGap * 0.48;
    let wordCounter = 0;

    for (let li = 0; li < lines.length; li++) {
      const words = lines[li];
      const gap = fontSize * 0.30;
      const widths = words.map((wd) => mctx.measureText(wd).width);
      const totalW = widths.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
      let curX = (w - totalW) * 0.5;
      const baseY = startY + li * lineGap;

      for (let wi = 0; wi < words.length; wi++) {
        const delay = wordCounter * 0.18;
        const p = Math.max(0, Math.min(1, (elapsed - delay) / 0.65));
        const e = easeOutCubic(p);
        const yOff = (1 - e) * fontSize * 0.52;
        mctx.save();
        mctx.beginPath();
        mctx.rect(0, baseY - fontSize * 0.66, w, fontSize * 1.32);
        mctx.clip();
        mctx.globalAlpha = e;
        mctx.fillStyle = '#ffffff';
        mctx.fillText(words[wi], curX, baseY + yOff);
        mctx.restore();
        curX += widths[wi] + gap;
        wordCounter++;
      }
    }

    // 2. 主画布绘制微弱底纹与柔和暗底
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0c111d';
    ctx.fillRect(0, 0, w, h);

    // 3. 先用 source-in 铺满底色渐变，再用 source-atop 叠加有机流光色斑（绝不破坏已有字形 alpha）
    mctx.save();
    mctx.globalCompositeOperation = 'source-in';
    const pal = palettes[palIdx].colors;
    const baseGrad = mctx.createLinearGradient(0, 0, w, h);
    baseGrad.addColorStop(0, pal[0]);
    baseGrad.addColorStop(0.5, pal[1]);
    baseGrad.addColorStop(1, pal[2]);
    mctx.fillStyle = baseGrad;
    mctx.fillRect(0, 0, w, h);

    mctx.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < pal.length; i++) {
      const ang = t * (0.72 + i * 0.15) + i * 1.15;
      let cx = w * (0.5 + 0.34 * Math.cos(ang));
      let cy = h * (0.5 + 0.30 * Math.sin(ang * 1.25));
      if (pointer.active && i < 2) {
        cx = cx * 0.55 + pointer.x * w * 0.45;
        cy = cy * 0.55 + pointer.y * h * 0.45;
      }
      const rad = Math.max(w, h) * (0.38 + 0.08 * Math.sin(t + i));
      const g = mctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, pal[i]);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      mctx.fillStyle = g;
      mctx.fillRect(0, 0, w, h);
    }
    mctx.restore();

    // 柔和外辉光叠加
    ctx.save();
    ctx.filter = \`blur(\${Math.round(16 * dpr)}px)\`;
    ctx.globalAlpha = 0.42;
    ctx.drawImage(maskCanvas, 0, 0);
    ctx.restore();

    ctx.drawImage(maskCanvas, 0, 0);
    setBadge(\`MESH · \${palettes[palIdx].name}\`);
  }

  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width;
    pointer.y = (e.clientY - r.top) / r.height;
    pointer.active = true;
  });
  stage.addEventListener('pointerleave', () => { pointer.active = false; });

  const btnReplay = document.getElementById('btn-replay');
  const btnPalette = document.getElementById('btn-palette');
  const rngSpeed = document.getElementById('rng-speed');
  const outSpeed = document.getElementById('out-speed');
  if (btnReplay) btnReplay.onclick = () => { revealStart = performance.now(); };
  if (btnPalette) btnPalette.onclick = () => { palIdx = (palIdx + 1) % palettes.length; drawFrame(performance.now()); };
  if (rngSpeed) rngSpeed.oninput = () => { speed = Number(rngSpeed.value) / 10; outSpeed.textContent = speed.toFixed(1) + '×'; };

  drawFrame(performance.now());
  if (!reduced.matches) {
    function loop(now) {
      if (IS_PREVIEW && now - revealStart > 4600) {
        revealStart = now;
        palIdx = (palIdx + 1) % palettes.length;
      }
      drawFrame(now);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
})();
<\/script>
</body>
</html>
`};export{e as default};