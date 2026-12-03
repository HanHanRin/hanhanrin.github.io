var e={html:`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>回廊旅舍 · 宾客浮层</title>
<!-- Sven Esser (Sv3nskie) · astro-theme-solenne · MIT · 原生独立复现，自绘建筑示意。 -->
<style>
:root{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft Yahei",sans-serif;color-scheme:light}*{box-sizing:border-box}body,h1,h2,h3,p,figure{margin:0}button,a{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--focus,#1d64b0);outline-offset:4px}button:disabled{cursor:default}a{text-decoration:none}button{touch-action:manipulation}svg{display:block;max-width:100%}[hidden]{display:none!important}body{overflow-wrap:break-word}span[lang=en]{white-space:nowrap}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%);white-space:nowrap}.screen{width:min(100% - clamp(28px,8vw,104px),1040px);margin-inline:auto}.topline{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:54px;border-bottom:1px solid var(--rule,#9997);font-size:13px}.mark{font-weight:650}.serif{font-family:Georgia,"Songti SC","STSong","Noto Serif CJK SC",serif}.small{font-size:13px;line-height:1.65}.lead{font-size:clamp(14px,1.8vw,18px);line-height:1.65}.action{display:inline-flex;align-items:center;justify-content:center;gap:.65em;min-height:42px;padding:9px 16px;background:transparent;border:1px solid currentColor;border-radius:99px}.action:hover{background:var(--hover,#0001)}.eyebrow{font-size:12px;line-height:1.5;letter-spacing:.08em}.title{font-size:clamp(32px,6vw,72px);line-height:1.12;letter-spacing:-.055em;font-weight:550}.display{font-size:clamp(34px,5.5vw,64px);line-height:1.13;letter-spacing:-.055em;font-weight:520}
:root{--paper:#f5eadd;--ink:#432a28;--muted:#6c5046;--clay:#984431;--rule:#bfa48f;--focus:#8c351c;--hover:#e9d8c4}body{background:var(--paper);color:var(--ink)}.mark{display:inline-flex;align-items:center;gap:9px;font-size:16px}.crest{width:20px;height:23px;border:2px solid var(--clay);border-radius:11px 11px 2px 2px;position:relative}.crest::after{content:"";position:absolute;inset:7px 4px 0;border:1px solid var(--clay);border-radius:7px 7px 0 0}.eyebrow,.small{color:var(--muted)}.title,.display{font-weight:520}.lead{color:var(--muted)}.topline>a{text-decoration:underline;text-underline-offset:4px}
#front-desk{display:grid;grid-template-columns:1fr 1.02fr;gap:clamp(18px,5vw,70px);align-items:start;padding:clamp(16px,5vh,60px) 0 30px}.postcard{position:relative;overflow:hidden;background:#4c3934;margin:0}.postcard svg{width:100%;height:clamp(265px,60svh,570px)}.postcard figcaption{position:absolute;bottom:0;left:0;width:100%;padding:16px 18px;color:#fff3e2;font-size:13px;background:linear-gradient(transparent,#412a25dd)}.desk{max-width:470px;min-width:0}.desk h1{margin:.22em 0}.desk .lead{font-size:15px}.trigger{display:flex;align-items:center;justify-content:space-between;margin-top:clamp(12px,3vh,32px);width:100%;padding:11px 14px;text-align:left;background:#f9f1e7;border:1px solid var(--rule);border-radius:5px;color:var(--ink)}.trigger[aria-expanded=true]{border-color:var(--clay);background:#f4dfcd}.trigger b{font-size:20px;font-weight:520}.trigger .small{display:block;font-size:12px}.arrow{font-size:21px;color:var(--clay)}.picker{position:relative;margin-top:7px;background:#fff7ec;border:1px solid var(--rule);border-radius:6px;padding:5px 15px;box-shadow:0 10px 25px #3e251716}.row{min-height:49px;display:flex;gap:12px;align-items:center;justify-content:space-between;border-bottom:1px solid #decbb9}.step{display:flex;align-items:center;gap:9px}.step button{width:34px;height:34px;border-radius:50%;border:1px solid #b8937c;background:transparent;color:#8c3c2a;font-size:20px;line-height:1}.step button:disabled{opacity:.35}.step output{min-width:1.4em;text-align:center}.check{display:flex;align-items:center;gap:7px;font-size:14px;min-height:40px}.check input{width:18px;height:18px;accent-color:var(--clay)}.done{border:0;border-radius:4px;padding:8px 16px;background:#97462f;color:#fff7ec;min-height:38px;font-weight:580}.last{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:5px 0}.picker button:hover:not(:disabled){box-shadow:inset 0 0 0 2px #9c4e3538}.picker:not([hidden]){animation:drop .18s ease-out}
@keyframes drop{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:reduce){.picker:not([hidden]){animation:none}}
@media(max-width:650px){#front-desk{grid-template-columns:1fr;gap:15px;padding-top:15px}.desk{order:-1;max-width:none}.postcard svg{height:clamp(80px,21svh,170px)}.postcard figcaption{padding:8px 12px}.desk h1{font-size:clamp(32px,8.5vw,50px)}.row{min-height:44px}.step button{width:36px;height:36px}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.topline,.postcard,.desk>.eyebrow,.desk>h1,.desk>.lead{display:none!important}.screen{width:100%!important;max-width:none!important;padding:22px!important}#front-desk{display:block!important;padding:0!important}.desk{max-width:320px!important;margin:auto}#guest-control{margin:0!important}.picker{position:relative!important;inset:auto!important;margin-top:7px!important}.picker .last{display:none!important}.row{min-height:42px!important}.row button{width:27px!important;height:27px!important}.trigger{padding:8px 14px!important}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
<pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 9 9 0" fill="none" stroke="#f8e4bd" stroke-opacity=".22" stroke-width="1"/></pattern>
<symbol id="veranda" viewBox="0 0 640 360"><rect width="640" height="360" fill="#ac624b"/><path d="M0 0H640V252L0 326Z" fill="#e2ae73"/><path d="M154 257V129A73 73 0 0 1 300 129V252M355 248V113a60 60 0 0 1 120 0v124" fill="#754237"/><path d="M168 255V131a59 59 0 0 1 118 0v121M366 247V115a49 49 0 0 1 98 0v123" fill="#eac68b"/><g fill="none" stroke="#aa7656" stroke-width="3"><path d="M226 75v181m-58-110h118m130-78v175m-50-101h98"/></g><path d="m0 300 640-74v134H0" fill="#bf7b54"/><path d="m0 317 640-89m-640 118 640-114m-210 128 170-121m-342 121 241-108" fill="none" stroke="#e9b77f" stroke-width="3"/><path d="M0 0h75v360H0m460-360h26v245l-26 6m138-251h42v360h-42" fill="#633e35"/><path d="M0 0h640v17H0" fill="#4d342e"/><path d="M0 34h640" stroke="#f3d398" stroke-width="6"/><path d="M0 0h640v360H0" fill="url(#hatch)" opacity=".27"/><g fill="#536344"><path d="M531 260q-5-28-21-44q16 4 23 15q-4-39 7-64q-1 32 2 52q14-31 35-45q-16 23-26 49q14-16 34-18q-27 17-34 46z"/><path d="M506 246h58l-8 37h-41" fill="#90503d"/></g></symbol>
<symbol id="lamp" viewBox="0 0 640 360"><rect width="640" height="360" fill="#564d45"/><path d="M0 0h246v255H0" fill="#8c8e76"/><path d="M27 20h171v197H27" fill="#e6cd9a"/><path d="M82 20v197m60-197v197M27 121h171" fill="none" stroke="#a59170" stroke-width="6"/><path d="M0 274 272 225h368v135H0" fill="#a88768"/><path d="M285 92q67-67 157 0l-13 62H291z" fill="#cfab77"/><path d="M360 152v96m-40 2h82" fill="none" stroke="#d7b884" stroke-width="7"/><path d="M239 258h276v14H239zm18 14h10v76h-10zm237 0h10v76h-10z" fill="#453c35"/><path d="M0 0 640 0v360H0z" fill="url(#hatch)" opacity=".24"/></symbol>
<symbol id="facade" viewBox="0 0 640 360"><rect width="640" height="360" fill="#dba880"/><circle cx="511" cy="64" r="32" fill="#f2d7a0"/><path d="m37 125 256-89 237 51v210H37z" fill="#a75f4d"/><path d="m293 36 237 51v210l-237 38z" fill="#814b43"/><path d="M73 144v90l42-7v-92zm69-22v92l40-8v-96zm69-21v91l42-7V89z" fill="#583b3a"/><path d="M65 253 288 193v136l-223 18z" fill="#c98869"/><g fill="#e3b88b"><path d="m336 103 38 6v67l-38-4zm63 10 38 7v65l-38-5zm63 12 37 6v63l-37-5z"/></g><path d="m0 348 640-67v79H0" fill="#6d6d54"/><path d="M0 0h640v360H0z" fill="url(#hatch)" opacity=".23"/></symbol></defs></svg>
<div class="screen"><header class="topline"><span class="mark"><i class="crest" aria-hidden="true"></i>回廊旅舍</span><span>预订台</span></header>
<main id="front-desk"><figure class="postcard"><svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="夕阳落在回廊双拱窗之间"><use href="#veranda"/></svg><figcaption>南楼回廊 · 双窗房</figcaption></figure>
<section class="desk"><p class="eyebrow">预订准备</p><h1 class="display serif">谁会同行？</h1><p class="lead">打开宾客选择器，设置这次入住的人数。</p>
<div id="guest-control"><button id="guests" class="trigger" aria-expanded="false" aria-controls="selector"><span><span class="small">入住宾客</span><b class="serif" id="summary">2 位成人</b></span><span class="arrow" aria-hidden="true">⌄</span></button>
<div id="selector" class="picker" role="group" aria-label="调整宾客人数" hidden>
<div class="row"><span>成人</span><div class="step"><button data-kind="adult" data-by="-1" aria-label="减少成人">−</button><output id="adult" aria-label="成人人数" aria-live="polite">2</output><button data-kind="adult" data-by="1" aria-label="增加成人">+</button></div></div>
<div class="row"><span>儿童</span><div class="step"><button data-kind="child" data-by="-1" aria-label="减少儿童">−</button><output id="child" aria-label="儿童人数" aria-live="polite">0</output><button data-kind="child" data-by="1" aria-label="增加儿童">+</button></div></div>
<div class="last"><label class="check"><input id="pet" type="checkbox">携带宠物</label><button class="done">完成</button></div></div></div></section></main></div>
<script>
const field = document.querySelector("#guests"), panel = document.querySelector("#selector");
const amount = {adult: 2, child: 0}, limits = {adult: [1, 6], child: [0, 4]};
const pet = document.querySelector("#pet"), steps = Array.from(panel.querySelectorAll("[data-by]"));
function render() {
  for (const key of Object.keys(amount)) document.getElementById(key).value = amount[key];
  for (const step of steps) {
    const key = step.dataset.kind, next = amount[key] + Number(step.dataset.by);
    step.disabled = next < limits[key][0] || next > limits[key][1];
  }
  const parts = [amount.adult + " 位成人"];
  if (amount.child) parts.push(amount.child + " 位儿童");
  if (pet.checked) parts.push("携带宠物");
  document.querySelector("#summary").textContent = parts.join(" · ");
}
function openPanel(open, restore = false) {
  panel.hidden = !open;
  field.setAttribute("aria-expanded", String(open));
  if (open) panel.querySelector("button:not(:disabled)").focus({preventScroll:true});
  else if (restore) field.focus({preventScroll:true});
}
field.addEventListener("click", () => openPanel(panel.hidden));
for (const step of steps) step.addEventListener("click", () => {
  amount[step.dataset.kind] += Number(step.dataset.by);
  render();
});
pet.addEventListener("change", render);
panel.querySelector(".done").addEventListener("click", () => openPanel(false, true));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !panel.hidden) {event.preventDefault();openPanel(false, true);}
});
document.addEventListener("pointerdown", event => {
  if (!panel.hidden && !event.target.closest("#guest-control")) openPanel(false);
});
render();
<\/script>
<script data-gallery-playback>
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const click=s=>$(s)?.click();
async function sweep(draw,ms){return new Promise(resolve=>{const start=performance.now();function frame(now){const t=Math.min(1,(now-start)/ms);draw(t*t*(3-2*t));document.documentElement.dataset.demoProgress=t.toFixed(2);if(t<1)requestAnimationFrame(frame);else resolve()}requestAnimationFrame(frame)})}
async function run(){

document.documentElement.dataset.galleryReady='true';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
await wait(180);
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('#guests');await wait(1500);click('#guests');await wait(1000)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};