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
:root{color-scheme:dark}
*{box-sizing:border-box}
html,body{margin:0;width:100%;height:100%;overflow:hidden;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:radial-gradient(circle at 50% 30%, #242933 0%, #14171d 75%, #0d0f14 100%)}
.stage{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(circle at 50% 30%, #242933 0%, #14171d 75%, #0d0f14 100%);user-select:none;-webkit-user-select:none}
.overlay-label{position:absolute;left:16px;top:14px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.1em;text-transform:uppercase;color:#8d98aa}
.overlay-value{position:absolute;right:16px;bottom:14px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#ffe082;background:rgba(26,30,38,.9);border:1px solid rgba(255,212,102,.32);border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}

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
<div class="stage" id="stage" data-preview="true">
  <span class="overlay-label">SPLIT FLAP · DEPARTURE BOARD</span>
  
  <div class="sf-frame">
    <div class="sf-bar"><span>GATE · LAB</span><span id="sf-sub">ON TIME</span></div>
    <div class="sf-board" id="sf-board" aria-live="polite"></div>
  </div>
  <span class="overlay-value" id="readout">BOARD · 01/04</span>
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