(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,4912,e=>{"use strict";let t=[{key:"vignette",label:"Vignette",controls:[{prop:"center",label:"Position",kind:"xy",xProp:"vigX",yProp:"vigY",rProp:"size"},{prop:"intensity",label:"Amount",min:0,max:100},{prop:"size",label:"Size",min:0,max:100},{prop:"feather",label:"Feather",min:0,max:100},{prop:"roundness",label:"Roundness",min:0,max:100},{prop:"shape",label:"Shape",kind:"select",options:[{value:"round",label:"Round"},{value:"rect",label:"Rectangular"}]},{prop:"color",label:"Colour",kind:"color"}]},{key:"scanLines",label:"Scan Lines",controls:[{prop:"intensity",label:"Intensity",min:0,max:100},{prop:"spacing",label:"Spacing",min:1,max:10},{prop:"thickness",label:"Thickness",min:1,max:6},{prop:"color",label:"Colour",kind:"color"}]},{key:"crtCurve",label:"CRT Curvature",controls:[{prop:"intensity",label:"Curvature",min:0,max:100}]},{key:"chromatic",label:"Chromatic",controls:[{prop:"center",label:"Center",kind:"xy",xProp:"cx",yProp:"cy"},{prop:"offset",label:"Offset",min:1,max:40},{prop:"angle",label:"Angle",min:0,max:360,fmt:e=>`${e}\xb0`},{prop:"radial",label:"Radial",min:0,max:100}]},{key:"bloom",label:"Bloom",controls:[{prop:"spotlight",label:"Spotlight",kind:"xy",xProp:"spotlightX",yProp:"spotlightY",rProp:"spotlightR"},{prop:"spotlightR",label:"Spotlight Radius",min:0,max:100},{prop:"threshold",label:"Threshold",min:0,max:100},{prop:"intensity",label:"Intensity",min:0,max:100},{prop:"blur",label:"Softness",min:0,max:100},{prop:"spread",label:"Spread",min:0,max:100},{prop:"glow",label:"Glow",min:0,max:100},{prop:"tint",label:"Tint",kind:"color"},{prop:"tintAmount",label:"Tint Amount",min:0,max:100},{prop:"vignette",label:"Vignette",min:0,max:100},{prop:"vignetteSoftness",label:"Vignette Softness",min:0,max:100}]},{key:"charBloom",label:"Character Bloom",controls:[{prop:"intensity",label:"Intensity",min:0,max:100}]},{key:"charChroma",label:"Character Chromatic",controls:[{prop:"offset",label:"Offset",min:1,max:20}]},{key:"filmGrain",label:"Film Grain",controls:[{prop:"intensity",label:"Intensity",min:0,max:100},{prop:"colour",label:"Colour",min:0,max:100}]},{key:"glitch",label:"Glitch",controls:[{prop:"intensity",label:"Intensity",min:0,max:100},{prop:"sliceMax",label:"Slice Size",min:2,max:80},{prop:"rgb",label:"RGB Split",min:0,max:100}]},{key:"rgbSplit",label:"RGB Split",controls:[{prop:"offset",label:"Offset",min:1,max:20}]},{key:"pixelate",label:"Pixelate",controls:[{prop:"size",label:"Size",min:2,max:30}]},{key:"halftone",label:"Halftone",controls:[{prop:"size",label:"Size",min:2,max:20},{prop:"shape",label:"Shape",kind:"select",options:[{value:"dots",label:"Dots"},{value:"squares",label:"Squares"},{value:"lines",label:"Lines"}]},{prop:"colour",label:"Colour",kind:"select",options:[{value:"source",label:"From image"},{value:"mono",label:"Mono"}]}]},{key:"ascii",label:"ASCII",controls:[{prop:"charset",label:"Character Set",kind:"select",options:[{value:"forensic",label:"Forensic (bitmap)"},{value:"standard",label:"Standard"},{value:"blocks",label:"Blocks"},{value:"dots",label:"Dots"},{value:"minimal",label:"Minimal"},{value:"binary",label:"Binary"}]},{prop:"size",label:"Size",min:4,max:64},{prop:"color",label:"Colour",kind:"select",options:[{value:"source",label:"Source"},{value:"green",label:"Terminal Green"},{value:"amber",label:"Amber"},{value:"white",label:"White"}]},{prop:"invert",label:"Invert",kind:"select",options:[{value:0,label:"Off"},{value:1,label:"On"}]}]},{key:"diffuse",label:"Diffuse",controls:[{prop:"amount",label:"Amount",min:0,max:100},{prop:"mode",label:"Mode",kind:"select",options:[{value:"normal",label:"Normal"},{value:"lighten",label:"Lighten Only"},{value:"darken",label:"Darken Only"}]}]},{key:"threshold",label:"Threshold",controls:[{prop:"cutoff",label:"Cutoff",min:0,max:100},{prop:"smoothness",label:"Smoothness",min:0,max:100}]},{key:"reduceNoise",label:"Reduce Noise",controls:[{prop:"amount",label:"Amount",min:0,max:100},{prop:"radius",label:"Radius",kind:"select",options:[{value:1,label:"3 × 3"},{value:2,label:"5 × 5"}]}]},{key:"pinch",label:"Pinch",controls:[{prop:"amount",label:"Amount",min:-150,max:150},{prop:"radius",label:"Radius",min:10,max:150},{prop:"centerX",label:"Center X",min:0,max:100},{prop:"centerY",label:"Center Y",min:0,max:100}]},{key:"spherize",label:"Spherize",controls:[{prop:"amount",label:"Amount",min:-150,max:150},{prop:"radius",label:"Radius",min:10,max:150},{prop:"centerX",label:"Center X",min:0,max:100},{prop:"centerY",label:"Center Y",min:0,max:100}]},{key:"twirl",label:"Twirl",controls:[{prop:"amount",label:"Amount",min:-300,max:300},{prop:"radius",label:"Radius",min:10,max:150},{prop:"centerX",label:"Center X",min:0,max:100},{prop:"centerY",label:"Center Y",min:0,max:100}]},{key:"ripple",label:"ZigZag",controls:[{prop:"amount",label:"Amount",min:0,max:100},{prop:"wavelength",label:"Wavelength",min:5,max:100}]},{key:"zigzag",label:"Ripple",controls:[{prop:"amount",label:"Amount",min:0,max:100},{prop:"ridges",label:"Ridges",min:1,max:20},{prop:"radius",label:"Radius",min:10,max:150},{prop:"centerX",label:"Center X",min:0,max:100},{prop:"centerY",label:"Center Y",min:0,max:100}]},{key:"polar",label:"Polar",controls:[{prop:"mode",label:"Mode",kind:"select",options:[{value:"rect2polar",label:"Rect → Polar"},{value:"polar2rect",label:"Polar → Rect"}]},{prop:"rotation",label:"Rotation",min:0,max:100}]},{key:"shear",label:"Shear",controls:[{prop:"amount",label:"Amount",min:-100,max:100},{prop:"period",label:"Period",min:25,max:300}]},{key:"fragment",label:"Fragment",controls:[{prop:"offset",label:"Offset",min:1,max:40},{prop:"copies",label:"Copies",min:2,max:8}]},{key:"filmDust",label:"Film Dust",controls:[{prop:"density",label:"Density",min:0,max:100}]},{key:"noise",label:"Noise",controls:[{prop:"amount",label:"Amount",min:0,max:100},{prop:"size",label:"Size",min:1,max:10},{prop:"colour",label:"Colour",min:0,max:100}]},{key:"sharpen",label:"Sharpen",controls:[{prop:"amount",label:"Amount",min:0,max:100}]},{key:"advBlur",label:"Blur",controls:[{prop:"type",label:"Type",kind:"select",options:[{value:"gaussian",label:"Gaussian"},{value:"zoom",label:"Zoom"},{value:"progressive",label:"Progressive"}]},{prop:"amount",label:"Amount",min:0,max:100},{prop:"focus",label:"Focus (Zoom)",min:0,max:100},{prop:"progNear",label:"Near (Progressive)",min:0,max:100},{prop:"progFar",label:"Far (Progressive)",min:0,max:100},{prop:"progAngle",label:"Angle (Progressive)",min:0,max:360}]}],l=Object.fromEntries(t.map(e=>[e.key,e.controls]));e.s(["POSTFX_CONTROLS",0,l,"POSTFX_EFFECTS",0,t])},11245,e=>{"use strict";var t=e.i(65443),l=e.i(30787);let a=null,o=null;function i(){return a||(a=new Float32Array(65536)),o||(o=new Float32Array(65536)),[a,o]}let r=null,s=null,n="",m=null,u=null;function p(e,t,l,a,o,i,r,s,n){let m=Math.max(.004,r),u=m/Math.max(1e-4,n),p=Math.max(0,Math.floor((l-m)*256)),d=Math.min(255,Math.ceil((l+m)*256)),c=Math.max(0,Math.floor((a-u)*256)),f=Math.min(255,Math.ceil((a+u)*256)),b=1/(m*m),h=o*s,g=i*s;for(let o=c;o<=f;o++){let i=((o+.5)/256-a)*n;for(let a=p;a<=d;a++){let r=(a+.5)/256-l,s=(r*r+i*i)*b;if(s>1)continue;let n=.5+.5*Math.cos(Math.sqrt(s)*Math.PI),m=256*o+a;e[m]+=h*n,t[m]+=g*n}}}function d(e){let t=e.replace("#",""),l=parseInt(3===t.length?t.split("").map(e=>e+e).join(""):t,16);return[l>>16&255,l>>8&255,255&l]}let c=null,f=null,b=null;e.s(["renderSmudge",0,function(e,h,g,v,y,x=1){if(!e.source)return;let _=(0,l.sampleFrame)(e,g,v);if(!_)return;c||(f=(c=document.createElement("canvas")).getContext("2d")),(c.width!==g||c.height!==v)&&(c.width=g,c.height=v),b&&b.width===g&&b.height===v||(b=new ImageData(g,v));let w=b.data,[k,S]=e.smudgeDemo?function(e){let t=Math.max(.01,(e.smudgeRadius??18)/100),l=(e.smudgeStrength??100)/100*.35,a=`${t}:${l}`;if(r&&s&&a===n)return[r,s];for(let[e,o,i,m]of(r=new Float32Array(65536),s=new Float32Array(65536),n=a,[[.1,.3,.62,.56],[.9,.58,.46,.82]])){let a=(i-e)/64,n=(m-o)*.625/64;for(let u=1;u<=64;u++){let d=u/64;p(r,s,e+(i-e)*d,o+(m-o)*d,a,n,t,l,.625)}}return[r,s]}(e):i(),C=(e.smudgeStrength??100)/100*1.15,{amt:z,p:F}=(0,t.motionClock)(e,y);z>0&&!e.smudgeDemo&&(function(){if(!a)return!1;for(let e=0;e<a.length;e+=7)if(0!==a[e]||0!==o[e])return!0;return!1}()?C*=1+.35*z*Math.sin(2*Math.PI*F):[k,S]=function(e,t,l,a){m||(m=new Float32Array(65536),u=new Float32Array(65536)),m.fill(0),u.fill(0);let o=Math.min(1,Math.max(0,(l-.04)/.5)),i=1-Math.min(1,Math.max(0,(l-.62)/.33)),r=o*o*(3-2*o),s=i*i*(3-2*i);if(r<=0||s<=0)return[m,u];let n=Math.max(.01,(e.smudgeRadius??18)/100),d=(e.smudgeStrength??100)/100*.8*t*s,c=e=>[.1+.8*e,.34+.3*e-.08*Math.sin(2*Math.PI*e)],f=Math.max(1,Math.round(64*r));for(let e=1;e<=f;e++){let[t,l]=c((e-1)/64),[o,i]=c(e/64);p(m,u,o,i,o-t,(i-l)*a,n,d,a)}return[m,u]}(e,z,F,v/g));let M=(e.smudgeColor??70)/100,A=Math.max(.004,(e.smudgeReveal??40)/100*.5),[D,R,T]=d(e.smudgeColorA||"#1a0602"),[B,P,E]=d(e.smudgeColorB||"#ff9a1e"),I=g-1.001,O=v-1.001,W=[0,0],q=1/A;for(let e=0;e<v;e++){let t=e/v,l=e*g*4;for(let a=0;a<g;a++){!function(e,t,l,a,o){let i=256*l-.5,r=256*a-.5;i<0?i=0:i>254.999&&(i=254.999),r<0?r=0:r>254.999&&(r=254.999);let s=0|i,n=0|r,m=i-s,u=r-n,p=256*n+s,d=p+1,c=p+256,f=c+1,b=(1-m)*(1-u),h=m*(1-u),g=(1-m)*u,v=m*u;o[0]=e[p]*b+e[d]*h+e[c]*g+e[f]*v,o[1]=t[p]*b+t[d]*h+t[c]*g+t[f]*v}(k,S,a/g,t,W);let o=a-W[0]*g*C,i=e-W[1]*g*C,r=o<0?0:o>I?I:o,s=i<0?0:i>O?O:i,n=0|r,m=0|s,u=r-n,p=s-m,d=(m*g+n)*4,c=d+4,f=d+4*g,b=f+4,h=(1-u)*(1-p),v=u*(1-p),y=(1-u)*p,x=u*p,z=_[d]*h+_[c]*v+_[f]*y+_[b]*x,F=_[d+1]*h+_[c+1]*v+_[f+1]*y+_[b+1]*x,A=_[d+2]*h+_[c+2]*v+_[f+2]*y+_[b+2]*x,G=Math.sqrt(W[0]*W[0]+W[1]*W[1])*q;if(G>1&&(G=1),(G=G*G*(3-2*G)*M)>.72&&(G=.72),G>.001){let t=(e*g+a)*4,l=(.299*_[t]+.587*_[t+1]+.114*_[t+2])/255,o=D+(B-D)*l,i=R+(P-R)*l,r=T+(E-T)*l;z+=(o-z)*G,F+=(i-F)*G,A+=(r-A)*G}let X=l+4*a;w[X]=z,w[X+1]=F,w[X+2]=A,w[X+3]=255}}f.putImageData(b,0,0),h.drawImage(c,0,0)},"smudgeClear",0,function(){a&&a.fill(0),o&&o.fill(0)},"smudgePush",0,function(e,t,l,a,o,r,s){let[n,m]=i();p(n,m,e,t,l,a,o,r,s)}])},26824,e=>{e.q("/GlyphForge/app/_next/static/media/sketchPlanWorker.1g5_qvx28vuu0.ts")},26636,23479,73423,e=>{"use strict";var t=e.i(9729);let l=`#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,a=`#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

// --- Common uniforms (every mode gets these) ---
uniform float u_time;
uniform vec2  u_resolution;
uniform int   u_blobCount;
uniform vec3  u_colors[8];
uniform float u_brightness;
uniform float u_contrast;
uniform float u_saturation;
uniform float u_grain;

// --- Noise: 2D Simplex (Ashima Arts) ---
vec3 _mod289_3(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec2 _mod289_2(vec2 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec3 _permute(vec3 x){ return _mod289_3(((x*34.0)+1.0)*x); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = _mod289_2(i);
  vec3 p = _permute(_permute( i.y + vec3(0.0, i1.y, 1.0))
        + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// FBM (fractional Brownian motion) — sums octaves of simplex noise.
float fbm(vec2 p, int octaves, float lacunarity, float gain) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    v += amp * snoise(p);
    p *= lacunarity;
    amp *= gain;
  }
  return v;
}

// Sample a color from the active palette by a 0..1 scalar t.
// Maps t across u_blobCount entries with smooth interpolation.
vec3 paletteAt(float t) {
  t = clamp(t, 0.0, 1.0);
  float n = float(max(u_blobCount - 1, 1));
  float ft = t * n;
  int i0 = int(floor(ft));
  int i1 = int(min(float(u_blobCount - 1), float(i0 + 1)));
  float f = ft - float(i0);
  vec3 c0 = u_colors[i0];
  vec3 c1 = u_colors[i1];
  return mix(c0, c1, smoothstep(0.0, 1.0, f));
}

vec3 applyGrade(vec3 col) {
  col *= u_brightness;
  col = (col - 0.5) * u_contrast + 0.5;
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, u_saturation);
  return col;
}

// Final write — applies grade + grain. Each mode must call this.
void writeColor(vec3 col) {
  col = applyGrade(col);
  float g = (snoise(v_uv * u_resolution.y * 0.6 + u_time * 137.0) - 0.5) * u_grain;
  col += g;
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;e.s(["FRAG_HEADER",0,a,"VERTEX_SHADER",0,l],23479);let o=[{id:"soft",name:"Soft",hasBlobs:!0,uniforms:[{name:"u_blur",label:"Blur",min:0,max:1,step:.01,default:.7,group:"shape"},{name:"u_spread",label:"Spread",min:.4,max:1.6,step:.01,default:1,group:"shape"},{name:"u_speed",label:"Drift",min:0,max:.5,step:.002,default:.05,group:"motion"}],fragment:`
uniform vec2  u_blobOffsets[8];
uniform float u_blur;
uniform float u_spread;
uniform float u_speed;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = u_time * u_speed;

  // No domain warp — just clean radial blending. Larger blur = softer falloff.
  float falloff = mix(8.0, 1.2, clamp(u_blur, 0.0, 1.0));

  vec3 col = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= u_blobCount) break;
    float fi = float(i);
    vec2 base = u_blobOffsets[i] * vec2(aspect, 1.0) * u_spread * 1.4;
    // Tiny breathing motion; mostly static.
    vec2 drift = 0.04 * vec2(
      sin(t + fi * 1.7),
      cos(t * 1.1 + fi * 2.3)
    );
    vec2 center = base + drift;
    float d = distance(p, center);
    float w = 1.0 / (d * d * falloff + 0.012);
    col += u_colors[i] * w;
    total += w;
  }
  col /= max(total, 1e-4);

  writeColor(col);
}
`},{id:"mesh",name:"Mesh",hasBlobs:!0,uniforms:[{name:"u_noiseScale",label:"Noise scale",min:.5,max:4,step:.05,default:1.4,group:"shape"},{name:"u_softness",label:"Softness",min:0,max:1,step:.01,default:.7,group:"shape"},{name:"u_warp",label:"Warp",min:0,max:.5,step:.005,default:.18,group:"motion"},{name:"u_flowSpeed",label:"Flow speed",min:0,max:1.5,step:.01,default:.18,group:"motion"}],fragment:`
uniform vec2  u_blobOffsets[8];
uniform float u_noiseScale;
uniform float u_flowSpeed;
uniform float u_warp;
uniform float u_softness;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = u_time * u_flowSpeed;

  vec2 q = vec2(
    snoise(p * u_noiseScale + vec2(t,        0.0)),
    snoise(p * u_noiseScale + vec2(5.2,      t * 0.7) + vec2(1.3))
  );
  vec2 r = vec2(
    snoise(p * u_noiseScale + 4.0 * q + vec2(1.7 + t * 0.4, 9.2)),
    snoise(p * u_noiseScale + 4.0 * q + vec2(8.3, 2.8 + t * 0.5))
  );
  vec2 warped = p + r * u_warp;

  vec3 col = vec3(0.0);
  float totalWeight = 0.0;
  float falloff = mix(12.0, 2.5, clamp(u_softness, 0.0, 1.0));
  for (int i = 0; i < 8; i++) {
    if (i >= u_blobCount) break;
    float fi = float(i);
    vec2 base = u_blobOffsets[i] * vec2(aspect, 1.0);
    vec2 orbit = 0.32 * vec2(
      sin(t * 0.5 + fi * 1.7) * aspect * 0.5,
      cos(t * 0.6 + fi * 2.3) * 0.5
    );
    vec2 center = base + orbit;
    float d = distance(warped, center);
    float w = 1.0 / (d * d * falloff + 0.04);
    col += u_colors[i] * w;
    totalWeight += w;
  }
  col /= max(totalWeight, 1e-4);

  writeColor(col);
}
`},{id:"smoke",name:"Smoke",uniforms:[{name:"u_density",label:"Density",min:.5,max:4,step:.05,default:1.6,group:"shape"},{name:"u_octaves",label:"Detail",min:2,max:7,step:1,default:5,group:"shape"},{name:"u_contrast2",label:"Cloud bite",min:.5,max:2.5,step:.02,default:1.4,group:"shape"},{name:"u_speed",label:"Drift speed",min:0,max:1,step:.005,default:.12,group:"motion"},{name:"u_swirl",label:"Swirl",min:0,max:1.5,step:.01,default:.5,group:"motion"}],fragment:`
uniform float u_density;
uniform float u_octaves;   // float; cast to int
uniform float u_contrast2;
uniform float u_speed;
uniform float u_swirl;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * u_density;

  float t = u_time * u_speed;

  // Domain-warp the FBM input by another FBM evaluation — gives swirly
  // smoke shapes instead of a uniform cloud field.
  int oct = int(u_octaves);
  vec2 warp = vec2(
    fbm(p + vec2(t,         0.0), oct, 2.0, 0.5),
    fbm(p + vec2(0.0,  t * 0.8) + vec2(5.2, 1.3), oct, 2.0, 0.5)
  ) * u_swirl;

  float n = fbm(p + warp + vec2(0.0, -t * 0.5), oct, 2.0, 0.5);

  // Map noise [-1,1] → [0,1] and bias for cloudy bite.
  float k = 0.5 + 0.5 * n;
  k = clamp(pow(k, u_contrast2), 0.0, 1.0);

  vec3 col = paletteAt(k);

  writeColor(col);
}
`},{id:"aurora",name:"Aurora",uniforms:[{name:"u_bandWidth",label:"Band width",min:.4,max:4,step:.02,default:1.6,group:"shape"},{name:"u_curtains",label:"Curtains",min:.2,max:2,step:.02,default:1,group:"shape"},{name:"u_glow",label:"Glow",min:0,max:1,step:.01,default:.5,group:"shape"},{name:"u_speed",label:"Drift speed",min:0,max:1,step:.005,default:.18,group:"motion"},{name:"u_wave",label:"Wave amount",min:0,max:.5,step:.005,default:.18,group:"motion"}],fragment:`
uniform float u_bandWidth;
uniform float u_curtains;
uniform float u_glow;
uniform float u_speed;
uniform float u_wave;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;

  // Horizontal coordinate, scaled by aspect so bands are uniform width.
  float x = (uv.x - 0.5) * aspect;
  float y = uv.y;

  float t = u_time * u_speed;

  // Curtain wave — horizontal band position oscillates with height.
  float wave = snoise(vec2(y * 2.5 - t, t * 0.5)) * u_wave;
  float bandX = x + wave;

  // Multi-frequency horizontal sweep gives that "shifting curtain" look.
  float band =
      0.6 * snoise(vec2(bandX * u_bandWidth - t, 0.7))
    + 0.3 * snoise(vec2(bandX * u_bandWidth * 2.1 + t * 0.6, 1.7))
    + 0.1 * snoise(vec2(bandX * u_bandWidth * 4.0 + t * 1.5, 3.7));

  // Vertical curtain falloff — concentrated in the middle vertically.
  // Tweakable via u_curtains: lower = tall curtains, higher = compressed band.
  float verticalFall = 1.0 - pow(abs(y - 0.5) * 2.0, u_curtains);
  verticalFall = clamp(verticalFall, 0.0, 1.0);

  // 0..1 scalar through the palette — biased so darker palette entries
  // dominate near the edges and brighter ones glow in the band's core.
  float t01 = clamp(0.5 + band * 0.55, 0.0, 1.0);
  vec3 base = paletteAt(t01);

  // Multiply by curtain falloff so the band fades into darkness at top/bottom.
  vec3 col = base * mix(0.15, 1.0, verticalFall);

  // Soft additive glow at the band centerline.
  float glowT = clamp(0.5 + band * 0.4, 0.0, 1.0);
  vec3 glowCol = paletteAt(glowT);
  float glowBand = exp(-pow((y - 0.5) * 3.5, 2.0)) * (0.5 + 0.5 * band);
  col += glowCol * glowBand * u_glow;

  writeColor(col);
}
`},{id:"plasma",name:"Plasma",uniforms:[{name:"u_zoom",label:"Zoom",min:.3,max:4,step:.05,default:1.4,group:"shape"},{name:"u_complexity",label:"Complexity",min:1,max:6,step:.05,default:3,group:"shape"},{name:"u_smooth",label:"Smoothness",min:0,max:1,step:.01,default:.6,group:"shape"},{name:"u_speed",label:"Speed",min:0,max:2,step:.01,default:.4,group:"motion"}],fragment:`
uniform float u_zoom;
uniform float u_complexity;
uniform float u_smooth;
uniform float u_speed;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * u_zoom;

  float t = u_time * u_speed;

  // Classic plasma — sum of multiple sinusoidal fields at different
  // frequencies / orientations. u_complexity controls high-frequency mix.
  float v = sin(p.x * 4.0 + t);
  v += sin(4.0 * (p.y + 0.5 * sin(t * 0.7)));
  v += sin(u_complexity * (p.x + p.y) + t * 1.3);
  // Concentric ripple from the origin
  float r = length(p + vec2(sin(t * 0.5), cos(t * 0.4)) * 0.4);
  v += sin(r * (4.0 + u_complexity) - t * 1.2);

  v *= 0.25; // average out the four contributions

  // Map -1..1 → 0..1, with optional smoothstep for a softer transition.
  float k = 0.5 + 0.5 * v;
  k = mix(k, smoothstep(0.0, 1.0, k), u_smooth);

  vec3 col = paletteAt(k);

  writeColor(col);
}
`},{id:"marble",name:"Marble",uniforms:[{name:"u_zoom",label:"Zoom",min:.5,max:4,step:.05,default:1.6,group:"shape"},{name:"u_turbulence",label:"Turbulence",min:.3,max:4,step:.02,default:1.8,group:"shape"},{name:"u_veining",label:"Veining",min:.5,max:4,step:.02,default:2.2,group:"shape"},{name:"u_sharpness",label:"Sharpness",min:1,max:30,step:.5,default:8,group:"shape"},{name:"u_speed",label:"Speed",min:0,max:.5,step:.002,default:.05,group:"motion"}],fragment:`
uniform float u_zoom;
uniform float u_turbulence;
uniform float u_veining;
uniform float u_sharpness;
uniform float u_speed;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * u_zoom;

  float t = u_time * u_speed;

  // Domain-warp using FBM, then run a sine through it.
  // Gives stretched, twisted veining unlike isotropic FBM clouds.
  vec2 warp = vec2(
    fbm(p + vec2(t * 0.6, 0.0), 5, 2.0, 0.5),
    fbm(p + vec2(0.0, t * 0.5) + 5.2, 5, 2.0, 0.5)
  ) * u_turbulence;

  float v = sin(p.y * u_veining + warp.x * 4.0 + t);

  // Bias: 1 - |v| then power to sharpen into thin bright veins.
  float vein = pow(1.0 - abs(v), u_sharpness);

  // Smooth body color across the palette.
  float bodyT = clamp(0.5 + warp.x * 0.3, 0.0, 1.0);
  vec3 body = paletteAt(bodyT);

  // Vein color from the brightest palette entry.
  vec3 vColor = paletteAt(0.0);

  vec3 col = mix(body, vColor, vein);

  writeColor(col);
}
`},{id:"waves",name:"Waves",uniforms:[{name:"u_zoom",label:"Zoom",min:.4,max:4,step:.05,default:1.6,group:"shape"},{name:"u_frequency",label:"Frequency",min:2,max:40,step:.5,default:14,group:"shape"},{name:"u_decay",label:"Decay",min:0,max:3,step:.02,default:1,group:"shape"},{name:"u_count",label:"Sources",min:1,max:4,step:1,default:3,group:"shape"},{name:"u_speed",label:"Speed",min:0,max:2,step:.01,default:.7,group:"motion"},{name:"u_drift",label:"Source drift",min:0,max:.5,step:.005,default:.18,group:"motion"}],fragment:`
uniform float u_zoom;
uniform float u_frequency;
uniform float u_decay;
uniform float u_count;   // 1..4
uniform float u_speed;
uniform float u_drift;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * u_zoom;

  float t = u_time * u_speed;
  int count = int(u_count);

  // Sum ripples from N drifting source points.
  float wave = 0.0;
  float totalWeight = 0.0;
  for (int i = 0; i < 4; i++) {
    if (i >= count) break;
    float fi = float(i);
    vec2 src = vec2(
      sin(t * 0.3 + fi * 1.3) * aspect * u_drift,
      cos(t * 0.4 + fi * 1.7) * u_drift
    );
    float r = distance(p, src);
    float w = exp(-r * u_decay);
    wave += sin(r * u_frequency - t * 2.0 - fi * 1.7) * w;
    totalWeight += w;
  }
  wave /= max(totalWeight, 0.001);

  float k = 0.5 + 0.5 * wave;
  vec3 col = paletteAt(k);

  writeColor(col);
}
`},{id:"iridescent",name:"Iridescent",uniforms:[{name:"u_zoom",label:"Scale",min:.4,max:4,step:.05,default:1.2,group:"shape"},{name:"u_swirl",label:"Swirl",min:0,max:.4,step:.005,default:.14,group:"shape"},{name:"u_filmDensity",label:"Film density",min:1,max:12,step:.05,default:4.5,group:"shape"},{name:"u_shimmer",label:"Shimmer",min:0,max:1,step:.01,default:.55,group:"shape"},{name:"u_speed",label:"Speed",min:0,max:1,step:.005,default:.18,group:"motion"}],fragment:`
uniform float u_zoom;
uniform float u_swirl;
uniform float u_filmDensity;
uniform float u_shimmer;
uniform float u_speed;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * u_zoom;

  float t = u_time * u_speed;

  // Slow domain warp — gives the liquid film surface its drifting curvature.
  vec2 q = vec2(
    snoise(p + vec2(t, 0.0)),
    snoise(p + vec2(0.0, t * 0.7) + 5.2)
  );
  vec2 warped = p + q * u_swirl;

  // Slow base palette traversal — sets the dominant hue at each position.
  float baseT = 0.5 + 0.5 * snoise(warped * 0.9);

  // Thin-film interference — a much higher-frequency sine modulated by
  // local FBM "thickness". Different surface "thickness" → different
  // interference offset → palette traversal rolls fast in shimmery bands.
  float thickness = fbm(warped * 1.4, 4, 2.0, 0.5);
  float interference = sin(thickness * u_filmDensity * 6.2831 + t * 1.5);
  float palT = fract(baseT + interference * u_shimmer * 0.32);

  vec3 col = paletteAt(palT);

  writeColor(col);
}
`}];function i(e){return o.find(t=>t.id===e)??o[0]}e.s(["buildFragmentSource",0,function(e){return a+e.fragment},"getMode",0,i],73423);let r=[{name:"Soft Cloud",gradient:{type:"shader",modeId:"soft",palette:["#f5c7ff","#ffe1a8","#a9d3ff","#c9b3ff"],blobOffsets:[[-.3,-.2],[.3,-.25],[-.15,.3],[.35,.2],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1,saturation:1.05,grain:.02},animate:!0}},{name:"Iridescent Mesh",gradient:{type:"shader",modeId:"mesh",palette:["#f5a9d0","#ffe9a8","#9fc5ff","#c6a7ff"],blobOffsets:[[-.35,-.25],[.4,-.2],[-.2,.3],[.3,.25],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1,saturation:1.1,grain:.02},animate:!0}},{name:"Smoke",gradient:{type:"shader",modeId:"smoke",palette:["#231a2e","#3f2a52","#7a4d99","#ffb8e1"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1.1,saturation:1.1,grain:.03},animate:!0}},{name:"Aurora",gradient:{type:"shader",modeId:"aurora",palette:["#03051c","#3E7BFF","#4ADEA8","#B990FF"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1.05,saturation:1.15,grain:.02},animate:!0}},{name:"Plasma",gradient:{type:"shader",modeId:"plasma",palette:["#FF548A","#FF9358","#FFC98A","#8C2E5A"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1.1,saturation:1.2,grain:.02},animate:!0}},{name:"Marble",gradient:{type:"shader",modeId:"marble",palette:["#0d0810","#7a5e97","#f7e7d4","#d3a8ff"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1.15,saturation:1,grain:.03},animate:!0}},{name:"Waves",gradient:{type:"shader",modeId:"waves",palette:["#020b2a","#5DE1FF","#4C7BFF","#0AB8B0"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1,saturation:1.15,grain:.02},animate:!0}},{name:"Iridescent",gradient:{type:"shader",modeId:"iridescent",palette:["#FFC8E0","#B9E9FF","#FF87C6","#7B9EFF"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1.05,contrast:1,saturation:1.15,grain:.02},animate:!0}}];for(let e of r){let t=i(e.gradient.modeId),l={};for(let a of t.uniforms)l[a.name]=e.gradient.params[a.name]??a.default;e.gradient.params=l}t.backgrounds.filter(e=>"image"===e.type&&e.src.startsWith("/GlyphForge/app/demos/")).slice(0,40).map(e=>e.src),e.s(["SHADER_PRESETS",0,r],26636)},1731,30247,e=>{"use strict";var t=e.i(85537);let l=e.i(11737).BROWSE_TILES,a=["dither","stippling","liquidglass","schematic","waves","risograph","crt","specimen","lattice","keycap","blueprint","topography","prism","marble","dreamdust","lightwind","forms","halftone","forensics","glitch","datamosh","ukiyoe","molten","vitrine","starburst","warpbloom","lofi","retrostitch","rgbsplit","duotone","frostedglass","motionblur","rgbsplit","edgeglow","posterize","scanline","crosshatch","neongrid","ledmatrix","thermal","beacon","emboss","halftonecmyk","lens","flutedglass","shapes","glassorb","smudge","crystallize","mezzotint","pointillize","pinch","spherize","twirl","ripple","zigzag","polar","shear","pixelsort","oilpaint","lowpoly","comic","sketch","watercolor","chrome","hexmosaic","stainedglass","anaglyph","droste","tiltshift","thinfilm","truchet","isoextrude","cutout","flowfield","engraving","gradientmap","warhol","shatter","gaussianblur","radialblur",...t.SHADER_FX_MODES],o=[{id:"characters",label:"Characters",modes:{except:["dither","neon","crt","specimen","lattice","keycap","blueprint","topography","prism","marble","dreamdust","lightwind","forensics","glitch","datamosh","liquidglass","ukiyoe","molten","vitrine","starburst","warpbloom","lofi","retrostitch","rgbsplit","duotone","frostedglass","motionblur","rgbsplit","edgeglow","posterize","scanline","crosshatch","neongrid","ledmatrix","thermal","beacon","emboss","halftonecmyk","lens","flutedglass","shapes","glassorb","waves","risograph","halftone","forms","smudge","crystallize","mezzotint","pointillize","pinch","spherize","twirl","ripple","zigzag","polar","shear","pixelsort","oilpaint","lowpoly","comic","sketch","watercolor","chrome","hexmosaic","stainedglass","anaglyph","droste","tiltshift","thinfilm","truchet","isoextrude","cutout","asciiStudio","flowfield","engraving","gradientmap","warhol","shatter","gaussianblur","radialblur",...t.SHADER_FX_MODES]},tier:"style"},{id:"asciiStudio",label:"ASCII Studio",modes:["asciiStudio"],tier:"style"},{id:"dither",label:"Dither Engine",modes:["dither"],tier:"style"},{id:"liquidglass",label:"Glass Texture",modes:["liquidglass"],tier:"style"},{id:"waves",label:"Waves",modes:["waves"],tier:"style"},{id:"risograph",label:"Risograph",modes:["risograph"],tier:"style"},{id:"crt",label:"CRT Screen",modes:["crt"],tier:"style"},{id:"specimen",label:"Specimen",modes:["specimen"],tier:"style"},{id:"smudge",label:"Smudge",modes:["smudge"],tier:"style"},{id:"lattice",label:"Lattice",modes:["lattice"],tier:"style"},{id:"keycap",label:"Keycap ASCII",modes:["keycap"],tier:"style"},{id:"blueprint",label:"Blueprint",modes:["blueprint"],tier:"style"},{id:"topography",label:"Topography",modes:["topography"],tier:"style"},{id:"prism",label:"Prism",modes:["prism"],tier:"style"},{id:"marble",label:"Marble",modes:["marble"],tier:"style"},{id:"dreamdust",label:"Dreamdust",modes:["dreamdust"],tier:"style"},{id:"lightwind",label:"Light Wind",modes:["lightwind"],tier:"style"},{id:"forms",label:"Forms",modes:["forms"],tier:"style"},{id:"halftone",label:"Halftone",modes:["halftone"],tier:"style"},{id:"forensics",label:"Forensics",modes:["forensics"],tier:"style"},{id:"glitch",label:"Digital Distortion",modes:["glitch"],tier:"style"},{id:"datamosh",label:"Datamosh",modes:["datamosh"],tier:"style"},{id:"ukiyoe",label:"Woodblock Print",modes:["ukiyoe"],tier:"style"},{id:"molten",label:"Molten Metal",modes:["molten"],tier:"style"},{id:"vitrine",label:"Vitrine",modes:["vitrine"],tier:"style"},{id:"starburst",label:"Kaleidoscope",modes:["starburst"],tier:"style"},{id:"warpbloom",label:"Warpbloom",modes:["warpbloom"],tier:"style"},{id:"lofi",label:"Lofi",modes:["lofi"],tier:"style"},{id:"retrostitch",label:"Retro Stitch",modes:["retrostitch"],tier:"style"},{id:"text",label:"Text",modes:{except:[]},tier:"image"},{id:"frostedglass",label:"Frosted Glass",modes:["frostedglass"],tier:"style"},{id:"motionblur",label:"Motion Blur",modes:["motionblur"],tier:"style"},{id:"rgbsplit",label:"RGB Split",modes:["rgbsplit"],tier:"style"},{id:"duotone",label:"Duotone",modes:["duotone"],tier:"style"},{id:"edgeglow",label:"Edge Glow",modes:["edgeglow"],tier:"style"},{id:"posterize",label:"Posterize",modes:["posterize"],tier:"style"},{id:"crystallize",label:"Crystallize",modes:["crystallize"],tier:"style"},{id:"mezzotint",label:"Mezzotint",modes:["mezzotint"],tier:"style"},{id:"pointillize",label:"Pointillize",modes:["pointillize"],tier:"style"},{id:"distort",label:"Distort",modes:["pinch","spherize","twirl","ripple","zigzag","polar","shear"],tier:"style"},{id:"pixelsort",label:"Pixel Sort",modes:["pixelsort"],tier:"style"},{id:"oilpaint",label:"Oil Paint",modes:["oilpaint"],tier:"style"},{id:"lowpoly",label:"Low Poly",modes:["lowpoly"],tier:"style"},{id:"comic",label:"Comic",modes:["comic"],tier:"style"},{id:"sketch",label:"Sketch",modes:["sketch"],tier:"style"},{id:"watercolor",label:"Watercolor",modes:["watercolor"],tier:"style"},{id:"chrome",label:"Chrome",modes:["chrome"],tier:"style"},{id:"hexmosaic",label:"Hex Mosaic",modes:["hexmosaic"],tier:"style"},{id:"stainedglass",label:"Tinted Glass",modes:["stainedglass"],tier:"style"},{id:"anaglyph",label:"Anaglyph 3D",modes:["anaglyph"],tier:"style"},{id:"droste",label:"Droste",modes:["droste"],tier:"style"},{id:"tiltshift",label:"Tilt-Shift",modes:["tiltshift"],tier:"style"},{id:"gaussianblur",label:"Gaussian Blur",modes:["gaussianblur"],tier:"style"},{id:"radialblur",label:"Radial Blur",modes:["radialblur"],tier:"style"},{id:"thinfilm",label:"Thin-Film",modes:["thinfilm"],tier:"style"},{id:"truchet",label:"Truchet",modes:["truchet"],tier:"style"},{id:"isoextrude",label:"Iso Extrude",modes:["isoextrude"],tier:"style"},{id:"flowfield",label:"Flow Field",modes:["flowfield"],tier:"style"},{id:"engraving",label:"Engraving",modes:["engraving"],tier:"style"},{id:"gradientmap",label:"Gradient Map",modes:["gradientmap"],tier:"style"},{id:"warhol",label:"Warhol",modes:["warhol"],tier:"style"},{id:"shatter",label:"Shatter",modes:["shatter"],tier:"style"},{id:"scanline",label:"Scanline",modes:["scanline"],tier:"style"},{id:"crosshatch",label:"Crosshatch",modes:["crosshatch"],tier:"style"},{id:"neongrid",label:"Neon Grid",modes:["neongrid"],tier:"style"},{id:"ledmatrix",label:"LED Matrix",modes:["ledmatrix"],tier:"style"},{id:"thermal",label:"Thermal",modes:["thermal"],tier:"style"},{id:"beacon",label:"Beacon",modes:["beacon"],tier:"style"},{id:"emboss",label:"Emboss",modes:["emboss"],tier:"style"},{id:"halftonecmyk",label:"CMYK Dots",modes:["halftonecmyk"],tier:"style"},{id:"lens",label:"Aberration",modes:["lens"],tier:"style"},{id:"flutedglass",label:"Fluted Glass",modes:["flutedglass"],tier:"style"},{id:"shapes",label:"Shapes",modes:["shapes"],tier:"style"},{id:"glassorb",label:"Glass Orb",modes:["glassorb"],tier:"style"},{id:"shaderfx",label:"Effect",modes:[...t.SHADER_FX_MODES],tier:"style"},{id:"depth",label:"Depth",modes:["characters","mixed","block-chars","dots","pixel","lego","mosaic","cross","diamond","lines","diagonal","braille"],tier:"style"},{id:"intensity",label:"Intensity",modes:{except:["dither"]},tier:"style"},{id:"animation",label:"Animation",modes:{except:[]},tier:"style"},{id:"lights",label:"Lights",modes:{except:a},tier:"style"},{id:"color",label:"Color",modes:"all",tier:"image"},{id:"postfx",label:"Post FX",modes:"all",tier:"image"},{id:"mask",label:"Mask",modes:"all",tier:"image"}];o.filter(e=>"image"===e.tier),e.s(["EFFECT_GROUPS",0,o,"STYLES",0,l,"groupsForMode",0,function(e){return o.filter(t=>{var l;return l=t.modes,"all"===l||(Array.isArray(l)?l.includes(e):!l.except.includes(e))})}],1731);var i=e.i(43476);e.s(["ControlRow",0,function({label:e,id:t,className:l,style:a,rightStyle:o,children:r}){let s=["control-row",l].filter(Boolean).join(" ");return(0,i.jsxs)("div",{className:s,id:t,style:a,children:[(0,i.jsx)("label",{children:e}),(0,i.jsx)("div",{className:"right",style:o,children:r})]})}],30247)},83817,e=>{e.n(e.i(92940))}]);