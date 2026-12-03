var e={html:`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>野外笔记 · 随滚动收拢的字标</title>
<!-- 上游 nangongwentian-fe · anthropic-style-personal-website · MIT。本文独立实现，插画和内容原创。 -->
<style>
:root{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft Yahei",sans-serif;color-scheme:light}*{box-sizing:border-box}body,h1,h2,h3,p,figure{margin:0}button,a{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--focus,#1d64b0);outline-offset:4px}button:disabled{cursor:default}a{text-decoration:none}button{touch-action:manipulation}svg{display:block;max-width:100%}[hidden]{display:none!important}body{overflow-wrap:break-word}span[lang=en]{white-space:nowrap}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%);white-space:nowrap}.screen{width:min(100% - clamp(28px,8vw,104px),1040px);margin-inline:auto}.topline{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:54px;border-bottom:1px solid var(--rule,#9997);font-size:13px}.mark{font-weight:650}.serif{font-family:Georgia,"Songti SC","STSong","Noto Serif CJK SC",serif}.small{font-size:13px;line-height:1.65}.lead{font-size:clamp(14px,1.8vw,18px);line-height:1.65}.action{display:inline-flex;align-items:center;justify-content:center;gap:.65em;min-height:42px;padding:9px 16px;background:transparent;border:1px solid currentColor;border-radius:99px}.action:hover{background:var(--hover,#0001)}.eyebrow{font-size:12px;line-height:1.5;letter-spacing:.08em}.title{font-size:clamp(32px,6vw,72px);line-height:1.12;letter-spacing:-.055em;font-weight:550}.display{font-size:clamp(34px,5.5vw,64px);line-height:1.13;letter-spacing:-.055em;font-weight:520}
:root{--paper:#f5f3ec;--ink:#24261e;--muted:#5c5e53;--rule:#bcbeb0;--focus:#366750;--hover:#e9e8dc}body{background:var(--paper);color:var(--ink)}.lead,.eyebrow,.small{color:var(--muted)}.display,.title{font-weight:600}.seam{border-top:1px solid var(--rule)}.art svg{width:100%;height:100%}.art{overflow:hidden}
.mast{position:sticky;top:0;z-index:2;background:var(--paper);border-bottom:1px solid var(--rule)}.mast .topline{border:0;min-height:clamp(54px,10vh,74px)}.mast .small{text-decoration:underline;text-underline-offset:4px}.word{display:inline-flex;align-items:baseline;font:bold clamp(24px,3.7vw,44px)/1 Georgia,"Times New Roman",serif;letter-spacing:-.06em;white-space:nowrap;gap:0}.fragment{display:inline-block;overflow:hidden;max-width:var(--part);opacity:1;transform-origin:left;transform:scaleX(1);transition-property:max-width,opacity,transform;transition-duration:420ms;transition-timing-function:cubic-bezier(.22,1,.36,1)}.word[data-compact=true] .fragment{max-width:0;opacity:0;transform:scaleX(.75)}
.cover,.article{min-height:calc(100svh - 50px);padding-block:clamp(22px,8vh,70px)}.spread{display:grid;grid-template-columns:1fr 1.07fr;align-items:center;gap:clamp(18px,4.8vw,66px)}.spread h1,.spread h2{margin:.18em 0 .27em}.spread .art{height:clamp(165px,52vh,425px);border:1px solid #424a3c30;border-radius:4px}.spread .action{margin-top:19px}.article{scroll-margin-top:calc(54px + 4vh)}.article .lead{max-width:29em}.footerline{display:flex;gap:12px;justify-content:space-between;padding:10px 0;border-top:1px solid var(--rule);font-size:12px;color:var(--muted);margin-top:clamp(14px,5vh,46px)}
@media(max-width:630px){.spread{grid-template-columns:1fr;gap:18px}.spread .art{height:clamp(115px,28vh,210px)}.spread .action{margin-top:13px}.cover,.article{padding-block:19px;min-height:calc(100svh - 46px)}.article{scroll-margin-top:54px}.word{font-size:clamp(20px,6vw,33px)}}
@media(prefers-reduced-motion:reduce){.fragment{transition:none}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.mast{position:fixed!important;top:34%!important;width:100%;border:0!important;background:transparent!important}.mast .screen{padding:15px!important;justify-content:center!important}.mast .small,main{display:none!important}.word{font-size:clamp(24px,5.1vw,36px)!important}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
<pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#303329" opacity=".27"/></pattern>
<symbol id="coast" viewBox="0 0 620 310"><rect width="620" height="310" fill="#d7d8bb"/><path d="M0 35q90 82 175 53t130 9q54 28 36 78t49 63q68 15 97 72H0Z" fill="#627967"/><path d="M0 90q94 67 180 42t111 3q35 27 15 69t45 70l52 36H0Z" fill="#304e45"/><g fill="none" stroke="#5b695b" stroke-width="1.6"><path d="M0 12q94 81 186 51t143 17q64 43 44 89t61 48q68 14 104 93"/><path d="M38 0q76 64 145 45t158 11q69 38 65 86t40 47q75 22 135 121"/><path d="M91 0q38 32 90 23t165 12q94 44 88 89t40 40q85 27 140 125"/><path d="M198 0q81-10 154 15q104 39 113 94t41 40q54 16 114 95"/></g><g stroke="#d9ddbf" stroke-width="1.3" fill="none"><path d="M0 130q90 59 185 32t86 15t2 68t67 65"/><path d="M0 153q87 59 171 35t76 19t6 65t42 38"/><path d="M0 182q97 45 171 27t51 35t15 66"/></g><rect width="620" height="310" fill="url(#dots)"/><g stroke="#263a35" fill="none" stroke-width="2"><circle cx="517" cy="59" r="17"/><path d="M517 30v59m-28-30h56m-28-17v17l11 9"/></g></symbol>
<symbol id="stone" viewBox="0 0 620 310"><rect width="620" height="310" fill="#e0b69a"/><g fill="none" stroke="#936751" stroke-width="1.3"><path d="M0 248q106-12 168-67t145-58t133-63t174-32M0 270q115-12 179-67t139-57t141-67t161-29M0 294q121-8 195-67t131-59t146-67t148-27"/><path d="M0 174q85-7 152-66T282 55T422 0m-422 198q84-7 154-66t135-55T440 0"/></g><path d="m150 246 48-105 76-28 89 37 25 97-84 27z" fill="#79523e"/><path d="m198 141 74 26 91-17-89-37z" fill="#ae7f5e"/><path d="m272 167 32 107 84-27-25-97z" fill="#4d4135"/><path d="m373 195 38-71 73 11 38 70-68 36z" fill="#9e7654"/><path d="m411 124 37 62 74 19-38-70z" fill="#c39770"/><rect width="620" height="310" fill="url(#dots)"/></symbol></defs></svg>
<header class="mast"><div class="screen topline"><a class="word" href="#home" aria-label="Woven Field Notes，回到页首" data-compact="false"><span aria-hidden="true">W</span><span class="fragment" aria-hidden="true" style="--part:2.34em">oven&nbsp;</span><span aria-hidden="true">F</span><span class="fragment" aria-hidden="true" style="--part:1.84em">ield&nbsp;</span><span aria-hidden="true">N</span><span class="fragment" aria-hidden="true" style="--part:1.65em">otes</span></a><a class="small" href="#entry">观察记录 ↓</a></div></header>
<main class="screen"><section class="cover" aria-labelledby="home"><div class="spread"><div><p class="eyebrow">野外笔记 · 海岸印刷研究</p><h1 class="title serif" id="home">潮线上的<br>纸上测绘。</h1><p class="lead">往下翻，页眉里的三个单词会收拢为首字母。</p><a class="action" href="#entry">翻到观察记录 ↓</a></div><figure class="art"><svg viewBox="0 0 620 310" preserveAspectRatio="xMidYMid slice" role="img" aria-label="海湾轮廓的分层套色木刻"><use href="#coast"/></svg></figure></div></section>
<section class="article" id="entry" aria-labelledby="entry-title"><div class="spread"><div><p class="eyebrow">海岸观察记录</p><h2 id="entry-title" class="display serif">岸边石样</h2><p class="lead">退潮后，裸露的石面留下深浅不同的边界。粗粒纸上的三层套印，分别记下它们的朝向、反光与投影。</p><a class="action" href="#home">展开页眉字标 ↑</a></div><figure class="art"><svg viewBox="0 0 620 310" preserveAspectRatio="xMidYMid slice" role="img" aria-label="海岸石样及等高线的双色版画"><use href="#stone"/></svg></figure></div><div class="footerline"><span>标本记录 · 潮间带</span><span>木版套印</span></div></section></main>
<script>
const mark = document.querySelector(".word");
let scheduled = false;
function update() {
  mark.dataset.compact = String(window.scrollY > 1);
  scheduled = false;
}
addEventListener("scroll", () => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(update);
}, {passive:true});
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener("click", event => {
    event.preventDefault();
    const target = document.getElementById(link.hash.slice(1));
    if (target.id === "home") window.scrollTo({top:0, behavior:"instant"});
    else target.scrollIntoView({block:"start", behavior:"instant"});
    target.tabIndex = -1;
    target.focus({preventScroll:true});
  });
}
update();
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);$('.word').dataset.compact='true';await wait(1600);$('.word').dataset.compact='false';await wait(1600)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};