var e={html:`<!doctype html>
<!-- 拖动节点时贴边转向的连线。本页以原生 Web API 独立复现，上游项目为 xyflow 团队 / webkid GmbH。
     源码 https://github.com/xyflow/xyflow/blob/29ab9e001c2ba320c9d84b00c729c745132d9145/examples/react/src/examples/FloatingEdges/utils.ts
     公开示例 https://reactflow.dev/examples/edges/floating-edges
     上游 MIT 许可 https://github.com/xyflow/xyflow/blob/29ab9e001c2ba320c9d84b00c729c745132d9145/LICENSE -->
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>跟随节点移动的贴边连线</title>
<style>
* { box-sizing: border-box }
:root { color: #33271c; background: #f1eadb; font-family: Inter, "PingFang SC", sans-serif; color-scheme: light }
body { margin: 0; min-height: 100svh; display: grid; place-items: center; padding: clamp(14px, 4vw, 40px) }
main { width: min(100%, 584px) }
header { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin-bottom: 12px }
h1 { margin: 0; letter-spacing: -.045em; font-size: clamp(21px, 4.4vw, 31px) }
output { font-size: 12px; color: #795334; white-space: nowrap }
svg#diagram { display: block; width: 100%; background: #faf5e8; border: 1px solid #ad9b7e; border-radius: 9px }
svg text { font: 600 21px Inter, "PingFang SC", sans-serif; text-anchor: middle; pointer-events: none; user-select: none }
#source { touch-action: none; cursor: grab; outline: none }#source:active { cursor: grabbing }#source:focus-visible rect { stroke: #1c4b7b; stroke-width: 4 }
footer { display: flex; gap: 7px; align-items: center; flex-wrap: wrap; margin-top: 11px }
button { border: 1px solid #a49277; background: #fff9ea; font: inherit; font-size: 13px; color: inherit; border-radius: 6px; padding: 6px 13px; min-height: 35px; cursor: pointer }
button:focus-visible { outline: 3px solid #84603e; outline-offset: 2px }small { color: #6c604f; font-size: 12px }
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
#diagram{width:100%;height:100vh;border:0!important;border-radius:0!important}</style></head><body><main>
<header><h1>可移动接线端</h1><output id="readout" aria-live="polite">接入左边</output></header>
<svg id="diagram" viewBox="0 0 480 228" role="group" aria-label="拖动输入端，连线随位置沿主机边缘滑动">
<defs><pattern id="squares" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#dfd3bd" stroke-width=".8"/></pattern></defs>
<rect width="480" height="228" fill="url(#squares)"/>
<path id="link" fill="none" stroke="#bc5c36" stroke-width="3.5"/>
<g transform="translate(240 137)"><rect x="-51" y="-24" width="102" height="48" rx="4" fill="#463726" stroke="#32271e"/><text y="7" fill="#fff4db">主机</text></g>
<g id="source" tabindex="0" role="button" aria-label="移动输入端，可用方向键移动，回车切换位置"><rect x="-51" y="-24" width="102" height="48" rx="4" fill="#ed986b" stroke="#795337" stroke-width="1.5"/><text y="7" fill="#432c20">输入端</text></g>
<g fill="#fff7e6" stroke="#ae4b2b" stroke-width="2.2" pointer-events="none"><circle id="port-a" r="4"/><circle id="port-b" r="4"/></g>
</svg><footer><button data-pos="left">左侧</button><button data-pos="above">上方</button><button data-pos="right">右侧</button><small>也可拖动输入端</small></footer>
</main><script>
const svg = document.querySelector('#diagram');
const movable = document.querySelector('#source');
const slots = { left: [78, 122], above: [240, 34], right: [402, 122] };
const center = { x: 240, y: 137 }, half = { x: 51, y: 24 };
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let position = { x: 78, y: 122 }, capture = null, frame = 0, preset = 'left';
function port(from, toward) {
  const dx = toward.x - from.x, dy = toward.y - from.y;
  const k = 1 / Math.max(Math.abs(dx) / half.x, Math.abs(dy) / half.y, .0001);
  const nx = Math.abs(dx) / half.x >= Math.abs(dy) / half.y ? Math.sign(dx) || 1 : 0;
  const ny = nx ? 0 : Math.sign(dy) || 1;
  return { x: from.x + dx * k, y: from.y + dy * k, nx, ny };
}
function placeCircle(id, p) { const el = document.getElementById(id); el.setAttribute('cx', p.x); el.setAttribute('cy', p.y); }
function draw(x, y) {
  position = { x: Math.max(54, Math.min(426, x)), y: Math.max(28, Math.min(200, y)) };
  movable.setAttribute('transform', \`translate(\${position.x} \${position.y})\`);
  const a = port(position, center), b = port(center, position);
  const length = Math.min(76, Math.hypot(b.x - a.x, b.y - a.y) * .5);
  const overlaps = Math.abs(position.x - center.x) < 2*half.x && Math.abs(position.y - center.y) < 2*half.y;
  const edge = document.querySelector('#link');
  edge.setAttribute('d', \`M\${a.x} \${a.y}C\${a.x + a.nx*length} \${a.y + a.ny*length} \${b.x + b.nx*length} \${b.y + b.ny*length} \${b.x} \${b.y}\`);
  const side = overlaps ? '节点重叠' : '接入' + (b.nx < 0 ? '左边' : b.nx > 0 ? '右边' : b.ny < 0 ? '上边' : '下边');
  const readout = document.querySelector('#readout'); if (side !== readout.textContent) readout.textContent = side;
  for (const id of ['link','port-a','port-b']) document.getElementById(id).style.visibility = overlaps ? 'hidden' : 'visible';
  placeCircle('port-a', a); placeCircle('port-b', b);
}
function go(key) {
  cancelAnimationFrame(frame); preset = key;
  const [tx, ty] = slots[key], start = {...position}, time = performance.now();
  if (reduced.matches) { draw(tx, ty); return; }
  function tick(now) {
    const t = Math.min(1, (now-time)/380), f = t*t*(3-2*t);
    draw(start.x+(tx-start.x)*f, start.y+(ty-start.y)*f);
    if (t<1) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}
function local(event) { return new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse()); }
movable.addEventListener('pointerdown', event => {
  if (capture || event.button !== 0) return;
  cancelAnimationFrame(frame); const point = local(event);
  capture = {id: event.pointerId, x: position.x - point.x, y: position.y - point.y};
  movable.setPointerCapture(event.pointerId);
});
movable.addEventListener('pointermove', event => {
  if (capture?.id !== event.pointerId) return;
  const point = local(event); draw(point.x + capture.x, point.y + capture.y);
});
for (const end of ['pointerup','pointercancel','lostpointercapture']) movable.addEventListener(end, event => { if (capture?.id === event.pointerId) capture = null; });
movable.addEventListener('keydown', event => {
  const dirs = { ArrowLeft: [-12,0], ArrowRight: [12,0], ArrowUp: [0,-12], ArrowDown:[0,12] };
  if (dirs[event.key]) { event.preventDefault(); cancelAnimationFrame(frame); const [dx,dy] = dirs[event.key]; draw(position.x+dx,position.y+dy); }
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); const order = Object.keys(slots); go(order[(order.indexOf(preset)+1)%order.length]); }
});
for (const button of document.querySelectorAll('[data-pos]')) button.addEventListener('click', () => go(button.dataset.pos));
reduced.addEventListener('change', () => { if (reduced.matches) { cancelAnimationFrame(frame); draw(position.x, position.y); } });
draw(position.x, position.y);
<\/script><script data-gallery-playback>
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const click=s=>$(s)?.click();
async function sweep(draw,ms){return new Promise(resolve=>{const start=performance.now();function frame(now){const t=Math.min(1,(now-start)/ms);draw(t*t*(3-2*t));document.documentElement.dataset.demoProgress=t.toFixed(2);if(t<1)requestAnimationFrame(frame);else resolve()}requestAnimationFrame(frame)})}
async function run(){

document.documentElement.dataset.galleryReady='true';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
await wait(180);
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);for(const side of ['above','right','left']){click('[data-pos='+side+']');await wait(1200)}}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};