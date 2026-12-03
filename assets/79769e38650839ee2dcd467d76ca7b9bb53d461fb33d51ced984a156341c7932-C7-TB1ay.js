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
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>岩样滑入视口显影 · Motion-Primitives</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#ece9dd;color:#252d27;font-family:Inter,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}main{max-width:960px;margin:auto;padding:clamp(12px,3vw,33px)}header{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;border-bottom:1px solid #515a4e;padding-bottom:9px}.mono,.scale,.samplecode{font:600 10px/1.45 ui-monospace,SFMono-Regular,monospace;letter-spacing:.09em}.mono{color:#62685b}h1,h2,p{margin:0}h1,h2{font-family:"Songti SC",STSong,"Noto Serif CJK SC",serif;font-weight:640}h1{font-size:clamp(26px,4.2vw,43px);line-height:1.18;margin-top:3px}.number{color:#526349;white-space:nowrap}.port{--port:clamp(208px,52vh,335px);height:var(--port);overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y proximity;scrollbar-width:thin;scrollbar-color:#899580 #f4f1e7;background:#dedfd2;border:1px solid #a3ab98;margin:12px 0}.entry{height:var(--port);scroll-snap-align:start;padding:clamp(11px,2.5vw,21px);display:grid;place-items:stretch}.sheet{border:1px solid #b4b6a7;display:grid;grid-template-columns:1.18fr .82fr;align-items:stretch;background:#f8f4e8;overflow:hidden}.artwrap{position:relative;min-width:0;overflow:hidden;background:var(--shade)}.art{display:block;width:100%;height:100%}.samplecode{color:var(--pencil);font-size:11px}.notes{padding:clamp(12px,3vw,29px);align-self:center}.notes h2{font-size:clamp(24px,4.6vw,51px);line-height:1.22;margin:4px 0 10px}.notes p{font-size:clamp(11px,1.7vw,15px);line-height:1.68;color:#51564e}.band{margin-top:16px;width:60%;height:8px;background:repeating-linear-gradient(90deg,#485549 0px,#485549 2px,transparent 2px,transparent 10px);border-bottom:1px solid #677161}.anim .sheet{opacity:.09;transform:translateY(20px);transition:opacity .62s ease,transform .62s cubic-bezier(.2,.72,.28,1)}.anim .entry[data-entered="true"] .sheet{opacity:1;transform:translateY(0)}.controls{display:flex;align-items:center;flex-wrap:wrap;gap:7px 11px;font-size:12px}button,select{font-family:inherit;min-height:32px;padding:4px 8px;border:1px solid #798577;border-radius:3px;color:#2b372e;background:#f2f1e5}button{cursor:pointer}button:disabled{opacity:.45;cursor:auto}#next{background:#344b3b;color:#fcf7e8;border-color:#344b3b}label{display:inline-flex;align-items:center;gap:4px}input{accent-color:#536a52}.info{margin-top:8px;font-size:11px;color:#555e51}.credits{margin-top:10px;font-size:10px;color:#686e62}.credits p{line-height:1.7;padding-top:5px}.credits a{color:inherit}summary{cursor:pointer;display:inline-block}:focus-visible{outline:3px solid #a24d2d;outline-offset:3px}@media(max-width:500px){.entry{padding:9px}.sheet{grid-template-columns:1.06fr .94fr}.notes{padding:9px}.notes h2{font-size:23px;margin-bottom:7px}.samplecode{font-size:8px;letter-spacing:.03em}.notes p{font-size:11px}.band{margin-top:10px;height:5px}.mono,.number{font-size:9px}.controls{gap:7px}.number{letter-spacing:0}}
@media(prefers-reduced-motion:reduce){.anim .sheet,.anim .entry[data-entered] .sheet{opacity:1;transform:none;transition:none}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.port{--port:100vh!important;height:100vh!important;margin:0!important;border:0!important}.notes p,.samplecode{display:none!important}.entry{padding:18px!important}.notes{padding:12px!important}.notes h2{font-size:23px!important}</style></head><body><main><header><div><span class="mono">MOTION-PRIMITIVES / IN VIEW</span><h1>岩样观察簿</h1></div><span id="pageNumber" class="mono number">图版 01 / 03</span></header>
<section class="port" id="port" tabindex="0" aria-label="岩样滚动区，可使用上下方向键、翻页键或滚动浏览">
<article class="entry" style="--shade:#b8c6ae;--pencil:#536952"><div class="sheet"><div class="artwrap"><svg class="art" data-type="ripples" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" aria-label="连续起伏的细密波纹" role="img"></svg></div><div class="notes"><span class="samplecode">SEDIMENT / 01</span><h2>波纹砂岩</h2><p>从左到右追踪一条波脊，观察相邻条纹的间隔与转向。</p><div class="band" aria-hidden="true"></div></div></div></article>
<article class="entry" style="--shade:#bc7658;--pencil:#955338"><div class="sheet"><div class="artwrap"><svg class="art" data-type="layers" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" aria-label="成组的斜线被层面分隔" role="img"></svg></div><div class="notes"><span class="samplecode">STRATA / 02</span><h2>交错层理</h2><p>寻找截断斜线的层面，比较上下两组纹理的倾斜方向。</p><div class="band" aria-hidden="true"></div></div></div></article>
<article class="entry" style="--shade:#849096;--pencil:#495c64"><div class="sheet"><div class="artwrap"><svg class="art" data-type="basalt" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" aria-label="明暗相间的多边形柱体" role="img"></svg></div><div class="notes"><span class="samplecode">BASALT / 03</span><h2>柱状玄武岩</h2><p>顺着多边形端面的边缘，辨认柱体之间的界线与高差。</p><div class="band" aria-hidden="true"></div></div></div></article>
</section><div class="controls"><button id="prev" type="button">上一张</button><button id="next" type="button">下一张</button><label for="threshold">显影阈值 <select id="threshold"><option value=".25">25%</option><option value=".5" selected>50%</option><option value=".75">75%</option></select></label><label for="once"><input type="checkbox" id="once">仅一次</label><button id="reset" type="button">重播</button></div>
<p class="info">在图册内滚动或按 ↑ / ↓ 翻页。图版进入视口达到所选比例时，文字和插图一起显影。</p><details class="credits"><summary>来源与许可</summary><p>Motion-Primitives 的 In View 采用 MIT。本页使用 IntersectionObserver 和 CSS 独立复现，图版为程序绘制。 <a href="https://motion-primitives.com/docs/in-view">官方示例</a> · <a href="https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/in-view.tsx">固定版本源码</a> · <a href="https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/LICENCE.md">上游许可</a></p></details></main>
<script>
const namespace='http://www.w3.org/2000/svg';
function mark(svg,tag,attrs){const n=document.createElementNS(namespace,tag);for(const [key,value] of Object.entries(attrs))n.setAttribute(key,value);svg.append(n);return n;}
const ripples=document.querySelector('[data-type=ripples]');
for(let row=-6;row<46;row++){
 let d='';
 for(let x=-10;x<=312;x+=3){const y=row*6.6+10*Math.sin(x/32+row*.078)+10*Math.sin(x/52-row*.066)+9*Math.sin(x/88+row*.094);d+=(x===-10?'M':'L')+x+' '+y.toFixed(2);}
 mark(ripples,'path',{d,fill:'none',stroke:row%5===0?'#465d50':'#667962','stroke-width':row%5===0?1.6:.85});
}
const layers=document.querySelector('[data-type=layers]');
for(let band=-1;band<5;band++){
 const top=band*52,defs=mark(layers,'defs',{}),clip=mark(defs,'clipPath',{id:'stratum'+(band+1)});
 const tilt=(band%2===0?-1:1)*7;
 mark(clip,'path',{d:'M-10 '+(top+tilt)+'Q140 '+(top-15)+' 312 '+(top+4)+' L312 '+(top+57)+'Q130 '+(top+39)+' -10 '+(top+52-tilt)+'Z'});
 const g=mark(layers,'g',{'clip-path':'url(#stratum'+(band+1)+')'});
 mark(g,'rect',{x:-10,y:top-14,width:330,height:86,fill:['#aa634d','#c1845e','#c89267','#a96950','#d0a078'][(band+5)%5]});
 for(let k=-90;k<390;k+=6){const shift=band%2===0?-38:43;mark(g,'path',{d:'M'+k+' '+(top-11)+' Q'+(k+shift*.2)+' '+(top+26)+' '+(k+shift)+' '+(top+69),stroke:'#674e40','stroke-width':k%12===0?1.5:.65,fill:'none'});}
 mark(layers,'path',{d:'M-10 '+(top+tilt)+'Q140 '+(top-15)+' 312 '+(top+4),fill:'none',stroke:'#f0c995','stroke-width':2.6});
}
const basalt=document.querySelector('[data-type=basalt]');
for(let row=-2;row<9;row++)for(let i=-1;i<10;i++){
 const x=i*43+(row%2)*21.5,y=row*28+Math.sin(i*4.5+row*.9)*4;
 const h=9+((i*i+row*row)%10),top=''+x+','+(y-11)+' '+(x+17)+','+(y-5)+' '+(x+18)+','+(y+2)+' '+x+','+(y+10)+' '+(x-17)+','+(y+4)+' '+(x-18)+','+(y-5);
 mark(basalt,'polygon',{points:(x-17)+','+(y+4)+' '+x+','+(y+10)+' '+x+','+(y+10+h)+' '+(x-17)+','+(y+4+h),fill:'#53676a'});
 mark(basalt,'polygon',{points:x+','+(y+10)+' '+(x+18)+','+(y+2)+' '+(x+18)+','+(y+2+h)+' '+x+','+(y+10+h),fill:'#44575e'});
 mark(basalt,'polygon',{points:top,stroke:'#738385','stroke-width':1,fill:['#bcc1b4','#abb4a9','#a4afa9','#a0adb0'][Math.abs(i+row*3)%4]});
}
const port=document.querySelector('#port'),entries=[...port.querySelectorAll('.entry')],threshold=document.querySelector('#threshold'),once=document.querySelector('#once'),state=document.querySelector('#pageNumber');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let observer,index=0;
function sync(){
 index=Math.max(0,Math.min(entries.length-1,Math.round(port.scrollTop/Math.max(1,entries[0].offsetHeight))));
 state.textContent='图版 '+String(index+1).padStart(2,'0')+' / 03';
 document.querySelector('#prev').disabled=index===0;
 document.querySelector('#next').disabled=index===entries.length-1;
}
function observe(){
 observer?.disconnect();const limit=Number(threshold.value);
 observer=new IntersectionObserver(changes=>{
  for(const entry of changes){
   const hit=entry.isIntersecting&&entry.intersectionRatio+.002>=limit;
   if(hit||!once.checked)entry.target.dataset.entered=String(hit);
  }
 },{root:port,threshold:[0,limit,1]});entries.forEach(el=>observer.observe(el));
}
function go(n,smooth=true){
 const bounded=Math.max(0,Math.min(2,n));
 port.scrollTo({top:entries[0].offsetHeight*bounded,behavior:smooth&&!reduced.matches?'smooth':'instant'});
}
document.querySelector('#prev').onclick=()=>go(index-1);document.querySelector('#next').onclick=()=>go(index+1);
document.querySelector('#reset').onclick=()=>{go(0,false);entries.forEach(e=>e.dataset.entered='false');observe();sync();};
port.onkeydown=e=>{const offset={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[e.key];if(offset){e.preventDefault();go(index+offset);}if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:2);}};
new ResizeObserver(sync).observe(port);port.addEventListener('scroll',sync,{passive:true});threshold.onchange=observe;once.onchange=observe;port.classList.add('anim');observe();sync();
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('#next');await wait(1600);click('#next');await wait(1600);click('#reset');await wait(800)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};