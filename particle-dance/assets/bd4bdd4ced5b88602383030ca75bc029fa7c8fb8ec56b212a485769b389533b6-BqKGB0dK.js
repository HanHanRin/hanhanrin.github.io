var e={html:`<!doctype html>
<!-- 回访时绕纵轴再翻入的卡片。本页以原生 Web API 独立复现，上游项目为 Mirek Ciastek / Sal.js。
     源码 https://github.com/mciastek/sal/blob/789ac41161cffee81365c94142c1a955c5118cc4/test/fixtures/repeat.html
     公开示例 https://mciastek.github.io/sal/test/fixtures/repeat.html
     上游 MIT 许可 https://github.com/mciastek/sal/blob/789ac41161cffee81365c94142c1a955c5118cc4/LICENSE -->
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>回访时再翻入的月相卡片</title>
<style>
* { box-sizing: border-box }
:root { background: #211f33; color: #f0e9dd; font-family: Inter,"PingFang SC",sans-serif; color-scheme: dark }
body { margin: 0; min-height: 100svh; display: grid; place-items: center; padding: clamp(14px,4vw,40px) }
main { width: min(100%, 568px) }header { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 12px }
h1 { font-size: clamp(21px,4.6vw,31px); letter-spacing: -.05em; margin: 0 }output { font: 13px/1.4 ui-monospace,monospace; color: #d7bfd9 }
#pages { height: clamp(181px,40vmin,273px); overflow-y: auto; overscroll-behavior: contain; scroll-snap-type: y proximity; scrollbar-width: thin; scrollbar-color: #68627e #302d43; background: #302d43; border: 1px solid #675d78; border-radius: 7px }
#pages:focus-visible, button:focus-visible { outline: 3px solid #e9bd86; outline-offset: 3px }
.page { height: 100%; scroll-snap-align: start; position: relative; display: grid; place-items: center; padding: clamp(11px,2.5vw,20px); overflow: hidden; background: #302d43 }
.sky { position: absolute; inset: 0; width: 100%; height: 100% }.intro { width: 86%; z-index: 1; pointer-events: none }
.intro small,.card small { font: 11px/1.45 ui-monospace,monospace; letter-spacing: .12em }
.intro h2,.card h2 { margin: 6px 0; font: 600 clamp(25px,5.2vw,41px)/1.1 "Songti SC","STSong",serif; letter-spacing: -.05em }
.intro p,.card p { font-size: 13px; line-height: 1.55; margin: 0 }
.card { width: 90%; min-height: 83%; padding: clamp(14px,4vw,27px); display: flex; gap: 8px; justify-content: space-between; align-items: center; background: #ead1a5; color: #32283b; border-radius: 4px; border: 1px solid #f0dabb; }
.card svg { width: 35%; min-width: 59px; max-height: 125px; flex: none }
.armed .card { transform: perspective(2000px) rotateY(-91deg); backface-visibility: hidden; transition: transform 600ms cubic-bezier(.215,.61,.355,1) }
.armed .card.arrived { transform: none }
.buttons { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 11px }button { min-height: 35px; padding: 7px 13px; cursor: pointer; border: 1px solid #756981; border-radius: 5px; color: #f1e8e2; background: #393348; font: 13px/1.3 Inter,"PingFang SC",sans-serif }#down { background: #e3c59b; color: #30273b; border-color: #d9bd97 }
@media (prefers-reduced-motion:reduce) { .armed .card { transform: none; transition: none } }
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
#pages{height:100vh!important;border:0!important;border-radius:0!important;scroll-snap-type:none!important}.intro p,.card p,.card small{display:none!important}</style></head><body><main><header><h1>月相观测卡</h1><output id="status" aria-live="polite">观测目录</output></header>
<div id="pages" role="region" aria-label="上下滚动查看观测卡" tabindex="0"><section class="page"><svg class="sky" viewBox="0 0 510 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#67617d" stroke-width="1"><path d="M253 170 305 103 349 121 386 66 442 84 487 32"/><ellipse cx="429" cy="126" rx="134" ry="83" transform="rotate(-30 429 126)" stroke-dasharray="3 6"/></g><g fill="#d6c7cb"><circle cx="253" cy="170" r="2.5"/><circle cx="305" cy="103" r="3.7"/><circle cx="349" cy="121" r="2.4"/><circle cx="386" cy="66" r="3.4"/><circle cx="442" cy="84" r="2.8"/><circle cx="487" cy="32" r="2.6"/><circle cx="273" cy="38" r="1.2"/><circle cx="455" cy="171" r="1.3"/></g></svg><div class="intro"><small>LUNAR ATLAS</small><h2>夜空索引</h2><p>向下翻阅弦月观测卡</p></div></section>
<section class="page" id="watch"><div class="card" id="card"><div><small>PHASE / 04</small><h2>上弦月</h2><p>日落时分，半轮明月在高处。</p></div><svg viewBox="0 0 130 130" role="img" aria-label="半轮明月示意"><circle cx="65" cy="62" r="44" fill="#bca982" stroke="#594763"/><path d="M65 18a44 44 0 0 1 0 88Z" fill="#faf0cb"/><g fill="none" stroke="#947e7c"><circle cx="65" cy="62" r="52" stroke-dasharray="2 5"/><path d="M65 9v8m0 91v8M10 62h8m92 0h8"/></g></svg></div></section></div>
<div class="buttons"><button id="down">看观测卡</button><button id="up">回到目录</button></div></main>
<script>
const pages = document.querySelector('#pages');
const watch = document.querySelector('#watch');
const card = document.querySelector('#card');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window) {
  document.body.classList.add('armed');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const entered = entry.intersectionRatio >= .65;
      card.classList.toggle('arrived', entered);
      document.querySelector('#status').textContent = entered ? '上弦月' : '观测目录';
    }
  }, { root: pages, threshold: .65 });
  observer.observe(watch);
}
function flipPage(next) { pages.scrollTo({top: next ? pages.clientHeight : 0, behavior: reduced.matches ? 'instant' : 'smooth'}); }
document.querySelector('#up').addEventListener('click', () => flipPage(false));
document.querySelector('#down').addEventListener('click', () => flipPage(true));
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('#down');await wait(1700);click('#up');await wait(1100)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};