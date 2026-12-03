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
<title>描边绘制后漫灌填色文字 · 线索实验室</title>
<style>
:root{color-scheme:light}
*{box-sizing:border-box}
html,body{margin:0;width:100%;height:100%;overflow:hidden;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(160deg, #fafcfe 0%, #eaf1f8 100%)}
.stage{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:linear-gradient(160deg, #fafcfe 0%, #eaf1f8 100%);user-select:none;-webkit-user-select:none}
.overlay-label{position:absolute;left:16px;top:14px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.1em;text-transform:uppercase;color:#5c7490}
.overlay-value{position:absolute;right:16px;bottom:14px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#1f4575;background:rgba(255,255,255,.9);border:1px solid #c9d9ea;border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}

.st-grid{position:absolute;inset:0;background-image:radial-gradient(rgba(36,75,126,.14) 1px,transparent 1px);background-size:24px 24px;pointer-events:none}
.st-svg{position:relative;z-index:2;width:100%;height:100%;display:block}
.st-word{font:900 132px/1 "Arial Black","Helvetica Neue",Arial,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:.03em}
.st-ghost{fill:none;stroke:rgba(36,75,126,.1);stroke-width:2;stroke-dasharray:4 6}
.st-fill{fill:url(#st-fill-grad)}
.st-outline{fill:none;stroke:#1a3d7c;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:620;stroke-dashoffset:0}
</style>
</head>
<body>
<div class="stage" id="stage" data-preview="true">
  <span class="overlay-label">STROKE TEXT · DRAW & FLOOD</span>
  
  <div class="st-grid" aria-hidden="true"></div>
  <svg class="st-svg" viewBox="0 0 800 320" aria-label="先描边再填色的矢量文字动画">
    <defs>
      <linearGradient id="st-fill-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1f4db8"/>
        <stop offset="55%" stop-color="#2867c7"/>
        <stop offset="100%" stop-color="#17a59d"/>
      </linearGradient>
      <clipPath id="st-wave-clip">
        <path id="st-wave-path" d="M0 320 L800 320 L800 320 L0 320 Z"/>
      </clipPath>
    </defs>
    <text id="st-ghost" class="st-word st-ghost" x="400" y="168" text-anchor="middle" dominant-baseline="middle">STROKE</text>
    <text id="st-fill" class="st-word st-fill" x="400" y="168" text-anchor="middle" dominant-baseline="middle" clip-path="url(#st-wave-clip)">STROKE</text>
    <text id="st-outline" class="st-word st-outline" x="400" y="168" text-anchor="middle" dominant-baseline="middle">STROKE</text>
  </svg>
  <span class="overlay-value" id="readout">STROKE 100% · FILLED</span>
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

  const ghostEl = document.getElementById('st-ghost');
  const fillEl = document.getElementById('st-fill');
  const outlineEl = document.getElementById('st-outline');
  const wavePath = document.getElementById('st-wave-path');
  const words = ['STROKE', '描边填色', 'CRAFT', '轮廓漫灌'];
  const DASH = 680;
  outlineEl.style.strokeDasharray = String(DASH);

  let wordIdx = 0;
  let progress = reduced.matches ? 1 : 0;
  let animStart = performance.now();
  let playing = !reduced.matches;

  function setWord(w) {
    ghostEl.textContent = w;
    fillEl.textContent = w;
    outlineEl.textContent = w;
    const isCn = /[\\u4e00-\\u9fa5]/.test(w);
    const sz = isCn ? '118px' : '132px';
    [ghostEl, fillEl, outlineEl].forEach((el) => { el.style.fontSize = sz; });
  }

  function render(p, phase = 0) {
    // 0 ~ 0.65: 描边从 0 到 100%
    const strokeP = Math.max(0, Math.min(1, p / 0.65));
    const easedStroke = 1 - Math.pow(1 - strokeP, 2.2);
    outlineEl.style.strokeDashoffset = (DASH * (1 - easedStroke)).toFixed(1);

    // 0.48 ~ 1.0: 波浪液面自下而上漫灌填色
    const fillP = Math.max(0, Math.min(1, (p - 0.48) / 0.52));
    const easedFill = fillP < 0.5 ? 2 * fillP * fillP : 1 - Math.pow(-2 * fillP + 2, 2) / 2;
    const topY = 258 - easedFill * 195;
    const amp = (1 - Math.abs(fillP - 0.5) * 2) * 14 * (fillP > 0 && fillP < 1 ? 1 : 0);
    let d = \`M 0 \${topY.toFixed(1)}\`;
    for (let x = 0; x <= 800; x += 40) {
      const y = topY + Math.sin(x * 0.018 + phase) * amp;
      d += \` L \${x} \${y.toFixed(1)}\`;
    }
    d += ' L 800 320 L 0 320 Z';
    wavePath.setAttribute('d', d);

    const strokePct = Math.round(strokeP * 100);
    const fillPct = Math.round(fillP * 100);
    setBadge(fillPct > 0 ? \`STROKE \${strokePct}% · FILL \${fillPct}%\` : \`DRAWING \${strokePct}%\`);

    const rng = document.getElementById('rng-prog');
    const out = document.getElementById('out-prog');
    if (rng && document.activeElement !== rng) rng.value = String(Math.round(p * 100));
    if (out) out.textContent = Math.round(p * 100) + '%';
  }

  const btnReplay = document.getElementById('btn-replay');
  const btnWord = document.getElementById('btn-word');
  const rngProg = document.getElementById('rng-prog');

  if (btnReplay) {
    btnReplay.onclick = () => {
      if (reduced.matches) return render(1, 0);
      progress = 0;
      playing = true;
      animStart = performance.now();
    };
  }
  if (btnWord) {
    btnWord.onclick = () => {
      wordIdx = (wordIdx + 1) % words.length;
      setWord(words[wordIdx]);
      if (!reduced.matches) {
        progress = 0;
        playing = true;
        animStart = performance.now();
      } else {
        render(1, 0);
      }
    };
  }
  if (rngProg) {
    rngProg.oninput = () => {
      playing = false;
      progress = Number(rngProg.value) / 100;
      render(progress, performance.now() * 0.005);
    };
  }

  setWord(words[0]);
  render(reduced.matches ? 1 : 0.72, 0);

  if (!reduced.matches) {
    animStart = performance.now() - (IS_PREVIEW ? 1100 : 0);
    function tick(now) {
      const wavePhase = now * 0.006;
      if (IS_PREVIEW) {
        const cycle = ((now - animStart) % 4400) / 4400;
        const p = cycle < 0.72 ? cycle / 0.72 : 1;
        render(p, wavePhase);
      } else if (playing) {
        progress = Math.min(1, (now - animStart) / 2100);
        render(progress, wavePhase);
        if (progress >= 1) playing = false;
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