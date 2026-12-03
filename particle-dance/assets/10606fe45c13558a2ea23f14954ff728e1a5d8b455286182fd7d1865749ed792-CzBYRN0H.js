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
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>双路信号沿曲线汇流 · Magic UI</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#172923;color:#eff1d6;font-family:Inter,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}main{max-width:980px;padding:clamp(13px,3.6vw,38px);margin:auto}.head{display:flex;align-items:end;justify-content:space-between;gap:10px;border-bottom:1px solid #638074;padding-bottom:12px}.head h1{font:550 clamp(28px,4.4vw,51px)/1.15 "Songti SC",STSong,serif;margin:4px 0 0}.small{font:11px/1.4 ui-monospace,SFMono-Regular,monospace;color:#b2c7b4;letter-spacing:.08em}.signal{color:#e1e89c}.signal::before{content:"";display:inline-block;border-radius:50%;width:7px;height:7px;background:currentColor;margin-right:6px}figure{position:relative;margin:12px 0;background-color:#172e28;background-image:linear-gradient(#29423a 1px,transparent 1px),linear-gradient(90deg,#29423a 1px,transparent 1px);background-size:22px 22px;border:1px solid #546f62;border-radius:2px;padding:0 2px;overflow:hidden}#wiring{display:block;width:100%;height:clamp(220px,48vh,335px);min-height:200px}#wiring text{font-family:ui-monospace,"PingFang SC",sans-serif}.node .ring{fill:#234239;stroke:#9ab5a2;stroke-width:1.3}.node.active .ring{fill:#cbd88d;stroke:#dfe9a4}.node .icon{fill:none;stroke:#d7e4bd;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.node.active .icon{stroke:#243d2c}.node .label{fill:#e5ecd5;font-size:13px}.node[role=button]{cursor:pointer}.node:focus .ring{stroke:#ffc477;stroke-width:3}.controls{display:flex;align-items:center;gap:8px 13px;flex-wrap:wrap}.controls label{display:inline-flex;align-items:center;gap:7px;font-size:12px}.controls output{min-width:30px;font:11px ui-monospace,monospace}button,select{min-height:32px;border:1px solid #809486;background:transparent;color:#e3eadb;padding:4px 9px;border-radius:4px;font-family:inherit}button{cursor:pointer}select{background:#1a3129}#pause{color:#263528;background:#d8df9a;border-color:#d8df9a}input[type=range]{width:70px;accent-color:#dae497}.help{margin:9px 0 0;color:#b5c5b7;font-size:11px}.credits{margin-top:11px;font-size:10px;color:#9fb1a7}.credits a{color:inherit}summary{cursor:pointer;display:inline-block}.credits p{line-height:1.65}:focus-visible{outline:3px solid #f3d283;outline-offset:3px}@media(max-width:500px){.small{font-size:9px}.controls{gap:6px 8px}input[type=range]{width:49px}.controls label{gap:5px}button,select{padding:4px 6px}.signal{white-space:nowrap}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
main>figure{margin:0!important}#wiring{width:100%!important;height:100vh!important;min-height:0!important;border:0!important;border-radius:0!important}</style></head><body><main><header class="head"><div><span class="small">MAGIC UI / ANIMATED BEAM</span><h1>双路信号汇流</h1></div><span class="small signal" id="state">双路接入</span></header>
<figure><svg id="wiring" role="group" aria-label="两台采样器将脉冲沿曲线输送到汇流器与记录端"><g id="paths"></g><g id="lights" aria-hidden="true"></g><g id="nodes"></g></svg></figure>
<div class="controls"><label for="channel">采样器 <select id="channel"><option value="both">双路</option><option value="a">A 路</option><option value="b">B 路</option></select></label><label for="period">周期 <input id="period" type="range" min="1.5" max="5" step=".5" value="3"><output id="periodText">3.0 秒</output></label><button id="pause" type="button">暂停</button><button id="again" type="button">重播</button></div>
<p class="help">点击采样器可单独接入该通道。聚焦采样器后按回车选择，空格支持选择，R 重播。</p>
<details class="credits"><summary>来源与许可</summary><p>Magic UI 的 Animated Beam 采用 MIT。图示使用独立编写的 SVG 弧长采样，无需 React。 <a href="https://magicui.design/docs/components/animated-beam">官方示例</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/apps/www/registry/magicui/animated-beam.tsx">固定版本源码</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/LICENSE.md">上游许可</a></p></details></main>
<script>
const ns='http://www.w3.org/2000/svg', q=s=>document.querySelector(s), svg=q('#wiring');
function element(parent,tag,attrs,content){const n=document.createElementNS(ns,tag);for(const [key,value] of Object.entries(attrs))n.setAttribute(key,value);if(content)n.textContent=content;parent.append(n);return n;}
const connections=['a','b','out'].map((id,i)=>{
 const path=element(q('#paths'),'path',{fill:'none',stroke:'#789581','stroke-width':1.5});
 const light=element(q('#lights'),'g',{'data-channel':id});
 const segments=Array.from({length:13},(_,j)=>element(light,'path',{fill:'none',stroke:i===1?'#82dcca':'#e1e991','stroke-width':1.5+j*.18,'stroke-opacity':.13+j*.062,'stroke-linecap':'round'}));
 const head=element(light,'circle',{r:3.6,fill:'#fff9c4','data-head':id});
 return {id,path,light,segments,head,offset:[.04,.48,.21][i],len:1};
});
const specs=[
 ['a','采样器 A','M-10 3H-5L-2 -6L2 8L5 -3H10'],
 ['b','采样器 B','M-10 3H-6V-5H-1V5H4V-3H10'],
 ['hub','汇流器','M-11 -7H-6L0 0H11M-11 7H-6L0 0M7 -4L11 0L7 4'],
 ['out','记录端','M-9 -8H9V8H-9ZM-5 3L-1 -1L2 1L5 -3']
];
const nodes=specs.map(([id,title,icon],i)=>{
 const ns=element(q('#nodes'),'g',{class:'node','data-node':id});
 element(ns,'circle',{r:i===2?21:18,class:'ring'});
 element(ns,'path',{d:icon,class:'icon'});
 element(ns,'text',{y:i===2?42:38,'text-anchor':'middle',class:'label'},title);
 if(i<2){ns.setAttribute('tabindex','0');ns.setAttribute('role','button');ns.setAttribute('aria-label','接入'+title);ns.addEventListener('click',()=>choose(q('#channel').value===id?'both':id));ns.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ns.dispatchEvent(new Event('click'));}if(e.key.toLowerCase()==='r')restart();});}
 return ns;
});
let phase=.29, previous, frame, playing=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function draw(){
 for(const beam of connections){
  if(beam.light.style.display==='none')continue;
  const headT=(phase+beam.offset)%1,tail=Math.min(43,beam.len*.34);
  const hp=beam.path.getPointAtLength(headT*beam.len);
  beam.head.setAttribute('cx',hp.x);beam.head.setAttribute('cy',hp.y);
  beam.segments.forEach((seg,i)=>{
    const a=Math.max(0,headT*beam.len-tail*(1-i/13)),b=Math.max(0,headT*beam.len-tail*(1-(i+1)/13));
    const start=beam.path.getPointAtLength(a),end=beam.path.getPointAtLength(b);
    seg.setAttribute('d','M'+start.x+','+start.y+'L'+end.x+','+end.y);
  });
 }
}
function layout(){
 const w=Math.max(280,Math.min(750,Math.round(svg.clientWidth))),h=235;
 svg.setAttribute('viewBox','0 0 '+w+' '+h);
 const x0=Math.max(40,w*.105),center=w*.545,end=w-x0,middle=108;
 const verts=[[x0,53],[x0,167],[center,middle],[end,middle]];
 nodes.forEach((n,i)=>n.setAttribute('transform','translate('+verts[i].join(' ')+')'));
 const paths=[
 'M'+x0+' 53 C'+(x0+(center-x0)*.54)+' 53 '+(center-(center-x0)*.44)+' '+middle+' '+center+' '+middle,
 'M'+x0+' 167 C'+(x0+(center-x0)*.54)+' 167 '+(center-(center-x0)*.44)+' '+middle+' '+center+' '+middle,
 'M'+center+' '+middle+' H'+end];
 connections.forEach((beam,i)=>{beam.path.setAttribute('d',paths[i]);beam.len=beam.path.getTotalLength();});draw();
}
function choose(value){
 q('#channel').value=value;q('#state').textContent={both:'双路接入',a:'A 路接入',b:'B 路接入'}[value];
 connections.forEach(b=>{const active=value==='both'||b.id===value||b.id==='out';b.light.style.display=active?'':'none';b.path.setAttribute('stroke',active?'#8ba392':'#485f53');});
 nodes.forEach((n,i)=>{const active=i===2||(i<2&&(value==='both'||value===specs[i][0]));n.classList.toggle('active',active);if(i<2)n.setAttribute('aria-pressed',String(active));});draw();
}
function tick(now){if(!playing)return;if(previous!==undefined)phase=(phase+Math.min(.09,(now-previous)/1000)/Number(q('#period').value))%1;previous=now;draw();frame=requestAnimationFrame(tick);}
function play(value){cancelAnimationFrame(frame);previous=undefined;playing=value;q('#pause').textContent=value?'暂停':'继续';q('#pause').setAttribute('aria-pressed',String(!value));if(value)frame=requestAnimationFrame(tick);}
function restart(){phase=.04;draw();play(!reduced.matches);}
q('#channel').onchange=e=>choose(e.target.value);q('#period').oninput=e=>q('#periodText').textContent=Number(e.target.value).toFixed(1)+' 秒';q('#pause').onclick=()=>play(!playing);q('#again').onclick=restart;new ResizeObserver(layout).observe(svg);reduced.addEventListener('change',e=>play(!e.matches));
layout();choose('both');play(!reduced.matches);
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