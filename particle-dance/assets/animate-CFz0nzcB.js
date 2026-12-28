import{o as e,t}from"./react-0T9Avz-T.js";import{n}from"./Library-B6CWczQf.js";var r=e(t()),i=n(),a=[{key:`pulse`,label:`提醒`,text:`还有 2 项待确认`,color:`#3158ce`},{key:`zoomIn`,label:`成功`,text:`方案已保存`,color:`#087f5b`},{key:`shakeX`,label:`出错`,text:`请填写客户名称`,color:`#b33725`}];function o(){let[e,t]=(0,r.useState)({index:0,replay:0}),n=a[e.index];return(0,i.jsxs)(`div`,{className:`feedback-motion`,children:[(0,i.jsx)(`style`,{children:`
        .feedback-motion { display:grid; justify-items:center; gap:26px }
        .feedback-motion button { font:inherit; cursor:pointer; color:#3158ce; padding:7px 13px; border-radius:8px; background:#eaf0ff; border:none }
        .feedback-motion button[aria-pressed=true] { color:white; background:#3158ce }
        .feedback-motion button:focus-visible { outline:2px solid #3158ce; outline-offset:2px }
        .feedback-motion output { font-weight:600; padding:14px 20px; border:1px solid currentColor; border-radius:10px; background:white }
        @media (prefers-reduced-motion: no-preference) {
          .feedback-motion .pd-pulse { animation:pdPulse 700ms ease-in-out }
          .feedback-motion .pd-zoomIn { animation:pdZoomIn 450ms }
          .feedback-motion .pd-shakeX { animation:pdShakeX 750ms }
        }
        @keyframes pdPulse {
          from,to { transform:scale3d(1,1,1) }
          50% { transform:scale3d(1.05,1.05,1.05) }
        }
        @keyframes pdZoomIn {
          from { opacity:0; transform:scale3d(.3,.3,.3) }
          50% { opacity:1 }
        }
        @keyframes pdShakeX {
          from,to { transform:translate3d(0,0,0) }
          10%,30%,50%,70%,90% { transform:translate3d(-10px,0,0) }
          20%,40%,60%,80% { transform:translate3d(10px,0,0) }
        }
      `}),(0,i.jsx)(`div`,{"aria-live":`polite`,children:(0,i.jsx)(`output`,{className:`pd-`+n.key,style:{color:n.color,display:`block`},children:n.text},e.replay)}),(0,i.jsx)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:a.map((n,r)=>(0,i.jsx)(`button`,{type:`button`,"aria-pressed":e.index===r,onClick:()=>t(e=>({index:r,replay:e.replay+1})),children:n.label},n.key))})]})}export{o as default};