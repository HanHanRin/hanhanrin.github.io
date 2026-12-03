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
<title>机械翻页牌短语切换 · 线索实验室</title>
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
.stage{position:relative;height:clamp(286px,54vh,372px);overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:14px;background:radial-gradient(circle at 50% 30%, #242933 0%, #14171d 75%, #0d0f14 100%);user-select:none;-webkit-user-select:none;touch-action:none}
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
.overlay-label{position:absolute;left:15px;top:13px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.09em;text-transform:uppercase;color:#8d98aa}
.overlay-value{position:absolute;right:15px;bottom:13px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#ffe082;background:rgba(26,30,38,.9);border:1px solid rgba(255,212,102,.32);border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}
@media (max-width:520px){main{padding:11px 12px}.stage{height:270px}.controls label{margin-left:0}}

.sf-frame{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:22px}
.sf-bar{width:min(620px,94%);display:flex;justify-content:space-between;font:700 11px ui-monospace,SFMono-Regular,monospace;letter-spacing:.14em;color:#8c96a8;padding:0 4px}
#sf-sub{color:#ffcb57}
.sf-board{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:6px;width:min(620px,94%);padding:14px 12px;border-radius:12px;background:#0b0d12;border:1px solid #2b3240;box-shadow:inset 0 2px 12px rgba(0,0,0,.7),0 18px 36px rgba(0,0,0,.45)}
.sf-cell{position:relative;aspect-ratio:.68;perspective:260px;border-radius:5px;background:#191e27;box-shadow:0 2px 4px rgba(0,0,0,.55)}
.sf-half{position:absolute;left:0;right:0;height:50%;overflow:hidden;display:flex;justify-content:center;font:800 clamp(18px,3.6vw,34px)/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:#f5f7fa;background:#1d222c;border:1px solid #2e3545}
.sf-top{top:0;align-items:flex-end;border-radius:5px 5px 0 0;border-bottom:1px solid #090b0f;background:linear-gradient(180deg,#252c38,#1b2029)}
.sf-top span{transform:translateY(50%)}
.sf-bot{bottom:0;align-items:flex-start;border-radius:0 0 5px 5px;border-top:0;background:linear-gradient(180deg,#151922,#1f2531)}
.sf-bot span{transform:translateY(-50%)}
.sf-flap{position:absolute;left:0;right:0;top:0;height:50%;overflow:hidden;display:flex;justify-content:center;align-items:flex-end;font:800 clamp(18px,3.6vw,34px)/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:#ffe69b;background:linear-gradient(180deg,#2d3545,#1e2430);border:1px solid #3a4457;border-radius:5px 5px 0 0;transform-origin:50% 100%;backface-visibility:hidden;opacity:0;pointer-events:none}
.sf-flap span{transform:translateY(50%)}
.sf-cell.flipping .sf-flap{opacity:1;animation:sfDrop .11s ease-in forwards}
.sf-cell::after{content:'';position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:#07090d;z-index:4;box-shadow:0 1px 0 rgba(255,255,255,.06)}
@keyframes sfDrop{0%{transform:rotateX(0deg);filter:brightness(1.1)}100%{transform:rotateX(-92deg);filter:brightness(.35)}}
[data-preview="true"] .sf-board{width:576px;gap:5px;padding:12px 10px}
[data-preview="true"] .sf-half,[data-preview="true"] .sf-flap{font-size:30px}
</style>
</head>
<body>
<main>
  <header>
    <div>
      <span class="eyebrow">CLUE LAB · SPLITFLAPTEXT · TEXT RESEARCH</span>
      <h1>机械翻页牌短语切换</h1>
    </div>
    <span class="status" id="status-pill">BOARD · 01/04</span>
  </header>
  <div class="stage" id="stage" data-preview="false">
    <span class="overlay-label">SPLIT FLAP · DEPARTURE BOARD</span>
    
  <div class="sf-frame">
    <div class="sf-bar"><span>GATE · LAB</span><span id="sf-sub">ON TIME</span></div>
    <div class="sf-board" id="sf-board" aria-live="polite"></div>
  </div>
    <span class="overlay-value" id="readout">BOARD · 01/04</span>
  </div>
  <div class="controls" id="controls">
    <button type="button" id="btn-next">下一组短语</button>
    <input type="text" id="inp-custom" maxlength="12" placeholder="自定义短语…" aria-label="自定义翻页短语">
    <button type="button" id="btn-apply">翻牌显示</button></div>
  <p class="help">点击「下一组短语」体验连续机械翻页；也可在文本框中输入最多 12 个英文字母或数字后按「翻牌显示」。</p>
  <details class="credits">
    <summary>行为灵感与原创实现说明</summary>
    <p>本页为 particle dance 线索实验室的独立原生实现（MIT），仅参考 React Bits 公开行为描述与演示，未复制或移植上游组件。</p>
    <p>行为灵感：<a href="https://github.com/DavidHDev/react-bits/blob/a30a9da9b40a91c5672fc8cd77785719e8e5b1e6/src/content/TextAnimations/SplitFlapText/SplitFlapText.jsx" target="_blank" rel="noopener noreferrer">DavidHDev / SplitFlapText</a> · <a href="https://reactbits.dev/text-animations/split-flap-text" target="_blank" rel="noopener noreferrer">官方行为示例</a>（上游采用 MIT + Commons Clause）</p>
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

  const board = document.getElementById('sf-board');
  const subEl = document.getElementById('sf-sub');
  const ALPHABET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-:.';
  const SLOTS = 12;
  const presets = [
    { text: 'PARTICLE LAB', sub: 'BOARDING' },
    { text: 'SPLIT FLAP  ', sub: 'DEPARTURE 09' },
    { text: 'MOTION STUDY', sub: 'ON TIME' },
    { text: 'REACT BITS  ', sub: 'READY' },
  ];

  let presetIdx = 0;
  let currentChars = Array(SLOTS).fill(' ');
  const timers = [];

  const cells = Array.from({ length: SLOTS }, () => {
    const cell = document.createElement('div');
    cell.className = 'sf-cell';
    const top = document.createElement('div');
    top.className = 'sf-half sf-top';
    const topSpan = document.createElement('span');
    top.appendChild(topSpan);
    const bot = document.createElement('div');
    bot.className = 'sf-half sf-bot';
    const botSpan = document.createElement('span');
    bot.appendChild(botSpan);
    const flap = document.createElement('div');
    flap.className = 'sf-flap';
    const flapSpan = document.createElement('span');
    flap.appendChild(flapSpan);
    cell.append(top, bot, flap);
    board.appendChild(cell);
    return { cell, topSpan, botSpan, flapSpan };
  });

  function setSlotImmediate(i, ch) {
    currentChars[i] = ch;
    cells[i].topSpan.textContent = ch;
    cells[i].botSpan.textContent = ch;
    cells[i].flapSpan.textContent = ch;
  }

  function flipTo(rawText, subLabel = 'CUSTOM') {
    while (timers.length) clearTimeout(timers.pop());
    const clean = rawText.toUpperCase().replace(/[^A-Z0-9\\-:. ]/g, ' ').padEnd(SLOTS, ' ').slice(0, SLOTS);
    if (subEl) subEl.textContent = subLabel;

    if (reduced.matches) {
      for (let i = 0; i < SLOTS; i++) setSlotImmediate(i, clean[i]);
      return;
    }

    for (let i = 0; i < SLOTS; i++) {
      const targetCh = clean[i];
      const startCh = currentChars[i];
      if (targetCh === startCh) continue;
      const startIdx = Math.max(0, ALPHABET.indexOf(startCh));
      const targetIdx = Math.max(0, ALPHABET.indexOf(targetCh));
      const rawSteps = (targetIdx - startIdx + ALPHABET.length) % ALPHABET.length;
      const steps = Math.min(rawSteps, 7) + (rawSteps > 7 ? 3 : 0);

      for (let s = 1; s <= steps; s++) {
        const delay = i * 48 + s * 68;
        const ch = s === steps ? targetCh : ALPHABET[(startIdx + s * 2) % ALPHABET.length];
        const prev = s === 1 ? startCh : ALPHABET[(startIdx + (s - 1) * 2) % ALPHABET.length];
        timers.push(setTimeout(() => {
          const c = cells[i];
          c.flapSpan.textContent = prev;
          c.topSpan.textContent = ch;
          c.cell.classList.remove('flipping');
          void c.cell.offsetWidth;
          c.cell.classList.add('flipping');
          timers.push(setTimeout(() => {
            c.botSpan.textContent = ch;
            c.cell.classList.remove('flipping');
            currentChars[i] = ch;
          }, 58));
        }, delay));
      }
    }
  }

  function showPreset(idx) {
    presetIdx = idx % presets.length;
    const item = presets[presetIdx];
    setBadge(\`BOARD · 0\${presetIdx + 1}/0\${presets.length}\`);
    flipTo(item.text, item.sub);
  }

  const btnNext = document.getElementById('btn-next');
  const inpCustom = document.getElementById('inp-custom');
  const btnApply = document.getElementById('btn-apply');

  if (btnNext) btnNext.onclick = () => showPreset(presetIdx + 1);
  if (btnApply) {
    btnApply.onclick = () => {
      const val = inpCustom.value.trim();
      if (!val) return showPreset(presetIdx + 1);
      setBadge('BOARD · CUSTOM');
      flipTo(val, 'LIVE INPUT');
    };
  }
  if (inpCustom) {
    inpCustom.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') btnApply?.click();
    });
  }

  // 初始立即可见第一组短语，然后触发一次清爽翻牌或轮播
  const initText = presets[0].text;
  for (let i = 0; i < SLOTS; i++) setSlotImmediate(i, initText[i]);
  setBadge('BOARD · 01/04');

  if (!reduced.matches) {
    if (IS_PREVIEW) {
      setTimeout(() => showPreset(1), 650);
      setInterval(() => showPreset(presetIdx + 1), 3200);
    } else {
      setTimeout(() => {
        for (let i = 0; i < SLOTS; i++) setSlotImmediate(i, ' ');
        showPreset(0);
      }, 120);
    }
  }
})();
<\/script>
</body>
</html>
`};export{e as default};