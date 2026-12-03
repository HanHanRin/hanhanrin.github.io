var e={html:`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>短板决定水位</title>
<style>
* { box-sizing: border-box; }
:root { font-family: system-ui, "PingFang SC", "Microsoft YaHei", sans-serif; color: #17283f; background: #edf3f9; color-scheme: light; }
body { min-width: 300px; margin: 0; padding: clamp(12px, 3.5vw, 36px); }
main { max-width: 870px; margin: auto; border: 1px solid #d5e2f1; border-radius: 24px; overflow: hidden; background: #fff; box-shadow: 0 15px 50px #19396110; }
header { padding: clamp(18px, 4vw, 34px) clamp(19px, 5vw, 44px) 0; }
h1 { margin: 0; font-size: clamp(24px, 4vw, 35px); letter-spacing: -.04em; line-height: 1.22; }
header p, .description { color: #516785; margin: 8px 0 0; line-height: 1.5; font-size: clamp(13px, 2vw, 16px); }
figure { margin: 0; }
svg, canvas { display: block; width: 100%; height: auto; }
.controls { display: flex; flex-wrap: wrap; gap: 9px; padding: 0 clamp(19px, 5vw, 44px) clamp(18px, 4vw, 30px); align-items: center; }
button { background: #eff5ff; color: #204577; border: 1px solid #c9dbf0; border-radius: 999px; padding: 8px 13px; font-family: inherit; font-size: 13px; font-weight: 650; cursor: pointer; }
button:hover { background: #dceaff; }
button[aria-pressed="true"] { background: #2259cd; color: white; border-color: #2259cd; }
button:focus-visible, [tabindex]:focus-visible, input:focus-visible { outline: 3px solid #de8128; outline-offset: 3px; }
.plot { padding: 10px clamp(4px, 3vw, 24px); }
@media (max-width: 470px) { main { border-radius: 18px; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }
</style>
</head>
<body>
<main>
<header>
  <h1>短板决定水位</h1>
  <p>切换三种状态，看单点加速和补齐短板怎样影响整体水位。</p>
</header>
<figure class="plot">
  <svg viewBox="0 0 700 323" role="img" aria-labelledby="barrel-title barrel-desc">
    <title id="barrel-title">交互木桶</title>
    <desc id="barrel-desc">六块木板的最低上沿限制水位。</desc>
    <defs>
      <linearGradient id="wood" x2="0" y2="1"><stop stop-color="#f2cd98"/><stop offset="1" stop-color="#bb895b"/></linearGradient>
      <linearGradient id="water-fill" x2="0" y2="1"><stop stop-color="#48a8f0" stop-opacity=".80"/><stop offset="1" stop-color="#5365e0" stop-opacity=".72"/></linearGradient>
    </defs>
    <ellipse cx="323" cy="265" rx="216" ry="18" fill="#edf3fb"/>
    <g id="boards"></g>
    <path id="water" fill="url(#water-fill)"/>
    <path id="wave" fill="none" stroke="#8bd5ff" stroke-width="3"/>
    <path d="M126 210Q323 232 520 210" fill="none" stroke="#60738b" stroke-width="7" opacity=".67"/>
    <path d="M126 252Q323 282 520 252" fill="none" stroke="#9a6e4f" stroke-width="6"/>
    <g id="labels" fill="#3f5674" font-size="19" text-anchor="middle"></g>
    <g id="level" fill="#2259cd" font-weight="700" font-size="19"><path d="M518 0h23" stroke="#337ae5" stroke-dasharray="3 5"/><text x="547" y="6"></text></g>
  </svg>
</figure>
<div class="controls" aria-label="木桶演示状态">
  <button type="button" data-step="0">原有流程</button>
  <button type="button" data-step="1">单点加速</button>
  <button type="button" data-step="2">补齐短板</button>
  <button type="button" id="play">播放演示</button>
  <p id="message" class="description" aria-live="polite" style="flex-basis:100%;margin:0"></p>
</div>
<script>
const ns = 'http://www.w3.org/2000/svg';
const boardGroup = document.querySelector('#boards');
const labels = document.querySelector('#labels');
const states = [[156,132,172,94,150,137], [190,172,194,94,180,151], [190,172,194,162,180,151]];
const messages = ['整体能力由协作短板限制。','其他环节加速后，短板依旧，水位持平。','补齐协作后，水位升至新的最短板。'];
const names = ['需求','资料','方案','协作','交付','跟踪'];
const buttons = [...document.querySelectorAll('[data-step]')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const bottom = 251;
const left = 132;
const pitch = 65;
const boards = names.map((name, index) => {
  const x = left + index * pitch;
  const board = document.createElementNS(ns, 'rect');
  board.setAttribute('x', x);
  board.setAttribute('width', 56);
  board.setAttribute('rx', 7);
  board.setAttribute('fill', index === 3 ? '#e8a76b' : 'url(#wood)');
  boardGroup.append(board);
  const label = document.createElementNS(ns, 'text');
  label.setAttribute('x', x + 28);
  label.setAttribute('y', 303);
  label.textContent = name;
  labels.append(label);
  return board;
});
let heights = states[0].slice();
let frame = 0;
let timers = [];

function render(time = 0) {
  const min = Math.min(...heights);
  const level = bottom - min + 3;
  boards.forEach((board, i) => {
    board.setAttribute('height', heights[i]);
    board.setAttribute('y', bottom - heights[i]);
  });
  const right = left + 5 * pitch + 56;
  const points = Array.from({length: 32}, (_, i) => {
    const x = left + (right - left) * i / 31;
    return [x, level + Math.min(3, time * .05) * Math.sin(i * .72 + time * .07)].join(' ');
  });
  const surface = 'M' + points.join(' L');
  document.querySelector('#wave').setAttribute('d', surface);
  document.querySelector('#water').setAttribute('d', surface + ' L' + right + ' ' + bottom + ' H' + left + 'Z');
  document.querySelector('#level').setAttribute('transform', 'translate(0 ' + level + ')');
}

function choose(i) {
  cancelAnimationFrame(frame);
  buttons.forEach((button, index) => button.setAttribute('aria-pressed', i === index));
  document.querySelector('#message').textContent = messages[i];
  document.querySelector('#level text').textContent = i === 2 ? '水位上升' : '水位受限';
  const target = states[i];
  if (motion.matches) { heights = target.slice(); render(); return; }
  const from = heights.slice();
  const started = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - started) / 540);
    const ease = 1 - (1 - t) ** 3;
    heights = target.map((height, j) => from[j] + (height - from[j]) * ease);
    render(t === 1 ? 0 : now - started);
    if (t < 1) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}

function stopSequence() {
  timers.forEach(clearTimeout);
  timers = [];
}
buttons.forEach((button, i) => button.addEventListener('click', () => { stopSequence(); choose(i); }));
document.querySelector('#play').addEventListener('click', () => {
  stopSequence();
  choose(0);
  timers = [setTimeout(() => choose(1), 1100), setTimeout(() => choose(2), 2450)];
});
render();
document.querySelector('#play').click();
<\/script>
</main>
<style>
html,body{width:100%;height:100%;min-width:0;margin:0;padding:0}
main{display:grid;place-items:center;min-height:100%;border:0;border-radius:0;box-shadow:none}
header,.controls{display:none}
.plot{width:min(600px,100%);padding:0 10px}
.orbit{width:min(477px,100%);padding:0}
</style></body>
</html>
`};export{e as default};