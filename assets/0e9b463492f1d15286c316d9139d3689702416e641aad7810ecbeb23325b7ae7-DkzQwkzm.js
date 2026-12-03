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
<title>指针视差立体挤出文字 · 线索实验室</title>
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
.stage{position:relative;height:clamp(286px,54vh,372px);overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:14px;background:radial-gradient(circle at 50% 45%, #fafcff 0%, #e7eef7 72%, #d8e3f0 100%);user-select:none;-webkit-user-select:none;touch-action:none}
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
.overlay-label{position:absolute;left:15px;top:13px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.09em;text-transform:uppercase;color:#5c728c}
.overlay-value{position:absolute;right:15px;bottom:13px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#1f3b61;background:rgba(255,255,255,.88);border:1px solid #c9d7e7;border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}
@media (max-width:520px){main{padding:11px 12px}.stage{height:270px}.controls label{margin-left:0}}

.dt-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(38,76,128,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(38,76,128,.06) 1px,transparent 1px);background-size:32px 32px;pointer-events:none}
.dt-scene{position:absolute;inset:0;display:grid;place-items:center;perspective:900px}
.dt-stack{position:relative;transform-style:preserve-3d;will-change:transform}
.dt-layer{position:absolute;left:50%;top:50%;white-space:nowrap;font:900 clamp(54px,11vw,108px)/1 Inter,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:-.04em;transform:translate(-50%,-50%);pointer-events:none}
.dt-layer.top{position:relative;left:auto;top:auto;transform:none}
[data-preview="true"] .dt-layer{font-size:84px}
</style>
</head>
<body>
<main>
  <header>
    <div>
      <span class="eyebrow">CLUE LAB · DEPTHTEXT · TEXT RESEARCH</span>
      <h1>指针视差立体挤出文字</h1>
    </div>
    <span class="status" id="status-pill">DEPTH 14 · PARALLAX</span>
  </header>
  <div class="stage" id="stage" data-preview="false">
    <span class="overlay-label">DEPTH TEXT · LAYERED EXTRUSION</span>
    
  <div class="dt-grid" aria-hidden="true"></div>
  <div class="dt-scene" id="dt-scene">
    <div class="dt-stack" id="dt-stack"></div>
  </div>
    <span class="overlay-value" id="readout">DEPTH 14 · PARALLAX</span>
  </div>
  <div class="controls" id="controls">
    <button type="button" id="btn-word">切换词组</button>
    <button type="button" id="btn-theme">切换色阶</button>
    <button type="button" id="btn-reset">居中复位</button>
    <label>深度 <input type="range" id="rng-depth" min="6" max="30" value="18"><output id="out-depth">18px</output></label></div>
  <p class="help">在画布上移动指针改变立体纵深方向；滑动「挤出深度」调整层间距离，或点击切换配色与字词。</p>
  <details class="credits">
    <summary>行为灵感与原创实现说明</summary>
    <p>本页为 particle dance 线索实验室的独立原生实现（MIT），仅参考 React Bits 公开行为描述与演示，未复制或移植上游组件。</p>
    <p>行为灵感：<a href="https://github.com/DavidHDev/react-bits/blob/a30a9da9b40a91c5672fc8cd77785719e8e5b1e6/src/content/TextAnimations/DepthText/DepthText.jsx" target="_blank" rel="noopener noreferrer">DavidHDev / DepthText</a> · <a href="https://reactbits.dev/text-animations/depth-text" target="_blank" rel="noopener noreferrer">官方行为示例</a>（上游采用 MIT + Commons Clause）</p>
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

  const stack = document.getElementById('dt-stack');
  const words = ['DEPTH', '纵深视差', 'SOLID 3D', '立体字场'];
  const themes = [
    { name: 'COBALT', stops: ['#12223d', '#1e4282', '#2867c7', '#18a7a0', '#eef8ff'], topStroke: '#193560' },
    { name: 'SUNSET', stops: ['#331527', '#7b2847', '#c84b49', '#eb8f47', '#fff8ee'], topStroke: '#571e36' },
    { name: 'FOREST', stops: ['#102624', '#164c45', '#1b7b6e', '#58bc9c', '#f2fffb'], topStroke: '#133b36' },
  ];
  const LAYERS = 15;
  let wordIdx = 0;
  let themeIdx = 0;
  let depth = 18;
  let targetX = 0.55;
  let targetY = -0.35;
  let curX = targetX;
  let curY = targetY;
  let pointerInside = false;

  function hexToRgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mixColor(stops, t) {
    const seg = t * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(seg));
    const f = seg - i;
    const a = hexToRgb(stops[i]);
    const b = hexToRgb(stops[i + 1]);
    return \`rgb(\${Math.round(a[0] + (b[0] - a[0]) * f)},\${Math.round(a[1] + (b[1] - a[1]) * f)},\${Math.round(a[2] + (b[2] - a[2]) * f)})\`;
  }

  let nodes = [];
  function rebuild() {
    stack.replaceChildren();
    nodes = [];
    const text = words[wordIdx];
    const theme = themes[themeIdx];
    for (let i = 0; i < LAYERS; i++) {
      const span = document.createElement('span');
      const isTop = i === LAYERS - 1;
      span.className = 'dt-layer' + (isTop ? ' top' : '');
      span.textContent = text;
      const ratio = i / (LAYERS - 1);
      span.style.color = mixColor(theme.stops, ratio);
      if (isTop) {
        span.style.color = '#ffffff';
        span.style.textShadow = \`0 2px 10px rgba(18,34,61,.22), 0 0 1px \${theme.topStroke}\`;
      } else if (i === 0) {
        span.style.filter = 'blur(8px)';
        span.style.opacity = '0.28';
      }
      stack.appendChild(span);
      nodes.push(span);
    }
    render();
  }

  function render() {
    const ox = -curX * depth * 1.45;
    const oy = -curY * depth * 1.25;
    stack.style.transform = \`rotateX(\${(-curY * 14).toFixed(2)}deg) rotateY(\${(curX * 18).toFixed(2)}deg)\`;
    for (let i = 0; i < LAYERS; i++) {
      const d = (LAYERS - 1 - i) / (LAYERS - 1);
      const dx = ox * d;
      const dy = oy * d;
      if (i === LAYERS - 1) {
        nodes[i].style.transform = 'none';
      } else {
        nodes[i].style.transform = \`translate(calc(-50% + \${dx.toFixed(2)}px), calc(-50% + \${dy.toFixed(2)}px))\`;
      }
    }
    setBadge(\`\${themes[themeIdx].name} · \${Math.round(depth)}PX · (\${(curX * 100).toFixed(0)}, \${(curY * 100).toFixed(0)})\`);
  }

  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    targetX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    targetY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    pointerInside = true;
  });
  stage.addEventListener('pointerleave', () => {
    pointerInside = false;
  });

  const btnWord = document.getElementById('btn-word');
  const btnTheme = document.getElementById('btn-theme');
  const btnReset = document.getElementById('btn-reset');
  const rngDepth = document.getElementById('rng-depth');
  const outDepth = document.getElementById('out-depth');

  if (btnWord) btnWord.onclick = () => { wordIdx = (wordIdx + 1) % words.length; rebuild(); };
  if (btnTheme) btnTheme.onclick = () => { themeIdx = (themeIdx + 1) % themes.length; rebuild(); };
  if (btnReset) btnReset.onclick = () => { targetX = 0.55; targetY = -0.35; depth = 18; if (rngDepth) { rngDepth.value = '18'; outDepth.textContent = '18px'; } render(); };
  if (rngDepth) rngDepth.oninput = () => { depth = Number(rngDepth.value); outDepth.textContent = depth + 'px'; render(); };

  rebuild();
  if (!reduced.matches) {
    let last = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (IS_PREVIEW || !pointerInside) {
        targetX = Math.cos(now * 0.00125) * 0.78;
        targetY = Math.sin(now * 0.00095) * 0.62;
      }
      const ease = 1 - Math.exp(-9 * dt);
      curX += (targetX - curX) * ease;
      curY += (targetY - curY) * ease;
      render();
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
<\/script>
</body>
</html>
`};export{e as default};