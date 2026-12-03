var e={html:`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>岔口设计 · 全屏目录轻移展开</title>
<!-- 上游 Andrei Alba / Xoco Themes · Maria · MIT。独立原生演示，自绘路线与标记。 -->
<style>
:root{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft Yahei",sans-serif;color-scheme:light}*{box-sizing:border-box}body,h1,h2,h3,p,figure{margin:0}button,a{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--focus,#1d64b0);outline-offset:4px}button:disabled{cursor:default}a{text-decoration:none}button{touch-action:manipulation}svg{display:block;max-width:100%}[hidden]{display:none!important}body{overflow-wrap:break-word}span[lang=en]{white-space:nowrap}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%);white-space:nowrap}.screen{width:min(100% - clamp(28px,8vw,104px),1040px);margin-inline:auto}.topline{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:54px;border-bottom:1px solid var(--rule,#9997);font-size:13px}.mark{font-weight:650}.serif{font-family:Georgia,"Songti SC","STSong","Noto Serif CJK SC",serif}.small{font-size:13px;line-height:1.65}.lead{font-size:clamp(14px,1.8vw,18px);line-height:1.65}.action{display:inline-flex;align-items:center;justify-content:center;gap:.65em;min-height:42px;padding:9px 16px;background:transparent;border:1px solid currentColor;border-radius:99px}.action:hover{background:var(--hover,#0001)}.eyebrow{font-size:12px;line-height:1.5;letter-spacing:.08em}.title{font-size:clamp(32px,6vw,72px);line-height:1.12;letter-spacing:-.055em;font-weight:550}.display{font-size:clamp(34px,5.5vw,64px);line-height:1.13;letter-spacing:-.055em;font-weight:520}
:root{--paper:#f5f6ee;--ink:#19221c;--muted:#556256;--rule:#a6b2a3;--focus:#497024;--lime:#b6e864;--hover:#e6edda}body{background:var(--paper);color:var(--ink)}.mark{display:flex;align-items:center;gap:8px;font-size:16px}.logo{display:inline-block;width:21px;height:21px;background:conic-gradient(from 45deg,var(--ink) 0 25%,transparent 0 50%,var(--ink) 0 75%,transparent 0);border-radius:4px;border:1px solid var(--ink);transform:rotate(-4deg)}.lead,.eyebrow,.small{color:var(--muted)}.title,.display{font-weight:680;letter-spacing:-.075em}.green{background:var(--lime);color:var(--ink)}.route-art{overflow:hidden;background:#273b36}.route-art svg{width:100%;height:100%}
.navbar{min-height:clamp(54px,10svh,74px)}.openMenu,.closeMenu{min-width:46px;min-height:42px;display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:6px 14px;border:1px solid var(--ink);border-radius:50px;background:transparent;font-weight:620}.openMenu:hover,.closeMenu:hover{background:var(--hover)}.hamb{display:grid;gap:4px;width:16px}.hamb:before,.hamb:after{content:"";height:2px;background:var(--ink)}.view{display:grid;grid-template-columns:1fr 1.06fr;gap:clamp(15px,5vw,65px);align-items:center;min-height:calc(85svh - 54px);padding-block:clamp(20px,5vh,58px)}.view h1{margin:.15em 0 .25em}.view .route-art{height:clamp(165px,45svh,370px);border-radius:17px}.wideMenu{position:fixed;inset:0;margin:0;width:100%;height:100dvh;max-width:none;max-height:none;border:0;overflow-y:auto;padding:0 0 22px;background:#eef0e4;color:var(--ink);opacity:1;translate:0 0}.wideMenu::backdrop{background:transparent}.menumark{display:flex;align-items:center;gap:9px}.menubody{display:grid;grid-template-columns:1fr .62fr;gap:clamp(12px,5vw,70px);padding-top:clamp(14px,4svh,40px)}.menubody nav{min-width:0}.menu-title{font-size:14px;color:var(--muted);font-weight:500;margin-bottom:6px}.menubody a{display:flex;align-items:baseline;justify-content:space-between;gap:10px;min-height:48px;border-top:1px solid var(--rule);padding:clamp(6px,1.7svh,16px) 2px;font-size:clamp(24px,4.8vw,62px);letter-spacing:-.06em;font-weight:600}.menubody a:last-child{border-bottom:1px solid var(--rule)}.menubody a[aria-current="page"] .linktext{text-decoration:underline;text-decoration-color:#82b82f;text-decoration-thickness:.09em;text-underline-offset:.13em}.menubody a:hover .linktext{text-decoration:underline}.menubody a small{font:italic clamp(12px,1.7vw,20px) Georgia,serif;letter-spacing:0;color:var(--muted)}.ticket{border-radius:14px;background:var(--lime);overflow:hidden;min-height:0;margin-top:25px}.ticket svg{width:100%;height:100%;min-height:120px;max-height:45svh}.closeMenu .x{font-size:20px;font-weight:450}
@media(prefers-reduced-motion:no-preference){.wideMenu{transition:opacity 220ms ease,translate 320ms cubic-bezier(.16,1,.3,1),display 320ms allow-discrete,overlay 320ms allow-discrete}.wideMenu:not([open]){opacity:0;translate:0 -.75rem}@starting-style{.wideMenu[open]{opacity:0;translate:0 -.75rem}}}
@media(max-width:620px){.view{grid-template-columns:1fr;gap:17px;align-content:center}.view .route-art{height:clamp(110px,25svh,230px)}.menubody{grid-template-columns:1fr;gap:0}.ticket{height:clamp(63px,20svh,150px);margin-top:12px}.ticket svg{min-height:0}.menubody a{font-size:clamp(25px,8vw,37px)}}
@media(max-height:380px){.ticket{max-height:135px}.menubody{padding-top:5px}.menubody a{min-height:38px;padding-block:4px}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.navbar,.view>div:first-child,.menu-title,.menubody small,.ticket{display:none!important}.screen{width:100%!important;max-width:none!important;padding:0 22px!important}.view{display:grid!important;grid-template-columns:1fr!important;padding:0!important;min-height:100vh!important}.view .route-art{height:70vh!important}.menubody{display:block!important;padding:20px!important}.menubody a{font-size:clamp(22px,6vw,36px)!important;padding:10px 0!important;min-height:0!important}</style></head><body>
<div class="screen"><header class="topline navbar"><span class="mark"><i class="logo" aria-hidden="true"></i>岔口设计</span><button id="open" class="openMenu" aria-haspopup="dialog" aria-controls="directory" aria-expanded="false"><i class="hamb" aria-hidden="true"></i>目录</button></header>
<main class="view"><div><p class="eyebrow">步行导视 · 设计手册</p><h1 class="title" id="heading">野外索引</h1><p class="lead" id="copy">打开页眉目录，在路线项目、材料索引和工作室之间切换。</p></div><div class="route-art"><svg viewBox="0 0 500 265" role="img" aria-label="用粗线和绿色站点标出三条河岸步行路线"><defs><pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0v23" fill="none" stroke="#475951" stroke-width=".7"/></pattern></defs><rect width="500" height="265" fill="#273b36"/><rect width="500" height="265" fill="url(#grid)"/><g stroke-linecap="round" fill="none" stroke-width="5"><path d="M-8 205h109q20 0 30-16l30-49q7-12 21-12h86q14 0 23-10l56-67q10-11 24-11h140" stroke="#d7f2a1"/><path d="M-9 81h119q12 0 22 8l61 51q6 5 18 5h38q11 0 21 10l67 72h173" stroke="#ffb28b"/><path d="M70-9v63q0 10 9 18l50 46q9 8 9 20v30q0 12 10 21l70 70" stroke="#a8ccc7"/></g><g fill="#c1f45e" stroke="#263a36" stroke-width="3"><circle cx="90" cy="205" r="8"/><circle cx="175" cy="129" r="8"/><circle cx="365" cy="40" r="8"/><circle cx="288" cy="123" r="7"/></g><g fill="none" stroke="#c1f45e"><circle cx="175" cy="129" r="21" stroke-width="2"/><circle cx="175" cy="129" r="32" opacity=".5"/></g></svg></div></main></div>
<dialog id="directory" class="wideMenu" aria-labelledby="menu-title"><div class="screen"><div class="topline navbar"><span class="mark"><i class="logo" aria-hidden="true"></i>岔口设计</span><button class="closeMenu" autofocus><span class="x" aria-hidden="true">×</span>关闭</button></div>
<div class="menubody"><nav aria-labelledby="menu-title"><h2 id="menu-title" class="menu-title">手册目录</h2><a href="#projects"><span class="linktext">路线项目</span><small lang="en">Routes</small></a>
<a href="#materials"><span class="linktext">材料索引</span><small lang="en">Material</small></a>
<a href="#studio"><span class="linktext">工作室</span><small lang="en">Studio</small></a></nav>
<div class="ticket"><svg viewBox="0 0 300 210" role="img" aria-label="步道的绿色路标"><rect width="300" height="210" fill="#b6e864"/><g fill="none" stroke="#273b36" stroke-width="15" stroke-linejoin="round"><path d="M-15 180h82l75-89h173"/><path d="m186 42 52 49-52 52"/></g><g stroke="#738d57" stroke-width="1"><path d="M0 19h300M0 192h300M20 0v210m260-210v210" stroke-dasharray="3 4"/></g></svg></div></div></div></dialog>
<script>
const dialog = document.querySelector("#directory"), trigger = document.querySelector("#open");
const entries = {
  projects: ["路线项目", "通过坡度、步幅和地表标记，绘制三条河岸步行路线。"],
  materials: ["材料索引", "再生纸、荧光油墨与耐候标贴，分别对应近读和远看的导视位置。"],
  studio: ["工作室", "岔口设计以步行为起点，记录沿途需要指引的地方。"]
};
function selectView(key) {
  const entry = entries[key];
  document.querySelector("#heading").textContent = entry ? entry[0] : "野外索引";
  document.querySelector("#copy").textContent = entry ? entry[1] : "打开页眉目录，在路线项目、材料索引和工作室之间切换。";
  for (const link of dialog.querySelectorAll("nav a")) {
    if (link.hash.slice(1) === key) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  }
}
trigger.addEventListener("click", () => {
  if (dialog.open) return;
  dialog.showModal();
  trigger.setAttribute("aria-expanded", "true");
});
dialog.querySelector(".closeMenu").addEventListener("click", () => dialog.close());
dialog.querySelector("nav").addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link) return;
  event.preventDefault();
  selectView(link.hash.slice(1));
  if (location.protocol !== "about:") location.hash = link.hash;
  dialog.close();
});
dialog.addEventListener("close", () => {trigger.setAttribute("aria-expanded", "false");trigger.focus({preventScroll:true});});
addEventListener("hashchange", () => selectView(location.hash.slice(1)));
selectView(location.hash.slice(1));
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('#open');await wait(1500);click('.closeMenu');await wait(1300)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};