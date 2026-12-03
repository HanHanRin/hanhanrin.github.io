var e={html:`<!doctype html>
<!-- 遮罩渐现的右侧资料抽屉。本页以原生 Web API 独立复现，上游项目为 shadcn / shadcn/ui。
     源码 https://github.com/shadcn-ui/ui/blob/968d8cb9dc42ae5d52e8fd356cf84596ec832a26/apps/v4/registry/new-york-v4/ui/sheet.tsx
     公开示例 https://ui.shadcn.com/docs/components/radix/sheet#side
     上游 MIT 许可 https://github.com/shadcn-ui/ui/blob/968d8cb9dc42ae5d52e8fd356cf84596ec832a26/LICENSE.md -->
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>从右侧滑入的藏品资料抽屉</title>
<style>
* { box-sizing: border-box }
:root { color: #152f3c; background: #dae6e5; font-family: Inter,"PingFang SC",sans-serif; color-scheme: light }
body { margin: 0; min-height: 100svh; display: grid; place-items: center; padding: clamp(15px, 4vw, 42px) }
main { width: min(100%, 600px) }.print { padding: 8px; background: #fffcec; box-shadow: 0 3px 12px #293f451a; border: 1px solid #b9c6bf }
.print svg { display: block; width: 100%; height: clamp(116px,34vmin,232px) }
.bar { margin-top: 15px; display: flex; align-items: center; justify-content: space-between; gap: 8px }
h1 { margin: 0; font: 650 clamp(20px,4.6vw,30px)/1.3 Inter,"PingFang SC",sans-serif; letter-spacing: -.05em }
button { border: 1px solid #405c64; border-radius: 5px; min-height: 38px; font: 550 14px/1.3 Inter,"PingFang SC",sans-serif; padding: 7px 13px; color: #f3f8ed; background: #21485b; cursor: pointer }
button:focus-visible { outline: 3px solid #b96035; outline-offset: 2px }
dialog { position: fixed; inset: 0; margin: 0; padding: 0; border: 0; width: 100vw; max-width: none; height: 100dvh; max-height: none; overflow: hidden; background: transparent; color: inherit }
dialog::backdrop { background: transparent }.veil { position: absolute; inset: 0; background: rgb(15 29 35 / .50) }
.sheet { position: absolute; inset-block: 0; right: 0; width: min(77vw,365px); background: #fcf7e8; border-left: 1px solid #9baaa3; padding: clamp(16px,4.5vw,32px); overflow-y: auto; display: flex; flex-direction: column; justify-content: center; box-shadow: -9px 0 35px #18333722 }
.inner { margin-block: auto }.inner header { display: flex; justify-content: space-between; align-items: flex-start; gap: 6px }.inner h2 { margin: 0; font-size: clamp(21px,4.3vw,30px); letter-spacing: -.05em }.close { min-width: 34px; min-height: 34px; padding: 0; font-size: 22px; border-color: #aab3a5; background: transparent; color: #31464a }
.kicker { margin: 0 0 6px; font: 12px/1.5 ui-monospace,monospace; color: #54746e; letter-spacing: .06em }
.swatch { height: 30px; margin: 22px 0 12px; background: linear-gradient(90deg,#d5e7df 0 32%,#769a9b 32% 58%,#335d70 58% 80%,#d99b75 80%) }
dl { margin: 0; font-size: 14px }dl div { display: grid; grid-template-columns: 3em 1fr; gap: 8px; padding: 9px 0; border-bottom: 1px solid #cbd0c1 }dt { color: #576e6b }dd { margin: 0; word-break: break-word }
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.print{border:0!important;padding:0!important;box-shadow:none!important}.print svg{height:100vh!important}.bar{display:none!important}.sheet header{display:flex!important}.sheet .kicker,.sheet dl,.sheet h2,#close{display:none!important}.inner{display:grid;align-content:center;height:100%}.swatch{height:100px!important}</style></head><body><main>
<div class="print"><svg viewBox="0 0 600 245" preserveAspectRatio="xMidYMid slice" role="img" aria-label="木刻风格的海岬、落日与潮水">
<rect width="600" height="245" fill="#cee0d7"/><circle cx="406" cy="77" r="37" fill="#db9774"/><path d="M0 124Q75 108 148 122T284 120T460 116T600 119V245H0Z" fill="#82a3a0"/><path d="M0 148Q106 133 180 148T333 148T491 143T600 138M0 158Q95 150 191 161T359 158T599 155" fill="none" stroke="#d5e2ce" stroke-width="2"/><path d="M306 221 388 191 414 169 453 159 484 135 532 121 565 94 600 86V245H0Z" fill="#395f6e"/><path d="M0 197 48 184 73 174 148 166 193 154 219 154 252 141 293 146 257 160 217 170 193 177 104 188 52 201 0 207Z" fill="#557c80"/><path d="m388 204 57-22 55-27 54-21m-112 58 64-24 43-13m-49 37 54-16" fill="none" stroke="#9bb5a9" stroke-width="1.4"/>
</svg></div><div class="bar"><h1>海岸底片</h1><button id="open" aria-haspopup="dialog" aria-controls="details">藏品资料</button></div>
</main><dialog id="details" aria-labelledby="sheet-title"><div class="veil" id="veil"></div><section class="sheet" id="sheet"><div class="inner"><p class="kicker">COAST / 017</p><header><h2 id="sheet-title">海岬的落日</h2><button class="close" id="close" aria-label="关闭资料" autofocus>×</button></header><div class="swatch" aria-label="灰绿、浅青、海蓝、橙红色板"></div><dl><div><dt>编号</dt><dd>CO–017</dd></div><div><dt>媒材</dt><dd>四色木刻</dd></div><div><dt>系列</dt><dd>海岸观察</dd></div></dl></div></section></dialog>
<script>
const trigger = document.querySelector('#open');
const dialog = document.querySelector('#details');
const sheet = document.querySelector('#sheet');
const veil = document.querySelector('#veil');
const closeButton = document.querySelector('#close');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let phase = 'closed', effects = [];
function animateLayer(opening) {
  const fromX = opening ? 'translateX(100%)' : getComputedStyle(sheet).transform;
  const opacity = opening ? 0 : Number(getComputedStyle(veil).opacity);
  effects.forEach(anim => anim.cancel());
  const duration = reduced.matches ? 0 : opening ? 500 : 300;
  const options = {duration, easing:'ease-in-out', fill:'both'};
  effects = [sheet.animate([{transform: fromX},{transform: opening ? 'translateX(0)' : 'translateX(100%)'}],options), veil.animate([{opacity},{opacity: opening ? 1 : 0}], options)];
  return Promise.all(effects.map(a => a.finished)).then(() => true, () => false);
}
trigger.addEventListener('click', async () => {
  if (dialog.open) return;
  phase = 'opening'; dialog.showModal(); closeButton.focus();
  if (await animateLayer(true)) phase = 'open';
});
async function closeSheet() {
  if (phase === 'closed' || phase === 'closing') return;
  phase = 'closing'; if (!await animateLayer(false)) return;
  dialog.close(); effects.forEach(anim => anim.cancel()); effects = []; phase = 'closed'; trigger.focus();
}
closeButton.addEventListener('click', closeSheet); veil.addEventListener('click', closeSheet);
dialog.addEventListener('cancel', event => { event.preventDefault(); closeSheet(); });
reduced.addEventListener('change', () => { if (reduced.matches) effects.forEach(a => a.finish()); });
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('#open');await wait(1600);click('#close');await wait(1400)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};