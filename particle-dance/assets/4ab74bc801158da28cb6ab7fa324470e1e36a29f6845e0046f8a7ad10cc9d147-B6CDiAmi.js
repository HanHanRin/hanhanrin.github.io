var e={html:`<!doctype html><!--
SPDX-License-Identifier: MIT
Archive HTML: Copyright (c) 2026 particle dance contributors.
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
-->
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>暖橙与紫色在字形中往返 · Magic UI</title><style>*{box-sizing:border-box}html{background:#0b0e15}body{margin:0;color:#eef1f7;background:#0b0e15;font-family:Inter,-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif}button,input{font:inherit}button{cursor:pointer}main{width:min(920px,100%);margin:auto;padding:clamp(14px,4vw,34px)}main>header{display:flex;justify-content:space-between;align-items:end;gap:16px;padding-bottom:14px;border-bottom:1px solid #29303d}.eyebrow,.status,.help{font:10px/1.5 ui-monospace,SFMono-Regular,monospace;letter-spacing:.08em}.eyebrow{color:#8f9bb0}h1{margin:5px 0 0;font-size:clamp(24px,4vw,39px);line-height:1.15;letter-spacing:-.035em}.status{color:#99dcd1;text-align:right;max-width:38%}.stage{position:relative;isolation:isolate;overflow:hidden;height:330px;margin-top:18px;border:1px solid #293240;border-radius:18px;background:#101622;outline:none;touch-action:pan-y}.stage:focus-visible{outline:3px solid #85dfd0;outline-offset:3px}#art{position:absolute;inset:0;overflow:hidden}.controls{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-top:13px}.controls label{display:flex;align-items:center;gap:7px;color:#b4bdca;font-size:11px}.controls input{width:100px;accent-color:#83dcca}.controls output{min-width:34px;color:#e2e7ef;font:10px ui-monospace,monospace}.controls button{color:#e7edf4;background:#1a2230;border:1px solid #3b4759;border-radius:7px;padding:7px 11px;font-size:11px}.controls button:hover{background:#253246}.help{margin:12px 0 0;color:#939fb0;letter-spacing:.02em}.credits{margin-top:10px;color:#778497;font-size:10px}.credits a{color:inherit}:focus-visible{outline:3px solid #9ce9dc;outline-offset:3px}small{font-family:ui-monospace,SFMono-Regular,monospace;letter-spacing:.08em}
/* Scroll progress */
.read-progress{position:absolute;z-index:5;left:0;right:0;top:0;height:4px;background:#1e2030}.read-progress i{display:block;width:100%;height:100%;transform-origin:left;background:linear-gradient(90deg,#a97cf8,#f38cb8,#fdcc92)}#paper{position:absolute;inset:28px 10% auto;padding:20px 7%;background:#f1ede5;color:#24212a;min-height:560px;will-change:transform}#paper>small{font-size:9px;color:#776d81}#paper h2{font:600 clamp(27px,5vw,44px)/1.12 Georgia,"Songti SC",serif;margin:16px 0}#paper p{font-size:11px;line-height:1.8;color:#6f6872;max-width:450px}#paper section{display:flex;gap:22px;padding:14px 0;border-top:1px solid #d1c9c0;font-size:11px}#paper section b{min-width:80px}#paper section span{color:#766f79}.scroll-percent{position:absolute;right:16px;bottom:12px;padding:4px 7px;background:#192331;color:#e9d2f4;border-radius:5px;font:11px ui-monospace,monospace}
/* Lens and pointers */
.map-base,#lens-clip{position:absolute;inset:0}.star-map{display:block;width:100%;height:100%;object-fit:cover}#lens-clip{pointer-events:none;transition:opacity .1s}#lens-zoom{position:absolute;inset:0}.lens-hint{position:absolute;left:14px;bottom:12px;background:#0b1526cc;border:1px solid #345371;padding:5px 8px;border-radius:5px;color:#b7d9ee;font:9px ui-monospace,monospace}.pointer-copy{position:absolute;left:9%;top:19%;max-width:75%}.pointer-copy small{color:#86b5c5;font-size:9px}.pointer-copy h2{margin:12px 0;font-size:clamp(27px,5vw,43px);line-height:1.16;letter-spacing:-.04em}.pointer-copy p{color:#8999aa;font-size:11px;line-height:1.7}#custom-pointer,#smooth-pointer{position:absolute;z-index:8;left:0;top:0;pointer-events:none;filter:drop-shadow(0 5px 7px #0008);will-change:transform}.kind-pointer{background:radial-gradient(circle at 75% 25%,#16394b,#0b1520 60%)}.kind-smooth-cursor{background:radial-gradient(circle at 75% 25%,#24294d,#111524 60%)}.smooth-rings i{position:absolute;border:1px solid #6772a33b;border-radius:50%;right:-60px;top:-130px;width:330px;height:330px}.smooth-rings i:nth-child(2){width:240px;height:240px;right:-15px;top:-85px}.smooth-rings i:nth-child(3){width:150px;height:150px;right:30px;top:-40px}
/* Neon and grids */
#neon-halo{position:absolute;width:min(66%,440px);height:220px;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:20px;background:linear-gradient(0deg,#ff00aa,#00fff1,#ff00aa);background-size:100% 200%;background-position:0 var(--neon-position,0%);filter:blur(34px);opacity:.63}#neon-card{--neon-position:0%;position:absolute;width:min(66%,440px);height:220px;left:50%;top:50%;transform:translate(-50%,-50%);border:2px solid transparent;border-radius:18px;padding:28px;background:linear-gradient(#111522,#111522) padding-box,linear-gradient(0deg,#ff00aa,#00fff1,#ff00aa) border-box;background-size:100% 100%,100% 200%;background-position:0 0,0 var(--neon-position);box-shadow:0 0 0 1px #ffffff08 inset}#neon-card small{color:#84e4de;font-size:9px}#neon-card h2{font-size:clamp(24px,4vw,34px);line-height:1.15;margin:14px 0 9px}#neon-card p{font-size:11px;color:#939eb3}#neon-card>span{position:absolute;right:24px;bottom:20px;font:10px ui-monospace,monospace;color:#f0a5dc}.stage canvas{display:block;width:100%;height:100%}.canvas-caption{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:90%;text-align:center;pointer-events:none;text-shadow:0 2px 15px #07101b}.canvas-caption small{font-size:9px;color:#94c7ca}.canvas-caption b{display:block;margin-top:10px;font-size:clamp(20px,4vw,32px);letter-spacing:-.03em}.kind-interactive-grid-pattern{cursor:crosshair;touch-action:none}
/* Marquee and glyph matrix */
.marquee-label{position:absolute;top:48px;left:0;right:0;text-align:center;font:9px ui-monospace,monospace;letter-spacing:.12em;color:#8e9eb4}#marquee-track{position:absolute;left:0;top:105px;display:flex;gap:16px;width:max-content;will-change:transform}.marquee-group{display:flex;gap:16px;flex-shrink:0}.marquee-group[aria-hidden]{pointer-events:none}.marquee-card{width:150px;height:125px;border:1px solid #354355;background:linear-gradient(145deg,#1a2636,#111925);border-radius:13px;padding:15px;display:grid;grid-template:1fr auto auto/1fr}.marquee-card i{font-style:normal;font-size:26px;color:#8ce3d1}.marquee-card b{font-size:18px}.marquee-card small{font-size:8px;color:#7f91a8;margin-top:6px}.marquee-line{position:absolute;left:10%;right:10%;bottom:45px;height:1px;background:linear-gradient(90deg,transparent,#6b7d98,transparent)}.matrix-title{position:absolute;left:8%;bottom:12%;pointer-events:none}.matrix-title small{font-size:9px;color:#6baf9c}.matrix-title b{display:block;font-size:clamp(22px,4vw,34px);margin-top:10px;color:#c2f2df}
/* Glare and shimmer */
#glare-card{position:absolute;inset:12% 13%;overflow:hidden;text-align:left;border:1px solid #39435b;border-radius:18px;padding:28px;color:#eef2fa;background:radial-gradient(circle at 80% 0,#273050,#131827 65%)}#glare-card>small{font-size:9px;color:#a6accb}#glare-card>b{position:relative;display:block;font-size:clamp(24px,4vw,36px);line-height:1.2;margin:16px 0}#glare-card>em{position:absolute;bottom:23px;font:9px ui-monospace,monospace;color:#9aa5c1;font-style:normal}#glare-light{position:absolute;inset:-30%;pointer-events:none;will-change:transform}.shimmer-demo{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;background:radial-gradient(circle at 50% 65%,#1e2944,#0c111b 65%)}.shimmer-demo>small{font-size:9px;color:#8696b6;margin-bottom:28px}#shimmer{position:relative;isolation:isolate;overflow:hidden;width:230px;height:62px;border:1px solid #4a5266;border-radius:100px;color:white;background:#222b3a;box-shadow:0 10px 30px #0006}#shimmer:active{transform:translateY(1px)}.shimmer-rotor{position:absolute;z-index:-3;inset:-180%;background:conic-gradient(from 225deg,transparent 0,#fff 90deg,transparent 90deg);will-change:transform}.shimmer-cut{position:absolute;z-index:-2;inset:2px;border-radius:100px;background:#080b12}.shimmer-shade{position:absolute;inset:0;border-radius:100px;box-shadow:inset 0 -8px 10px #ffffff1f}.shimmer-label{position:relative;font-size:14px;font-weight:600;letter-spacing:.04em}.shimmer-label b{margin-left:18px;color:#b8f5e9}.shimmer-demo p{font-size:9px;color:#76859d;margin-top:22px}
/* Number, ripple, retro */
.ticker{position:absolute;inset:0;display:grid;place-content:center;text-align:center;background:radial-gradient(circle at center,#17233a,#0b101b 70%)}.ticker>small{color:#8da2c0;font-size:9px}.ticker>div:not(.ticker-track){display:flex;justify-content:center;align-items:start}#num{font-size:clamp(70px,13vw,116px);font-weight:650;line-height:1.15;letter-spacing:-.06em;font-variant-numeric:tabular-nums}.ticker div>i{font-style:normal;color:#83e0ca;font-size:28px;margin:17px 0 0 10px}.ticker p{font-size:11px;color:#8796ae}.ticker-track{width:180px;height:2px;margin:14px auto 0;background:#26344b}.ticker-track i{display:block;width:100%;height:100%;background:#7ae2c9;transform-origin:left}.ripple-fade{position:absolute;inset:0;mask-image:linear-gradient(to bottom,#fff,transparent)}.ripple-fade i{position:absolute;left:50%;top:48%;border:1px solid #b8d4ff;border-radius:50%;box-shadow:0 0 12px #8cbfff12}.ripple-core{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);text-align:center;padding:16px 22px;border-radius:50%;background:#101927dd}.ripple-core b{display:block;font-size:17px}.ripple-core span{font:7px ui-monospace,monospace;color:#92a5c1}.retro-title{position:absolute;left:8%;top:10%;pointer-events:none}.retro-title small{color:#d090c9;font-size:8px}.retro-title b{display:block;font-size:clamp(28px,6vw,50px);line-height:.93;letter-spacing:-.05em;margin-top:9px;color:#e4ddf6;text-shadow:3px 3px 0 #784d91}
/* List and type */
.list-heading{position:absolute;top:16px;left:9%;right:9%;display:flex;justify-content:space-between;font-size:12px}.list-heading small{font-size:9px;color:#86d8c5}#list{position:absolute;left:9%;right:9%;top:48px;display:flex;flex-direction:column;gap:7px}.event{display:flex;align-items:center;gap:11px;padding:9px 12px;border:1px solid #303c50;border-radius:9px;background:#172131;transform-origin:top}.event>i{display:grid;place-items:center;width:28px;height:28px;background:#21394a;border-radius:8px;color:#8be3d2;font-style:normal}.event>div{flex:1}.event b{display:block;font-size:11px}.event small{display:block;font-size:7px;color:#8191a7;margin-top:3px}.event time{font-size:8px;color:#77869c}.shiny-wrap,.gradient-wrap{position:absolute;inset:0;display:grid;place-content:center;text-align:center;padding:20px;background:radial-gradient(circle at 50% 55%,#1a2130,#0c1018 68%)}.shiny-wrap>small,.gradient-wrap>small{font-size:8px;color:#78869b;margin-bottom:25px}#shiny-text{font-size:clamp(25px,5vw,42px);font-weight:650;letter-spacing:-.035em;color:transparent;background-image:linear-gradient(90deg,transparent,rgba(255,255,255,.95),transparent),linear-gradient(#777e8c,#777e8c);background-repeat:no-repeat;background-clip:text;-webkit-background-clip:text}.shiny-wrap p,.gradient-wrap p{font:8px ui-monospace,monospace;color:#66758a;margin-top:25px}#gradient-text{font-size:clamp(36px,8vw,68px);font-weight:700;letter-spacing:-.06em;color:transparent}
/* Beam, hypertext, dock, word, typing */
#beam-card{position:absolute;inset:12% 17%;border:1px solid #30394c;border-radius:18px;padding:27px;background:linear-gradient(140deg,#171f2d,#101520);overflow:hidden}#beam-card small{color:#9c8ac5;font-size:8px}#beam-card h2{font-size:clamp(25px,4vw,37px);line-height:1.15;margin:17px 0}#beam-card p{font:8px ui-monospace,monospace;color:#7d8ba1}#beam{position:absolute;left:0;top:0;width:50px;height:2px;background:linear-gradient(90deg,transparent,#9c40ff,#ffaa40);box-shadow:0 0 9px #b978ff;will-change:transform}.kind-hyper-text{display:grid;place-items:center;background:radial-gradient(circle at 50% 50%,#152b31,#0b1319 70%)}#hyper{font:700 clamp(25px,6vw,53px)/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:-.055em;color:#b8f1df;background:none;border:0;white-space:nowrap}.hyper-meta{position:absolute;bottom:24%;font:8px ui-monospace,monospace;color:#668a89;letter-spacing:.1em}.desktop{position:absolute;top:15%;left:0;right:0;text-align:center}.desktop span{display:block;font-size:23px;font-weight:650;letter-spacing:-.04em}.desktop small{display:block;margin-top:8px;color:#8292a7;font-size:9px}.kind-dock{background:radial-gradient(ellipse at 50% 100%,#20334b,#0d1520 65%)}#dock{position:absolute;left:50%;bottom:36px;transform:translateX(-50%);display:flex;align-items:end;justify-content:center;gap:8px;min-height:90px;padding:10px 12px;border:1px solid #4d5f7166;border-radius:18px;background:#c3d8e313;backdrop-filter:blur(12px)}.dock-icon{position:relative;flex:0 0 auto;display:grid;place-items:center;width:40px;height:40px;padding:0;border:1px solid #ffffff1f;border-radius:12px;color:#d6f8f0;background:linear-gradient(145deg,#344d62,#1a2939);transition:background .15s}.dock-icon[aria-pressed=true]{background:linear-gradient(145deg,#477f82,#244658);border-color:#8de5d088}.dock-icon i{font-style:normal;font-size:22px}.dock-icon span{position:absolute;bottom:calc(100% + 12px);left:50%;transform:translateX(-50%);font-size:8px;color:#bdd6df;opacity:0;white-space:nowrap}.dock-icon:hover span,.dock-icon:focus span{opacity:1}.word-line{position:absolute;left:7%;right:7%;top:37%;font-size:clamp(25px,5vw,43px);font-weight:650;letter-spacing:-.045em;white-space:nowrap;text-align:center}#word-shell{position:relative;display:inline-block;width:2.2em;height:1.35em;vertical-align:bottom;color:#89e4cf;overflow:hidden}#word-shell b{position:absolute;inset:0;text-align:center;will-change:transform}.word-meta{position:absolute;left:0;right:0;bottom:21%;text-align:center;font:8px ui-monospace,monospace;color:#718095;letter-spacing:.12em}.typing-console{position:absolute;inset:12% 9%;border:1px solid #344354;border-radius:12px;background:#101924;box-shadow:0 16px 45px #0005;padding:0 22px}.typing-console>div{display:flex;align-items:center;gap:6px;height:37px;border-bottom:1px solid #273442}.typing-console>div i{width:7px;height:7px;border-radius:50%;background:#f08585}.typing-console>div i:nth-child(2){background:#e4c276}.typing-console>div i:nth-child(3){background:#76d3aa}.typing-console>div span{margin-left:auto;font:8px ui-monospace,monospace;color:#718399}.typing-console p{font-size:clamp(23px,5vw,40px);font-weight:550;letter-spacing:-.035em;margin:37px 0 28px;color:#d7e6f4}.typing-console p b{font-weight:300;color:#85e2c9}.typing-console>small{font-size:8px;color:#62758c}
#lens-ring{position:absolute;width:150px;height:150px;transform:translate(-50%,-50%);border:1px solid #d0f4ff;border-radius:50%;box-shadow:0 0 0 1px #07111f66,0 8px 30px #0005,inset 0 0 20px #b9e5ff18;pointer-events:none}.kind-ripple{background:radial-gradient(circle at 50% 48%,#1b2e46,#0b111c 70%)}
@media(max-width:480px){main{padding:13px}.stage{height:350px;margin-top:13px}main>header{gap:8px}.status{font-size:8px}.controls{gap:8px 10px}.controls input{width:83px}.controls button{padding:6px 9px}#paper{inset:25px 5% auto;padding:17px 7%;min-height:640px}#paper section{gap:8px}#neon-halo,#neon-card{width:82%;height:220px}#neon-card{padding:24px}.pointer-copy{left:8%;top:18%}.marquee-label{top:64px}#marquee-track{top:125px}#glare-card{inset:10% 7%;padding:23px}#beam-card{inset:12% 8%;padding:25px}#hyper{font-size:25px}.word-line{font-size:24px;left:4%;right:4%}#dock{bottom:44px;gap:5px;padding:9px}.typing-console{inset:12% 6%;padding:0 16px}.typing-console p{font-size:24px}.list-heading,#list{left:5%;right:5%}.event{padding:8px}.event time{display:none}.lens-hint{font-size:7px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
</style><style data-gallery-style>
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}body{display:grid!important;place-items:center!important}main{width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:0!important}main>header,main>.controls,main>.help,main>.credits{display:none!important}.stage{width:100%!important;height:100%!important;min-height:0!important;margin:0!important;border:0!important;border-radius:0!important}*:focus{outline:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}
</style></head><body><main><header><div><span class="eyebrow">MAGIC UI / ANIMATED GRADIENT TEXT</span><h1>暖橙与紫色在字形中往返</h1></div><div class="status" id="state">正在准备画面</div></header><section class="stage kind-animated-gradient-text" id="scene" tabindex="0" role="group" aria-label="暖橙与紫色在字形中往返，点击「切换配色」比较两组色带，拖动速度或暂停。"><div id="art"></div></section><div class="controls"><label>流动速度 <input id="speed" type="range" min="0.5" max="2" step="0.25" value="1"><output id="speedOut">1×</output></label><button id="palette" type="button">切换配色</button><button id="toggle" type="button">暂停</button><button id="replay" type="button">重播</button></div><p class="help">点击「切换配色」比较两组色带，拖动速度或暂停。</p><details class="credits"><summary>来源与许可</summary><p>Magic UI 的 animated-gradient-text 采用 MIT。本档案使用原生 Web API 独立复现。<a href="https://magicui.design/docs/components/animated-gradient-text">官方示例</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/apps/www/registry/magicui/animated-gradient-text.tsx">固定版本源码</a> · <a href="https://github.com/magicuidesign/magicui/blob/b0b2e4974b1b68cd5278277c6837a27736e20c3a/LICENSE.md">许可原文</a></p></details></main><script>const EFFECT="animated-gradient-text";<\/script><script>'use strict';
const $ = id => document.getElementById(id);
const scene = $('scene');
const art = $('art');
const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
const fineQuery = matchMedia('(any-hover: hover) and (any-pointer: fine)');
const AUTO = !['lens','pointer','smooth-cursor','interactive-grid-pattern','glare-hover','dock','scroll-progress'].includes(EFFECT);
const TAU = Math.PI * 2;
let reduced = reducedQuery.matches;
let paused = reduced;
let time = reduced ? 2.2 : 0;
let previous = performance.now();
let vars = {};
let seed = 271828;
const clamp = (value,min,max) => Math.max(min,Math.min(max,value));
const number = (id,fallback) => $(id) ? Number($(id).value) : fallback;
const fmt = (value,digits=2) => Number(value).toFixed(digits);
function random(){seed |= 0;seed = seed + 0x6D2B79F5 | 0;let n=Math.imul(seed^seed>>>15,1|seed);n=n+Math.imul(n^n>>>7,61|n)^n;return ((n^n>>>14)>>>0)/4294967296}
function status(text){$('state').textContent=text}
function point(event){const r=scene.getBoundingClientRect();return {x:clamp(event.clientX-r.left,0,r.width),y:clamp(event.clientY-r.top,0,r.height)}}
function canvas(){const c=art.querySelector('canvas');if(!c)return null;const r=c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(r.width*dpr)||c.height!==Math.round(r.height*dpr)){c.width=Math.round(r.width*dpr);c.height=Math.round(r.height*dpr)}const ctx=c.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);return {c,ctx,w:r.width,h:r.height}}
function starMap(){return \`<svg class="star-map" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><title>可放大的星云观测图</title><rect width="640" height="360" fill="#0a1630"/><path d="M0 280L105 160 182 252 295 92 395 248 505 126 640 270V360H0Z" fill="#172c4e"/><path d="M0 310L135 230 220 303 355 200 470 292 575 214 640 252V360H0Z" fill="#244667"/><g fill="#b9e5ff">\${Array.from({length:38},(_,i)=>\`<circle cx="\${(i*83)%620+10}" cy="\${(i*47)%210+15}" r="\${i%5===0?2.3:1.1}"/>\`).join('')}</g><g stroke="#6de0dc" stroke-width="1.5" fill="none"><path d="M82 82L165 130 252 70 335 135 430 70 548 138"/><path d="M165 130L201 205 335 135 380 222" stroke-dasharray="4 5"/></g><g fill="#f5d491"><circle cx="82" cy="82" r="5"/><circle cx="165" cy="130" r="5"/><circle cx="252" cy="70" r="6"/><circle cx="335" cy="135" r="5"/><circle cx="430" cy="70" r="5"/><circle cx="548" cy="138" r="5"/></g><g fill="#d6e6fa" font-family="monospace" font-size="12"><text x="28" y="36">SECTOR 07 / NIGHT ATLAS</text><text x="265" y="60">LYRA</text><text x="440" y="60">VEGA</text><text x="25" y="338">31.2304° N · 121.4737° E</text></g></svg>\`}
function cursorSvg(star=false){return star?\`<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><path d="M20 1L25 14 39 15 28 24 32 38 20 30 8 38 12 24 1 15 15 14Z" fill="#ffd479" stroke="#fff" stroke-width="1.5"/></svg>\`:\`<svg viewBox="0 0 50 54" width="34" height="38" aria-hidden="true"><path d="M43 41L28 7Q25 1 22 7L7 41Q5 47 11 44L24 39Q25 39 27 40L40 45Q46 47 43 41Z" fill="#111827" stroke="white" stroke-width="2.4"/></svg>\`}
function build(){
  if(EFFECT==='scroll-progress') art.innerHTML=\`<div class="read-progress"><i id="scroll-fill"></i></div><article id="paper"><small>FIELD NOTES / 01—05</small><h2>让每一次滚动<br>都有清晰的方向</h2><p>滚动不是离开，而是沿着内容继续向前。顶部的渐变色条记录已经走过的比例。</p><section><b>01 · 观察</b><span>从当前 viewport 中找到阅读起点。</span></section><section><b>02 · 推进</b><span>滚轮、触摸和键盘映射到同一比例。</span></section><section><b>03 · 抵达</b><span>抵达末尾时，完整色条给出明确反馈。</span></section><p>DESIGNING MOTION WITH PURPOSE.</p></article><span class="scroll-percent" id="scroll-percent">0%</span>\`;
  if(EFFECT==='lens') art.innerHTML=\`<div class="map-base">\${starMap()}</div><div id="lens-clip"><div id="lens-zoom">\${starMap()}</div></div><div id="lens-ring"></div><span class="lens-hint">MOVE TO INSPECT · 150%</span>\`;
  if(EFFECT==='pointer') art.innerHTML=\`<div class="pointer-copy"><small>CUSTOM INPUT / 02</small><h2>把指针变成<br>探索的邀请</h2><p>在目标区域里，让反馈与情境一致。</p></div><div id="custom-pointer">\${cursorSvg()}</div>\`;
  if(EFFECT==='smooth-cursor') art.innerHTML=\`<div class="smooth-rings"><i></i><i></i><i></i></div><div class="pointer-copy"><small>SPRING INPUT / 400 · 45</small><h2>柔和追随，<br>然后转向。</h2><p id="device-note">精细指针设备启用 · 触摸保留系统反馈</p></div><div id="smooth-pointer">\${cursorSvg()}</div>\`;
  if(EFFECT==='neon-gradient-card') art.innerHTML=\`<div id="neon-halo"></div><div id="neon-card"><small>NEON / MEMBERSHIP</small><h2>为重要的内容<br>留一圈光。</h2><p>清晰边缘之外，是更柔和的层级。</p><span>EXPLORE →</span></div>\`;
  if(EFFECT==='interactive-grid-pattern') art.innerHTML=\`<canvas aria-label="可随指针点亮的方格"></canvas><div class="canvas-caption"><small>INTERACTIVE FIELD</small><b>划过，留下短暂的轨迹</b></div>\`;
  if(EFFECT==='flickering-grid') art.innerHTML=\`<canvas aria-label="随机明暗的闪烁网格"></canvas><div class="canvas-caption"><small>SIGNAL / NOISE</small><b>秩序之中，仍有随机</b></div>\`;
  if(EFFECT==='marquee'){const items=[['✦','创意'],['◌','动效'],['⌘','代码'],['↗','设计'],['◎','原型'],['✳','实验']];const group=\`<div class="marquee-group">\${items.map(([icon,text])=>\`<div class="marquee-card"><i>\${icon}</i><b>\${text}</b><small>MAGIC / UI</small></div>\`).join('')}</div>\`;art.innerHTML=\`<div class="marquee-label">SELECTED DISCIPLINES · CONTINUOUS ARCHIVE</div><div id="marquee-track">\${group}<div aria-hidden="true">\${group}</div></div><div class="marquee-line"></div>\`}
  if(EFFECT==='glyph-matrix') art.innerHTML=\`<canvas aria-label="持续变异的字符矩阵"></canvas><div class="matrix-title"><small>GLYPH MATRIX / 90 MS</small><b>01 · 数据正在呼吸</b></div>\`;
  if(EFFECT==='glare-hover') art.innerHTML=\`<button id="glare-card" type="button"><span id="glare-light"></span><small>INTERACTION / 650 MS</small><b>一道光，<br>提示这里可以探索。</b><em>HOVER OR PRESS ENTER ↗</em></button>\`;
  if(EFFECT==='shimmer-button') art.innerHTML=\`<div class="shimmer-demo"><small>READY TO SHIP?</small><button id="shimmer" type="button"><span class="shimmer-rotor" id="rotor"></span><span class="shimmer-cut"></span><span class="shimmer-shade"></span><span class="shimmer-label">发布下一次想法 <b>↗</b></span></button><p id="click-count">已点击 0 次 · 亮带不会遮挡操作</p></div>\`;
  if(EFFECT==='particles') art.innerHTML=\`<canvas aria-label="受指针牵引的粒子"></canvas><div class="canvas-caption"><small>100 PARTICLES / FIXED SEED</small><b>让背景回应你的靠近</b></div>\`;
  if(EFFECT==='number-ticker') art.innerHTML=\`<div class="ticker"><small>ARCHIVED EXPERIMENTS</small><div><span id="num">0</span><i>↗</i></div><p>每一次计数，都把变化过程讲清楚。</p><div class="ticker-track"><i id="ticker-fill"></i></div></div>\`;
  if(EFFECT==='ripple') art.innerHTML=\`<div class="ripple-fade" id="ripples">\${Array.from({length:10},(_,i)=>\`<i data-ring="\${i}"></i>\`).join('')}</div><div class="ripple-core"><b>连接中</b><span>ESTABLISHING SIGNAL</span></div>\`;
  if(EFFECT==='retro-grid') art.innerHTML=\`<canvas aria-label="向地平线推进的透视网格"></canvas><div class="retro-title"><small>BEYOND THE HORIZON</small><b>RETRO<br>FORWARD</b></div>\`;
  if(EFFECT==='animated-list') art.innerHTML=\`<div class="list-heading"><span>实时事件</span><small>LIVE / <b id="list-count">1</b></small></div><div id="list"></div>\`;
  if(EFFECT==='animated-shiny-text') art.innerHTML=\`<div class="shiny-wrap"><small>SUBTLE BY DESIGN</small><div id="shiny-text">让细节，也有自己的光。</div><p>ANIMATED SHINY TEXT / 100 PX</p></div>\`;
  if(EFFECT==='animated-grid-pattern') art.innerHTML=\`<canvas aria-label="轮流亮起并换位的网格"></canvas><div class="canvas-caption"><small>GENERATIVE FIELD / 04 S</small><b>每一次亮起，都是新的位置</b></div>\`;
  if(EFFECT==='border-beam') art.innerHTML=\`<div id="beam-card"><i id="beam"></i><small>BORDER BEAM / 06 S</small><h2>只让边缘<br>替重点发声。</h2><p>CONTENT STAYS CLEAR.</p></div>\`;
  if(EFFECT==='hyper-text') art.innerHTML=\`<button id="hyper" type="button" aria-label="重新播放字符扰动">CREATIVE MOTION</button><div class="hyper-meta">SCRAMBLE → RESOLVE · 800 MS</div>\`;
  if(EFFECT==='animated-gradient-text') art.innerHTML=\`<div class="gradient-wrap"><small>A LITTLE COLOR GOES A LONG WAY</small><div id="gradient-text">让灵感发生。</div><p>ANIMATED GRADIENT TEXT</p></div>\`;
  if(EFFECT==='dock'){const icons=[['✦','灵感'],['⌘','命令'],['◌','画板'],['↗','发布'],['◎','预览'],['✳','实验']];art.innerHTML=\`<div class="desktop"><span>PARTICLE OS</span><small>选择一件工具，继续创作。</small></div><div id="dock" aria-label="工具栏">\${icons.map(([icon,label],i)=>\`<button class="dock-icon" type="button" data-index="\${i}" aria-label="\${label}" aria-pressed="\${i===0}"><i>\${icon}</i><span>\${label}</span></button>\`).join('')}</div>\`}
  if(EFFECT==='word-rotate') art.innerHTML=\`<div class="word-line">一起，<span id="word-shell"><b id="word-old"></b><b id="word-new">想象</b></span><span>下一次可能。</span></div><div class="word-meta">WORD ROTATE / 2500 MS</div>\`;
  if(EFFECT==='typing-animation') art.innerHTML=\`<div class="typing-console"><div><i></i><i></i><i></i><span>idea.txt · LIVE</span></div><p><span id="typed"></span><b id="caret">|</b></p><small>WRITE · PAUSE · DELETE · REPEAT</small></div>\`;
}
function reset(){
  seed=271828;vars={pointer:{x:0,y:0},active:false,star:false};
  if(EFFECT==='scroll-progress'){vars.progress=0;if($('progress'))$('progress').value='0'}
  if(EFFECT==='lens'){vars.pointer={x:scene.clientWidth*.58,y:scene.clientHeight*.45};vars.zoom=1.5}
  if(EFFECT==='pointer'){vars.pointer={x:scene.clientWidth*.66,y:scene.clientHeight*.52};vars.active=true;vars.star=false}
  if(EFFECT==='smooth-cursor'){vars.pointer={x:scene.clientWidth*.66,y:scene.clientHeight*.52};vars.current={x:scene.clientWidth*.2,y:scene.clientHeight*.7};vars.active=true;vars.angle=-24}
  if(EFFECT==='interactive-grid-pattern'){vars.trail=[];vars.cell=-1}
  if(EFFECT==='glare-hover'){vars.sweepStart=performance.now()-325;vars.active=true}
  if(EFFECT==='particles'){vars.pSmooth={x:0,y:0};vars.particles=Array.from({length:160},()=>({x:random(),y:random(),r:.4+random()*2,a:.15+random()*.6,dx:(random()-.5)*.005,dy:(random()-.5)*.005,m:.3+random()*2}))}
  if(EFFECT==='number-ticker'){vars.num=reduced?12800:0;vars.velocity=0;vars.target=12800;vars.completeAt=null}
  if(EFFECT==='animated-list'){vars.list=[0];vars.itemStart={0:time};vars.nextItem=1;vars.nextAuto=time+1}
  if(EFFECT==='word-rotate'){vars.wordIndex=0;vars.wordStart=performance.now()}
  if(EFFECT==='typing-animation'){vars.typingBase=time;vars.wordOffset=0}
  if(EFFECT==='hyper-text'){vars.hyperStart=performance.now()}
  if(EFFECT==='dock'){vars.sizes=Array(6).fill(40);vars.selected=0;vars.dockX=null}
  if(EFFECT==='marquee'||EFFECT==='border-beam')vars.reverse=false;
  if(EFFECT==='animated-gradient-text')vars.palette=0;
  outputs();render();
}
function outputs(){
  const pairs={zoom:['zoomOut',v=>(v/100).toFixed(1)+'×'],damping:['dampingOut',v=>v],duration:['durationOut',v=>v+(EFFECT==='hyper-text'?'ms':'s')],fade:['fadeOut',v=>(v/1000).toFixed(1)+'s'],chance:['chanceOut',v=>v+'%'],interval:['intervalOut',v=>EFFECT==='animated-list'||EFFECT==='word-rotate'?(v/1000).toFixed(1)+'s':v+'ms'],angle:['angleOut',v=>v+'°'],quantity:['quantityOut',v=>v],count:['countOut',v=>v],width:['widthOut',v=>v+'px'],speed:['speedOut',v=>v+'×'],magnification:['magnificationOut',v=>v+'px'],progress:['progressOut',v=>v+'%']};
  for(const [id,[out,format]] of Object.entries(pairs))if($(id)&&$(out))$(out).textContent=format($(id).value);
}
function addListItem(){if(vars.list.length>=5){vars.list=[]}const id=vars.nextItem++;vars.list.unshift(id);vars.itemStart[id]=performance.now();vars.nextAuto=time+number('interval',1000)/1000;render()}
function nextWord(){vars.wordIndex=(vars.wordIndex+1)%4;vars.wordStart=performance.now();render()}
function nextTyping(){vars.wordOffset++;vars.typingBase=time;render()}
function scramble(){vars.hyperStart=performance.now();render()}
function activate(event){const p=point(event);vars.pointer=p;vars.active=true;scene.dataset.x=fmt(p.x,1);scene.dataset.y=fmt(p.y,1);render()}
function wire(){
  if($('toggle'))$('toggle').addEventListener('click',()=>{paused=!paused;$('toggle').textContent=paused?'继续':'暂停';previous=performance.now();render()});
  $('replay').addEventListener('click',()=>{time=reduced?2.2:0;reset();previous=performance.now()});
  art.querySelectorAll('input').forEach(()=>{});
  document.querySelectorAll('.controls input').forEach(input=>input.addEventListener('input',()=>{outputs();if(EFFECT==='scroll-progress'){vars.progress=Number(input.value)/100}if(EFFECT==='ripple'||EFFECT==='animated-grid-pattern'||EFFECT==='particles'){time=time}render()}));
  if(EFFECT==='scroll-progress'){
    scene.addEventListener('wheel',event=>{event.preventDefault();vars.progress=clamp(vars.progress+event.deltaY/1200,0,1);$('progress').value=String(Math.round(vars.progress*100));outputs();render()},{passive:false});
    scene.addEventListener('keydown',event=>{if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(event.key))return;event.preventDefault();const d=['ArrowDown','ArrowRight'].includes(event.key)?.05:-.05;vars.progress=clamp(vars.progress+d,0,1);$('progress').value=String(Math.round(vars.progress*100));outputs();render()});
  }
  if(EFFECT==='lens'){
    scene.addEventListener('pointermove',activate);scene.addEventListener('pointerenter',activate);scene.addEventListener('pointerleave',()=>{vars.active=false;render()});
    scene.addEventListener('keydown',event=>{if(event.key==='Escape'){vars.active=false;render();return}const delta={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[event.key];if(!delta)return;event.preventDefault();vars.active=true;vars.pointer.x=clamp(vars.pointer.x+delta[0],0,scene.clientWidth);vars.pointer.y=clamp(vars.pointer.y+delta[1],0,scene.clientHeight);render()});
  }
  if(EFFECT==='pointer'){
    scene.style.cursor='none';scene.addEventListener('pointermove',activate);scene.addEventListener('pointerenter',activate);scene.addEventListener('pointerleave',()=>{vars.active=false;scene.style.cursor='';render()});
    $('shape').addEventListener('click',()=>{vars.star=!vars.star;$('custom-pointer').innerHTML=cursorSvg(vars.star);render()});
  }
  if(EFFECT==='smooth-cursor'){
    scene.addEventListener('pointermove',event=>{if(event.pointerType==='touch'||!fineQuery.matches)return;activate(event)});scene.addEventListener('pointerleave',()=>{vars.active=false;render()});
  }
  if(EFFECT==='interactive-grid-pattern'){
    scene.addEventListener('pointermove',event=>{const p=point(event),cols=Math.ceil(scene.clientWidth/40),rows=Math.ceil(scene.clientHeight/40),col=clamp(Math.floor(p.x/40),0,cols-1),row=clamp(Math.floor(p.y/40),0,rows-1);vars.cell=row*cols+col;vars.trail.push({col,row,at:performance.now()});vars.trail=vars.trail.slice(-24);scene.dataset.cell=String(vars.cell);render()});
  }
  if(EFFECT==='glare-hover'){
    const start=()=>{vars.sweepStart=performance.now();vars.active=true;render()};$('glare-card').addEventListener('pointerenter',start);$('glare-card').addEventListener('click',start);$('glare-card').addEventListener('focus',start);$('sweep').addEventListener('click',start);$('glare-card').addEventListener('pointerleave',()=>{vars.active=false;render()});
  }
  if(EFFECT==='shimmer-button')$('shimmer').addEventListener('click',()=>{vars.clicks=(vars.clicks||0)+1;$('click-count').textContent=\`已点击 \${vars.clicks} 次 · 亮带不会遮挡操作\`;scene.dataset.clicks=String(vars.clicks)});
  if(EFFECT==='particles'){scene.addEventListener('pointermove',activate);scene.addEventListener('pointerleave',()=>{vars.active=false})}
  if(EFFECT==='number-ticker')$('target').addEventListener('click',()=>{vars.target=vars.target===12800?2048:12800;vars.num=0;vars.velocity=0;vars.completeAt=null;render()});
  if(EFFECT==='animated-list')$('next').addEventListener('click',addListItem);
  if(EFFECT==='word-rotate')$('next').addEventListener('click',nextWord);
  if(EFFECT==='typing-animation')$('next').addEventListener('click',nextTyping);
  if(EFFECT==='hyper-text'){$('scramble').addEventListener('click',scramble);$('hyper').addEventListener('click',scramble);$('hyper').addEventListener('pointerenter',scramble)}
  if(EFFECT==='animated-gradient-text')$('palette').addEventListener('click',()=>{vars.palette=1-(vars.palette||0);render()});
  for(const button of [$('reverse')].filter(Boolean))button.addEventListener('click',()=>{vars.reverse=!vars.reverse;render()});
  if(EFFECT==='dock'){
    $('dock').addEventListener('pointermove',event=>{vars.dockX=event.clientX;scene.dataset.x=fmt(event.clientX,1)});$('dock').addEventListener('pointerleave',()=>{vars.dockX=null});
    $('dock').querySelectorAll('button').forEach(button=>{button.addEventListener('click',()=>{vars.selected=Number(button.dataset.index);$('dock').querySelectorAll('button').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));status('已选择 '+button.getAttribute('aria-label'));render()});button.addEventListener('focus',()=>{const r=button.getBoundingClientRect();vars.dockX=r.left+r.width/2});button.addEventListener('blur',()=>{vars.dockX=null})});
  }
  reducedQuery.addEventListener('change',event=>{reduced=event.matches;paused=reduced;if(reduced)time=2.2;reset()});
}
function drawGrid(kind){
  const surface=canvas();if(!surface)return;const {ctx,w,h}=surface;ctx.clearRect(0,0,w,h);
  if(kind==='interactive-grid-pattern'){
    ctx.fillStyle='#0d1722';ctx.fillRect(0,0,w,h);const cols=Math.ceil(w/40),rows=Math.ceil(h/40),now=performance.now(),fade=number('fade',1000);ctx.strokeStyle='rgba(117,157,179,.22)';ctx.lineWidth=1;
    for(let x=0;x<=cols;x++){ctx.beginPath();ctx.moveTo(x*40+.5,0);ctx.lineTo(x*40+.5,h);ctx.stroke()}for(let y=0;y<=rows;y++){ctx.beginPath();ctx.moveTo(0,y*40+.5);ctx.lineTo(w,y*40+.5);ctx.stroke()}
    for(const item of vars.trail){const age=reduced?0:now-item.at;if(age>fade)continue;const alpha=(1-age/fade)*.62;ctx.fillStyle=\`rgba(90,225,203,\${alpha})\`;ctx.fillRect(item.col*40+1,item.row*40+1,39,39)}scene.dataset.trail=String(vars.trail.filter(item=>now-item.at<fade).length);
  }
  if(kind==='flickering-grid'){
    if(!vars.cells||vars.cw!==w||vars.ch!==h){vars.cw=w;vars.ch=h;vars.cols=Math.ceil(w/10);vars.rows=Math.ceil(h/10);vars.cells=Array.from({length:vars.cols*vars.rows},()=>random()*.55);vars.lastTick=0;vars.tick=0}
    const tick=Math.floor(time*10);if(tick!==vars.lastTick&&!paused){const changes=Math.floor(vars.cells.length*number('chance',30)/100*.12);for(let n=0;n<changes;n++){const i=Math.floor(random()*vars.cells.length);vars.cells[i]=random()*.55}vars.lastTick=tick;vars.tick++}
    ctx.fillStyle='#0b141d';ctx.fillRect(0,0,w,h);for(let i=0;i<vars.cells.length;i++){const x=(i%vars.cols)*10,y=Math.floor(i/vars.cols)*10;ctx.fillStyle=\`rgba(112,211,190,\${vars.cells[i]})\`;ctx.fillRect(x,y,4,4)}scene.dataset.tick=String(vars.tick);
  }
  if(kind==='glyph-matrix'){
    const cell=14,cols=Math.ceil(w/cell),rows=Math.ceil(h/cell);if(!vars.glyphs||vars.gw!==w||vars.gh!==h){vars.gw=w;vars.gh=h;vars.glyphs=Array.from({length:cols*rows},()=>Math.floor(random()*11));vars.alphas=Array.from({length:cols*rows},()=>.08+random()*.55);vars.lastGlyphTick=0;vars.tick=0}
    const interval=number('interval',90),tick=Math.floor(time*1000/interval);if(tick!==vars.lastGlyphTick&&!paused){const changes=Math.max(1,Math.floor(vars.glyphs.length*.04));for(let n=0;n<changes;n++){const i=Math.floor(random()*vars.glyphs.length);vars.glyphs[i]=Math.floor(random()*11);vars.alphas[i]=.08+random()*.55}vars.lastGlyphTick=tick;vars.tick++}
    const glyphs='01·•+*/\\\\<>=',gradient=ctx.createLinearGradient(0,0,0,h);gradient.addColorStop(0,'#0c1b20');gradient.addColorStop(1,'#080e15');ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);ctx.font='12px ui-monospace,monospace';ctx.textBaseline='top';for(let i=0;i<vars.glyphs.length;i++){const y=Math.floor(i/cols),x=i%cols;ctx.fillStyle=\`rgba(104,225,185,\${vars.alphas[i]*(1-y/rows*.6)})\`;ctx.fillText(glyphs[vars.glyphs[i]],x*cell,y*cell)}scene.dataset.tick=String(vars.tick);scene.dataset.glyph=vars.glyphs.slice(0,20).join(',');
  }
  if(kind==='retro-grid'){
    const angle=number('angle',65),horizon=h*.23+(65-angle)*1.1,phase=(time%4)/4;const bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#130f2d');bg.addColorStop(.55,'#10172c');bg.addColorStop(1,'#071d29');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);ctx.strokeStyle='rgba(77,231,220,.62)';ctx.lineWidth=1;
    for(let i=-14;i<=14;i++){ctx.beginPath();ctx.moveTo(w/2+i*2,horizon);ctx.lineTo(w/2+i*w/9,h);ctx.stroke()}
    for(let i=0;i<24;i++){const z=(i+phase)/24,y=horizon+(h-horizon)*z*z;ctx.globalAlpha=.25+z*.75;ctx.lineWidth=.7+z*1.2;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}ctx.globalAlpha=1;ctx.strokeStyle='rgba(238,105,196,.5)';ctx.beginPath();ctx.moveTo(0,horizon);ctx.lineTo(w,horizon);ctx.stroke();scene.dataset.angle=String(angle);
  }
  if(kind==='particles'){
    const count=number('quantity',100),gradient=ctx.createRadialGradient(w*.5,h*.45,0,w*.5,h*.45,w*.65);gradient.addColorStop(0,'#16263a');gradient.addColorStop(1,'#080d17');ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);const target=vars.active?{x:vars.pointer.x-w/2,y:vars.pointer.y-h/2}:{x:0,y:0};const ease=reduced?1:.06;vars.pSmooth.x+=(target.x-vars.pSmooth.x)*ease;vars.pSmooth.y+=(target.y-vars.pSmooth.y)*ease;
    for(let i=0;i<count;i++){const p=vars.particles[i],x=((p.x+p.dx*time)%1+1)%1*w+vars.pSmooth.x/p.m*.12,y=((p.y+p.dy*time)%1+1)%1*h+vars.pSmooth.y/p.m*.12,edge=Math.min(x,y,w-x,h-y),alpha=p.a*clamp(edge/20,0,1);ctx.beginPath();ctx.arc(x,y,p.r,0,TAU);ctx.fillStyle=\`rgba(192,227,255,\${alpha})\`;ctx.fill()}scene.dataset.count=String(count);
  }
  if(kind==='animated-grid-pattern'){
    const count=number('count',30),cols=Math.ceil(w/40),rows=Math.ceil(h/40);ctx.fillStyle='#0e1520';ctx.fillRect(0,0,w,h);ctx.strokeStyle='rgba(149,163,192,.17)';for(let x=0;x<=cols;x++){ctx.beginPath();ctx.moveTo(x*40+.5,0);ctx.lineTo(x*40+.5,h);ctx.stroke()}for(let y=0;y<=rows;y++){ctx.beginPath();ctx.moveTo(0,y*40+.5);ctx.lineTo(w,y*40+.5);ctx.stroke()}
    for(let i=0;i<count;i++){const cycle=Math.floor(time/4.5+i*.07),r1=Math.sin((i+1)*91.17+cycle*13.7)*43758.5453,r2=Math.sin((i+3)*27.31+cycle*7.3)*24634.6345,col=Math.floor((r1-Math.floor(r1))*cols),row=Math.floor((r2-Math.floor(r2))*rows),phase=(time+i*.1)%4.5,alpha=Math.sin(clamp(phase/4,0,1)*Math.PI)*.65;ctx.fillStyle=\`rgba(117,152,255,\${alpha})\`;ctx.fillRect(col*40+1,row*40+1,39,39)}scene.dataset.count=String(count);scene.dataset.cycle=String(Math.floor(time/4.5));
  }
}
function render(){
  scene.dataset.time=fmt(time,3);scene.dataset.paused=String(paused);scene.dataset.motion=reduced?'reduced':'full';
  if(EFFECT==='scroll-progress'){
    const p=clamp(vars.progress||0,0,1);$('scroll-fill').style.transform=\`scaleX(\${p})\`;$('paper').style.transform=\`translateY(\${-p*Math.max(0,$('paper').scrollHeight-scene.clientHeight+40)}px)\`;$('scroll-percent').textContent=Math.round(p*100)+'%';scene.dataset.progress=fmt(p,3);status('已阅读 '+Math.round(p*100)+'%');
  }
  if(EFFECT==='lens'){
    const p=vars.pointer,zoom=number('zoom',150)/100,active=vars.active;scene.dataset.x=fmt(p.x,1);scene.dataset.y=fmt(p.y,1);scene.dataset.zoom=fmt(zoom,2);scene.dataset.active=String(active);$('lens-clip').style.clipPath=\`circle(75px at \${p.x}px \${p.y}px)\`;$('lens-clip').style.opacity=active?'1':'0';$('lens-ring').style.left=p.x+'px';$('lens-ring').style.top=p.y+'px';$('lens-ring').style.opacity=active?'1':'0';$('lens-zoom').style.transform=\`scale(\${zoom})\`;$('lens-zoom').style.transformOrigin=\`\${p.x}px \${p.y}px\`;status(active?'放大 '+zoom.toFixed(1)+'×':'等待指针');
  }
  if(EFFECT==='pointer'){
    const p=vars.pointer;$('custom-pointer').style.transform=\`translate(\${p.x}px,\${p.y}px) translate(-35%,-25%) rotate(-18deg)\`;$('custom-pointer').style.opacity=vars.active?'1':'0';scene.dataset.shape=vars.star?'star':'plane';scene.dataset.active=String(vars.active);status(vars.active?'自定义指针已启用':'等待进入画面');
  }
  if(EFFECT==='smooth-cursor'){
    const enabled=fineQuery.matches;$('smooth-pointer').style.display=enabled?'block':'none';const p=vars.current||vars.pointer;$('smooth-pointer').style.transform=\`translate(\${p.x}px,\${p.y}px) translate(-35%,-25%) rotate(\${vars.angle||0}deg)\`;$('smooth-pointer').style.opacity=vars.active&&enabled?'1':'0';scene.dataset.enabled=String(enabled);scene.dataset.active=String(vars.active);scene.dataset.x=fmt(p.x,1);scene.dataset.y=fmt(p.y,1);scene.dataset.angle=fmt(vars.angle||0,1);status(enabled?'平滑追随中':'当前设备使用系统指针');
  }
  if(EFFECT==='neon-gradient-card'){
    const duration=number('duration',4),pos=(time/duration%1)*200;$('neon-card').style.setProperty('--neon-position',pos+'%');$('neon-halo').style.setProperty('--neon-position',pos+'%');scene.dataset.position=fmt(pos,2);status('霓虹流动 · '+duration+' 秒');
  }
  if(EFFECT==='interactive-grid-pattern')drawGrid('interactive-grid-pattern');
  if(EFFECT==='flickering-grid'){drawGrid('flickering-grid');status('格点闪烁 · '+number('chance',30)+'%')}
  if(EFFECT==='marquee'){
    const group=art.querySelector('.marquee-group'),width=group?group.getBoundingClientRect().width+16:1,duration=number('duration',24),phase=(time%duration)/duration,offset=vars.reverse?-width+phase*width:-phase*width;$('marquee-track').style.transform=\`translateX(\${offset}px)\`;scene.dataset.direction=vars.reverse?'reverse':'forward';scene.dataset.offset=fmt(offset,2);status((vars.reverse?'向右':'向左')+'循环 · '+duration+' 秒');
  }
  if(EFFECT==='glyph-matrix'){drawGrid('glyph-matrix');status('字符变异 · '+number('interval',90)+'ms')}
  if(EFFECT==='glare-hover'){
    const p=reduced?.5:vars.active?clamp((performance.now()-vars.sweepStart)/650,0,1):0,angle=number('angle',-45),position=-110+p*220;$('glare-light').style.background=\`linear-gradient(\${angle}deg,transparent 42%,rgba(255,255,255,.58) 50%,transparent 58%)\`;$('glare-light').style.transform=\`translateX(\${position}%)\`;scene.dataset.progress=fmt(p,2);scene.dataset.angle=String(angle);status(p<1&&vars.active?'扫光进行中':'等待下一次悬停');
  }
  if(EFFECT==='shimmer-button'){
    const duration=number('duration',3),angle=(time/duration%1)*360;$('rotor').style.transform=\`rotate(\${angle}deg)\`;scene.dataset.angle=fmt(angle,2);status('边缘亮带 · '+duration+' 秒');
  }
  if(EFFECT==='particles'){drawGrid('particles');status(number('quantity',100)+' 枚微粒 · 指针牵引')}
  if(EFFECT==='number-ticker'){
    const value=reduced?vars.target:vars.num;$('num').textContent=new Intl.NumberFormat('en-US',{maximumFractionDigits:0}).format(value);$('ticker-fill').style.transform=\`scaleX(\${clamp(value/vars.target,0,1)})\`;scene.dataset.value=String(Math.round(value));scene.dataset.target=String(vars.target);status('目标 '+new Intl.NumberFormat('en-US').format(vars.target));
  }
  if(EFFECT==='ripple'){
    const count=number('count',8);document.querySelectorAll('[data-ring]').forEach((ring,i)=>{ring.style.display=i<count?'block':'none';if(i>=count)return;const phase=(time*.34+i/count)%1,size=210+i*70;ring.style.width=size+'px';ring.style.height=size+'px';ring.style.opacity=String(Math.max(0,(1-phase)*(.55-i*.04)));ring.style.transform=\`translate(-50%,-50%) scale(\${.35+phase*.8})\`});scene.dataset.count=String(count);status(count+' 圈同心波纹');
  }
  if(EFFECT==='retro-grid'){drawGrid('retro-grid');status('透视前进 · '+number('angle',65)+'°')}
  if(EFFECT==='animated-list'){
    const events=['新的灵感已归档','动效预览已生成','手机布局验收通过','源码出处已核对','目录封面已更新','断网测试已完成','投稿已准备发布','可访问性检查通过'];if(AUTO&&!paused&&!reduced&&time>=vars.nextAuto){if(vars.list.length>=5){vars.list=[]}const id=vars.nextItem++;vars.list.unshift(id);vars.itemStart[id]=performance.now();vars.nextAuto=time+number('interval',1000)/1000}
    $('list-count').textContent=String(vars.list.length);$('list').innerHTML=vars.list.map((id,i)=>{const age=clamp((performance.now()-(vars.itemStart[id]||0))/450,0,1),p=reduced?1:1-Math.pow(1-age,3);return \`<div class="event" style="opacity:\${p};transform:scale(\${.8+.2*p}) translateY(\${(1-p)*-12}px)"><i>\${['✦','↗','✓','◌','◎'][id%5]}</i><div><b>\${events[id%events.length]}</b><small>ARCHIVE EVENT · \${String(id+1).padStart(2,'0')}</small></div><time>刚刚</time></div>\`}).join('');scene.dataset.count=String(vars.list.length);scene.dataset.first=vars.list[0]??'';status(vars.list.length+' 条实时事件');
  }
  if(EFFECT==='animated-shiny-text'){
    const width=number('width',100),x=-width+(time%3)/3*(scene.clientWidth+width*2);$('shiny-text').style.backgroundSize=\`\${width}px 100%, 100% 100%\`;$('shiny-text').style.backgroundPosition=\`\${x}px 0, 0 0\`;scene.dataset.position=fmt(x,2);status('文字扫光 · '+width+'px');
  }
  if(EFFECT==='animated-grid-pattern'){drawGrid('animated-grid-pattern');status(number('count',30)+' 个方块错相呼吸')}
  if(EFFECT==='border-beam'){
    const card=$('beam-card'),w=card.clientWidth,h=card.clientHeight,perimeter=2*(w+h),duration=number('duration',6);let distance=((time/duration)%1)*perimeter;if(vars.reverse)distance=perimeter-distance;let x,y,angle;if(distance<w){x=distance;y=0;angle=0}else if(distance<w+h){x=w;y=distance-w;angle=90}else if(distance<2*w+h){x=w-(distance-w-h);y=h;angle=180}else{x=0;y=h-(distance-2*w-h);angle=270}$('beam').style.transform=\`translate(\${x-25}px,\${y-1}px) rotate(\${angle}deg)\`;scene.dataset.position=fmt(distance/perimeter*100,2);scene.dataset.direction=vars.reverse?'reverse':'forward';status((vars.reverse?'逆向':'正向')+'巡航 · '+duration+'秒');
  }
  if(EFFECT==='hyper-text'){
    const target='CREATIVE MOTION',duration=number('duration',800),elapsed=performance.now()-vars.hyperStart;if(AUTO&&!paused&&!reduced&&elapsed>3800){vars.hyperStart=performance.now()}const progress=reduced?1:clamp(elapsed/duration,0,1),lock=progress*target.length,chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ';let text='';for(let i=0;i<target.length;i++){text+=target[i]===' '?' ':i<=lock?target[i]:chars[Math.floor((i*7+Math.floor(time*35)*3)%26)]}$('hyper').textContent=text;scene.dataset.progress=fmt(progress,2);scene.dataset.text=text;status(progress>=1?'文案已归位':'字符正在解析');
  }
  if(EFFECT==='animated-gradient-text'){
    const speed=number('speed',1),colors=vars.palette?['#55e6c1','#64a8ff','#55e6c1']:['#ffaa40','#9c40ff','#ffaa40'];$('gradient-text').style.background=\`linear-gradient(90deg,\${colors.join(',')})\`;$('gradient-text').style.backgroundSize=\`\${speed*300}% 100%\`;$('gradient-text').style.backgroundPosition=\`\${(time*speed*18)%100}% 0\`;$('gradient-text').style.backgroundClip='text';$('gradient-text').style.webkitBackgroundClip='text';scene.dataset.palette=String(vars.palette||0);scene.dataset.speed=String(speed);status('色带速度 '+speed+'×');
  }
  if(EFFECT==='dock'){
    const max=number('magnification',64);$('dock').querySelectorAll('button').forEach((button,i)=>{const r=button.getBoundingClientRect(),center=r.left+r.width/2,distance=vars.dockX===null?Infinity:Math.abs(vars.dockX-center),target=distance>140?40:40+(max-40)*(1-distance/140);vars.sizes[i]+= (target-vars.sizes[i])*(reduced?1:.2);button.style.width=vars.sizes[i]+'px';button.style.height=vars.sizes[i]+'px';button.dataset.size=fmt(vars.sizes[i],1)});scene.dataset.selected=String(vars.selected);
  }
  if(EFFECT==='word-rotate'){
    const words=['想象','连接','流动','发生'],interval=number('interval',2500)/1000;if(AUTO&&!paused&&!reduced&&performance.now()-vars.wordStart>=interval*1000){vars.wordIndex=(vars.wordIndex+1)%4;vars.wordStart=performance.now()}const p=reduced?1:clamp((performance.now()-vars.wordStart)/250,0,1);$('word-new').textContent=words[vars.wordIndex];$('word-old').textContent=words[(vars.wordIndex+3)%4];$('word-new').style.transform=\`translateY(\${-50*(1-p)}px)\`;$('word-new').style.opacity=String(p);$('word-old').style.transform=\`translateY(\${50*p}px)\`;$('word-old').style.opacity=String(1-p);$('word-old').style.visibility=p<1?'visible':'hidden';scene.dataset.index=String(vars.wordIndex);scene.dataset.word=words[vars.wordIndex];status('当前关键词 · '+words[vars.wordIndex]);
  }
  if(EFFECT==='typing-animation'){
    const words=['让想法逐字发生','让界面开始呼吸'],speed=number('interval',100),index=vars.wordOffset%2,word=Array.from(words[index]);let phase='typing',chars=word.length;if(reduced){phase='pause'}else{const typing=word.length*speed,pause=1000,deleting=word.length*speed/2,total=typing+pause+deleting,local=((time-vars.typingBase)*1000)%total;if(local<typing){chars=Math.floor(local/speed);phase='typing'}else if(local<typing+pause){chars=word.length;phase='pause'}else{chars=Math.max(0,word.length-Math.floor((local-typing-pause)/(speed/2)));phase='deleting'}}$('typed').textContent=word.slice(0,chars).join('');$('caret').style.opacity=reduced?'1':Math.floor(time*2)%2?'0':'1';scene.dataset.phase=phase;scene.dataset.text=$('typed').textContent;scene.dataset.word=String(index);status(phase==='typing'?'正在输入':phase==='deleting'?'正在退格':'完整停留');
  }
}
function frame(now){
  const dt=Math.min(.05,(now-previous)/1000);previous=now;
  if(AUTO&&!paused&&!reduced){time+=dt;
    if(EFFECT==='number-ticker'){
      const stiffness=100,damping=60,force=(vars.target-vars.num)*stiffness;vars.velocity+=force*dt;vars.velocity*=Math.exp(-damping*dt);vars.num+=vars.velocity*dt;if(vars.num>vars.target){vars.num=vars.target;vars.velocity=0}if(vars.target-vars.num<.5){vars.num=vars.target;if(vars.completeAt===null)vars.completeAt=time}else vars.completeAt=null;if(vars.completeAt!==null&&time-vars.completeAt>2){vars.num=0;vars.velocity=0;vars.completeAt=null}
    }
  }
  if(EFFECT==='smooth-cursor'&&fineQuery.matches){const target=vars.pointer,current=vars.current,factor=reduced?1:1-Math.exp(-dt*60/number('damping',12)),dx=target.x-current.x,dy=target.y-current.y;current.x+=dx*factor;current.y+=dy*factor;if(Math.hypot(dx,dy)>.3){const angle=Math.atan2(dy,dx)*180/Math.PI+65,diff=((angle-vars.angle+540)%360)-180;vars.angle+=diff*factor}}
  render();requestAnimationFrame(frame);
}
build();wire();reset();requestAnimationFrame(frame);
<\/script><script data-gallery-playback>
(()=>{
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function move(target,x,y){const r=target.getBoundingClientRect();target.dispatchEvent(new PointerEvent('pointermove',{clientX:r.left+x*r.width,clientY:r.top+y*r.height,pointerType:'mouse',bubbles:true}));target.dispatchEvent(new PointerEvent('pointerenter',{clientX:r.left+x*r.width,clientY:r.top+y*r.height,pointerType:'mouse',bubbles:true}))}
function range(id,value){const input=document.getElementById(id);if(input){input.value=String(value);input.dispatchEvent(new Event('input',{bubbles:true}))}}
async function sweep(target,from,to,ms){const start=performance.now();while(true){const p=Math.min(1,(performance.now()-start)/ms),e=p*p*(3-2*p);move(target,from[0]+(to[0]-from[0])*e,from[1]+(to[1]-from[1])*e);document.documentElement.dataset.demoProgress=p.toFixed(2);if(p>=1)return;await wait(40)}}
async function run(){
  if(EFFECT==='typing-animation')range('interval',220);
  document.documentElement.dataset.galleryReady='true';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    if(EFFECT==='scroll-progress')range('progress',62);
    if(['lens','pointer','smooth-cursor','particles'].includes(EFFECT))move(document.getElementById('scene'),.64,.43);
    if(EFFECT==='interactive-grid-pattern'){for(let i=0;i<6;i++)move(document.getElementById('scene'),.25+i*.07,.35+i*.035)}
    if(EFFECT==='glare-hover'){document.getElementById('glare-card').dispatchEvent(new PointerEvent('pointerenter',{bubbles:true}))}
    if(EFFECT==='dock')move(document.getElementById('dock'),.56,.5);
    return;
  }
  await wait(180);
  while(true){
    document.documentElement.dataset.demoCycle=String(Number(document.documentElement.dataset.demoCycle||0)+1);
    if(EFFECT==='scroll-progress'){for(let p=0;p<=100;p+=2){range('progress',p);await wait(40)}await wait(500);continue}
    if(['lens','pointer','smooth-cursor','particles'].includes(EFFECT)){await sweep(document.getElementById('scene'),[.16,.72],[.84,.24],1800);await sweep(document.getElementById('scene'),[.84,.24],[.18,.35],1500);continue}
    if(EFFECT==='interactive-grid-pattern'){await sweep(document.getElementById('scene'),[.12,.25],[.85,.7],1700);await sweep(document.getElementById('scene'),[.85,.7],[.2,.45],1500);continue}
    if(EFFECT==='glare-hover'){document.getElementById('glare-card').dispatchEvent(new PointerEvent('pointerenter',{bubbles:true}));await wait(650);document.getElementById('glare-card').dispatchEvent(new PointerEvent('pointerleave',{bubbles:true}));await wait(150);continue}
    if(EFFECT==='dock'){await sweep(document.getElementById('dock'),[.12,.5],[.88,.5],1800);await sweep(document.getElementById('dock'),[.88,.5],[.12,.5],1600);continue}
    if(EFFECT==='word-rotate'){document.getElementById('next').click();await wait(800);continue}
    if(EFFECT==='hyper-text'){document.getElementById('scramble').click();await wait(950);continue}
    await wait(5000);
  }
}
addEventListener('load',()=>requestAnimationFrame(()=>run().catch(error=>{document.documentElement.dataset.galleryError=error.message})),{once:true});
})();
<\/script></body></html>
`};export{e as default};