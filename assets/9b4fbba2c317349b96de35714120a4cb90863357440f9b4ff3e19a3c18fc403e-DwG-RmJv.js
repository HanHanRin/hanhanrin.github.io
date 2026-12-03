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
<title>多道残影归位回声文字 · 线索实验室</title>
<style>
:root{color-scheme:dark}
*{box-sizing:border-box}
html,body{margin:0;width:100%;height:100%;overflow:hidden;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:radial-gradient(ellipse at 50% 42%, #1d3154 0%, #0e182c 68%, #09101f 100%)}
.stage{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(ellipse at 50% 42%, #1d3154 0%, #0e182c 68%, #09101f 100%);user-select:none;-webkit-user-select:none}
.overlay-label{position:absolute;left:16px;top:14px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.1em;text-transform:uppercase;color:#8ba7ca}
.overlay-value{position:absolute;right:16px;bottom:14px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#d9ecff;background:rgba(15,28,50,.78);border:1px solid rgba(116,158,214,.35);border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}

.ec-wrap{position:absolute;inset:0;display:grid;place-items:center}
.ec-layer{position:absolute;font:900 clamp(50px,10vw,98px)/1 Inter,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:-.035em;white-space:nowrap;will-change:transform,opacity;pointer-events:none}
.ec-layer.ghost{color:transparent;-webkit-text-stroke:1.8px var(--c)}
.ec-layer.main{color:#f4f9ff;text-shadow:0 10px 30px rgba(34,119,255,.32)}
[data-preview="true"] .ec-layer{font-size:80px}
</style>
</head>
<body>
<div class="stage" id="stage" data-preview="true">
  <span class="overlay-label">ECHO TEXT · GHOSTED TRAILS</span>
  <div class="ec-wrap" id="ec-wrap"></div>
  <span class="overlay-value" id="readout">ECHOES 8 · SETTLED</span>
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

  const wrap = document.getElementById('ec-wrap');
  const words = ['ECHO', '回声聚拢', 'RESONATE', '残影归位'];
  const palette = ['#ff7d5e', '#f5a65b', '#5fe0c6', '#46b8ff', '#5c8cff', '#8c7aff', '#c27dff', '#7fe7ff'];
  const GHOSTS = 8;
  let wordIdx = 0;
  let spread = 44;
  let pulse = 1.0;
  let pointerActive = false;
  let target = { x: 0, y: 0 };
  const trail = Array.from({ length: GHOSTS + 1 }, () => ({ x: 0, y: 0, s: 1 }));
  let layers = [];

  function build() {
    wrap.replaceChildren();
    layers = [];
    const word = words[wordIdx];
    for (let i = GHOSTS; i >= 0; i--) {
      const el = document.createElement('span');
      el.textContent = word;
      if (i === 0) {
        el.className = 'ec-layer main';
      } else {
        el.className = 'ec-layer ghost';
        el.style.setProperty('--c', palette[(i - 1) % palette.length]);
      }
      wrap.appendChild(el);
      layers[i] = el;
    }
  }

  function triggerPulse() {
    pulse = 1.0;
    setBadge('ECHOES 8 · RIPPLING');
  }

  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    target.x = ((e.clientX - r.left) / r.width - 0.5) * 160;
    target.y = ((e.clientY - r.top) / r.height - 0.5) * 95;
    pointerActive = true;
  });
  stage.addEventListener('pointerleave', () => {
    pointerActive = false;
    target.x = 0;
    target.y = 0;
  });
  stage.addEventListener('click', triggerPulse);

  const btnPulse = document.getElementById('btn-pulse');
  const btnWord = document.getElementById('btn-word');
  const rngSpread = document.getElementById('rng-spread');
  const outSpread = document.getElementById('out-spread');
  if (btnPulse) btnPulse.onclick = (e) => { e.stopPropagation(); triggerPulse(); };
  if (btnWord) btnWord.onclick = (e) => { e.stopPropagation(); wordIdx = (wordIdx + 1) % words.length; build(); triggerPulse(); };
  if (rngSpread) rngSpread.oninput = () => { spread = Number(rngSpread.value); outSpread.textContent = spread + 'px'; };

  build();

  function applyStatic() {
    for (let i = 0; i <= GHOSTS; i++) {
      const f = i / GHOSTS;
      const x = -f * spread * 1.15;
      const y = -f * spread * 0.52;
      layers[i].style.transform = \`translate(\${x.toFixed(1)}px, \${y.toFixed(1)}px) scale(\${(1 - f * 0.08).toFixed(3)})\`;
      layers[i].style.opacity = i === 0 ? '1' : String((0.72 * (1 - f * 0.72)).toFixed(2));
    }
    setBadge('ECHOES 8 · STATIC');
  }

  if (reduced.matches) {
    applyStatic();
  } else {
    let last = performance.now();
    let autoTimer = 0;
    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (IS_PREVIEW) {
        autoTimer += dt;
        const phase = (autoTimer % 3.2) / 3.2;
        if (phase < 0.04) pulse = 1.0;
        target.x = Math.sin(now * 0.0018) * 68;
        target.y = Math.cos(now * 0.0014) * 34;
      }
      pulse *= Math.exp(-2.1 * dt);
      const leadEase = 1 - Math.exp(-11 * dt);
      trail[0].x += (target.x - trail[0].x) * leadEase;
      trail[0].y += (target.y - trail[0].y) * leadEase;

      for (let i = 1; i <= GHOSTS; i++) {
        const follow = 1 - Math.exp(-(10.5 - i * 0.75) * dt);
        trail[i].x += (trail[i - 1].x - trail[i].x) * follow;
        trail[i].y += (trail[i - 1].y - trail[i].y) * follow;
      }

      for (let i = 0; i <= GHOSTS; i++) {
        const f = i / GHOSTS;
        const burstX = Math.sin(f * Math.PI * 1.4 + now * 0.004) * spread * 1.75 * pulse;
        const burstY = -f * spread * 1.35 * pulse;
        const x = trail[i].x + burstX;
        const y = trail[i].y + burstY;
        const sc = 1 + f * 0.09 * pulse;
        layers[i].style.transform = \`translate(\${x.toFixed(1)}px, \${y.toFixed(1)}px) scale(\${sc.toFixed(3)})\`;
        if (i > 0) {
          const dist = Math.hypot(x - trail[0].x, y - trail[0].y);
          const vis = Math.min(0.86, Math.max(0.14, dist / 90 + pulse * 0.55)) * (1 - f * 0.45);
          layers[i].style.opacity = vis.toFixed(2);
        }
      }
      if (!IS_PREVIEW) {
        setBadge(pulse > 0.08 || pointerActive ? \`ECHOES 8 · ACTIVE\` : 'ECHOES 8 · SETTLED');
      } else {
        setBadge(\`ECHOES 8 · \${Math.round((1 - pulse) * 100)}%\`);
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