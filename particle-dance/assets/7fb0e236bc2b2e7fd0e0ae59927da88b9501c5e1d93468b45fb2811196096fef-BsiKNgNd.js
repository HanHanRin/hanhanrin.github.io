var e={html:`<!doctype html>
<!-- 滚入视口后单次上移的正文。本页以原生 Web API 独立复现，上游项目为 Mirek Ciastek / Sal.js。
     源码 https://github.com/mciastek/sal/blob/789ac41161cffee81365c94142c1a955c5118cc4/test/fixtures/default.html
     公开示例 https://mciastek.github.io/sal/test/fixtures/default.html
     上游 MIT 许可 https://github.com/mciastek/sal/blob/789ac41161cffee81365c94142c1a955c5118cc4/LICENSE -->
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>滚动时单次上移的潮间带笔记</title>
<style>
* { box-sizing: border-box }
:root { color: #19392f; background: #e9e8d9; font-family: Inter,"PingFang SC",sans-serif; color-scheme: light }
body { margin: 0; min-height: 100svh; display: grid; place-items: center; padding: clamp(14px,4vw,38px) }
main { width: min(100%,590px) }header { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin-bottom: 12px }
h1 { margin: 0; font-size: clamp(21px,4.6vw,31px); letter-spacing: -.05em }output { font: 13px ui-monospace, monospace; color: #526452 }
#pages { height: clamp(184px,40vmin,285px); border: 1px solid #889581; overflow-y: auto; overscroll-behavior: contain; scroll-snap-type: y proximity; background: #f6f4e4; border-radius: 5px; scrollbar-width: thin; scrollbar-color: #99a68c #f6f4e4 }
#pages:focus-visible,button:focus-visible { outline: 3px solid #397265; outline-offset: 2px }
.page { height: 100%; position: relative; display: grid; align-items: center; overflow: hidden; scroll-snap-align: start; padding: clamp(14px,4vw,30px) }
.intro { background: #f3eedc }.water { position: absolute; display: block; inset: 0 0 0 auto; width: 63%; height: 100% }
.caption { z-index: 1; width: 50%; color: #243e36 }.caption b,.entry b { display: block; font: 11px/1.5 ui-monospace,monospace; letter-spacing:.12em }
.caption h2,.entry h2 { font: 650 clamp(25px,5.2vw,43px)/1.14 "Songti SC","STSong",serif; letter-spacing: -.055em; margin: 8px 0 }
.entry p,.caption p { font-size: clamp(12px,2.4vw,15px); margin: 0; line-height: 1.55 }
.second { background: #d9e4cf }.entry { display: grid; align-content: center; width: 72%; min-height: 84%; z-index: 1; color: #294236 }
.plant { position: absolute; right: 0; top: 11%; height: 89%; width: 44%; color: #657c5c }
.armed .entry { opacity: 0; transform: translateY(20%); transition: opacity 550ms cubic-bezier(.215,.61,.355,1), transform 550ms cubic-bezier(.215,.61,.355,1) }
.armed .entry.arrived { opacity: 1; transform: none }
.controls { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; margin-top: 11px }
button { background: #f5f3e5; border: 1px solid #8b9781; color: #294234; border-radius: 5px; padding: 6px 11px; min-height: 35px; font: 13px/1.3 Inter,"PingFang SC",sans-serif; cursor: pointer }
#down { background: #284a3b; color: #eef2dd }#rewind { margin-left: auto }
@media (prefers-reduced-motion:reduce) { .armed .entry { opacity: 1; transform: none; transition: none } }
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
#pages{height:100vh!important;border:0!important;border-radius:0!important;scroll-snap-type:none!important}.caption p,.entry p{display:none!important}</style></head><body><main><header><h1>潮间带观察簿</h1><output id="page-number" aria-live="polite">01 / 02</output></header>
<div id="pages" tabindex="0" role="region" aria-label="可上下滚动的潮间带观察簿">
<section class="page intro"><svg class="water" viewBox="0 0 310 230" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><rect width="310" height="230" fill="#f3eedc"/><path d="M77 0Q12 31 117 64T133 119T124 190T88 230H310V0Z" fill="#b5cbc1"/><g stroke="#70938b" stroke-width="1.4" fill="none"><path d="M95-8Q32 29 135 60T150 118T143 190T108 241"/><path d="M112-8Q47 29 153 60T168 118T163 190T128 241"/><path d="M133-8Q67 29 174 60T191 118T187 190T153 241"/><path d="M158-8Q91 29 198 60T214 118T211 190T179 241"/><path d="M189-8Q121 29 230 60T246 118T243 190T209 241"/><path d="M224-8Q154 29 264 60T279 118T278 190T242 241"/></g></svg><div class="caption"><b>FIELD NOTES</b><h2>退潮之后</h2><p>向下翻到盐沼区</p></div></section>
<section class="page second" id="target"><svg class="plant" viewBox="0 0 150 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M89 212Q77 124 55 38m28 161Q94 137 121 77m-36 115Q62 151 31 128m55 62Q86 95 82 13" stroke-width="2.5"/><path d="m55 43-15-12m19 27 7-17m-4 30-18-11m23 27 4-19m-2 33-20-13m44 64-3-15m8 3 12-12m-7-1-1-13m10-4 13-13m-7-1 1-14M81 68l-9-16m10 4 10-20m-10 6-7-16m13 97 9-20" stroke-width="3.2"/></g></svg><div id="entry" class="entry"><b>SALT MARSH</b><h2>盐沼边缘</h2><p>潮水退去后，草茎间留下细窄的水道。</p></div></section>
</div><div class="controls"><button id="down">看下一页</button><button id="up">回到封面</button><button id="rewind">重播上移</button></div></main>
<script>
const pages = document.querySelector('#pages');
const target = document.querySelector('#target');
const entry = document.querySelector('#entry');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let observer;
function observeOnce() {
  observer?.disconnect();
  observer = new IntersectionObserver(entries => {
    for (const e of entries) if (e.intersectionRatio >= .5) { entry.classList.add('arrived'); observer.unobserve(target); }
  }, {root:pages, threshold:.5});
  observer.observe(target);
}
function go(second, instant = false) {
  const jump = instant || reduced.matches;
  pages.scrollTo({top: second ? pages.clientHeight : 0, behavior: jump ? 'instant' : 'smooth'});
  if (jump) updatePage();
}
function updatePage() { document.querySelector('#page-number').textContent = pages.scrollTop >= pages.clientHeight*.5 ? '02 / 02' : '01 / 02'; }
if ('IntersectionObserver' in window) { document.body.classList.add('armed'); observeOnce(); }
pages.addEventListener('scroll', updatePage, { passive:true });
document.querySelector('#down').addEventListener('click', () => go(true));
document.querySelector('#up').addEventListener('click', () => go(false));
let replay = 0;
document.querySelector('#rewind').addEventListener('click', () => {
  cancelAnimationFrame(replay); observer?.disconnect(); go(false, true);
  entry.style.transition = 'none'; entry.classList.remove('arrived'); void entry.offsetHeight; entry.style.transition = '';
  if ('IntersectionObserver' in window) observeOnce();
  replay = requestAnimationFrame(() => go(true));
});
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('#rewind');await wait(1600);click('#up');await wait(800)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};