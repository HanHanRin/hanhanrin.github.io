var e={html:`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>回廊旅舍 · 房间图组错峰入场</title>
<!-- Sven Esser (Sv3nskie) · astro-theme-solenne · MIT · 原生独立复现，自绘建筑示意。 -->
<style>
:root{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft Yahei",sans-serif;color-scheme:light}*{box-sizing:border-box}body,h1,h2,h3,p,figure{margin:0}button,a{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--focus,#1d64b0);outline-offset:4px}button:disabled{cursor:default}a{text-decoration:none}button{touch-action:manipulation}svg{display:block;max-width:100%}[hidden]{display:none!important}body{overflow-wrap:break-word}span[lang=en]{white-space:nowrap}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%);white-space:nowrap}.screen{width:min(100% - clamp(28px,8vw,104px),1040px);margin-inline:auto}.topline{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:54px;border-bottom:1px solid var(--rule,#9997);font-size:13px}.mark{font-weight:650}.serif{font-family:Georgia,"Songti SC","STSong","Noto Serif CJK SC",serif}.small{font-size:13px;line-height:1.65}.lead{font-size:clamp(14px,1.8vw,18px);line-height:1.65}.action{display:inline-flex;align-items:center;justify-content:center;gap:.65em;min-height:42px;padding:9px 16px;background:transparent;border:1px solid currentColor;border-radius:99px}.action:hover{background:var(--hover,#0001)}.eyebrow{font-size:12px;line-height:1.5;letter-spacing:.08em}.title{font-size:clamp(32px,6vw,72px);line-height:1.12;letter-spacing:-.055em;font-weight:550}.display{font-size:clamp(34px,5.5vw,64px);line-height:1.13;letter-spacing:-.055em;font-weight:520}
:root{--paper:#f5eadd;--ink:#432a28;--muted:#6c5046;--clay:#984431;--rule:#bfa48f;--focus:#8c351c;--hover:#e9d8c4}body{background:var(--paper);color:var(--ink)}.mark{display:inline-flex;align-items:center;gap:9px;font-size:16px}.crest{width:20px;height:23px;border:2px solid var(--clay);border-radius:11px 11px 2px 2px;position:relative}.crest::after{content:"";position:absolute;inset:7px 4px 0;border:1px solid var(--clay);border-radius:7px 7px 0 0}.eyebrow,.small{color:var(--muted)}.title,.display{font-weight:520}.lead{color:var(--muted)}.topline>a{text-decoration:underline;text-underline-offset:4px}
.intro{min-height:105svh;padding-bottom:24px}.cover{display:grid;grid-template-columns:1fr 1.16fr;align-items:center;gap:clamp(18px,5vw,64px);min-height:calc(85svh - 54px);padding-block:clamp(26px,7vh,80px)}.cover h1{margin:.28em 0}.cover .action{margin-top:24px;color:var(--clay)}.cover figure{border-radius:50% 50% 1px 1px;overflow:hidden;background:#d3a278}.cover svg{width:100%;height:clamp(175px,44vh,440px)}#rooms{padding:clamp(18px,5vh,58px) 0 28px;min-height:100svh}.sectionhead{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;border-top:1px solid var(--rule);padding-top:15px}.sectionhead h2{margin-top:5px}.sectionhead a{white-space:nowrap;font-size:13px;text-decoration:underline;text-underline-offset:4px}.gallery{display:grid;grid-template-columns:1.38fr 1fr .9fr;gap:clamp(9px,1.8vw,22px);margin-top:clamp(15px,4vh,38px)}.gallery figure{min-width:0}.gallery svg{width:100%;height:clamp(150px,40vh,390px);background:#cf9c79}.gallery figcaption{display:flex;align-items:baseline;justify-content:space-between;gap:5px;flex-wrap:wrap;border-bottom:1px solid var(--rule);padding:9px 0}.gallery strong{font-size:clamp(16px,2.5vw,25px);font-weight:530}.gallery small{font-size:12px;color:var(--muted)}
@media(prefers-reduced-motion:no-preference){html.js .enter{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:var(--wait,0ms)}html.js .enter.shown{opacity:1;transform:translateY(0)}}
@media(max-width:600px){.cover{grid-template-columns:1fr;padding-block:20px;gap:18px}.cover figure{border-radius:110px 110px 0 0}.cover svg{height:clamp(120px,29svh,230px)}.cover .action{margin-top:13px}.gallery{grid-template-columns:1fr 1fr}.gallery figure:first-child{grid-column:1/-1}.gallery figure:first-child svg{height:clamp(110px,25svh,230px)}.gallery figure:not(:first-child) svg{height:clamp(75px,16svh,145px)}.small{font-size:12px}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.intro,.sectionhead{display:none!important}.screen{width:100%!important;max-width:none!important;padding:0!important}.gallery{grid-template-columns:1fr 1fr 1fr!important;gap:12px!important;margin:0!important;padding:28px 20px!important;height:100vh;align-items:center}.gallery figure{grid-column:auto!important}.gallery svg{height:70vh!important}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
<pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 9 9 0" fill="none" stroke="#f8e4bd" stroke-opacity=".22" stroke-width="1"/></pattern>
<symbol id="veranda" viewBox="0 0 640 360"><rect width="640" height="360" fill="#ac624b"/><path d="M0 0H640V252L0 326Z" fill="#e2ae73"/><path d="M154 257V129A73 73 0 0 1 300 129V252M355 248V113a60 60 0 0 1 120 0v124" fill="#754237"/><path d="M168 255V131a59 59 0 0 1 118 0v121M366 247V115a49 49 0 0 1 98 0v123" fill="#eac68b"/><g fill="none" stroke="#aa7656" stroke-width="3"><path d="M226 75v181m-58-110h118m130-78v175m-50-101h98"/></g><path d="m0 300 640-74v134H0" fill="#bf7b54"/><path d="m0 317 640-89m-640 118 640-114m-210 128 170-121m-342 121 241-108" fill="none" stroke="#e9b77f" stroke-width="3"/><path d="M0 0h75v360H0m460-360h26v245l-26 6m138-251h42v360h-42" fill="#633e35"/><path d="M0 0h640v17H0" fill="#4d342e"/><path d="M0 34h640" stroke="#f3d398" stroke-width="6"/><path d="M0 0h640v360H0" fill="url(#hatch)" opacity=".27"/><g fill="#536344"><path d="M531 260q-5-28-21-44q16 4 23 15q-4-39 7-64q-1 32 2 52q14-31 35-45q-16 23-26 49q14-16 34-18q-27 17-34 46z"/><path d="M506 246h58l-8 37h-41" fill="#90503d"/></g></symbol>
<symbol id="lamp" viewBox="0 0 640 360"><rect width="640" height="360" fill="#564d45"/><path d="M0 0h246v255H0" fill="#8c8e76"/><path d="M27 20h171v197H27" fill="#e6cd9a"/><path d="M82 20v197m60-197v197M27 121h171" fill="none" stroke="#a59170" stroke-width="6"/><path d="M0 274 272 225h368v135H0" fill="#a88768"/><path d="M285 92q67-67 157 0l-13 62H291z" fill="#cfab77"/><path d="M360 152v96m-40 2h82" fill="none" stroke="#d7b884" stroke-width="7"/><path d="M239 258h276v14H239zm18 14h10v76h-10zm237 0h10v76h-10z" fill="#453c35"/><path d="M0 0 640 0v360H0z" fill="url(#hatch)" opacity=".24"/></symbol>
<symbol id="facade" viewBox="0 0 640 360"><rect width="640" height="360" fill="#dba880"/><circle cx="511" cy="64" r="32" fill="#f2d7a0"/><path d="m37 125 256-89 237 51v210H37z" fill="#a75f4d"/><path d="m293 36 237 51v210l-237 38z" fill="#814b43"/><path d="M73 144v90l42-7v-92zm69-22v92l40-8v-96zm69-21v91l42-7V89z" fill="#583b3a"/><path d="M65 253 288 193v136l-223 18z" fill="#c98869"/><g fill="#e3b88b"><path d="m336 103 38 6v67l-38-4zm63 10 38 7v65l-38-5zm63 12 37 6v63l-37-5z"/></g><path d="m0 348 640-67v79H0" fill="#6d6d54"/><path d="M0 0h640v360H0z" fill="url(#hatch)" opacity=".23"/></symbol></defs></svg>
<section class="intro"><div class="screen"><header class="topline"><span class="mark"><i class="crest" aria-hidden="true"></i>回廊旅舍</span><span>住客手册</span></header>
<div class="cover"><div><p class="eyebrow">山城慢住</p><h1 class="title serif">沿着回廊，<br>找到房间。</h1><p class="lead">下滚进入客房图录，留意每张图出现的先后。</p><a class="action" href="#rooms">浏览客房 <span aria-hidden="true">↓</span></a></div>
<figure><svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="暮色中三层砖红色旅舍"><use href="#facade"/></svg></figure></div></div></section>
<section id="rooms" aria-labelledby="rooms-title"><div class="screen"><header class="sectionhead enter"><div><p class="eyebrow">回廊旅舍 · 住客手册</p><h2 class="display serif" id="rooms-title">客房里的光</h2></div><a href="#">回到封面 ↑</a></header>
<div class="gallery"><figure class="enter"><svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="向阳回廊建筑插画"><use href="#veranda"/></svg><figcaption><strong class="serif">向阳回廊</strong><small>午后</small></figcaption></figure>
<figure class="enter"><svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="窗边书桌建筑插画"><use href="#lamp"/></svg><figcaption><strong class="serif">窗边书桌</strong><small>傍晚</small></figcaption></figure>
<figure class="enter"><svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="山城外墙建筑插画"><use href="#facade"/></svg><figcaption><strong class="serif">山城外墙</strong><small>黄昏</small></figcaption></figure></div></div></section>
<script>
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener("click", event => {
    event.preventDefault();
    const section = document.getElementById(link.hash.slice(1)) || document.querySelector(".intro");
    section.scrollIntoView({block:"start", behavior:"instant"});
    section.tabIndex = -1;
    section.focus({preventScroll:true});
  });
}
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const item = entry.target;
      const siblings = Array.from(item.parentElement.children).filter(el => el.classList.contains("enter"));
      item.style.setProperty("--wait", Math.min(siblings.indexOf(item), 4) * 70 + "ms");
      item.classList.add("shown");
      observer.unobserve(item);
    }
  }, {threshold: .08, rootMargin: "0px 0px -8% 0px"});
  document.querySelectorAll(".enter").forEach(item => observer.observe(item));
}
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);const cards=$$('.gallery .enter');cards.forEach(e=>{e.classList.remove('shown');e.style.transitionDelay='0ms'});await wait(150);cards.forEach((e,i)=>{e.style.transitionDelay=i*120+'ms';e.classList.add('shown')});await wait(2700)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};