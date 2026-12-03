var e={html:`<!doctype html>
<!-- 沿流程连线行进的虚线。本页以原生 Web API 独立复现，上游项目为 xyflow 团队 / webkid GmbH。
     源码 https://github.com/xyflow/xyflow/blob/29ab9e001c2ba320c9d84b00c729c745132d9145/packages/system/src/styles/init.css
     公开示例 https://reactflow.dev/examples/overview
     上游 MIT 许可 https://github.com/xyflow/xyflow/blob/29ab9e001c2ba320c9d84b00c729c745132d9145/LICENSE -->
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>沿流程连线行进的虚线</title>
<style>
* { box-sizing: border-box }
:root { font-family: Inter, "PingFang SC", sans-serif; color: #e6f3ff; background: #0c1c2a; color-scheme: dark }
body { margin: 0; min-height: 100svh; display: grid; place-items: center; padding: clamp(15px, 4vw, 40px) }
main { width: min(100%, 600px) }
header { display:flex; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 13px }
h1 { margin: 0; font-size: clamp(21px, 4.5vw, 31px); letter-spacing: -.04em }
output { color: #94d8ee; font-size: 12px }
.board { display: block; width: 100%; height: auto; border: 1px solid #385767; background: #102738; border-radius: 8px }
.routes path { fill: none; stroke-linecap: round; stroke: #46606c; stroke-width: 2 }
.routes .track { stroke: #38545f; stroke-width: 4 }
.route.active { stroke: #99f1c7; stroke-dasharray: 5 5; stroke-width: 3; animation: travel .5s linear infinite }
.routes.paused .route { animation-play-state: paused }
@keyframes travel { from { stroke-dashoffset: 10 } to { stroke-dashoffset: 0 } }
.node rect { fill: #143447; stroke: #567787; stroke-width: 1.5 }.node circle { fill: #92b2c1 }
.node text { fill: #dcf0f6; font: 600 20px Inter, "PingFang SC", sans-serif }
.node small { color: #a9c8d7 }.node.active rect, .node.source rect { stroke: #9ce3c3; fill: #173c3b }.node.active circle, .node.source circle { fill: #99f1c7 }
.tools { margin-top: 12px; display: flex; gap: 7px; flex-wrap: wrap }
button { border: 1px solid #56717e; background: #132c3b; color: #daf0f9; font: inherit; font-size: 13px; padding: 7px 12px; min-height: 36px; border-radius: 6px; cursor: pointer }
button[data-branch][aria-pressed=true] { background: #9be7c4; color: #132f27; border-color: #9be7c4 }
#motion { margin-left: auto }button:focus-visible { outline: 3px solid #a5d7ff; outline-offset: 3px }
@media(prefers-reduced-motion:reduce) { .route.active { animation: none } }
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.board{height:100vh!important;border:0!important;border-radius:0!important}</style></head><body><main>
<header><h1>信号分流</h1><output id="status" aria-live="polite">接通监听</output></header>
<svg class="board" viewBox="0 0 510 236" role="img" aria-label="输入信号分为监听与录制两条路径，虚线指向当前接通的输出">
<defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.15" fill="#375568"/></pattern></defs>
<rect width="510" height="236" fill="url(#dots)"/>
<g id="routes" class="routes">
<path class="track" d="M132 118C223 118 228 57 354 57"/><path class="track" d="M132 118C223 118 228 178 354 178"/>
<path id="route-listen" class="route active" d="M132 118C223 118 228 57 354 57"/><path id="route-record" class="route" d="M132 118C223 118 228 178 354 178"/></g>
<g class="node source" transform="translate(21 87)"><rect width="113" height="62" rx="7"/><text x="16" y="38">输入</text><g stroke="#9be7c4" stroke-width="2.5" stroke-linecap="round"><path d="M77 27v8m6-13v18m6-15v12"/></g><circle cx="112" cy="31" r="4"/></g>
<g id="listen" class="node active" transform="translate(354 27)"><rect width="132" height="60" rx="7"/><circle cx="1" cy="30" r="4"/><text x="19" y="38">监听</text><path d="M87 33v-5a7 7 0 0 1 14 0v5m-14-2h4v6h-4zm10 0h4v6h-4z" fill="none" stroke="#a5cbd2" stroke-width="2"/></g>
<g id="record" class="node" transform="translate(354 148)"><rect width="132" height="60" rx="7"/><circle cx="1" cy="30" r="4"/><text x="19" y="38">录制</text><circle cx="94" cy="30" r="6"/></g>
</svg>
<div class="tools"><button data-branch="listen" aria-pressed="true">监听</button><button data-branch="record" aria-pressed="false">录制</button><button id="motion" aria-pressed="false">暂停流动</button></div>
</main><script>
const routes = document.querySelector('#routes');
const branches = [...document.querySelectorAll('[data-branch]')];
const motion = document.querySelector('#motion');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let paused = false;
for (const branch of branches) branch.addEventListener('click', () => {
  for (const button of branches) {
    const active = button === branch;
    button.setAttribute('aria-pressed', String(active));
    document.querySelector('#route-' + button.dataset.branch).classList.toggle('active', active);
    document.getElementById(button.dataset.branch).classList.toggle('active', active);
  }
  document.querySelector('#status').textContent = '接通' + branch.textContent;
});
function reflectPlayback() {
  const stopped = preference.matches || paused;
  routes.classList.toggle('paused', stopped);
  motion.disabled = preference.matches;
  motion.setAttribute('aria-pressed', String(stopped));
  motion.textContent = preference.matches ? '静态显示' : paused ? '继续流动' : '暂停流动';
}
motion.addEventListener('click', () => { paused = !paused; reflectPlayback(); });
preference.addEventListener('change', reflectPlayback); reflectPlayback();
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('[data-branch=record]');await wait(1800);click('[data-branch=listen]');await wait(1800)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};