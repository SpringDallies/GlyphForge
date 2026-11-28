(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,52872,e=>{"use strict";var t=e.i(90806),r=e.i(83268),a=e.i(76157),o=e.i(97850),i=e.i(77609),n=e.i(36322),l=e.i(44172),s=e.i(67731),u=e.i(60282),c=e.i(36997),f=e.i(39190),m=e.i(41785),d=e.i(34472),h=e.i(15783),p=e.i(47152),v=e.i(7512),g=e.i(94228),x=e.i(86168),b=e.i(27771),_=e.i(30787),w=e.i(69160),y=e.i(65443),A=e.i(88884),S=e.i(91073),M=e.i(81372),T=e.i(24092);let R={classic:".'`:;!otS%X8#@",blocks:"·░▒▓█",binary:"01",hex:"1723456980ABCDEF",letters:"ilcrvsoaeuxzkhbdgpqmwMW"},k=[".","·","'","-","o"],P={"░":.3,"▒":.55,"▓":.8,"█":1};function C(e,t){let r="string"==typeof e?/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim()):null;if(!r)return t;let a=r[1];3===a.length&&(a=a[0]+a[0]+a[1]+a[1]+a[2]+a[2]);let o=parseInt(a,16);return[o>>16&255,o>>8&255,255&o]}let U=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r],E=(e,t)=>{let r=.299*e[0]+.587*e[1]+.114*e[2];return U(e,[r,r,r],t)},D=(e,t=1)=>t>=1?`rgb(${0|e[0]},${0|e[1]},${0|e[2]})`:`rgba(${0|e[0]},${0|e[1]},${0|e[2]},${t.toFixed(3)})`;function F(e,t,r){let a=0x165667b1*e+0x27d4eb2f*t+0x85ebca77*r|0;return a=Math.imul(a^a>>>13,0x4bf19f61),((a^=a>>>16)>>>0)/0x100000000}function B(e,t,r,a,o,i){let n=Math.max(0,Math.min(i,a/2,o/2));(e.beginPath(),"function"==typeof e.roundRect)?e.roundRect(t,r,a,o,n):(e.moveTo(t+n,r),e.arcTo(t+a,r,t+a,r+o,n),e.arcTo(t+a,r+o,t,r+o,n),e.arcTo(t,r+o,t,r,n),e.arcTo(t,r,t+a,r,n),e.closePath())}let L=new Map,I="";function V(e,t,r,a,o,i,n,l,s){let{pitchX:u,pitchY:c,keyW:f,keyH:m,gapX:d,gapY:h,radiusPx:p,borderPx:v}=t,g=function(e,t,r,a,o){let{bg:i,far:n}=e,l=0===n[0],s=U(t,n,l?.62:.46);if("inv"===r)return{fill:E(U(t,n,.45),.35),glyph:E(U(i,t,.32),.4),border:E(U(t,n,.7),.35)};if("bare"===r)return{fill:null,glyph:U(i,s,.6),border:null};if("scatter"===r)return{fill:null,glyph:U(i,s,.68),border:null};let u=a/6,c=l?U(i,t,.28+.66*u):U(i,t,.1+.42*u);return{fill:c,glyph:1===o?e.accentA:2===o?e.accentB:s,border:U(c,n,.06+.5*e.borderAmt)}}(t,s,i,n,l),x=r+d/2,b=a+h/2;g.fill&&(B(e,x,b,f,m,p),e.fillStyle=D(g.fill),e.fill(),v>0&&g.border&&(B(e,x+v/2,b+v/2,f-v,m-v,Math.max(0,p-v/2)),e.lineWidth=v,e.strokeStyle=D(g.border),e.stroke()));let _="scatter"===i?.85*t.fontPx:t.fontPx,w=P[o];if(void 0!==w){let t=Math.min(.72*f,.62*_),o=Math.min(.78*m,.86*_);e.fillStyle=D(g.glyph,w),e.fillRect(r+(u-t)/2,a+(c-o)/2,t,o);return}e.font=t.font.replace("{px}",_.toFixed(2)),e.textAlign="center",e.textBaseline="middle",e.fillStyle=D(g.glyph),e.fillText(o,r+u/2,a+c/2+.04*_)}function z(e){let t=new Uint32Array(256);for(let r=0;r<e.length;r++)t[Math.min(255,255*e[r]|0)]++;let r=.02*e.length,a=.98*e.length,o=0,i=0,n=255;for(let e=0;e<256;e++)if((o+=t[e])>=r){i=e;break}o=0;for(let e=0;e<256;e++)if((o+=t[e])>=a){n=e;break}return n-i<8&&(i=Math.max(0,i-4),n=Math.min(255,n+4)),[i/255,n/255]}let $=(e,t)=>Math.max(0,Math.min(100,e??t))/100,X="",q=null;var O=e.i(56425),G=e.i(48852),W=e.i(76028),N=e.i(72632),j=e.i(88999),H=e.i(63238),Y=e.i(11339),K=e.i(79665),J=e.i(1353),Q=e.i(97219),Z=e.i(93344);let ee=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;
uniform float u_spread;
uniform float u_bias;
uniform float u_angle;
uniform float u_perspective;
uniform float u_count;
uniform float u_dispersion;
uniform float u_dispersionShift;
uniform float u_dispersionColor;
uniform float u_focusCenter;
uniform float u_focusEdges;
uniform float u_swirl;
uniform float u_noise;
uniform float u_noiseFrequency;
uniform float u_noiseOffset;
uniform float u_lensBulge;
uniform float u_lensCircle;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_imageX;
uniform float u_imageY;

in vec2 v_imageUV;

out vec4 fragColor;

${Z.declarePI}
${Z.proceduralHash21}
${Z.rotation2}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1., 0.));
  float c = hash21(i + vec2(0., 1.));
  float d = hash21(i + vec2(1., 1.));
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float getUvFrame(vec2 uv) {
  vec2 invAA = 1. / clamp(fwidth(uv), 1e-5, .02);
  vec2 lo = clamp(uv * invAA + .5, 0., 1.);
  vec2 hi = clamp((1. - uv) * invAA + .5, 0., 1.);
  return lo.x * hi.x * lo.y * hi.y;
}

vec4 sampleOverWhite(vec2 uv) {
  vec4 img = texture(u_image, uv);
  float cover = img.a * getUvFrame(uv);
  vec3 colorOverWhite = mix(vec3(1.), img.rgb, cover);
  return vec4(colorOverWhite, cover);
}

