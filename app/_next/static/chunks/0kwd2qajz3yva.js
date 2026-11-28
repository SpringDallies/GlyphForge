(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,44027,81851,e=>{"use strict";var t=e.i(43476),a=e.i(70703),r=e.i(71645);let n=`
@keyframes lr-swing {
  0%   { opacity: 0; transform: translateX(-50%) rotate(var(--lr-r0)); }
  50%  { opacity: var(--lr-i); transform: translateX(-50%) rotate(var(--lr-r1)); }
  100% { opacity: 0; transform: translateX(-50%) rotate(var(--lr-r0)); }
}
.lr-root { position:absolute; inset:0; overflow:hidden; pointer-events:none; border-radius:inherit; }
.lr-glow { position:absolute; inset:0; }
.lr-ray {
  position:absolute; width:var(--lr-w); height:var(--lr-len,70vh); border-radius:9999px;
  mix-blend-mode:screen; opacity:0; filter:blur(var(--lr-blur,36px));
  animation:lr-swing var(--lr-dur,14s) ease-in-out infinite; animation-delay:var(--lr-delay,0s);
}
.lr-root[data-origin="top"] .lr-ray { top:-12%; transform-origin:top center;
  background:linear-gradient(to bottom, var(--lr-c), transparent); }
.lr-root[data-origin="bottom"] .lr-ray { bottom:-12%; transform-origin:bottom center;
  background:linear-gradient(to top, var(--lr-c), transparent); }
@media (prefers-reduced-motion: reduce) { .lr-ray { animation:none; opacity:calc(var(--lr-i) * .5); } }
`;function o({count:e=7,color:a="rgba(160,210,255,0.2)",colors:i,blur:s=36,speed:l=14,length:p="70vh",origin:c="top",intensity:d=1,className:h,style:u,...m}){let b=i&&i.length?i:[a],[f,g]=(0,r.useState)([]);(0,r.useEffect)(()=>{var t;g((t=Math.max(l,.1),e<=0?[]:Array.from({length:e},(e,a)=>{let r=8+84*Math.random(),n=-28+56*Math.random(),o=.8+1.8*Math.random();return{id:`${a}-${Math.round(10*r)}`,left:r,r0:n-o,r1:n+o,width:160+160*Math.random(),delay:Math.random()*t,duration:t*(.75+.5*Math.random()),intensity:.6+.5*Math.random(),color:b[a%b.length]}})))},[e,l,JSON.stringify(b)]);let x="bottom"===c?"88%":"15%";return(0,t.jsxs)("div",{className:`lr-root${h?` ${h}`:""}`,"data-origin":c,style:{"--lr-blur":`${s}px`,...u},...m,children:[(0,t.jsx)("style",{children:n}),(0,t.jsx)("div",{className:"lr-glow","aria-hidden":!0,style:{opacity:Math.min(1,d),background:`radial-gradient(circle at 22% ${x}, color-mix(in srgb, ${b[0]} 42%, transparent), transparent 70%)`}}),(0,t.jsx)("div",{className:"lr-glow","aria-hidden":!0,style:{opacity:Math.min(1,d),background:`radial-gradient(circle at 80% ${x}, color-mix(in srgb, ${b[b.length-1]} 34%, transparent), transparent 74%)`}}),f.map(e=>(0,t.jsx)("div",{"aria-hidden":!0,className:"lr-ray",style:{left:`${e.left}%`,"--lr-w":`${e.width}px`,"--lr-len":p,"--lr-c":`color-mix(in srgb, ${e.color} 70%, transparent)`,"--lr-r0":`${e.r0}deg`,"--lr-r1":`${e.r1}deg`,"--lr-i":e.intensity*d,"--lr-dur":`${e.duration}s`,"--lr-delay":`${e.delay}s`}},e.id))]})}let i={logoScale:.6,camDistance:6,logoOffsetY:1.1,logoOffsetX:0,bloom:2.2,bloomThreshold:.14,bloomLevels:4,bloomRadius:.85,titleSize:42,btnSize:14,btnPadY:14,btnPadX:38,gapTitle:26,contentTop:42,rayIntensity:.7,rayCount:9,rayBlur:50,raySpeed:13,rayLength:60,rayColor1:"#a24bff",rayColor2:"#ff5bb0",rayColor3:"#ff9a4d"};e.s(["DEFAULT_PROWELCOME_PARAMS",0,i],81851);let s=(0,a.default)(()=>e.A(9455),{loadableGenerated:{modules:[13352]},ssr:!1,loading:()=>null}),l=`
/* OVERLAY: dim + blur the app behind, so this reads as something laid over the
   editor rather than a solid screen. The app stays faintly visible. */
.pwn{position:fixed;inset:0;z-index:2147483000;overflow:hidden;color:#fafafa;
  font-family:var(--font-ui,system-ui,sans-serif);
  background:radial-gradient(120% 90% at 50% 8%, rgba(6,5,9,.42), rgba(6,5,9,.66) 70%);
  backdrop-filter:blur(9px) saturate(1.04);-webkit-backdrop-filter:blur(9px) saturate(1.04)}

/* The mark on a transparent canvas. Its glow is a soft CSS drop-shadow that
   follows the star silhouette — a little bloom, never a round disc. White kept
   light; the pink carries most of it. */
.pwn__logo{position:absolute;inset:0;z-index:2;
  filter:drop-shadow(0 0 7px rgba(255,255,255,.15)) drop-shadow(0 0 30px rgba(236,150,205,.26))}

/* Rays glow up from the bottom, screen-blended so they add light over the dim. */
.pwn__rays{z-index:3;mix-blend-mode:screen;pointer-events:none;opacity:.82}

.pwn__content{position:absolute;left:0;right:0;top:var(--pwn-content-top,42%);bottom:auto;z-index:4;
  display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 24px}
.pwn__title{font-family:'GeistPixel-Square',var(--font-geist-pixel),ui-monospace,monospace;font-weight:400;
  font-size:min(var(--pwn-title,42px),9vw);line-height:1.12;margin:0 0 var(--pwn-gap-title,26px);
  letter-spacing:.01em;color:#fff;text-shadow:0 2px 46px rgba(0,0,0,.6)}
.pwn__cta{opacity:1}
.pwn__btn{padding:var(--pwn-btn-py,14px) var(--pwn-btn-px,38px);font-size:var(--pwn-btn,14px);cursor:pointer;
  border:1px solid #fafafa;background:#fafafa;color:#09090b;font-family:inherit;letter-spacing:.01em}
.pwn__btn:hover{background:#fff}

/* ENTRANCE: the backdrop fades in; the mark BLURS in (the shader also scales the
   stars in, staggered: big star first, then the two companions); then the rays,
   title and CTA follow. No spin. Static when not intro. */
.pwn--intro{animation:pwn-overlay-in .5s ease-out both}
.pwn--intro .pwn__logo{animation:pwn-mark-in 1.1s cubic-bezier(.2,.8,.2,1) both}
.pwn--intro .pwn__rays{opacity:0;animation:pwn-rays-in 1.2s ease-out .3s forwards}
.pwn--intro .pwn__title{opacity:0;animation:pwn-rise .6s cubic-bezier(.2,.8,.2,1) .8s both}
.pwn--intro .pwn__cta{opacity:0;animation:pwn-rise .6s cubic-bezier(.2,.8,.2,1) .95s both}

@keyframes pwn-overlay-in{from{opacity:0}to{opacity:1}}
@keyframes pwn-mark-in{
  from{opacity:0;filter:blur(12px) drop-shadow(0 0 7px rgba(255,255,255,.15)) drop-shadow(0 0 30px rgba(236,150,205,.26))}
  to{opacity:1;filter:blur(0) drop-shadow(0 0 7px rgba(255,255,255,.15)) drop-shadow(0 0 30px rgba(236,150,205,.26))}
}
@keyframes pwn-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes pwn-rays-in{from{opacity:0}to{opacity:.82}}
@media (prefers-reduced-motion:reduce){
  .pwn--intro,.pwn--intro .pwn__logo,.pwn--intro .pwn__title,.pwn--intro .pwn__cta,.pwn--intro .pwn__rays{animation:none;opacity:1;transform:none}
}
@media (max-width: 860px) {
  .pwn__title { font-size: min(var(--pwn-title, 32px), 8vw); margin-bottom: 20px; }
  .pwn__content { padding: 0 16px; }
}
`;e.s(["default",0,function({onStart:e,onDismiss:a,params:r,ctaLabel:n="Start creating",intro:p=!0,bare:c=!1}){let d={...i,...r},h={"--pwn-title":`${d.titleSize}px`,"--pwn-btn":`${d.btnSize}px`,"--pwn-btn-py":`${d.btnPadY}px`,"--pwn-btn-px":`${d.btnPadX}px`,"--pwn-gap-title":`${d.gapTitle}px`,"--pwn-content-top":`${d.contentTop}%`};return(0,t.jsxs)("div",{className:`pwn${p?" pwn--intro":""}${c?" pwn--bare":""}`,role:"dialog","aria-modal":"true","aria-label":"Welcome to GlyphForge Pro",style:h,onClick:a,children:[(0,t.jsx)("style",{children:l}),(0,t.jsx)(s,{className:"pwn__logo",params:{scale:d.logoScale,camDistance:d.camDistance,offsetY:d.logoOffsetY,offsetX:d.logoOffsetX,postprocess:!1,intro:p,introSpin:!1}}),(0,t.jsx)(o,{className:"pwn__rays",origin:"bottom",colors:[d.rayColor1,d.rayColor2,d.rayColor3],count:d.rayCount,blur:d.rayBlur,length:`${d.rayLength}vh`,speed:d.raySpeed,intensity:d.rayIntensity}),!c&&(0,t.jsxs)("div",{className:"pwn__content",onClick:e=>e.stopPropagation(),children:[(0,t.jsxs)("h1",{className:"pwn__title",children:["Welcome to",(0,t.jsx)("br",{}),"GlyphForge Pro"]}),(0,t.jsx)("div",{className:"pwn__cta",children:(0,t.jsx)("button",{className:"pwn__btn",onClick:e,children:n})})]})]})}],44027)},79509,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(74080),n=e.i(70703),o=e.i(94106),i=e.i(44027),s=e.i(9149);let l=(0,n.default)(()=>e.A(68061),{loadableGenerated:{modules:[55956]},ssr:!1,loading:()=>null});function p(){return(0,t.jsx)("img",{className:"cr-hero__poster",src:"/GlyphForge/app/credits-coins.webp",alt:"","aria-hidden":"true",width:1080,height:1147,draggable:!1})}let c={size:"line",colorVariant:"colorful",strength:1,brightness:3.4,saturation:1.7,duration:3.2,hueRange:320},d={...c},h=new Set,u={get:()=>d,set:e=>{d={...d,...e},h.forEach(e=>e(d))},subscribe:e=>(h.add(e),()=>{h.delete(e)})},m=null,b=`
@keyframes pp-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes pp-rise { from { transform: translateY(18px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }

.pp-cred-overlay { animation: pp-fade .3s ease both; }
/* Above the tour / What's New / shop sheets (all .pm-overlay-level 10000), so
   the celebration is never raised underneath one of them. */
.pm-overlay.pp-cred-overlay { z-index: 2147483000; }
.pp-cred-panel { animation: pp-rise .32s cubic-bezier(0.22,1,0.36,1) both; }
.pp-cred-beamwrap { display: block; width: 100%; height: 100%; }
/* No corner radius anywhere — square everything on the post-purchase modals. */
.pp-cred-panel, .pp-cred-beamwrap, .pp-cred-panel .pm-close, .pp-cred-panel .cr-shop__buy { border-radius: 0 !important; }
/* The buy modal pins its shop (slider + buy button) to the bottom and leaves the
   lower half empty on purpose. Post-purchase has only a single "Dive in", so that
   empty half read as dead space. Compact the panel and crop the empty black, but
   keep the balance in the ring's HOLLOW — the clear black centre the coins orbit,
   never on top of a coin — and let the CTA pin just below the ring as shipped. */
.pp-cred-panel { height: min(500px, 86vh) !important; }
/* Pin the coin canvas to its shipped tall aspect (anchored top) so the ring and
   its hollow land exactly where they were tuned; the shorter panel just crops the
   empty black below — the coins never move. */
.pp-cred-panel .cr-scene { top: 0; bottom: auto; height: min(720px, 130vh); }
/* Balance rides in the ring's hollow. The scene is pinned to 720px, so the hollow
   is ~120px from the top (17% of 720) regardless of the shorter panel. */
.pp-cred-panel .cr-hero__center { top: 120px; }
.pp-pro__close, .pp-pro__cta, .pp-pro__beamwrap { border-radius: 0 !important; }

.pp-pro { position: fixed; inset: 0; z-index: 2147483200; background: #050505; overflow: hidden; display: flex; align-items: center; justify-content: center; animation: pp-fade .4s ease both; font-family: var(--font-ui, system-ui); }
/* The BorderBeam wraps the content block; its beam rides the block's bottom
   edge and the glow blooms up from there. The block is wide + given deep bottom
   room so the beam reads as a broad glow across the lower page. */
.pp-pro__beamwrap { position: relative; z-index: 0; }
.pp-pro__center { position: relative; z-index: 1; width: min(760px, 92vw); text-align: center; padding: 40px 30px 120px; }
.pp-pro__eyebrow { margin: 0 0 20px; font: 500 12px/1 var(--font-ui, system-ui); letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-label, rgba(255,255,255,0.55)); animation: pp-rise .5s ease .05s both; }
.pp-pro__title { margin: 0 0 26px; font-family: var(--font-ui, system-ui); font-weight: 700; font-size: clamp(40px, 8vw, 78px); line-height: 1.04; letter-spacing: -0.02em; color: var(--text-primary, #fff); text-wrap: balance; animation: pp-rise .6s cubic-bezier(.2,.9,.3,1) .12s both; }
.pp-pro__points { list-style: none; margin: 0 0 34px; padding: 0; display: flex; flex-direction: column; gap: 11px; align-items: center; animation: pp-rise .6s ease .22s both; }
.pp-pro__points li { display: flex; align-items: center; gap: 10px; font: 400 15px/1.4 var(--font-ui, system-ui); color: var(--text-secondary, rgba(255,255,255,0.78)); }
.pp-pro__points svg { flex: none; color: var(--accent, #fff); }
/* the app's button: white plate, dark text, square — same as .cr-shop__buy */
.pp-pro__cta { display: inline-flex; align-items: center; justify-content: center; height: 48px; padding: 0 34px; border: 0; cursor: pointer; font: 500 14px/1 var(--font-ui, system-ui); color: #0a0a0a; background: #fafafa; animation: pp-rise .6s ease .32s both; transition: background .15s ease; }
.pp-pro__cta:hover { background: #fff; }
.pp-pro__close { position: absolute; top: 20px; right: 22px; z-index: 3; width: 38px; height: 38px; display: grid; place-items: center; border: 1px solid var(--border-control, rgba(255,255,255,0.16)); background: rgba(255,255,255,0.05); color: #fff; cursor: pointer; transition: background .15s ease; }
.pp-pro__close:hover { background: rgba(255,255,255,0.12); }

@media (prefers-reduced-motion: reduce) {
  .pp-cred-overlay, .pp-cred-panel, .pp-pro,
  .pp-pro__eyebrow, .pp-pro__title, .pp-pro__points, .pp-pro__cta { animation: pp-fade .01s both; }
}
`;e.s(["DEFAULT_BEAM",0,c,"PostPurchaseModal",0,function(){let[e,n]=(0,a.useState)(s.pendingPostPurchaseDetail),[c,h]=(0,a.useState)(!1),[f,g]=(0,a.useState)(d);if((0,a.useEffect)(()=>u.subscribe(g),[]),(0,a.useEffect)(()=>{let e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>h(e.matches);return t(),e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]),(0,a.useEffect)(()=>{m=e=>n(e);let e=e=>{(0,s.clearPendingPostPurchase)(),n(e.detail)};window.addEventListener("post-purchase",e);let t=(0,s.pendingPostPurchaseDetail)();return t&&window.dispatchEvent(new CustomEvent("post-purchase",{detail:t})),()=>{m&&(m=null),window.removeEventListener("post-purchase",e)}},[]),(0,a.useEffect)(()=>{let e=window.location.hostname;if("www.glyphforge.app"===e||"glyphforge.app"===e)return;let t=new URLSearchParams(window.location.search).get("prowelcome");t&&n("credits"===t?{kind:"credits",credits:40,balance:40}:{kind:"pro",plan:"yearly"})},[]),(0,a.useEffect)(()=>{if(!e)return;let t=e=>{"Escape"===e.key&&n(null)};document.addEventListener("keydown",t);let a=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",t),document.body.style.overflow=a}},[e]),"u"<typeof document||!e)return null;let x=()=>n(null),y=e.credits??0,w=e.balance??y,v={size:f.size,colorVariant:f.colorVariant,theme:"dark",duration:f.duration,brightness:f.brightness,saturation:f.saturation,strength:f.strength,hueRange:f.hueRange,active:!c},_=(0,t.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:(0,t.jsx)("path",{d:"M18 6 6 18M6 6l12 12"})});return"pro"===e.kind?(0,r.createPortal)((0,t.jsx)(i.default,{onStart:x,onDismiss:x}),document.body):(0,r.createPortal)((0,t.jsxs)("div",{className:"pm-overlay pp-cred-overlay",onClick:x,role:"dialog","aria-modal":"true","aria-label":"Credits added",children:[(0,t.jsx)("style",{children:b}),(0,t.jsx)("div",{className:"pm-panel cr-panel cr-panel--coins pp-cred-panel",onClick:e=>e.stopPropagation(),children:(0,t.jsxs)(o.BorderBeam,{...v,borderRadius:0,className:"pp-cred-beamwrap",children:[(0,t.jsx)("button",{className:"pm-close",onClick:x,"aria-label":"Close",children:_}),(0,t.jsx)("div",{className:"cr-scene",children:c?(0,t.jsx)(p,{}):(0,t.jsx)(l,{})}),(0,t.jsxs)("div",{className:"pm-body cr-body cr-body--coins",children:[(0,t.jsxs)("div",{className:"cr-hero__center",children:[(0,t.jsx)("span",{className:"cr-hero__num cr-hero__num--cta",children:"You're topped up"}),(0,t.jsxs)("span",{className:"cr-hero__unit",children:["+",y," credit",1===y?"":"s"," · ",w," total"]})]}),(0,t.jsx)("div",{className:"cr-shop",children:(0,t.jsx)("button",{type:"button",className:"cr-shop__buy",onClick:x,children:"Dive in"})}),(0,t.jsxs)("p",{className:"cr-foot",children:["You purchased ",y," credit",1===y?"":"s",". Credits you buy never expire."]})]})]})})]}),document.body)},"postPurchaseBeam",0,u,"postPurchaseControls",0,{open:e=>m?.(e)}])},32967,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(43196),n=e.i(91837),o=e.i(3248),i=e.i(46588),s=e.i(42862),l=e.i(11737),p=e.i(79509);let c=(0,e.i(70703).default)(()=>e.A(70976),{loadableGenerated:{modules:[15759]},ssr:!1}),d=()=>document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),h=[{id:"recipe",name:"Recipe",open:()=>r.recipeModalControls.open("share")},{id:"auth",name:"Auth",open:()=>(0,n.openAuthSheet)("Sign in to GlyphForge","signin")},{id:"settings",name:"Settings",open:()=>r.settingsModalControls.open("account"),subs:[["Account","account"],["Plan","plan"],["Credits","credits"],["About","about"]],sub:e=>r.settingsModalControls.open(e)},{id:"credits",name:"Buy Credits",open:()=>(0,o.openCreditsSheet)()},{id:"prounlock",name:"Pro Unlock",open:()=>(0,s.openProLockSheet)((0,l.findTile)("schematic")||l.STYLE_TILES.find(e=>"specimen"===e.mode)||l.STYLE_TILES[0])},{id:"pricing",name:"Pricing",open:()=>(0,i.openPricingSheet)()},{id:"ppCredits",name:"Credits Success",open:()=>p.postPurchaseControls.open({kind:"credits",credits:50,balance:60})},{id:"ppPro",name:"Pro Welcome",open:()=>p.postPurchaseControls.open({kind:"pro",plan:"Yearly"})},{id:"ppProV2",name:"Pro Welcome v2",open:()=>window.dispatchEvent(new CustomEvent("open-pro-v2"))}],u=new Set(["ppCredits","ppPro"]),m=["line","md","sm","pulse-outside","pulse-inner"],b=["colorful","ocean","sunset","mono"],f={padding:"5px 10px",borderRadius:7,border:"1px solid #2a2a30",background:"transparent",color:"#c7c7cf",fontSize:12,cursor:"pointer"},g={display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#9a9aa2"},x={background:"#16161a",color:"#e4e4e8",border:"1px solid #2a2a30",borderRadius:6,fontSize:12,padding:"3px 5px"};function y({label:e,min:a,max:r,step:n,value:o,onChange:i}){return(0,t.jsxs)("label",{style:g,children:[e,(0,t.jsx)("input",{type:"range",min:a,max:r,step:n,value:o,onChange:e=>i(+e.target.value),style:{width:68}}),(0,t.jsx)("span",{style:{fontFamily:"'GeistPixel-Square',monospace",fontSize:10,color:"#c7c7cf",minWidth:24,textAlign:"right"},children:o})]})}e.s(["ModalLab",0,function(){let[e,r]=(0,a.useState)(!1),[n,o]=(0,a.useState)("recipe"),[i,s]=(0,a.useState)(p.DEFAULT_BEAM),l=e=>{s(t=>({...t,...e})),p.postPurchaseBeam.set(e)};if((0,a.useEffect)(()=>{let e=!1;try{e="1"===new URLSearchParams(window.location.search).get("lab")}catch{e=!1}if(r(e),e){let e=window.setTimeout(()=>h[0].open(),400);return()=>window.clearTimeout(e)}},[]),!e)return null;let w=h.find(e=>e.id===n);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c,{}),(0,t.jsxs)("div",{style:{position:"fixed",top:0,left:0,right:0,zIndex:0x7ffffffe,display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",padding:"8px 12px",background:"rgba(8,8,10,.94)",borderBottom:"1px solid #26262c",backdropFilter:"blur(8px)"},children:[(0,t.jsx)("span",{style:{fontFamily:"'GeistPixel-Square',monospace",fontSize:12,color:"#f4f4f5",marginRight:4},children:"MODALS · LAB"}),h.map(e=>{let a;return(0,t.jsx)("button",{onClick:()=>{d(),o(e.id),window.setTimeout(()=>e.open(),40)},style:{padding:"6px 12px",borderRadius:8,border:"1px solid transparent",background:(a=n===e.id)?"#f4f4f5":"transparent",color:a?"#0b0b0d":"#9a9aa2",fontSize:13,fontWeight:500,cursor:"pointer"},children:e.name},e.id)}),w?.subs&&(0,t.jsx)("span",{style:{display:"flex",gap:4,marginLeft:8,paddingLeft:8,borderLeft:"1px solid #26262c"},children:w.subs.map(([e,a])=>(0,t.jsx)("button",{onClick:()=>{d(),window.setTimeout(()=>w.sub?.(a),40)},style:f,children:e},a))}),u.has(n)&&(0,t.jsxs)("span",{style:{display:"flex",gap:10,alignItems:"center",marginLeft:8,paddingLeft:10,borderLeft:"1px solid #26262c",flexWrap:"wrap"},children:[(0,t.jsx)("span",{style:{fontFamily:"'GeistPixel-Square',monospace",fontSize:11,color:"#7a7a82"},children:"BEAM"}),(0,t.jsxs)("label",{style:g,children:["size",(0,t.jsx)("select",{value:i.size,onChange:e=>l({size:e.target.value}),style:x,children:m.map(e=>(0,t.jsx)("option",{value:e,children:e},e))})]}),(0,t.jsxs)("label",{style:g,children:["color",(0,t.jsx)("select",{value:i.colorVariant,onChange:e=>l({colorVariant:e.target.value}),style:x,children:b.map(e=>(0,t.jsx)("option",{value:e,children:e},e))})]}),(0,t.jsx)(y,{label:"strength",min:0,max:1,step:.05,value:i.strength,onChange:e=>l({strength:e})}),(0,t.jsx)(y,{label:"bright",min:.5,max:8,step:.1,value:i.brightness,onChange:e=>l({brightness:e})}),(0,t.jsx)(y,{label:"sat",min:.5,max:3,step:.1,value:i.saturation,onChange:e=>l({saturation:e})}),(0,t.jsx)(y,{label:"speed",min:.6,max:8,step:.2,value:i.duration,onChange:e=>l({duration:e})}),(0,t.jsx)(y,{label:"hue",min:0,max:360,step:10,value:i.hueRange,onChange:e=>l({hueRange:e})}),(0,t.jsx)("button",{onClick:()=>l(p.DEFAULT_BEAM),style:f,children:"reset"})]})]})]})}])},35763,e=>{e.n(e.i(32967))},9455,e=>{e.v(t=>Promise.all(["/GlyphForge/app/_next/static/chunks/07l5eys8ong-6.js","/GlyphForge/app/_next/static/chunks/0wpaqhvrxg_31.js","/GlyphForge/app/_next/static/chunks/1h35j14f1mucm.js"].map(t=>e.l(t))).then(()=>t(13352)))},68061,e=>{e.v(t=>Promise.all(["/GlyphForge/app/_next/static/chunks/2sna331i1iwyb.js","/GlyphForge/app/_next/static/chunks/0wpaqhvrxg_31.js","/GlyphForge/app/_next/static/chunks/2ybusk42g150t.js"].map(t=>e.l(t))).then(()=>t(55956)))},70976,e=>{e.v(t=>Promise.all(["/GlyphForge/app/_next/static/chunks/33e26zva9h79c.js","/GlyphForge/app/_next/static/chunks/1an2_4t60qzr1.js","/GlyphForge/app/_next/static/chunks/41pjdgnavtjqx.js","/GlyphForge/app/_next/static/chunks/1nd31c8sagk38.css"].map(t=>e.l(t))).then(()=>t(15759)))}]);