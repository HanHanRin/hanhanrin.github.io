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
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>逐字错时显影 · Motion-Primitives</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f5e8d6;color:#382d2a;font-family:Inter,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}main{max-width:955px;margin:auto;padding:clamp(12px,3.2vw,34px)}header{display:flex;justify-content:space-between;align-items:end;border-bottom:1px solid #7c6658;padding-bottom:9px;gap:12px}h1,h2,p{margin:0}.mn{font:10px/1.4 ui-monospace,SFMono-Regular,monospace;letter-spacing:.08em;color:#765d50}h1{margin-top:3px;font:600 clamp(26px,4vw,43px)/1.17 "Songti SC",STSong,serif}.poster{isolation:isolate;position:relative;overflow:hidden;margin:11px 0 12px;min-height:195px;height:clamp(210px,52vh,365px);background:#963e31;border:1px solid #763429;color:#fff1ce;display:flex;align-items:center;padding-left:clamp(18px,7vw,78px)}.poster::before{content:"";position:absolute;inset:9px;border:1px solid #e8ab8152;pointer-events:none}.poster h2{position:relative;z-index:1;display:grid;font:620 clamp(35px,8.7vw,90px)/1.13 "Songti SC",STSong,"Noto Serif CJK SC",serif;letter-spacing:.05em;text-shadow:0 1px 5px #79382d49}.line{white-space:nowrap;display:block}.line+.line{padding-left:.46em}.glyph{display:inline-block;will-change:filter,transform,opacity}.graphic{position:absolute;right:2.5%;top:0;width:43%;height:100%;color:#f3bb87;opacity:.86;z-index:-1}.controls{display:flex;gap:7px 12px;flex-wrap:wrap;align-items:center;font-size:12px}.controls label{display:flex;align-items:center;gap:5px}select,button{font:inherit;border:1px solid #987d6c;background:#f8eddd;border-radius:3px;color:#49372e;min-height:31px;padding:4px 8px}button{cursor:pointer}#replay{color:#fff2d6;background:#734234;border-color:#734234}input[type=range]{width:82px;accent-color:#b24f37}output{font:11px ui-monospace,monospace;min-width:28px}.help{margin-top:8px;color:#67574a;font-size:11px}.credits{margin-top:10px;font-size:10px;color:#7c6b5e}.credits p{line-height:1.7}.credits a{color:inherit}summary{cursor:pointer;display:inline-block}:focus-visible{outline:3px solid #a26420;outline-offset:3px}.instruction{white-space:nowrap}@media(max-width:520px){.mn{font-size:9px}.poster{height:min(44vh,287px);padding-left:20px}.poster h2{font-size:clamp(38px,11vw,58px)}.graphic{right:-8%;width:56%;opacity:.55}.controls{gap:7px 8px}input[type=range]{width:55px}.instruction{font-size:8px}.help{line-height:1.6}select,button{padding:4px 6px}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.poster{width:100%;height:100vh!important;min-height:0!important;margin:0!important;border:0!important}.poster h2{font-size:clamp(24px,7vw,55px)!important}</style></head><body><main><header><div><span class="mn">MOTION-PRIMITIVES / TEXT EFFECT</span><h1>分段排字</h1></div><span class="mn instruction" id="groupLabel">逐字 · 8 段</span></header>
<section class="poster" id="poster" tabindex="0" aria-label="文字显影，空格暂停或播放，R 重播"><svg class="graphic" id="graphic" viewBox="0 0 240 245" aria-hidden="true"><circle cx="157" cy="74" r="39" fill="#eaaa77"/><g id="bands" fill="none" stroke="currentColor" stroke-width="1.2"></g></svg>
<h2 aria-label="潮落沙明，风来起纹"><span class="line" aria-hidden="true">潮落沙明</span><span class="line" aria-hidden="true">风来起纹</span></h2></section>
<div class="controls"><label for="group">分段 <select id="group"><option value="char">逐字</option><option value="line">逐行</option></select></label><label for="pace">节奏 <select id="pace"><option value="fast">快</option><option value="normal" selected>中</option><option value="slow">慢</option></select></label><label for="progress">进度 <input type="range" id="progress" min="0" max="100" value="0"><output id="progressText">0%</output></label><button id="pause" type="button">暂停</button><button id="replay" type="button">重播</button></div>
<p class="help">拖动进度可定格任意一帧。聚焦海报后，按空格暂停或播放，按 R 从头观看。</p>
<details class="credits"><summary>来源与许可</summary><p>Motion-Primitives 的 Text Effect 采用 MIT。本页使用原生 JavaScript 和 CSS 独立复现逐字、逐行显影。 <a href="https://motion-primitives.com/docs/text-effect">官方示例</a> · <a href="https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/text-effect.tsx">固定版本源码</a> · <a href="https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/LICENCE.md">上游许可</a></p></details></main>
<script>
const q=s=>document.querySelector(s),ns='http://www.w3.org/2000/svg';
for(let i=0;i<24;i++){
 const p=document.createElementNS(ns,'path');let d='';
 for(let x=0;x<=245;x+=4){const y=104+i*4.7+Math.sin(x/36+i*.09)*10+Math.sin(x/21-i*.14)*3.6;d+=(x===0?'M':'L')+x+' '+y.toFixed(2);}
 p.setAttribute('d',d);p.setAttribute('opacity',String(.4+(i%4)*.11));q('#bands').append(p);
}
const groups=[...document.querySelectorAll('.line')].map(el=>{
 const letters=Array.from(el.textContent);el.replaceChildren();
 return letters.map(letter=>{const s=document.createElement('span');s.className='glyph';s.textContent=letter;el.append(s);return s;});
});
const glyphs=groups.flat(),motion=matchMedia('(prefers-reduced-motion: reduce)'),progress=q('#progress');
let elapsed=0,playing=false,previous,frame;
function timeline(){
 const step={fast:74,normal:134,slow:235}[q('#pace').value];
 const perLine=q('#group').value==='line',groupsCount=perLine?groups.length:glyphs.length;
 const gap=perLine?step*2.3:step,fade=430;
 return {gap,fade,perLine,total:(groupsCount-1)*gap+fade,groupsCount};
}
function draw(){
 const tl=timeline();elapsed=Math.max(0,Math.min(elapsed,tl.total));
 let i=0;
 groups.forEach((line,lineIndex)=>line.forEach(g=>{
  const start=(tl.perLine?lineIndex:i)*tl.gap;
  const linear=Math.min(1,Math.max(0,(elapsed-start)/tl.fade));
  const ease=1-Math.pow(1-linear,2.35);
  g.style.opacity=ease.toFixed(3);g.style.transform='translateY('+((1-ease)*21).toFixed(2)+'px)';
  g.style.filter=linear>=1?'none':'blur('+((1-ease)*7).toFixed(2)+'px)';i++;
 }));
 const pc=Math.round(100*elapsed/tl.total);
 progress.value=pc;q('#progressText').textContent=pc+'%';q('#groupLabel').textContent=(tl.perLine?'逐行':'逐字')+' · '+tl.groupsCount+' 段';
}
function setPlay(value){playing=value;previous=undefined;cancelAnimationFrame(frame);q('#pause').textContent=value?'暂停':'播放';q('#pause').setAttribute('aria-pressed',String(!value));if(value)frame=requestAnimationFrame(tick);}
function tick(now){if(!playing)return;if(previous!==undefined)elapsed+=Math.min(90,now-previous);previous=now;draw();if(elapsed>=timeline().total){setPlay(false);return;}frame=requestAnimationFrame(tick);}
function replay(){elapsed=motion.matches?timeline().total:0;draw();setPlay(!motion.matches);}
function toggle(){if(!playing&&elapsed>=timeline().total)elapsed=0;setPlay(!playing);}
q('#group').onchange=replay;q('#pace').onchange=replay;q('#pause').onclick=toggle;q('#replay').onclick=replay;
function scrub(){setPlay(false);elapsed=Number(progress.value)*timeline().total/100;draw();}
progress.oninput=scrub;progress.addEventListener('pointerdown',()=>setPlay(false));
progress.addEventListener('keydown',e=>{if(e.key==='Home'||e.key==='End'){e.preventDefault();progress.value=e.key==='Home'?0:100;scrub();}});
q('#poster').onkeydown=e=>{if(e.key===' '){e.preventDefault();toggle();}if(e.key.toLowerCase()==='r')replay();};
motion.addEventListener('change',replay);replay();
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);click('#replay');await wait(3100)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};