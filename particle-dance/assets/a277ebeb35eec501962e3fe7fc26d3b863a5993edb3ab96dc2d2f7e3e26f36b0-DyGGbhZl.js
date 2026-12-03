var e={html:`<!doctype html><!--
SPDX-License-Identifier: MIT
Original research HTML Copyright (c) 2026 particle dance contributors.
This is an independent native Web API research implementation based only on public
behavior descriptions, official demonstrations, or visual style references.
No upstream component, translated component, or upstream source file is distributed.
Upstream names, fixed reference URLs and license restrictions are retained below.
Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions: The above copyright notice and this
permission notice shall be included in all copies or substantial portions of
the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
-->
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>指针透镜折射扭曲文字 · 线索实验室</title>
<style>
:root{color-scheme:light;--paper:#f2f5f8;--ink:#182b40;--muted:#607388;--accent:#2867c7;--teal:#18a7a0;--coral:#df7455;--line:#cfdae5}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:var(--paper);color:var(--ink)}
body{font-size:14px;line-height:1.5}
button,input{font:inherit}
button,a{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button{color:inherit;background:#fff;border:1px solid #b9c8d7;border-radius:8px;padding:6px 11px;font-size:12px;font-weight:500;cursor:pointer;transition:background .16s,border-color .16s,color .16s,transform .16s}
button:hover{background:#e8f0f8;border-color:#6e8ead}
button[aria-pressed="true"]{background:var(--ink);color:#fff;border-color:var(--ink)}
button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #d77555;outline-offset:2px}
main{width:min(900px,100%);margin:auto;padding:14px 20px 12px}
main>header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}
main>header>div{min-width:0}
h1{font-size:clamp(18px,2.8vw,26px);line-height:1.15;letter-spacing:-.035em;margin:3px 0 0}
.eyebrow{display:block;color:var(--muted);font:600 10px/1.3 ui-monospace,SFMono-Regular,monospace;letter-spacing:.07em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.status{font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#1d6c6a;border:1px solid #9cc8c4;background:#f3fffd;border-radius:999px;padding:4px 10px;white-space:nowrap;max-width:42vw;overflow:hidden;text-overflow:ellipsis}
.stage{position:relative;height:clamp(286px,54vh,372px);overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:14px;background:#08101e;user-select:none;-webkit-user-select:none;touch-action:none}
.controls{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:9px;min-height:34px}
.controls label{display:flex;align-items:center;gap:7px;font-size:11px;color:var(--muted);margin-left:auto}
.controls input[type=range]{accent-color:var(--accent);width:142px;min-width:78px}
.controls input[type=text]{border:1px solid #b9c8d7;border-radius:8px;padding:5px 9px;font:600 12px ui-monospace,SFMono-Regular,monospace;width:140px;background:#fff;color:var(--ink)}
.controls output{font:600 11px ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums;min-width:34px;color:var(--ink)}
.help{font-size:12px;color:var(--muted);margin:7px 0 0}
.credits{font-size:11px;color:#6e7e8f;margin-top:6px}
.credits summary{cursor:pointer;width:max-content}
.credits p{margin:4px 0}
.credits a{color:#2f5c8f}
.overlay-label{position:absolute;left:15px;top:13px;z-index:5;pointer-events:none;font:600 10px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:.09em;text-transform:uppercase;color:#7ea2cb}
.overlay-value{position:absolute;right:15px;bottom:13px;z-index:5;pointer-events:none;font:600 11px/1.2 ui-monospace,SFMono-Regular,monospace;color:#bfe4ff;background:rgba(9,19,35,.82);border:1px solid rgba(110,168,236,.34);border-radius:999px;padding:4px 10px;backdrop-filter:blur(6px)}
@media (max-width:520px){main{padding:11px 12px}.stage{height:270px}.controls label{margin-left:0}}
.wt-canvas{display:block;width:100%;height:100%;cursor:crosshair}
</style>
</head>
<body>
<main>
  <header>
    <div>
      <span class="eyebrow">CLUE LAB · WARPTEXT · TEXT RESEARCH</span>
      <h1>指针透镜折射扭曲文字</h1>
    </div>
    <span class="status" id="status-pill">WARP · WEBGL LENS</span>
  </header>
  <div class="stage" id="stage" data-preview="false">
    <span class="overlay-label">WARP TEXT · OPTICAL REFRACTION</span>
    <canvas id="wt-canvas" class="wt-canvas" aria-label="随指针实时弯曲折射的扭曲文字画布"></canvas>
    <span class="overlay-value" id="readout">WARP · WEBGL LENS</span>
  </div>
  <div class="controls" id="controls">
    <button type="button" id="btn-ripple">发射折射波</button>
    <button type="button" id="btn-word">切换词组</button>
    <label>折射强度 <input type="range" id="rng-power" min="15" max="100" value="58"><output id="out-power">58%</output></label></div>
  <p class="help">移动指针像凸透镜般折射弯曲文字；点击画面发射一圈光学折射波，或用滑杆调节扭曲强度。</p>
  <details class="credits">
    <summary>行为灵感与原创实现说明</summary>
    <p>本页为 particle dance 线索实验室的独立原生实现（MIT），仅参考 React Bits 公开行为描述与演示，未复制或移植上游组件。</p>
    <p>行为灵感：<a href="https://github.com/DavidHDev/react-bits/blob/a30a9da9b40a91c5672fc8cd77785719e8e5b1e6/src/content/TextAnimations/WarpText/WarpText.jsx" target="_blank" rel="noopener noreferrer">DavidHDev / WarpText</a> · <a href="https://reactbits.dev/text-animations/warp-text" target="_blank" rel="noopener noreferrer">官方行为示例</a>（上游采用 MIT + Commons Clause）</p>
  </details>
</main>
<script>
(() => {
  const IS_PREVIEW = false;
  const stage = document.getElementById('stage');
  const readout = document.getElementById('readout');
  const statusPill = document.getElementById('status-pill');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function setBadge(text) {
    if (readout) readout.textContent = text;
    if (statusPill) statusPill.textContent = text;
  }

  const canvas = document.getElementById('wt-canvas');
  const texCanvas = document.createElement('canvas');
  const tctx = texCanvas.getContext('2d');
  const pairs = [
    ['WARP FIELD', '光学折射字场'],
    ['REFRACT', '透镜弯曲实验'],
    ['LIQUID TYPE', '流体折射文字'],
  ];
  let pairIdx = 0;
  let power = 0.58;
  let pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: false, strength: 0 };
  let ripple = { x: 0.5, y: 0.5, t: 9 };

  function drawSourceTexture(w, h) {
    texCanvas.width = w;
    texCanvas.height = h;
    tctx.fillStyle = '#08101e';
    tctx.fillRect(0, 0, w, h);

    // 细微光学坐标线，让扭曲场边界更直观
    tctx.strokeStyle = 'rgba(96, 152, 224, 0.14)';
    tctx.lineWidth = Math.max(1, w / 800);
    const step = Math.round(w / 14);
    for (let x = step; x < w; x += step) {
      tctx.beginPath(); tctx.moveTo(x, 0); tctx.lineTo(x, h); tctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      tctx.beginPath(); tctx.moveTo(0, y); tctx.lineTo(w, y); tctx.stroke();
    }

    const [topWord, subWord] = pairs[pairIdx];
    const mainSz = Math.round(Math.min(w * 0.135, h * 0.30));
    const subSz = Math.round(mainSz * 0.42);
    tctx.textAlign = 'center';
    tctx.textBaseline = 'middle';

    const grad = tctx.createLinearGradient(w * 0.2, h * 0.3, w * 0.8, h * 0.72);
    grad.addColorStop(0, '#f4f9ff');
    grad.addColorStop(0.55, '#b6dcff');
    grad.addColorStop(1, '#7cf0e4');

    tctx.font = \`900 \${mainSz}px Inter,"PingFang SC","Microsoft YaHei",sans-serif\`;
    tctx.fillStyle = grad;
    tctx.fillText(topWord, w * 0.5, h * 0.44);

    tctx.font = \`700 \${subSz}px Inter,"PingFang SC","Microsoft YaHei",sans-serif\`;
    tctx.fillStyle = '#89b4e8';
    tctx.fillText(subWord, w * 0.5, h * 0.44 + mainSz * 0.82);
  }

  // 优先初始化 WebGL 着色器，失败时无缝降级 Canvas 2D 分片折射
  let gl = null;
  let prog = null;
  let glTex = null;
  let uniforms = {};
  let modeLabel = 'CANVAS2D';

  try {
    gl = canvas.getContext('webgl', { antialias: true, preserveDrawingBuffer: true });
    if (gl) {
      const vsSrc = 'attribute vec2 a_pos; varying vec2 v_uv; void main(){ v_uv = vec2(a_pos.x*0.5+0.5, 0.5-a_pos.y*0.5); gl_Position = vec4(a_pos,0.0,1.0); }';
      const fsSrc = \`precision mediump float;
        uniform sampler2D u_tex;
        uniform vec2 u_res;
        uniform vec2 u_ptr;
        uniform float u_strength;
        uniform float u_power;
        uniform vec2 u_rip;
        uniform float u_ripT;
        uniform float u_time;
        varying vec2 v_uv;
        void main(){
          float aspect = u_res.x / u_res.y;
          vec2 d = v_uv - u_ptr;
          d.x *= aspect;
          float dist = length(d);
          float rad = 0.36;
          float f = smoothstep(rad, 0.0, dist);
          float lens = f * f * u_strength * u_power * 0.14;
          vec2 dir = dist > 0.0001 ? d / dist : vec2(0.0);
          float swirl = sin(dist * 24.0 - u_time * 3.8) * 0.012 * f * u_strength * u_power;
          vec2 offset = (dir * (lens + swirl)) / vec2(aspect, 1.0);

          // 点击扩散折射环
          vec2 rd = v_uv - u_rip;
          rd.x *= aspect;
          float rdist = length(rd);
          float wavePos = u_ripT * 0.65;
          float ring = exp(-pow((rdist - wavePos) * 14.0, 2.0)) * max(0.0, 1.0 - u_ripT * 0.72);
          vec2 rdir = rdist > 0.0001 ? rd / rdist : vec2(0.0);
          offset += (rdir * ring * 0.055 * u_power) / vec2(aspect, 1.0);

          // RGB 微弱光学色散
          vec2 ca = offset * 0.24;
          float r = texture2D(u_tex, clamp(v_uv - offset - ca, 0.0, 1.0)).r;
          float g = texture2D(u_tex, clamp(v_uv - offset, 0.0, 1.0)).g;
          float b = texture2D(u_tex, clamp(v_uv - offset + ca, 0.0, 1.0)).b;
          vec3 col = vec3(r, g, b);
          col += vec3(0.10, 0.24, 0.38) * f * 0.26 * u_strength;
          col += vec3(0.20, 0.56, 0.68) * ring * 0.28;
          gl_FragColor = vec4(col, 1.0);
        }\`;

      function compile(type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('shader');
        return s;
      }
      prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      glTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, glTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      for (const u of ['u_res', 'u_ptr', 'u_strength', 'u_power', 'u_rip', 'u_ripT', 'u_time']) {
        uniforms[u] = gl.getUniformLocation(prog, u);
      }
      modeLabel = 'WEBGL LENS';
    }
  } catch {
    gl = null;
  }

  let ctx2d = gl ? null : canvas.getContext('2d');
  let needsTexture = true;

  function syncSize() {
    const r = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.round(r.width * dpr));
    const h = Math.max(200, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h || needsTexture) {
      canvas.width = w;
      canvas.height = h;
      drawSourceTexture(w, h);
      if (gl) {
        gl.viewport(0, 0, w, h);
        gl.bindTexture(gl.TEXTURE_2D, glTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texCanvas);
      }
      needsTexture = false;
    }
  }

  function renderFrame(now) {
    syncSize();
    if (gl) {
      gl.useProgram(prog);
      gl.uniform2f(uniforms.u_res, canvas.width, canvas.height);
      gl.uniform2f(uniforms.u_ptr, pointer.x, pointer.y);
      gl.uniform1f(uniforms.u_strength, pointer.strength);
      gl.uniform1f(uniforms.u_power, power);
      gl.uniform2f(uniforms.u_rip, ripple.x, ripple.y);
      gl.uniform1f(uniforms.u_ripT, ripple.t);
      gl.uniform1f(uniforms.u_time, now / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } else if (ctx2d) {
      const w = canvas.width, h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);
      const strips = 48;
      const sh = h / strips;
      for (let i = 0; i < strips; i++) {
        const ny = (i + 0.5) / strips;
        const dy = ny - pointer.y;
        const influence = Math.exp(-dy * dy * 28) * pointer.strength * power;
        const shiftX = Math.sin(dy * 16 + now * 0.005) * 28 * influence;
        ctx2d.drawImage(texCanvas, 0, i * sh, w, sh + 1, shiftX, i * sh, w, sh + 1);
      }
    }
    setBadge(\`WARP · \${modeLabel} · \${Math.round(power * 100)}%\`);
  }

  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    pointer.tx = (e.clientX - r.left) / r.width;
    pointer.ty = (e.clientY - r.top) / r.height;
    pointer.active = true;
  });
  stage.addEventListener('pointerleave', () => { pointer.active = false; });
  stage.addEventListener('click', (e) => {
    const r = stage.getBoundingClientRect();
    ripple.x = (e.clientX - r.left) / r.width;
    ripple.y = (e.clientY - r.top) / r.height;
    ripple.t = 0;
  });

  const btnRipple = document.getElementById('btn-ripple');
  const btnWord = document.getElementById('btn-word');
  const rngPower = document.getElementById('rng-power');
  const outPower = document.getElementById('out-power');

  if (btnRipple) btnRipple.onclick = (e) => { e.stopPropagation(); ripple.x = 0.5; ripple.y = 0.48; ripple.t = 0; };
  if (btnWord) btnWord.onclick = (e) => { e.stopPropagation(); pairIdx = (pairIdx + 1) % pairs.length; needsTexture = true; renderFrame(performance.now()); };
  if (rngPower) rngPower.oninput = () => { power = Number(rngPower.value) / 100; outPower.textContent = Math.round(power * 100) + '%'; renderFrame(performance.now()); };

  if (reduced.matches) {
    pointer.x = 0.56; pointer.y = 0.46; pointer.strength = 0.72;
    renderFrame(0);
  } else {
    let last = performance.now();
    let autoRip = 0;
    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (IS_PREVIEW || !pointer.active) {
        const s = now * 0.0014;
        pointer.tx = 0.5 + 0.30 * Math.cos(s);
        pointer.ty = 0.48 + 0.17 * Math.sin(s * 2.0);
        if (IS_PREVIEW) {
          autoRip += dt;
          if (autoRip > 2.6) { autoRip = 0; ripple.x = pointer.tx; ripple.y = pointer.ty; ripple.t = 0; }
        }
      }
      const ease = 1 - Math.exp(-10 * dt);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      const targetStr = (IS_PREVIEW || pointer.active) ? 1.0 : 0.65;
      pointer.strength += (targetStr - pointer.strength) * ease;
      ripple.t = Math.min(9, ripple.t + dt);
      renderFrame(now);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
<\/script>
</body>
</html>
`};export{e as default};