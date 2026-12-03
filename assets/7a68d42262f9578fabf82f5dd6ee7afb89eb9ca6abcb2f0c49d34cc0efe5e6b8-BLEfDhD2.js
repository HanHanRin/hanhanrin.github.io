var e={html:`<!doctype html>
<!-- 采样开关的弹簧滑移。本页以原生 Web API 独立复现，上游项目为 Matt Perry / Motion。
     源码 https://github.com/motiondivision/motion/blob/3f6e5d54ea97b0e11e31fccbdb1cc54bc2ba352b/packages/motion-dom/src/animation/generators/spring.ts
     公开示例 https://motion.dev/examples/react-layout-animation
     上游 MIT 许可 https://github.com/motiondivision/motion/blob/3f6e5d54ea97b0e11e31fccbdb1cc54bc2ba352b/LICENSE.md -->

<html lang="zh-CN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>采样开关的弹簧滑移</title>
<style>
* { box-sizing: border-box }
:root { color-scheme: light; font-family: Inter, "PingFang SC", "Microsoft YaHei", sans-serif; color: #261b40; background: #ede9f5 }
body { margin: 0; min-height: 100svh; display: grid; place-items: center; padding: clamp(15px, 4vw, 46px) }
main { width: min(100%, 590px) }
header { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin: 0 0 13px }
h1 { font-size: clamp(21px, 4.4vw, 32px); letter-spacing: -.05em; margin: 0 }
output { font: 600 13px/1.5 ui-monospace, monospace; color: #735c8d }
.instrument { --signal: #eac5ff; border: 1px solid #2b2342; border-radius: 16px; overflow: hidden; background: #322646; box-shadow: 0 10px 28px #40304d20 }
.scope { position: relative; background: #312442; color: var(--signal); padding: 16px 20px 6px }
.scope svg { width: 100%; height: clamp(99px, 25vmin, 164px); display: block }
.scope text { fill: #ddc6ed; font: 12px ui-monospace, monospace }
.scope path { fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round }
.scope path[hidden] { display: none }
.panel { display: flex; align-items: center; justify-content: space-between; gap: 15px; padding: clamp(17px, 4vw, 25px); background: #faf7ff }
h2 { margin: 0 0 4px; font-size: 17px }
small { color: #675b75; font-size: 13px }
.switch { width: clamp(82px, 22vw, 122px); height: clamp(44px, 10vw, 51px); display: flex; align-items: center; justify-content: flex-start; flex: none; padding: 5px; border-radius: 100px; border: 1px solid #796a92; background: #dbd2e8; cursor: pointer }
.switch[aria-checked=true] { justify-content: flex-end; background: #c4a8e8 }
.handle { width: auto; height: 100%; aspect-ratio: 1; display: grid; place-items: center; border-radius: 50%; background: #faf5ff; border: 1px solid #76668b; box-shadow: 0 2px 4px #21172f26; will-change: transform }
.handle i { width: 38%; height: 38%; border: 2px solid #68577c; border-radius: 50% }
.switch[aria-checked=true] i { background: #6b4190; border-color: #6b4190 }
button:focus-visible { outline: 3px solid #7140bb; outline-offset: 3px }
</style>
<style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.instrument{border:0!important;box-shadow:none!important;border-radius:0!important;min-height:100vh;display:grid;align-content:center}.panel{padding:12px 22px!important}.panel>div,.scope text{display:none!important}.scope svg{height:52vh!important}.panel{justify-content:center!important}</style></head>
<body><main>
<header><h1>波形采样器</h1><output id="mode" aria-live="polite">单次采样</output></header>
<div class="instrument"><div class="scope">
<svg viewBox="0 0 460 128" preserveAspectRatio="none" aria-hidden="true">
<defs><pattern id="grid" width="23" height="21" patternUnits="userSpaceOnUse"><path d="M23 0H0V21" style="stroke:#5b486c;stroke-width:.8;fill:none"/></pattern></defs>
<rect width="460" height="128" fill="url(#grid)"/>
<text x="5" y="17">mV</text><path id="single" d="M0 72H85Q91 72 96 60T107 72L113 91L122 28L132 101L143 58Q150 71 160 72H460"/>
<path id="continuous" hidden d="M0 72H23L32 56L41 87L51 29L60 100L71 56L79 72H132L141 56L150 87L160 29L169 100L180 56L188 72H241L250 56L259 87L269 29L278 100L289 56L297 72H350L359 56L368 87L378 29L387 100L398 56L406 72H460"/>
</svg></div>
<div class="panel"><div><h2 id="name">连续采样</h2><small>点按开关切换波形</small></div><button id="toggle" class="switch" role="switch" aria-labelledby="name" aria-checked="false"><span class="handle"><i></i></span></button></div>
</div></main>
<script>
const toggle = document.querySelector('#toggle');
const handle = toggle.querySelector('.handle');
const prefersStill = matchMedia('(prefers-reduced-motion: reduce)');
let animation = null;
function switchMode() {
  const first = handle.getBoundingClientRect().left;
  if (animation) animation.cancel();
  const enabled = toggle.getAttribute('aria-checked') !== 'true';
  toggle.setAttribute('aria-checked', String(enabled));
  document.querySelector('#mode').textContent = enabled ? '连续采样' : '单次采样';
  document.querySelector('#single').toggleAttribute('hidden', enabled);
  document.querySelector('#continuous').toggleAttribute('hidden', !enabled);
  const delta = first - handle.getBoundingClientRect().left;
  if (prefersStill.matches || Math.abs(delta) < .1) return;
  // 取视觉时长 0.2s、回弹量 0.2 的欠阻尼响应，作为布局前后位置差值的衰减系数。
  const omega = 2 * Math.PI / (.2 * 1.2);
  const dampingRatio = .8;
  const damped = omega * Math.sqrt(1 - dampingRatio * dampingRatio);
  const duration = .42;
  const frames = Array.from({ length: 31 }, (_, index) => {
    const t = index / 30 * duration;
    const envelope = Math.exp(-dampingRatio * omega * t);
    const residual = envelope * (Math.cos(damped * t) + dampingRatio * omega / damped * Math.sin(damped * t));
    return { transform: \`translateX(\${index === 30 ? 0 : delta * residual}px)\` };
  });
  animation = handle.animate(frames, { duration: duration * 1000, easing: 'linear' });
}
toggle.addEventListener('click', switchMode);
prefersStill.addEventListener('change', () => { if (prefersStill.matches) animation?.cancel(); });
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('#toggle');await wait(1400)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};