vec3 hueColor(float hue) {
  vec3 rgb = clamp(abs(mod(hue * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
  rgb = rgb * rgb * (3. - 2. * rgb);
  return rgb;
}
                                            
float boxInradius() {
  return .5 * min(u_imageAspectRatio, 1.);
}

float boxOutradius() {
  return .5 * length(vec2(u_imageAspectRatio, 1.));
}

float spreadReach() {
  return .7 * pow(u_spread, 1.3 + 2.7 * u_spread);
}

float innerCircleMask(float radius, float inradius) {
  return 1. - smoothstep(.5 * inradius, 1.1 * inradius, radius);
}

float dispersionCurve(float t, float biasPow) {
  float mirroredT = u_bias < 0. ? 1. - t : t;
  float curved = pow(mirroredT, biasPow);
  return u_bias < 0. ? 1. - curved : curved;
}

vec2 getSpread(vec2 fromCenter, float radius, vec2 warpedUV, float edgeAA, float inradius, float outradius, float reach, out float outStrength) {
  float angleRad = radians(u_angle);
  vec2 uniformDir = vec2(cos(angleRad), sin(angleRad));

  float invInradius = 1. / inradius;
  vec2 radialDir = fromCenter * invInradius;
  float maxLen = (outradius + reach) * invInradius;
  float radialLen = radius * invInradius;
  if (radialLen > maxLen) radialDir *= maxLen / radialLen;
  vec2 spreadDir = mix(uniformDir, radialDir, u_perspective);

  float bandProximity = smoothstep(inradius * .8, inradius, radius);
  float lensCircleMaxing = bandProximity * u_lensCircle * u_lensCircle * u_lensCircle;
  spreadDir = mix(spreadDir, radialDir, lensCircleMaxing);

  vec2 warpedAbs = abs(warpedUV - .5);
  float inner = mix(1., smoothstep(0., mix(inradius, outradius, u_focusCenter), radius), u_focusCenter);
  float boxDist = max(warpedAbs.x, warpedAbs.y) * 2.;
  float outer = mix(1., 1. - min(boxDist, 1.), u_focusEdges);
  float strength = inner * outer;

  strength *= mix(1., mix(.15, .03, max(-u_lensBulge, 0.)), lensCircleMaxing);

  vec2 outside = max(warpedAbs - .5, 0.);
  float margin = max(reach * length(spreadDir) * (1. - u_lensCircle), edgeAA);
  strength *= 1. - smoothstep(0., margin, length(outside));

  outStrength = strength;
  vec2 axis = spreadDir * (reach * strength);

  if (u_noise > 0.) {
    float turn = (valueNoise(fromCenter * u_noiseFrequency * 18. + u_noiseOffset * 30.) - .5) * 2. * u_noise;
    float cs = cos(turn), sn = sin(turn);
    axis = mat2(cs, -sn, sn, cs) * axis;
  }

  axis.x /= u_imageAspectRatio;
  return axis;
}

vec2 lensWarp(vec2 fromCenter, float radius, float inradius, out float bulgeFade) {
  bulgeFade = 1.;
  if (u_lensBulge == 0. && u_lensCircle <= 0.) return fromCenter;
  if (radius < 1e-5) return fromCenter;
  
  float r = radius;

  if (u_lensBulge != 0.) {
    float rn = radius / inradius;
    float bulge = abs(u_lensBulge) * (u_lensBulge > 0. ? 1.4 : 1.2);
    if (u_lensBulge > 0.) bulgeFade = 1. - smoothstep(1.45, 1.53, rn * bulge);
    float map = u_lensBulge > 0.
      ? tan(min(rn * bulge, 1.53)) / tan(bulge)
      : atan(rn * tan(bulge)) / bulge;
    float bulgeScale = map / rn;
    fromCenter *= bulgeScale;
    r *= bulgeScale;
  }

  if (u_lensCircle > 0.) {
    vec2 dir = fromCenter / max(r, 1e-5);
    vec2 halfBox = vec2(u_imageAspectRatio, 1.) * .5;
    float rBox = min(halfBox.x / max(abs(dir.x), 1e-4), halfBox.y / max(abs(dir.y), 1e-4));
    float band = inradius * mix(.03, .2, .5 * (u_lensBulge + 1.));
    float innerEdge = inradius - band;
    float over = smoothstep(0., 1., (r - innerEdge) / band);
    float g = r + (rBox - inradius) * pow(over, 14.);
    fromCenter = dir * mix(r, g, u_lensCircle);
  }

  return fromCenter;
}

void main() {
  vec2 uv = v_imageUV;

  float invAspect = 1. / u_imageAspectRatio;
  float inradius = boxInradius();
  float outradius = boxOutradius();
  float reach = spreadReach();

  vec2 fromCenter = uv - .5;
  fromCenter.x *= u_imageAspectRatio;
  float radius = length(fromCenter);

  float bulgeFade;
  vec2 warpedFromCenter = lensWarp(fromCenter, radius, inradius, bulgeFade);
  vec2 baseUV = vec2(warpedFromCenter.x * invAspect, warpedFromCenter.y) + .5;

  vec2 baseDerivative = fwidth(baseUV);
  float edgeAA = clamp(2. * max(baseDerivative.x, baseDerivative.y), .001, .02);

  float spreadStrength;
  vec2 spreadAxis = getSpread(fromCenter, radius, baseUV, edgeAA, inradius, outradius, reach, spreadStrength);

  vec2 grainUV = vec2(0.);
  if (u_grainMixer > 0. || u_grainOverlay > 0.) {
    vec2 dudx = dFdx(v_imageUV);
    vec2 dudy = dFdy(v_imageUV);
    grainUV = (v_imageUV - .5) * (.8 / vec2(length(dudx), length(dudy))) + .5;
  }

  if (u_grainMixer > 0.) {
    float grainSeed = valueNoise(grainUV);
    vec2 jit = fract(grainSeed * vec2(157.31, 113.57)) * 2. - 1.;
    spreadAxis += jit * .3 * u_grainMixer * length(spreadAxis);
  }

  float count = floor(u_count);
  int countInteger = int(count);

  float invCount = 1. / count;
  float invSpan = 1. / max(count - 1., 1.);
  float hueBase = u_dispersionColor + .5;
  float biasPower = 1. + 2. * abs(u_bias);
  vec2 tapBias = .5 - vec2(u_imageX, u_imageY);

  float centerAmount = clamp(1. - u_dispersionShift, 0., 1.);
  float edgesAmount = clamp(1. + u_dispersionShift, 0., 1.);
  float dispersion = u_dispersion * mix(edgesAmount, centerAmount, innerCircleMask(radius, inradius));
  float dispersionPower = pow(dispersion, .8);

  float warpedRadius = length(warpedFromCenter);
  float swirlAngle = u_swirl * .4 * PI * spreadStrength * u_spread * min(1., inradius / max(warpedRadius, 1e-4));

  vec3 colorSum = vec3(0.);
  vec3 weightSum = vec3(0.);
  float coverSum = 0.;

  for (int i = 0; i < 50; i++) {
    if (i >= countInteger) break;

    float layer = float(i);
    float hue = hueBase + layer * invCount;

    float spread = layer * invSpan;
    if (u_bias != 0.) spread = dispersionCurve(spread, biasPower);

    // mix(axis, -axis, spread) is axis scaled by the signed position along the fan
    float fanPos = 1. - 2. * spread;
    vec2 tapUV = baseUV + spreadAxis * fanPos - .5;

    if (u_swirl != 0.) {
      tapUV.x *= u_imageAspectRatio;
      tapUV = rotate(tapUV, swirlAngle * fanPos);
      tapUV.x *= invAspect;
    }

    vec4 tap = sampleOverWhite(tapUV + tapBias);
    vec3 weight = 1. - dispersionPower * hueColor(hue);

    colorSum += tap.rgb * weight;
    weightSum += weight;
    coverSum += tap.a;
  }

  vec3 color = colorSum / max(weightSum, 1e-4);
  float coverAvg = coverSum * invCount;

  float ground = min(color.r, min(color.g, color.b));
  float alpha = max(coverAvg, 1. - ground);
  vec3 premult = max(color - (1. - alpha), 0.);
  fragColor = vec4(premult, alpha) * bulgeFade;

  if (u_grainOverlay > 0.) {
    float grain = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grain = mix(grain, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grain = pow(grain, 1.3);
    float grainV = grain * 2. - 1.;
    float grainStrength = pow(u_grainOverlay * abs(grainV), .8) * fragColor.a;
    fragColor.rgb = mix(fragColor.rgb, vec3(step(0., grainV)) * fragColor.a, .35 * grainStrength);
  }
}
`,et=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_imageUV;

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`,er=["u_resolution","u_pixelRatio","u_originX","u_originY","u_worldWidth","u_worldHeight","u_fit","u_scale","u_rotation","u_offsetX","u_offsetY","u_image","u_imageAspectRatio","u_spread","u_bias","u_angle","u_perspective","u_count","u_dispersion","u_dispersionShift","u_dispersionColor","u_focusCenter","u_focusEdges","u_swirl","u_noise","u_noiseFrequency","u_noiseOffset","u_lensBulge","u_lensCircle","u_grainMixer","u_grainOverlay","u_imageX","u_imageY"],ea=null,eo=null,ei=null,en=null,el=null,es=!1,eu={},ec="paperlens";function ef(e,t,r){let a=e.createShader(t);return(e.shaderSource(a,r),e.compileShader(a),e.getShaderParameter(a,e.COMPILE_STATUS))?a:(console.error("paperLens shader:",e.getShaderInfoLog(a)),null)}function em(){(0,Q.releaseContext)(eo),(0,Q.forgetGL)(ec),es=!1,ea=null,eo=null,ei=null,(0,T.forgetSourceTex)(en),en=null,el=null}let ed=(e,t,r)=>{let a=e[t];return"number"==typeof a?a:r};var eh=e.i(22754),ep=e.i(11245);function ev(e){let t=e.replace("#",""),r=parseInt(3===t.length?t.split("").map(e=>e+e).join(""):t,16);return[r>>16&255,r>>8&255,255&r]}let eg=null,ex=null,eb=null,e_=null,ew=" .:-=+*#%@",ey=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],eA=null,eS=null;function eM(e,t,r,a,o,i){let n=2*Math.PI,l=o*(.5-.5*Math.cos(n*i)),s=.035*o*Math.sin(n*i),u=l*a*.024,c=(r,a,o)=>{e.translate(t.cx,t.cy+r),e.rotate(a),e.scale(o,o),e.translate(-t.cx,-t.cy)};e.save(),e.fillStyle=t.bg,e.fillRect(0,0,r,a),e.save(),e.globalAlpha=.18+.3*l,e.filter=`blur(${(2+16*l).toFixed(1)}px) brightness(0)`,c(.35*u,.5*s,1+.01*l),e.drawImage(t.canvas,0,0),e.restore();let f=t.canvas,m=(i-.12)/.5;if(m>-.2&&m<1.2){eS||(eS=document.createElement("canvas")),(eS.width!==r||eS.height!==a)&&(eS.width=r,eS.height=a);let e=eS.getContext("2d");e.globalCompositeOperation="source-over",e.clearRect(0,0,r,a),e.drawImage(t.canvas,0,0),e.globalCompositeOperation="source-atop";let i=-.3*r+1.6*m*r,n=.22*r,l=e.createLinearGradient(i-n,.25*i-.5*n,i+n,.25*i+.5*n);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,`rgba(255,255,255,${(.32*o).toFixed(3)})`),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,r,a),f=eS}e.save(),c(-u,s,1+.03*l),e.drawImage(f,0,0),e.restore(),e.restore()}var eT=e.i(38848),eR=e.i(85537);let ek=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;      // output size in device px
uniform vec2  uTexel;    // 1 / uRes
uniform float uScale;    // export scale (1 on screen)
uniform float uPhase;    // animation loop phase 0..1 (0 when still)
uniform float uAnim;     // animation amount 0..1 (0 when still)
uniform float uContrast; // global contrast factor (1 = neutral)
uniform float uBright;   // global brightness offset
uniform vec2  uDir;      // Animation Style direction, unit vector, y down
uniform float uDirMode;  // 0 linear, 1 out from centre, 2 in to centre, 3 uniform

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;
const vec3  LUMA = vec3(0.299, 0.587, 0.114);

// --- source -----------------------------------------------------------------
vec3 tone(vec3 c) { return clamp((c - 0.5) * uContrast + 0.5 + uBright, 0.0, 1.0); }
vec3 srcRaw(vec2 uv) { return texture(uSrc, clamp(uv, 0.0, 1.0)).rgb; }
vec3 src(vec2 uv) { return tone(srcRaw(uv)); }
float luma(vec3 c) { return dot(c, LUMA); }
float lum(vec2 uv) { return luma(src(uv)); }

// Display-px coordinates: identical feature size on screen and in exports.
vec2 PX() { return vUV * uRes / uScale; }
vec2 pxStep(float n) { return uTexel * n * uScale; }
float aspect() { return uRes.x / uRes.y; }
// uv with x scaled by aspect, for round shapes.
vec2 sq(vec2 uv) { return vec2(uv.x * aspect(), uv.y); }

// --- hash / noise -----------------------------------------------------------
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2  hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3  hash32(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = r * p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
float fbm3(vec2 p) {
  float s = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) { s += a * vnoise(p); p = r * p * 2.03 + 17.1; a *= 0.5; }
  return s / 0.875;
}
// Domain-warped fbm, the "smoke / marble / fluid" field.
float warpfbm(vec2 p, float k, float t) {
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3 - t)));
  vec2 r = vec2(fbm(p + k * q + vec2(1.7, 9.2) + t), fbm(p + k * q + vec2(8.3, 2.8)));
  return fbm(p + k * r);
}

