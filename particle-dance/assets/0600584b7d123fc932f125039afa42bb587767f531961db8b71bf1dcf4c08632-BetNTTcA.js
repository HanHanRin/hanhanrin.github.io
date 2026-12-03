var e={html:`<!doctype html>
<!--
SPDX-License-Identifier: MIT
Archive HTML: Copyright (c) 2026 particle dance contributors.
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
-->
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>指针聚光卡片 · Magic UI</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#0c0e14;color:#f4f1fb;font-family:Inter,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}main{max-width:920px;margin:auto;padding:clamp(14px,4vw,38px)}header{display:flex;justify-content:space-between;align-items:end;gap:16px;border-bottom:1px solid #313442;padding-bottom:14px}.eyebrow,.status,.help{font:11px/1.5 ui-monospace,SFMono-Regular,monospace;letter-spacing:.08em}.eyebrow{color:#a9a4bc}h1{margin:5px 0 0;font-size:clamp(25px,5vw,46px);line-height:1.1}.status{color:#d4aee8;text-align:right}.card{--x:-200px;--y:-200px;--size:200px;position:relative;isolation:isolate;overflow:hidden;margin-top:18px;min-height:300px;display:grid;place-items:center;border:1px solid transparent;border-radius:22px;cursor:crosshair;background:linear-gradient(#12151e 0 0) padding-box,radial-gradient(var(--size) circle at var(--x) var(--y),#9e7aff,#fe8bbb,#303442 100%) border-box;touch-action:none}.card::before{content:"";position:absolute;inset:1px;border-radius:21px;background:radial-gradient(var(--size) circle at var(--x) var(--y),rgba(93,77,128,.72),transparent 100%);opacity:var(--visible,0);transition:opacity .3s;pointer-events:none}.content{position:relative;z-index:1;width:min(78%,520px);padding:32px 0}.index{font:12px ui-monospace,monospace;color:#b6adcb}.content h2{margin:14px 0 10px;font-size:clamp(27px,5vw,48px);font-weight:560;letter-spacing:-.04em}.content p{margin:0;color:#b7b5c4;line-height:1.8;font-size:14px}.orb{display:inline-block;width:9px;height:9px;margin-right:8px;border-radius:50%;background:#d797ff;box-shadow:0 0 18px #c879ff}.controls{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:14px}.controls label{display:flex;align-items:center;gap:8px;font-size:12px;color:#d2cddd}input{accent-color:#ba83e6}button{font:12px inherit;font-family:inherit;color:#eee9f6;background:#222430;border:1px solid #484354;border-radius:6px;padding:7px 12px;cursor:pointer}.help{color:#aaa5b8;letter-spacing:.02em}.credits{margin-top:10px;font-size:10px;color:#918b9f}.credits a{color:inherit}:focus-visible{outline:3px solid #d69cff;outline-offset:4px}@media(max-width:480px){.card{min-height:280px}.content{width:82%;padding:22px 0}.status{font-size:9px}.controls{gap:8px}}@media(prefers-reduced-motion:reduce){.card::before{transition:none}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>.controls,main>.help,main>.credits{display:none!important}
#card,#viewport,.stage{width:100%!important;height:100vh!important;min-height:0!important;margin:0!important;border:0!important;border-radius:0!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
</style></head><body><main>
<header><div><span class="eyebrow">MAGIC UI / MAGIC CARD</span><h1>指针经过，边缘亮起</h1></div><div class="status" id="status">等待指针<br>GRADIENT / 200 PX</div></header>
<section class="card" id="card" tabindex="0" role="group" aria-label="聚光卡片，移动指针或用方向键移动光斑" data-active="false">
<div class="content"><span class="index"><i class="orb"></i>FOCUS NOTE · 026</span><h2>把重点放在<br>正在发生的地方</h2><p>指针经过时，聚光位置随指针移动，卡片边缘被局部照亮。离开画面后，光斑自然退场。</p></div>
</section>
<div class="controls"><label for="size">聚光半径 <input id="size" type="range" min="120" max="320" value="200" step="10"><output id="sizeOut">200 px</output></label><button id="reset" type="button">重置光斑</button></div>
<p class="help">在卡片内移动指针；键盘聚焦卡片后，也可用方向键移动光斑。</p>
<details class="credits"><summary>来源与许可</summary><p>Magic UI 的 Magic Card 采用 MIT。本档案用原生 CSS 变量与 Pointer Events 独立复现。<a href="https://magicui.design/docs/components/magic-card">官方示例</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/apps/www/registry/magicui/magic-card.tsx">固定版本源码</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/LICENSE.md">许可原文</a></p></details>
</main><script>
const card=document.querySelector('#card'),size=document.querySelector('#size'),status=document.querySelector('#status');
let x=-200,y=-200,active=false;
function draw(){card.style.setProperty('--x',x+'px');card.style.setProperty('--y',y+'px');card.style.setProperty('--size',size.value+'px');card.style.setProperty('--visible',active?'1':'0');card.dataset.active=String(active);card.dataset.x=String(Math.round(x));card.dataset.y=String(Math.round(y));status.innerHTML=(active?'光斑已定位':'等待指针')+'<br>GRADIENT / '+size.value+' PX';document.querySelector('#sizeOut').textContent=size.value+' px'}
function point(event){const r=card.getBoundingClientRect();x=event.clientX-r.left;y=event.clientY-r.top;active=true;draw()}
card.addEventListener('pointermove',point);card.addEventListener('pointerenter',point);card.addEventListener('pointerleave',()=>{active=false;x=-Number(size.value);y=x;draw()});
card.addEventListener('keydown',e=>{const r=card.getBoundingClientRect();if(!active){x=r.width/2;y=r.height/2;active=true}const step=18;if(e.key==='ArrowLeft')x-=step;else if(e.key==='ArrowRight')x+=step;else if(e.key==='ArrowUp')y-=step;else if(e.key==='ArrowDown')y+=step;else return;e.preventDefault();x=Math.max(0,Math.min(r.width,x));y=Math.max(0,Math.min(r.height,y));draw()});
size.addEventListener('input',draw);document.querySelector('#reset').onclick=()=>{active=false;x=y=-Number(size.value);draw()};draw();
<\/script><script data-gallery-playback>
(()=>{const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const card=document.querySelector('#card');
function point(x,y){const r=card.getBoundingClientRect();card.dispatchEvent(new PointerEvent('pointermove',{clientX:r.left+x*r.width,clientY:r.top+y*r.height,bubbles:true}))}
function sweep(from,to,ms){return new Promise(resolve=>{const start=performance.now();function frame(now){const t=Math.min(1,(now-start)/ms),e=t*t*(3-2*t);point(from[0]+(to[0]-from[0])*e,from[1]+(to[1]-from[1])*e);document.documentElement.dataset.demoProgress=t.toFixed(2);if(t<1)requestAnimationFrame(frame);else resolve()}requestAnimationFrame(frame)})}

async function run(){document.documentElement.dataset.galleryReady='true';if(matchMedia('(prefers-reduced-motion: reduce)').matches){point(.62,.45);return}await wait(180);while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);await sweep([.16,.72],[.84,.24],1800);await sweep([.84,.24],[.18,.35],1500)}}
addEventListener('load',()=>requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message})),{once:true});})();
<\/script></body></html>
`};export{e as default};