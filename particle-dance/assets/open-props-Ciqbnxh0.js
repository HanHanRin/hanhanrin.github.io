import{o as e,t}from"./react-0T9Avz-T.js";import{n}from"./Library-B6CWczQf.js";var r=e(t()),i=n(),a=[{id:`indigo`,name:`靛蓝`},{id:`teal`,name:`青绿`},{id:`orange`,name:`暖橙`}];function o(){let[e,t]=(0,r.useState)(`indigo`),[n,o]=(0,r.useState)(!0);return(0,i.jsxs)(`div`,{className:`offer-theme`,children:[(0,i.jsx)(`style`,{children:`
        .offer-theme {
          --indigo-0:#edf2ff; --indigo-9:#364fc7;
          --teal-0:#e6fcf5; --teal-9:#087f5b;
          --orange-0:#fff4e6; --orange-11:#99330b;
          --size-2:.5rem; --size-3:1rem; --size-5:1.5rem;
          --radius-2:5px; --radius-3:1rem;
          display:grid; gap:var(--size-3); width:min(100%,350px); margin:auto
        }
        .offer-theme article { display:grid; padding:var(--size-5); gap:var(--size-2); overflow-wrap:anywhere }
        .offer-theme button { color:#3158ce; background:white; border:1px solid #c8d6ed; border-radius:var(--radius-2); font:inherit; cursor:pointer; padding:6px 10px }
        .offer-theme button[aria-pressed=true] { background:#3158ce; border-color:#3158ce; color:white }
        .offer-theme button:focus-visible { outline:2px solid #3158ce; outline-offset:2px }
      `}),(0,i.jsxs)(`article`,{style:{background:`var(--${e}-0)`,color:`var(--${e}-${e===`orange`?11:9})`,borderRadius:n?`var(--radius-3)`:`var(--radius-2)`},children:[(0,i.jsx)(`span`,{children:`周五 14:00 · 方案评审`}),(0,i.jsx)(`strong`,{style:{fontSize:`1.45rem`},children:`确认试点门店`}),(0,i.jsx)(`span`,{children:`待确认 3 家 · 已完成 7 家`})]}),(0,i.jsxs)(`div`,{style:{display:`flex`,gap:`var(--size-2)`,flexWrap:`wrap`},children:[a.map(n=>(0,i.jsx)(`button`,{type:`button`,"aria-pressed":e===n.id,onClick:()=>t(n.id),children:n.name},n.id)),(0,i.jsx)(`button`,{type:`button`,"aria-pressed":n,onClick:()=>o(!n),children:`大圆角`})]})]})}export{o as default};