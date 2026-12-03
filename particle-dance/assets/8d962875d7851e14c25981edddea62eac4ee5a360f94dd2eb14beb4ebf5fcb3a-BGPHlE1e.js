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
<title>折纸展开的逐行标题 · 线索实验室</title>
<style>
:root{color-scheme:light}
*{box-sizing:border-box}
html,body{margin:0;width:100%;height:100%;overflow:hidden;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(155deg, #f7f4ee 0%, #ebe5da 100%)}
.stage{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:linear-gradient(155deg, #f7f4ee 0%, #ebe5da 100%);user-select:none;-webkit-user-select:none}
.overlay-label{position:absolute;left:16px;top:14px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.1em;text-transform:uppercase;color:#6f6557}
.overlay-value{position:absolute;right:16px;bottom:14px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#453b2e;background:rgba(255,253,249,.88);border:1px solid #d7cdbe;border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}

.ft-scene{position:absolute;inset:0;display:grid;place-items:center;padding:24px;perspective:1100px}
.ft-stack{display:grid;gap:10px;width:min(540px,92%)}
.ft-strip{position:relative;perspective:900px}
.ft-panel{position:relative;padding:12px 22px;border-radius:10px;background:#fffdf9;border:1px solid #d9cfc1;box-shadow:0 12px 26px rgba(59,46,30,.08);transform-style:preserve-3d;will-change:transform,opacity;overflow:hidden}
.ft-panel::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(45,32,16,var(--shade,0)) 0%,rgba(45,32,16,0) 68%);pointer-events:none}
.ft-panel span{display:block;font:800 clamp(22px,4.4vw,38px)/1.18 Inter,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:-.03em;color:#1f2836}
.ft-panel em{font-style:normal;color:#2867c7}
.ft-crease{position:absolute;left:16px;right:16px;top:0;height:1px;background:rgba(120,98,70,.24)}
[data-preview="true"] .ft-stack{width:500px;gap:8px}
[data-preview="true"] .ft-panel{padding:11px 20px}
[data-preview="true"] .ft-panel span{font-size:32px}
</style>
</head>
<body>
<div class="stage" id="stage" data-preview="true">
  <span class="overlay-label">FOLD TEXT · 3D PAPER CREASE</span>
  
  <div class="ft-scene" id="ft-scene">
    <div class="ft-stack" id="ft-stack"></div>
  </div>
  <span class="overlay-value" id="readout">UNFOLD 100%</span>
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

  const stack = document.getElementById('ft-stack');
  const lines = [
    ['沿着折痕', '摊平文字'],
    ['FOLD TEXT', ' · 折纸舒展'],
    ['逐行入场的', '空间层次'],
  ];
  let flipFromBottom = false;
  let progress = 1;
  let animStart = performance.now();
  let playing = !reduced.matches;
  let panels = [];

  function build() {
    stack.replaceChildren();
    panels = lines.map(([a, b], idx) => {
      const strip = document.createElement('div');
      strip.className = 'ft-strip';
      const panel = document.createElement('div');
      panel.className = 'ft-panel';
      const crease = document.createElement('i');
      crease.className = 'ft-crease';
      const txt = document.createElement('span');
      txt.append(a);
      const em = document.createElement('em');
      em.textContent = b;
      txt.append(em);
      panel.append(crease, txt);
      strip.append(panel);
      stack.append(strip);
      return panel;
    });
    render(progress);
  }

  function easeOutBack(t) {
    const c1 = 1.15;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function render(p) {
    const sign = flipFromBottom ? 1 : -1;
    const origin = flipFromBottom ? '50% 100%' : '50% 0%';
    panels.forEach((panel, i) => {
      const start = i * 0.18;
      const local = Math.max(0, Math.min(1, (p - start) / (1 - 0.36)));
      const eased = easeOutBack(local);
      const angle = sign * (1 - eased) * 92;
      const shade = Math.max(0, (1 - local) * 0.42);
      panel.style.transformOrigin = origin;
      panel.style.transform = \`rotateX(\${angle.toFixed(2)}deg) translateY(\${((1 - local) * -8 * sign).toFixed(1)}px)\`;
      panel.style.opacity = String(Math.min(1, local * 1.9).toFixed(3));
      panel.style.setProperty('--shade', shade.toFixed(3));
    });
    const pct = Math.round(p * 100);
    setBadge(\`UNFOLD \${pct}% · \${flipFromBottom ? 'BOTTOM' : 'TOP'}\`);
    const rng = document.getElementById('rng-prog');
    const out = document.getElementById('out-prog');
    if (rng && document.activeElement !== rng) rng.value = String(pct);
    if (out) out.textContent = pct + '%';
  }

  const btnReplay = document.getElementById('btn-replay');
  const btnDir = document.getElementById('btn-dir');
  const rngProg = document.getElementById('rng-prog');

  if (btnReplay) {
    btnReplay.onclick = () => {
      playing = !reduced.matches;
      progress = reduced.matches ? 1 : 0;
      animStart = performance.now();
      render(progress);
    };
  }
  if (btnDir) {
    btnDir.onclick = () => {
      flipFromBottom = !flipFromBottom;
      if (!reduced.matches) {
        playing = true;
        animStart = performance.now();
        progress = 0;
      }
      render(progress);
    };
  }
  if (rngProg) {
    rngProg.oninput = () => {
      playing = false;
      progress = Number(rngProg.value) / 100;
      render(progress);
    };
  }

  build();
  if (!reduced.matches) {
    progress = IS_PREVIEW ? 0.74 : 0;
    animStart = performance.now() - (IS_PREVIEW ? 1100 : 0);
    function tick(now) {
      if (IS_PREVIEW) {
        // 4.2 秒循环：展开 → 停留 → 轻轻折起 → 再展开（初始相位停在三行阶梯折展态）
        const cycle = ((now - animStart) % 4200) / 4200;
        let p;
        if (cycle < 0.42) p = 0.2 + (cycle / 0.42) * 0.8;
        else if (cycle < 0.78) p = 1;
        else p = 1 - ((cycle - 0.78) / 0.22) * 0.8;
        render(Math.max(0.18, Math.min(1, p)));
      } else if (playing) {
        const elapsed = (now - animStart) / 1150;
        progress = Math.min(1, elapsed);
        render(progress);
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