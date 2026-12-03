var e={html:`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>三条趋势线，画出效率落差</title>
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
  <h1>三条趋势线，画出效率落差</h1>
  <p>拖动时间轴，对比同一时点的三条趋势。曲线为示意。</p>
</header>
<figure class="plot">
  <svg viewBox="0 0 710 310" role="img" aria-label="模型能力、个人效率和组织效率的概念趋势图">
    <defs><linearGradient id="gap-fill" x2="0" y2="1"><stop stop-color="#ffcd8c" stop-opacity=".55"/><stop offset="1" stop-color="#ffe8ca" stop-opacity=".2"/></linearGradient></defs>
    <path d="M54 42H665 M54 104H665 M54 166H665 M54 228H665" fill="none" stroke="#d8e5f3" stroke-dasharray="3 7"/>
    <path d="M54 28V261H665" fill="none" stroke="#b8cbe6"/>
    <text x="665" y="288" text-anchor="end" fill="#526987" font-size="19">时间</text>
    <path id="gap" fill="url(#gap-fill)"/>
    <g id="curves" fill="none" stroke-width="3.3" stroke-linecap="round"><path stroke="#2361df"/><path stroke="#517eb1"/><path stroke="#17283f"/></g>
    <g id="gap-label" fill="#a05a19" font-size="16"><path id="bracket" fill="none" stroke="#b7712d"/><text>落差</text></g>
    <g id="ends" font-size="19" font-weight="650">
      <g fill="#2361df"><circle r="4.5"/><text>模型能力</text></g>
      <g fill="#517eb1"><circle r="4.5"/><text>个人效率</text></g>
      <g fill="#17283f"><circle r="4.5"/><text>组织效率</text></g>
    </g>
  </svg>
</figure>
<div class="controls">
  <button type="button" id="replay">重播绘制</button>
  <label for="progress">时间</label>
  <input id="progress" type="range" min="0" max="100" value="100" style="width:min(200px,43vw);accent-color:#2259cd">
</div>
<script>
const colors = [237, 142, 38];
const powers = [2.15, 2.04, 2.28];
const lines = [...document.querySelectorAll('#curves path')];
const ends = [...document.querySelectorAll('#ends > g')];
const gap = document.querySelector('#gap');
const gapLabel = document.querySelector('#gap-label');
const slider = document.querySelector('#progress');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;
const xAt = t => 54 + 455 * t;
const yAt = (t, i) => 253 - colors[i] * t ** powers[i];

function points(progress, series) {
  return Array.from({length: 36}, (_, i) => {
    const t = progress * i / 35;
    return xAt(t).toFixed(2) + ' ' + yAt(t, series).toFixed(2);
  });
}

function draw(progress) {
  const x = xAt(progress);
  const samples = lines.map((line, i) => {
    const sampled = points(progress, i);
    line.setAttribute('d', 'M' + sampled.join(' L'));
    ends[i].setAttribute('transform', 'translate(' + x + ' ' + yAt(progress, i) + ')');
    const label = ends[i].querySelector('text');
    label.setAttribute('x', 18);
    label.setAttribute('y', 6);
    label.setAttribute('opacity', Math.max(0, (progress - .62) / .38));
    return sampled;
  });
  gap.setAttribute('d', 'M' + samples[1].concat(samples[2].reverse()).join(' L') + ' Z');
  const upper = yAt(progress, 1) + 13;
  const lower = yAt(progress, 2) - 12;
  gapLabel.setAttribute('transform', 'translate(' + (x + 22) + ' 0)');
  gapLabel.setAttribute('opacity', progress > .84 ? '1' : '0');
  gapLabel.querySelector('path').setAttribute('d', 'M0 ' + upper + 'h7V' + lower + 'H0');
  const label = gapLabel.querySelector('text');
  label.setAttribute('x', 17);
  label.setAttribute('y', (upper + lower) / 2 + 5);
  slider.value = Math.round(progress * 100);
}

function replay() {
  cancelAnimationFrame(frame);
  if (motion.matches) { draw(1); return; }
  const start = performance.now();
  draw(0);
  function tick(now) {
    const t = Math.min(1, (now - start) / 1750);
    draw(1 - (1 - t) ** 2);
    if (t < 1) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}
slider.addEventListener('input', () => {
  cancelAnimationFrame(frame);
  draw(Number(slider.value) / 100);
});
document.querySelector('#replay').addEventListener('click', replay);
replay();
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