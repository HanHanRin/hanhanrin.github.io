var e={html:`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>标题粒子随指针聚散</title>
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
  <h1>标题粒子随指针聚散</h1>
  <p>划过字面，让微粒绕着指针游开。移开后，粒子重新聚成文字。</p>
</header>
<figure class="plot">
  <canvas id="stage" width="760" height="275" role="img" aria-label="由粒子绘制的「粒子入场」四字，支持鼠标移动或触摸滑动"></canvas>
</figure>
<div class="controls"><button id="replay" type="button">重播聚合</button></div>
<script>
// Interaction reference: yuhaipei.cn cover title. Standalone implementation.
const canvas = document.querySelector('#stage');
const ctx = canvas.getContext('2d');
const mask = document.createElement('canvas');
const width = 760;
const height = 275;
mask.width = width;
mask.height = height;
const paint = mask.getContext('2d', { willReadFrequently: true });
paint.font = '800 128px system-ui, "PingFang SC", sans-serif';
paint.fillStyle = 'black';
paint.textAlign = 'center';
paint.textBaseline = 'middle';
paint.fillText('粒子入场', width / 2, height / 2 + 3);
const pixels = paint.getImageData(0, 0, width, height).data;
const dots = [];
let seed = 93;
function sample() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
for (let y = 1; y < height; y += 3) {
  for (let x = 1; x < width; x += 3) {
    if (pixels[(y * width + x) * 4 + 3] < 110) continue;
    const phase = sample() * Math.PI * 2;
    dots.push({ x: x + sample() - .5, y: y + sample() - .5, phase, size: 1.2 + sample() });
  }
}
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = { x: 0, y: 0, toX: 0, toY: 0, active: false, strength: 0 };
let previous = 0;
let frame = 0;
let burst = 1;
let visible = true;
function draw(now) {
  frame = 0;
  const dt = previous ? Math.min(.05, (now - previous) / 1000) : 1 / 60;
  previous = now;
  const size = canvas.getBoundingClientRect();
  if (!size.width) return;
  const dpr = Math.min(devicePixelRatio, 2);
  const w = Math.round(size.width * dpr);
  const h = Math.round(size.height * dpr);
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  ctx.setTransform(w / width, 0, 0, h / height, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const ease = 1 - Math.exp(-15 * dt);
  pointer.x += (pointer.toX - pointer.x) * ease;
  pointer.y += (pointer.toY - pointer.y) * ease;
  pointer.strength += ((pointer.active && !motion.matches ? 1 : 0) - pointer.strength) * ease;
  burst *= Math.exp(-4.1 * dt);
  const time = now / 1000;
  const radius = 83;
  for (const dot of dots) {
    let x = dot.x + 160 * Math.cos(dot.phase) * burst;
    let y = dot.y + 100 * Math.sin(dot.phase) * burst;
    const dx = x - pointer.x;
    const dy = y - pointer.y;
    const distance = Math.hypot(dx, dy);
    const t = Math.max(0, 1 - distance / radius);
    const weight = t * t * (3 - 2 * t) * pointer.strength;
    if (weight > 0.001) {
      const angle = Math.atan2(dy, dx) + .52 + .23 * Math.sin(dot.phase + time * 2);
      const orbit = 46 + 19 * (1 + Math.sin(dot.phase));
      x += (Math.cos(angle) * orbit - dx) * weight;
      y += (Math.sin(angle) * orbit - dy) * weight;
    }
    ctx.fillStyle = dot.phase > 3 ? '#bdeaff' : '#79aaff';
    ctx.globalAlpha = .54 + .34 * dot.size / 2.2;
    ctx.fillRect(x, y, dot.size, dot.size);
  }
  ctx.globalAlpha = 1;
  if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
}
function refresh() {
  cancelAnimationFrame(frame);
  previous = 0;
  if (motion.matches) {
    burst = 0;
    pointer.strength = 0;
  }
  draw(performance.now());
}
function point(e) {
  if (e.pointerType === 'touch' && e.type !== 'pointerdown' && !e.buttons) return;
  const box = canvas.getBoundingClientRect();
  pointer.toX = (e.clientX - box.left) * width / box.width;
  pointer.toY = (e.clientY - box.top) * height / box.height;
  if (pointer.strength < .01) { pointer.x = pointer.toX; pointer.y = pointer.toY; }
  pointer.active = true;
}
canvas.addEventListener('pointerdown', point);
canvas.addEventListener('pointermove', point);
for (const type of ['pointerleave', 'pointerup', 'pointercancel']) {
  canvas.addEventListener(type, () => { pointer.active = false; });
}
document.querySelector('#replay').addEventListener('click', () => {
  if (!motion.matches) burst = 1;
  refresh();
});
motion.addEventListener('change', refresh);
document.addEventListener('visibilitychange', refresh);
new ResizeObserver(refresh).observe(canvas);
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); }).observe(canvas);
refresh();
<\/script>
<style>
:root { color: #eef5ff; background: #101d38; }
main { background: #132443; border-color: #365280; }
header p, .description { color: #b7cbe9; }
.plot { padding: 7px clamp(12px, 5vw, 44px) 18px; }
canvas { aspect-ratio: 760 / 275; background: radial-gradient(ellipse at 51% 60%, #26466c, #0d1930 75%); border-radius: 17px; touch-action: pan-y; }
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