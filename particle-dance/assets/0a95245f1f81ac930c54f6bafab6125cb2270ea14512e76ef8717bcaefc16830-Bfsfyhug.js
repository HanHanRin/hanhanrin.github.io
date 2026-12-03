var e={html:`<!doctype html>
<!--
SPDX-License-Identifier: MIT
Archive HTML and original illustrations: Copyright (c) 2026 particle dance contributors.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
-->
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>图版卡片连续展开 · Motion-Primitives</title>
<style>
:root{--paper:#f4edde;--ink:#302b2a;--muted:#796f64;--coral:#ac513c}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:Inter,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}main{max-width:970px;margin:auto;padding:clamp(14px,3.5vw,37px)}header{border-bottom:1px solid #776b5d;padding-bottom:9px}.eyebrow,.stock{font:10px/1.45 ui-monospace,SFMono-Regular,monospace;letter-spacing:.1em;color:#6f6257}h1,h2,p{margin:0}h1,h2,.cardTitle{font-family:"Songti SC",STSong,serif}h1{font-size:clamp(28px,4.7vw,46px);font-weight:600;line-height:1.2;margin-top:2px}.mat{min-height:218px;height:clamp(205px,49vh,340px);position:relative;display:grid;place-items:center;overflow:hidden;margin:12px 0;border:1px solid #c4b6a1;background-color:#ddd3bf;background-image:radial-gradient(#bcb09e .7px,transparent .7px);background-size:7px 7px}.stamp{width:min(66%,243px);padding:9px 9px 8px;appearance:none;background:#fff8ea;border:1px solid #bead97;box-shadow:1px 4px 9px #4939222c;cursor:zoom-in;color:var(--ink);text-align:left;border-radius:2px}.stamp:hover{border-color:#795645}.stamp svg{width:100%;display:block;aspect-ratio:1.95;border:1px solid #d8c5ae}.cardFoot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 2px 0}.cardTitle{font-size:22px;font-weight:650}.cardAction{font:11px/1.3 inherit;color:#624b40}.openIcon{font-size:17px}.controls{display:flex;align-items:center;flex-wrap:wrap;gap:9px 16px;font-size:13px}.controls label{display:flex;align-items:center;gap:7px}input{width:92px;accent-color:var(--coral)}output{min-width:43px;font:11px ui-monospace,monospace}.btn{min-height:32px;border:1px solid #8b7669;color:#433830;padding:4px 10px;background:#f7efdf;border-radius:3px;cursor:pointer;font-family:inherit}.info{font-size:11px;color:#655e54;line-height:1.6;margin-top:8px}.credits{margin-top:9px;font-size:10px;color:#786e63}.credits a{color:inherit}.credits p{line-height:1.65}summary{display:inline-block;cursor:pointer}:focus-visible{outline:3px solid #a54933;outline-offset:3px}
dialog{width:min(690px,calc(100vw - 28px));max-height:calc(100dvh - 26px);padding:0;border:0;border-radius:3px;margin:auto;background:transparent;color:var(--ink);overflow:visible}dialog::backdrop{background:rgba(49,43,39,.57)}dialog[open]::backdrop{animation:veil .18s both}@keyframes veil{from{background:rgba(49,43,39,.03)}to{background:rgba(49,43,39,.57)}}.panel{border:1px solid #baa58c;box-shadow:0 12px 45px #3226184a;border-radius:3px;background:#fff8ea;transform-origin:0 0;overflow:auto;max-height:calc(100dvh - 26px);padding:clamp(13px,2.8vw,24px)}.panelhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.panelhead span{color:#765f4c}.panelhead button{min-height:30px}.master{display:block;width:100%;height:clamp(100px,34vh,270px);background:#ead2b3}.panelMeta{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px 15px;border-bottom:1px solid #c7b8a4;padding:11px 0 9px}.panelMeta h2{font-size:clamp(24px,4vw,38px);line-height:1.1}.bodycopy{line-height:1.7;color:#64574c;font-size:13px;margin:9px 0}.panel .stock{color:#7c6552}.panelFoot{text-align:right}.panelFoot button{min-height:29px}.stamp[aria-expanded=true]{visibility:hidden}@media(max-width:450px){.stamp{width:min(79%,218px)}.stock,.eyebrow{font-size:9px}.info{font-size:10px}.panelMeta{gap:6px}.bodycopy{font-size:12px}.controls{gap:8px}.panelhead{margin-bottom:7px}}@media(prefers-reduced-motion:reduce){dialog[open]::backdrop{animation:none}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.mat{height:100vh!important;min-height:0!important;margin:0!important;border:0!important}.cardFoot,.panelhead,.paneltext,.panelFoot,.panelMeta,.meta,.panel p,.panel h2,.panel footer{display:none!important}#detail{max-width:80vw!important;width:80vw!important;padding:0!important}#panel{padding:0!important}.master{width:100%;display:block;height:auto!important}</style></head><body><main>
<header><span class="eyebrow">MOTION-PRIMITIVES / MORPHING DIALOG</span><h1>版画近看</h1></header>
<section class="mat" aria-label="版画缩略卡"><button id="trigger" class="stamp" type="button" aria-haspopup="dialog" aria-expanded="false" aria-label="展开《晚潮》图版"><svg class="smallprint" viewBox="0 0 400 205" role="img" aria-label="夕阳与靛蓝水纹"></svg><span class="cardFoot"><strong class="cardTitle">晚潮</strong><span class="cardAction">展开图版 <span class="openIcon" aria-hidden="true">↗</span></span></span></button></section>
<div class="controls"><label for="duration">转场时长 <input type="range" id="duration" min="200" max="1000" step="50" value="550"><output id="ms">550 ms</output></label><button class="btn" id="restart" type="button">重播展开</button></div>
<p class="info">轻触卡片或聚焦后按回车放大。点击图外、关闭按钮或按 Esc，图版会缩回原处。</p>
<details class="credits"><summary>来源与许可</summary><p>Motion-Primitives 的 Morphing Dialog 采用 MIT。此处使用原生 dialog 和 Web Animations 独立复现，版画为本页原创。 <a href="https://motion-primitives.com/docs/morphing-dialog">官方示例</a> · <a href="https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/morphing-dialog.tsx">固定版本源码</a> · <a href="https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/LICENCE.md">上游许可</a></p></details>
</main><dialog id="detail" aria-labelledby="printTitle"><section class="panel" id="panel"><div class="panelhead"><span class="eyebrow">版画图录 / 套色习作</span><button type="button" class="btn" id="close">关闭 ×</button></div>
<svg class="master" viewBox="0 0 400 205" preserveAspectRatio="xMidYMid slice" role="img" aria-label="放大的晚潮版画"></svg>
<div class="panelMeta"><h2 id="printTitle">晚潮</h2><span class="stock">赭红 × 靛蓝</span></div><p class="bodycopy">赭红色从水平线后升起。近处的靛蓝水纹逐渐变粗，露出纸面的浅色，形成起伏的浪尖。</p><div class="panelFoot"><button type="button" class="btn" id="againIn">重播转场</button></div></section></dialog>
<script>
const q=s=>document.querySelector(s),ns='http://www.w3.org/2000/svg';
function add(parent,tag,attrs){const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);parent.append(el);return el;}
function drawPrint(svg){
 add(svg,'rect',{width:400,height:205,fill:'#e5c29e'});
 for(let i=0;i<15;i++){const y=6+i*6;add(svg,'path',{d:'M0 '+y+'H400',stroke:i%3===0?'#d2a17f':'#efd2ae','stroke-width':i%3===0?.75:1.15});}
 add(svg,'circle',{cx:265,cy:79,r:59,fill:'#bd573d'});
 for(let i=0;i<4;i++){const y=63+i*10;add(svg,'path',{d:'M'+(210-i*3)+' '+y+' Q246 '+(y+2)+' '+(254+i*11)+' '+y,fill:'none',stroke:'#e7c19e','stroke-width':.75});}
 const hill='M0 98Q31 91 62 95T119 89Q151 82 171 90T236 95Q269 92 300 96T364 91L400 86V120H0Z';
 add(svg,'path',{d:hill,fill:'#767e7b'});
 add(svg,'path',{d:'M0 105Q62 94 100 102T181 105T251 102Q289 100 325 106T400 103V205H0Z',fill:'#ead0ac'});
 for(let i=0;i<31;i++){
  const yy=107+i*3.42,amp=.75+i*.15;let d='';
  for(let x=-5;x<=405;x+=5){
   const fold=2.3*Math.sin(x/53+i*.16)+1.2*Math.sin(x/21-i*.35);
   const y=yy+fold+amp*Math.sin(x/(17+i*.15)-i*.4+Math.sin(x/75)*.9);
   d+=(x===-5?'M':'L')+x+' '+y.toFixed(2);
  }
  add(svg,'path',{d,fill:'none',stroke:i%6===0?'#7e786a':'#354650','stroke-width':.8+i*.078,'stroke-linecap':'round'});
 }
}
drawPrint(q('.smallprint'));drawPrint(q('.master'));
const trigger=q('#trigger'),dialog=q('#detail'),panel=q('#panel'),duration=q('#duration'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let anim,epoch=0,closing=false;
function tween(opening){
 const generation=++epoch;
 if(anim)anim.cancel();
 const small=trigger.getBoundingClientRect(),large=panel.getBoundingClientRect();
 const move='translate('+(small.left-large.left)+'px,'+(small.top-large.top)+'px) scale('+(small.width/large.width)+','+(small.height/large.height)+')';
 const collapsed={transform:move,opacity:.83},expanded={transform:'none',opacity:1};
 const time=motion.matches?0:Number(duration.value)*(opening?1:.78);
 anim=panel.animate(opening?[collapsed,expanded]:[expanded,collapsed],{duration:time,easing:opening?'cubic-bezier(.2,.76,.25,1)':'cubic-bezier(.6,0,.55,.98)',fill:'both'});
 anim.finished.then(()=>{
  if(generation!==epoch)return;
  anim.cancel();anim=undefined;
  if(!opening){closing=false;trigger.setAttribute('aria-expanded','false');dialog.close();trigger.focus({preventScroll:true});}
 }).catch(()=>{});
}
function openPrint(){
 if(!dialog.open)dialog.showModal();
 trigger.setAttribute('aria-expanded','true');closing=false;tween(true);
}
function closePrint(){if(!dialog.open||closing)return;closing=true;tween(false);}
trigger.onclick=openPrint;q('#restart').onclick=openPrint;q('#againIn').onclick=openPrint;q('#close').onclick=closePrint;
dialog.addEventListener('cancel',e=>{e.preventDefault();closePrint();});
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePrint();});
duration.oninput=()=>q('#ms').textContent=duration.value+' ms';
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('#trigger');await wait(1400);click('#close');await wait(1400)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};