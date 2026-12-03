var e={html:`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>飞书模块联动图</title>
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
  <h1>飞书模块联动图</h1>
  <p>切换场景或点选节点，查看信息如何从一个模块传到下一个模块。</p>
</header>
<figure class="orbit">
  <svg id="network" viewBox="0 0 640 505" aria-label="飞书模块和协作中枢">
    <defs>
      <radialGradient id="hub-color"><stop stop-color="#dfebff"/><stop offset="1" stop-color="#b5d0fe"/></radialGradient>
    </defs>
    <ellipse cx="320" cy="246" rx="230" ry="197" fill="none" stroke="#c4d8f1" stroke-dasharray="3 8"/>
    <g id="edges"></g>
    <circle cx="320" cy="246" r="87" fill="url(#hub-color)" stroke="#8eafe8"/>
    <circle cx="320" cy="246" r="68" fill="#ecf4ff" stroke="#cedef5"/>
    <path d="M294 222h52m-40-16l-14 16 14 16m28-32l14 16-14 16" fill="none" stroke="#5781c4" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
    <text x="320" y="270" text-anchor="middle" fill="#1f4a8b" font-size="24" font-weight="700">协作中枢</text>
    <g id="nodes"></g>
  </svg>
</figure>
<div class="controls">
  <button type="button" data-flow="0">会议纪要</button>
  <button type="button" data-flow="1">项目推进</button>
  <button type="button" data-flow="2">目标复盘</button>
  <p id="message" class="description" aria-live="polite" style="flex-basis:100%;margin:0"></p>
</div>
<script>
const ns = 'http://www.w3.org/2000/svg';
const center = [320, 246];
const modules = [
  ['妙记','M','#5a52ba'], ['消息','说','#3262c7'], ['日历','日','#a05216'],
  ['表格','表','#287345'], ['文档','文','#2869ac'], ['多维表格','多','#7349b7'],
  ['OKR','O','#3a65a3'], ['任务','任','#4360be'], ['项目','项','#7547a4']
];
const flows = [
  { nodes: [0,4,1], text: '妙记 → 文档 → 消息。将会议要点整理成协作文档，再同步给团队。' },
  { nodes: [8,7,2], text: '项目 → 任务 → 日历。把里程碑拆成任务，并联动到期提醒。' },
  { nodes: [6,5,3], text: 'OKR → 多维表格 → 表格。把目标进展汇总，再整理成对照视图。' }
];
function svg(tag, attrs, value) {
  const node = document.createElementNS(ns, tag);
  for (const [key, val] of Object.entries(attrs)) node.setAttribute(key, val);
  if (value !== undefined) node.textContent = value;
  return node;
}
const nodes = document.querySelector('#nodes');
const edges = document.querySelector('#edges');
const buttons = [...document.querySelectorAll('[data-flow]')];
const items = modules.map(([name, symbol, color], i) => {
  const angle = -Math.PI * .5 + i * Math.PI * 2 / modules.length;
  const x = center[0] + Math.cos(angle) * 231;
  const y = center[1] + Math.sin(angle) * 194;
  const path = svg('path', {d: 'M' + x + ' ' + y + 'L' + center.join(' '), pathLength: 100, class: 'edge'});
  edges.append(path);
  const node = svg('g', {
    transform: 'translate(' + x + ' ' + y + ')', class: 'node',
    role: 'button', tabindex: '0', 'aria-label': name
  });
  node.append(
    svg('rect', { x: -52, y: -39, width: 104, height: 78, rx: 15, class: 'tile' }),
    svg('circle', { cx: 0, cy: -11, r: 15.5, fill: color }),
    svg('text', { x: 0, y: -5, 'text-anchor': 'middle', 'font-size': 16, fill: 'white', 'font-weight': 700 }, symbol),
    svg('text', { x: 0, y: 26, 'text-anchor': 'middle', 'font-size': 18, fill: '#254165', 'font-weight': 650 }, name)
  );
  const pick = () => activate(flows.findIndex(flow => flow.nodes.includes(i)), i);
  node.addEventListener('click', pick);
  node.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pick(); }
  });
  nodes.append(node);
  return { node, path };
});
function activate(i, activeNode = -1) {
  const flow = flows[i];
  buttons.forEach((button, j) => button.setAttribute('aria-pressed', j === i));
  items.forEach(({node, path}, j) => {
    const order = flow.nodes.indexOf(j);
    node.classList.toggle('active', order >= 0);
    node.classList.toggle('selected', j === activeNode);
    path.classList.toggle('active', order >= 0);
    path.classList.toggle('outbound', order > 0);
    path.style.animationDelay = order * .37 + 's';
  });
  document.querySelector('#message').textContent = flow.text;
}
buttons.forEach((button, i) => button.addEventListener('click', () => activate(i)));
activate(0);
<\/script>
<style>
.orbit { width: min(100%, 635px); margin: auto; padding: 4px 7px 12px; }
.tile { fill: #f4f8ff; stroke: #d5e2f5; stroke-width: 1.2px; }
.node { cursor: pointer; outline: none; }
.node:hover .tile, .node:focus-visible .tile, .node.selected .tile { stroke: #275ccc; stroke-width: 3px; }
.node.active .tile { fill: #e5efff; stroke: #a0bdef; }
.node.selected .tile { stroke: #275ccc; }
.edge { fill: none; stroke: #d3e1f5; stroke-width: 2px; }
.edge.active { stroke: #3d77ef; stroke-width: 3.2px; stroke-dasharray: 9 91; animation: pulse-in 1.9s linear infinite; }
.edge.outbound { animation-name: pulse-out; }
@keyframes pulse-in { from { stroke-dashoffset: 12; } to { stroke-dashoffset: -88; } }
@keyframes pulse-out { from { stroke-dashoffset: -88; } to { stroke-dashoffset: 12; } }
@media (prefers-reduced-motion: reduce) { .edge.active { animation: none; stroke-dasharray: none; } }
</style>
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