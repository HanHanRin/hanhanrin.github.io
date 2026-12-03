var e={html:`<!doctype html>
<!-- 越界拖拽的弹性回收。本页以原生 Web API 独立复现，上游项目为 Matt Perry / Motion。
     源码 https://github.com/motiondivision/motion/blob/3f6e5d54ea97b0e11e31fccbdb1cc54bc2ba352b/packages/motion-dom/src/gestures/drag/utils/constraints.ts
     公开示例 https://motion.dev/examples/react-drag-constraints
     上游 MIT 许可 https://github.com/motiondivision/motion/blob/3f6e5d54ea97b0e11e31fccbdb1cc54bc2ba352b/LICENSE.md -->
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>越界拖拽与回弹</title>
<style>
* { box-sizing: border-box }
:root { font-family: Inter, "PingFang SC", sans-serif; color: #163b32; background: #dcebe4; color-scheme: light }
body { display: grid; place-items: center; margin: 0; min-height: 100svh; padding: clamp(15px, 4vw, 40px) }
main { width: min(100%, 576px) }
h1 { margin: 0; font-size: clamp(21px, 4.5vw, 31px); letter-spacing: -.045em }
header { display: flex; align-items: baseline; gap: 10px; justify-content: space-between; margin-bottom: 12px }
output { font: 12px/1.4 ui-monospace, monospace; white-space: nowrap }
.board { position: relative; overflow: hidden; height: clamp(160px, 33vmin, 240px); border: 1px solid #6b8f83; border-radius: 11px; background-color: #eff6ef; background-image: radial-gradient(circle, #a2c1af 1px, transparent 1.2px); background-size: 16px 16px; }
.limits { position: absolute; inset: 16% 13%; border: 1px dashed #46755f; border-radius: 4px; pointer-events: none }
.limits::before, .limits::after { content: ''; position: absolute; left: 50%; top: 50%; background: #6e9380; transform: translate(-50%,-50%) }
.limits::before { width: 14px; height: 1px }.limits::after { height: 14px; width: 1px }
#block { position: absolute; left: 50%; top: 50%; margin: -23px; width: 46px; height: 46px; padding: 0; display: grid; place-items: center; background: #eb794c; border: 1.5px solid #543623; color: #493325; border-radius: 11px; cursor: grab; box-shadow: 0 4px 0 #774a2e3a; touch-action: none; user-select: none }
#block[data-dragging=true] { cursor: grabbing; box-shadow: 0 6px 9px #3e594733 }
#block svg { width: 27px; height: 27px }
.controls { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 12px }
.controls button { border: 1px solid #7e9a89; border-radius: 6px; min-height: 36px; background: #eff6ed; color: #173a2c; font: inherit; font-size: 13px; padding: 6px 12px; cursor: pointer }
.controls button:first-child { background: #244b3b; color: #f0faee; border-color: #244b3b }
button:focus-visible { outline: 3px solid #22775d; outline-offset: 3px }
small { font-size: 12px; color: #465d50 }
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.board{height:100vh!important;border:0!important;border-radius:0!important}</style></head><body><main>
<header><h1>弹性限位台</h1><output id="readout">X 0 / Y 0</output></header>
<div class="board" id="board"><div class="limits" id="limits"></div>
<button id="block" aria-label="拖动滑块，可用方向键移动" data-dragging="false"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 11V4h7m10 0h7v7m0 10v7h-7m-10 0H4v-7"/><circle cx="16" cy="16" r="3"/></svg></button>
</div><div class="controls"><button id="tug">试拉右边界</button><button id="home">归中</button><small>在虚线内拖动滑块</small></div>
</main><script>
const block = document.querySelector('#block');
const limits = document.querySelector('#limits');
const readout = document.querySelector('#readout');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let x = 0, y = 0, frame = 0, hold = 0, pointer = null;
const clamp = (v, size) => Math.max(-size, Math.min(v, size));
function bounds() { return { x: (limits.offsetWidth - block.offsetWidth) / 2, y: (limits.offsetHeight - block.offsetHeight) / 2 }; }
function elastic(value, size) { const edge = clamp(value, size); return edge + .2 * (value - edge); }
function draw(nextX, nextY) {
  x = nextX; y = nextY; block.style.transform = \`translate(\${x}px,\${y}px)\`;
  readout.textContent = \`X \${Math.round(x)} / Y \${Math.round(y)}\`;
}
function stop() { cancelAnimationFrame(frame); clearTimeout(hold); }
function settle(tx, ty) {
  stop();
  if (reduced.matches) { draw(tx, ty); return; }
  const sx = x, sy = y, start = performance.now();
  function tick(now) {
    const t = (now - start) / 1000;
    const distance = Math.exp(-13 * t) * (Math.cos(17 * t) + 13 / 17 * Math.sin(17 * t));
    if (t >= .55) { draw(tx, ty); return; }
    draw(tx + (sx - tx) * distance, ty + (sy - ty) * distance); frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}
function release(event) {
  if (pointer?.id !== event.pointerId) return;
  pointer = null; block.dataset.dragging = 'false';
  const box = bounds(); settle(clamp(x, box.x), clamp(y, box.y));
}
block.addEventListener('pointerdown', event => {
  if (pointer || event.button !== 0) return;
  stop(); pointer = { id: event.pointerId, ox: x - event.clientX, oy: y - event.clientY };
  block.dataset.dragging = 'true'; block.setPointerCapture(event.pointerId);
});
block.addEventListener('pointermove', event => {
  if (pointer?.id !== event.pointerId) return;
  const box = bounds(); draw(elastic(event.clientX + pointer.ox, box.x), elastic(event.clientY + pointer.oy, box.y));
});
for (const type of ['pointerup','pointercancel','lostpointercapture']) block.addEventListener(type, release);
block.addEventListener('keydown', event => {
  const arrows = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] };
  if (!arrows[event.key]) return; event.preventDefault(); stop();
  const box = bounds(), [dx, dy] = arrows[event.key]; draw(clamp(x + dx, box.x), clamp(y + dy, box.y));
});
document.querySelector('#tug').addEventListener('click', () => {
  stop(); const box = bounds();
  if (reduced.matches) { draw(box.x, 0); return; }
  draw(elastic(box.x + 65, box.x), 0); hold = setTimeout(() => settle(box.x, 0), 180);
});
document.querySelector('#home').addEventListener('click', () => settle(0, 0));
function constrain() { stop(); const box = bounds(); draw(clamp(x, box.x), clamp(y, box.y)); }
new ResizeObserver(constrain).observe(limits);
reduced.addEventListener('change', () => { if (reduced.matches) constrain(); });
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('#tug');await wait(1200);click('#home');await wait(1000)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};