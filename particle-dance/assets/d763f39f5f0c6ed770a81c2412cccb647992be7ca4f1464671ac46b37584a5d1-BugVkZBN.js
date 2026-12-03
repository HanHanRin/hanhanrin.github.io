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
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>有拖尾的斜向流星雨 · Magic UI</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#efedf2;background:#101527;font-family:Inter,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}main{max-width:980px;margin:auto;padding:clamp(13px,3.4vw,36px)}.heading{display:flex;justify-content:space-between;align-items:flex-end;gap:15px;padding-bottom:12px;border-bottom:1px solid #60657b}.heading h1{margin:3px 0 0;font:550 clamp(25px,5vw,50px)/1.12 "Songti SC",STSong,serif}.code,.reading,.skyLabel,.help{font:11px/1.5 ui-monospace,SFMono-Regular,monospace;letter-spacing:.08em}.code{color:#babbcd}.reading{text-align:right;color:#e6bc98}figure{position:relative;margin:12px 0 0}.sky{height:clamp(208px,54vh,385px);border:1px solid #687184;background:#151d33;overflow:hidden;border-radius:2px}canvas{display:block;width:100%;height:100%}.skyLabel{position:absolute;bottom:12px;left:14px;display:flex;align-items:center;gap:7px;color:#c6cadd;font-size:10px;pointer-events:none}.skyLabel::before{content:"";width:17px;height:1px;background:#e9bd9c}.controls{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;margin-top:13px}.controls label{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:#d9dce5}input[type=range]{width:74px;accent-color:#f1c49e}output{font:11px ui-monospace,monospace;min-width:24px}select,button{font:12px inherit;font-family:inherit;min-height:32px;color:#ebecf2;border:1px solid #66718b;background:#222c40;border-radius:4px;padding:4px 8px}select{max-width:64px}button{cursor:pointer}#pause{background:#e4bb97;color:#211c27;border-color:#e4bb97}.help{letter-spacing:.03em;color:#bbc0ce;margin:8px 0 0}.credits{margin-top:10px;font-size:10px;color:#a9b0c7}.credits a{color:inherit}.credits p{line-height:1.65}summary{cursor:pointer;display:inline-block}:focus-visible{outline:3px solid #ffc79d;outline-offset:3px}@media(max-width:520px){.code,.reading{font-size:9px}.heading{padding-bottom:9px}.controls{gap:7px}.sky{height:min(45vh,300px)}input[type=range]{width:49px}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
main>figure{margin:0!important}#sky{width:100%;height:100vh!important;min-height:0!important;border:0!important;border-radius:0!important}</style></head><body><main>
<header class="heading"><div><span class="code">MAGIC UI / METEORS</span><h1>山脊上的流星雨</h1></div><div class="reading">辐射方向<br><strong id="angleLegend">西倾 39°</strong></div></header>
<figure><div class="sky" tabindex="0" id="sky" role="group" aria-label="流星画面，方向键调整倾角，空格暂停，R 重播"><canvas id="night" role="img" aria-label="夜空中多枚流星沿同一方向划过三层山脊"></canvas></div><figcaption class="skyLabel">山脊观测点 · 西向视野</figcaption></figure>
<div class="controls"><label for="angle">倾角 <input id="angle" type="range" min="12" max="65" value="39"><output id="degree">39°</output></label><label for="count">流量 <select id="count"><option value="14">低</option><option value="25" selected>中</option><option value="39">高</option></select></label><button type="button" id="pause">暂停</button><button type="button" id="again">重播</button></div>
<p class="help">在画面内按 ← / → 调整流向，空格暂停，R 重播。</p><details class="credits"><summary>来源与许可</summary><p>Magic UI 的 Meteors 公开组件采用 MIT。此处的夜空、地形及流星均由原生 Canvas 独立绘制。 <a href="https://magicui.design/docs/components/meteors">官方示例</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/apps/www/registry/magicui/meteors.tsx">固定版本源码</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/LICENSE.md">上游许可</a></p></details></main>
<script>
const canvas = document.querySelector('#night'), ctx = canvas.getContext('2d'), sky = document.querySelector('#sky');
const angle = document.querySelector('#angle'), count = document.querySelector('#count'), pause = document.querySelector('#pause');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let seed=47291;
function random(){seed=(seed*48271)%2147483647;return seed/2147483647;}
const stars=Array.from({length:190},()=>({x:random(),y:random()*.89,r:.35+random()*.85,light:.22+random()*.65}));
const trails=Array.from({length:39},(_,i)=>({start:random(), offset:(i*.61803+random()*.045)%1, period:2.5+random()*3.8, tail:34+random()*54, warm:i%5===0, strength:.57+random()*.43}));
const crests=[
 {level:.80,dark:'#4c5770',peaks:[.03,.02,-.04,-.01,-.10,-.13,-.08,-.10,-.05,-.11,-.18,-.14,-.13,-.05,-.04,-.02,-.06]},
 {level:.85,dark:'#2a364c',peaks:[-.01,-.02,-.08,-.04,-.02,.01,-.06,-.04,.02,.03,-.03,-.08,-.05,-.02,-.06,-.12,-.09]},
 {level:.93,dark:'#162135',peaks:[-.09,-.07,-.05,-.07,-.02,-.03,-.06,-.04,-.01,.01,-.04,-.05,-.01,-.02,-.08,-.10,-.07]}
];
let w=0,h=0,age=2.4,frame,previous,running=!motion.matches,background;
function makeSky(){
  background=document.createElement('canvas');background.width=canvas.width;background.height=canvas.height;
  const b=background.getContext('2d');b.scale(canvas.width/w,canvas.height/h);
  const grad=b.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#0d162e');grad.addColorStop(.57,'#283a57');grad.addColorStop(1,'#a99496');b.fillStyle=grad;b.fillRect(0,0,w,h);
  const halo=b.createRadialGradient(w*.76,h*.63,1,w*.76,h*.63,w*.42);halo.addColorStop(0,'rgba(217,155,129,.23)');halo.addColorStop(1,'rgba(217,155,129,0)');b.fillStyle=halo;b.fillRect(0,0,w,h);
  for(const s of stars){b.beginPath();b.fillStyle='rgba(229,234,245,'+s.light+')';b.arc(s.x*w,s.y*h,s.r,0,2*Math.PI);b.fill();}
}
function mountains(){
  for(const crest of crests){ctx.beginPath();ctx.moveTo(0,h);crest.peaks.forEach((p,i)=>ctx.lineTo(i*w/(crest.peaks.length-1),(crest.level+p)*h));ctx.lineTo(w,h);ctx.closePath();ctx.fillStyle=crest.dark;ctx.fill();}
}
function draw(){
  if(!w || !h)return;
  ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);ctx.drawImage(background,0,0,w,h);
  const rad=Number(angle.value)*Math.PI/180, dx=-Math.sin(rad),dy=Math.cos(rad);
  const travel=h*1.05, spread=travel*Math.tan(rad);
  for(const m of trails.slice(0,Number(count.value))){
    const t=(age/m.period+m.offset)%1;
    const y=-h*.08+t*travel, x=(w+spread)*m.start-(y+h*.08)*Math.tan(rad);
    if(x< -5 || x>w+m.tail || y< -2)continue;
    const tail=m.tail*Math.min(1,w/520+.26), tx=x-dx*tail,ty=y-dy*tail;
    const color=m.warm?'255,206,163':'192,220,248';
    const grad=ctx.createLinearGradient(tx,ty,x,y);grad.addColorStop(0,'rgba('+color+',0)');grad.addColorStop(.64,'rgba('+color+',.24)');grad.addColorStop(1,'rgba('+color+','+m.strength+')');
    ctx.strokeStyle=grad;ctx.lineWidth=m.warm?1.65:1.25;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(x,y);ctx.stroke();
    ctx.fillStyle=m.warm?'#fff1d0':'#f4f7ff';ctx.beginPath();ctx.arc(x,y,m.warm?1.8:1.35,0,2*Math.PI);ctx.fill();
  }
  mountains();
}
function resize(){
  const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;if(!w||!h)return;
  const d=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);makeSky();draw();
}
function tick(now){if(!running)return;if(previous!==undefined)age+=Math.min(.09,(now-previous)/1000);previous=now;draw();frame=requestAnimationFrame(tick);}
function play(value){running=value;previous=undefined;cancelAnimationFrame(frame);pause.textContent=value?'暂停':'继续';pause.setAttribute('aria-pressed',String(!value));if(value)frame=requestAnimationFrame(tick);}
function updateAngle(){document.querySelector('#degree').textContent=angle.value+'°';document.querySelector('#angleLegend').textContent='西倾 '+angle.value+'°';draw();}
function replay(){age=2.4;previous=undefined;draw();play(!motion.matches);}
pause.onclick=()=>play(!running);document.querySelector('#again').onclick=replay;angle.oninput=updateAngle;count.onchange=draw;
sky.onkeydown=e=>{if(e.key===' '){e.preventDefault();play(!running);}if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();angle.value=Number(angle.value)+(e.key==='ArrowLeft'?-3:3);updateAngle();}if(e.key.toLowerCase()==='r')replay();};
motion.addEventListener('change',e=>play(!e.matches));new ResizeObserver(resize).observe(sky);resize();play(running);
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
while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);await wait(5000)}
}
addEventListener('load',()=>{requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message}))},{once:true});
})();
<\/script></body></html>
`};export{e as default};