// Voronoi: x = distance to nearest, y = distance to edge, zw = cell id.
vec4 voronoi(vec2 p) {
  vec2 n = floor(p), f = fract(p);
  vec2 mg, mr; float md = 8.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 r = g + hash22(n + g) - f;
    float d = dot(r, r);
    if (d < md) { md = d; mr = r; mg = g; }
  }
  float ed = 8.0;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
    vec2 g = mg + vec2(float(i), float(j));
    vec2 r = g + hash22(n + g) - f;
    if (dot(mr - r, mr - r) > 0.00001) ed = min(ed, dot(0.5 * (mr + r), normalize(r - mr)));
  }
  return vec4(sqrt(md), ed, n + mg);
}

// --- colour -----------------------------------------------------------------
vec3 hsv2rgb(vec3 c) { vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0); return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y); }
vec3 rgb2hsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + 1e-10)), d / (q.x + 1e-10), q.x);
}
// Thin-film / iridescence palette, t in turns.
vec3 iridescent(float t) { return 0.5 + 0.5 * cos(TAU * (t + vec3(0.0, 0.33, 0.67))); }
vec3 sat(vec3 c, float s) { return mix(vec3(luma(c)), c, s); }
vec3 screen(vec3 a, vec3 b) { return 1.0 - (1.0 - a) * (1.0 - b); }
vec3 overlay(vec3 a, vec3 b) { return mix(2.0 * a * b, 1.0 - 2.0 * (1.0 - a) * (1.0 - b), step(0.5, a)); }
vec3 softlight(vec3 a, vec3 b) { return mix(a - (1.0 - 2.0 * b) * a * (1.0 - a), a + (2.0 * b - 1.0) * (sqrt(a) - a), step(0.5, b)); }
vec3 multiply(vec3 a, vec3 b) { return a * b; }
float sstep(float e, float w, float x) { return smoothstep(e - w, e + w, x); }

// --- motion -----------------------------------------------------------------
// Every helper here is phrased in uPhase alone and returns the STILL value when
// uAnim is 0 (the runner sends uPhase = 0 then), so Intensity 0 is frame-
// identical to animation off, and frame(p = 0) == frame(p = 1): exports loop.
float A() { return uAnim; }
// A whole-turn sine: k must be a whole number for the loop to close.
float wave(float k) { return sin(TAU * uPhase * k); }
float wave01(float k) { return 0.5 - 0.5 * cos(TAU * uPhase * k); }
// A circular offset through a noise domain: drifts without ever repeating
// visibly, and is back where it started at p = 1.
vec2 orbit(float r) { return (vec2(cos(TAU * uPhase), sin(TAU * uPhase)) - vec2(1.0, 0.0)) * r * uAnim; }
// Stepped frames for hand-made "boil": n whole frames per loop.
float boil(float n) { return floor(uPhase * n); }
// Travel along the Animation Style direction, as a 0..1 sweep position for a
// point, so a front can be placed with fract(sweep(uv) - uPhase).
float sweep(vec2 uv) {
  vec2 c = uv - 0.5;
  if (uDirMode < 0.5) return dot(c, uDir) / (abs(uDir.x) + abs(uDir.y) + 1e-4) + 0.5;
  float r = length(c * vec2(aspect(), 1.0)) / length(vec2(aspect(), 1.0) * 0.5);
  return uDirMode < 1.5 ? r : uDirMode < 2.5 ? 1.0 - r : 0.5;
}
// One-way flow through fbm that still loops: two copies of the field travel
// by vel per loop and crossfade, the second starting where the first began.
// Variance is restored across the fade so the texture never goes soft.
float flowFbm(vec2 p, vec2 vel) {
  float s = uPhase;
  vec2 v = vel * uAnim;
  float a = fbm(p + v * s) - 0.5;
  float b = fbm(p + v * (s - 1.0)) - 0.5;
  return 0.5 + ((1.0 - s) * a + s * b) / sqrt((1.0 - s) * (1.0 - s) + s * s);
}

// --- filters ----------------------------------------------------------------
// 12-tap disc blur, radius in display px.
vec3 blur(vec2 uv, float r) {
  vec2 s = pxStep(r);
  vec3 c = src(uv) * 0.2;
  float w = 0.2;
  for (int i = 0; i < 12; i++) {
    float a = float(i) * 2.39996; float d = sqrt((float(i) + 0.5) / 12.0);
    vec2 o = vec2(cos(a), sin(a)) * d * s;
    float k = 1.0 - d * 0.5;
    c += src(uv + o) * k; w += k;
  }
  return c / w;
}
// Luma gradient (Sobel), spacing in display px.
vec2 grad(vec2 uv, float r) {
  vec2 s = pxStep(r);
  float tl = lum(uv + vec2(-s.x, -s.y)), t = lum(uv + vec2(0, -s.y)), tr = lum(uv + vec2(s.x, -s.y));
  float l  = lum(uv + vec2(-s.x, 0)),                                   rr = lum(uv + vec2(s.x, 0));
  float bl = lum(uv + vec2(-s.x, s.y)),  b = lum(uv + vec2(0, s.y)),  br = lum(uv + vec2(s.x, s.y));
  return vec2(tr + 2.0 * rr + br - tl - 2.0 * l - bl, bl + 2.0 * b + br - tl - 2.0 * t - tr);
}
float edge(vec2 uv, float r) { return length(grad(uv, r)); }

