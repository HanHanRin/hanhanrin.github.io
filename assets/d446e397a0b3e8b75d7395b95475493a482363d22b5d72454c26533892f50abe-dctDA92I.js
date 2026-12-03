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
.stage{position:relative;height:clamp(286px,54vh,372px);overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:14px;background:linear-gradient(155deg, #f7f4ee 0%, #ebe5da 100%);user-select:none;-webkit-user-select:none;touch-action:none}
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
.overlay-label{position:absolute;left:15px;top:13px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.09em;text-transform:uppercase;color:#6f6557}
.overlay-value{position:absolute;right:15px;bottom:13px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#453b2e;background:rgba(255,253,249,.88);border:1px solid #d7cdbe;border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}
@media (max-width:520px){main{padding:11px 12px}.stage{height:270px}.controls label{margin-left:0}}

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
<main>
  <header>
    <div>
      <span class="eyebrow">CLUE LAB · FOLDTEXT · TEXT RESEARCH</span>
      <h1>折纸展开的逐行标题</h1>
    </div>
    <span class="status" id="status-pill">UNFOLD 100%</span>
  </header>
  <div class="stage" id="stage" data-preview="false">
    <span class="overlay-label">FOLD TEXT · 3D PAPER CREASE</span>
    
  <div class="ft-scene" id="ft-scene">
    <div class="ft-stack" id="ft-stack"></div>
  </div>
    <span class="overlay-value" id="readout">UNFOLD 100%</span>
  </div>
  <div class="controls" id="controls">
    <button type="button" id="btn-replay">重播展开</button>
    <button type="button" id="btn-dir">切换折向</button>
    <label>展开进度 <input type="range" id="rng-prog" min="0" max="100" value="100"><output id="out-prog">100%</output></label></div>
  <p class="help">拖动「展开进度」滑杆可随时前后折合与摊平；点击「重播展开」或「切换折向」比较向下翻与向上掀的效果。</p>
  <details class="credits">
    <summary>行为灵感与原创实现说明</summary>
    <p>本页为 particle dance 线索实验室的独立原生实现（MIT），仅参考 React Bits 公开行为描述与演示，未复制或移植上游组件。</p>
    <p>行为灵感：<a href="https://github.com/DavidHDev/react-bits/blob/a30a9da9b40a91c5672fc8cd77785719e8e5b1e6/src/content/TextAnimations/FoldText/FoldText.jsx" target="_blank" rel="noopener noreferrer">DavidHDev / FoldText</a> · <a href="https://reactbits.dev/text-animations/fold-text" target="_blank" rel="noopener noreferrer">官方行为示例</a>（上游采用 MIT + Commons Clause）</p>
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