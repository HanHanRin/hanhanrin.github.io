var e={html:`<!doctype html>
<!--
SPDX-License-Identifier: MIT
Archive HTML: Copyright (c) 2026 particle dance contributors.
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
-->
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>模糊交融换词 · Magic UI</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f5f7;color:#111318;font-family:Inter,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}main{max-width:940px;margin:auto;padding:clamp(14px,4vw,36px)}header{display:flex;justify-content:space-between;align-items:end;border-bottom:1px solid #cdd1d8;padding-bottom:13px}.eyebrow,.readout,.help{font:11px/1.5 ui-monospace,SFMono-Regular,monospace;letter-spacing:.08em}.eyebrow{color:#6e7480}h1{margin:4px 0 0;font-size:clamp(23px,4vw,38px)}.readout{color:#365f93;text-align:right}.stage{height:320px;margin-top:17px;display:grid;place-items:center;overflow:hidden;border:1px solid #ccd2dc;background:#e9edf3}.morph{position:relative;width:100%;height:120px;text-align:center;font-size:clamp(58px,12vw,110px);font-weight:800;line-height:120px;letter-spacing:-.06em;filter:url(#threshold) blur(.6px)}.morph span{position:absolute;inset:0;display:block;will-change:filter,opacity}.controls{display:flex;flex-wrap:wrap;align-items:center;gap:11px;margin-top:14px}.controls label{display:flex;align-items:center;gap:7px;font-size:12px}input{accent-color:#426fa6}button{font:12px inherit;font-family:inherit;color:#182230;background:#fff;border:1px solid #b9c2cf;border-radius:5px;padding:7px 12px;cursor:pointer}#pause{background:#244d7b;color:#fff;border-color:#244d7b}.help{color:#626c7a;letter-spacing:.02em}.credits{font-size:10px;color:#6d7681}.credits a{color:inherit}:focus-visible{outline:3px solid #34679e;outline-offset:3px}@media(max-width:480px){.stage{height:270px}.morph{font-size:62px}.controls{gap:8px}.readout{font-size:9px}}@media(prefers-reduced-motion:reduce){.morph{filter:none}.morph span{filter:none!important;transition:none}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
body{display:grid!important;place-items:center!important}
main{width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:0!important}
main>header,main>.controls,main>.help,main>.credits{display:none!important}
#card,#viewport,.stage{width:100%!important;height:100vh!important;min-height:0!important;margin:0!important;border:0!important;border-radius:0!important}
*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
</style></head><body><main>
<header><div><span class="eyebrow">MAGIC UI / MORPHING TEXT</span><h1>两个词之间，没有硬切</h1></div><div class="readout" id="readout">01 / 03<br>创造</div></header>
<section class="stage" aria-label="文字通过模糊交融轮换"><div class="morph" id="morph" data-index="0" data-phase="cooldown"><span id="text1">创造</span><span id="text2" style="opacity:0">连接</span></div></section>
<svg width="0" height="0" style="position:fixed" aria-hidden="true"><defs><filter id="threshold"><feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140"/></filter></defs></svg>
<div class="controls"><label for="duration">换形时长 <input id="duration" type="range" min="0.8" max="2.4" step="0.1" value="1.5"><output id="durationOut">1.5 s</output></label><button id="next" type="button">换下一个词</button><button id="pause" type="button">暂停</button></div>
<p class="help">文字会自动轮换；点击「换下一个词」可立即开始一次模糊交融。</p>
<details class="credits"><summary>来源与许可</summary><p>Magic UI 的 Morphing Text 采用 MIT。本档案沿用双层文字、非线性透明度与 SVG 阈值滤镜，以原生 JavaScript 独立复现。<a href="https://magicui.design/docs/components/morphing-text">官方示例</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/apps/www/registry/magicui/morphing-text.tsx">固定版本源码</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/LICENSE.md">许可原文</a></p></details>
</main><script>
const words=['创造','连接','生长'],a=document.querySelector('#text1'),b=document.querySelector('#text2'),root=document.querySelector('#morph'),duration=document.querySelector('#duration'),pause=document.querySelector('#pause');
let index=0,phase='cooldown',elapsed=0,previous,paused=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function labels(){root.dataset.index=String(index);root.dataset.phase=phase;document.querySelector('#readout').innerHTML='0'+(index+1)+' / 03<br>'+words[index];document.querySelector('#durationOut').textContent=Number(duration.value).toFixed(1)+' s'}
function stable(){a.textContent=words[index];b.textContent=words[(index+1)%words.length];a.style.filter='none';a.style.opacity='1';b.style.filter='none';b.style.opacity='0';labels()}
function setFraction(f){const inv=1-f;b.style.filter='blur('+Math.min(8/Math.max(f,.001)-8,100)+'px)';b.style.opacity=String(Math.pow(f,.4));a.style.filter='blur('+Math.min(8/Math.max(inv,.001)-8,100)+'px)';a.style.opacity=String(Math.pow(inv,.4));root.dataset.fraction=f.toFixed(2)}
function next(){if(phase==='morph')return;if(reduced.matches){index=(index+1)%words.length;stable();return}phase='morph';elapsed=0;labels()}
function setPaused(v){paused=v;previous=undefined;root.dataset.paused=String(v);pause.textContent=v?'继续':'暂停';pause.setAttribute('aria-pressed',String(v))}
function tick(now){if(previous!==undefined&&!paused){const dt=Math.min(.08,(now-previous)/1000);elapsed+=dt;if(phase==='cooldown'){if(elapsed>=.5)next()}else{const f=Math.min(1,elapsed/Number(duration.value));setFraction(f);if(f===1){index=(index+1)%words.length;phase='cooldown';elapsed=0;stable()}}}previous=now;requestAnimationFrame(tick)}
duration.oninput=labels;document.querySelector('#next').onclick=next;pause.onclick=()=>setPaused(!paused);reduced.addEventListener('change',e=>{setPaused(e.matches);stable()});stable();requestAnimationFrame(tick);
<\/script><script data-gallery-playback>
(()=>{const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function run(){document.documentElement.dataset.galleryReady='true';if(matchMedia('(prefers-reduced-motion: reduce)').matches){;return}await wait(180);while(true){document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);await wait(5000)}}
addEventListener('load',()=>requestAnimationFrame(()=>run().catch(e=>{document.documentElement.dataset.galleryError=e.message})),{once:true});})();
<\/script></body></html>
`};export{e as default};