// --- surface ----------------------------------------------------------------
float grain(float amt) { vec2 p = floor(PX() * uScale); return (hash12(p + floor(uPhase * 24.0) * 13.7) - 0.5) * amt; }
// Fibrous paper tooth, 0..1 around 0.5.
float paperTooth(vec2 uv) {
  vec2 p = uv * uRes / uScale;
  return vnoise(p * 0.45) * 0.5 + vnoise(p * vec2(0.12, 1.4)) * 0.3 + hash12(floor(p)) * 0.2;
}
`,eP=[["float hash11(float p) { p = fract(p * 0.1031);","float hash11(float p) { p = fract((p + uSeed * 7.137) * 0.1031);"],["float hash12(vec2 p) { vec3 p3","float hash12(vec2 p) { p += uSeed * vec2(7.137, 3.913); vec3 p3"],["vec2  hash22(vec2 p) { vec3 p3","vec2  hash22(vec2 p) { p += uSeed * vec2(7.137, 3.913); vec3 p3"],["vec3  hash32(vec2 p) { vec3 p3","vec3  hash32(vec2 p) { p += uSeed * vec2(7.137, 3.913); vec3 p3"]].reduce((e,[t,r])=>(e.includes(t)||console.warn("shaderFx: seed hook missing for",t),e.replace(t,r)),ek.replace("uniform float uDirMode;","uniform float uDirMode;\nuniform float uSeed;     // the effect's Seed")),eC=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,eU={oilpool:`
// Oil pool: a petrol film over the picture, rainbow bands strongest where it
// lies flat and bright.
vec4 effect(vec2 uv) {
  vec3 c = src(uv);
  float l = luma(c);
  // Motion, "the slick swirls": the film drifts on a slow eddy and its
  // thickness rolls, so the rainbow bands slide across the picture and back.
  float thick = fbm(sq(uv) * u_scale * 2.0 + orbit(0.9)) * 1.5 + l * 0.8;
  vec3 film = iridescent(thick * u_bands * 2.0 + A() * 0.35 * sin(TAU * uPhase));
  float flat_ = 1.0 - smoothstep(0.05, 0.4, edge(uv, 2.0));
  float m = u_strength * (0.35 + 0.65 * flat_) * (0.4 + 0.6 * l);
  vec3 col = mix(c, softlight(c, film), m);
  col = mix(col, screen(col, film * 0.35), m * 0.6);
  // Puddle Islands: the film tears into separate slicks drifting with it.
  // Between them the water is bare, dark and clear; a bright meniscus rims
  // each island where the oil's edge curls up and catches the sky.
  if (u_islands > 0.0) {
    float ik = u_scale * 3.2;
    vec2 ip = sq(uv) * ik + vec2(7.3, 2.9) + orbit(0.9);
    float e1 = uScale / uRes.y * ik;
    float f0 = fbm3(ip);
    float gl = length(vec2(fbm3(ip + vec2(e1, 0.0)) - f0, fbm3(ip + vec2(0.0, e1)) - f0)) + 1e-5;
    float th = mix(0.22, 0.56, u_islands);
    // Signed distance to the island's edge in display px, positive inside.
    float dpx = (f0 - th) / gl;
    float inside = smoothstep(-0.8, 0.8, dpx);
    vec3 water = c * vec3(0.36, 0.40, 0.45) + vec3(0.012, 0.016, 0.022);
    float rim = exp(-(dpx - 1.2) * (dpx - 1.2) / 1.6);
    float sheen = exp(-max(dpx, 0.0) / 9.0) * inside;
    vec3 lip = mix(vec3(1.0, 0.99, 0.96), film, 0.3);
    col = mix(water, col, inside);
    col = mix(col, screen(col, film * 0.6), sheen * 0.5);
    col *= 1.0 - exp(-(dpx + 2.0) * (dpx + 2.0) / 3.0) * 0.35;
    col = mix(col, lip, rim * 0.8);
  }
  return vec4(col, 1.0);
}`,anodized:`
// Anodized titanium: the oxide layer turns the tones into bronze, violet, blue
// and gold, over a brushed metal grain.
vec4 effect(vec2 uv) {
  float l = lum(uv);
  float brush = vnoise(PX() * vec2(0.02, 1.2)) * 0.12 * u_brush;
  // Motion, "the anodising current": the voltage rises and falls, so the oxide
  // colours climb through the sequence and back; a brushed sheen glides along.
  float t = l * 0.55 + u_shift + brush + A() * 0.12 * sin(TAU * uPhase);
  // Interference sequence of titanium anodising.
  vec3 a = vec3(0.55, 0.42, 0.25), b = vec3(0.38, 0.22, 0.55), cc = vec3(0.15, 0.35, 0.85), d = vec3(0.45, 0.8, 0.95), e = vec3(0.95, 0.85, 0.45);
  float s = fract(t) * 4.0;
  vec3 col = s < 1.0 ? mix(a, b, s) : s < 2.0 ? mix(b, cc, s - 1.0) : s < 3.0 ? mix(cc, d, s - 2.0) : mix(d, e, s - 3.0);
  col *= 0.55 + 0.75 * l;
  col += pow(l, 6.0) * 0.4 * u_metal;
  col = mix(col, col * (0.9 + brush * 2.0), u_metal);
  float sx = uv.x - mix(-0.3, 1.3, uPhase);
  col += vec3(0.9, 0.95, 1.0) * exp(-sx * sx / 0.006) * (0.4 + brush * 3.0) * u_metal * A();
  // Torch Rings: a torch was held to one spot of the sheet. The oxide grows
  // thickest at the hot point and thins outward, so the interference colours
  // ring out from it (straw, bronze, purple, blue, teal) over the tone; near
  // the heat the colour passes smoothly round the sequence instead of snapping.
  if (u_torch > 0.0) {
    vec2 tq = (uv - vec2(0.7, 0.34)) * vec2(aspect(), 1.0);
    float tr = length(tq) * (1.0 + (fbm3(sq(uv) * 2.6 + 4.1) - 0.5) * 0.22);
    float heat = 1.0 - smoothstep(0.0, 0.62, tr);
    float hk = heat * u_torch;
    float tt = t + hk * (1.7 - l * 0.25);
    float s2 = fract(tt) * 4.0;
    vec3 c2 = s2 < 1.0 ? mix(a, b, s2) : s2 < 2.0 ? mix(b, cc, s2 - 1.0) : s2 < 3.0 ? mix(cc, d, s2 - 2.0) : mix(d, e, s2 - 3.0);
    c2 = mix(c2, a, smoothstep(3.6, 4.0, s2) * smoothstep(0.0, 0.3, hk));
    c2 *= 0.55 + 0.75 * l;
    c2 += pow(l, 6.0) * 0.4 * u_metal;
    c2 = mix(c2, c2 * (0.9 + brush * 2.0), u_metal);
    col = c2 + vec3(0.9, 0.95, 1.0) * exp(-sx * sx / 0.006) * (0.4 + brush * 3.0) * u_metal * A();
  }
  return vec4(clamp(col, 0.0, 1.0), 1.0);
}`},eE={...{cyanotype:`
vec4 effect(vec2 uv) {
  // Motion, "the wash": the tray rocks and a sheet of water slides across the
  // print and back, along the Animation Style direction. Under the water the
  // paper is wet: the view refracts through small ripples, the blue reads
  // deeper, and a bright sheen rides the crest.
  float crest = 0.5 + 0.62 * sin(TAU * uPhase);
  float wobble = (fbm(sq(uv) * 3.0 + orbit(0.5)) - 0.5) * 0.25;
  float sw = sweep(uv) - crest + wobble;
  float wet = A() * smoothstep(0.22, 0.0, abs(sw));
  // Shallow-water ripples: noise-shaped, so they read as water, not lines.
  vec2 wq = sq(uv) * 14.0 + orbit(1.2);
  float h0 = fbm(wq), hx = fbm(wq + vec2(0.08, 0.0)), hy = fbm(wq + vec2(0.0, 0.08));
  vec2 slope = vec2(hx - h0, hy - h0) / 0.08;
  uv += slope * 0.004 * wet;
  // Bleed: the iron salts wick into the fibres, so the print is a little soft.
  vec3 c = mix(src(uv), blur(uv, 2.5), u_bleed);
  float l = luma(c);
  if ((0.0) > 0.5) l = 1.0 - l;
  // Sun exposure bends the curve: more sun, deeper blue further up the tones.
  l = pow(l, u_exposure);
  // The process is steep: shadows print solid, anything past the upper mids
  // stays bare paper. Midpoint ~0.42 (fitted to a real sun-print response).
  float d = 1.0 - smoothstep(0.22, 0.64, l);
  // Rinse streaks: the wash in the tray ran unevenly, so long vertical runs
  // of the blue rinsed out paler, each starting where the water broke over
  // the sheet and running on down it. Only iron that took colour can lose it:
  // bare paper is untouched, the mid blues lose the most, and a faint darker
  // tide marks where the loosened blue settled at a run's edge.
  if (u_rinse > 0.0) {
    vec2 rp = PX();
    float runs = vnoise(vec2(rp.x / 70.0, rp.y / 900.0)) * 0.6
               + vnoise(vec2(rp.x / 23.0 + 5.0, rp.y / 420.0)) * 0.28
               + vnoise(vec2(rp.x / 7.0 + 9.0, rp.y / 180.0)) * 0.12;
    float start = vnoise(vec2(rp.x / 90.0, 7.0)) * 0.75 * uRes.y / uScale;
    float streak = smoothstep(0.52, 0.7, runs) * smoothstep(start, start + 160.0, rp.y);
    float mid = smoothstep(0.0, 0.3, d) * (1.0 - 0.45 * smoothstep(0.55, 1.0, d));
    float tide = streak * (1.0 - streak) * 4.0;
    d *= 1.0 - u_rinse * (0.7 * streak - 0.12 * tide) * mid;
  }
  // Prussian blue; Blue Depth runs from a washed slate to near-black navy.
  vec3 prussian = vec3(0.0, 0.105, 0.303) * mix(1.55, 0.75, u_blue) / 1.03;
  prussian += vec3(0.06, 0.07, 0.06) * (1.0 - u_blue);
  // Paper Age: fresh white rag toward old cream.
  vec3 paper = mix(vec3(0.965, 0.955, 0.89), vec3(0.925, 0.90, 0.77), u_age);
  prussian = mix(prussian, prussian + vec3(0.05, 0.05, 0.02), max(u_age - 0.5, 0.0));
  vec3 col = mix(paper, prussian, d);
  // Paper tooth: lifts the blue in the hollows, a faint fibre in the white.
  float t = paperTooth(uv) - 0.5;
  col += t * u_paper * mix(0.05, 0.2, d);
  // Uneven coating: a slow wash in the density.
  col = mix(col, col * (0.9 + 0.2 * fbm(sq(uv) * 3.0)), u_paper * d);
  // Brushed edge: the sensitiser was painted on, so the frame is ragged.
  if (u_brush > 0.0) {
    vec2 q = min(uv, 1.0 - uv);
    float m = min(q.x * aspect(), q.y);
    float rag = fbm(sq(uv) * vec2(6.0, 30.0)) * 0.06 + fbm(sq(uv) * 40.0) * 0.02;
    float inside = smoothstep(0.0, 0.01, m - u_brush * 0.12 + rag * u_brush);
    col = mix(paper + t * 0.04, col, inside);
  }
  col = mix(col, col * vec3(0.84, 0.9, 1.0), wet * 0.5);
  // Sheen where the ripple faces the light.
  col += vec3(0.92, 0.96, 1.0) * smoothstep(0.8, 0.97, dot(normalize(vec3(-slope, 1.5)), normalize(vec3(-0.5, -0.6, 0.6)))) * wet * 0.14;
  return vec4(col, 1.0);
}`,hexhalftone:`
// Hexagonal halftone: dots on a hex lattice, sized by ink coverage.
vec4 hhBody(vec2 uv, float shape) {
  float cell = u_size;
  vec2 p = PX() / cell;
  // Motion, "the screen breathes": the lattice rocks on its centre and a pulse
  // rolls outward through the dot sizes, like a halftone screen being tuned.
  float a = radians(u_angle + 12.0 * A() * sin(TAU * uPhase));
  vec2 pc = PX() - uRes / uScale * 0.5;
  p = mat2(cos(a), -sin(a), sin(a), cos(a)) * (pc / cell);
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 ga = mod(p, r) - h, gb = mod(p - h, r) - h;
  vec2 g = dot(ga, ga) < dot(gb, gb) ? ga : gb;
  vec2 cen = p - g;
  cen = mat2(cos(a), sin(a), -sin(a), cos(a)) * cen;
  vec2 cuv = (cen * cell + uRes / uScale * 0.5) * uScale / uRes;
  float ink = 1.0 - lum(cuv);
  ink = clamp((ink - 0.5) * (1.0 + (0.4)) + 0.5, 0.0, 1.0);
  float dist = length((cuv - 0.5) * vec2(aspect(), 1.0));
  float pulse = sin(dist * 9.0 - TAU * uPhase * 2.0);
  float rad = sqrt(ink) * 0.62 * (1.0 + A() * 0.28 * pulse);
  float aa = 1.2 / (cell * uScale);
  float dotm = 1.0 - smoothstep(rad - aa, rad + aa, length(g));
  // Dot Shape: the round dot squares up into a hexagon on the lattice's own
  // axes, holding the same ink area, and stops growing a hair short of the
  // cell wall, so the darks tile into a solid honeycomb with thin paper seams.
  if (shape > 0.0) {
    vec2 ag = abs(g);
    float hexd = max(ag.x, dot(ag, vec2(0.5, 0.8660254)));
    float seam = max(0.75, cell * 0.045) / cell;
    float apo = min(rad * 0.9523, 0.5 - seam);
    float sd = mix(length(g) - rad, hexd - apo, shape);
    dotm = 1.0 - smoothstep(-aa, aa, sd);
  }
  vec3 paper = mix(vec3(0.90, 0.87, 0.80), vec3(0.62, 0.57, 0.49), u_paper);
  paper += (paperTooth(uv) - 0.5) * 0.06;
  vec3 inkc = mix(vec3(0.12, 0.11, 0.10), src(cuv) * 0.85, u_color);
  return vec4(mix(paper, inkc, dotm), 1.0);
}
// Dot Shape 0 enters the body with a literal 0, so its code compiles away and
// the default is exactly the effect without it.
vec4 effect(vec2 uv) {
  if (u_shape > 0.0) return hhBody(uv, u_shape);
  return hhBody(uv, 0.0);
}`,paperstock:`
// Paper: the photo printed on crumpled, grainy stock. The sheet's creases are
// lit from one side, fibres show in the light areas, and the ink sinks a shade.
// Torn Edge: how far in from one side the tear runs, in display px, at a
// point t (display px) along that side: a slow wander, a ragged bite, and grit.
float psTear(float t, float k, float seed) {
  return k * (12.0 + 48.0 * fbm(vec2(t / 150.0, seed * 7.1)))
       + k * 9.0 * (vnoise(vec2(t / 11.0, seed * 3.3)) - 0.5)
       + k * 2.5 * (vnoise(vec2(t / 2.5, seed * 5.7)) - 0.5);
}
// The sheet was torn out. Each side tears its own ragged line, the split
// exposes a white fibrous lip of the paper's core, loose fibres stand off it,
// and beyond lies a near-black ground in the sheet's shadow. Returns what
// covers the print here and how much of it.
vec4 psTorn(float k) {
  vec2 TR = uRes / uScale;
  vec2 P = vUV * TR;
  float dL = P.x - psTear(P.y, k, 1.0);
  float dR = TR.x - P.x - psTear(P.y, k, 2.0);
  float dT = P.y - psTear(P.x, k, 3.0);
  float dB = TR.y - P.y - psTear(P.x, k, 4.0);
  float d = min(min(dL, dR), min(dT, dB));
  float taa = 0.7 / uScale;
  float lipW = (1.5 + 7.0 * vnoise(P / 23.0 + 8.0)) * smoothstep(0.0, 0.3, k);
  float inner = d - lipW + (vnoise(P * 0.7) - 0.5) * 2.0;
  float sheet = smoothstep(-taa, taa, d);
  float fuzz = smoothstep(0.62, 0.78, vnoise(P * 0.9 + 3.0)) * smoothstep(-4.0, 0.0, d);
  vec3 core = vec3(0.95, 0.94, 0.90) - (vnoise(P * 1.3) - 0.5) * 0.06;
  vec3 ground = vec3(0.05, 0.048, 0.045) * (0.9 + 0.2 * vnoise(P * 0.4));
  ground *= mix(0.45, 1.0, smoothstep(0.0, 22.0, -d));
  float a1 = 1.0 - smoothstep(-taa, taa, inner);
  float a2 = 1.0 - max(sheet, fuzz * 0.85);
  float cov = 1.0 - (1.0 - a1) * (1.0 - a2);
  return vec4((core * a1 * (1.0 - a2) + ground * a2) / max(cov, 1e-4), cov);
}
vec4 effect(vec2 uv) {
  // The tear is worked out first and laid over the print with a mix that is
  // exactly nothing at 0, so the default print is unchanged.
  vec4 torn = vec4(0.0);
  if (u_tear > 0.0) torn = psTorn(u_tear);
  vec2 p = sq(uv) * u_crumple_scale;
  // Crumple height field and its lit normal.
  float e = 0.004;
  float h  = fbm(p) + fbm(p * 2.7 + 5.0) * 0.35;
  float hx = fbm(p + vec2(e * u_crumple_scale * 10.0, 0.0)) + fbm((p + vec2(e * u_crumple_scale * 10.0, 0.0)) * 2.7 + 5.0) * 0.35;
  float hy = fbm(p + vec2(0.0, e * u_crumple_scale * 10.0)) + fbm((p + vec2(0.0, e * u_crumple_scale * 10.0)) * 2.7 + 5.0) * 0.35;
  vec3 n = normalize(vec3((h - hx) * 60.0 / max(u_flatness, 1.0), (h - hy) * 60.0 / max(u_flatness, 1.0), 1.0));
  // Motion, "the raking light": the lamp swings across the sheet and dips low
  // at each end of its arc, so the creases throw longer shadows as it passes.
  float swing = A() * sin(TAU * uPhase);
  float la = u_light_angle * TAU + swing * 1.4;
  vec3 L = normalize(vec3(cos(la), sin(la), mix(0.2, 2.5, u_light_elev) * (1.0 - 0.35 * abs(swing))));
  float shade = dot(n, L) / L.z;
  // The creases bend the print a hair.
  vec2 disp = (n.xy) * u_displace;
  vec3 c = src(uv + disp);
  // Ink sinks into paper: everything prints a shade darker.
  c = c * 0.86 + 0.015;
  c *= 1.0 + clamp(shade - 1.0, -1.0, 1.0) * 0.07 * u_crumple * u_intensity * (1.0 + 1.1 * abs(swing));
  // Fibres and grain.
  // Long fibres read stronger as well as longer; past the default, the pulp
  // turns properly fibrous.
  float fib = vnoise(PX() * vec2(0.6, 0.08) / u_fiber_scale) * vnoise(PX() * vec2(0.08, 0.6) / u_fiber_scale);
  c += (fib - 0.25) * 0.12 * u_fiber * u_intensity * (1.0 + 1.5 * max(u_fiber - 0.44, 0.0)) * sqrt(u_fiber_scale / 1.7);
  c += (hash12(floor(PX())) - 0.5) * 0.42 * (0.26) * u_intensity;
  c = mix(c, torn.rgb, torn.a);
  return vec4(clamp(c, 0.0, 1.0), 1.0);
}`},...eU},eD="shaderfx",eF=["uSrc","uRes","uTexel","uScale","uPhase","uAnim","uContrast","uBright","uDir","uDirMode","uCoverage","uSeed"],eB=null,eL=null,eI=null,eV=null,ez=null,e$=!1,eX=new Map;function eq(e,t,r,a){let o=e.createShader(t);return(e.shaderSource(o,r),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error(`shaderFx ${a}:`,e.getShaderInfoLog(o)),e.deleteShader(o),null)}function eO(){(0,Q.releaseContext)(eL),(0,Q.forgetGL)(eD),(0,T.forgetSourceTex)(eV),e$=!1,eB=null,eL=null,eI=null,eV=null,ez=null,eX.clear()}let eG=`
float amSoftD(float b) { return b <= 0.25 ? ((16.0 * b - 12.0) * b + 4.0) * b : sqrt(b); }
vec3 amSetLum(vec3 c, float l) {
  c += l - luma(c);
  float L = luma(c), n = min(min(c.r, c.g), c.b), x = max(max(c.r, c.g), c.b);
  if (n < 0.0) c = L + (c - L) * L / max(L - n, 1e-5);
  if (x > 1.0) c = L + (c - L) * (1.0 - L) / max(x - L, 1e-5);
  return c;
}
vec3 amBlend(vec3 b, vec3 s, float m) {
  if (m < 0.5) return s;
  if (m < 1.5) return b * s;
  if (m < 2.5) return 1.0 - (1.0 - b) * (1.0 - s);
  if (m < 3.5) return mix(2.0 * b * s, 1.0 - 2.0 * (1.0 - b) * (1.0 - s), step(0.5, b));
  if (m < 4.5) return vec3(
      s.r <= 0.5 ? b.r - (1.0 - 2.0 * s.r) * b.r * (1.0 - b.r) : b.r + (2.0 * s.r - 1.0) * (amSoftD(b.r) - b.r),
      s.g <= 0.5 ? b.g - (1.0 - 2.0 * s.g) * b.g * (1.0 - b.g) : b.g + (2.0 * s.g - 1.0) * (amSoftD(b.g) - b.g),
      s.b <= 0.5 ? b.b - (1.0 - 2.0 * s.b) * b.b * (1.0 - b.b) : b.b + (2.0 * s.b - 1.0) * (amSoftD(b.b) - b.b));
  if (m < 5.5) return mix(2.0 * b * s, 1.0 - 2.0 * (1.0 - b) * (1.0 - s), step(0.5, s));
  if (m < 6.5) return min(vec3(1.0), b / max(1.0 - s, 1e-4));
  if (m < 7.5) return 1.0 - min(vec3(1.0), (1.0 - b) / max(s, 1e-4));
  if (m < 8.5) return min(b, s);
  if (m < 9.5) return max(b, s);
  if (m < 10.5) return abs(b - s);
  if (m < 11.5) return b + s - 2.0 * b * s;
  if (m < 12.5) return amSetLum(b, luma(s));
  return amSetLum(s, luma(b));
}`,eW=Object.fromEntries(eR.SHADER_FX_MODES.map(e=>[e,(t,r,a,o,i,n=1)=>{if(!t.source)return;let l=(0,A.effectFrame)(t);if(!function(){if(e$)return!1;if(eL&&!eL.isContextLost())return(0,Q.touchGL)(eD,eO),!0;if(eL&&eO(),"u"<typeof document)return!1;try{(eB=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),eO()}),(0,Q.touchGL)(eD,eO);let e=eB.getContext("webgl2",{alpha:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!e||!(ez=eq(e,e.VERTEX_SHADER,eC,"vertex")))return e$=!0,!1;let t=e.createVertexArray();e.bindVertexArray(t);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),eL=e,eI=t,eV=a,!0}catch(e){return console.error("shaderFx init:",e),e$=!0,!1}}())return void r.drawImage(l,0,0,a,o);let s=eL,u=eR.SHADER_FX[e].params.find(e=>e.seed),c=u&&Number(t[(0,eR.sfxKey)(e,u.k)]??u.def)||0,f=eR.SHADER_FX[e].params.find(e=>e.blend),m=f&&Number(t[(0,eR.sfxKey)(e,f.k)]??f.def)||0,d=function(e,t,r=!1,a=!1){let o=`${t}${r?"#seed":""}${a?"#blend":""}`;if(eX.has(o))return eX.get(o);let i=eR.SHADER_FX[t].params,n=i.map(e=>`uniform float u_${e.k};`).join("\n"),l=a?`${eG}
void main() { vec4 fx = effect(vUV); vec3 bl = clamp(amBlend(src(vUV), fx.rgb, u_blendmode), 0.0, 1.0); outColor = vec4(mix(srcRaw(vUV), bl, uCoverage), 1.0); }`:"void main() { vec4 fx = effect(vUV); outColor = vec4(mix(srcRaw(vUV), fx.rgb, uCoverage), 1.0); }",s=`${r?eP:ek}
uniform float uCoverage;
${n}
${eE[t]}
${l}`,u=eq(e,e.FRAGMENT_SHADER,s,t),c=null;if(u&&ez){let r=e.createProgram();if(e.attachShader(r,ez),e.attachShader(r,u),e.linkProgram(r),e.getProgramParameter(r,e.LINK_STATUS)){let t={};for(let a of eF)t[a]=e.getUniformLocation(r,a);for(let a of i)t[`u_${a.k}`]=e.getUniformLocation(r,`u_${a.k}`);c={prog:r,uni:t}}else console.error(`shaderFx ${t} link:`,e.getProgramInfoLog(r));e.deleteShader(u)}return eX.set(o,c),c}(s,e,0!==c,0!==m);if(!d)return void r.drawImage(l,0,0,a,o);(eB.width!==a||eB.height!==o)&&(eB.width=a,eB.height=o),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,eV),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1);try{(0,T.uploadSourceTex)(s,eV,t,l)}catch{return}s.viewport(0,0,a,o),s.useProgram(d.prog),s.bindVertexArray(eI);let h=d.uni;s.uniform1i(h.uSrc,0),s.uniform2f(h.uRes,a,o),s.uniform2f(h.uTexel,1/a,1/o),s.uniform1f(h.uScale,Math.max(.25,n));let{amt:p,p:v}=(0,y.motionClock)(t,i);s.uniform1f(h.uPhase,p>0?v:0),s.uniform1f(h.uAnim,p);let[g,x,b]=(0,eT.scanUniform)(t.animPreset);s.uniform2f(h.uDir,g,x),s.uniform1f(h.uDirMode,b);let _=t.contrast??0;for(let r of(s.uniform1f(h.uContrast,259*(_+255)/(255*(259-_))),s.uniform1f(h.uBright,(t.brightness??0)/100),s.uniform1f(h.uCoverage,(0,w.coverageAmount)(t)),eR.SHADER_FX[e].params)){let a=t[(0,eR.sfxKey)(e,r.k)];s.uniform1f(h[`u_${r.k}`],"number"==typeof a?a:r.def)}h.uSeed&&s.uniform1f(h.uSeed,c),s.drawArrays(s.TRIANGLES,0,3),r.drawImage(eB,0,0,a,o)}]));(0,t.registerProRenderers)({stippling:r.renderStippling,liquidglass:a.renderLiquidGlass,waves:o.renderWaves,risograph:i.renderRisograph,crt:s.renderCRT,specimen:x.renderSpecimen,lattice:b.renderLattice,keycap:function(e,t,r,a,o){let i=e.source;if(!i)return;let n=$(e.kcSize,30),l=.45+1.1*$(e.kcAspect,15),s=.3*$(e.kcGap,60),u=e.sourceW||r,c=e.sourceH||a,f=Math.max(4,Math.round(Math.min(u,c)*(.008+.12*Math.pow(n,1.5)))),m=Math.max(1,Math.ceil(u/Math.max(3,f*(1-s)*l+f*s))),d=Math.max(1,Math.ceil(c/f)),h=r/m,p=a/d,v=p*s,g=Math.min(.7*h,v),x=Math.max(1,h-g),b=Math.max(1,p-v),P=Math.min(x,b)/2*$(e.kcRadius,22),E=$(e.kcBorder,25),B=E>0?Math.max(.75,.16*Math.min(x,b)*E):0,O=$(e.kcGlyph,74),G=Math.min(b*(.36+.7*O),x*(.6+1.1*O)),W=.7*$(e.kcCutoff,26),N=.8*Math.pow($(e.kcInvert,20),1.3),j=$(e.kcFocus,50),H=$(e.kcGrid,12),Y=$(e.kcScatter,20),K=.35*Math.pow($(e.kcAccent,0),1.4),J="source"===e.kcColor,Q=(0,S.keycapFontTemplate)(e.kcFont),Z=C(e.kcBg,[8,13,15]),ee=C(e.kcTint,[74,158,150]),et=(.299*Z[0]+.587*Z[1]+.114*Z[2])/255>.5,er=et?[0,0,0]:[255,255,255],ea={pitchX:h,pitchY:p,keyW:x,keyH:b,gapX:g,gapY:v,radiusPx:P,borderAmt:E,borderPx:B,fontPx:G,font:Q,bg:Z,tint:ee,far:er,accentA:C(e.kcAccentA,[242,206,74]),accentB:C(e.kcAccentB,[255,122,168])},eo=e.kcChars??"classic",ei=Array.from("custom"===eo?String(e.kcCharsCustom??"").replace(/\s+/g,"")||"ASCII":R[eo]??R.classic).slice(0,64),en=ei.length,el=function(e,t,r,a,o,i,n,l){let s=Math.max(1,Math.min(3,Math.floor(Math.min(a,o)/2))),u=Math.max(1,Math.min(1400,Math.round(t/a*s))),c=Math.max(1,Math.min(1400,Math.round(r/o*s))),f=(0,_.sampleFrame)(e,u,c);if(!f)return null;let m=new Float32Array(i*n),d=l?new Uint8ClampedArray(i*n*3):null,h=u/t,p=c/r;for(let e=0;e<n;e++){let n=Math.min(c-1,Math.floor(Math.max(0,0+e*o)*p)),l=Math.max(n+1,Math.min(c,Math.ceil(Math.min(r,0+(e+1)*o)*p)));for(let r=0;r<i;r++){let o=Math.min(u-1,Math.floor(Math.max(0,0+r*a)*h)),s=Math.max(o+1,Math.min(u,Math.ceil(Math.min(t,0+(r+1)*a)*h))),c=0,p=0,v=0,g=0;for(let e=n;e<l;e++){let t=(e*u+o)*4;for(let e=o;e<s;e++,t+=4)c+=f[t],p+=f[t+1],v+=f[t+2],g++}let x=e*i+r;c/=g,p/=g,v/=g,m[x]=(.299*c+.587*p+.114*v)/255,d&&(d[3*x]=c,d[3*x+1]=p,d[3*x+2]=v)}}return{ox:0,oy:0,lum:m,rgb:d}}(e,r,a,h,p,m,d,J);if(!el)return;let{lum:es,rgb:eu}=el,ec=m*d,ef=null;if(j>0){let t=(0,T.sourceTexKey)(e,i);if(t!==X){let e=(0,M.buildSubjectMask)(i,{tol:45,soft:45,chroma:1.5});q=e?{data:new Uint8ClampedArray(e.data),w:e.w,h:e.h}:null,X=t}if(q){ef=new Float32Array(ec);for(let e=0;e<d;e++)for(let t=0;t<m;t++){let r=Math.min(1,Math.max(0,((0,M.sampleSubject)(q,(t+.5)/m,(e+.5)/d)-.25)/.5));ef[e*m+t]=r*r*(3-2*r)}}}let[em,ed]=z(es);if(ef){let e=[];for(let t=0;t<ec;t++)ef[t]>=.5&&e.push(es[t]);if(e.length>=Math.max(20,.03*ec)){let[t,r]=z(Float32Array.from(e)),a=Math.min(1,4*j);em+=(t-em)*a,ed+=(r-ed)*a}}let eh=Math.max(.001,ed-em),ep=259*(e.contrast+255)/(255*(259-e.contrast)),ev=e.brightness/100,eg=t=>{let r=ep*(t-.5)+.5+ev;return r=r<0?0:r>1?1:r,e.invert?1-r:r};if(eu)for(let t=0;t<eu.length;t++){let r=ep*(eu[t]-128)+128+255*ev;r=r<0?0:r>255?255:r,eu[t]=e.invert?255-r:r}let ex=(0,w.coverageAmount)(e),{amt:eb,p:e_}=(0,y.animationComingSoon)("keycap")?{amt:0,p:0}:(0,y.motionClock)(e,o),ew=new Float32Array(ec);for(let e=0;e<d;e++)for(let t=0;t<m;t++){let r=e*m+t,a=(es[r]-em)/eh;if(a=eg(a<0?0:a>1?1:a),et&&(a=1-a),ef){let o=ef[r],i=.1+.5*j;a+=o*Math.min(1,2*j)*(i+(1-i)*a-a);let n=1-o;a*=Math.pow(1-j*n,1+3*j),F(t,e,13)<Math.min(1,2*j)*n&&(a=0)}ew[r]=a+1e-4*F(t,e,11)}let ey=Math.max(W,.4),eA=(e,t)=>t+(F(e%m,e/m|0,12)-.5)*.5,eS=1/0;if(N>0){let e=[];for(let t=0;t<ec;t++)ew[t]>=ey&&e.push(eA(t,ew[t]));let t=Math.round(e.length*N);t>0&&(e.sort((e,t)=>t-e),eS=e[t-1])}if(eb>0)for(let e=0;e<d;e++)for(let t=0;t<m;t++){let r=e*m+t,a=e_-(t/m*.62+e/d*.38),o=a-Math.floor(a),i=o<.22?1-o/.22:0,n=ew[r];ew[r]=Math.min(1.0001,n+.9*eb*i*Math.min(1,2.5*n))}let eM=null;if(ex<1){eM=new Uint8Array(ec);let e=[];for(let t=0;t<ec;t++)ew[t]>=W&&e.push(t);let t=e=>.75*ew[e]+.25*F(e%m,e/m|0,7);e.sort((e,r)=>t(r)-t(e));let r=Math.round(e.length*ex);for(let t=0;t<r;t++)eM[e[t]]=1}let eT=.8*Math.pow(Y,1.1),eR=1+Math.round(3*Y),ek=null;if(eT>0){let e=new Uint8Array(ec);for(let t=0;t<d;t++)for(let r=0;r<m;r++){let a=t*m+r;if(!(ew[a]<W)&&(!eM||eM[a]))for(let a=Math.max(0,r-eR);a<=Math.min(m-1,r+eR);a++)e[t*m+a]=1}ek=new Uint8Array(ec);for(let t=0;t<d;t++)for(let r=0;r<m;r++)if(e[t*m+r])for(let e=Math.max(0,t-eR);e<=Math.min(d-1,t+eR);e++)ek[e*m+r]=1}if(t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,ex<1){let o=(0,A.revealFrame)(e,r,a,null);o?t.drawImage(o,0,0,r,a):t.clearRect(0,0,r,a)}if(ex>0&&(t.globalAlpha=ex,t.fillStyle=D(Z),t.fillRect(0,0,r,a),t.globalAlpha=1),H>0&&ex>0){let e=Math.max(.6,Math.min(h,p)*(.02+.07*H));t.lineWidth=e,t.strokeStyle=D(U(Z,et||J?er:ee,.03+.55*H),ex),t.beginPath();for(let r=0;r<=m;r++){let o=Math.round(r*h)+.5*(e<1.5);t.moveTo(o,0),t.lineTo(o,a)}for(let a=0;a<=d;a++){let o=Math.round(a*p)+.5*(e<1.5);t.moveTo(0,o),t.lineTo(r,o)}t.stroke()}let eP=[h.toFixed(3),p.toFixed(3),x.toFixed(2),b.toFixed(2),P.toFixed(2),B.toFixed(2),G.toFixed(2),Q,Z.join(","),ee.join(","),ea.accentA.join(","),ea.accentB.join(","),E.toFixed(3)].join("|"),eC=!J&&112>=Math.ceil(Math.max(h,p));eC&&eP!==I&&(L.clear(),I=eP);let eU=eb>0?.08+.1*eb:0,eE=G>b||G*((0,S.keycapFontIsMono)(e.kcFont)?.62:.95)>x;for(let e=0;e<d;e++){let r=Math.round(e*p);for(let a=0;a<m;a++){let o,i,n=e*m+a,l=Math.round(a*h),s=ew[n],u=0,c=0;if(s<W||eM&&!eM[n]){if(!ek||ex<=0||F(a,e,3)>=eT*(ek[n]?1:.02))continue;o="scatter",i=k[F(a,e,4)*k.length|0],ex<1&&(t.globalAlpha=ex)}else{let t=(s-W)/Math.max(.001,1-W),r=Math.round(t*(en-1)+(F(a,e,1)-.5)*1.6);if(eU>0){let t=3*e_+F(a,e,5);t-Math.floor(t)<eU&&(r=F(a,e,6+Math.floor(t)%3)*en|0)}if(i=ei[r<0?0:r>=en?en-1:r],s>=ey&&eA(n,s)>=eS)o="inv";else if(t<.12){if(F(a,e,8)>t/.12)continue;o="bare"}else o="tile",u=(u=1+Math.floor((t-.12)/.88*6+(F(a,e,10)-.5)*3))<1?1:u>6?6:u,K>0&&F(a,e,2)<K&&(c=.62>F(a,e,9)?1:2)}if(eC)t.drawImage(function(e,t,r,a,o){let i=`${r}|${a}|${o}|${t}`,n=L.get(i);if(n)return n;(n=document.createElement("canvas")).width=Math.ceil(e.pitchX),n.height=Math.ceil(e.pitchY);let l=n.getContext("2d");return l&&V(l,e,0,0,t,r,a,o,e.tint),L.set(i,n),n}(ea,i,o,u,c),l,r);else{let e=eu?[eu[3*n],eu[3*n+1],eu[3*n+2]]:ee;eE?(t.save(),t.beginPath(),t.rect(l,r,Math.ceil(h),Math.ceil(p)),t.clip(),V(t,ea,l,r,i,o,u,c,e),t.restore()):V(t,ea,l,r,i,o,u,c,e)}"scatter"===o&&ex<1&&(t.globalAlpha=1)}}t.restore()},blueprint:O.renderBlueprint,topography:G.renderTopography,prism:W.renderPrism,marble:N.renderMarble,dreamdust:j.renderDreamdust,lightwind:H.renderLightwind,forensics:Y.renderForensics,forms:n.renderFormHalftone,halftone:l.renderHalftone,glitch:u.renderGlitch,datamosh:c.renderDatamosh,ukiyoe:f.renderUkiyoe,molten:m.renderMolten,vitrine:d.renderVitrine,starburst:h.renderStarburst,warpbloom:p.renderWarpbloom,lofi:v.renderLofi,retrostitch:g.renderRetroStitch,frostedglass:K.renderFrostedGlass,motionblur:K.renderMotionBlur,rgbsplit:K.renderRgbSplit,duotone:K.renderDuotone,edgeglow:K.renderEdgeGlow,posterize:K.renderPosterize,scanline:K.renderScanline,crosshatch:K.renderCrosshatch,neongrid:K.renderNeonGrid,ledmatrix:K.renderLedMatrix,thermal:K.renderThermal,glassorb:K.renderGlassOrb,beacon:K.renderBeacon,emboss:K.renderEmboss,halftonecmyk:J.renderPaperHalftone,lens:function(e,t,r,a,o,i=1){if(!e.source)return;if(!function(){if(es)return!1;if(eo&&!eo.isContextLost())return(0,Q.touchGL)(ec,em),!0;if(eo&&em(),"u"<typeof document)return!1;try{(ea=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),em()}),(0,Q.touchGL)(ec,em);let e=ea.getContext("webgl2",{alpha:!0,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return es=!0,!1;let t=ef(e,e.VERTEX_SHADER,et),r=ef(e,e.FRAGMENT_SHADER,ee);if(!t||!r)return es=!0,!1;let a=e.createProgram();if(e.attachShader(a,t),e.attachShader(a,r),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))return console.error("paperLens link:",e.getProgramInfoLog(a)),es=!0,!1;for(let t of er)eu[t]=e.getUniformLocation(a,t);let o=e.createVertexArray();e.bindVertexArray(o);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),en=n,el=a,eo=e,ei=o,!0}catch(e){return console.error("paperLens init:",e),es=!0,!1}}())return void t.drawImage((0,A.effectFrame)(e),0,0,r,a);let n=eo;(ea.width!==r||ea.height!==a)&&(ea.width=r,ea.height=a),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,en),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);try{(0,T.uploadSourceTex)(n,en,e,(0,A.effectFrame)(e))}catch{return}n.viewport(0,0,r,a),n.useProgram(el),n.bindVertexArray(ei),n.clearColor(1,1,1,0),n.clear(n.COLOR_BUFFER_BIT),n.uniform2f(eu.u_resolution,r,a),n.uniform1f(eu.u_pixelRatio,1),n.uniform1f(eu.u_originX,.5),n.uniform1f(eu.u_originY,.5),n.uniform1f(eu.u_worldWidth,0),n.uniform1f(eu.u_worldHeight,0),n.uniform1f(eu.u_fit,1),n.uniform1f(eu.u_scale,ed(e,"lensdScale",1)),n.uniform1f(eu.u_rotation,0),n.uniform1f(eu.u_offsetX,0),n.uniform1f(eu.u_offsetY,0);let{amt:l,p:s}=(0,y.motionClock)(e,o),u=2*Math.PI,c=l>0?1+.35*l*Math.sin(u*s*2):1;n.uniform1i(eu.u_image,0),n.uniform1f(eu.u_imageAspectRatio,r/a),n.uniform1f(eu.u_spread,ed(e,"lensdSpread",.6)*c),n.uniform1f(eu.u_bias,ed(e,"lensdBias",1)),n.uniform1f(eu.u_angle,ed(e,"lensdAngle",0)+(l>0?360*s:0)),n.uniform1f(eu.u_perspective,ed(e,"lensdPerspective",.1)),n.uniform1f(eu.u_count,Math.round(ed(e,"lensdCount",35))),n.uniform1f(eu.u_dispersion,ed(e,"lensdDispersion",1)),n.uniform1f(eu.u_dispersionShift,ed(e,"lensdDispShift",0)),n.uniform1f(eu.u_dispersionColor,ed(e,"lensdDispColor",.6)+(l>0?s:0)),n.uniform1f(eu.u_focusCenter,ed(e,"lensdFocusCenter",.8)),n.uniform1f(eu.u_focusEdges,ed(e,"lensdFocusEdges",1)),n.uniform1f(eu.u_swirl,ed(e,"lensdSwirl",1)),n.uniform1f(eu.u_noise,ed(e,"lensdNoise",0)),n.uniform1f(eu.u_noiseFrequency,ed(e,"lensdNoiseFreq",.25)),n.uniform1f(eu.u_noiseOffset,ed(e,"lensdNoiseOffset",0)),n.uniform1f(eu.u_lensBulge,ed(e,"lensdBulge",-1)),n.uniform1f(eu.u_lensCircle,ed(e,"lensdCircle",0)),n.uniform1f(eu.u_grainMixer,ed(e,"lensdGrainMix",0)),n.uniform1f(eu.u_grainOverlay,ed(e,"lensdGrainOverlay",0)),n.uniform1f(eu.u_imageX,ed(e,"lensdImageX",0)),n.uniform1f(eu.u_imageY,ed(e,"lensdImageY",0)),n.drawArrays(n.TRIANGLES,0,3),t.save(),t.fillStyle="#ffffff",t.fillRect(0,0,r,a),t.drawImage(ea,0,0,r,a),t.restore()},flutedglass:eh.renderPaperFluted,smudge:ep.renderSmudge,crystallize:K.renderCrystallize,mezzotint:K.renderMezzotint,pointillize:K.renderPointillize,pinch:K.renderDistort,spherize:K.renderDistort,twirl:K.renderDistort,ripple:K.renderDistort,zigzag:K.renderDistort,polar:K.renderDistort,shear:K.renderDistort,pixelsort:K.renderPixelSort,oilpaint:K.renderOilPaint,lowpoly:K.renderLowPoly,comic:K.renderComic,sketch:K.renderSketch,watercolor:K.renderWatercolor,chrome:K.renderChrome,hexmosaic:K.renderHexMosaic,stainedglass:K.renderStainedGlass,anaglyph:K.renderAnaglyph,droste:K.renderDroste,tiltshift:K.renderTiltShift,thinfilm:K.renderThinFilm,truchet:K.renderTruchet,isoextrude:K.renderIsoExtrude,cutout:function(e,t,r,a,o,i=1){let n=(0,A.effectFrame)(e)??e.source;if(!n){e.source&&t.drawImage(e.source,0,0,r,a);return}eg||(ex=(eg=document.createElement("canvas")).getContext("2d",{willReadFrequently:!0})),eb||(e_=(eb=document.createElement("canvas")).getContext("2d",{willReadFrequently:!0})),(eg.width!==r||eg.height!==a)&&(eg.width=r,eg.height=a,eb.width=r,eb.height=a);let l=e.coThreshold??45,s=e.coBlur??40,u=String(e.coStyle??"smooth"),c=e.coOutline??30,f=e.coFeather??20,m=!!e.coInvertMask,[d,h,p]=ev(String(e.coColor??"#ffffff")),[v,g,x]=ev(String(e.coBg??"#111318")),{amt:b,p:_}=(0,y.motionClock)(e,o),w=b>0?`${(0,T.sourceTexKey)(e,n)}|${r}x${a}|${l}|${s}|${u}|${c}|${f}|${m}|${d},${h},${p}|${v},${g},${x}`:"";if(b>0&&eA&&eA.key===w)return void eM(t,eA,r,a,b,_);ex.clearRect(0,0,r,a);try{ex.drawImage(n,0,0,r,a)}catch{return}let S=ex.getImageData(0,0,r,a).data,M=Math.max(48,Math.min(340,r)),R=Math.max(1,Math.round(M*a/r)),k=new Uint8Array(M*R*3);for(let e=0;e<R;e++){let t=e*a/R|0;for(let a=0;a<M;a++){let o=a*r/M|0,i=(t*r+o)*4,n=(e*M+a)*3;k[n]=S[i],k[n+1]=S[i+1],k[n+2]=S[i+2]}}let P=0,C=0,U=0,E=0,D=e=>{P+=k[3*e],C+=k[3*e+1],U+=k[3*e+2],E++};for(let e=0;e<M;e++)D(e),D((R-1)*M+e);for(let e=0;e<R;e++)D(e*M),D(e*M+M-1);let F=P/E,B=C/E,L=U/E,I=20+l/100*230,V=new Uint8Array(M*R),z=new Int32Array(M*R),$=0,X=e=>{V[e]||Math.abs(k[3*e]-F)+Math.abs(k[3*e+1]-B)+Math.abs(k[3*e+2]-L)<I&&(V[e]=1,z[$++]=e)};for(let e=0;e<M;e++)X(e),X((R-1)*M+e);for(let e=0;e<R;e++)X(e*M),X(e*M+M-1);for(;$>0;){let e=z[--$],t=e%M,r=e/M|0;t>0&&X(e-1),t<M-1&&X(e+1),r>0&&X(e-M),r<R-1&&X(e+M)}if(m)for(let e=0;e<M*R;e++)V[e]=+!V[e];let q=new Float32Array(M*R);for(let e=0;e<M*R;e++)q[e]=1e9*!!V[e];for(let e=0;e<R;e++)for(let t=0;t<M;t++){let r=e*M+t,a=q[r];t>0&&(a=Math.min(a,q[r-1]+3)),e>0&&(a=Math.min(a,q[r-M]+3)),t>0&&e>0&&(a=Math.min(a,q[r-M-1]+4)),t<M-1&&e>0&&(a=Math.min(a,q[r-M+1]+4)),q[r]=a}for(let e=R-1;e>=0;e--)for(let t=M-1;t>=0;t--){let r=e*M+t,a=q[r];t<M-1&&(a=Math.min(a,q[r+1]+3)),e<R-1&&(a=Math.min(a,q[r+M]+3)),t<M-1&&e<R-1&&(a=Math.min(a,q[r+M+1]+4)),t>0&&e<R-1&&(a=Math.min(a,q[r+M-1]+4)),q[r]=a}let O=3+c/100*.11*M*3,G=3+f/100*.05*M*3;!function(e,t,r,a){if(e_.clearRect(0,0,r,a),e_.filter=t>.2?`blur(${t}px)`:"none",e_.drawImage(eg,0,0,r,a),e_.filter="none","smooth"===e)return;let o=e_.getImageData(0,0,r,a),i=o.data;if("dither"===e){for(let e=0;e<a;e++)for(let t=0;t<r;t++){let a=(e*r+t)*4,o=(ey[(3&e)*4+(3&t)]+.5)/16-.5;for(let e=0;e<3;e++){let t=i[a+e]/255+.5*o;i[a+e]=t<=.33?0:t<=.66?128:255}}e_.putImageData(o,0,0);return}if("ascii"===e){e_.fillStyle="rgba(10,12,16,0.5)",e_.fillRect(0,0,r,a);let e=Math.max(6,Math.round(r/120));e_.font=`${e}px ui-monospace, Menlo, Consolas, monospace`,e_.textBaseline="top";for(let t=0;t+e<=a;t+=e)for(let a=0;a+e<=r;a+=e){let o=((t+(e>>1))*r+(a+(e>>1)))*4,n=(.299*i[o]+.587*i[o+1]+.114*i[o+2])/255,l=ew[Math.min(ew.length-1,n*ew.length|0)];" "!==l&&(e_.fillStyle=`rgb(${i[o]},${i[o+1]},${i[o+2]})`,e_.fillText(l,a,t))}}}(u,s/100*22,r,a);let W=e_.getImageData(0,0,r,a).data,N=t.createImageData(r,a),j=N.data,H=(e,t)=>{let o=e*M/r-.5,i=t*R/a-.5,n=0|o,l=0|i;n<0?n=0:n>M-2&&(n=M-2),l<0?l=0:l>R-2&&(l=R-2);let s=o-n<0?0:o-n>1?1:o-n,u=i-l<0?0:i-l>1?1:i-l,c=l*M+n,f=q[c]+(q[c+1]-q[c])*s;return f+(q[c+M]+(q[c+M+1]-q[c+M])*s-f)*u},Y=b>0?new ImageData(r,a):null,K=Y?Y.data:null;for(let e=0;e<a;e++)for(let t=0;t<r;t++){let a=(e*r+t)*4,o=H(t,e),i=v,n=g,l=x;if(o<=1.5)i=W[a],n=W[a+1],l=W[a+2],K&&(K[a]=i,K[a+1]=n,K[a+2]=l,K[a+3]=255);else if(o<=O){let e=(O-o)/G;i=v+(d-v)*(e=e<0?0:e>1?1:e),n=g+(h-g)*e,l=x+(p-x)*e,K&&(K[a]=d,K[a+1]=h,K[a+2]=p,K[a+3]=255*e)}j[a]=i,j[a+1]=n,j[a+2]=l,j[a+3]=255}if(!Y)return void t.putImageData(N,0,0);let J=0,Q=0,Z=0;for(let e=0;e<a;e+=4)for(let t=0;t<r;t+=4)K[(e*r+t)*4+3]>128&&(J+=t,Q+=e,Z++);let ee=document.createElement("canvas");ee.width=r,ee.height=a,ee.getContext("2d").putImageData(Y,0,0),eM(t,eA={key:w,canvas:ee,bg:`rgb(${v},${g},${x})`,cx:Z?J/Z:r/2,cy:Z?Q/Z:a/2},r,a,b,_)},flowfield:K.renderFlowField,engraving:K.renderEngraving,gradientmap:K.renderGradientMap,warhol:K.renderWarhol,shatter:K.renderShatter,gaussianblur:K.renderGaussianBlur,radialblur:K.renderRadialBlur,...eW}),e.s([],52872)}]);