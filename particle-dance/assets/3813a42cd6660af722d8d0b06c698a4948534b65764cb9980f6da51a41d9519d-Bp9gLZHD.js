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
<html lang="zh-CN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>双层轨道公转 · Magic UI</title>
<style>
:root{color-scheme:light;--paper:#f5f1e6;--ink:#202729;--haze:#7b7a71;--line:#bcb9ac;--blue:#2f51b1;--red:#bf452a}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:Inter,-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif}main{max-width:1000px;margin:auto;padding:clamp(13px,3.2vw,36px)}h1,p{margin:0}.topline,.metadata,.legend,.key{font:600 11px/1.4 ui-monospace,SFMono-Regular,monospace;letter-spacing:.08em}.topline{display:flex;justify-content:space-between;border-bottom:1px solid var(--ink);padding-bottom:9px;color:#55584e}.layout{display:grid;grid-template-columns:minmax(160px, .68fr) minmax(240px,1.32fr);align-items:center;gap:clamp(10px,3vw,35px);padding:10px 0 13px}.copy h1{font-family:"Songti SC","STSong","Noto Serif CJK SC",serif;line-height:1.17;letter-spacing:.06em;font-size:clamp(32px,5vw,62px);font-weight:650}.copy p{color:#53574e;line-height:1.65;font-size:clamp(12px,1.5vw,15px);margin:15px 0 20px;max-width:22em}.legend{display:grid;gap:6px}.legend span:before{content:"";width:8px;height:8px;margin-right:8px;border-radius:50%;background:var(--blue);display:inline-block}.legend span+span:before{background:var(--red)}#diagram{width:100%;max-height:min(57vh,430px);min-height:218px;display:block}svg text{font-family:ui-monospace,SFMono-Regular,monospace}.controls{border-top:1px solid var(--ink);display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding-top:12px}.speed{display:inline-flex;align-items:center;gap:7px;color:#333a36;font-size:12px;font-weight:600}.speed input{width:88px;accent-color:var(--blue)}output{font:12px ui-monospace,monospace;min-width:33px}button{border:1px solid #777a6d;background:transparent;color:var(--ink);border-radius:3px;padding:6px 11px;min-height:34px;font-family:inherit;cursor:pointer}button:first-of-type{border-color:var(--ink);background:var(--ink);color:var(--paper)}:focus-visible{outline:3px solid #b94920;outline-offset:3px}.key{margin-top:8px;color:#5d6158;font-weight:400}.credits{margin-top:12px;font-size:10px;color:#63645a}.credits a{color:inherit}summary{cursor:pointer;display:inline-block}.credits p{padding:6px 0;line-height:1.7}@media(max-width:540px){.layout{display:flex;flex-direction:column;align-items:stretch;gap:0}.copy{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px 9px;padding-top:6px}.copy h1{font-size:29px;letter-spacing:0}.copy p{grid-column:1/-1;grid-row:2;margin:1px 0 0;max-width:none}.legend{font-size:9px;gap:1px}.legend span:before{width:5px;height:5px}.key{font-size:9px}.speed{margin-right:2px}#diagram{height:min(43vh,325px);min-height:210px}.controls{gap:6px}button{padding:5px 8px}.speed input{width:62px}}
</style>
<style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>footer,main>.controls,main>.tools,main>.buttons,main>.help,main>.info,main>.key,main>.credits,figcaption,.instruction{display:none!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
.copy{display:none!important}.layout{display:block!important;padding:0!important}#diagram{width:100%!important;height:100vh!important;min-height:0!important}</style></head>
<body><main>
<header class="topline"><span>MAGIC UI</span><span>ORBITING CIRCLES</span></header>
<section class="layout"><div class="copy"><h1>双层轨道</h1><p>两组标记以不同周期反向公转。切换方向时，标记的位置连续，字母始终朝上。</p><div class="legend"><span>外轨 · 4 枚</span><span>内轨 · 3 枚</span></div></div>
<svg id="diagram" viewBox="0 0 480 350" role="img" tabindex="0" aria-label="双层轨道图，空格暂停，方向键改变公转方向">
<g fill="none" stroke="#bcb9ac" stroke-width=".8"><path d="M30 175H450M240 12V338" stroke-dasharray="3 6"/><circle cx="240" cy="175" r="146" stroke-dasharray="1 5"/><circle cx="240" cy="175" r="129"/><circle cx="240" cy="175" r="79"/><circle cx="240" cy="175" r="39" stroke-dasharray="1 4"/></g>
<g id="ticks" stroke="#999987" stroke-width="1"></g>
<g transform="translate(240 175)"><circle r="25" fill="#222a2b"/><circle r="19" fill="none" stroke="#dfd9bf" stroke-width=".7"/><path d="M-9 0H9M0 -9V9" stroke="#f5f1e6" stroke-width="1.8"/><circle r="2.9" fill="#e9b24d"/></g>
<g fill="#666b60" font-size="9" letter-spacing="1"><text x="28" y="169">180°</text><text x="425" y="169">0°</text><text x="248" y="16">N</text><text x="248" y="337">S</text></g>
<g id="satellites"></g></svg></section>
<div class="controls"><label class="speed" for="speed">速度 <input id="speed" type="range" min=".5" max="2" step=".25" value="1"><output id="speedText">1.0×</output></label><button id="pause" type="button" aria-pressed="false">暂停</button><button id="reverse" type="button" aria-pressed="false">反向</button><button id="reset" type="button">重播</button></div>
<p class="key">图中按空格可暂停，← / → 切换方向，R 重播。</p>
<details class="credits"><summary>来源与许可</summary><p>上游为 Magic UI 的 Orbiting Circles（MIT）。本页为独立编写的 SVG 和原生 JavaScript 示例。 <a href="https://magicui.design/docs/components/orbiting-circles">官方示例</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/apps/www/registry/magicui/orbiting-circles.tsx">固定版本源码</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/LICENSE.md">上游许可</a></p></details>
</main><script>
const ns = 'http://www.w3.org/2000/svg';
function addSvg(parent, tag, attributes, content) {
  const node = document.createElementNS(ns, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  if (content) node.textContent = content;
  parent.appendChild(node);
  return node;
}
const ticks = document.querySelector('#ticks');
for (let i = 0; i < 60; i++) {
  addSvg(ticks, 'line', {x1:240, y1:22, x2:240, y2:i % 5 ? 24 : 29, transform:'rotate('+i*6+' 240 175)'});
}
const layer = document.querySelector('#satellites');
const bodies = [];
for (const band of [
  {labels:['A','B','C','D'], radius:129, seconds:15, phase:-.64, color:'#2f51b1'},
  {labels:['I','II','III'], radius:79, seconds:-9, phase:.31, color:'#b7462e'}
]) {
  band.labels.forEach((label, i) => {
    const node = addSvg(layer, 'g', {'data-body':label});
    addSvg(node,'circle',{r:14.7,fill:'#f5f1e6',stroke:band.color,'stroke-width':'.9'});
    addSvg(node,'circle',{r:11.3,fill:band.color});
    addSvg(node,'text',{x:0,y:3.4,'text-anchor':'middle','font-size':'9.5','font-weight':'600',fill:'#fffbea'},label);
    bodies.push({node,radius:band.radius,rate:2*Math.PI/band.seconds,base:band.phase+2*Math.PI*i/band.labels.length});
  });
}
const q = s => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let running = !reduced.matches, direction = 1, age = 0, previous, frame;
function draw() {
  for (const b of bodies) {
    const a = b.base + age*b.rate;
    b.node.setAttribute('transform','translate('+(240+Math.cos(a)*b.radius).toFixed(2)+' '+(175+Math.sin(a)*b.radius).toFixed(2)+')');
  }
}
function step(now) {
  if (!running) return;
  if (previous !== undefined) age += Math.min(.08,(now-previous)/1000)*Number(q('#speed').value)*direction;
  previous = now; draw(); frame = requestAnimationFrame(step);
}
function setPlay(play) {
  cancelAnimationFrame(frame); previous = undefined; running = play;
  q('#pause').textContent = play ? '暂停' : '继续';
  q('#pause').setAttribute('aria-pressed', String(!play));
  if (play) frame = requestAnimationFrame(step);
}
function setDirection(sign) {direction=sign;q('#reverse').setAttribute('aria-pressed',String(sign<0));q('#reverse').textContent=sign<0?'恢复方向':'反向';}
function restart(){age=0; previous=undefined; draw(); setPlay(!reduced.matches);}
q('#speed').oninput=()=>{q('#speedText').textContent=Number(q('#speed').value).toFixed(2).replace(/0$/,'')+'×';};
q('#pause').onclick=()=>setPlay(!running);
q('#reverse').onclick=()=>setDirection(-direction);
q('#reset').onclick=restart;
q('#diagram').addEventListener('keydown', e => {
  if(e.key===' '){e.preventDefault();setPlay(!running);}
  if(e.key==='ArrowLeft' || e.key==='ArrowRight'){e.preventDefault();setDirection(e.key==='ArrowLeft'?-1:1);}
  if(e.key.toLowerCase()==='r') restart();
});
reduced.addEventListener('change',e=>setPlay(!e.matches));
draw(); setPlay(running);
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