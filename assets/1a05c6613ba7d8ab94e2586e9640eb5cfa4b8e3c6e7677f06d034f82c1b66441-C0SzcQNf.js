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
<title>指针化为虚线矢量的科技字标 · 线索实验室</title>
<style>
:root{color-scheme:dark}
*{box-sizing:border-box}
html,body{margin:0;width:100%;height:100%;overflow:hidden;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:radial-gradient(circle at 50% 50%, #102038 0%, #091322 72%, #060d18 100%)}
.stage{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(circle at 50% 50%, #102038 0%, #091322 72%, #060d18 100%);user-select:none;-webkit-user-select:none}
.overlay-label{position:absolute;left:16px;top:14px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.1em;text-transform:uppercase;color:#69a6d4}
.overlay-value{position:absolute;right:16px;bottom:14px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#7be3ff;background:rgba(8,22,40,.85);border:1px solid rgba(88,198,255,.35);border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}

.tt-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(76,184,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(76,184,255,.07) 1px,transparent 1px);background-size:28px 28px;pointer-events:none}
.tt-scan{position:absolute;top:0;bottom:0;width:2px;background:linear-gradient(180deg,transparent,#4fd8ff,transparent);box-shadow:0 0 16px #4fd8ff;opacity:0;pointer-events:none;transition:opacity .2s}
.tt-row{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:clamp(4px,1.2vw,12px);padding:20px}
.tt-char{position:relative;width:clamp(46px,9.2vw,84px);height:clamp(68px,13vw,116px);display:grid;place-items:center}
.tt-char svg{width:100%;height:100%;overflow:visible}
.tt-solid{font:900 84px/1 Inter,ui-sans-serif,sans-serif;fill:#ecf6ff}
.tt-dashed{font:900 84px/1 Inter,ui-sans-serif,sans-serif;fill:none;stroke:#4fe0ff;stroke-width:2.6;stroke-dasharray:6 5;opacity:0;filter:drop-shadow(0 0 6px rgba(79,224,255,.75))}
.tt-box{position:absolute;inset:2px -2px;border:1px dashed rgba(79,224,255,.62);border-radius:4px;opacity:0;pointer-events:none}
.tt-box i{position:absolute;width:6px;height:6px;background:#4fe0ff;border-radius:1px}
.tt-box i:nth-child(1){left:-3px;top:-3px}
.tt-box i:nth-child(2){right:-3px;top:-3px}
.tt-box i:nth-child(3){left:-3px;bottom:-3px}
.tt-box i:nth-child(4){right:-3px;bottom:-3px}
.tt-coord{position:absolute;top:-17px;left:0;font:600 9px ui-monospace,SFMono-Regular,monospace;color:#62d7ff;opacity:0;white-space:nowrap}
[data-preview="true"] .tt-char{width:70px;height:98px}
</style>
</head>
<body>
<div class="stage" id="stage" data-preview="true">
  <span class="overlay-label">TECH TEXT · VECTOR BLUEPRINT</span>
  
  <div class="tt-grid" aria-hidden="true"></div>
  <div class="tt-scan" id="tt-scan" aria-hidden="true"></div>
  <div class="tt-row" id="tt-row"></div>
  <span class="overlay-value" id="readout">MODE · PROXIMITY X-RAY</span>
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

  const row = document.getElementById('tt-row');
  const scan = document.getElementById('tt-scan');
  const words = ['TECHLAB', 'VECTOR', 'SYSTEM'];
  let wordIdx = 0;
  let radius = 130;
  let forceWire = false;
  let pointer = { x: -999, y: -999, active: false };
  let items = [];

  function build() {
    row.replaceChildren();
    const word = words[wordIdx];
    items = [...word].map((ch, idx) => {
      const box = document.createElement('div');
      box.className = 'tt-char';
      const frame = document.createElement('div');
      frame.className = 'tt-box';
      frame.innerHTML = '<i></i><i></i><i></i><i></i>';
      const coord = document.createElement('span');
      coord.className = 'tt-coord';
      coord.textContent = \`N0\${idx + 1}\`;

      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 84 108');
      const solid = document.createElementNS(svgNS, 'text');
      solid.setAttribute('class', 'tt-solid');
      solid.setAttribute('x', '42');
      solid.setAttribute('y', '60');
      solid.setAttribute('text-anchor', 'middle');
      solid.setAttribute('dominant-baseline', 'middle');
      solid.textContent = ch;

      const dashed = document.createElementNS(svgNS, 'text');
      dashed.setAttribute('class', 'tt-dashed');
      dashed.setAttribute('x', '42');
      dashed.setAttribute('y', '60');
      dashed.setAttribute('text-anchor', 'middle');
      dashed.setAttribute('dominant-baseline', 'middle');
      dashed.textContent = ch;

      svg.append(solid, dashed);
      box.append(frame, coord, svg);
      row.appendChild(box);
      return { box, frame, coord, solid, dashed, weight: 0 };
    });
  }

  function updateVisuals(now, px, py, active) {
    const sr = stage.getBoundingClientRect();
    let activeCount = 0;
    items.forEach((it, idx) => {
      let targetW = forceWire ? 1 : 0;
      if (!forceWire && active) {
        const cr = it.box.getBoundingClientRect();
        const cx = cr.left - sr.left + cr.width * 0.5;
        const cy = cr.top - sr.top + cr.height * 0.5;
        const dist = Math.hypot(px - cx, py - cy);
        targetW = Math.max(0, Math.min(1, 1 - dist / radius));
      }
      it.weight += (targetW - it.weight) * (reduced.matches ? 1 : 0.22);
      const w = it.weight;
      if (w > 0.25) activeCount++;
      it.solid.style.opacity = (1 - w * 0.92).toFixed(3);
      it.dashed.style.opacity = Math.min(1, w * 1.2).toFixed(3);
      it.dashed.style.strokeDashoffset = String((-now * 0.025 * (idx % 2 ? 1 : -1)).toFixed(1));
      it.frame.style.opacity = (w * 0.9).toFixed(3);
      it.coord.style.opacity = (w > 0.3 ? w : 0).toFixed(3);
      it.box.style.transform = \`translateY(\${(-w * 5).toFixed(1)}px)\`;
    });
    if (active && !forceWire) {
      scan.style.opacity = '0.75';
      scan.style.left = px.toFixed(1) + 'px';
      setBadge(\`X-RAY \${activeCount}/\${items.length} · X:\${Math.round(px)}\`);
    } else {
      scan.style.opacity = '0';
      setBadge(forceWire ? 'MODE · ALL WIREFRAME' : 'MODE · PROXIMITY X-RAY');
    }
  }

  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.active = true;
  });
  stage.addEventListener('pointerleave', () => { pointer.active = false; });

  const btnWire = document.getElementById('btn-wire');
  const btnWord = document.getElementById('btn-word');
  const rngRad = document.getElementById('rng-rad');
  const outRad = document.getElementById('out-rad');

  if (btnWire) {
    btnWire.onclick = () => {
      forceWire = !forceWire;
      btnWire.setAttribute('aria-pressed', String(forceWire));
      if (reduced.matches) updateVisuals(0, 0, 0, false);
    };
  }
  if (btnWord) {
    btnWord.onclick = () => {
      wordIdx = (wordIdx + 1) % words.length;
      build();
    };
  }
  if (rngRad) {
    rngRad.oninput = () => {
      radius = Number(rngRad.value);
      outRad.textContent = radius + 'px';
    };
  }

  build();
  if (reduced.matches) {
    const sr = stage.getBoundingClientRect();
    updateVisuals(0, sr.width * 0.52, sr.height * 0.5, true);
  } else {
    function loop(now) {
      const sr = stage.getBoundingClientRect();
      if (IS_PREVIEW || !pointer.active) {
        const sx = sr.width * (0.5 + 0.36 * Math.sin(now * 0.00125));
        const sy = sr.height * 0.5;
        updateVisuals(now, sx, sy, true);
      } else {
        updateVisuals(now, pointer.x, pointer.y, true);
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
})();
<\/script>
</body>
</html>
`};export{e as default};