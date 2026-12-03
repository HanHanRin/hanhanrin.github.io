var e={html:`<!doctype html>
<!-- 随内容高度开合的手风琴。本页以原生 Web API 独立复现，上游项目为 shadcn / shadcn/ui。
     源码 https://github.com/shadcn-ui/ui/blob/968d8cb9dc42ae5d52e8fd356cf84596ec832a26/apps/v4/registry/new-york-v4/ui/accordion.tsx
     公开示例 https://ui.shadcn.com/docs/components/radix/accordion#basic
     上游 MIT 许可 https://github.com/shadcn-ui/ui/blob/968d8cb9dc42ae5d52e8fd356cf84596ec832a26/LICENSE.md -->
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>手风琴随内容高度开合</title>
<style>
* { box-sizing: border-box }
:root { color: #292b24; background: #eaeade; font-family: Inter,"PingFang SC",sans-serif; color-scheme: light }
body { margin: 0; min-height: 100svh; display: grid; place-items: center; padding: clamp(14px,4vw,40px) }
main { width: min(100%, 526px); background: #fcfcf1; border: 1px solid #b2b49e; border-top: 5px solid #606847; border-radius: 3px; padding: clamp(16px,4vw,30px); box-shadow: 3px 5px 0 #72765b18 }
header { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; border-bottom: 1px solid #aeb19b; padding-bottom: 13px }
h1 { margin: 0; font-size: clamp(22px,4.5vw,32px); letter-spacing: -.05em }
header span { font: 13px ui-monospace,monospace; color: #657053 }
article + article { border-top: 1px solid #cdd0bb }
h2 { margin: 0; font-size: inherit }
button { display: flex; align-items: center; gap: 10px; width: 100%; cursor: pointer; border: 0; border-radius: 3px; background: transparent; color: inherit; font-family: inherit; font-weight: 650; font-size: 15px; line-height: 1.4; text-align: left; padding: 13px 2px; min-height: 44px }
button:focus-visible { outline: 2px solid #617540; outline-offset: -2px }
button .mark { width: 13px; height: 13px; flex: none; border: 1px solid #5c634b; background: var(--ink) }
button svg { width: 16px; height: 16px; margin-left: auto; transition: transform 200ms ease; fill: none; stroke: #525741; stroke-width: 1.55 }
button[aria-expanded=true] svg { transform: rotate(180deg) }
.region { overflow: hidden; height: 0 }.region[data-open=true] { height: auto }
.content { padding: 0 0 15px 25px; font-size: 13px; line-height: 1.55; color: #545844 }
.content p { margin: 0 0 9px }.spec { width: min(100%,260px); height: 18px; border: 1px solid #939781 }
.bars { background: repeating-linear-gradient(90deg,#363f32 0 2px,transparent 2px 4px,#363f32 4px 9px, transparent 9px 12px); mask-image: linear-gradient(90deg,#000,transparent) }
.swatches { display: flex }.swatches i { width: 25% }.swatches i:nth-child(1){background:#52abaa}.swatches i:nth-child(2){background:#d995ad}.swatches i:nth-child(3){background:#dcc45b}.swatches i:nth-child(4){background:#363f32}
.fold { background: repeating-linear-gradient(90deg, #f0e6c7 0 20px, #b8a98f 20px 21px, #faf2d4 21px 41px) }
@media (prefers-reduced-motion:reduce) { button svg { transition-duration: 0s } }
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
main{width:78%!important;border:0!important;padding:10px!important}h2 button{padding:10px 2px!important;font-size:14px!important}.content p{display:none!important}.content{padding:10px!important}.spec{height:28px!important}</style></head><body><main><header><h1>印刷工单</h1><span>R–28</span></header>
<article><h2><button id="bt-paper" aria-expanded="true" aria-controls="paper"><span class="mark" style="--ink:#e6d5a1"></span>纸张与规格<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg></button></h2><div class="region" id="paper" role="region" aria-labelledby="bt-paper" data-open="true"><div class="content"><p>米白未涂布纸 · 120 g/m²<br>成品 148 × 210 mm</p><div class="spec bars" aria-hidden="true"></div></div></div></article>
<article><h2><button id="bt-ink" aria-expanded="false" aria-controls="ink"><span class="mark" style="--ink:#82b9ad"></span>油墨与套色<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg></button></h2><div class="region" id="ink" role="region" aria-labelledby="bt-ink" data-open="false" inert><div class="content"><p>四色印刷。按青、品红、黄、黑校对色条。</p><div class="spec swatches" aria-label="青、品红、黄、黑四色打样条"><i></i><i></i><i></i><i></i></div></div></div></article>
<article><h2><button id="bt-bind" aria-expanded="false" aria-controls="bind"><span class="mark" style="--ink:#dfa08b"></span>折页与装订<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg></button></h2><div class="region" id="bind" role="region" aria-labelledby="bt-bind" data-open="false" inert><div class="content"><p>八页折手，骑马钉装订。</p><div class="spec fold" aria-hidden="true"></div></div></div></article>
</main><script>
const buttons = [...document.querySelectorAll('h2 button')];
const animations = new Map();
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function setOpen(button, open) {
  const region = document.getElementById(button.getAttribute('aria-controls'));
  if ((button.getAttribute('aria-expanded') === 'true') === open) return;
  const height = region.getBoundingClientRect().height;
  animations.get(region)?.cancel();
  button.setAttribute('aria-expanded', String(open));
  region.dataset.open = String(open);
  region.inert = !open;
  if (reduced.matches) return;
  const end = open ? region.firstElementChild.getBoundingClientRect().height : 0;
  const anim = region.animate([{height: \`\${height}px\`},{height: \`\${end}px\`}], {duration: 200, easing:'ease-out'});
  animations.set(region, anim);
  anim.onfinish = () => { if (animations.get(region) === anim) animations.delete(region); };
}
for (const [index, button] of buttons.entries()) {
  button.addEventListener('click', () => {
    const willOpen = button.getAttribute('aria-expanded') !== 'true';
    for (const current of buttons) setOpen(current, willOpen && current === button);
  });
  button.addEventListener('keydown', event => {
    const target = { ArrowDown: (index+1)%buttons.length, ArrowUp: (index+buttons.length-1)%buttons.length, Home: 0, End: buttons.length-1 }[event.key];
    if (target !== undefined) { event.preventDefault(); buttons[target].focus(); }
  });
}
reduced.addEventListener('change', () => { if (reduced.matches) { for (const a of animations.values()) a.cancel(); animations.clear(); } });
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);for(const id of ['#bt-ink','#bt-bind','#bt-paper']){click(id);await wait(1300)}}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};