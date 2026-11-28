(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,44172,e=>{"use strict";var t=e.i(88884),a=e.i(69160),o=e.i(97219),r=e.i(24092),i=e.i(65443);let n=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,s=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uCellPx;    // screen ruling: cell pitch, px
uniform float uTexture;   // screen pattern id (0 = size-varying dots, >0 = threshold texture)
uniform float uShape;     // dot shape id (see formAlpha)
uniform float uAngle;     // screen angle, radians
uniform float uGamma;     // tone gamma (from htContrast)
uniform float uDensity;   // master dot-size multiplier (from coverage)
uniform float uSpread;    // 0..1 dot gain
uniform float uTime;      // animation clock (0 when static)
uniform float uAnim;      // ANIMATION DEPTH 0..1 (Animation Intensity) — the
                          // amplitude of the dot-gain ripple, 0 = no ripple
uniform float uSharp;     // 0..1 edge hardness
uniform float uIsColor;   // 1 = ink from source colour, 0 = mono ink
uniform vec3  uInk;       // mono ink colour
uniform vec3  uPaper;     // paper colour
uniform float uContrast;  // global tone pipeline contrast factor
uniform float uBright;    // global brightness, -1..1
uniform float uInvert;    // 0/1
${a.COV_GLSL}


const float TAU = 6.28318530718;
const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// Tone pipeline (same order as the other replacement engines), then invert.
vec3 srcAt(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// Cell average: 5 taps so a big cell doesn't hinge on one texel.
vec3 cellColor(vec2 cc) {
  vec2 o = vec2(uCellPx * 0.25) / uRes;
  vec2 uv = cc / uRes;
  vec3 c = srcAt(uv) * 0.4;
  c += srcAt(uv + o) * 0.15;
  c += srcAt(uv - o) * 0.15;
  c += srcAt(uv + vec2(o.x, -o.y)) * 0.15;
  c += srcAt(uv + vec2(-o.x, o.y)) * 0.15;
  return c;
}

// ── Dot SDFs, unit space (dot radius = 1). Negative inside. ──
// ids: 0 circle 1 ellipse 2 square 3 diamond 4 triangle 5 ring 6 plus 7 xmark
//      8 hexagon 9 star5 10 sparkle4 11 heart 12 petal 13 dash

float sdBox(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float sdTriangle(vec2 p) {
  const float k = 1.7320508;
  p.x = abs(p.x) - 1.0;
  p.y = p.y + 1.0 / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) * 0.5;
  p.x -= clamp(p.x, -2.0, 0.0);
  return -length(p) * sign(p.y);
}

float sdNgon(vec2 p, float n) {            // regular n-gon, apothem = 1
  float a = atan(p.x, p.y);
  float r = TAU / n;
  return cos(floor(0.5 + a / r) * r - a) * length(p) - 1.0;
}

float sdStar(vec2 p, float n, float m) {   // polar star, outer radius = 1
  float an = 3.14159265 / n;
  float en = 3.14159265 / m;
  vec2 acs = vec2(cos(an), sin(an));
  vec2 ecs = vec2(cos(en), sin(en));
  float bn = mod(atan(p.x, p.y), 2.0 * an) - an;
  p = length(p) * vec2(cos(bn), abs(sin(bn)));
  p -= acs;
  p += ecs * clamp(-dot(p, ecs), 0.0, acs.y / ecs.y);
  return length(p) * sign(p.x);
}

float sdPlus(vec2 p, float t) {
  return min(sdBox(p, vec2(1.0, t)), sdBox(p, vec2(t, 1.0)));
}

float dot2(vec2 v) { return dot(v, v); }

// Exact heart distance (lobes up, tip down, spanning roughly \xb11 in unit space).
// It has to be a real SDF like every other shape here: dotAlpha runs inside the
// 3x3 cell loop under non-uniform control flow, where screen-space derivatives
// (fwidth) are undefined and leak across cell borders — an implicit curve
// normalised that way collapses into a cell grid instead of a dot.
float sdHeart(vec2 p) {
  const float S = 0.587;                     // unit space → heart space
  vec2 q = vec2(abs(p.x), p.y) * S + vec2(0.0, 0.5518);
  float d;
  if (q.y + q.x > 1.0) {
    d = sqrt(dot2(q - vec2(0.25, 0.75))) - 0.35355339;
  } else {
    d = sqrt(min(dot2(q - vec2(0.0, 1.0)),
                 dot2(q - 0.5 * max(q.x + q.y, 0.0)))) * sign(q.x - q.y);
  }
  return d / S;
}

float sdPetal(vec2 p) {                     // 4-lobe rosette
  float r = length(p);
  float th = atan(p.y, p.x);
  float lobe = pow(abs(cos(2.0 * th)), 0.9);
  return r - mix(0.18, 1.0, lobe);
}

// Coverage of the dot shape s at unit-space point p. Sharpness folds the AA band.
float dotAlpha(vec2 p, float aa, int s) {
  float sd;
  if (s == 0)       sd = length(p) - 1.0;
  else if (s == 1)  sd = length(p * vec2(1.0, 1.55)) - 1.0;
  else if (s == 2)  sd = sdBox(p, vec2(0.88));
  else if (s == 3)  sd = (abs(p.x) + abs(p.y) - 1.0) * 0.70710678;
  else if (s == 4)  sd = sdTriangle(p * 0.9);
  else if (s == 5)  sd = abs(length(p) - 0.72) - 0.28;
  else if (s == 6)  sd = sdPlus(p, 0.34);
  else if (s == 7)  { float c = 0.70710678;
                      vec2 r = vec2(p.x * c - p.y * c, p.x * c + p.y * c);
                      sd = sdPlus(r, 0.3); }
  else if (s == 8)  sd = sdNgon(p, 6.0) * 0.86;
  else if (s == 9)  sd = sdStar(p, 5.0, 2.4);
  else if (s == 10) sd = sdStar(p, 4.0, 2.0);
  else if (s == 11) sd = sdHeart(p);
  else if (s == 12) sd = sdPetal(p);
  else              sd = sdBox(p, vec2(1.0, 0.34));   // dash / line screen
  return 1.0 - smoothstep(-aa, aa, sd);
}

// Area compensation so each shape reproduces the same tone as the round dot.
float shapeComp(int s) {
  if (s == 1)  return 1.12;  // ellipse
  if (s == 2)  return 0.92;  // square
  if (s == 3)  return 1.14;  // diamond
  if (s == 4)  return 1.28;  // triangle
  if (s == 5)  return 1.35;  // ring
  if (s == 6)  return 1.2;   // plus
  if (s == 7)  return 1.2;   // x
  if (s == 8)  return 0.92;  // hexagon
  if (s == 9)  return 1.34;  // star
  if (s == 10) return 1.4;   // sparkle
  if (s == 11) return 1.10;  // heart
  if (s == 12) return 1.24;  // petal
  if (s == 13) return 1.1;   // dash
  return 1.0;                // circle
}

// -- Texture screens (ids 1+). Ordered-dither threshold in grid space: a cell's
// ink coverage cov is compared against this pattern threshold, so tone drives
// how much of the pattern inks (dark → pattern welds to solid, light → sparse).
// g = point in grid space, C = cell pitch.
//   1 checker 2 stripesV 3 stripesH 4 diagonal 5 crosshatch 6 grid
//   7 brick   8 triangle 9 dash     10 rings    11 plus
float patternThr(vec2 g, float C, int t) {
  vec2 lf = fract(g / C) - 0.5;               // local cell coord, [-0.5,0.5]
  float par = mod(floor(g.x / C) + floor(g.y / C), 2.0);
  if (t == 1) {                                // checker
    float box = max(abs(lf.x), abs(lf.y)) * 2.0;
    return par < 0.5 ? box : 1.0 - box;
  } else if (t == 2) {                         // vertical stripes
    return abs(lf.x) * 2.0;
  } else if (t == 3) {                         // horizontal stripes
    return abs(lf.y) * 2.0;
  } else if (t == 4) {                         // diagonal stripes
    return abs(fract((g.x + g.y) / C) - 0.5) * 2.0;
  } else if (t == 5) {                         // crosshatch
    float a = abs(fract((g.x + g.y) / C) - 0.5) * 2.0;
    float b = abs(fract((g.x - g.y) / C) - 0.5) * 2.0;
    return min(a, b);
  } else if (t == 6) {                         // grid (inks the cell borders)
    return 1.0 - max(abs(lf.x), abs(lf.y)) * 2.0;
  } else if (t == 7) {                         // brick (row-offset grid)
    float ox = mod(floor(g.y / C), 2.0) * 0.5;
    float bx = fract(g.x / C + ox) - 0.5;
    return 1.0 - max(abs(bx), abs(lf.y)) * 2.0;
  } else if (t == 8) {                         // triangle tiling
    return clamp(sdTriangle(lf * 1.7) * 0.7 + 0.5, 0.0, 1.0);
  } else if (t == 9) {                         // dashes
    float bar = abs(lf.y) * 2.6;
    float gap = abs(fract(g.x / C) - 0.5) * 2.0 - 0.35;
    return max(bar, gap);
  } else if (t == 10) {                        // concentric rings
    return abs(fract(length(lf) * 2.0 * 2.0) - 0.5) * 2.0;
  } else if (t == 11) {                        // plus grid
    return clamp(sdPlus(lf * 2.0, 0.34) * 0.9 + 0.5, 0.0, 1.0);
  }
  return length(lf) * 2.0;                     // fallback: round dots
}

// ── DOT-GAIN RIPPLE ── a wave of extra ink coverage travels outward from the
// sheet centre: dots fatten (that band darkens/blooms) then thin back, so the
// print breathes in tone. Signed, so highlights briefly drop to bare paper on
// the thin phase. Added straight into each cell's coverage, so it rides the
// halftone's own "size = tone" law — a size wave reads as a tone wave.
float dotGainWave(vec2 cc) {
  // uAnim is the wave's DEPTH, not a switch: the ripple is a signed excursion
  // added to each cell's coverage, so scaling it is exactly what Animation
  // Intensity means here. At 0 every cell prints its still tone.
  if (uAnim <= 0.0) return 0.0;
  vec2 ctr = uRes * 0.5;
  float dl = distance(cc, ctr) / (min(uRes.x, uRes.y) * 0.5);
  return uAnim * 0.14 * sin(uTime * TAU - dl * 6.0);
}

// COVERAGE = fewer dots printed. Halftone is a cell-grid engine, so the gate
// decides WHOLE CELLS (see the cell-grid notes in coverage.ts): a covered cell
// prints paper + its full-size dot, an uncovered one shows the bare source,
// and the print's edge follows the screen grid — never a soft pixel blob that
// slices dots in half. A small stable per-cell jitter breaks ties inside flat
// regions so equal cells don't all flip at once.
float covHash(vec2 cell) {
  return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}
float cellCovGate(vec2 cell, vec2 cc, float lum) {
  if (uCovT < -1.0) return 1.0;
  float l = clamp(lum + (covHash(cell) - 0.5) * 0.16, 0.0, 1.0);
  return step(0.5, srcCovGate(clamp(cc / uRes, 0.0, 1.0), l));
}
// Substrate stage (uCovSub, see covStages in coverage.ts): the dots are the
// marks and print first — by the slider's midpoint they are on every cell —
// and only then does the PAPER come up behind them. Not a per-cell gate: a
// gated cell is 100% paper, which is a white tile against untouched photo and
// reads as the page arriving before the print.

void main() {
  vec2 px = vUV * uRes;
  int shape = int(uShape + 0.5);
  int tex = int(uTexture + 0.5);
  float comp = shapeComp(shape);

  // Paper plate — the dots print onto this. A whisper of the toned source keeps
  // large flats from banding, without breaking the two-tone read.
  vec3 ghost = srcAt(vUV);
  vec3 srcPix = ghost;
  if (uIsColor < 0.5) ghost = vec3(dot(ghost, LUMA));
  vec3 paper = uPaper * (0.97 + 0.03 * ghost);

  // Screen angle: rotate the sampling/dot GRID about the canvas centre while
  // the source image stays upright — the classic rotated halftone screen.
  vec2 center = uRes * 0.5;
  float ac = cos(uAngle), as = sin(uAngle);
  mat2 R    = mat2(ac,  as, -as, ac);   // screen → grid
  mat2 Rinv = mat2(ac, -as,  as, ac);   // grid → screen
  vec2 gpx = R * (px - center) + center;

  // ── Texture screens: single-cell ordered-dither threshold (no size-varying
  // dot loop). Cheaper and covers checker / stripes / grid / hatch / etc.
  if (tex > 0) {
    vec2 cellC = (floor(gpx / uCellPx) + 0.5) * uCellPx;      // cell centre, grid
    vec2 cc = Rinv * (cellC - center) + center;                // ... in screen
    vec3 c = cellColor(cc);
    float lum = dot(c, LUMA);
    float gCov = cellCovGate(floor(gpx / uCellPx), cc, lum);
    float cov = clamp(pow(1.0 - lum, uGamma) * uDensity + uSpread + dotGainWave(cc), 0.0, 1.0);

    float thr = patternThr(gpx, uCellPx, tex);
    float aa = mix(0.16, 0.02, uSharp);                        // sharpness → edge
    float a = 1.0 - smoothstep(cov - aa, cov + aa, thr);

    vec3 ink = uIsColor > 0.5
      ? clamp(mix(vec3(lum), c, 1.25), 0.0, 1.0) * (0.5 + 0.5 * smoothstep(0.0, 0.9, lum))
      : uInk;
    outColor = vec4(mix(mix(srcPix, paper, uCovSub), ink, a * gCov), 1.0);
    return;
  }

  // AA band in unit space: crisper as sharpness rises.
  float aaBase = mix(2.4, 0.7, uSharp);

  float bestA = 0.0;
  vec3 bestInk = uInk;

  // 3\xd73 neighbourhood so fat shadow dots spill past their cell and merge into
  // solid ink (the shadow-fill that makes a halftone read as continuous tone).
  vec2 baseCell = floor(gpx / uCellPx);

  // This pixel's own cell decides paper vs. bare source (substrate stage) and
  // clips ink spilling in from a covered neighbour (marks stage); each
  // candidate dot is gated by ITS cell below, so an uncovered neighbour
  // contributes no spill either way.
  float gCov = 1.0;
  if (uCovT > -1.0) {
    vec2 gcc0 = (baseCell + 0.5) * uCellPx;
    vec2 cc0 = Rinv * (gcc0 - center) + center;
    gCov = cellCovGate(baseCell, cc0, dot(cellColor(cc0), LUMA));
  }

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = baseCell + vec2(float(i), float(j));
      vec2 gcc = (cell + 0.5) * uCellPx;               // cell centre, grid space
      vec2 cc = Rinv * (gcc - center) + center;         // ... in screen space
      if (cc.x < -uCellPx || cc.y < -uCellPx ||
          cc.x > uRes.x + uCellPx || cc.y > uRes.y + uCellPx) continue;

      vec3 c = cellColor(cc);
      float lum = dot(c, LUMA);
      if (cellCovGate(cell, cc, lum) < 0.5) continue;

      // Ink coverage = darkness, shaped by gamma / density / dot gain, plus the
      // travelling dot-gain ripple when animated.
      float cov = pow(1.0 - lum, uGamma) * uDensity + uSpread + dotGainWave(cc);
      cov = clamp(cov, 0.0, 1.0);
      if (cov < 0.004) continue;

      // Area-linear: dot area ∝ coverage → radius ∝ sqrt(coverage). fill > 1 so
      // full coverage overruns the cell and the shadow dots weld together.
      float r = sqrt(cov) * 0.5 * uCellPx * 1.32 * comp;
      if (r < 0.35) continue;

      vec2 q = (gpx - gcc) / r;
      float a = dotAlpha(q, aaBase / r, shape);
      if (a <= bestA) continue;

      // Mono → fixed ink. Colour → ink pulled from the source, floor-lifted so
      // shadow dots stay saturated instead of muddy.
      vec3 ink = uIsColor > 0.5
        ? clamp(mix(vec3(lum), c, 1.25), 0.0, 1.0) * (0.5 + 0.5 * smoothstep(0.0, 0.9, lum))
        : uInk;
      bestA = a;
      bestInk = ink;
    }
  }

  outColor = vec4(mix(mix(srcPix, paper, uCovSub), bestInk, bestA * gCov), 1.0);
}`,l=!1,c=null,u=null,h=null,f=null,d=null,m={},p=["uSrc","uRes","uCellPx","uTexture","uShape","uAngle","uGamma","uDensity","uSpread","uTime","uAnim","uSharp","uIsColor","uInk","uPaper","uContrast","uBright","uInvert","uCovC","uCovP","uCovT","uCovSub"],g={dots:0,checker:1,stripesV:2,stripesH:3,diagonal:4,crosshatch:5,grid:6,brick:7,triangle:8,dash:9,rings:10,plus:11},v={circle:0,ellipse:1,square:2,diamond:3,triangle:4,ring:5,plus:6,xmark:7,hexagon:8,star5:9,sparkle4:10,heart:11,petal:12,dash:13};function x(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("halftone shader:",e.getShaderInfoLog(o)),null)}let b="halftone";function w(){(0,o.releaseContext)(u),(0,o.forgetGL)(b),l=!1,c=null,u=null,h=null,f=null,d=null}function y(e,t){let a=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!a)return t;let o=parseInt(a[1],16);return[(o>>16&255)/255,(o>>8&255)/255,(255&o)/255]}function T(e){return Math.max(0,Math.min(1,e))}e.s(["renderHalftone",0,function(e,A,E,R,S,_=1){if(!e.source)return;if(!function(){if(l)return!1;if(u&&!u.isContextLost())return(0,o.touchGL)(b,w),!0;u&&w();try{(c=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),w()}),(0,o.touchGL)(b,w);let e=c.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return l=!0,!1;let t=x(e,e.VERTEX_SHADER,n),a=x(e,e.FRAGMENT_SHADER,s);if(!t||!a)return l=!0,!1;let r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.error("halftone link:",e.getProgramInfoLog(r)),l=!0,!1;for(let t of(e.useProgram(r),p))m[t]=e.getUniformLocation(r,t);let i=e.createVertexArray();e.bindVertexArray(i);let g=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),d=e.createTexture(),e.bindTexture(e.TEXTURE_2D,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),u=e,h=r,f=i,!0}catch(e){return console.error("halftone init:",e),l=!0,!1}}())return void A.drawImage((0,t.effectFrame)(e),0,0,E,R);let C=u;(c.width!==E||c.height!==R)&&(c.width=E,c.height=R),C.activeTexture(C.TEXTURE0),C.bindTexture(C.TEXTURE_2D,d),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,!0);try{(0,r.uploadSourceTex)(C,d,e,(0,t.effectFrame)(e))}catch{return}let k=Math.max(4,1.5*(e.fontSize||14)*(_||1)),P=259*(e.contrast+255)/(255*(259-e.contrast)),U=e.animated&&null!=S?S/Math.max(300,e.animSpeed||3e3):0,I=(e.htAngle??15)*Math.PI/180,M=y(e.htInk??"#141414",[.08,.08,.08]),L=y(e.htPaper??"#f4f1e8",[.957,.945,.91]);C.viewport(0,0,E,R),C.useProgram(h),C.bindVertexArray(f),C.uniform1i(m.uSrc,0),C.uniform2f(m.uRes,E,R),C.uniform1f(m.uCellPx,k),C.uniform1f(m.uTexture,g[e.htTexture||"dots"]??0),C.uniform1f(m.uShape,v[e.htShape||"circle"]??0),C.uniform1f(m.uAngle,I),C.uniform1f(m.uGamma,.55+1.6500000000000001*T((e.htContrast??50)/100)),C.uniform1f(m.uDensity,100/85);{let t=(0,a.covStagedGLUniforms)(e,E,R,!0);C.uniform2f(m.uCovC,t.c[0],t.c[1]),C.uniform4f(m.uCovP,t.p[0],t.p[1],t.p[2],t.p[3]),C.uniform1f(m.uCovT,t.t),C.uniform1f(m.uCovSub,t.sub)}C.uniform1f(m.uSpread,.6*T((e.htSpread??0)/100)),C.uniform1f(m.uTime,U),C.uniform1f(m.uAnim,(0,i.animAmount)(e,S)),C.uniform1f(m.uSharp,T((e.htSharpness??70)/100)),C.uniform1f(m.uIsColor,+((e.htColorMode??"mono")==="color")),C.uniform3f(m.uInk,M[0],M[1],M[2]),C.uniform3f(m.uPaper,L[0],L[1],L[2]),C.uniform1f(m.uContrast,P),C.uniform1f(m.uBright,e.brightness/100),C.uniform1f(m.uInvert,+!!e.invert),C.drawArrays(C.TRIANGLES,0,3),A.drawImage(c,0,0)}])},60282,e=>{"use strict";var t=e.i(88884),a=e.i(69160),o=e.i(81372),r=e.i(97219),i=e.i(65443);let n=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,s=`
uniform float uContrast;
uniform float uBright;
uniform float uInvert;
vec3 srcAt(sampler2D t, vec2 uv) {
  vec3 c = texture(t, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}`,l=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uTime;
uniform float uAnimated;   // ANIMATION DEPTH 0..1 (Animation Intensity): how far
                           // the break/heal cycle is allowed to swing away from
                           // the still frame's full corruption. 0 = the still.
uniform float uCoverage;   // 0..1 band height (this engine's own control)
uniform float uCov;        // 0..1 MASTER Coverage: how much corruption happens
uniform float uPosition;   // 0..1 band vertical center
uniform float uDisplace;   // 0..1 slice tear
uniform float uSplit;      // 0..1 rgb aberration
uniform float uBlocks;     // 0..1 macroblock datamosh corruption

uniform float uSpectrum;   // 0..1 rainbow injection
uniform float uNoise;      // 0..1 digital grain
uniform float uDesat;      // 0..1 base desaturation
uniform float uSeed;       // layout seed
uniform sampler2D uSubject; // r = subject mask (1 inside object, 0 backdrop)
uniform float uConfine;    // 0..1 clamp corruption onto the subject
${s}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 hsv2rgb(vec3 c) {
  vec3 p = abs(fract(c.xxx + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0);
  return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}

void main() {
  vec2 uv = vUV;

  // ── Animation: "Loss of Sync" ──
  // ONE fixed-position cycle per animSpeed: a clean NORMAL frame, then a small
  // corruption grows in, horizontal data blocks tear + FREEZE at the peak while
  // the RGB channels pull apart, then the image RECONSTRUCTS back to clean and
  // holds — a corrupted GPU frame coming apart and healing. The band corrupts
  // IN PLACE; it never rolls or drifts around. Static (animation off) shows the
  // full effect (corr = 1).
  float corr = 1.0;   // corruption strength this frame (0 = clean, 1 = full break)
  float peak = 0.0;   // 1 only through the violent middle of the cycle
  float churn = 0.0;  // layout reseed steps (only while corrupting)
  if (uAnimated > 0.0) {
    float p = fract(uTime);                        // cycle progress, one per animSpeed
    float up = smoothstep(0.12, 0.42, p);          // small corruption grows in
    float down = 1.0 - smoothstep(0.60, 0.86, p);  // reconstruct back to clean
    corr = min(up, down);                          // trapezoid: clean → break → clean
    peak = smoothstep(0.38, 0.48, p) * (1.0 - smoothstep(0.64, 0.72, p));
    // Unstable flicker at the peak so the break stutters instead of swelling.
    // Both reseed clocks below run on the cycle phase p, not on uTime, so every
    // cycle replays the same stutter and a GIF of whole cycles loops without a
    // jump. Cycle 0 is unchanged (p = uTime there).
    float flick = 0.65 + 0.35 * step(0.5, hash11(floor(p * 22.0) + uSeed));
    corr *= mix(1.0, flick, peak);
    // DEPTH. The still frame is FULL corruption (corr 1); the animation is the
    // swing down to clean and back. So the intensity is how deep that swing
    // cuts — at 0 corr pins to 1 and the break sits exactly where the paused
    // frame has it, at 1 the band heals all the way to clean.
    corr = mix(1.0, corr, uAnimated);
    peak *= uAnimated;
    churn = floor(p * 14.0 * uAnimated) * step(0.02, corr);
  }
  float seed = uSeed + churn;
  float center = uPosition;                         // FIXED — no drift, corrupts in place

  // Per-effect amounts scale with the cycle (identity when static: corr = 1).
  float dsp = uDisplace * corr;
  float spl = uSplit * (0.35 + 0.65 * corr);        // channels separate at the peak
  float spc = uSpectrum * corr;
  float nz  = uNoise * (0.4 + 0.6 * corr);

  // ── Glitch field: a ragged horizontal band + scattered corrupt blocks ──
  // Coverage is quartic-boosted at the top of its range: the low/mid half keeps
  // the tight band look, the last third opens up past full-frame height (the
  // band needs 2.0 to cover the image from any Position) so Coverage = 100
  // corrupts the ENTIRE frame, not a strip.
  float cov = clamp(uCoverage, 0.0, 1.0);
  float cov4 = cov * cov * cov * cov;
  float bandH = 0.04 + cov * 0.55 + cov4 * 1.75;
  float dBand = abs(uv.y - center);
  float band = 1.0 - smoothstep(bandH * 0.5 - 0.015, bandH * 0.5 + 0.03, dBand);
  // Full-coverage blend: raggedness and subject confinement both punch holes in
  // the field, so they dissolve as Coverage approaches 100 → solid full-frame.
  float full = smoothstep(0.72, 1.0, cov);
  // Ragged sliced edges: some rows extend, some cut short.
  float rowN = floor(uv.y * 90.0);
  float rag = 0.55 + 0.45 * step(0.25, hash11(rowN * 1.7 + seed));
  band *= mix(rag, 1.0, full);

  // ── Subject confinement: clamp the corruption onto the detected object so it
  // stops leaking onto the (flat) backdrop. uConfine=0 keeps the full band. ──
  float subj = texture(uSubject, uv).r;
  band *= mix(1.0, subj, uConfine * (1.0 - full));

  // Master Coverage closes the corruption field itself (the band never goes to
  // zero height on its own), so everything gated on it — tears, frozen strips,
  // block corruption, spectral streaks, scanline darkening — retreats with it.
  float field = clamp(band, 0.0, 1.0) * uCov;

  // ── Per-slice horizontal tearing ──
  float sliceH = mix(46.0, 7.0, uDisplace);
  float slice = floor(uv.y * uRes.y / sliceH);
  float isActive = step(0.55, hash11(slice * 1.13 + seed * 0.7));
  float dx = (hash11(slice * 2.31 + seed) - 0.5) * dsp * 0.22 * field * isActive;

  vec2 suv = uv + vec2(dx, 0.0);

  // Some active slices FREEZE: they repeat their top row (a stuck data strip)
  // instead of live content — the frozen-scanline hang of a desynced frame.
  // Gated by the cycle so freezing only happens while corrupting.
  float frozen = step(0.72, hash11(slice * 3.7 + seed)) * step(0.35, corr) * field;
  float sliceTopY = slice * sliceH / uRes.y;
  suv.y = mix(suv.y, sliceTopY, frozen);

  // ── Macroblocks: rectangular datamosh corruption inside the band. Each cell
  // of a coarse grid is hashed; "active" cells rip their sampled content
  // sideways (hard-edged, no AA → crisp blocks) and get flagged for a colour
  // corruption pass below. This is the signature of the reference look: chunky
  // channel-swapped / spectral rectangles sliced across the face.
  vec2 guv = suv;
  float blkCorrupt = 0.0;      // 1 = block flagged for colour corruption
  float blkR = 0.0;            // per-block hash (drives its corruption flavour)
  if (uBlocks > 0.001) {
    // Non-square cells (wider than tall) → tear-shaped blocks. Denser as uBlocks↑.
    float bw = mix(0.24, 0.05, uBlocks);
    float bh = mix(0.14, 0.032, uBlocks);
    vec2 bcell = floor(vec2(uv.x / bw, (uv.y - center) / bh));
    blkR = hash21(bcell + seed * 3.37);
    // Activation scales with the cycle: blocks vanish on the clean frame and
    // pop back (reseeded → different layout) as corruption returns.
    float isActiveBlock = step(1.0 - uBlocks * 0.7 * corr, blkR) * step(0.12, band);
    // Datamosh: displace the block's sample by a hashed vector (mostly sideways).
    float shx = (hash11(blkR * 11.3) - 0.5) * 0.30 * uBlocks;
    float shy = (hash11(blkR * 17.1) - 0.5) * 0.06 * uBlocks;
    guv += vec2(shx, shy) * isActiveBlock;
    blkCorrupt = isActiveBlock * step(0.45, hash11(blkR * 5.0));
  }

  // ── RGB channel split (samples the block-displaced UV) ──
  float ab = spl * 0.02 * field + spl * 0.003;
  vec3 c;
  c.r = srcAt(uSrc, guv + vec2(ab, 0.0)).r;
  c.g = srcAt(uSrc, guv).g;
  c.b = srcAt(uSrc, guv - vec2(ab, 0.0)).b;

  // ── Base: desaturate the whole frame, keep more color inside the field ──
  float lum = dot(c, LUMA);
  vec3 gray = vec3(lum);
  vec3 col = mix(c, gray, uDesat * (1.0 - field * 0.7));

  // ── Macroblock colour corruption: flagged blocks get a hard channel rotate +
  // posterize (flat datamosh block), and a fraction are flooded with a solid
  // spectral colour. Crisp, high-chroma rectangles — the reference's core.
  if (blkCorrupt > 0.5) {
    vec3 sw = (hash11(blkR * 9.0) > 0.5) ? col.gbr : col.brg;   // channel rotate
    vec3 q = floor(sw * 5.0) / 5.0 + 0.05;                       // posterize → flat
    vec3 inj = hsv2rgb(vec3(fract(blkR * 2.3 + seed * 0.11), 0.9, 0.55 + 0.45 * lum));
    q = mix(q, inj, step(0.68, hash11(blkR * 4.0)));             // some → solid colour
    col = mix(col, q, 0.85);
  }

  // ── Spectrum: rainbow streaks inside the band (hue varies with x) ──
  float specHue = fract(uv.x * 3.0 + seed * 0.17);
  vec3 spec = hsv2rgb(vec3(specHue, 0.85, 1.0));
  float specAmt = spc * band * step(0.8, hash11(rowN * 3.1 + seed));
  col = mix(col, spec * (0.5 + 0.5 * lum + 0.3), specAmt);

  // ── Fine digital noise (heavier inside the field) ──
  if (uNoise > 0.001) {
    float n = hash21(vUV * uRes + vec2(fract(seed) * 137.0, fract(seed * 0.7) * 79.0));
    col += (n - 0.5) * nz * 0.25 * (0.3 + 0.7 * field);
  }

  // Subtle digital scanline darkening inside the band.
  col *= 1.0 - 0.12 * field * step(0.5, fract(uv.y * uRes.y * 0.5));

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,c=!1,u=null,h=null,f=null,d=null,m=null,p=null,g={};function v(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("glitch shader:",e.getShaderInfoLog(o)),null)}let x="glitch";function b(){(0,r.releaseContext)(h),(0,r.forgetGL)(x),c=!1,u=null,h=null,f=null,d=null,m=null,p=null}e.s(["renderGlitch",0,function(e,s,w,y,T,A=1){if(!e.source)return;if(!function(){if(c)return!1;if(h&&!h.isContextLost())return(0,r.touchGL)(x,b),!0;h&&b();try{(u=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),b()}),(0,r.touchGL)(x,b);let e=u.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return c=!0,!1;let t=v(e,e.VERTEX_SHADER,n),a=v(e,e.FRAGMENT_SHADER,l);if(!t||!a)return c=!0,!1;let o=e.createProgram();if(e.attachShader(o,t),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return console.error("glitch link:",e.getProgramInfoLog(o)),c=!0,!1;for(let t of["uSrc","uRes","uTime","uAnimated","uCoverage","uPosition","uDisplace","uSplit","uBlocks","uSpectrum","uNoise","uDesat","uSeed","uCov","uContrast","uBright","uInvert","uSubject","uConfine"])g[t]=e.getUniformLocation(o,t);let i=e.createVertexArray();e.bindVertexArray(i);let s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let w=e.createTexture();e.bindTexture(e.TEXTURE_2D,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let y=e.createTexture();return e.bindTexture(e.TEXTURE_2D,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),d=w,m=y,p=o,h=e,f=i,!0}catch(e){return console.error("glitch init:",e),c=!0,!1}}())return void s.drawImage((0,t.effectFrame)(e),0,0,w,y);let E=h;(u.width!==w||u.height!==y)&&(u.width=w,u.height=y),E.activeTexture(E.TEXTURE0),E.bindTexture(E.TEXTURE_2D,d),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,!0);try{E.texImage2D(E.TEXTURE_2D,0,E.RGBA,E.RGBA,E.UNSIGNED_BYTE,(0,t.effectFrame)(e))}catch{return}let R=(0,o.buildSubjectMask)(e.source);E.activeTexture(E.TEXTURE1),E.bindTexture(E.TEXTURE_2D,m),R?(E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,!0),E.texImage2D(E.TEXTURE_2D,0,E.RGBA,R.w,R.h,0,E.RGBA,E.UNSIGNED_BYTE,R.data)):E.texImage2D(E.TEXTURE_2D,0,E.RGBA,1,1,0,E.RGBA,E.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));let S=259*(e.contrast+255)/(255*(259-e.contrast)),_=e.animated&&null!=T?T/Math.max(300,e.animSpeed||3e3):0;E.bindVertexArray(f),E.bindFramebuffer(E.FRAMEBUFFER,null),E.viewport(0,0,w,y),E.useProgram(p),E.uniform1i(g.uSrc,0),E.uniform2f(g.uRes,w,y),E.uniform1f(g.uTime,_),E.uniform1f(g.uAnimated,(0,i.animAmount)(e,T));let C=(0,a.coverageAmount)(e);E.uniform1f(g.uCoverage,(e.glitchCoverage??35)/100),E.uniform1f(g.uCov,C),E.uniform1f(g.uPosition,(e.glitchPosition??30)/100),E.uniform1f(g.uDisplace,(e.glitchDisplace??55)/100*C),E.uniform1f(g.uSplit,(e.glitchSplit??60)/100*C),E.uniform1f(g.uBlocks,(e.glitchBlocks??55)/100*C),E.uniform1f(g.uSpectrum,(e.glitchSpectrum??70)/100*C),E.uniform1f(g.uNoise,(e.glitchNoise??20)/100*C),E.uniform1f(g.uDesat,(e.glitchDesat??85)/100*C),E.uniform1i(g.uSubject,1),E.uniform1f(g.uConfine,+!!R),E.uniform1f(g.uSeed,(e.glitchSeed??3)*1.7),E.uniform1f(g.uContrast,S),E.uniform1f(g.uBright,e.brightness/100+.25*C),E.uniform1f(g.uInvert,+!!e.invert),E.drawArrays(E.TRIANGLES,0,3),s.drawImage(u,0,0)}])},67731,e=>{"use strict";var t=e.i(88884),a=e.i(69160),o=e.i(97219),r=e.i(38848),i=e.i(24092),n=e.i(65443);let s=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,l=`
uniform float uContrast;
uniform float uBright;
uniform float uInvert;

// Soft shoulder above k, asymptotic to 1.0, slope-continuous at the knee.
vec3 shoulder(vec3 x, float k) {
  vec3 s = k + (1.0 - k) * (1.0 - exp(-max(x - k, 0.0) / (1.0 - k)));
  return mix(x, s, step(vec3(k), x));
}

vec3 srcAt(sampler2D t, vec2 uv) {
  vec3 c = texture(t, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  // The tube DRIVES rather than clips. A hard clamp here is what made
  // brightness/contrast blow the picture out of the frame: once whole regions
  // pin at 1.0 they lose all tonal separation, every phosphor cell grows to
  // maximum, and the image collapses into a flat lit grid with no subject in it.
  // A soft shoulder (and its mirrored toe) keeps overdriven highlights and
  // crushed shadows separated, so the picture stays legible at any drive.
  c = shoulder(c, 0.75);
  c = 1.0 - shoulder(1.0 - c, 0.75);
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}`,c=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uPitch;    // phosphor pitch, device px
uniform float uMaskKind; // 0 grille | 1 slot | 2 dots
uniform float uPalette;  // 0 phosphor | 1 amber | 2 ice | 3 magenta | 4 vapor | 5 rgb
uniform float uHue;      // hue rotation, radians (duotones only)
uniform float uScan;     // 0..1 scanline darkness
uniform float uNoise;    // 0..1 — drives sync jitter here
uniform float uTime;
uniform float uAnimated;
uniform float uBeam;     // electron-beam draw front, 0..1 along uBeamDir
uniform float uBeamAmt;  // Animation Intensity 0..1 — how hard the beam draws
uniform vec2  uBeamDir;  // sweep direction, screen space y-down (see scanDir.ts)
uniform float uBeamMode; // 0 linear | 1 radial out | 2 radial in | 3 uniform
${l}
${a.COV_GLSL}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec3 hsv2rgb(vec3 c) {
  vec3 p = abs(fract(c.xxx + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0);
  return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}
vec3 rgb2hsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}

// Duotone palettes: shadow ink → highlight phosphor.
vec3 shadowInk(float id) {
  if (id < 0.5) return vec3(0.004, 0.075, 0.035); // phosphor mint
  if (id < 1.5) return vec3(0.085, 0.028, 0.0);   // amber
  if (id < 2.5) return vec3(0.0, 0.045, 0.10);    // ice
  if (id < 3.5) return vec3(0.075, 0.0, 0.09);    // magenta
  return             vec3(0.10, 0.0, 0.22);       // vapor (indigo)
}
vec3 highlight(float id) {
  if (id < 0.5) return vec3(0.55, 1.0, 0.78);     // phosphor mint
  if (id < 1.5) return vec3(1.0, 0.72, 0.24);     // amber
  if (id < 2.5) return vec3(0.62, 0.90, 1.0);     // ice
  if (id < 3.5) return vec3(1.0, 0.48, 0.88);     // magenta
  return             vec3(0.42, 1.0, 0.93);       // vapor (cyan)
}

void main() {
  vec2 px = vUV * uRes;
  float pitch = uPitch;
  float rowPitch = pitch * 1.3;
  // COVERAGE = HOW MUCH TUBE — now an in/out gate on the pixel (see
  // coverage.ts): inside the covered region the FULL tube (mask, scanlines,
  // grade, duty compensation), outside it the untouched tone-piped source.
  // Never a translucent crossfade of the whole screen.
  vec3 plainC = srcAt(uSrc, vUV);
  float cov = srcCovGate(vUV, dot(plainC, LUMA));

  // Per-scanline horizontal sync jitter (signal moves, mask stays put).
  float scanRow = floor(px.y / rowPitch);
  float jx = 0.0;
  // uAnimated is the ANIMATION DEPTH (0..1), not a switch: the jitter is a
  // signed excursion around a clean row, so scaling it lands on the still tube
  // at 0, and the reseed rate rides the same amount (a hash field has no
  // partial amplitude of its own).
  if (uAnimated > 0.0 && uNoise > 0.001) {
    // Cycle phase, not wall time: every cycle replays the same jitter, so an
    // export of whole cycles loops without a jump. Cycle 0 is unchanged.
    float tt = floor(fract(uTime) * 19.0 * uAnimated);
    jx = (hash21(vec2(scanRow, tt)) - 0.5) * uNoise * 1.8;
    // Rare full tear: one scanline rips sideways for a frame.
    float tear = step(0.996, hash21(vec2(scanRow * 0.37 + 7.0, tt)));
    jx += tear * (hash21(vec2(scanRow, tt + 3.0)) - 0.5) * uNoise * 30.0;
    jx *= uAnimated;
  }

  // Fixed phosphor geometry.
  float colI = floor(px.x / pitch);
  float fx = fract(px.x / pitch);
  // Slot/dot masks stagger alternate columns by half a cell.
  float yOff = (uMaskKind > 0.5) ? mod(colI, 2.0) * 0.5 : 0.0;
  float rowI = floor(px.y / rowPitch + yOff);
  float fy = fract(px.y / rowPitch + yOff);

  // One source sample per cell (jittered signal under the fixed mask).
  vec2 suv = vec2((colI + 0.5) * pitch + jx, (rowI + 0.5 - yOff) * rowPitch) / uRes;
  vec3 srcC = srcAt(uSrc, suv);
  // RGB triads sample per TRIAD, not per stripe. A triad's three stripes are one
  // pixel of the picture, so they must all read the SAME source point — sampling
  // each stripe at its own centre pulls R, G and B from spots a whole triad
  // apart, which scrambles every colour into a rainbow grid instead of an image.
  if (uPalette > 4.5) {
    float triadX = (floor(colI / 3.0) * 3.0 + 1.5) * pitch + jx;
    srcC = srcAt(uSrc, vec2(triadX, (rowI + 0.5 - yOff) * rowPitch) / uRes);
  }
  float lum = dot(srcC, LUMA);
  // Phosphor response: slight gamma lift so midtones glow.
  float l = pow(clamp(lum, 0.0, 1.0), 0.85);

  // Cell shape. Brightness grows the cell — highlights fuse into ribbons,
  // shadows crumble into specks (the reference-photo behaviour). The growth
  // drive is capped short of full: however hard brightness/contrast push, a
  // black gap always survives between cells, so the tube can never wash out
  // into a flat lit sheet with no structure left.
  float lShape = min(l, 0.92);
  float dxs = abs(fx - 0.5);
  float shape;
  // duty = fraction of the cell the lit shape actually covers. Used below to put
  // back the light the stencil blocks, so the tube isn't near-black.
  float duty = 1.0;
  if (uMaskKind > 1.5) {
    // Dot triads: radial stamp. Radius capped well below the cell so each
    // R/G/B subpixel stays a DISCRETE round dot on a black grid — even in the
    // brightest areas the dots must not fuse into ribbons (the LED-panel /
    // phosphor look in the reference).
    float r = length(vec2(dxs, abs(fy - 0.5)) * 2.0);
    // Radius range sized so the triad actually carries the picture's light: at
    // 0.30 a dot lit barely 7% of its cell, which capped the whole screen at
    // ~7% mean brightness no matter how hard the phosphors were driven. These
    // still never touch (0.88 < 1.0 plus the soft edge), so the black grid holds.
    float rad = mix(0.52, 0.88, lShape);
    shape = 1.0 - smoothstep(rad - 0.12, rad + 0.10, r);
    // Duty is measured at MID luminance and held fixed — never per-cell. A
    // per-cell duty would divide out exactly the thing it measures (cells grow
    // with brightness), flattening every cell to the same output and erasing the
    // picture into a uniform rainbow grid.
    duty = 3.14159 * 0.70 * 0.70 * 0.25;  // r is 2x centre distance → radius = rad/2
  } else {
    float hw = mix(0.20, 0.35, lShape);
    shape = 1.0 - smoothstep(hw - 0.10, hw + 0.06, dxs);
    duty = 2.0 * 0.275;                   // stripe spans +/- hw across the cell
    if (uMaskKind > 0.5) {
      // Slot mask: vertical breaks, tighter in the dark.
      float dys = abs(fy - 0.5);
      float vh = mix(0.26, 0.45, lShape);
      shape *= 1.0 - smoothstep(vh - 0.12, vh + 0.05, dys);
      duty *= 2.0 * 0.355;
    }
  }

  // Emission color.
  vec3 emiss;
  if (uPalette > 4.5) {
    // True RGB triads: each stripe emits one channel of the source. Only one of
    // the three channels is lit per stripe, so the stripe must emit at 3x for
    // the triad to average back to the source's own colour — otherwise the tube
    // reads ~3x too dark and the user has to crank Brightness to compensate
    // (which is what blew the picture out).
    float sub = mod(colI, 3.0);
    vec3 chan = sub < 0.5 ? vec3(1.0, 0.0, 0.0)
              : sub < 1.5 ? vec3(0.0, 1.0, 0.0)
              :             vec3(0.0, 0.0, 1.0);
    float cv = pow(dot(srcC, chan), 0.9);
    // Full-strength channel split — the coverage gate below decides whether
    // this pixel is tube at all, not how strong the stripes are.
    emiss = chan * cv;
    // Very bright pixels whiten across the triad (tube blows out).
    emiss += vec3(0.30) * smoothstep(0.82, 1.0, lum);
  } else {
    float t = smoothstep(0.03, 0.92, lum);
    vec3 body = mix(shadowInk(uPalette), highlight(uPalette), t);
    // White-hot cores above ~80% — reads as an over-driven tube.
    body += vec3(0.85) * smoothstep(0.78, 1.0, lum) * 0.55;
    if (abs(uHue) > 0.001) {
      vec3 hsv = rgb2hsv(body);
      hsv.x = fract(hsv.x + uHue / 6.2831853);
      body = hsv2rgb(hsv);
    }
    emiss = body * (0.06 + 0.94 * l);
  }

  // ── ELECTRON BEAM SCAN (construction reveal) ──
  // The beam DRAWS the picture and the dots STAY lit. uBeam is the draw front:
  // cells it has already passed are lit at full brightness; cells ahead of it
  // aren't drawn yet (dark). A hot scanline flares right at the front — the
  // excited phosphor — which the persistence pass lets settle into the steady
  // image just behind it. When uBeam reaches 1 the whole picture is drawn and
  // holds.
  //
  // Which WAY it draws comes from the Animation Style picker via uBeamDir /
  // uBeamMode (engine/scanDir.ts). A real tube only ever scans top→bottom, but
  // the picker is the universal direction control and engine/animStyle.ts
  // already runs the same preset over this engine's output, so a fixed downward
  // beam contradicted the setting the user picked.
  if (uAnimated > 0.0) {
    vec2 sp = vec2(vUV.x, 1.0 - vUV.y);                // 0,0 = top-left
    float coord;
    if (uBeamMode > 2.5) {
      coord = 0.0;                                     // pulse: draws all at once
    } else if (uBeamMode > 0.5) {
      float r = min(1.0, length(sp - 0.5) / 0.70710678);
      coord = uBeamMode > 1.5 ? 1.0 - r : r;           // ripple-in / wave
    } else {
      float span = abs(uBeamDir.x) + abs(uBeamDir.y);
      float lo = min(0.0, uBeamDir.x) + min(0.0, uBeamDir.y);
      coord = (dot(sp, uBeamDir) - lo) / max(span, 1e-4);
    }
    float gate = 1.0 - smoothstep(uBeam - 0.008, uBeam + 0.008, coord);
    float head = exp(-pow((coord - uBeam) / 0.018, 2.0)); // hot line at the front
    // Intensity = HOW HARD IT DRAWS: how dark the not-yet-scanned region sits
    // and how hot the flare is. Anchored so 0 % is a tube already showing its
    // full picture, not a black screen — the slider is the draw-on's depth, not
    // an on/off for the animation. It used to reach this engine only through
    // animStyle.ts, which dimmed the whole composited frame instead.
    float g = mix(1.0, gate, uBeamAmt);
    emiss = emiss * g + vec3(head) * 0.5 * uBeamAmt;
  }

  // Coverage gate on the emission itself: outside the imaged region the pixel
  // shows the plain (un-cell-snapped) source, so no phosphor pixelation leaks.
  emiss = mix(plainC, emiss, cov);

  // Scanlines: darkest at row boundaries, clear at row centers.
  float s = 0.5 + 0.5 * cos((px.y / rowPitch) * 6.2831853);
  float scan = 1.0 - uScan * 0.65 * s * cov;

  // Coverage = HOW MUCH TUBE, never an opacity crossfade to the source (that
  // would ghost a second copy of the picture through the phosphor). It thins the
  // tube's own structure: the mask and scanlines recede toward a clean, still
  // CRT-graded image as coverage drops.
  //
  // That structure factor also rides along in ALPHA so the composite pass can
  // tell "black gap between phosphors" from "dark picture". Without it, a bright
  // or high-contrast source drives the tube to white, the bloom halo goes white
  // with it, and the added glow floods the gaps — grid and scanlines disappear
  // exactly when the drive goes up.
  float maskA = mix(1.0, shape, cov) * scan;
  // The mask and the scanlines are stencils: a dot triad lights barely 7% of its
  // cell in the shadows, so multiplying by them raw threw away ~90% of the
  // picture's light and left a near-black screen — which is exactly why
  // Brightness had to be cranked until everything blew out. Dividing by the duty
  // cycle puts that average back: lit phosphors burn brighter, gaps stay black,
  // and mean brightness tracks the graded source. Gain is capped so the sparse
  // shadow dots don't detonate, and the whole compensation fades out with
  // coverage, since a receding mask blocks less to begin with.
  float scanMean = 1.0 - uScan * 0.325 * cov;
  float d = clamp(duty, 0.25, 1.0) * scanMean;
  outColor = vec4(emiss * maskA / mix(1.0, d, cov), maskA);
}`,u=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uCur;   // current phosphor frame
uniform sampler2D uHist;  // previous persisted frame
uniform float uDecay;     // base trail retention 0..~0.97
void main() {
  vec4 cur = texture(uCur, vUV);
  vec3 hist = texture(uHist, vUV).rgb;
  float lum = dot(hist, vec3(0.299, 0.587, 0.114));
  // Brighter trails hold longer; darks decay faster (0.55..1.0 of base decay).
  float decay = uDecay * (0.55 + 0.45 * lum);
  // Alpha (the phosphor-mask factor) passes through untouched — it's fixed
  // screen geometry, so it must not trail.
  outColor = vec4(max(cur.rgb, hist * decay), cur.a);
}`,h=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uTex;
uniform vec2 uStep;   // one-tap offset in UV (direction * spacing / res)
void main() {
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (int i = -6; i <= 6; i++) {
    float w = exp(-float(i * i) / 18.0);
    acc += texture(uTex, vUV + uStep * float(i)) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,f=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uGrille;
uniform sampler2D uHalo;
uniform vec2  uRes;
uniform float uCurve;     // 0..1 barrel amount
uniform float uVig;       // 0..1 vignette
uniform float uNoiseAmt;  // 0..1 static grain
uniform float uAberr;     // convergence error, device px
uniform float uIntensity; // master gain
uniform float uGlowGain;  // bloom gain
uniform float uTime;
uniform float uAnimated;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec2 warp(vec2 uv, float k) {
  vec2 c = uv - 0.5;
  float r2 = dot(c, c);
  return 0.5 + c * (1.0 + k * r2 + k * 0.6 * r2 * r2);
}

void main() {
  vec2 uv = warp(vUV, uCurve * 0.30);

  // Hard bezel outside the curved screen, with a whisper of edge falloff.
  vec2 dd = min(uv, 1.0 - uv);
  float inside = step(0.0, min(dd.x, dd.y));
  float edgeFade = smoothstep(0.0, 0.006 + uCurve * 0.006, min(dd.x, dd.y));

  // Horizontal RGB convergence error — the guns don't quite land together.
  float ab = uAberr / uRes.x;
  vec3 col = vec3(
    texture(uGrille, uv - vec2(ab, 0.0)).r,
    texture(uGrille, uv).g,
    texture(uGrille, uv + vec2(ab, 0.0)).b
  );
  vec3 halo = texture(uHalo, uv).rgb;
  // Phosphor-mask factor at this pixel (1 = lit cell, ~0 = black gap / scanline).
  float maskA = texture(uGrille, uv).a;

  // Flicker + rolling luminance band when animated.
  float I = uIntensity;
  if (uAnimated > 0.0) {
    // Both terms are phrased as a DEVIATION from the steady tube (1.0) and then
    // scaled by the depth, so Intensity 0 leaves I at exactly uIntensity — the
    // still frame — instead of parking it 3.5% down with the flicker frozen.
    float flick = -0.035 + 0.035 * sin(uTime * 12.566371)
       + 0.025 * (hash21(vec2(floor(fract(uTime) * 24.0 * uAnimated), 3.0)) - 0.5);
    I *= 1.0 + uAnimated * flick;
    // The hum bar rolls one full screen per cycle, so it is back where it
    // started when the cycle wraps (at 0.13 screens per cycle it teleported at
    // every loop point). Intensity still sets how bright the bar is.
    float bandPos = fract(uv.y - fract(uTime)) - 0.5;
    I *= 1.0 + uAnimated * 0.12 * exp(-bandPos * bandPos * 36.0);
  }

  // Soft-saturated bloom screen-added over the tube face. Held back inside the
  // mask's black gaps so a bright/high-contrast picture can't bloom the grid
  // and the scanlines shut — the structure survives at any drive level.
  vec3 glow = 1.0 - exp(-halo * (uGlowGain * I) * 1.8);
  col = col * I + glow * (1.0 - 0.5 * col);

  // Broadcast static: fine luminance grain, heavier in the shadows.
  if (uNoiseAmt > 0.001) {
    // Same rule as the sync jitter: the static re-scatters at a rate set by the
    // depth, so at 0 it is the fixed grain the paused tube shows.
    float tn = fract(uTime) * uAnimated;
    float n = hash21(vUV * uRes + vec2(fract(tn) * 913.0, fract(tn * 0.71) * 541.0));
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    col += (n - 0.5) * uNoiseAmt * mix(0.16, 0.05, clamp(lum * 2.0, 0.0, 1.0));
  }

  // Corner vignette on the warped screen.
  vec2 c = uv - 0.5;
  col *= 1.0 - uVig * smoothstep(0.08, 0.55, dot(c, c));

  col *= edgeFade * inside;
  // Everything above stacks multiplicatively — mask compensation, master gain,
  // bloom, flicker. A hard clamp here lets that stack pin whole regions at pure
  // white, which is what made Brightness/Contrast wash the picture out of the
  // frame. Roll the highlights off instead: overdrive compresses, tonal
  // separation (and the phosphor structure) survives at any drive.
  vec3 s = 0.75 + 0.25 * (1.0 - exp(-max(col - 0.75, 0.0) / 0.25));
  col = mix(col, s, step(vec3(0.75), col));
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,d=!1,m=null,p=null,g=null,v=null,x=null,b=null,w=null,y=null,T={},A="",E=0,R=!1,S=0,_=0;function C(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("crt shader:",e.getShaderInfoLog(o)),null)}function k(e,t,a){let o=C(e,e.VERTEX_SHADER,s),r=C(e,e.FRAGMENT_SHADER,t);if(!o||!r)return null;let i=e.createProgram();if(e.attachShader(i,o),e.attachShader(i,r),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return console.error("crt link:",e.getProgramInfoLog(i)),null;let n={};for(let t of a)n[t]=e.getUniformLocation(i,t);return{prog:i,uni:n}}function P(e){let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}function U(e,t,a){let o=P(e);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,a,0,e.RGBA,e.UNSIGNED_BYTE,null);let r=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),e.bindFramebuffer(e.FRAMEBUFFER,null),{tex:o,fbo:r,w:t,h:a}}function I(){(0,o.releaseContext)(p),(0,o.forgetGL)("crt"),d=!1,m=null,p=null,g=null,v=null,x=null,b=null,w=null,y=null,T={},A="",E=0,R=!1,S=0,_=0}function M(e,t,a,o,r){let i=p;i.bindFramebuffer(i.FRAMEBUFFER,t.fbo),i.viewport(0,0,t.w,t.h),i.useProgram(w.prog),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,e),i.uniform1i(w.uni.uTex,0),i.uniform2f(w.uni.uStep,a*r/t.w,o*r/t.h),i.drawArrays(i.TRIANGLES,0,3)}let L={phosphor:0,amber:1,ice:2,magenta:3,vapor:4,rgb:5},D={grille:0,slot:1,dots:2};e.s(["renderCRT",0,function(e,s,l,C,F,B=1){if(!e.source)return;if(!function(){if(d)return!1;if(p&&!p.isContextLost())return(0,o.touchGL)("crt",I),!0;p&&I();try{(m=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),I()}),(0,o.touchGL)("crt",I);let e=m.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e||(x=k(e,c,["uSrc","uRes","uPitch","uMaskKind","uPalette","uHue","uScan","uCovC","uCovP","uCovT","uNoise","uTime","uAnimated","uBeam","uBeamAmt","uBeamDir","uBeamMode","uContrast","uBright","uInvert"]),b=k(e,u,["uCur","uHist","uDecay"]),w=k(e,h,["uTex","uStep"]),y=k(e,f,["uGrille","uHalo","uRes","uCurve","uVig","uNoiseAmt","uAberr","uIntensity","uGlowGain","uTime","uAnimated"]),!x||!b||!w||!y))return d=!0,!1;let t=e.createVertexArray();e.bindVertexArray(t);let a=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),v=P(e),p=e,g=t,!0}catch(e){return console.error("crt init:",e),d=!0,!1}}())return void s.drawImage((0,t.effectFrame)(e),0,0,l,C);let G=p;(m.width!==l||m.height!==C)&&(m.width=l,m.height=C),function(e,t){let a=`${e}x${t}`;if(A===a)return;A=a;let o=p;for(let e of Object.values(T))o.deleteTexture(e.tex),o.deleteFramebuffer(e.fbo);let r=Math.max(1,e>>2),i=Math.max(1,t>>2);T={grille:U(o,e,t),histA:U(o,e,t),histB:U(o,e,t),q0:U(o,r,i),q1:U(o,r,i),q2:U(o,r,i)},E=0}(l,C),G.activeTexture(G.TEXTURE0),G.bindTexture(G.TEXTURE_2D,v),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,!0);try{(0,i.uploadSourceTex)(G,v,e,(0,t.effectFrame)(e))}catch{return}let V=(0,a.coverageAmount)(e),O=(0,a.covGLUniforms)(V<1?(0,a.solveSourceCoverage)(e,V,l,C):null,!0),N=Math.max(0,Math.min(1,(e.crtPitch??40)/100)),X=Math.max(2,(2.5+9.5*N+N*N*N*22)*B),z=e.crtGlow??60,W=(e.crtNoise??30)/100,H=(e.crtIntensity??100)/100,q=259*(e.contrast+255)/(255*(259-e.contrast)),Y=!!e.animated&&null!=F,j=Y?F/Math.max(300,e.animSpeed||3e3):0;G.bindVertexArray(g);let K=T;G.bindFramebuffer(G.FRAMEBUFFER,K.grille.fbo),G.viewport(0,0,l,C),G.useProgram(x.prog),G.activeTexture(G.TEXTURE0),G.bindTexture(G.TEXTURE_2D,v),G.uniform1i(x.uni.uSrc,0),G.uniform2f(x.uni.uRes,l,C),G.uniform1f(x.uni.uPitch,X),G.uniform1f(x.uni.uMaskKind,D[e.crtMask??"slot"]??1),G.uniform1f(x.uni.uPalette,L[e.crtPalette??"phosphor"]??0),G.uniform1f(x.uni.uHue,(e.crtHue??0)*Math.PI/180),G.uniform1f(x.uni.uScan,(e.crtScanlines??55)/100),G.uniform2f(x.uni.uCovC,O.c[0],O.c[1]),G.uniform4f(x.uni.uCovP,O.p[0],O.p[1],O.p[2],O.p[3]),G.uniform1f(x.uni.uCovT,O.t),G.uniform1f(x.uni.uNoise,W),G.uniform1f(x.uni.uTime,j),G.uniform1f(x.uni.uAnimated,(0,n.animAmount)(e,F)),Y&&(!R||F<_)&&(_=F);let $=Math.max(300,e.animSpeed||3e3),J=Y?Math.min(1,(F-_)/$%1/.7):0;G.uniform1f(x.uni.uBeam,J),G.uniform1f(x.uni.uBeamAmt,Math.min(1,Math.max(0,(e.animIntensity??60)/100)));let[Z,Q,ee]=(0,r.scanUniform)(e.animPreset);G.uniform2f(x.uni.uBeamDir,Z,Q),G.uniform1f(x.uni.uBeamMode,ee),G.uniform1f(x.uni.uContrast,q),G.uniform1f(x.uni.uBright,e.brightness/100),G.uniform1f(x.uni.uInvert,+!!e.invert),G.drawArrays(G.TRIANGLES,0,3);let et=(e.crtPersistence??55)/100,ea=K.grille.tex;if(Y&&et>.001){(!R||F<S)&&function(){let e=p;for(let t of[T.histA,T.histB])e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}();let e=0===E?K.histA:K.histB,t=0===E?K.histB:K.histA;G.bindFramebuffer(G.FRAMEBUFFER,t.fbo),G.viewport(0,0,l,C),G.useProgram(b.prog),G.activeTexture(G.TEXTURE0),G.bindTexture(G.TEXTURE_2D,K.grille.tex),G.uniform1i(b.uni.uCur,0),G.activeTexture(G.TEXTURE1),G.bindTexture(G.TEXTURE_2D,e.tex),G.uniform1i(b.uni.uHist,1);let a=Math.min(100,Math.max(8,F-S));G.uniform1f(b.uni.uDecay,Math.pow(.5,a/((.15+1.2*et)*1e3))),G.drawArrays(G.TRIANGLES,0,3),ea=t.tex,E^=1}R=Y,S=F??0;let eo=(.7+z/100*1.6)*B;M(ea,K.q0,1,0,eo),M(K.q0.tex,K.q1,0,1,eo),M(K.q1.tex,K.q0,1,0,2*eo),M(K.q0.tex,K.q2,0,1,2*eo),G.bindFramebuffer(G.FRAMEBUFFER,null),G.viewport(0,0,l,C),G.useProgram(y.prog);let er=(e,t,a)=>{G.activeTexture(G.TEXTURE0+e),G.bindTexture(G.TEXTURE_2D,t),G.uniform1i(y.uni[a],e)};er(0,ea,"uGrille"),er(1,K.q2.tex,"uHalo"),G.uniform2f(y.uni.uRes,l,C),G.uniform1f(y.uni.uCurve,(e.crtCurvature??25)/100*V),G.uniform1f(y.uni.uVig,0),G.uniform1f(y.uni.uNoiseAmt,W*V),G.uniform1f(y.uni.uAberr,(e.crtAberration??20)/100*3*B*V),G.uniform1f(y.uni.uIntensity,1+(H-1)*V),G.uniform1f(y.uni.uGlowGain,(.35+z/100*1.15)*V),G.uniform1f(y.uni.uTime,j),G.uniform1f(y.uni.uAnimated,(0,n.animAmount)(e,F)),G.drawArrays(G.TRIANGLES,0,3),s.drawImage(m,0,0)}])},77609,e=>{"use strict";var t=e.i(88884),a=e.i(97219),o=e.i(24092),r=e.i(65443);let i=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,n=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uHtPx;      // screen pitch, px
uniform vec3  uAng;       // per-gun screen angles, radians
uniform float uReg;       // per-gun registration offset, px
uniform float uLevels;    // posterise steps per gun
uniform float uChroma;    // hue push (luminance preserved, see gunDrive)
uniform float uGain;      // output gain, compensates a pure gun's low luma
uniform float uDensity;   // master coverage (Coverage slider) → dot AREA
uniform float uCov;       // master coverage, clamped 0..1 → screen vs. picture
uniform float uContrast;  // tone pipeline contrast factor
uniform float uEmit;      // emission gain (Brightness slider), 0..2
uniform float uInvert;    // 0/1
// ---- press motion ----------------------------------------------------------
// TWO rules, both learned by getting them wrong.
//
// 1. THE MOTION MUST BE COHERENT IN TIME. Re-rolling a random offset every
//    printed frame does not read as a plate moving, it reads as a still picture
//    with noise on it, and no amount of amplitude fixes that — it only makes it
//    a noisier still. So each plate follows a SMOOTH PATH through the loop, and
//    the path is merely SAMPLED on the print clock. A moving thing sampled at
//    12fps reads as printed animation; a shaking thing does not read as
//    anything. Randomness survives only as grit, at a fraction of a pixel.
//
// 2. THE MOTION MUST BE VISIBLE AT PICTURE SCALE. What people recognise as riso
//    animation is MISREGISTRATION: the colour separations sliding apart and back
//    together, edges opening into fringes you can see across the room. That is
//    tens of pixels of plate travel, not the sub-pixel wobble a physical press
//    would actually have. Motion that only shifts dot edges is texture, and
//    texture on its own is what "looks like static" means.
//
// So a plate here moves as a RIGID BODY — slide, twist and stretch together,
// screen included, because the screen is printed on the plate — and it does so
// along a slow two-octave orbit, all frequencies integer over the loop so an
// exported loop closes on itself.
//
// Every amplitude is scaled by Animation Intensity on the JS side, so all of
// them are 0 at Intensity 0 and the plates sit exactly on their still offsets.
uniform float uFrame;     // index of the current printed frame (hash seed)
uniform float uTq;        // that frame's phase through the loop, 0..1
// The plate orbits are evaluated ONCE PER FRAME on the CPU (plateOrbits below),
// not per pixel: they are frame constants, and computing eighteen sines per
// pixel to arrive at three vectors cost ~20% of the render for nothing.
uniform vec2  uOrb[3];    // plate slide this frame, px  ← the main event
uniform vec3  uSpin;      // plate twist about frame centre, rad
uniform vec3  uBreath;    // plate stretch, fraction
uniform vec3  uInk;       // plate ink multiplier this frame
uniform float uSeat;      // per-frame random re-seat, px (grit, sub-pixel)
uniform float uGrain;     // per-frame ink boil (dot-size), 0..1
uniform vec2  uShake;     // whole-frame paper-feed slop, px

// The three guns. Near-pure primaries with a whisker of cross-bleed, which is
// what a phosphor triad actually measures — dead-pure channels read as a test
// card rather than as a lit screen.
const vec3 GUN[3] = vec3[3](
  vec3(1.00, 0.05, 0.06),
  vec3(0.04, 0.95, 0.30),
  vec3(0.10, 0.13, 1.00));

// Per-gun registration directions. A misaligned gun shifts its whole field, so
// the offset is rigid; this is what splits edges into colour fringes.
const vec2 REG_DIR[3] = vec2[3](
  vec2(-1.0, 0.5), vec2(1.0, -0.6), vec2(0.2, 1.0));

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// Cheap value hashes. They are only ever fed integers — frame index, plate
// index, cell coordinate — so a given frame of the loop always hashes to the
// same press state and the loop closes on itself.
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

// Smooth value noise on the cell lattice. The ink boil needs a SCALE: noise
// drawn per cell has none, and a texture with no scale is television static.
// This gives blotches several cells wide that swell and starve together, which
// is how ink actually pools on a drum.
float vnoise(vec2 p, float seed) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i + seed);
  float b = hash21(i + vec2(1.0, 0.0) + seed);
  float c = hash21(i + vec2(0.0, 1.0) + seed);
  float d = hash21(i + vec2(1.0, 1.0) + seed);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

vec3 srcAt(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  // Brightness deliberately does NOT bias here. Anything added to the source
  // tone travels straight through gunDrive into dot AREA, which is exactly what
  // Coverage already does — the two sliders then read as one control. Brightness
  // acts on the guns' emission instead (see emit()).
  c = clamp((c - 0.501961) * uContrast + 0.501961, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// How hot the lit dots burn, at whatever area the screen gave them.
//
// A gun is near-pure, so scaling past 1.0 would only clip one channel and pin a
// hot field to a flat primary. The overflow is spilled into the other two guns
// instead: a strongly lit region blooms through its own hue toward a white core,
// which is the highlight behaviour that makes this an emissive screen rather
// than ink. Below 1.0 it simply dims, and the dot grid stays put either way.
vec3 emit(vec3 c) {
  c *= uEmit;
  float over = max(0.0, max(max(c.r, c.g), c.b) - 1.0);
  return clamp(c + vec3(over), 0.0, 1.0);
}

// How hard each gun fires. Hue is pushed out to a near-pure primary, but the
// pixel's LUMINANCE is put back afterwards, and that second half is the whole
// trick: boosting saturation the naive way clips the dominant channel to 1.0,
// so a lit red wall and a red shadow both come out as full-strength red. Every
// coloured region then collapses to maximum dot coverage and you get flat solid
// fields with all the modelling burned out of them.
//
// Brightness has to ride on dot AREA — that is what a halftone is for — so the
// screen must be handed a value that still varies with tone.
vec3 gunDrive(vec3 c) {
  float l = dot(c, LUMA);
  vec3 s = max(mix(vec3(l), c, uChroma), vec3(0.0));   // push hue outward
  float m = max(max(s.r, s.g), s.b);
  s = m > 1e-4 ? s / m : vec3(1.0);                    // normalise to pure hue
  return clamp(s * l * uGain, 0.0, 1.0);               // luminance back on top
}

// Analytic rotated-grid halftone. MAX_R stays under half a cell diagonal
// (0.707), so even a fully lit field keeps its dark interstices and the screen
// remains visible everywhere — that grid of black specks over solid colour is
// the most recognisable thing about the look, and letting dots fuse erases it.
const float MAX_R = 0.66;
float halftone(vec2 p, float ang, float d, float blot) {
  float s = sin(ang), c = cos(ang);
  vec2 q = (mat2(c, -s, s, c) * p) / uHtPx;
  vec2 g = fract(q) - 0.5;
  float r = sqrt(clamp(d, 0.0, 1.0)) * MAX_R;
  // Ink boil. A press never lays the same dot twice, so every dot re-rolls its
  // size each printed frame. This is the motion that carries the whole effect:
  // the plate offsets only move coloured edges, while the boil makes the entire
  // ink surface breathe. Reseeded per frame so it crawls instead of sliding.
  //
  // Two octaves, weighted hard toward the coarse one: blotches a few cells wide
  // are the ink, and the per-cell speck on top is only the tooth of the paper.
  // All-speck was the first cut and it looked like static.
  //
  // The blotch field arrives from the caller because it belongs to the SHEET,
  // not to a plate: one field shared by all three guns, in unrotated screen
  // space. Evaluating it per gun meant three lots of smooth noise per pixel and
  // cost a fifth of the whole render for a difference no one can see.
  if (uGrain > 0.0) {
    float tooth = hash21(floor(q) * 1.7 + uFrame * 31.0) - 0.5;
    r *= 1.0 + (blot * 0.8 + tooth * 0.2) * uGrain;
    r = min(r, MAX_R);
  }
  float aa = 1.2 / uHtPx;
  return 1.0 - smoothstep(r - aa, r + aa, length(g));
}

void main() {
  vec2 px = vUV * uRes;
  // The ground is black. Everything below ADDS to it.
  vec3 col = vec3(0.0);

  // Ink pooling on the sheet — one field for all three plates, see halftone().
  float blot = uGrain > 0.0 ? vnoise(px / uHtPx * 0.22, uFrame * 17.0) - 0.5 : 0.0;


  for (int i = 0; i < 3; i++) {
    float fi = float(i);

    // One press state per plate per printed frame.
    float seed = uFrame * 3.0 + fi * 7.0;

    // RIGID-BODY PLATE MOVE. Twist and stretch are taken about the frame centre
    // and driven off the same orbit as the slide, because a plate that slips in
    // the press also cocks slightly — correlating them reads as one physical
    // object being badly seated, where independent wobbles read as three
    // unrelated glitches.
    float cs = cos(uSpin[i]), sn = sin(uSpin[i]);
    vec2 q = (mat2(cs, -sn, sn, cs) * (px - uRes * 0.5)) * (1.0 + uBreath[i]);

    // Grit: a sub-pixel re-seat, re-rolled per printed frame. Deliberately far
    // too small to be the motion — it is the roughness ON the motion. It was
    // the motion once, and that is exactly when this looked like static.
    vec2 seat = vec2(hash11(seed) - 0.5, hash11(seed + 41.0) - 0.5) * 2.0 * uSeat;

    // The still plate position — and, crucially, THE SCREEN. The halftone grid
    // is evaluated here and never anywhere else, so the lattice is nailed to the
    // frame while the picture slides underneath it.
    //
    // Physically the screen is printed on the plate and should travel with it,
    // and that is how this was first written. It scrambles: at this pitch a few
    // px of travel is a large fraction of a cell, so the three grids land in a
    // new beat relationship every printed frame and the rosette re-forms from
    // scratch — measurably, consecutive frames differed as much as frames half a
    // loop apart. A fixed lattice is the armature that lets the eye read the
    // movement at all: dots hold their places and only swell and shrink as the
    // image travels through them.
    vec2 sp = px + REG_DIR[i] * uReg;
    // Where this plate SAMPLES the picture: the full rigid-body move.
    vec2 ip = q + uRes * 0.5 + REG_DIR[i] * uReg + uOrb[i] + seat + uShake;

    // Inking pulses across the RUN, not frame to frame: a plate starves and
    // floods over the loop, so its colour swells and recedes. Per-frame random
    // inking was tried first and it strobes — a flat field flipping a posterise
    // level every 83ms is a flicker, not a print. Slow, and the same field
    // instead breathes through one level over half a second.
    float ink = uInk[i];

    // Posterise BEFORE screening. A flat field then maps to one dot size, which
    // is what makes a background read as a single solid colour carrying an even
    // grid, rather than a photographic ramp of ever-changing dots.
    float v = clamp(gunDrive(srcAt(ip / uRes))[i] * uDensity * ink, 0.0, 1.0);
    v = floor(v * uLevels + 0.5) / uLevels;

    // NOTE: the screen angle is NOT jittered per frame. It was, and it is the
    // single change that made this look like static: a rotation is applied
    // about the origin, so a jitter small enough to be plausible at the centre
    // still swings the far corner by whole cells and re-forms the entire
    // rosette every frame. The plates translate; the screens stay put.
    col += GUN[i] * halftone(sp, uAng[i], v, blot);
  }

  // Coverage thins the dots via uDensity, but the screen's ground is BLACK —
  // winding the guns down alone left an empty plate rather than the picture, so
  // the bottom of the slider was a black frame. Fade the whole screened result
  // onto the source at the same rate (clamped at the neutral 85, so the default
  // look and everything above it are untouched): coverage 0 is the untouched
  // source, which is what Coverage means (see engine/coverage.ts).
  outColor = vec4(mix(srcAt(vUV), emit(col), uCov), 1.0);
}`,s=!1,l=null,c=null,u=null,h=null,f=null,d={},m=["uSrc","uRes","uHtPx","uAng","uReg","uLevels","uChroma","uGain","uDensity","uCov","uContrast","uEmit","uInvert","uFrame","uTq","uOrb","uSpin","uBreath","uInk","uSeat","uGrain","uShake"];function p(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("riso shader:",e.getShaderInfoLog(o)),null)}let g="risograph",v=[2,3,2],x=[0,.37,.71],b=2*Math.PI;function w(){(0,a.releaseContext)(c),(0,a.forgetGL)(g),s=!1,l=null,c=null,u=null,h=null,f=null}e.s(["renderRisograph",0,function(e,y,T,A,E,R=1){let S,_,C;if(!e.source)return;if(!function(){if(s)return!1;if(c&&!c.isContextLost())return(0,a.touchGL)(g,w),!0;c&&w();try{let e;(l=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),w()}),(0,a.touchGL)(g,w);let t=l.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!t)return s=!0,!1;let o=p(t,t.VERTEX_SHADER,i),r=p(t,t.FRAGMENT_SHADER,n);if(!o||!r)return s=!0,!1;let v=t.createProgram();if(t.attachShader(v,o),t.attachShader(v,r),t.linkProgram(v),!t.getProgramParameter(v,t.LINK_STATUS))return console.error("riso link:",t.getProgramInfoLog(v)),s=!0,!1;for(let e of(t.useProgram(v),m))d[e]=t.getUniformLocation(v,e);let x=t.createVertexArray();t.bindVertexArray(x);let b=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,b),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),e=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),f=e,c=t,u=v,h=x,!0}catch(e){return console.error("riso init:",e),s=!0,!1}}())return void y.drawImage((0,t.effectFrame)(e),0,0,T,A);let k=c;(l.width!==T||l.height!==A)&&(l.width=T,l.height=A),k.activeTexture(k.TEXTURE0),k.bindTexture(k.TEXTURE_2D,f),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,!0);try{(0,o.uploadSourceTex)(k,f,e,(0,t.effectFrame)(e))}catch{return}let P=Math.max(3,(e.fontSize||11)*(R||1)*.8),U=Math.min(P,14*(R||1)),I=(e.risoRegOffset??35)/100*U*.6,M=259*(e.contrast+255)/(255*(259-e.contrast)),L=!!e.animated&&null!=E,D=Math.max(300,e.animSpeed||3e3),F=L?E/D:0,B=Math.max(6,Math.round(D/1e3*12)),G=L?(Math.floor(F*B)%B+B)%B:0,V=G/B;k.viewport(0,0,T,A),k.useProgram(u),k.bindVertexArray(h),k.uniform1i(d.uSrc,0),k.uniform2f(d.uRes,T,A),k.uniform1f(d.uHtPx,P);let O=Math.PI/180,N=(e.risoAngle??0)*O;k.uniform3f(d.uAng,15*O+N,75*O+N,N),k.uniform1f(d.uReg,I),k.uniform1f(d.uLevels,Math.max(2,Math.min(8,e.risoLevels??6))),k.uniform1f(d.uChroma,(e.risoChroma??200)/100),k.uniform1f(d.uGain,1.5);let X=Math.max(0,Math.min(2,(e.coverage??85)/85));k.uniform1f(d.uDensity,X),k.uniform1f(d.uCov,Math.min(1,X)),k.uniform1f(d.uContrast,M),k.uniform1f(d.uEmit,1+e.brightness/100),k.uniform1f(d.uInvert,+!!e.invert);let z=(0,r.animAmount)(e,E);k.uniform1f(d.uFrame,G),k.uniform1f(d.uTq,V);let W=(_=((S=[0,1,2].map(e=>{let t=b*(V+x[e]),a=v[e];return[.72*Math.sin(t)+.28*Math.sin(t*a+1.7),.72*Math.cos(t+.9)+.28*Math.cos(t*a)]}))[0][0]+S[1][0]+S[2][0])/3,C=(S[0][1]+S[1][1]+S[2][1])/3,S.map(([e,t])=>[e-_,t-C])),H=.024*Math.min(T,A)*(.55+.45*((e.risoRegOffset??35)/100))*z;k.uniform2fv(d.uOrb,new Float32Array([W[0][0]*H,W[0][1]*H,W[1][0]*H,W[1][1]*H,W[2][0]*H,W[2][1]*H]));let q=.0022*z,Y=.0015*z;k.uniform3f(d.uSpin,W[0][0]*q,W[1][0]*q,W[2][0]*q),k.uniform3f(d.uBreath,W[0][1]*Y,W[1][1]*Y,W[2][1]*Y);let j=.1*z;k.uniform3f(d.uInk,1+j*Math.sin(b*(V+x[0])),1+j*Math.sin(b*(2*V+x[1])),1+j*Math.sin(b*(3*V+x[2]))),k.uniform1f(d.uSeat,.35*(R||1)*z),k.uniform1f(d.uGrain,.12*z);let K=.1*U*z;k.uniform2f(d.uShake,Math.sin(6.2831*V*2)*K,Math.cos(6.2831*V*3)*K),k.drawArrays(k.TRIANGLES,0,3),y.drawImage(l,0,0)}])},97850,e=>{"use strict";var t=e.i(88884),a=e.i(65443);function o(e,t,a){let o=0x165667b1*e+0x27d4eb2f*t+0x55fdc781*a>>>0;return o=(o^o>>>13)*0x4bf19f61>>>0,(o^=o>>>16)/0x100000000}let r=(()=>{let e=new Float32Array(65536);for(let[t,a,r]of[[4,.5,11],[8,.26,23],[16,.15,37],[32,.09,53]]){let i=t-1,n=256/t;for(let t=0;t<256;t++){let s=t/n,l=0|s,c=s-l;c=c*c*(3-2*c);let u=l&i,h=l+1&i,f=256*t;for(let t=0;t<256;t++){let s=t/n,l=0|s,d=s-l;d=d*d*(3-2*d);let m=l&i,p=l+1&i,g=o(m,u,r),v=o(p,u,r),x=o(m,h,r),b=o(p,h,r);e[f+t]+=a*(g+(v-g)*d+(x-g)*c+(g-v-x+b)*d*c)}}}return e})(),i=(()=>{let e=new Float32Array(65536);for(let[t,a,r]of[[2,.68,71],[4,.32,89]]){let i=t-1,n=256/t;for(let t=0;t<256;t++){let s=t/n,l=0|s,c=s-l;c=c*c*(3-2*c);let u=l&i,h=l+1&i,f=256*t;for(let t=0;t<256;t++){let s=t/n,l=0|s,d=s-l;d=d*d*(3-2*d);let m=l&i,p=l+1&i,g=o(m,u,r),v=o(p,u,r),x=o(m,h,r),b=o(p,h,r);e[f+t]+=a*(g+(v-g)*d+(x-g)*c+(g-v-x+b)*d*c)}}}return e})();function n(e,t){let a=e-Math.floor(e),o=t-Math.floor(t),r=0|(a*=256),n=0|(o*=256),s=a-r,l=o-n,c=r+1&255,u=(255&n)*256,h=(n+1&255)*256,f=i[u+(255&r)],d=i[u+c],m=i[h+(255&r)];return f+(d-f)*s+(m-f)*l+(f-d-m+i[h+c])*s*l}let s=[0,.16,-.22,.1],l=[1.55,1,.62,.38],c=[.4,.116,.035,.011],u=l.map(e=>1/Math.sqrt(e)),h=[.17,.53,.81,.37],f=new Float64Array(5),d=new Float64Array(5),m=new Float64Array(5),p=new Float64Array(5),g=new Float64Array(5),v=new Float64Array(5),x=new Float64Array(5),b=null,w=null,y=null,T=null,A=null,E=null,R=null,S=null,_="",C=null,k="",P=null,U=null,I="",M=null,L=!0;e.s(["renderWaves",0,function(e,o,i,D,F,B=1){let G;if(!e.source)return;let V=!!e.animated&&null!=F,O=V?F/Math.max(300,e.animSpeed||3e3)*(0,a.animAmount)(e,F):0,N=V&&(0,a.animAmount)(e,F)>0&&i*D>9e5?.5:1,X=1===N?i:Math.max(2,Math.round(i*N)),z=1===N?D:Math.max(2,Math.round(D*N));b||(w=(b=document.createElement("canvas")).getContext("2d",{willReadFrequently:!0})),(b.width!==X||b.height!==z)&&(b.width=X,b.height=z),y||(T=(y=document.createElement("canvas")).getContext("2d")),(y.width!==X||y.height!==z)&&(y.width=X,y.height=z);let W=Math.min(X,z),H=Math.max(16*(B||1),W*(e.fontSize||11)/132),q=(e.coverage??85)/85,Y=Math.min(1,q),j=(e.waveSheen??65)/100,K=(e.waveGrain??45)/100,$=Math.max(0,Math.min(1,(e.waveWeave??0)/100)),J=(e.waveChop??50)/100*.44,Z=(e.waveAngle??30)*Math.PI/180,Q=Math.cos(Z),ee=Math.sin(Z),et=Z+64*Math.PI/180,ea=Math.min(1.5,Math.max(.3,.008*H))*Y,eo=`${X}x${z}|${ea.toFixed(1)}|${(0,t.backdropKey)(e)}`;if("video"!==e.mode&&U&&I===eo&&M===e.source)G=U;else{w.filter=ea>=.05?`blur(${ea.toFixed(1)}px)`:"none",w.clearRect(0,0,X,z),w.drawImage((0,t.effectFrame)(e),0,0,X,z),w.filter="none",G=w.getImageData(0,0,X,z).data;let a=!0;for(let e=0;e<G.length;e+=4){let t=G[e+3];if(255!==t)if(a=!1,0===t)G[e]=0,G[e+1]=0,G[e+2]=0;else{let a=t/255;G[e]*=a,G[e+1]*=a,G[e+2]*=a}}L=a,U=G,I=eo,M=e.source}let er=L,ei=X*z,en=Math.max(1,Math.min(8,Math.round(H/18))),es=Math.ceil(X/en)+1,el=Math.ceil(z/en)+1,ec=es*el;(!A||A.length<ec)&&(A=new Float32Array(ec)),(!E||E.length<ec)&&(E=new Float32Array(ec)),(!R||R.length<ec)&&(R=new Float32Array(ec));let eu=new Float32Array(en);for(let e=0;e<en;e++)eu[e]=e/en;let eh=2*Math.PI,ef=1/H,ed=Math.min(.12,.09*q+.03),em=.9*O,ep=.06*O,eg=4;for(let e=0;e<4;e++){let t=Z+s[e],a=ef/l[e],o=Math.cos(t),r=Math.sin(t);f[e]=o*a,d[e]=r*a,m[e]=-r*a,p[e]=o*a,g[e]=1.25*c[e],v[e]=u[e],x[e]=h[e]}if($>0){let e=Math.cos(et),t=Math.sin(et);f[4]=e*ef,d[4]=t*ef,m[4]=-t*ef,p[4]=e*ef,g[4]=.3*$*1.25,v[4]=-.8,x[4]=0,eg=5}let ev=1/(1+.55*$);for(let e=0;e<el;e++){let t=e*en,a=e*es,o=t*ee*ef,r=t*Q*ef;for(let e=0;e<es;e++){let i=e*en,s=i*Q*ef+o,l=r-i*ee*ef,c=n(.045*l+.31+ep,.018*s+.11),u=1+.3*n(.05*l+.73,.02*s+.57+ep),h=0;for(let e=0;e<eg;e++){let a=i*f[e]+t*d[e]+c*ed+em*v[e],o=g[e];if(0!==x[e]){let t=(n(.03*s+x[e],.05*l+1.7*x[e]+ep)+.22)*4.5;if(0==(o*=.4+.6*(t=(t=t<0?0:t>1?1:t)*t*(3-2*t))))continue}let r=Math.sin(eh*a);h+=o*(r+J*r*r)}A[a+e]=.5+h*u*ev}}let ex=H/(2*en);for(let e=0;e<el;e++){let t=e*es,a=e>0?t-es:t,o=e<el-1?t+es:t,r=o-a==2*es?ex:2*ex;for(let e=0;e<es;e++){let i=e>0?e-1:e,n=e<es-1?e+1:e,s=n-i==2?ex:2*ex;E[t+e]=(A[t+n]-A[t+i])*s,R[t+e]=(A[o+e]-A[a+e])*r}}let eb=`${X}x${z}`;S&&_===eb||(S=new ImageData(X,z),_=eb);let ew=S,ey=ew.data,eT=.3*e.contrast,eA=259*(eT+255)/(255*(259-eT)),eE=e.brightness/100*255,eR=e.invert,eS=e.grayscale<100,e_=Math.min(.09*H,.009*W)*q,eC=1/Math.max(4,e_),ek=V?.5*O:0,eP=-.55+.18*Math.sin(ek),eU=-.45+.18*Math.cos(.8*ek),eI=.72,eM=Math.sqrt(eP*eP+eU*eU+.5184),eL=eP/=eM,eD=eU/=eM,eF=(eI/=eM)+1,eB=Math.sqrt(eL*eL+eD*eD+eF*eF);eL/=eB,eD/=eB,eF/=eB;let eG=1/255,eV=X-1.001,eO=z-1.001,eN=4*X,eX=45*j*Y,ez=12*j*Y,eW=1-.1*Y,eH=.2*Y,eq=6*K*Y*2/254;if(!C||k!==eb){let e=new Int8Array(ei);for(let t=0;t<z;t++){let a=t*X,o=.007*t+.71;for(let t=0;t<X;t++)e[a+t]=254*function(e,t){let a=e-Math.floor(e),o=t-Math.floor(t),i=0|(a*=256),n=0|(o*=256),s=a-i,l=o-n,c=i+1&255,u=(255&n)*256,h=(n+1&255)*256,f=r[u+(255&i)],d=r[u+c],m=r[h+(255&i)];return f+(d-f)*s+(m-f)*l+(f-d-m+r[h+c])*s*l}(.007*t+.13,o)}C=e,k=eb}let eY=C;(!P||P.length<X)&&(P=new Float32Array(X));for(let e=0;e<X;e++){let t=(e<X-1-e?e:X-1-e)*eC;P[e]=t>=1?1:t*t*(3-2*t)}for(let e=0;e<el-1;e++){let t=e*es,a=t+es;for(let o=0;o<en;o++){let r=e*en+o;if(r>=z)break;let i=eu[o],n=r*X,s=(r<z-1-r?r:z-1-r)*eC,l=e_*(s>=1?1:s*s*(3-2*s));for(let e=0;e<es-1;e++){let o=e*en;if(o>=X)break;let s=E[t+e],c=s+(E[a+e]-s)*i,u=E[t+e+1],h=u+(E[a+e+1]-u)*i-c,f=R[t+e],d=f+(R[a+e]-f)*i,m=R[t+e+1],p=m+(R[a+e+1]-m)*i-d;for(let e=0;e<en;e++){let t,a,i,s=o+e;if(s>=X)break;let u=n+s,f=eu[e],m=c+h*f,g=d+p*f,v=l*P[s],x=m*v,b=g*v,w=s+x,y=r+b;w<0?w=0:w>eV&&(w=eV),y<0?y=0:y>eO&&(y=eO);let T=0|w,A=0|y,E=w-T,R=y-A,S=(A*X+T)*4,_=S+eN;if(er)t=255;else{let e=G[S+3]+(G[S+7]-G[S+3])*E;if((t=e+(G[_+3]+(G[_+7]-G[_+3])*E-e)*R)<1){let e=4*u;ey[e]=0,ey[e+1]=0,ey[e+2]=0,ey[e+3]=0;continue}}let C=G[S+1]+(G[S+5]-G[S+1])*E,k=C+(G[_+1]+(G[_+5]-G[_+1])*E-C)*R,U=.035*x,I=.035*b;if(U*U+I*I<.0625){let e=G[S]+(G[S+4]-G[S])*E;a=e+(G[_]+(G[_+4]-G[_])*E-e)*R;let t=G[S+2]+(G[S+6]-G[S+2])*E;i=t+(G[_+2]+(G[_+6]-G[_+2])*E-t)*R}else{let e=s+1.035*x,t=r+1.035*b;e<0?e=0:e>eV&&(e=eV),t<0?t=0:t>eO&&(t=eO);let o=0|e,n=0|t,l=e-o,c=t-n,u=(n*X+o)*4,h=u+eN,f=G[u]+(G[u+4]-G[u])*l;a=f+(G[h]+(G[h+4]-G[h])*l-f)*c;let d=s+.965*x,m=r+.965*b;d<0?d=0:d>eV&&(d=eV),m<0?m=0:m>eO&&(m=eO);let p=0|d,g=0|m,v=d-p,w=m-g,y=(g*X+p)*4,T=y+eN,A=G[y+2]+(G[y+6]-G[y+2])*v;i=A+(G[T+2]+(G[T+6]-G[T+2])*v-A)*w}if(!er){let e=255/t;a=Math.min(255,a*e),k=Math.min(255,k*e),i=Math.min(255,i*e)}if(a=eA*(a-128)+128+eE,k=eA*(k-128)+128+eE,i=eA*(i-128)+128+eE,!eS){let e=.299*a+.587*k+.114*i;a=e,k=e,i=e}eR&&(a=255-a,k=255-k,i=255-i);let M=1/Math.sqrt(m*m+g*g+1),L=(eI-m*eP-g*eU)*M,D=L>0?eW+eH*L:eW,F=(eF-m*eL-g*eD)*M,B=0;if(F>.35){let e=F*F,t=e*e,o=t*t,r=1/140*(.299*a+.587*k+.114*i);r>1&&(r=1),B=(o*o*eX+t*ez)*(.15+.85*(r=r*r*(3-2*r)))}let V=er?1:t*eG,O=eY[u]*eq*V,N=B*V,z=a*D,W=k*D,H=i*D,q=4*u;ey[q]=z+N*(1-z*eG)+O,ey[q+1]=W+N*(1-W*eG)+O,ey[q+2]=H+N*(1-H*eG)+O,ey[q+3]=t}}}}if(T.putImageData(ew,0,0),1===N)o.drawImage(y,0,0);else{let e=o.imageSmoothingEnabled,t=o.imageSmoothingQuality;o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="low",o.drawImage(y,0,0,i,D),o.imageSmoothingEnabled=e,void 0!==t&&(o.imageSmoothingQuality=t)}}])},83268,76157,e=>{"use strict";let t;var a=e.i(88884),o=e.i(65443);function r(e){let t=0x9e3779b1*e>>>0;return t^=t>>>13,t=0x4bf19f61*t>>>0,(t^=t>>>16)/0x100000000}let i="",n=null,s=null,l=null,c=null,u={triangle:(t=(e,t,a=-Math.PI/2)=>{let o=new Float32Array(2*e);for(let r=0;r<e;r++){let i=a+r/e*Math.PI*2;o[2*r]=Math.cos(i)*t,o[2*r+1]=Math.sin(i)*t}return o})(3,1.55),square:t(4,1.25,-Math.PI/4),diamond:t(4,1.25),hexagon:t(6,1.1),star:(()=>{let e=new Float32Array(20);for(let t=0;t<10;t++){let a=-Math.PI/2+t/10*Math.PI*2,o=t%2==0?1.45:.62;e[2*t]=Math.cos(a)*o,e[2*t+1]=Math.sin(a)*o}return e})(),cross:((e=.36)=>new Float32Array([e,e,e,1,-e,1,-e,e,-1,e,-1,-e,-e,-e,-e,-1,e,-1,e,-e,1,-e,1,e].map(e=>1.25*e)))()},h=null,f=null,d=null,m=null,p=null,g="",v=null,x="",b=0,w=null,y=null,T=null,A=null,E=null,R="";e.s(["renderStippling",0,function(e,t,S,_,C,k=1){let P;if(!e.source)return;d||(m=(d=document.createElement("canvas")).getContext("2d",{willReadFrequently:!0}),f=(h=document.createElement("canvas")).getContext("2d")),(d.width!==S||d.height!==_)&&(d.width=S,d.height=_,h.width=S,h.height=_);let U=Math.max(3,.85*(e.fontSize||11)*(k||1)),I=Math.min(14e4,Math.ceil(S*_/(U*U))),M=`${S}x${_}x${I}`;if(M!==i){i=M,n=new Float32Array(I),s=new Float32Array(I),l=new Float32Array(I),c=new Float32Array(I);let e=.55*U;for(let t=0;t<I;t++){let a=(.5+(t+1)*.7548776662466927)%1,o=(.5+(t+1)*.5698402909980532)%1,i=a*S+(r(2*t+11)-.5)*e,u=o*_+(r(2*t+12)-.5)*e;i<0?i+=S:i>=S&&(i-=S),u<0?u+=_:u>=_&&(u-=_),n[t]=i,s[t]=u,l[t]=r(3*t+7),c[t]=r(5*t+3)}}let L=Math.max(1,Math.round(U/4)),D=S*_;(!p||p.length<D)&&(p=new Float32Array(D));let F=e.invert,B=`${S}x${_}|${L}|${e.contrast}|${e.brightness}|${+!!F}|${(0,a.backdropKey)(e)}`,G="video"!==e.mode&&B===g&&e.source===v;if(!G){m.filter=`blur(${L}px)`,m.clearRect(0,0,S,_),m.drawImage((0,a.effectFrame)(e),0,0,S,_),m.filter="none";let t=m.getImageData(0,0,S,_).data,o=259*(e.contrast+255)/(255*(259-e.contrast)),r=e.brightness/100*255;for(let e=0;e<D;e++){let a=4*e,i=(.299*Math.max(0,Math.min(255,o*(t[a]-128)+128+r))+.587*Math.max(0,Math.min(255,o*(t[a+1]-128)+128+r))+.114*Math.max(0,Math.min(255,o*(t[a+2]-128)+128+r)))/255;p[e]=F?1-i:i}g=B,v=e.source}let V=(e.coverage??85)/85,O=(e.edgeEmphasis||0)/100*2.2,N=Math.max(1,Math.round(U/3)),X=.36*U*((e.stippleDotSize||100)/100),z=(e.stippleSizeJitter??30)/100,W=e.stippleShape||"circle",H="circle"===W||"ring"===W?null:u[W]||null,q="ring"===W,Y=!!e.animated&&null!=C,j=Y?C/Math.max(300,e.animSpeed||3e3)*Math.PI*2:0,K=Y?j/(2*Math.PI)%1:0;P=K<.4?K/.4:K<.55?1:K<.95?1-(K-.55)/.4:0;let $=1-(0,o.animAmount)(e,C)*(1-(Y?P*P*(3-2*P):1)),J=3.5*U,Z=e.grayscale<100,Q=2*Math.PI,ee=`${B}|${I}|${U}|${V}|${O}|${N}|${X}|${z}`;if(!G||ee!==x||!w){x=ee,(!w||w.length<I)&&(w=new Float32Array(I),y=new Float32Array(I),T=new Float32Array(I),A=new Float32Array(I),E=new Float32Array(I));let e=O>0,t=.6/I,a=0;for(let o=0;o<I;o++){let r=n[o],i=s[o],u=0|r,h=0|i,f=1-p[h*S+u];if(e){let e=Math.max(0,u-N),t=Math.min(S-1,u+N),a=Math.max(0,h-N),o=Math.min(_-1,h+N),r=p[h*S+t]-p[h*S+e],i=p[o*S+u]-p[a*S+u];f+=O*Math.sqrt(r*r+i*i)}!(f<=0)&&(f>1&&(f=1),!((o+.5)/I>=Math.pow(f,1.5)*V)&&(w[a]=r,y[a]=i,T[a]=X*(.55+.55*f)*(1+(c[o]-.5)*.9*z),A[a]=l[o]*Q,E[a]=o*t,a++))}b=a,R=""}let et=`${x}|${Y?$.toFixed(4):"static"}|${W}|${+!!Z}|${+!!F}`,ea=f;if(et!==R){R=et,ea.clearRect(0,0,S,_),ea.fillStyle=Z?"#000":F?"#ece5d6":"#211c15",ea.beginPath();let t=0;for(let e=0;e<b;e++){let a=E[e];if(Y&&a>=$)break;let o=T[e],r=w[e],i=y[e];if(Y){let t=($-a)/.4;if(t>=1&&(t=1),t<1){let a=t*t*(3-2*t),n=A[e],s=(1-a)*J;if(r+=Math.cos(n)*s,i+=Math.sin(n)*s,(o*=a)<=.05)continue}}if(H){let t=A[e],a=Math.cos(t),n=Math.sin(t),s=H.length;for(let e=0;e<s;e+=2){let t=H[e]*o,s=H[e+1]*o,l=r+t*a-s*n,c=i+t*n+s*a;0===e?ea.moveTo(l,c):ea.lineTo(l,c)}ea.closePath()}else if(q){let e=1.25*o,t=.6*e;ea.moveTo(r+e,i),ea.arc(r,i,e,0,Q),ea.moveTo(r+t,i),ea.arc(r,i,t,0,Q,!0)}else ea.moveTo(r+o,i),ea.arc(r,i,o,0,Q);++t>=4e3&&(ea.fill(),ea.beginPath(),t=0)}t>0&&ea.fill(),Z&&(ea.save(),ea.globalCompositeOperation="source-in",ea.filter="saturate(140%) brightness(92%)",ea.drawImage((0,a.effectFrame)(e),0,0,S,_),ea.restore())}let eo=Math.max(0,Math.min(1,V));if(t.save(),t.globalCompositeOperation="source-over",t.globalAlpha=1,eo<1){let o=(0,a.effectFrame)(e);o&&t.drawImage(o,0,0,S,_)}t.globalAlpha=eo,t.fillStyle=F?"#14110d":"#f5f0e6",t.fillRect(0,0,S,_),t.globalAlpha=1,t.drawImage(h,0,0),t.restore()}],83268);var S=e.i(69160),_=e.i(38848),C=e.i(97219),k=e.i(24092);let P=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,U=`#version 300 es
precision highp float;

in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2 uRes;
uniform float uTime;
// Loop position, 0..1, exactly one cycle per animSpeed — the clock the rest of
// the engine animates on, and the only one that loops. uTime is seconds-ish and
// advances 3.0 per cycle, so anything keyed to it lands mid-stride at the loop
// seam. 0 when not animating.
uniform float uPhase;
uniform int uStyle;// 0=diamond 1=fluted 2=hammered 3=liquid 4=pixel 5=ripple 6=crackle 7=chevron 8=seedy 9=cross 10=hexagon 11=jello

// Pattern rotation, radians. The pane is milled at an angle: screen coords are
// rotated INTO pattern space before any height map is evaluated, and the normal
// that comes back out is rotated the other way into screen space, so refraction,
// dispersion and every glint still point where the tilted surface actually
// faces. Rotating the finished image instead would spin the picture too.
uniform float uAngle;
// Travel direction of the signature animation, screen space, y-down. This is
// the Animation Style picker (engine/scanDir.ts) — same vector every other
// replacement engine sweeps along, so the picker steers the glass as well.
uniform vec2 uDir;
// Whole-cell pane drift per cycle, in PATTERN space (applied after the rotation).
// Zero for the textures that move by seed orbit instead — see SIGNATURE MOTION.
uniform vec2 uDrift;
// Which way the reeded pane slides along its own cross-axis: +1 or -1. Derived
// from uDir on the CPU because it depends on uAngle too (a pane rotated 90 deg
// travels vertically, so "left to right" has to become "along the reed normal").
uniform float uFlow;
// ANIMATION DEPTH 0..1 (Animation Intensity), for the motions that CAN be scaled
// without breaking the export loop — the ones that are an amplitude rather than
// a travel. See the note at the uPhase uniform write in renderLiquidGlass().
uniform float uAnimAmt;

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, s, -s, c);
}

uniform float uScale;       // cell scale / frequency
uniform float uRefract;     // UV displacement throw
uniform float uReflect;     // Specular highlight strength
uniform float uDispersion;  // RGB chromatic split
uniform float uFrost;       // Edge blur
uniform float uFog;         // White haze
uniform float uDepth;       // Glass thickness — scales the refraction throw (100 = neutral)
uniform float uSplay;       // Jello: how far the domes spread toward each other (100 = default)
uniform float uReedWave;    // Fluted: how much the reeds curve into waves (0 = straight)
uniform float uCov;         // 0..1 master Coverage: how much glass is in the way

uniform float uBright;
uniform float uContrast;
uniform float uInvert;

// ── Noise Primitives ──
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx+p3.yz)*p3.zy);
}

// Gradient noise. The gradients MUST be centred (hash*2-1): hash22 alone is
// all-positive, which biases every cell the same way and prints a faint square
// lattice across the pane — visible as a grid once the liquid pattern is large
// and smooth enough to see through.
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix( mix( dot( hash22(i + vec2(0.0,0.0)) * 2.0 - 1.0, f - vec2(0.0,0.0) ),
                   dot( hash22(i + vec2(1.0,0.0)) * 2.0 - 1.0, f - vec2(1.0,0.0) ), u.x),
              mix( dot( hash22(i + vec2(0.0,1.0)) * 2.0 - 1.0, f - vec2(0.0,1.0) ),
                   dot( hash22(i + vec2(1.0,1.0)) * 2.0 - 1.0, f - vec2(1.0,1.0) ), u.x), u.y);
}

// ── SIGNATURE MOTION ────────────────────────────────────────────────────────
// Every texture moves ONE WAY and lands back on its exact starting state after
// one cycle of uPhase, so the exported loop closes without ever reversing.
// Which mechanism a texture gets is decided by what its height map is:
//
//   PANE DRIFT (diamond, cross, hexagon, pixel, chevron, and the reeds) — the
//   sheet slides bodily across the picture along the Animation Style vector, by
//   exactly one cell per cycle. These maps are periodic on their cell, so a
//   whole-cell shift IS the identity and the loop closes for free. Applied once
//   to p in main() (uDrift), so coverage holes travel with the pane too.
//
//   SEED ORBIT (hammered, crackle, seedy, liquid) — the voronoi seeds / bubbles
//   / noise field each travel a small CIRCLE, each at its own hashed starting
//   angle. A hash lattice is NOT periodic under translation, so drifting one
//   could never close a loop; a circle closes exactly. And unlike the sin()
//   wobble this replaces, a circle never turns around: the dimples and plates
//   keep creeping the same way for as long as it runs. A sine is a circle seen
//   edge-on, which is precisely why it read as a shudder.
//
// Both are keyed to uPhase, never to uTime — uTime does not loop.

// Offset for a seed in cell, travelling a circle of the given radius once per
// cycle.
vec2 seedOrbit(vec2 cell, float radius) {
  if (uTime <= 0.0) return vec2(0.0);
  // Hashed start angle, so neighbouring seeds are never in step — in lockstep
  // the whole field reads as one sliding sheet instead of as churn.
  float a = 6.2831853 * (uPhase + hash22(cell + 7.13).x);
  // The orbit RADIUS is an amplitude, so the depth scales it directly and the
  // loop still closes (the angle sweeps a whole turn per cycle either way).
  return vec2(cos(a), sin(a)) * radius * uAnimAmt;
}

// ── Glass Height Maps (Returns Elevation) ──

// 0: Diamond (Square pyramid grid)
float mapDiamond(vec2 p) {
  vec2 f = fract(p);
  // Distance to the edge of the cell (pyramid shape)
  float d = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
  return d * 2.0; // 0 at edges, 1 at peak
}

// 1: Fluted (Vertical cylinders/reeds)
float mapFluted(vec2 p) {
  float f = fract(p.x);
  // Semicircle profile: sqrt(1 - x^2)
  float x = f * 2.0 - 1.0;
  return sqrt(max(0.0, 1.0 - x*x));
}

// 2: Hammered (Smooth Voronoi bumps)
float mapHammered(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float minDist = 1.0;
  for(int y=-1; y<=1; y++) {
    for(int x=-1; x<=1; x++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 cell = i + neighbor;
      // Each dimple creeps round a small circle. Radius stays well under the
      // 0.5 of headroom the 3x3 neighbourhood gives, so no seed can wander far
      // enough that a cell outside the searched ring becomes the nearest one
      // (which shows up as dimples popping in and out).
      vec2 point = hash22(cell) + seedOrbit(cell, 0.18);
      vec2 diff = neighbor + point - f;
      float dist = length(diff);
      minDist = min(minDist, dist);
    }
  }
  return smoothstep(0.0, 1.0, 1.0 - minDist); // inverted voronoi spheres
}

// 3: Liquid (FBM). A pour of molten glass is a FEW large lobes, not a field of
// grain: the cell frequency that suits reeds/tiles (up to ~70 across the frame)
// turns an equal-octave FBM into burlap, which is what made this read as a
// generic texture overlay instead of liquid. So the domain is scaled well down
// and the upper octaves are damped — the base lobe carries the surface, the
// octaves only ripple its edges.
float mapLiquid(vec2 p) {
  p *= 0.25;
  // The pour circles rather than sloshing: sin/cos of the SAME angle is a
  // circle, sin/cos of two unrelated rates is a lissajous that stalls and
  // reverses twice a lap. It also loops, which the old uTime pair never did.
  p += 0.9 * seedOrbit(vec2(0.0), 1.0);
  // Octave weights are chosen by their SLOPE contribution (amp x freq), not by
  // amplitude: the normal is a derivative, so a 0.25-amplitude octave at 4x the
  // frequency dominates the surface and pebbles it. Here the base lobe carries
  // ~3x the slope of the detail octave.
  float n = noise(p);
  n += 0.16 * noise(p * 2.0 + 1.7 * seedOrbit(vec2(31.0), 1.0));
  return n * 3.0;
}

// 4: Pixel (rounded square glass tile per cell)
float mapPixel(vec2 p) {
  vec2 f = abs(fract(p) - 0.5) * 2.0;      // 0 at centre, 1 at edge
  float d = pow(pow(f.x, 6.0) + pow(f.y, 6.0), 1.0 / 6.0); // squircle
  return smoothstep(1.0, 0.6, d);          // flat top, rounded bevel, 0 in grout
}

// 5: Ripple (concentric water rings radiating from each cell centre)
float mapRipple(vec2 p) {
  vec2 f = fract(p) - 0.5;
  float d = length(f);
  // Rings travel OUTWARD from each cell centre — two full rings per cycle, so
  // the crests keep marching away and the field is identical again at uPhase 1.
  // A drifting pane is wrong for this one: concentric rings have no axis, so
  // sliding them sideways just slides a static texture.
  // Crossfaded against the STILL ring field rather than scaling the phase: the
  // phase term is two whole cycles per loop and shrinking it by a fraction is
  // exactly what would put a seam in an exported GIF. Mixing two phase-periodic
  // fields keeps every endpoint intact and costs one extra cos.
  float rings = mix(
    0.5 + 0.5 * cos(d * 26.0),
    0.5 + 0.5 * cos(d * 26.0 - uPhase * 12.5663706),
    uAnimAmt
  );
  return rings * smoothstep(0.7, 0.0, d); // fade rings toward cell edge
}

// 6: Crackle / Ice (sharp voronoi ridges between flat frozen panes)
float mapCrackle(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float d1 = 8.0, d2 = 8.0;
  for(int y=-1; y<=1; y++) {
    for(int x=-1; x<=1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 cell = i + nb;
      // Small orbit only: the crack lines are the d2-d1 ridge between seeds, so
      // they move at several times the seed's own speed. 0.12 is about as far
      // as the plates can creep before the ice reads as liquid.
      vec2 pt = nb + hash22(cell) + seedOrbit(cell, 0.12);
      float d = length(pt - f);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
    }
  }
  float edge = d2 - d1;                 // 0 on the crack line, grows into the pane
  return smoothstep(0.0, 0.14, edge);   // raised flat panes, sharp valleys = cracks
}

// 7: Chevron / Prism (chevron-sheared glass bars — rounded, like reeded glass
// bent into a zigzag)
//
// The profile across each bar is a semicircle, NOT the linear sawtooth this
// used to be. A sawtooth has the SAME slope at every point of a facet, so every
// pixel of that facet carries an identical normal — and the tight specular
// (pow(dot, 110) further down) either misses a facet entirely or lights it up
// whole. Half the facets aligned with the key light, so the "sparkle" landed as
// a broad flat white wash over half the frame: measured +11 mean luminance and
// 3x the contrast sd of the source, i.e. a bland white texture laid over the
// picture instead of glass you can see through.
//
// A round bar sweeps its normal continuously from flat at the crown to steep at
// the seam, so only a thin band near each seam can catch the highlight. That
// gives the sharp zigzag glint line the style is named for, and leaves the
// crown of every bar optically clear.
float mapChevron(vec2 p) {
  float zig = abs(fract(p.y) - 0.5) * 2.0;  // vertical triangle 0..1..0
  float t = fract(p.x + zig * 0.5);         // shear x by zig => chevron V facets
  float u = t * 2.0 - 1.0;                  // -1..1 across the bar
  return sqrt(max(0.0, 1.0 - u * u));       // round bar: flat crown, steep seam
}

// 8: Seedy (sparse round bubbles trapped in the glass)
float mapSeedy(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float h = 0.0;
  for(int y=-1; y<=1; y++) {
    for(int x=-1; x<=1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 rnd = hash22(i + nb);
      if (rnd.x < 0.55) continue;           // ~45% of cells hold a bubble
      vec2 c = nb + 0.25 + rnd * 0.5 + seedOrbit(i + nb, 0.10);
      float d = length(c - f) / (0.14 + rnd.y * 0.22);
      h = max(h, sqrt(max(0.0, 1.0 - d*d)));// hemispherical cap
    }
  }
  return h;
}

// 9: Cross-reeded (waffle — vertical + horizontal reeds crossed)
float mapCross(vec2 p) {
  float fx = fract(p.x) * 2.0 - 1.0;
  float fy = fract(p.y) * 2.0 - 1.0;
  float rx = sqrt(max(0.0, 1.0 - fx*fx));
  float ry = sqrt(max(0.0, 1.0 - fy*fy));
  return max(rx, ry);                       // crossed cylinders => waffle grid
}

// 10: Hexagon (honeycomb glass tiles)
float mapHex(vec2 p) {
  vec2 s = vec2(1.0, 1.7320508);
  vec2 a = mod(p, s) - s * 0.5;
  vec2 b = mod(p + s * 0.5, s) - s * 0.5;
  vec2 g = dot(a, a) < dot(b, b) ? a : b;   // offset to the nearest hex centre
  // HEXAGONAL distance, not euclidean. length(g) is a circle inscribed in the
  // cell, so the pane came out as a field of round bumps with no six-sided
  // anything — the max-projection metric traces the real cell wall, and hits
  // 0.5 exactly on it, so the tile can have flat faces and straight seams.
  vec2 q = abs(g);
  float d = max(q.x, q.x * 0.5 + q.y * 0.8660254);
  return smoothstep(0.5, 0.33, d);          // flat hex face, bevel, then seam
}

// 11: Jello (fat wobbly gummy domes — glass pixel gone soft; it jiggles like
// set jelly). Falls through to the generic refraction path (no grout/solid-tile
// branch), so the image bends THROUGH each dome like a bank of little lenses.
float mapJello(vec2 p) {
  // Undulate the lattice so the cells read as soft set jelly, not a rigid grid.
  // seedOrbit loops on uPhase, so an exported GIF stays seamless and a still
  // frame just gets a fixed, organic wobble.
  p += 0.10 * vec2(
    sin(p.y * 2.7 + 6.2831853 * seedOrbit(vec2(7.0), 1.0).x),
    cos(p.x * 2.7 + 6.2831853 * seedOrbit(vec2(23.0), 1.0).y)
  );
  vec2 f = abs(fract(p) - 0.5) * 2.0;          // 0 centre, 1 edge
  // Gummy roundness: squircle power ~2.4 is far rounder than pixel's 6, so the
  // cell is a soft blob rather than a crisp tile.
  float d = clamp(pow(pow(f.x, 2.4) + pow(f.y, 2.4), 1.0 / 2.4), 0.0, 1.0);
  // Fat hemispherical bulge = the jelly dome; the 0.65 power flattens the crown
  // and rounds the shoulders so it magnifies like a wobbly lens, not a spike.
  float dome = pow(max(0.0, 1.0 - d * d), 0.65);
  // Splay spreads the domes toward one another: high = they fill the grout and
  // nearly touch (packed jelly), low = separate blobs with dark seams between.
  float sp = clamp(uSplay / 100.0, 0.0, 2.0);
  return dome * smoothstep(1.02 + sp * 0.10, 0.90 - sp * 0.22, d);
}

// ── Coverage: HOW MUCH GLASS IS IN FRONT OF THE IMAGE ──
// Coverage is not opacity. The glass that is still there bends, splits and
// glints at FULL strength; there is simply less of it, and the bare image shows
// through where it isn't. Each style drops its own structural unit — whole
// reeds for fluted, rows for chevron, tiles for the grids, organic patches for
// liquid — picked by a stable per-cell rank, so winding coverage down uncovers
// the picture cell by cell instead of dimming the whole pane (the mark-thinning
// rule in engine/coverage.ts, same idea as stippling's dot rank test).
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float coverageMask(vec2 p) {
  if (uCov >= 0.999) return 1.0;
  if (uCov <= 0.001) return 0.0;
  float rank;
  if (uStyle == 1) {
    rank = hash21(vec2(floor(p.x), 0.0));          // fluted: whole reeds
  } else if (uStyle == 7) {
    rank = hash21(vec2(0.0, floor(p.y)));          // chevron: whole rows
  } else if (uStyle == 3) {
    rank = clamp(noise(p * 0.15) * 2.2 + 0.5, 0.0, 1.0); // liquid: soft patches
  } else if (uStyle == 10) {
    vec2 s = vec2(1.0, 1.7320508);                 // hexagon: whole cells
    vec2 a = mod(p, s) - s * 0.5;
    vec2 b = mod(p + s * 0.5, s) - s * 0.5;
    vec2 c = dot(a, a) < dot(b, b) ? p - a : p - b;
    rank = hash21(floor(c * 4.0 + 0.5));
  } else {
    rank = hash21(floor(p));                       // grid + voronoi cells
  }
  // Soft 0.1-wide window so a cell grows in as the slider crosses its rank,
  // instead of popping. Outside the window it is fully glass or fully bare.
  return clamp((uCov - rank) / 0.1, 0.0, 1.0);
}

// Value noise on hash21, 0..1. The frost grain needs this rather than the
// gradient noise() above: gradient noise is ~0-centred and its amplitude
// collapses at the 2-3 pixel scale a ground-glass surface lives at, which
// leaves the pane looking smooth instead of etched.
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

/** Height of the ground-glass surface at a screen-pixel position. */
float frostGrain(vec2 p) {
  return vnoise(p) * 0.6 + vnoise(p * 2.3 + 11.0) * 0.4;
}

// ── Reeded pane in motion (style 1 only) ────────────────────────────────────
// A reeded panel animates by MOVING THE GLASS, not the picture: the pane shifts
// sideways in front of a fixed image, and each reed drags its own vertical slice
// of that image along with it, squeezing and releasing as it goes. That is the
// whole look of real fluted glass in motion, and it costs nothing extra — the
// normals are already derived from this height field, so shifting the field
// shifts the refraction with it.
//
// The motion is a ONE-WAY GLIDE, not a rock. A sway reverses, and a reversal is
// the one thing a sheet of glass sliding past you never does — the picture
// squeezes open and then unwinds back through exactly the states it came from,
// which reads as a wobble rather than as travel.
//
// Travel loops anyway, for free: mapFluted is periodic in p.x with period 1
// (fract), so shifting the pane by EXACTLY ONE REED over a cycle returns the
// height field to itself. uPhase runs 0..1 per animSpeed, so shifting p.x by
// uFlow * uPhase is a constant-velocity glide with a seamless export loop — no
// turnaround needed to close it.
//
// The generic flow-film noise is deliberately NOT used here: it is isotropic, so
// it puts y-structure into a surface whose entire read is "no y-structure", and
// the reeds turn to mush. Instead:
//   1. GLIDE — one reed per cycle, in the direction uFlow picks out of the
//      Animation Style vector. Each lens hands its slice of the image to its
//      neighbour at the seam and keeps going.
//   2. BOW — a lateral wave running down the reed axis, so the reeds are
//      hand-pulled rather than machine-straight and the refracted slice crawls
//      down each column. Amplitude is small (0.06 cell) on purpose: it adds
//      ~2% y-slope, enough to see, far too little to break the vertical read
//      or to wake the tilt-gated sheen into a haze. Its phase advances with the
//      glide (one cycle per loop), so it travels with the pane instead of
//      standing still and pulsing.
// Static reed wave: curves the vertical reeds by shifting each column of the
// pane sideways as a function of y. uReedWave 0 = straight (unchanged); higher
// bends the reeds into waves / folds. Applied before flutedPane's animation bow.
vec2 flutedReeds(vec2 p) {
  p.x += (uReedWave / 100.0) * 0.20 * sin(p.y * 1.2);
  return p;
}

vec2 flutedPane(vec2 p) {
  float a = uPhase * 6.2831853;
  p.x += uFlow * uPhase;
  p.x += 0.06 * sin(p.y * 0.35 + a) * uAnimAmt;   // bow: an amplitude, scalable
  return p;
}

// Get height based on style
float getHeight(vec2 p) {
  float h = 0.0;
  if (uStyle == 0) h = mapDiamond(p);
  else if (uStyle == 1) h = mapFluted(uTime > 0.0 ? flutedPane(flutedReeds(p)) : flutedReeds(p));
  else if (uStyle == 2) h = mapHammered(p);
  else if (uStyle == 3) h = mapLiquid(p);
  else if (uStyle == 4) h = mapPixel(p);
  else if (uStyle == 5) h = mapRipple(p);
  else if (uStyle == 6) h = mapCrackle(p);
  else if (uStyle == 7) h = mapChevron(p);
  else if (uStyle == 8) h = mapSeedy(p);
  else if (uStyle == 9) h = mapCross(p);
  else if (uStyle == 10) h = mapHex(p);
  else h = mapJello(p);

  // No shared "flow film" any more. It was isotropic noise added to EVERY
  // texture's height, on its own non-looping uTime clock: a second motion
  // running crosswise to whatever the texture itself was doing, which is what
  // made the animated pane read as a shimmering overlay rather than as glass
  // moving. Each map now carries its own one-way motion (SIGNATURE MOTION).
  return h;
}

// Calculate normal map via finite difference
vec3 getNormal(vec2 p) {
  vec2 e = vec2(0.01, 0.0);
  float hx = getHeight(p + e.xy) - getHeight(p - e.xy);
  float hy = getHeight(p + e.yx) - getHeight(p - e.yx);
  return normalize(vec3(-hx, -hy, 0.15)); // Z controls steepness
}

// ── Highlights: SCREEN, never sum ───────────────────────────────────────────
// Specular light on glass has to be added in a way that has somewhere to go. A
// straight col += highlight has nowhere to go once a pixel is already near
// white: it clips, and every bright region of the picture — a sky, a cloud, a
// blown background — collapses into one flat white shape with the glass texture
// erased out of it. That is the white-on-white the sheen, the glint and the
// caustics were all printing on top of each other.
//
// Screen scales the addition by the headroom left in each channel:
//   out = 1 - (1 - base)(1 - light)
// On a midtone it is within a few percent of the sum, so the highlights read
// exactly as strong as before. On something already at 0.95 it can only move
// the last 0.05, so bright areas keep their structure instead of saturating.
// It can never exceed 1, so the clamp after it is now belt-and-braces.
vec3 addLight(vec3 base, vec3 light) {
  return 1.0 - (1.0 - base) * (1.0 - clamp(light, 0.0, 1.0));
}

vec3 getSample(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(c, 0.0, 1.0);
}

// Snell's law through the front face of a pane, then walk the bent ray down to
// the back face. Returns where it lands, as a lateral offset in the same units
// as the pattern grid (cells), for a pane thick cells deep.
//
// This is what makes a reed behave like a LENS instead of a smear. Offsetting
// along the surface normal — what the generic path does — is a displacement that
// grows without bound as the surface steepens, so the seams tear. A refracted
// ray cannot do that: bending is capped by the index ratio, so the offset stays
// finite right into the seam, and because it varies smoothly from zero at the
// reed's flat centre to its maximum at the rim, each reed gathers a wide slice
// of the scene and squeezes it into its own width. That compression is the whole
// optical signature of fluted glass.
vec2 lensOffset(vec3 I, vec3 N, float eta, float thick) {
  vec3 T = refract(I, N, eta);
  // refract() returns 0 on total internal reflection. Entering a denser medium
  // it cannot happen, but eta is slider-driven, so guard rather than divide by
  // a vanishing z and throw the sample to infinity.
  if (T.z > -1e-4) return vec2(0.0);
  return T.xy / (-T.z) * thick;
}

void main() {
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 uv = vUV;
  vec2 p = uv * aspect;
  
  // Base scale (controlled by slider)
  float scale = mix(5.0, 80.0, uScale);
  p *= scale;

  // Into pattern space. Everything below — height maps, coverage ranks, the
  // reed's analytic normal — is evaluated on p, i.e. on a pane milled along
  // the x axis; the rotation lives entirely in this one transform and its
  // inverse on the normal. aspect is already folded in, so the units are
  // isotropic and a rotation here does not shear the pattern.
  mat2 toPat = rot2(-uAngle);
  mat2 toScreen = rot2(uAngle);
  p = toPat * p;

  // The pane slides. One shift, applied here rather than inside each map, so
  // the coverage ranks travel with the glass — the cells that are missing stay
  // missing from the SAME reeds/tiles as the sheet moves, instead of the holes
  // standing still while the pattern walks through them.
  p += uDrift * uPhase;

  // Where there is no glass at all, the image is untouched — one texture read,
  // no optics, no ghosting.
  float glass = coverageMask(p);
  if (glass <= 0.001) {
    outColor = vec4(getSample(uv), 1.0);
    return;
  }

  // ── Surface normal ──
  // Fluted gets an ANALYTIC normal instead of the finite-difference one. A reed
  // is a known half-round, so its unit normal is exactly (x, 0, sqrt(1-x\xb2)) at
  // horizontal offset x — no epsilon, no sampling error, and it stays unit right
  // into the seam. getNormal cannot: mapFluted's slope runs to infinity at the
  // seam, and normalize(vec3(-hx, -hy, 0.15)) then pins the normal flat against
  // the surface, so every pixel near a seam gets the same maximal sideways
  // shove. That plateau is the tearing/smearing at the reed edges — a saturated
  // displacement, not a lens.
  float aPhase = uPhase * 6.2831853;
  vec3 n;
  float reedZ = 1.0;   // cos of the incidence angle across the reed, fluted only
  if (uStyle == 1) {
    vec2 pw = flutedReeds(p);
    vec2 pa = (uTime > 0.0) ? flutedPane(pw) : pw;
    float reedX = fract(pa.x) * 2.0 - 1.0;
    reedZ = sqrt(max(1e-4, 1.0 - reedX * reedX));
    // The reed tilts off vertical by the bow (animation) plus the wave (static),
    // each the d/dy of its own sideways shift, so the normal follows the curve.
    float bowSlope = 0.06 * 0.35 * cos(p.y * 0.35 + aPhase)
                   + (uReedWave / 100.0) * 0.20 * 1.2 * cos(p.y * 1.2);
    n = normalize(vec3(reedX, reedX * bowSlope, reedZ));
  } else {
    n = getNormal(p);
  }
  // Back to screen space. The normal was built on the unrotated pane, so every
  // optical term downstream (refraction offsets, the Fresnel rim, the key-light
  // dot products) would otherwise light and bend a surface facing the wrong way.
  // n.z is the rotation axis and is untouched.
  n.xy = toScreen * n.xy;

  // ── Optics ──
  // Refraction vector (bend amount)
  // uDepth is the glass thickness: a thicker pane throws the refracted image
  // further. 100 = neutral, so every existing style renders exactly as before.
  vec2 ref = n.xy * uRefract * 0.05 * (uDepth / 100.0);

  // Dispersion: R/B refract at different indices. Own throw along the surface
  // normal so it stays visible even at low refraction (was ref*disp — a product
  // of two small terms that collapsed to sub-pixel and read as dead).
  vec2 dispOffset = n.xy * uDispersion * 0.2;
  vec3 col = vec3(0.0);

  if (uStyle == 1) {
    // ── REEDED: real cylindrical-lens refraction ──
    // Snell through the reed's front face, down through the pane, out the flat
    // back. The bend is bounded by the index ratio and reaches ~1.3 reed-widths
    // at the seam, so a reed images roughly 2.5x its own width of scene into
    // itself: squeezed, and handed over to its neighbour at the seam. That
    // squeeze-and-handover is what a real fluted panel does to what is behind
    // it, and it is not something a shift-along-the-normal can imitate.
    //
    // Colour spread is NOT a separate pass here. R/G/B simply travel at three
    // different indices, the way they do in a real pane, so the split falls out
    // of the same refraction: zero where the reed is flat, widest where it turns
    // hardest at the seam. That angle-dependence IS what colour through thick
    // glass looks like. The constant normal-offset it replaces put identical
    // fringing on flat glass and curved alike, which reads as a registration
    // error rather than dispersion.
    //
    // The index split is exaggerated well past real crown glass (Abbe ~64 puts
    // the true R-to-B spread under a pixel here). This is a stylizer: the slider
    // is calibrated to be visible, not to be spectroscopically honest.
    float ior = 1.5;
    float spread = uDispersion * 0.35;    // R↔B index split
    // Pane depth, in reed-widths. CONSTANT while animating: the old cos-driven
    // "breathing" was keyed to the sway's turnarounds, and with the pane now
    // gliding one way at a constant speed there is no turnaround for it to
    // belong to — it survived only as the bend pumping in and out on its own
    // clock, which is the pulsing this glide is meant to be rid of.
    float thick = uRefract * 1.1;

    vec3 I = vec3(0.0, 0.0, -1.0);
    vec2 uvScale = 1.0 / (aspect * scale);   // reed-widths → UV
    // Green is the reference ray; frost and anything else downstream scatters
    // around where the image actually landed, not around the old fudge vector.
    ref = lensOffset(I, n, 1.0 / ior, thick) * uvScale;
    col.r = getSample(uv + lensOffset(I, n, 1.0 / (ior - spread), thick) * uvScale).r;
    col.g = getSample(uv + ref).g;
    col.b = getSample(uv + lensOffset(I, n, 1.0 / (ior + spread), thick) * uvScale).b;

    // Beer-Lambert through the reed, ACHROMATIC. The ray crosses more glass the
    // steeper it enters, so the seams go deep and dense while the reed centres
    // stay clear — that thickness cue is worth keeping.
    //
    // The absorption used to be tinted (vec3(0.055, 0.020, 0.045)), i.e. real
    // bottle-glass green: red out fastest, green surviving. Two problems, and
    // both got worse the further Bend went up. The cast rides path, which is
    // proportional to thick = uRefract, and the old form multiplied by
    // uRefract a SECOND time — so the hue deepened with the square of Bend, and
    // a bend slider that repaints the picture teal is a colour control wearing
    // the wrong label. This is meant to read as clear glass; density is a
    // thickness cue, hue is not.
    //
    // Linear in path (not path times uRefract) and equal in all three channels: at
    // Bend 200 the seams sit at ~0.85 and the reed centres at ~0.96, a visible
    // pane without a colour of its own.
    float path = thick / max(0.22, reedZ);
    col *= exp(-path * 0.018);
  } else if (uStyle == 4) {
    // ── Glass pixels: each tile is a solid slab of glass showing one colour ──
    float hgt = getHeight(p);
    // floor(p) is a cell index in PATTERN space; the UV it names is only correct
    // once it is rotated back out, or every tile samples its colour from
    // somewhere else in the picture as soon as the pane is turned.
    vec2 cellUV = (toScreen * (floor(p) + 0.5)) / (aspect * scale);
    // tile colour: sampled at cell centre, gently lensed by the local normal
    vec2 lens = ref * 0.35;
    // chromatic split: per-channel zoom around the tile centre (fringes at edges)
    vec2 dv = (uv - cellUV) * uDispersion * 0.6;
    vec3 tile;
    tile.r = getSample(cellUV + lens + dv).r;
    tile.g = getSample(cellUV + lens).g;
    tile.b = getSample(cellUV + lens - dv).b;
    // at the bevelled rim the glass refracts through to the real image below
    vec3 seen;
    seen.r = getSample(uv + ref + dispOffset).r;
    seen.g = getSample(uv + ref).g;
    seen.b = getSample(uv + ref - dispOffset).b;
    float body = smoothstep(0.15, 0.75, hgt);
    col = mix(seen, tile, body);
    // internal depth: faint gradient toward the lit corner of each tile
    vec2 fc = fract(p) - 0.5;
    col += (0.06 - (fc.x + fc.y) * 0.06) * hgt * (0.3 + uReflect);
    // grout between tiles
    col *= mix(0.22, 1.0, smoothstep(0.0, 0.3, hgt));
  } else {
    col.r = getSample(uv + ref + dispOffset).r;
    col.g = getSample(uv + ref).g;
    col.b = getSample(uv + ref - dispOffset).b;
  }

  // ── Glass optics: environment reflection + Fresnel rim + ridge glints ──
  // What sells "glass" is not the bent image, it is the way a smooth dielectric
  // surface reflects its surroundings and lights up at grazing angles.
  vec3 viewDir  = vec3(0.0, 0.0, 1.0);
  // Signature animation: the key light slowly orbits, so glints and sheen
  // travel across the ridges — light playing through real glass. Static when
  // not animating (uTime == 0 → fixed top-left key).
  float la = uTime * 0.9;
  vec3 lightDir = normalize(vec3(-0.6 + 0.5 * sin(la), 0.8, 0.55 + 0.35 * cos(la)));
  vec3 halfDir  = normalize(lightDir + viewDir);

  // Fresnel: steep parts of the surface (small n.z) reflect much more than the
  // flat parts. This is the single biggest "glassy" cue — bright, crisp rims.
  float fres = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);

  // Reeded and chevron are CLEAR glass, and the cool cast every other style
  // wants is exactly what breaks them. A diamond/hammered pane has scattered
  // steep facets, so a blue-white environment lands on a few of them and reads
  // as sky. A reed — or a chevron bar, which is the same reed sheared into a
  // zigzag — puts the same slope profile in EVERY column, so fres and tilt are
  // non-zero across the whole pane and that same cast becomes a flat blue film
  // over the picture. Neutral (achromatic) environment for those two, cool for
  // the rest — the light is still there, it just stops carrying a hue.
  bool clearGlass = (uStyle == 1 || uStyle == 7);

  // Fake environment reflected off the surface: cool sky up, warm floor down.
  // Reflect the view vector about the normal and read its vertical tilt.
  vec3 rvec = reflect(-viewDir, n);
  vec3 sky  = mix(clearGlass ? vec3(0.55)          : vec3(0.42, 0.50, 0.62),
                  clearGlass ? vec3(0.99)          : vec3(0.97, 0.99, 1.0),
                  clamp(rvec.y * 0.5 + 0.5, 0.0, 1.0));
  col = mix(col, sky, fres * (0.30 + 0.45 * uReflect));

  // Chromatic fringe on the reflective rim — thin rainbow edge of thick glass.
  // Signed (one channel up, the other down), so it goes on as a screen for the
  // rising channel and a straight subtract for the falling one. Summing both
  // turned a white rim into a solid red or cyan block: the up side clipped away
  // while the down side kept cutting, which is a hue shift, not a fringe.
  float fringe = fres * uDispersion * 0.25 * n.x;
  col = addLight(col, vec3(max(fringe, 0.0), 0.0, max(-fringe, 0.0)));
  col.r -= max(-fringe, 0.0);
  col.b -= max(fringe, 0.0);

  // Broad soft sheen across the whole facet — gated on how TILTED the facet is.
  // Without the gate this is a constant additive haze, not a highlight: a flat
  // pane has n = (0,0,1), so dot(n, halfDir) = halfDir.z = 0.86 and an exponent
  // of 6 leaves 0.41 of it standing. On fluted/cross the reed body is very
  // nearly flat (the semicircle only steepens at the seams) and mapFluted has
  // no y-slope at all, so that floor lands on EVERY pixel — a ~0.12 white-blue
  // lift over the whole frame, blacks included, which reads as a haze layer
  // sitting on the picture. fres and glint already self-gate this way (they go
  // to ~0 on a flat normal); sheen was the one term that did not.
  float tilt = 1.0 - n.z * n.z;   // 0 on a flat facet, ~0.45 at a reed seam
  float sheen = pow(max(dot(n, halfDir), 0.0), 6.0) * tilt;
  col = addLight(col, (clearGlass ? vec3(1.0) : vec3(0.9, 0.95, 1.0)) * sheen * (0.12 + 0.30 * uReflect));

  // Tight mirror glint on the ridge crests — the sharp sparkle of cut glass.
  // Self-gating on a FLAT facet (pow(0.86, 110) is nothing), but not on a
  // uniformly SLOPED one: the chevron bars all carry the same slope profile, so
  // whichever band of every single bar happens to line up with the key light
  // lights up at once and the "sparkle" becomes a repeating white stripe across
  // the frame. Gate it on tilt for the clear styles, so the glint can only ride
  // the steep part near a seam and the crown of each bar stays see-through.
  float glint = pow(max(dot(n, halfDir), 0.0), 110.0) * (clearGlass ? tilt : 1.0);
  col = addLight(col, vec3(glint * (0.5 + uReflect)));

  // Signature animation: slow caustic dapple drifting across the glass, like
  // light refracted through moving water. Only when animating.
  if (uTime > 0.0 && uStyle != 1) {
    float c = noise(p * 0.6 + vec2(uTime * 0.35, -uTime * 0.28));
    c += 0.5 * noise(p * 1.3 - uTime * 0.22);
    float caust = smoothstep(0.55, 1.0, c);
    col = addLight(col, vec3(0.85, 0.93, 1.0) * caust * 0.14 * (0.5 + uReflect));
  }
  // Reeded gets a directional sweep instead of the dapple: a soft vertical bar
  // of key light walking across the pane, lighting the crest of each reed as it
  // passes. The dapple is exactly wrong here — it is a broad blobby field, so on
  // a surface this flat it lands as an unlit additive wash (the haze, back
  // again) and its round shapes fight the reeds. The sweep is multiplied by
  // tilt, so it can only ever brighten curved glass and can never touch the
  // flat picture behind it.
  // It runs on uPhase and on the same direction vector as the pane's glide, so
  // the highlight travels with the glass rather than on a second unrelated
  // clock, and it loops with everything else.
  else if (uTime > 0.0) {
    // The bar travels along the Animation Style vector and WRAPS, rather than
    // sliding back and forth: fract() of the distance behind it puts it back on
    // the upstream edge the instant it leaves the downstream one, so it always
    // moves the same way and the cycle still closes exactly.
    float span = max(0.001, abs(uDir.x) + abs(uDir.y));
    float lo = min(0.0, uDir.x) + min(0.0, uDir.y);
    float c = (dot(uv, uDir) - lo) / span;
    // Wrapped signed distance to the bar, in -0.5..0.5.
    float bd = (fract(c - uPhase + 0.5) - 0.5) * 4.0;
    // squared by hand: pow() with a negative base is undefined in GLSL ES, and
    // bd is negative on one side of the bar.
    float bar = exp(-bd * bd);
    // White, not blue-white: this bar rides tilt, which on a reed is reedX\xb2 —
    // non-zero over most of every column, so any hue here paints the whole pane.
    col = addLight(col, vec3(bar * tilt * (0.15 + 0.35 * uReflect)));
  }

  col = clamp(col, 0.0, 1.0);

  // ── FROST — etched/sandblasted glass, not a blur ──
  // Real frosted glass is a field of microscopic facets: each one bends the ray
  // its own way, so what reaches the eye is the AVERAGE of many directions. Fine
  // detail dissolves into broad colour fields while the SURFACE itself stays
  // sharp and sparkles. The old 4-tap symmetric box could not do that — a clean
  // low-radius blur keeps the picture legible through it and reads as "slightly
  // out of focus", never as etched glass.
  //
  // Two parts, and both matter:
  //   1. SCATTER — 16 taps on a golden-angle spiral whose phase is hashed per
  //      pixel, so neighbouring pixels sample different directions (the same
  //      stochastic trick as depth-of-field sampling). sqrt(i) spacing keeps the
  //      density uniform across the disc instead of piling up in the middle.
  //   2. GRAIN — the ground surface itself: fine noise with lit tops and shaded
  //      pits, so the pane is a physical rough thing in front of the picture.
  if (uFrost > 0.0) {
    // frost\xb2 so the low end stays a light haze and the top goes properly milky.
    float rad = uFrost * uFrost * 0.085;
    float ar = uRes.x / uRes.y;                  // keep the scatter disc round
    float a0 = hash21(floor(gl_FragCoord.xy)) * 6.2831853;
    vec3 acc = vec3(0.0);
    float wsum = 0.0;
    for (int i = 0; i < 16; i++) {
      float fi = (float(i) + 0.5) / 16.0;
      float ang = a0 + float(i) * 2.39996323;    // golden angle → even coverage
      vec2 dir = vec2(cos(ang), sin(ang) * ar);
      float wgt = 1.0 - fi * 0.5;                // mild centre bias
      acc += getSample(uv + ref + dir * sqrt(fi) * rad) * wgt;
      wsum += wgt;
    }
    vec3 diffuse = acc / wsum;

    // Forward scatter: etched glass throws light on, so it lifts and washes out
    // rather than just softening.
    diffuse = mix(diffuse, vec3(dot(diffuse, vec3(0.299, 0.587, 0.114))), uFrost * 0.28);
    diffuse += vec3(0.05, 0.055, 0.065) * uFrost;

    col = mix(col, diffuse, clamp(uFrost * 1.3, 0.0, 1.0));

    // The ground surface is a REAL surface, not a brightness overlay. Build its
    // normal from the grain gradient and light it with the same key the rest of
    // the pane uses: pebbles then shade directionally (lit on the key side, dark
    // opposite) and throw a tiny specular sparkle. Adding/subtracting luminance
    // by height instead just looks like noise laid on a blurred photo, which is
    // the thing that did not read as etched glass.
    // Measured in screen pixels, so the grain is the glass's own and does not
    // scale with the macro pattern.
    vec2 gp = gl_FragCoord.xy * 0.34;
    float gx = frostGrain(gp + vec2(0.7, 0.0)) - frostGrain(gp - vec2(0.7, 0.0));
    float gy = frostGrain(gp + vec2(0.0, 0.7)) - frostGrain(gp - vec2(0.0, 0.7));
    vec3 gn = normalize(vec3(-gx, -gy, 0.5));
    float gdiff = clamp(dot(gn, lightDir), 0.0, 1.0);
    float gspec = pow(max(dot(gn, halfDir), 0.0), 40.0);
    col *= mix(1.0, 0.70 + 0.58 * gdiff, uFrost);
    col = addLight(col, vec3(gspec * uFrost * 0.55));
    col = clamp(col, 0.0, 1.0);
  }

  // ── Fog / Haze ──
  if (uFog > 0.0) {
    col = mix(col, vec3(0.95, 0.97, 1.0), uFog * 0.8);
  }

  // Partially-covered cells (the slider mid-crossing a cell's rank) blend back
  // to the bare image; fully-covered cells keep the glass exactly as computed.
  if (glass < 0.999) col = mix(getSample(uv), col, glass);

  outColor = vec4(col, 1.0);
}`,I=!1,M=null,L=null,D=null,F=null,B=null,G={};function V(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("liquidglass shader:",e.getShaderInfoLog(o)),null)}let O="liquidglass";function N(){(0,C.releaseContext)(L),(0,C.forgetGL)(O),I=!1,M=null,L=null,D=null,(0,k.forgetSourceTex)(F),F=null,B=null}let X={0:[1,1],4:[1,1],7:[1,1],9:[1,1],10:[1,1.7320508]},z={diamond:0,fluted:1,hammered:2,liquid:3,pixel:4,ripple:5,crackle:6,chevron:7,seedy:8,cross:9,hexagon:10,jello:11};e.s(["renderLiquidGlass",0,function(e,t,r,i,n,s=1){if(!e.source||!function(){if(I)return!1;if(L&&!L.isContextLost())return(0,C.touchGL)(O,N),!0;if(L&&N(),"u"<typeof document)return!1;try{(M=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),N()}),(0,C.touchGL)(O,N);let e=M.getContext("webgl2",{alpha:!0,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return I=!0,!1;let t=V(e,e.VERTEX_SHADER,P),a=V(e,e.FRAGMENT_SHADER,U);if(!t||!a)return I=!0,!1;let o=e.createProgram();if(e.attachShader(o,t),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return console.error("liquidglass link:",e.getProgramInfoLog(o)),I=!0,!1;for(let t of["uSrc","uRes","uTime","uPhase","uStyle","uScale","uRefract","uReflect","uDispersion","uFrost","uFog","uCov","uContrast","uBright","uInvert","uAngle","uDir","uFlow","uDrift","uAnimAmt","uDepth","uSplay","uReedWave"])G[t]=e.getUniformLocation(o,t);let r=e.createVertexArray();e.bindVertexArray(r);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),F=n,B=o,L=e,D=r,!0}catch(e){return console.error("liquidglass init:",e),I=!0,!1}}())return;let l=L,c=e.animated&&null!=n,u=3e3/Math.max(300,e.animSpeed||3e3),h=r,f=i;if(c&&s<=1){let e=Math.max(r,i);if(e>1440){let t=1440/e;h=Math.max(1,Math.round(r*t)),f=Math.max(1,Math.round(i*t))}}(M.width!==h||M.height!==f)&&(M.width=h,M.height=f),l.viewport(0,0,h,f),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),l.useProgram(B),l.bindVertexArray(D),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,F),(0,k.uploadSourceTex)(l,F,e,(0,a.effectFrame)(e)),l.uniform1i(G.uSrc,0),l.uniform2f(G.uRes,h,f);let d=(0,o.animAmount)(e,n);l.uniform1f(G.uTime,c?n/1e3*u*d:0),l.uniform1f(G.uPhase,c&&d>0?n/Math.max(300,e.animSpeed||3e3)%1:0),l.uniform1f(G.uAnimAmt,d);let m=z[e.glassStyle]??0;l.uniform1i(G.uStyle,m);let p=(e.glassAngle??0)*Math.PI/180;l.uniform1f(G.uAngle,p);let g=(0,_.scanDir)(e.animPreset);l.uniform2f(G.uDir,g.vx,g.vy);let v=Math.cos(p),x=Math.sin(p),b=g.vx*v+g.vy*x,w=-g.vx*x+g.vy*v;l.uniform1f(G.uFlow,.15>Math.abs(b)?-1:-Math.sign(b));let y=c&&d>0?X[m]:void 0;l.uniform2f(G.uDrift,y?-Math.round(b)*y[0]:0,y?-Math.round(w)*y[1]:0);let T=Math.min(1,Math.max(0,(e.fontSize-3)/77));l.uniform1f(G.uScale,1-T);let A=(0,S.coverageAmount)(e);l.uniform1f(G.uRefract,e.glassRefraction/100),l.uniform1f(G.uReflect,e.glassReflection/100),l.uniform1f(G.uDispersion,e.glassDispersion/100),l.uniform1f(G.uFrost,e.glassFrost/100),l.uniform1f(G.uFog,e.glassFog/100),l.uniform1f(G.uDepth,e.glassDepth??100),l.uniform1f(G.uSplay,e.glassSplay??100),l.uniform1f(G.uReedWave,e.glassReedWave??0),l.uniform1f(G.uCov,A);let E=259*(e.contrast+255)/(255*(259-e.contrast));l.uniform1f(G.uContrast,E),l.uniform1f(G.uBright,e.brightness/100),l.uniform1f(G.uInvert,+!!e.invert),l.drawArrays(l.TRIANGLES,0,3),t.drawImage(M,0,0,h,f,0,0,r,i)}],76157)},27771,56425,48852,76028,72632,63238,e=>{"use strict";var t=e.i(30787),a=e.i(86168),o=e.i(81372),r=e.i(69160),i=e.i(65443);let n=0,s=0,l=null,c=null;e.s(["renderLattice",0,function(e,u,h,f,d,m=1){let p;if(!e.source)return;let g=(0,r.coverageAmount)(e),v=(e.latticeResolution??40)/100,x=(e.latticeThreshold??60)/100,b=(e.latticeNodeSize??20)/100,w=(e.latticeWireThickness??15)/100,y=(e.latticeWireOpacity??70)/100,T=e.latticeConnections??"both",A=e.latticeColorMode??"source",E=(e.latticeBloom??50)/100,R=(e.latticeDimming??40)/100,S=Math.max(0,e.latticeBlur??0)*m*g,_=Math.max(4,Math.round((40-36*v)*m));for(;(Math.floor(h/_)+1)*(Math.floor(f/_)+1)>9e4;)_++;let C=Math.floor(h/_)+1,k=Math.floor(f/_)+1,P=259*(e.contrast+255)/(255*(259-e.contrast)),U=e.brightness/100,I=!!e.invert;u.save();let M=[];0!==e.contrast&&M.push(`contrast(${P.toFixed(4)})`),I&&M.push("invert(1)");let L=M.length?M.join(" "):"none";(0,a.drawBlurredPlate)(u,e.source,h,f,S,L),u.restore(),R>0&&g>0&&(u.fillStyle=`rgba(0, 0, 0, ${.85*R*g})`,u.fillRect(0,0,h,f)),p=Math.min(1,600/Math.max(h,f)),n=Math.max(1,Math.round(h*p)),s=Math.max(1,Math.round(f*p));let D=(0,t.sampleFrame)(e,n,s);if(!D)return;let F=(e.latticeConfine??55)/100,B=F>0?(0,o.buildSubjectMask)(e.source,{tol:24+100*F,soft:45}):null,G=(e,t)=>!B||(0,o.sampleSubject)(B,e/h,t/f)>.35,V=(e,t)=>{let a=Math.min(n-1,Math.max(0,e/h*n|0)),o=(Math.min(s-1,Math.max(0,t/f*s|0))*n+a)*4,r=P*(D[o]-128)+128,i=P*(D[o+1]-128)+128,l=P*(D[o+2]-128)+128;I&&(r=255-r,i=255-i,l=255-l);let c=(.299*(r=Math.max(0,Math.min(255,r)))+.587*(i=Math.max(0,Math.min(255,i)))+.114*(l=Math.max(0,Math.min(255,l))))/255,u=r+255*U*1.5,d=i+255*U*1.5,m=l+255*U*1.5;return u*=1.35,d*=1.35,m*=1.35,u=Math.max(0,Math.min(255,u)),{r:u,g:d=Math.max(0,Math.min(255,d)),b:m=Math.max(0,Math.min(255,m)),lum:c}},O=Array(C*k),N=!!e.animated&&null!=d,X=N?d/Math.max(300,e.animSpeed||3e3):0,z=.15*(0,i.animAmount)(e,d);for(let e=0;e<k;e++)for(let t=0;t<C;t++){let a=t*_,o=e*_,{r,g:i,b:n,lum:s}=V(a,o),l=0;N&&(l=Math.sin(.05*a+X)*Math.cos(.05*o-.8*X)*z);let c=s+l,u=c>=x&&G(a,o);O[e*C+t]={x:a,y:o,col:t,row:e,r,g:i,b:n,lum:c,active:u}}if(g<1){let e=[];for(let t=0;t<O.length;t++)O[t].active&&e.push(t);let t=(e,t)=>{let a=43758.5453*Math.sin(127.1*e+311.7*t);return a-Math.floor(a)},a=e=>{var a,o;let r,i,n,s,l,c,u,h,f;return .7*O[e].lum+.3*(a=O[e].col/6,o=O[e].row/6,r=Math.floor(a),i=Math.floor(o),n=a-r,s=o-i,l=n*n*(3-2*n),c=s*s*(3-2*s),u=t(r,i),h=t(r+1,i),u+(h-u)*l+((f=t(r,i+1))-u)*c+(u-h-f+t(r+1,i+1))*l*c)};e.sort((e,t)=>a(t)-a(e));for(let t=Math.round(e.length*g);t<e.length;t++)O[e[t]].active=!1}let W=(e,t,a,o)=>{if("mono"===A)return`rgba(255, 255, 255, ${o})`;if("vivid"===A){let r=Math.max(e,t,a);if(r>0){let i=255/r;return`rgba(${Math.min(255,e*i)}, ${Math.min(255,t*i)}, ${Math.min(255,a*i)}, ${o})`}}return`rgba(${e}, ${t}, ${a}, ${o})`},H=(l||(c=(l=document.createElement("canvas")).getContext("2d")),c)?((l.width!==h||l.height!==f)&&(l.width=h,l.height=f),c.setTransform(1,0,0,1,0,0),c.clearRect(0,0,h,f),c):null;if(!H)return;H.lineCap="round",H.lineJoin="round",H.lineWidth=Math.max(.5,(.5+3*w)*m);let q=(e,t)=>{e.active&&t.active&&(H.strokeStyle=W((e.r+t.r)/2,(e.g+t.g)/2,(e.b+t.b)/2,y),H.beginPath(),H.moveTo(e.x,e.y),H.lineTo(t.x,t.y),H.stroke())},Y="ortho"===T||"both"===T,j="diag"===T||"both"===T;for(let e=0;e<k;e++)for(let t=0;t<C;t++){let a=O[e*C+t];a.active&&(Y&&t<C-1&&q(a,O[e*C+(t+1)]),Y&&e<k-1&&q(a,O[(e+1)*C+t]),j&&t<C-1&&e<k-1&&q(a,O[(e+1)*C+(t+1)]),j&&t>0&&e<k-1&&q(a,O[(e+1)*C+(t-1)]))}if(b>0){let e=Math.max(.5,(.5+4*b)*m);for(let t=0;t<O.length;t++){let a=O[t];if(!a.active)continue;H.fillStyle=W(a.r,a.g,a.b,1),H.beginPath();let o=e*(.5+.5*a.lum);H.arc(a.x,a.y,o,0,2*Math.PI),H.fill()}}u.save(),E>0&&l&&(u.filter=`blur(${(6*E*m).toFixed(2)}px)`,u.globalCompositeOperation="lighter",u.globalAlpha=Math.min(1,.4+.6*E),u.drawImage(l,0,0),u.filter="none",u.globalCompositeOperation="source-over",u.globalAlpha=1),l&&u.drawImage(l,0,0),u.restore()}],27771);var u=e.i(88884),h=e.i(97219),f=e.i(38848),d=e.i(24092);let m=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,p=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uRes;

uniform float uSensitivity; // 0..1 (threshold)
uniform float uThickness;   // 0..1 (dilation strength)
uniform float uSpeckle;     // 0..1 (noise grain)
uniform float uGrid;        // 0..1 (grid opacity)
uniform int uTheme;         // 0: cyanotype, 1: draft, 2: dark, 3: light
uniform float uContrast;
uniform float uBright;
uniform float uInvert;
uniform float uLod;         // mip level that matches the source -> canvas downscale
uniform float uStep;        // tap spacing in output px (holds line scale at export scale)

// Animation — signature "exposure develop" motion unique to Cyanotype. A UV
// exposure front sweeps across the print: lines ahead of it read
// faint/unexposed, lines behind are fully printed, and a bright chemical bloom
// blazes at the front itself. The whole print breathes once per cycle, like a
// sheet settling in the wash. Driven only by animated + animSpeed.
//
// WHICH WAY it sweeps is the Animation Style picker's job (engine/scanDir.ts),
// exactly as it is for CRT's beam: animStyle.ts already runs the same preset as
// a frame-wide wave over this engine's output, so a front hardcoded to the ↘
// diagonal travelled one way while the wave over it travelled another.
uniform float uAnim;          // 0 off, 1 on
uniform float uAnimTime;      // fract(animTimestamp / animSpeed), 0..1
uniform vec2  uSweepDir;      // unit travel vector, screen space y-down
uniform float uSweepMode;     // 0 linear, 1 wave (out), 2 ripple-in, 3 pulse
// HOW HARD the UV develops, 0..1 from the Animation panel's Intensity. It is
// the exposure gap — how faint the paper reads ahead of the front versus behind
// it — plus the bloom's heat and the breathe's depth, because those are the
// same physical thing: more light, more swing. At 0 the print is fully
// developed and dead still. Intensity used to reach this engine only through
// animStyle.ts, which dimmed the whole frame toward the backdrop in a SECOND
// wave on top of a sweep whose own depth was hardcoded — one slider, two
// unrelated motions. That pass now skips blueprint (see animStyle.ts).
uniform float uAnimAmt;

const float TAU = 6.2831853;

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// Hash for noise
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Smooth value noise — the slow wash unevenness of a hand-coated sheet.
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// The tone-piped source in colour — the floor Coverage lands the drawing on.
vec3 srcRGB(vec2 uv) {
  vec3 c = texture(uSrc, uv).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(c, 0.0, 1.0);
}

// Sample and apply contrast/brightness adjustments. Reads from uLod, not level
// 0: one output pixel can cover many source texels, and point-sampling those
// fed the Sobel film grain instead of structure.
float getLum(vec2 uv, float lod) {
  vec3 c = textureLod(uSrc, uv, lod).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(dot(c, LUMA), 0.0, 1.0);
}

// ── Edge detection helpers, all reading one 5x5 luminance cache ──
// 5x5 is the minimum window that lets us gaussian-blur BEFORE differentiating
// (3x3 blur) and still take a 3x3 Sobel at the centre and at its neighbours.
float lumAt(float L[25], int x, int y) { return L[(y + 2) * 5 + (x + 2)]; }

// 3x3 gaussian on the cache — denoise, so the gradient tracks shapes not speckle.
float blurAt(float L[25], int ox, int oy) {
  return (      lumAt(L, ox-1, oy-1) + 2.0*lumAt(L, ox, oy-1) +      lumAt(L, ox+1, oy-1)
         + 2.0*lumAt(L, ox-1, oy  ) + 4.0*lumAt(L, ox, oy  ) + 2.0*lumAt(L, ox+1, oy  )
         +      lumAt(L, ox-1, oy+1) + 2.0*lumAt(L, ox, oy+1) +      lumAt(L, ox+1, oy+1)) / 16.0;
}

// Sobel gradient on the raw cache at an offset (|ox|,|oy| <= 1), scaled to 0..1.
vec2 gradAt(float L[25], int ox, int oy) {
  float tl = lumAt(L, ox-1, oy-1), tc = lumAt(L, ox, oy-1), tr = lumAt(L, ox+1, oy-1);
  float cl = lumAt(L, ox-1, oy  ),                          cr = lumAt(L, ox+1, oy  );
  float bl = lumAt(L, ox-1, oy+1), bc = lumAt(L, ox, oy+1), br = lumAt(L, ox+1, oy+1);
  return vec2((tr + 2.0*cr + br) - (tl + 2.0*cl + bl),
              (bl + 2.0*bc + br) - (tl + 2.0*tc + tr)) * 0.25;
}

// One full detector pass over a cache.
//   .x = ridge-thinned edge strength at the centre
//   .y = strongest raw edge in the 4-neighbourhood (feeds thickness dilation)
vec2 edgeAt(float L[25]) {
  // Sobel over the BLURRED field: differentiating raw pixels turned every grain
  // speck into a contour.
  vec2 g = vec2(
    (blurAt(L, 1,-1) + 2.0*blurAt(L, 1,0) + blurAt(L, 1,1)) - (blurAt(L,-1,-1) + 2.0*blurAt(L,-1,0) + blurAt(L,-1,1)),
    (blurAt(L,-1, 1) + 2.0*blurAt(L, 0,1) + blurAt(L, 1,1)) - (blurAt(L,-1,-1) + 2.0*blurAt(L, 0,-1) + blurAt(L, 1,-1))
  ) * 0.25;
  float mag = length(g);

  // Weber-ish normalisation: the same luminance step reads as a stronger edge in
  // shadow than in highlight, so contours stop dropping out of dark areas.
  float norm = 0.55 + 0.45 * blurAt(L, 0, 0);

  // Non-max suppression — keep only the crest of each gradient ramp, so a soft
  // boundary draws ONE line instead of a wide smear.
  float mCtr = length(gradAt(L, 0, 0));
  vec2 dir = mag > 1e-5 ? g / mag : vec2(0.0);
  dir /= max(max(abs(dir.x), abs(dir.y)), 1e-5);   // snap to one of the 8 neighbours
  ivec2 d = ivec2(round(clamp(dir, -1.0, 1.0)));
  float mFwd = length(gradAt(L,  d.x,  d.y));
  float mBck = length(gradAt(L, -d.x, -d.y));
  float ridge = mix(0.35, 1.0, smoothstep(-0.02, 0.015, mCtr - max(mFwd, mBck)));

  float nb = max(max(length(gradAt(L, 1, 0)), length(gradAt(L,-1, 0))),
                 max(length(gradAt(L, 0, 1)), length(gradAt(L, 0,-1))));
  return vec2(mag * ridge, nb) / norm;
}
${r.COV_FIELD_GLSL}

void main() {
  vec2 px = uStep / uRes;

  // ── 1. Edge detection: two scales, blur -> Sobel -> ridge test ──
  // A photograph has almost no 1-pixel edges. A jaw, a nose, the turn of a
  // cheek are shading ramps spread over many pixels, so a single 1px kernel
  // scored them below any usable threshold and the print came back with nothing
  // but eyelashes. FINE catches detail, COARSE (3px spacing, one mip up) catches
  // the soft structural boundaries that make the drawing read as a drawing.
  float Lf[25];
  float Lc[25];
  for (int y = -2; y <= 2; y++) {
    for (int x = -2; x <= 2; x++) {
      vec2 o = vec2(float(x), float(y));
      Lf[(y + 2) * 5 + (x + 2)] = getLum(vUV + o * px,       uLod);
      Lc[(y + 2) * 5 + (x + 2)] = getLum(vUV + o * px * 3.0, uLod + 1.2);
    }
  }
  float cc = lumAt(Lf, 0, 0);

  vec2 ef = edgeAt(Lf);
  vec2 ec = edgeAt(Lc);
  // Coarse gradients accumulate over a wider baseline, so scale them back before
  // the two scales compete; max() keeps whichever scale actually saw the edge.
  float edgeC  = max(ef.x, ec.x * 0.45);
  float edgeNb = max(ef.y, ec.y * 0.45);

  // ── 2. Threshold + dilation (Thickening) ──
  // Threshold range is tuned to real normalised Sobel magnitudes (roughly
  // 0.01-0.2 on a photo), not the old 0.05-0.8 which sat above nearly every
  // gradient in the image.
  float edgeThresh = mix(0.085, 0.006, pow(uSensitivity, 0.6)); // high sensitivity = low threshold
  float band = edgeThresh * 0.55 + 0.004;
  float lineWeight = smoothstep(edgeThresh, edgeThresh + band, edgeC);

  // Real dilation: take the strongest edge in the 4-neighbourhood and blend it
  // in by thickness. The old version faked this from local luminance contrast,
  // which lit flat texture as line noise instead of widening actual contours.
  if (uThickness > 0.01) {
    float lineN = smoothstep(edgeThresh, edgeThresh + band, edgeNb);
    lineWeight = mix(lineWeight, max(lineWeight, lineN), uThickness);
  }
  lineWeight = clamp(lineWeight, 0.0, 1.0);

  // ── 2b. Animation: exposure develop sweep ──
  float lineGlow = 0.0; // chemical bloom at the exposure front
  float expoLift = 0.0; // UV light lifting the background under the front
  if (uAnim > 0.5) {
    // Position along the exposure axis: 0 where the front starts, 1 where it
    // finishes, in whichever layout the Style picker asked for. vUV is already
    // screen space with y down (see VS), so it feeds the scanDir.ts formulas
    // directly.
    float axis;
    if (uSweepMode > 2.5) {
      // Pulse: no front. Every pixel shares one coordinate, so the whole sheet
      // develops and blooms together instead of anything crossing the frame.
      axis = 0.0;
    } else if (uSweepMode > 0.5) {
      // Wave / ripple-in: a ring, normalised by the half-diagonal so it reaches
      // the corners exactly as the cycle ends.
      float r = min(1.0, length(vUV - 0.5) / 0.70710678);
      axis = uSweepMode > 1.5 ? 1.0 - r : r;
    } else {
      // Linear: project onto the travel vector, rebased so the most-upstream
      // corner is 0 and the most-downstream one is 1.
      float span = abs(uSweepDir.x) + abs(uSweepDir.y);
      float lo = min(0.0, uSweepDir.x) + min(0.0, uSweepDir.y);
      axis = (dot(vUV, uSweepDir) - lo) / max(span, 1e-4);
    }
    float front = fract(uAnimTime);          // exposure front travels 0 -> 1, loops

    // Wrap-aware signed distance from this pixel to the moving front.
    float dd = axis - front;
    dd -= floor(dd + 0.5);                    // nearest copy, in [-0.5, 0.5]

    // Bright chemical bloom at the front. Wide gaussian plus a wider, weaker
    // halo: a narrow band read as a hard bright stripe scanning the sheet,
    // because its falloff died inside a couple of pixels. The halo carries the
    // energy out far enough that the front has no visible edge at all.
    float bloom = exp(-dd * dd / 0.016) * 0.72
                + exp(-dd * dd / 0.075) * 0.28;

    // Develop ramp: fully printed just behind the front (dd < 0), fading to
    // faint/unexposed ahead of it (dd > 0). Never fully blank so the image
    // stays legible. Ramp is long and cubed-smooth (smoothstep of a smoothstep)
    // — the plain ramp's endpoints still kinked, and a kink in a slow-moving
    // gradient is exactly what shows up as a rough travelling line.
    float dev = smoothstep(0.34, -0.16, dd);
    float develop = dev * dev * (3.0 - 2.0 * dev);
    // Intensity IS the exposure floor: how faint the unexposed paper reads.
    // Anchored at 1.0 so 0 % leaves a finished, motionless print rather than
    // needing the Animated toggle to say the same thing twice. The default 60 %
    // lands on 0.49, i.e. within a hair of the 0.45 this was fixed at.
    float exposure = mix(mix(1.0, 0.15, uAnimAmt), 1.0, develop);

    // Whole sheet breathes once per cycle, like settling in the wash. Written
    // as a dip from 1.0 rather than a swing about 0.9 so the amplitude can
    // scale to nothing without also darkening the still frame.
    float breathe = 1.0 - 0.2 * uAnimAmt * (0.5 - 0.5 * sin(uAnimTime * TAU));

    lineWeight *= exposure * breathe;
    lineGlow = lineWeight * bloom * uAnimAmt;  // lines flare white as the front hits
    expoLift = bloom * uAnimAmt;               // background lightens under the front
  }

  // ── 3. Theme Colors ──
  // Cyanotype is a PHOTOGRAPHIC print; the other three themes are line art on a
  // flat sheet. The photo flag splits those two worlds for the rest of the shader.
  bool photo = (uTheme == 0);
  vec3 bgCol, lineCol;
  vec3 inkDeep = vec3(0.055, 0.105, 0.36); // shadow: near-navy Prussian blue
  if (photo) {
    // Prussian blue deposits in proportion to the light that reached the paper,
    // so the WHOLE tonal range prints and the subject is visible. Painting a flat
    // blue sheet and drawing contours on it lost the sitter completely.
    //
    // Two chromatic poles only, both blue — a real print has no white and no
    // neutral grey anywhere in it, which is why white lines read as fake.
    vec3 inkMid = vec3(0.17, 0.27, 0.66);  // midtone: full Prussian blue
    vec3 paper  = vec3(0.60, 0.68, 0.88);  // highlight: pale periwinkle, NOT white

    // Contact-print curve. The gamma lift comes FIRST and matters most: the
    // ferric coating renders high-key, so a dark negative still prints as an
    // airy mid-blue. Curving without lifting just gave a dim blue photo.
    // Skip the lift on a negative print — the frame is already bright there and
    // lifting it again washed the sheet out to near-white.
    float t = pow(clamp(cc, 0.0, 1.0), uInvert > 0.5 ? 1.0 : 0.55);
    t = smoothstep(0.06, 0.95, t);
    t = mix(t, t * t * (3.0 - 2.0 * t), 0.5); // gentle S: hold the shoulder soft
    bgCol = t < 0.5 ? mix(inkDeep, inkMid, t * 2.0) : mix(inkMid, paper, (t - 0.5) * 2.0);
    // Marks are more ink, never white: contours deepen the print like a second
    // exposure instead of scratching light lines over it.
    lineCol = inkDeep * 0.72;
  } else if (uTheme == 1) { // Draft
    bgCol = vec3(0.2, 0.25, 0.35); // Slate/faded indigo
    lineCol = vec3(0.9, 0.9, 0.85); // Off-white
  } else if (uTheme == 2) { // Dark
    bgCol = vec3(0.02, 0.05, 0.1); // Near black/navy
    lineCol = vec3(0.1, 0.7, 1.0); // Neon cyan
  } else { // Light
    bgCol = vec3(0.95, 0.95, 0.95); // Off-white
    lineCol = vec3(0.05, 0.2, 0.6); // Dark blue
  }

  // Invert Mapping = swap ink and paper (white-on-blue <-> blue-on-white).
  // Inverting the source luminance alone does nothing here: Sobel magnitude is
  // unchanged by |grad(1 - L)| == |grad(L)|, so the lines came out identical.
  // Cyanotype is exempt: its sheet is a tone ramp off the (already inverted)
  // luminance, so invert gives a negative print on its own. Swapping there would
  // just flood the frame white.
  if (uInvert > 0.5 && uTheme != 0) {
    vec3 swapCol = bgCol;
    bgCol = lineCol;
    lineCol = swapCol;
  }

  // ── 4. Speckle / Grain ──
  float n = hash21(vUV * uRes);
  // Add noise mostly to the background, and subtract slightly from lines to make them look hand-drawn/chemical
  float grainBg = (n - 0.5) * 0.3 * uSpeckle;
  float grainLine = (n - 0.5) * 0.8 * uSpeckle;

  if (photo) {
    // A real cyanotype is grainy everywhere: iron salts clump on the fibre, so
    // the noise is coarse and patchy, not a per-pixel dither. Two octaves —
    // fine speckle plus 2px clumps — then a slow wash mottle for the uneven
    // brush coating. Grain shows most in the mid and upper tones; the deepest
    // shadows are saturated and hide it.
    float clump = hash21(floor(vUV * uRes * 0.5) + 7.3);
    float mottle = vnoise(vUV * 9.0) - 0.5;
    float tone = dot(bgCol, LUMA);
    grainBg = ((n - 0.5) * 0.62 + (clump - 0.5) * 0.38) * 0.55 * uSpeckle * (0.35 + 0.85 * tone)
            + mottle * 0.14 * uSpeckle;
    grainLine = grainBg;
  }

  bgCol = clamp(bgCol + grainBg, 0.0, 1.0);
  // UV exposure: lighten the paper toward the line colour under the sweep front.
  bgCol = clamp(mix(bgCol, lineCol, expoLift * 0.18), 0.0, 1.0);
  
  // ── 5. Grid Overlay ──
  float grid = 0.0;
  if (uGrid > 0.0) {
    vec2 gridUV = vUV * uRes;
    // Major grid lines
    vec2 gm = fract(gridUV / 100.0);
    float major = step(0.98, gm.x) + step(0.98, gm.y);
    // Minor grid lines
    vec2 gs = fract(gridUV / 20.0);
    float minor = step(0.95, gs.x) + step(0.95, gs.y);
    
    grid = clamp(major * 0.6 + minor * 0.2, 0.0, 1.0) * uGrid;
  }

  // ── Compose ──
  // COVERAGE = HOW MUCH SHEET IS DRAWN — an in/out gate on the pixel (see
  // coverage.ts): inside the covered region the FULL print, outside it the
  // untouched tone-piped source. Never a translucent crossfade of the sheet.
  //
  // Staged (covStages) on the LINE-ART themes only: there the DRAWN LINES are
  // the marks and go down first, over the untouched photo; the flat SHEET
  // (paper + grid + speckle) is the substrate and washes in behind them over
  // the back half of the slider. One gate for both filled the frame with flat
  // colour before a single line was legible, which read as the background
  // arriving first.
  //
  // Cyanotype is exempt: its sheet is not a substrate, it IS the print (a blue
  // tone ramp of the photo itself). Staging it put the whole effect in the back
  // half of the slider — 0..50 moved 1% of the pixels, and 50..100 was a flat
  // crossfade over every pixel at once, i.e. the opacity fade Coverage is not
  // supposed to be. Both layers share ONE area gate instead, so the print
  // develops over a growing region and the rest stays untouched photo.
  float covG = srcCovGate(vUV);
  float covS = photo ? covG : uCovSub;

  // Sheet: grid sits on top of bg, below lines. On the photo print the grid is
  // faint drafting ink over the image, not a bright overlay burning through it.
  vec3 sheet = mix(bgCol, lineCol, grid * (photo ? 0.14 : 0.3));
  vec3 compCol = mix(srcRGB(vUV), sheet, covS);

  // Marks overlay everything. On the print they are a light second exposure —
  // full-strength contours turned the portrait into a neon wire drawing, which
  // is the opposite of a contact print.
  float markAmt = lineWeight * covG * (photo ? 0.40 : 1.0);
  compCol = mix(compCol, clamp(lineCol + grainLine, 0.0, 1.0), markAmt);
  // Crest glow — nudge lit lines toward white as the wave peaks.
  compCol = clamp(compCol + lineCol * lineGlow * 0.4 * covG, 0.0, 1.0);

  outColor = vec4(compCol, 1.0);
}`,g=!1,v=null,x=null,b=null,w=null,y=null,T=null,A={};function E(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("blueprint shader:",e.getShaderInfoLog(o)),null)}let R="blueprint";function S(){(0,h.releaseContext)(x),(0,h.forgetGL)(R),g=!1,v=null,x=null,b=null,w=null,y=null,T=null}e.s(["renderBlueprint",0,function(e,t,a,o,i,n=1){if(!e.source||!function(){if(g)return!1;if(x&&!x.isContextLost())return(0,h.touchGL)(R,S),!0;if(x&&S(),"u"<typeof document)return!1;try{(v=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),S()}),(0,h.touchGL)(R,S);let e=v.getContext("webgl2",{alpha:!0,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return g=!0,!1;let t=E(e,e.VERTEX_SHADER,m),a=E(e,e.FRAGMENT_SHADER,p);if(!t||!a)return g=!0,!1;let o=e.createProgram();if(e.attachShader(o,t),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return console.error("blueprint link:",e.getProgramInfoLog(o)),g=!0,!1;for(let t of["uSrc","uRes","uSensitivity","uThickness","uSpeckle","uGrid","uTheme","uCovField","uCovT","uCovSub","uContrast","uBright","uInvert","uAnim","uAnimTime","uSweepDir","uSweepMode","uAnimAmt","uLod","uStep"])A[t]=e.getUniformLocation(o,t);let r=e.createVertexArray();e.bindVertexArray(r);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let s=e.createTexture();return e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),y=s,w=n,T=o,x=e,b=r,!0}catch(e){return console.error("blueprint init:",e),g=!0,!1}}())return;let s=x;(v.width!==a||v.height!==o)&&(v.width=a,v.height=o),s.viewport(0,0,a,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.useProgram(T),s.bindVertexArray(b),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,w);let l=(0,d.uploadSourceTex)(s,w,e,(0,u.effectFrame)(e));s.uniform1i(A.uSrc,0);let c=e.source,_=Math.log2(Math.max((c.videoWidth||c.naturalWidth||c.width||a)/a,(c.videoHeight||c.naturalHeight||c.height||o)/o,1));s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),l&&s.generateMipmap(s.TEXTURE_2D),s.uniform1f(A.uLod,_),s.uniform1f(A.uStep,Math.max(1,n)),s.uniform2f(A.uRes,a,o);let C=0;"draft"===e.blueprintTheme?C=1:"dark"===e.blueprintTheme?C=2:"light"===e.blueprintTheme&&(C=3),s.uniform1i(A.uTheme,C),s.uniform1f(A.uSensitivity,(e.blueprintSensitivity??40)/100),s.uniform1f(A.uThickness,(e.blueprintThickness??20)/100),s.uniform1f(A.uSpeckle,(e.blueprintSpeckle??30)/100),s.uniform1f(A.uGrid,(e.blueprintGrid??25)/100);let k=(0,r.coverageAmount)(e),P=(0,r.covStages)(k),U=k<1?0===C?(0,r.solveSourceCoverage)(e,k,a,o,"coat"):(0,r.solveSourceCoverage)(e,P.marks,a,o,"nearness"):null;s.activeTexture(s.TEXTURE1),s.uniform1f(A.uCovT,(0,r.covUploadField)(s,y,U,!1)),s.uniform1i(A.uCovField,1),s.uniform1f(A.uCovSub,k<1?P.sub:1),s.activeTexture(s.TEXTURE0);let I=259*(e.contrast+255)/(255*(259-e.contrast));s.uniform1f(A.uContrast,I),s.uniform1f(A.uBright,e.brightness/100),s.uniform1f(A.uInvert,+!!e.invert);let M=e.animated&&void 0!==i;s.uniform1f(A.uAnim,+!!M);let L=e.animSpeed||3e3;s.uniform1f(A.uAnimTime,M?i/L%1:0);let[D,F,B]=(0,f.scanUniform)(e.animPreset);s.uniform2f(A.uSweepDir,D,F),s.uniform1f(A.uSweepMode,B),s.uniform1f(A.uAnimAmt,Math.min(1,Math.max(0,(e.animIntensity??60)/100))),s.drawArrays(s.TRIANGLES,0,3),t.drawImage(v,0,0)}],56425);let _=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,C=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uRes;
uniform float uTime;

uniform float uElevation; // 0..1 steepness / depth
uniform float uDensity;   // 0..1 number of contour lines
uniform float uFlow;      // 0..1 simplex noise distortion
uniform float uSmooth;    // 0..1 blur pass amount
uniform float uCov;       // 0..1 master Coverage: how much map is plotted
uniform int uTheme;       // 0:gold, 1:cyberpunk, 2:topsecret, 3:monochrome, 4:relief

uniform float uContrast;
uniform float uBright;
uniform float uInvert;
uniform vec3 uColor;

${r.COV_GLSL}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// Simplex noise (3D)
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){ 
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0 ); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  float n_ = 1.0/7.0; 
  vec3  ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
}

// The tone-piped source in colour — the floor Coverage lands the map on.
vec3 srcRGB(vec2 uv) {
  vec3 c = texture(uSrc, uv).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(c, 0.0, 1.0);
}

// Multi-tap blur for smoothness
float getBaseLum(vec2 uv) {
  vec3 c = texture(uSrc, uv).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(dot(c, LUMA), 0.0, 1.0);
}

float getSmoothLum(vec2 uv) {
  if (uSmooth <= 0.01) return getBaseLum(uv);
  
  float rad = mix(0.0, 0.02, uSmooth);
  float sum = 0.0;
  float w = 0.0;
  // 9-tap gaussian approx
  for(float x = -1.0; x <= 1.0; x++) {
    for(float y = -1.0; y <= 1.0; y++) {
      float weight = 1.0 / (1.0 + x*x + y*y);
      sum += getBaseLum(uv + vec2(x,y)*rad) * weight;
      w += weight;
    }
  }
  return sum / w;
}

float getElevation(vec2 uv) {
  float l = getSmoothLum(uv);
  
  // Inject flow noise.
  // Contour lines are level sets of this elevation, so displacing it by d sweeps
  // linesScale*d lines through every pixel. A fixed amplitude therefore strobes
  // harder and harder as Line Count climbs (0.3 * 160 = 48 lines per cycle).
  // Normalising by the contour spacing keeps the wobble moving the same ~2.4
  // lines at any density: organic at low counts, stable at high ones.
  if (uFlow > 0.0) {
    float linesScale = mix(8.0, 160.0, uDensity);
    float amp = 2.4 / linesScale;
    float n1 = snoise(vec3(uv * 3.0, uTime * 0.2));
    float n2 = snoise(vec3(uv * 6.0, uTime * 0.3));
    float n3 = snoise(vec3(uv * 15.0, uTime * 0.1)); // high freq squiggles
    float combinedNoise = (n1 + n2 * 0.5 + n3 * 0.25) * amp;
    l = mix(l, l + combinedNoise, uFlow);
  }
  
  // Apply elevation steepness curve
  return pow(clamp(l, 0.0, 1.0), mix(1.0, 3.0, 1.0 - uElevation));
}

void main() {
  vec2 px = 1.0 / uRes;
  
  // Calculate elevation and gradient (normals)
  float h = getElevation(vUV);
  float hX = getElevation(vUV + vec2(px.x*2.0, 0.0));
  float hY = getElevation(vUV + vec2(0.0, px.y*2.0));
  
  vec3 normal = normalize(vec3(h - hX, h - hY, mix(0.01, 0.2, 1.0 - uElevation)));
  
  // 3D Lighting setup
  vec3 lightDir = normalize(vec3(0.5, 0.5, 1.0));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfVector = normalize(lightDir + viewDir);
  
  float diff = max(dot(normal, lightDir), 0.0);
  float spec = pow(max(dot(normal, halfVector), 0.0), 64.0); // sharp specular
  
  // Contour lines — density sets line COUNT.
  // Instead of fwidth(f) which calculates differences in 2x2 blocks on the GPU and flickers
  // wildly when animated or high-density, we calculate the exact difference over 1 pixel
  // since we already explicitly sample getElevation for the normal.
  float linesScale = mix(8.0, 160.0, uDensity);
  float f = h * linesScale;
  float fw = linesScale * length(vec2(hX - h, hY - h)); // analytical 1-pixel gradient
  float edgeDist = min(fract(f), 1.0 - fract(f));  // 0 at a contour line
  float core = uTheme == 4 ? 0.07 : 0.045;         // fixed half-width, contour units
  float aa = min(fw * 1.2, 0.1);                   // pixel-scaled soft edge, capped
  float line = 1.0 - smoothstep(core, core + aa, edgeDist);
  line *= 1.0 - smoothstep(0.4, 0.9, fw);          // fade undersampled lines → no speckle
  // A contour is a level CROSSING, so it needs slope under it. Crushed shadows
  // and blown highlights clamp to exactly one value across whole regions, and
  // every pixel there shares a single phase — when that phase lands on a line
  // the region floods solid, then flips off as Line Count shifts the phase.
  line *= smoothstep(0.0, 0.003, fw);              // no slope, no line
  line = clamp(line, 0.0, 1.0);
  
  // Theme application
  vec3 bgCol, lineCol, specCol;
  
  if (uTheme == 0) { // Gold
    bgCol = vec3(0.05, 0.04, 0.03);
    lineCol = vec3(1.0, 0.8, 0.3);
    specCol = vec3(1.0, 0.9, 0.5);
  } else if (uTheme == 1) { // Cyberpunk
    bgCol = vec3(0.05, 0.0, 0.1);
    // Gradient lines based on height
    lineCol = mix(vec3(1.0, 0.0, 0.5), vec3(0.0, 1.0, 1.0), h);
    specCol = vec3(1.0, 0.5, 1.0);
  } else if (uTheme == 2) { // Top Secret
    bgCol = vec3(0.0, 0.05, 0.0);
    lineCol = vec3(0.1, 1.0, 0.2);
    specCol = vec3(0.5, 1.0, 0.5);
  } else if (uTheme == 3) { // Monochrome
    bgCol = vec3(0.02);
    lineCol = vec3(0.95);
    specCol = vec3(1.0);
  } else if (uTheme == 4) { // Relief
    // Soft volumetric background mapped to the elevation itself
    bgCol = vec3(mix(0.15, 0.85, h));
    // Etched black lines. We set it negative so it subtracts from the composition below.
    lineCol = vec3(-0.8);
    // Soft specular
    specCol = vec3(0.4);
  } else { // Custom
    bgCol = uColor * 0.05;
    lineCol = uColor;
    specCol = mix(uColor, vec3(1.0), 0.5);
  }
  
  // Ambient occlusion trick (valleys are darker)
  if (uTheme != 4) {
    bgCol *= mix(0.3, 1.0, h);
  }
  
  // Compose
  vec3 finalCol = bgCol;
  
  if (uTheme == 4) {
    // Etched lines (subtractive blending)
    finalCol += (lineCol * line);
    // Smooth shading over everything
    finalCol += specCol * spec * uElevation;
  } else {
    finalCol += (lineCol * line) * mix(0.5, 1.5, diff); // Lines lit by diffuse
    finalCol += specCol * spec * uElevation * 2.0;       // Specular highlight on ridges
  }
  
  // Vignette
  float d = distance(vUV, vec2(0.5));
  finalCol *= mix(1.0, smoothstep(0.8, 0.2, d), uCov);

  // COVERAGE: the area gate grows the mapped effect over the source image.
  // Instead of uniformly fading the opacity, it solves a threshold based on source luminance.
  float gCov = srcCovGate(vUV, getBaseLum(vUV));
  finalCol = mix(srcRGB(vUV), finalCol, gCov);

  outColor = vec4(finalCol, 1.0);
}`,k=!1,P=null,U=null,I=null,M=null,L=null,D={};function F(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("topography shader:",e.getShaderInfoLog(o)),null)}let B="topography";function G(){(0,h.releaseContext)(U),(0,h.forgetGL)(B),k=!1,P=null,U=null,I=null,M=null,L=null}e.s(["renderTopography",0,function(e,t,a,o,n,s=1){if(!e.source||!function(){if(k)return!1;if(U&&!U.isContextLost())return(0,h.touchGL)(B,G),!0;if(U&&G(),"u"<typeof document)return!1;try{(P=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),G()}),(0,h.touchGL)(B,G);let e=P.getContext("webgl2",{alpha:!0,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return k=!0,!1;e.getExtension("OES_standard_derivatives");let t=F(e,e.VERTEX_SHADER,_),a=F(e,e.FRAGMENT_SHADER,C);if(!t||!a)return k=!0,!1;let o=e.createProgram();if(e.attachShader(o,t),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return console.error("topography link:",e.getProgramInfoLog(o)),k=!0,!1;for(let t of["uSrc","uRes","uTime","uElevation","uDensity","uFlow","uSmooth","uTheme","uCov","uContrast","uBright","uInvert","uColor","uCovC","uCovP","uCovT","uCovSub"])D[t]=e.getUniformLocation(o,t);let r=e.createVertexArray();e.bindVertexArray(r);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),M=n,L=o,U=e,I=r,!0}catch(e){return console.error("topography init:",e),k=!0,!1}}())return;let l=U;(P.width!==a||P.height!==o)&&(P.width=a,P.height=o),l.viewport(0,0,a,o),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),l.useProgram(L),l.bindVertexArray(I),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,M),(0,d.uploadSourceTex)(l,M,e,(0,u.effectFrame)(e)),l.uniform1i(D.uSrc,0),l.uniform2f(D.uRes,a,o);let c=!!e.animated&&null!=n,f=3e3/Math.max(300,e.animSpeed||3e3),m=c?n/1e3*f*(0,i.animAmount)(e,n):0;l.uniform1f(D.uTime,m);let p=0;"cyberpunk"===e.topographyTheme?p=1:"topsecret"===e.topographyTheme?p=2:"monochrome"===e.topographyTheme?p=3:"relief"===e.topographyTheme?p=4:"custom"===e.topographyTheme&&(p=5),l.uniform1i(D.uTheme,p);let g=(0,r.coverageAmount)(e);l.uniform1f(D.uElevation,(e.topographyElevation??60)/100),l.uniform1f(D.uDensity,(e.topographyDensity??45)/100*g),l.uniform1f(D.uFlow,(e.topographyFlow??30)/100*g),l.uniform1f(D.uCov,g),l.uniform1f(D.uSmooth,.2);let v=(0,r.covGLUniforms)((0,r.solveSourceCoverage)(e,g,a,o),!0);l.uniform2f(D.uCovC,v.c[0],v.c[1]),l.uniform4f(D.uCovP,v.p[0],v.p[1],v.p[2],v.p[3]),l.uniform1f(D.uCovT,v.t);let x=/^#?([0-9a-f]{6})$/i.exec((e.topographyColor||"#ffb922").trim()),b=1,w=.725,y=.133;if(x){let e=parseInt(x[1],16);b=(e>>16&255)/255,w=(e>>8&255)/255,y=(255&e)/255}l.uniform3f(D.uColor,b,w,y);let T=259*(e.contrast+255)/(255*(259-e.contrast));l.uniform1f(D.uContrast,T),l.uniform1f(D.uBright,e.brightness/100),l.uniform1f(D.uInvert,+!!e.invert),l.drawArrays(l.TRIANGLES,0,3),t.drawImage(P,0,0)}],48852);let V=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,O=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uRes;
uniform float uTime;

uniform float uFacets;     // 0..1 scale of voronoi cells
uniform float uRefract;    // 0..1 UV bend strength
uniform float uDispersion; // 0..1 RGB split strength
uniform float uFrost;      // 0..1 edge blur/glow
uniform int uTheme;        // 0: clear, 1: iridescent, 2: jewel
uniform float uCov;        // 0..1 master Coverage: how much glass is in the way

uniform float uContrast;
uniform float uBright;
uniform float uInvert;

// Basic 2D Hash
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

// Voronoi Cell generator. Returns vec3(distToEdge, cellCenterX, cellCenterY)
// Actually we need the facet slope. We can return distance and the random vector for that cell.
vec4 voronoi(vec2 x, float animOffset) {
  vec2 n = floor(x);
  vec2 f = fract(x);

  vec2 mg, mr;
  float md = 8.0;
  
  // First pass: find closest point
  for(int j=-1; j<=1; j++) {
    for(int i=-1; i<=1; i++) {
      vec2 g = vec2(float(i),float(j));
      vec2 o = hash22(n + g);
      // animate the points slightly
      o = 0.5 + 0.5 * sin(animOffset + 6.2831 * o);
      vec2 r = g + o - f;
      float d = dot(r,r);
      if(d < md) {
        md = d;
        mr = r;
        mg = g;
      }
    }
  }

  // Second pass: find distance to edge
  md = 8.0;
  for(int j=-2; j<=2; j++) {
    for(int i=-2; i<=2; i++) {
      vec2 g = mg + vec2(float(i),float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.5 * sin(animOffset + 6.2831 * o);
      vec2 r = g + o - f;
      if(dot(mr-r, mr-r) > 0.00001) {
        // Distance to the line separating the two voronoi points
        md = min(md, dot(0.5*(mr+r), normalize(r-mr)));
      }
    }
  }
  
  // Return: md = dist to edge. mr = vector to center (used for slope/refraction direction). mg = cell id
  return vec4(md, mr.x, mr.y, hash22(n + mg).x); 
}

vec3 getSample(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(c, 0.0, 1.0);
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 uv = vUV;
  vec2 p = uv;
  p.x *= aspect;

  // ── 1. Voronoi Shards ──
  // uFacets runs WITH the voronoi cell scale: low = few big shards, high =
  // dense small ones. The curve is piecewise so the bottom half can reach
  // genuinely huge shards without compressing the rest:
  //   0%   = scale 2, only a handful of shards across the frame
  //   15%  = scale 7.4 (the default: big plate-glass shards)
  //   50%  = scale 20
  //   100% = dense small scale-35 cells
  float scale = uFacets < 0.5
    ? mix(2.0, 20.0, uFacets * 2.0)
    : mix(20.0, 35.0, (uFacets - 0.5) * 2.0);
  vec4 v = voronoi(p * scale, uTime * 0.5);
  float edgeDist = v.x;
  vec2 toCenter = v.yz;
  float cellId = v.w; // random value per cell

  // ── 2. Refraction & Normals ──
  // The vector from the fragment to the cell center acts as our "slope" or normal.
  vec2 refVec = -toCenter * 0.1 * uRefract;
  
  // Add some randomness to the refraction vector per cell so facets bend differently
  float angle = cellId * 6.2831;
  mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
  refVec = rot * refVec;
  // COVERAGE: thin the glass itself — the facets bend the ray less, so lowering
  // it relaxes the shards back toward flat instead of fading them over the source.
  refVec *= uCov;

  // ── 3. Chromatic Dispersion (Color Split) ──
  // Split R/B along the facet's refraction DIRECTION by an absolute amount.
  // The old form was "refVec * disp" with disp <= 0.05: since refVec is itself
  // only ~0.06 UV long at default Bend, the split maxed out around 0.003 UV —
  // under one pixel — and collapsed to exactly zero whenever Bend was 0. Using a
  // normalised direction keeps the control biting independently of Bend.
  //
  // The direction is derived from the ROTATED facet slope, not from refVec, and
  // is guarded with max() instead of a branch. Normalising refVec made dispDir
  // depend on Bend: at low Bend the vector is short, so pixels near a cell centre
  // fell under the epsilon and flipped to a different (unrotated, opposite-sign)
  // fallback direction. The voronoi points drift with uTime, so that sub-epsilon
  // region crawled between frames and the split popped in and out — the flicker
  // seen dragging Bend down to 0. This form is continuous in both Bend and time.
  vec3 col = vec3(0.0);
  vec2 slopeDir = rot * (-toCenter);
  vec2 dispDir = slopeDir / max(length(slopeDir), 1e-4);
  float disp = uDispersion * 0.025 * uCov;

  // To keep performance high, we do 3 main taps (R, G, B) separated by the dispersion vector.
  // We could do more taps for smoother dispersion, but 3 is crisp and fast.
  vec2 uvR = uv + refVec + dispDir * disp;
  vec2 uvG = uv + refVec;
  vec2 uvB = uv + refVec - dispDir * disp;

  col.r = getSample(uvR).r;
  col.g = getSample(uvG).g;
  col.b = getSample(uvB).b;

  // ── 4. Edge Frost / Wear ──
  // Blur/brighten the edges of the shards
  float frostThresh = mix(0.01, 0.15, uFrost);
  float edgeMask = (1.0 - smoothstep(0.0, frostThresh, edgeDist)) * uCov;

  // Simple multi-tap blur for the frosted edges
  if (edgeMask > 0.0) {
    vec3 frostCol = vec3(0.0);
    float blurRadius = 0.02 * uFrost;
    frostCol += getSample(uv + vec2(blurRadius, 0.0));
    frostCol += getSample(uv + vec2(-blurRadius, 0.0));
    frostCol += getSample(uv + vec2(0.0, blurRadius));
    frostCol += getSample(uv + vec2(0.0, -blurRadius));
    frostCol *= 0.25;
    
    col = mix(col, frostCol + vec3(0.1), edgeMask); // Add slight white glow to cracks
  }

  // ── 5. Themes (Tints & Specular) ──
  // Fake a specular highlight on the facet based on its angle
  float spec = pow(max(dot(normalize(vec3(refVec, 0.5)), normalize(vec3(0.5, 0.5, 1.0))), 0.0), 32.0) * uCov;

  if (uTheme == 1) { // Iridescent
    // Map cell angle to a rainbow spectrum
    vec3 rainbow = 0.5 + 0.5 * cos(6.2831 * (cellId + vec3(0.0, 0.33, 0.67)));
    col = mix(col, col * rainbow * 2.0, 0.5 * uCov);
    col += spec * rainbow;
  } else if (uTheme == 2) { // Jewel (Emerald/Ruby randomly per cell)
    vec3 jewelCol = cellId > 0.5 ? vec3(0.9, 0.1, 0.3) : vec3(0.1, 0.8, 0.4);
    col *= mix(vec3(1.0), jewelCol * 1.5, uCov);
    col += spec;
  } else { // Clear
    col += spec * 0.8;
  }

  // Add thin dark line right at the very edge of the cracks (Coverage dissolves
  // the crack lines along with the rest of the glass).
  col *= mix(1.0, smoothstep(0.0, 0.02, edgeDist), uCov);

  outColor = vec4(col, 1.0);
}`,N=!1,X=null,z=null,W=null,H=null,q=null,Y={};function j(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("prism shader:",e.getShaderInfoLog(o)),null)}let K="prism";function $(){(0,h.releaseContext)(z),(0,h.forgetGL)(K),N=!1,X=null,z=null,W=null,H=null,q=null}e.s(["renderPrism",0,function(e,t,a,o,n,s=1){if(!e.source||!function(){if(N)return!1;if(z&&!z.isContextLost())return(0,h.touchGL)(K,$),!0;if(z&&$(),"u"<typeof document)return!1;try{(X=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),$()}),(0,h.touchGL)(K,$);let e=X.getContext("webgl2",{alpha:!0,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return N=!0,!1;let t=j(e,e.VERTEX_SHADER,V),a=j(e,e.FRAGMENT_SHADER,O);if(!t||!a)return N=!0,!1;let o=e.createProgram();if(e.attachShader(o,t),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return console.error("prism link:",e.getProgramInfoLog(o)),N=!0,!1;for(let t of["uSrc","uRes","uTime","uFacets","uRefract","uDispersion","uFrost","uTheme","uCov","uContrast","uBright","uInvert"])Y[t]=e.getUniformLocation(o,t);let r=e.createVertexArray();e.bindVertexArray(r);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),H=n,q=o,z=e,W=r,!0}catch(e){return console.error("prism init:",e),N=!0,!1}}())return;let l=z;(X.width!==a||X.height!==o)&&(X.width=a,X.height=o),l.viewport(0,0,a,o),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),l.useProgram(q),l.bindVertexArray(W),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,H),(0,d.uploadSourceTex)(l,H,e,(0,u.effectFrame)(e)),l.uniform1i(Y.uSrc,0),l.uniform2f(Y.uRes,a,o);let c=!!e.animated&&null!=n,f=3e3/Math.max(300,e.animSpeed||3e3),m=c?n/1e3*f*(0,i.animAmount)(e,n):0;l.uniform1f(Y.uTime,m);let p=0;"iridescent"===e.prismTheme?p=1:"jewel"===e.prismTheme&&(p=2),l.uniform1i(Y.uTheme,p),l.uniform1f(Y.uFacets,(e.prismFacets??15)/100),l.uniform1f(Y.uRefract,(e.prismRefraction??60)/100),l.uniform1f(Y.uDispersion,(e.prismDispersion??70)/100),l.uniform1f(Y.uFrost,.3),l.uniform1f(Y.uCov,(0,r.coverageAmount)(e));let g=259*(e.contrast+255)/(255*(259-e.contrast));l.uniform1f(Y.uContrast,g),l.uniform1f(Y.uBright,e.brightness/100),l.uniform1f(Y.uInvert,+!!e.invert),l.drawArrays(l.TRIANGLES,0,3),t.drawImage(X,0,0)}],76028);let J=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Z=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uRes;
uniform float uTime;

uniform float uTurbulence; // 0..1 amplitude
uniform float uViscosity;  // 0..1 scale (inverted)
uniform float uDetail;     // 0..1 iterations
uniform float uFlow;       // 0..1 animation speed
uniform int uTheme;        // 0: source, 1: monochrome, 2: oilspill, 3: goldvein

uniform float uContrast;
uniform float uBright;
uniform float uInvert;
${r.COV_GLSL}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// Simplex noise (3D)
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){ 
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0 ); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  float n_ = 1.0/7.0; 
  vec3  ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
}

vec3 getSample(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(c, 0.0, 1.0);
}

// 2D Rotation Matrix
mat2 rot(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec2 uv = vUV;
  vec2 p = uv;
  
  // Basic parameters
  float speed = uTime * uFlow;
  float scale = mix(1.0, 10.0, uViscosity);
  float amp = mix(0.0, 0.5, uTurbulence);
  int iters = int(mix(1.0, 6.0, uDetail));
  
  // ── Domain Warping (fBm iteratively applied to coordinates) ──
  vec2 q = p;
  
  for(int i = 0; i < 6; i++) {
    if (i >= iters) break; // Dynamic loop limit based on detail slider
    
    // Calculate noise vector for X and Y separately
    float nx = snoise(vec3(q * scale, speed));
    float ny = snoise(vec3((q + vec2(5.2, 1.3)) * scale, speed + 10.0));
    
    vec2 offset = vec2(nx, ny) * amp;
    
    // Rotate offset slightly per iteration to create swirling folding motion
    offset *= rot(float(i) * 0.5);
    
    // Warp the domain
    q += offset;
    
    // Increase frequency and decrease amplitude for next octave
    scale *= 2.0;
    amp *= 0.5;
  }
  
  // We now have our heavily folded/swirled coordinates 'q'.
  // We can blend them slightly with original UV to prevent total chaos at high turbulence.
  vec2 finalUV = mix(uv, q, mix(0.1, 1.0, uTurbulence));

  // ── Sample the Image ──
  vec3 plain = getSample(uv);          // same pixel, unfolded — the Coverage floor
  // COVERAGE = how much of the frame is marbled. In/out gate on the pixel (see
  // coverage.ts): inside, the fully folded + themed marble; outside, the bare
  // source. vUV is already image-space here (the VS flips), so no v-flip.
  //
  // Staged (covStages): the FOLD is the mark and it goes first — the picture
  // swirls while still being the picture — and the themed WASH (palette, gold
  // plate, vignette) is the substrate that arrives behind it over the back half
  // of the slider. One gate for both dropped the flat theme colour in at the
  // same moment as the swirl, and since the wash covers every pixel while the
  // swirl only moves them, the wash was all the eye saw.
  float gCov = srcCovGate(uv, dot(plain, LUMA));
  float gSub = uCovSub;
  // Displacement scales with the gate: ONE sample per pixel, so winding the
  // fold down never leaves a ghosted double image (see coverage.ts).
  finalUV = mix(uv, finalUV, gCov);
  vec3 col = getSample(finalUV);
  float luma = dot(col, LUMA);

  // ── Thematic Mapping ──
  vec3 themed = col;
  if (uTheme == 1) { // Monochrome
    themed = vec3(luma);
  } else if (uTheme == 2) { // Oil Spill
    // Map luma to a psychedelic iridescent spectrum
    vec3 oilCol = 0.5 + 0.5 * cos(6.2831 * (luma + vec3(0.0, 0.33, 0.67) + speed * 0.2));
    // Enhance contrast and blend
    oilCol = smoothstep(0.1, 0.9, oilCol);
    themed = mix(themed, oilCol * 1.5, 0.8);

    // Add specular reflection to the folds (using derivative of noise)
    float fold = abs(snoise(vec3(q * 10.0, speed)));
    themed += vec3(0.8, 0.9, 1.0) * pow(1.0 - fold, 8.0) * 0.5;
  } else if (uTheme == 3) { // Gold Vein
    // Base is dark, rich marble
    themed = mix(vec3(0.05, 0.05, 0.08), vec3(0.2, 0.2, 0.25), luma);

    // The "veins" exist where the noise crosses zero (the folds)
    float fold = abs(snoise(vec3(q * 5.0, speed)));
    // Isolate sharp edges
    float veinMask = smoothstep(0.05, 0.0, fold);

    // Give veins a metallic gold color
    vec3 gold = vec3(1.0, 0.8, 0.3);

    // Add specular highlight to veins based on luma
    gold += vec3(1.0, 0.9, 0.7) * smoothstep(0.5, 1.0, luma) * 2.0;

    themed = mix(themed, gold, veinMask);
  }
  // If uTheme == 0 (Source), themed stays the folded sample.
  col = mix(col, themed, gSub);

  // Very subtle vignette — part of the themed plate, so it rides the substrate
  // stage with it rather than dimming photo the marble hasn't reached.
  //
  // d is normalised by the centre→corner distance (0.7071 in UV space) so the
  // corners land at exactly 1.0. Raw distance topped out at 0.707, where the
  // old smoothstep(0.8, 0.2, d) evaluated to ~0.065 and crushed all four
  // corners to near-black — the opposite of subtle. Falloff now starts past
  // mid-radius and the darkening is capped at VIG_MAX.
  const float VIG_MAX = 0.12;
  float d = distance(vUV, vec2(0.5)) / 0.70710678;
  col *= mix(1.0, 1.0 - VIG_MAX * smoothstep(0.55, 1.0, d), gSub);

  outColor = vec4(col, 1.0);
}`,Q=!1,ee=null,et=null,ea=null,eo=null,er=null,ei={};function en(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("marble shader:",e.getShaderInfoLog(o)),null)}let es="marble";function el(){(0,h.releaseContext)(et),(0,h.forgetGL)(es),Q=!1,ee=null,et=null,ea=null,eo=null,er=null}e.s(["renderMarble",0,function(e,t,a,o,n,s=1){if(!e.source||!function(){if(Q)return!1;if(et&&!et.isContextLost())return(0,h.touchGL)(es,el),!0;if(et&&el(),"u"<typeof document)return!1;try{(ee=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),el()}),(0,h.touchGL)(es,el);let e=ee.getContext("webgl2",{alpha:!0,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return Q=!0,!1;let t=en(e,e.VERTEX_SHADER,J),a=en(e,e.FRAGMENT_SHADER,Z);if(!t||!a)return Q=!0,!1;let o=e.createProgram();if(e.attachShader(o,t),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return console.error("marble link:",e.getProgramInfoLog(o)),Q=!0,!1;for(let t of["uSrc","uRes","uTime","uTurbulence","uViscosity","uDetail","uFlow","uTheme","uContrast","uBright","uInvert","uCovC","uCovP","uCovT","uCovSub"])ei[t]=e.getUniformLocation(o,t);let r=e.createVertexArray();e.bindVertexArray(r);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),eo=n,er=o,et=e,ea=r,!0}catch(e){return console.error("marble init:",e),Q=!0,!1}}())return;let l=et;(ee.width!==a||ee.height!==o)&&(ee.width=a,ee.height=o),l.viewport(0,0,a,o),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),l.useProgram(er),l.bindVertexArray(ea),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,eo),(0,d.uploadSourceTex)(l,eo,e,(0,u.effectFrame)(e)),l.uniform1i(ei.uSrc,0),l.uniform2f(ei.uRes,a,o);let c=e.animated;l.uniform1f(ei.uTime,c?(n||0)/Math.max(300,e.animSpeed||3e3)*(0,i.animAmount)(e,n):0);let f=0;"monochrome"===e.marbleTheme?f=1:"oilspill"===e.marbleTheme?f=2:"goldvein"===e.marbleTheme&&(f=3),l.uniform1i(ei.uTheme,f),l.uniform1f(ei.uTurbulence,(e.marbleTurbulence??50)/100),l.uniform1f(ei.uViscosity,(e.marbleViscosity??40)/100),l.uniform1f(ei.uDetail,(e.marbleDetail??60)/100),l.uniform1f(ei.uFlow,1);let m=(0,r.covStagedGLUniforms)(e,a,o,!1);l.uniform2f(ei.uCovC,m.c[0],m.c[1]),l.uniform4f(ei.uCovP,m.p[0],m.p[1],m.p[2],m.p[3]),l.uniform1f(ei.uCovT,m.t),l.uniform1f(ei.uCovSub,m.sub);let p=259*(e.contrast+255)/(255*(259-e.contrast));l.uniform1f(ei.uContrast,p),l.uniform1f(ei.uBright,e.brightness/100),l.uniform1f(ei.uInvert,+!!e.invert),l.drawArrays(l.TRIANGLES,0,3),t.drawImage(ee,0,0)}],72632);let ec=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,eu=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uRes;
uniform float uTime;

uniform float uLength;
uniform vec2  uDir;          // unit wind direction (screen space, y-down)
uniform float uThreshold;
uniform float uGlow;
uniform float uTurb;         // turbulence 0..1
uniform float uWave;         // 0..1 coherent curl, ramps toward the streak end
uniform float uDispersion;
uniform float uDecay;        // 0..1 streak falloff (0=long trails, 1=quick fade)

uniform float uContrast;
uniform float uBright;
uniform float uInvert;

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 getSample(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

void main() {
  vec2 uv = vUV;
  vec3 base = getSample(uv);

  float aspect = uRes.x / uRes.y;
  vec2 aspFwd  = vec2(aspect, 1.0);      // uv -> square flow space
  vec2 aspBack = vec2(1.0 / aspect, 1.0); // flow-space offset -> uv

  // Gather the light that lives *upstream* (along -dir) so bright pixels
  // trail a long comet tail in the +dir wind direction.
  vec2 dir  = normalize(uDir + vec2(1e-6));
  vec2 perp = vec2(-dir.y, dir.x);

  const int STEPS = 128;
  float maxDist = uLength * 2.2;   // uv units — how far the smear reaches

  // Per-pixel jitter breaks up banding in the march.
  float jitter = hash(uv * uRes + uTime) - 0.5;

  // (1) SMEAR — a one-sided directional motion blur of the WHOLE frame. Every
  //     pixel is a weighted average of what sits upstream (along -dir), so the
  //     entire image (subject, background, band) trails forward in the wind.
  // (2) GLOW — an additive boost from bright pixels only, so light sources bleed
  //     a hotter, longer streak on top of the smear.
  vec3 smear = vec3(0.0);
  float smW  = 0.0;
  vec3 glow  = vec3(0.0);

  // Falloff / decay: how fast the streak fades over distance. Low decay = a
  // gentle taper (long, far-reaching trails); high decay = a steep taper
  // (short, tight glints). Drives both the smear tail and the glow comet.
  float smearFall = mix(1.0, 5.5, uDecay);   // exp rate of the smear tail
  float glowFall  = mix(0.6, 3.8, uDecay);   // power taper of the glow comet

  for (int i = 0; i < STEPS; i++) {
    float t = (float(i) + 0.5 + jitter) / float(STEPS);   // 0..1
    float dist = t * maxDist;

    // Gentle turbulent sway — a slow curl that grows with distance and drifts
    // over time. Stays near-straight at low turbulence so the smear reads clean.
    float flow = vnoise(uv * aspFwd * 2.2 + dir * dist * 2.6
                        - vec2(uTime * 0.5, uTime * 0.12));
    float sway = (flow - 0.5) * uTurb * dist * 0.4;

    // Waviness — a COHERENT sideways bend, unlike the noise sway above.
    // The amplitude ramps with t so the tap next to the source barely moves and
    // the far end of the trail swings wide — the streak leaves straight and
    // curls as it travels, which is what makes the drift read as wind rather
    // than as a rigid smear. The ramp is pow(t, 1.2), near-linear, NOT t\xb2: the
    // smear weight is exp(-t * smearFall) and the glow taper is pow(1-t, …), so
    // the last third of the march is nearly transparent. A quadratic ramp puts
    // the whole bend out there where nothing is bright enough to show it.
    float waveAmp = maxDist * 0.45;
    // Phase is keyed off the pixel's position ACROSS the wind, so neighbouring
    // streaks bend in step instead of each curling on its own — the frame gets
    // one flowing ribbon field. The t term adds a single S along each streak's
    // own length; uTime travels the whole wave downwind when animated.
    float wavePhase = dot(uv * aspFwd, perp) * 8.0 + t * 2.6 + uTime * 1.6;
    float wave = sin(wavePhase) * uWave * waveAmp * pow(t, 1.2);

    vec2 off = (-dir * dist + perp * (sway + wave)) * aspBack;

    // Chromatic dispersion pulls R/B apart along the streak.
    vec2 dofs = dir * (uDispersion * 0.08 * dist) * aspBack;
    vec3 samp = vec3(
      getSample(uv + off - dofs).r,
      getSample(uv + off).g,
      getSample(uv + off + dofs).b
    );

    // Front-loaded weight: near samples dominate (keeps the source edge crisp)
    // while a long exponential tail drags the whole frame into a soft trail.
    float wSmear = exp(-t * smearFall);
    smear += samp * wSmear;
    smW   += wSmear;

    // Bright pixels (by MAX channel so a saturated red band still counts) emit
    // a comet-tail glow with a smooth taper.
    float bright   = max(max(samp.r, samp.g), samp.b);
    float glowMask = smoothstep(uThreshold, uThreshold + 0.25, bright);
    glow += samp * glowMask * pow(1.0 - t, glowFall);
  }

  smear /= max(smW, 1e-3);
  vec3 windGlow = glow * (uGlow * 6.0 / float(STEPS));

  // Keep the ORIGINAL sharp — max() lets the crisp base win wherever it has
  // content, and the directional blur only shows where it bleeds forward past
  // the source into darker regions ahead. The image is extended by a blur, not
  // itself blurred.
  vec3 sm  = clamp(smear, 0.0, 1.0);
  vec3 ext = max(clamp(base, 0.0, 1.0), sm);

  // Screen the hot glow over the extension so bright trails punch.
  vec3 g   = clamp(windGlow, 0.0, 1.0);
  vec3 col = 1.0 - (1.0 - ext) * (1.0 - g);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,eh=!1,ef=null,ed=null,em=null,ep=null,eg=null,ev={},ex=["uSrc","uRes","uTime","uLength","uDir","uThreshold","uGlow","uTurb","uWave","uDispersion","uDecay","uContrast","uBright","uInvert"];function eb(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("lightwind shader:",e.getShaderInfoLog(o)),null)}let ew="lightwind";function ey(){(0,h.releaseContext)(ed),(0,h.forgetGL)(ew),eh=!1,ef=null,ed=null,em=null,ep=null,eg=null}function eT(e){return Math.max(0,Math.min(1,e))}e.s(["renderLightwind",0,function(e,t,a,o,n,s){if(!function(){if(eh)return!1;if(ed&&!ed.isContextLost())return(0,h.touchGL)(ew,ey),!0;ed&&ey();try{(ef=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),ey()}),(0,h.touchGL)(ew,ey);let e=ef.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return eh=!0,!1;let t=eb(e,e.VERTEX_SHADER,ec),a=eb(e,e.FRAGMENT_SHADER,eu);if(!t||!a)return eh=!0,!1;let o=e.createProgram();if(e.attachShader(o,t),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return console.error("lightwind link:",e.getProgramInfoLog(o)),eh=!0,!1;for(let t of(e.useProgram(o),ex))ev[t]=e.getUniformLocation(o,t);let r=e.createVertexArray();e.bindVertexArray(r);let i=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),eg=e.createTexture(),e.bindTexture(e.TEXTURE_2D,eg),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),ed=e,em=o,ep=r,!0}catch(e){return console.error("lightwind init:",e),eh=!0,!1}}())return;let l=ed,c=(0,u.effectFrame)(e)||e._bgFrameSource||e.source;if(!c)return;(ef.width!==a||ef.height!==o)&&(ef.width=a,ef.height=o),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,eg),(0,d.uploadSourceTex)(l,eg,e,c);let f=259*(e.contrast+255)/(255*(259-e.contrast)),m=!!e.animated&&null!=n,p=Math.max(300,e.animSpeed||3e3),g=m?n/p*2*(0,i.animAmount)(e,n):0;l.viewport(0,0,a,o),l.useProgram(em),l.bindVertexArray(ep),l.uniform1i(ev.uSrc,0),l.uniform2f(ev.uRes,a,o),l.uniform1f(ev.uTime,g);let v=(0,r.coverageAmount)(e),x=(e.lightwindAngle??0)*Math.PI/180;l.uniform1f(ev.uLength,eT((e.lightwindLength??70)/100)*v),l.uniform2f(ev.uDir,Math.cos(x),Math.sin(x)),l.uniform1f(ev.uThreshold,eT((e.lightwindThreshold??40)/100)),l.uniform1f(ev.uGlow,2*eT((e.lightwindGlow??55)/100)*v),l.uniform1f(ev.uTurb,.12),l.uniform1f(ev.uWave,eT((e.lightwindWave??25)/100)*v),l.uniform1f(ev.uDispersion,.18),l.uniform1f(ev.uDecay,eT((e.lightwindDecay??35)/100)),l.uniform1f(ev.uContrast,f),l.uniform1f(ev.uBright,e.brightness/100),l.uniform1f(ev.uInvert,+!!e.invert),l.drawArrays(l.TRIANGLES,0,3),t.drawImage(ef,0,0)}],63238)},36322,e=>{"use strict";var t=e.i(88884),a=e.i(69160),o=e.i(97219),r=e.i(24092),i=e.i(38848);let n=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,s=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uCellPx;   // cell pitch, px
uniform float uShape;    // 0 soft 1 dot 2 heart 3 triangle 4 hourglass 5 ring 6 flower
uniform float uRange;    // 0..1 tone range: 0 = uniform stamps, 1 = full spread
uniform float uScale;    // 0..2 stamp size vs cell
uniform float uRadius;   // 0..1 per-form secondary weight
uniform float uRays;     // 2..16 flower petals
uniform float uTime;     // animation clock (0 when static)
uniform float uAnim;     // ANIMATION DEPTH 0..1 (Animation Intensity). The
                         // bloom-and-spin crest is folded into the wave term
                         // below, so
                         // it is an amplitude: 0 leaves every stamp at its still
                         // size and rotation.
uniform vec2  uMouse;    // spring-tracked cursor, px (same space as gl_FragCoord-ish)
uniform float uMouseK;   // 0..1 cursor influence (0 = off)
uniform vec2  uOrigin;   // effect position, px
uniform vec2  uSweepDir; // unit travel vector, screen space y-down (scanDir.ts)
uniform float uSweepBase;// sweep coordinate of the Effect Position, 0..1
uniform float uContrast; // tone pipeline contrast factor
uniform float uBright;   // tone pipeline brightness, -1..1
uniform float uInvert;   // 0/1
uniform float uDensity;  // master density (fixed — Coverage is the spatial gate)
uniform float uIsColor;  // 1 = color stamps, 0 = mono ink
uniform float uJitter;   // 0..1 per-stamp size randomness
uniform float uSeed;     // reshuffles the jitter draw (Randomize)

const float TAU = 6.28318530718;
const vec3 LUMA = vec3(0.299, 0.587, 0.114);
// Stamp size every cell collapses to at Tone Range 0 — a comfortable mid weight
// (~0.71 of the cell after the 0.24 floor), neither a sparse grid nor a blackout.
const float FLAT_TONE = 0.62;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Tone pipeline (same order as the other replacement engines), then invert.
vec3 srcAt(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// Cell average: 5 taps (center + half-cell diagonals) so huge cells don't
// hinge on a single texel.
vec3 cellColor(vec2 cc) {
  vec2 o = vec2(uCellPx * 0.25) / uRes;
  vec2 uv = cc / uRes;
  vec3 c = srcAt(uv) * 0.4;
  c += srcAt(uv + o) * 0.15;
  c += srcAt(uv - o) * 0.15;
  c += srcAt(uv + vec2(o.x, -o.y)) * 0.15;
  c += srcAt(uv + vec2(-o.x, o.y)) * 0.15;
  return c;
}
${a.COV_GLSL}

// ── SDFs, unit space (stamp radius = 1). Negative inside. ──

float sdTriangle(vec2 p) {
  const float k = 1.7320508;
  p.x = abs(p.x) - 1.0;
  p.y = p.y + 1.0 / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) * 0.5;
  p.x -= clamp(p.x, -2.0, 0.0);
  return -length(p) * sign(p.y);
}

// Heart — the classic construction: two lobe discs unioned with the wedge that
// runs down to the point. Design space has the lobes at (\xb10.5, 0.35) r 0.55 and
// the tip at (0, -1), so the silhouette spans x \xb11.05, y -1..0.9: round lobes,
// a cleft 17% of the height (a proper dip, not a nick), and a tapered point.
//
// Why not the sextic implicit ((x\xb2+y\xb2-1)\xb3 = x\xb2y\xb3) this replaced: its edge was
// normalised by f/|∇f|, a first-order estimate whose gradient collapses at the
// tip and at the cleft, so the smoothstep band stretched over many pixels there
// and only the heart read as blurry. min() of exact primitives keeps |∇sd| ≈ 1
// all along the outline, so AA is the 1.4px the caller asks for. (fwidth is
// still not an option — screen-space derivatives of a per-cell field explode on
// cell seams.) The wedge is max() of its three half-planes: exact inside, and
// outside it only under-reads within a pixel of the tip vertex.
float sdHeartUnit(vec2 p) {
  p.x = abs(p.x);
  float lobes = length(p - vec2(0.5, 0.35)) - 0.55;
  // Top edge y = 0.35 and the side running (1.05, 0.35) → (0, -1);
  // vec2(0.78933, -0.61393) is that side's outward unit normal.
  float wedge = max(p.y - 0.35,
                    dot(p - vec2(1.05, 0.35), vec2(0.78933, -0.61393)));
  return min(lobes, wedge);
}

// Caller unit space (stamp radius 1) → design space. Two things matter here:
//   • NO y flip. Cell-local y runs the same way as gl_FragCoord, i.e. up, and
//     the design space has its lobes at +y. The old code negated y, which is
//     why hearts have always printed point-up with the cleft underneath.
//   • The -0.05 shift is the design silhouette's own midpoint (it spans
//     y -1..0.9), so the heart is centred on the cell and the per-stamp
//     rotation spins it about itself instead of swinging it around.
// K maps the design half-width onto the stamp radius.
float sdHeart(vec2 p) {
  const float K = 1.05;
  vec2 hp = p * K + vec2(0.0, -0.05);
  return sdHeartUnit(hp) / K;
}

// Hourglass / bowtie: wide top+bottom, pinched waist. uRadius opens the waist.
float sdHourglass(vec2 p, float waist) {
  float w = mix(0.12, 0.85, waist);
  float top = abs(p.y) - 1.0;
  float side = abs(p.x) - mix(w, 1.0, abs(p.y)) ;
  return max(top, side);
}

float sdRing(vec2 p, float hole) {
  float hr = mix(0.35, 0.72, hole);
  float mid = (1.0 + hr) * 0.5;
  float th = (1.0 - hr) * 0.5;
  return abs(length(p) - mid) - th;
}

// Flower: cosine petal rose with a solid center disk. uRadius fattens petals.
float sdFlower(vec2 p, float petals, float width) {
  float r = length(p);
  float th = atan(p.y, p.x);
  float pw = mix(3.2, 0.65, width);
  float lobe = pow(abs(cos(0.5 * petals * th)), pw);
  float rr = max(0.2, mix(0.16, 1.0, lobe));
  return r - rr;
}

// Coverage of one stamp at unit-space point p. aa = one pixel in unit space.
float formAlpha(vec2 p, float aa) {
  int s = int(uShape + 0.5);
  if (s == 0) {
    // Soft dot: gaussian-ish falloff; uRadius grows the solid core.
    float core = mix(0.05, 0.8, uRadius);
    return 1.0 - smoothstep(core, 1.0, length(p));
  }
  float sd;
  if (s == 1)      sd = length(p) - 1.0;
  else if (s == 2) sd = sdHeart(p);
  else if (s == 3) sd = sdTriangle(p * 0.9);
  else if (s == 4) sd = sdHourglass(p, uRadius);
  else if (s == 5) sd = sdRing(p, uRadius);
  else             sd = sdFlower(p, uRays, uRadius);
  return 1.0 - smoothstep(-aa, aa, sd);
}

// Equal-area-ish compensation so switching forms doesn't shift overall tone.
float formComp() {
  int s = int(uShape + 0.5);
  if (s == 0) return 1.12;
  if (s == 2) return 1.15;
  if (s == 3) return 1.3;
  if (s == 4) return 1.2;
  if (s == 5) return 1.12;
  if (s == 6) return 1.28;
  return 1.0;
}

void main() {
  vec2 px = vUV * uRes;
  float minDim = min(uRes.x, uRes.y);

  // Plate: flat near-black. Empty cells stay empty — the stamps ARE the image,
  // so no ghost of the source is composited underneath (it read as a blurry
  // photo showing through at large cell pitches).
  vec3 col = vec3(0.028, 0.028, 0.032);

  float comp = formComp();
  // TONE RANGE (uRange) — how far apart the smallest and biggest stamps sit.
  // 0 = every stamp the same size (tone ignored, pure pattern), 100 = full
  // spread, shadows dropping out entirely. The gamma alone can't do this: it
  // only bends the curve, so at both ends the spread stayed roughly as wide and
  // the slider read backwards (low = everything big, high = everything tiny).
  // Range is therefore a blend between a flat mid-size and the tone-driven
  // size, with the gamma riding along so the top end still has print punch.
  float gamma = mix(1.0, 2.0, uRange);

  // Cursor / rest-point influence field parameters (evaluated per cell).
  float sig = minDim * 0.16;
  float sig2 = 2.0 * sig * sig;

  float bestA = 0.0;
  vec3 bestC = vec3(0.0);

  // 3\xd73 neighbourhood: a neighbour's oversized or swollen stamp can reach
  // into this fragment's cell.
  vec2 baseCell = floor(px / uCellPx);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = baseCell + vec2(float(i), float(j));
      vec2 cc = (cell + 0.5) * uCellPx;
      if (cc.x < -uCellPx || cc.y < -uCellPx ||
          cc.x > uRes.x + uCellPx || cc.y > uRes.y + uCellPx) continue;

      vec3 c = cellColor(cc);
      float lum = dot(c, LUMA);
      float d = mix(FLAT_TONE, pow(lum, gamma) * uDensity, uRange);
      if (d < 0.03) continue;
      d = min(d, 1.0);

      // Cursor swell + animation breathing ripple.
      float mg = 0.0;
      if (uMouseK > 0.001) {
        vec2 md = cc - uMouse;
        mg = exp(-dot(md, md) / sig2) * uMouseK;
      }
      // Bloom-and-spin wave: a crest travels outward from the Effect Position;
      // as it reaches a cell, that stamp swells and gets a spin burst, then
      // settles. Only SIZE + ROTATION animate — the chosen form is unchanged.
      float wave = 0.0;
      if (uAnim > 0.0) {
        // Position along the sweep the Animation Style picker asked for: 0 at
        // the most-upstream corner, 1 at the most-downstream one (the
        // scanDir.ts linear formula). px is y-UP here (see VS), so flip v.
        // Rebased on the Effect Position so the crest still passes through it.
        vec2 uv = vec2(cc.x / uRes.x, 1.0 - cc.y / uRes.y);
        float span = abs(uSweepDir.x) + abs(uSweepDir.y);
        float lo = min(0.0, uSweepDir.x) + min(0.0, uSweepDir.y);
        float axis = (dot(uv, uSweepDir) - lo) / max(span, 1e-4) - uSweepBase;
        // Scaled here, once, so both consumers below (stamp size and the spin
        // burst) inherit the depth without either double-counting it.
        wave = uAnim * smoothstep(0.25, 1.0, sin(uTime * TAU - axis * 5.0));
      }

      // Per-stamp size jitter: one stable hash per cell (uSeed reshuffles the
      // draw) scales this stamp up or down. Tone still sets the base size —
      // jitter only widens the spread around it, so the grid reads hand-set
      // instead of machine-uniform. Centred on 1.0 so overall tone holds.
      float jr = hash(cell * 1.37 + vec2(uSeed * 13.7, uSeed * 7.31));
      float jitterK = mix(1.0, 0.3 + 1.5 * jr, uJitter);

      float sizeK = (0.24 + 0.76 * d) * jitterK * (1.0 + mg * 0.9) * (1.0 + 0.6 * wave);
      float r = 0.5 * uCellPx * uScale * comp * sizeK;
      if (r < 0.35) continue;

      // Stable per-stamp rotation jitter + slow animated twist + cursor twist.
      float h = hash(cell + 0.7);
      float rot = (h - 0.5) * 1.4
        + uAnim * uTime * TAU * 0.05 * (h > 0.5 ? 1.0 : -1.0)
        + wave * TAU * 0.5 * (h > 0.5 ? 1.0 : -1.0)  // spin burst at crest (already depth-scaled)
        + mg * 1.1;
      float cs = cos(rot), sn = sin(rot);
      vec2 q = px - cc;
      q = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs) / r;

      float a = formAlpha(q, 1.4 / r);
      if (a <= bestA) continue;

      // Stamp ink: source color with a saturation push and a floor lift so
      // shadows print as deep colored stamps, not invisible ones. Mono mode
      // prints warm chalk scaled by tone.
      vec3 ink;
      if (uIsColor > 0.5) {
        vec3 boosted = clamp(mix(vec3(lum), c, 1.35), 0.0, 1.0);
        ink = boosted * (0.35 + 0.65 * smoothstep(0.0, 0.85, lum)) + 0.04;
      } else {
        ink = vec3(0.95, 0.93, 0.88) * (0.3 + 0.7 * lum);
      }
      bestA = a;
      bestC = ink;
    }
  }

  // COVERAGE = how much of the frame is stamped. In/out gate on the pixel (see
  // coverage.ts): inside, the print — outside, the untouched tone-piped source.
  // Stamp size is Power/Scale's job, never Coverage's, so low Coverage can't
  // fade the whole sheet to the black plate.
  //
  // NOT staged. The plate and the stamps advance TOGETHER, on the same spatial
  // gate: a stamp printed straight onto the photo is very close to the tone it
  // replaced, so this print only reads once the near-black plate is behind it.
  // Holding the plate back to the second half of the slider therefore left the
  // FIRST half doing nothing visible (measurably: the frame barely moved from
  // the source until Coverage passed 50). Inside the gate the whole print,
  // outside the bare source, which is what Coverage means.
  vec3 srcPix = srcAt(vUV);
  float sLum = dot(srcPix, LUMA);
  float gate = srcCovGate(vUV, sLum);
  vec3 base = mix(srcPix, col, gate * uCovSub);
  outColor = vec4(mix(base, bestC, bestA * gate), 1.0);
}`,l=!1,c=null,u=null,h=null,f=null,d=null,m={},p=["uSrc","uRes","uCellPx","uShape","uRange","uScale","uRadius","uRays","uTime","uAnim","uMouse","uMouseK","uOrigin","uSweepDir","uSweepBase","uContrast","uBright","uInvert","uDensity","uIsColor","uJitter","uSeed","uCovC","uCovP","uCovT","uCovSub"],g={soft:0,dot:1,heart:2,triangle:3,hourglass:4,ring:5,flower:6};function v(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("forms shader:",e.getShaderInfoLog(o)),null)}let x="formHalftone";function b(){(0,o.releaseContext)(u),(0,o.forgetGL)(x),l=!1,c=null,u=null,h=null,f=null,d=null}e.s(["renderFormHalftone",0,function(e,w,y,T,A,E=1){if(!e.source)return;if(!function(){if(l)return!1;if(u&&!u.isContextLost())return(0,o.touchGL)(x,b),!0;u&&b();try{(c=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),b()}),(0,o.touchGL)(x,b);let e=c.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return l=!0,!1;let t=v(e,e.VERTEX_SHADER,n),a=v(e,e.FRAGMENT_SHADER,s);if(!t||!a)return l=!0,!1;let r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.error("forms link:",e.getProgramInfoLog(r)),l=!0,!1;for(let t of(e.useProgram(r),p))m[t]=e.getUniformLocation(r,t);let i=e.createVertexArray();e.bindVertexArray(i);let g=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),d=e.createTexture(),e.bindTexture(e.TEXTURE_2D,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),u=e,h=r,f=i,!0}catch(e){return console.error("forms init:",e),l=!0,!1}}())return void w.drawImage((0,t.effectFrame)(e),0,0,y,T);let R=u;(c.width!==y||c.height!==T)&&(c.width=y,c.height=T);let S=(e.formOriginX??50)/100,_=(e.formOriginY??50)/100;R.activeTexture(R.TEXTURE0),R.bindTexture(R.TEXTURE_2D,d),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,!0);try{(0,r.uploadSourceTex)(R,d,e,(0,t.effectFrame)(e))}catch{return}let C=Math.max(6,1.6*(e.fontSize||14)*(E||1)),k=259*(e.contrast+255)/(255*(259-e.contrast)),P=e.animated&&null!=A?A/Math.max(300,e.animSpeed||3e3):0;R.viewport(0,0,y,T),R.useProgram(h),R.bindVertexArray(f),R.uniform1i(m.uSrc,0),R.uniform2f(m.uRes,y,T),R.uniform1f(m.uCellPx,C),R.uniform1f(m.uShape,g[e.formShape||"flower"]??6),R.uniform1f(m.uRange,Math.max(0,Math.min(1,(e.formPower??60)/100))),R.uniform1f(m.uScale,Math.max(.05,Math.min(2,(e.formScale??100)/100))),R.uniform1f(m.uRadius,Math.max(0,Math.min(1,(e.formRadius??50)/100))),R.uniform1f(m.uRays,Math.max(2,Math.min(16,Math.round(e.formRays??6)))),R.uniform1f(m.uTime,P),R.uniform1f(m.uAnim,0),R.uniform2f(m.uMouse,S*y,(1-_)*T),R.uniform1f(m.uMouseK,+(!1!==e.formMouse)),R.uniform2f(m.uOrigin,S*y,(1-_)*T);{let t=(0,i.scanDir)(e.animPreset);R.uniform2f(m.uSweepDir,t.vx,t.vy),R.uniform1f(m.uSweepBase,(0,i.scanCoord)(t,S,_))}R.uniform1f(m.uContrast,k),R.uniform1f(m.uBright,e.brightness/100),R.uniform1f(m.uInvert,+!!e.invert),R.uniform1f(m.uDensity,100/85);{let t=(0,a.coverageAmount)(e),o=(0,a.covGLUniforms)(t<1?(0,a.solveSourceCoverage)(e,t,y,T):null,!0);R.uniform2f(m.uCovC,o.c[0],o.c[1]),R.uniform4f(m.uCovP,o.p[0],o.p[1],o.p[2],o.p[3]),R.uniform1f(m.uCovT,o.t),R.uniform1f(m.uCovSub,1)}R.uniform1f(m.uIsColor,+(e.grayscale<100)),R.uniform1f(m.uJitter,Math.max(0,Math.min(1,(e.formJitter??0)/100))),R.uniform1f(m.uSeed,e.formSeed??1),R.drawArrays(R.TRIANGLES,0,3),w.drawImage(c,0,0)}])},36997,34472,15783,47152,7512,94228,e=>{"use strict";var t=e.i(88884),a=e.i(69160),o=e.i(97219),r=e.i(24092),i=e.i(65443),n=e.i(38848);let s=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,l=`
uniform float uContrast;
uniform float uBright;
uniform float uInvert;
vec3 srcAt(sampler2D t, vec2 uv) {
  vec3 c = texture(t, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}`,c=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uTime;
uniform float uAnimated;   // ANIMATION DEPTH 0..1 (Animation Intensity): how far
                           // the loss/reconstruct cycle swings away from the
                           // still frame's full mosh. 0 = the still.
uniform float uBlock;      // 0..1 block size (higher = larger blocks)
uniform float uDisplace;   // 0..1 torn-block shift distance
uniform float uScatter;    // 0..1 fraction of blocks torn
uniform float uSmear;      // 0..1 horizontal streak smear
uniform float uSplit;      // 0..1 rgb aberration
uniform float uGrain;      // 0..1 film grain
uniform float uDuotone;    // 0..1 duotone grade blend
uniform vec3  uInks[5];    // duotone gradient inks, dark → light
uniform int   uInkCount;   // 2..5 inks actually in use
uniform vec2  uDir;        // Animation Style travel direction, GL space (y UP)
uniform float uSeed;       // shuffle seed
uniform float uIntensity;  // master gain
uniform float uCov;        // 0..1 master Coverage: how far the decode fails
${l}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
// N-stop duotone gradient map (inks spread evenly across luma). A function, not
// inline in main(), because the lost-block branch relocates a SECOND sample of
// the frame and it has to come back through the same grade — a relocated block
// that skipped the map was exactly the "colourful block" that broke the look.
vec3 duoGrade(vec3 c) {
  float lum = dot(c, LUMA);
  int segs = uInkCount - 1;
  float g = clamp(lum, 0.0, 1.0) * float(segs);
  int i0 = min(int(floor(g)), segs - 1);
  // smoothstep inside the segment keeps the eased ramp the 3-stop grade had.
  vec3 duo = mix(uInks[i0], uInks[i0 + 1], smoothstep(0.0, 1.0, g - float(i0)));
  return mix(c, duo, uDuotone);
}

void main() {
  // ── I-frame decode-failure cycle ──
  // One cycle per animSpeed: a CLEAN decoded frame, then the decoder "loses"
  // information — large macroblocks appear holding WRONG colours and whole areas
  // go MISSING — then the reconstruction front sweeps back and the missing areas
  // SLOWLY FILL to the correct image. All in place, like a broken MP4 recovering
  // its keyframe. Static (animation off) shows the full mosh (corr = 1).
  //
  // Both fronts are RADIAL and travel OUTWARD FROM THE FRAME CENTRE: the loss
  // edge (lossF) races out first, the heal edge (healF) follows more slowly, so
  // the corruption reads as a ring blowing out of the middle and off the edges.
  // Animation Style aims that ring (uDir) — see the rank below.
  // Ranking the fronts by a hash of the cell (as this once did) is what made the
  // decode appear to start in one corner — hash21 is near-linear for small
  // integer cells, so the rank correlated with x+y and swept diagonally.
  float corr = 1.0;      // corruption strength (0 = clean decode, 1 = full loss)
  float lossF = 1.0;     // loss front radius: blocks inside it have lost data
  float healF = 0.0;     // heal front radius: blocks inside it are decoded back
  float cycSeed = 0.0;   // ONE layout per cycle so the fill is coherent, not frantic
  if (uAnimated > 0.0) {
    float p = fract(uTime);
    float rise = smoothstep(0.08, 0.24, p);        // decoder loses info fast
    float fall = 1.0 - smoothstep(0.32, 0.92, p);  // reconstruct slowly (the fill)
    // DEPTH. The still frame is the FULLY moshed one (corr 1, nothing decoded
    // back), and the animation is the swing down to a clean decode and back, so
    // the intensity is how deep that swing cuts. At 0 corr holds at 1 and the
    // residual branch below is gated off entirely, so the paused frame stands.
    corr = mix(1.0, min(rise, fall), uAnimated);
    lossF = mix(1.0, smoothstep(0.04, 0.46, p), uAnimated);
    healF = smoothstep(0.30, 0.96, p) * uAnimated;
    // One layout for EVERY cycle. Keyed to the cycle count, the blocks jumped
    // mid-cycle below Intensity 100 and the seam frame changed at 100, so no
    // export could loop cleanly. Cycle 0 keeps the layout it always had.
    cycSeed = 0.0;
  }
  float seed = uSeed + cycSeed;
  vec2 px = vUV * uRes;

  // ── Macroblock grid. Blocks are slightly wider than tall (rectangular tiles,
  //    like real macroblocks), and the width is jittered per-row so tiles come
  //    in mixed sizes rather than a uniform checkerboard. rowJit MUST be keyed to
  //    the tile row (blockPx), not a separate band — otherwise the column width
  //    changes mid-tile and cells shred into ragged fragments instead of clean
  //    rectangles. Blocks BLOOM larger as the decode fails (big macroblocks). ──
  // Blocks bloom with the decode failure, by the animation's depth — at 0 the
  // grid is the still frame's, not a permanently doubled one.
  float blockPx = mix(18.0, 130.0, uBlock) * mix(1.0, 1.0 + corr * 1.1, uAnimated);
  float row     = floor(px.y / blockPx);
  float rowJit  = 0.7 + 0.6 * hash11(row * 1.7 + seed);
  vec2  bSize   = vec2(blockPx * 1.25 * rowJit, blockPx);
  vec2  cell    = vec2(floor(px.x / bSize.x), row);
  vec2  cf      = vec2(fract(px.x / bSize.x), fract(px.y / blockPx));

  // Per-block randoms.
  float r  = hash21(cell + seed * 3.1);
  float r2 = hash21(cell.yx * 1.7 + seed * 2.3);

  // Torn blocks: the top uScatter fraction of blocks slide out of place. At high
  // Scatter this reassembles nearly the WHOLE frame (not a sprinkle of tears).
  // Scaled by the cycle so a clean-decoded frame has no tears (corr → 0).
  float torn = step(1.0 - uScatter * corr, r);

  // Integer-block shift so torn tiles land on the block grid (reads as shuffle,
  // not a smooth warp). Signed magnitude is biased OFF zero so every torn block
  // visibly slides — no "dead" tiles that sit in place and read as untorn.
  // Horizontal tearing dominates (real macroblocks rip sideways); vertical is
  // lighter and can be zero.
  vec2  rnd = vec2(hash11(r * 91.7), hash11(r * 13.3));
  float sx  = hash11(r * 57.1) < 0.5 ? -1.0 : 1.0;
  float sy  = hash11(r * 23.9) < 0.5 ? -1.0 : 1.0;
  vec2  off = vec2(
    sx * (floor(rnd.x * (2.0 + uDisplace * 12.0)) + 1.0),
    sy *  floor(rnd.y * (1.0 + uDisplace * 6.0))
  );

  vec2 sPx = px;
  float smear = step(0.62, r2) * step(0.5, torn) * uSmear;
  if (torn > 0.5) {
    sPx = px + off * bSize;
  }
  // Chunky quantize inside EVERY tile — coarse "pixelated" datamosh blocks so the
  // WHOLE frame reads as a mosaic of macroblocks (torn tiles just sample from a
  // shifted cell), not a clean image with a few scattered blocks over it.
  // Chunky quantize fades in with the decode failure: a clean frame samples the
  // real image (quantK → 0), corruption snaps it to coarse macroblocks.
  vec2 q = bSize * 0.25;
  vec2 sPxQ = (floor(sPx / q) + 0.5) * q;
  // Coverage decides how coarse the decode gets: at 0 the tile samples the real
  // pixel (no quantize at all), so there is nothing to fade over the source.
  float quantK = ((uAnimated > 0.5) ? smoothstep(0.0, 0.35, corr) : 1.0) * uCov;
  sPx = mix(sPx, sPxQ, quantK);
  // Smear: freeze x to the tile's left column → a horizontal streak rip.
  if (smear > 0.5) {
    sPx.x = (cell.x + off.x) * bSize.x + bSize.x * 0.06;
  }
  vec2 sUV = sPx / uRes;

  // ── RGB channel split, heaviest on torn edges ──
  float ab = uSplit * 0.014 * (0.35 + torn) + uSplit * 0.002;
  vec3 c;
  c.r = srcAt(uSrc, sUV + vec2(ab, 0.0)).r;
  c.g = srcAt(uSrc, sUV).g;
  c.b = srcAt(uSrc, sUV - vec2(ab, 0.0)).b;

  // ── N-stop duotone gradient map (inks are spread evenly across luma) ──
  float lum = dot(c, LUMA);
  vec3 col = duoGrade(c);
  vec3 inkHigh = uInks[uInkCount - 1];

  // ── I-frame residual: blocks the loss front has passed but the heal front has
  // not yet reached have LOST THEIR PLACE, not their colour. Two outcomes, and
  // only two: the block shows a far-away part of the frame (relocation), or it
  // decodes to nothing and sits as a flat void plate. Injected hues are
  // deliberately absent — a real broken decode re-points at the wrong memory,
  // it does not synthesise colours the picture never had, and the confetti that
  // came out of hsv2rgb here fought the duotone grade for the whole frame.
  // Membership is by the block's RADIUS from the frame centre, so the corruption
  // expands outward from the middle and then clears from the middle, in a stable
  // spatial order rather than flickering. ──
  float voidBlk = 0.0;   // this block decoded to nothing (drives the marquee below)
  if (uAnimated > 0.0) {
    // Block centre → distance from frame centre, normalised so the corners sit
    // at 1.0 (length of the half-diagonal is sqrt(2) in half-extent units). The
    // per-block hash only JITTERS the radius, so the front is ragged instead of
    // a clean circle without reintroducing a directional bias.
    vec2  bCenter = (cell + 0.5) * bSize;
    vec2  d       = (bCenter - uRes * 0.5) / (uRes * 0.5);
    // ANIMATION STYLE. The picker aims the sweep without moving its origin: the
    // front still starts at the centre, but blocks DOWNSTREAM of the direction
    // get their rank pulled down (engulfed sooner) and upstream ones pushed up
    // (engulfed later), so the ring leaves the middle as a teardrop running the
    // way the picker points. A pure radius has no axis for a direction control
    // to steer, which is what left the picker dead in this mode.
    // uDir is unit, so |x|+|y| is the projected extent of the unit square — the
    // same span rebasing scanCoord() uses, so a diagonal reads as far as an axis.
    float span    = max(abs(uDir.x) + abs(uDir.y), 1e-4);
    float proj    = dot(d, uDir) / span;
    float rad     = clamp(length(d) * 0.70710678 - proj * 0.45 + (r - 0.5) * 0.16, 0.0, 1.0);
    float missing = step(rad, lossF) * step(healF, rad);
    if (missing > 0.5) {
      // RELOCATION. The lost block re-points at another cell entirely — a whole
      // -block jump, several blocks out, so the tile reads as a piece of the
      // picture that has travelled, not as a local warp. The jump WRAPS
      // (fract) instead of clamping: a clamped jump off the frame smears the
      // border pixel across the tile, which is the one artifact that looks like
      // a bug rather than a broken decode.
      vec2 jSgn  = vec2(hash11(r * 31.7) < 0.5 ? -1.0 : 1.0,
                        hash11(r * 51.3) < 0.5 ? -1.0 : 1.0);
      vec2 jump  = jSgn * vec2(floor(hash11(r * 9.0) * 9.0) + 2.0,
                               floor(hash11(r * 71.1) * 6.0));
      vec3 moved = duoGrade(srcAt(uSrc, fract((sPx + jump * bSize) / uRes)));
      // A share of relocated blocks land on the SAME row band, giving the long
      // horizontal runs of shifted tiles the reference frame is built out of.
      float runB = step(0.55, hash11(r * 17.9));
      vec3 run   = duoGrade(srcAt(uSrc,
                     fract((sPx + vec2(jump.x * 2.0, 0.0) * bSize) / uRes)));
      moved = mix(moved, run, runB);

      // VOID. The rest decode to nothing: a flat plate just off the darkest ink,
      // slightly varied per block so the holes do not read as one painted shape.
      voidBlk = step(0.66, hash11(r * 7.3));
      vec3 hole = uInks[0] * (0.55 + 0.5 * hash11(r * 3.7));

      col = mix(col, mix(moved, hole, voidBlk), 0.95 * uCov);
    }
  }

  // Smeared tiles read as blown-out light streaks — lift toward the highlight.
  col += inkHigh * smear * 0.22 * smoothstep(0.25, 0.9, lum);

  // ── Dashed selection marquee on a subset of torn blocks ──
  float edgePx = min(min(cf.x * bSize.x, (1.0 - cf.x) * bSize.x),
                     min(cf.y * bSize.y, (1.0 - cf.y) * bSize.y));
  float onEdge = 1.0 - step(1.4, edgePx);
  float dash   = step(0.5, fract((px.x + px.y) / 7.0));
  // Void plates keep their selection drawn around them far more often than torn
  // tiles do — an empty slot still ringed by marching ants is the tell that an
  // edit took the data out, and it is what makes the holes read as intentional.
  float sel    = max(step(0.74, r2) * torn, voidBlk * step(0.30, r2));
  float marq   = onEdge * dash * sel;
  col = mix(col, vec3(0.92), marq * mix(0.55, 0.8, voidBlk) * uCov);

  // ── Fine film grain ──
  if (uGrain > 0.001) {
    float n = hash21(vUV * uRes + vec2(fract(seed) * 137.0, fract(seed * 0.7) * 79.0));
    col += (n - 0.5) * uGrain * 0.34;
  }

  col *= uIntensity;
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,u=!1,h=null,f=null,d=null,m=null,p=null,g={},v=["uSrc","uRes","uTime","uAnimated","uBlock","uDisplace","uScatter","uSmear","uSplit","uGrain","uDuotone","uInks","uInkCount","uDir","uSeed","uIntensity","uCov","uContrast","uBright","uInvert"];function x(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("datamosh shader:",e.getShaderInfoLog(o)),null)}let b="datamosh";function w(){(0,o.releaseContext)(f),(0,o.forgetGL)(b),u=!1,h=null,f=null,d=null,m=null,p=null}e.s(["renderDatamosh",0,function(e,l,y,T,A,E=1){if(!e.source)return;if(!function(){if(u)return!1;if(f&&!f.isContextLost())return(0,o.touchGL)(b,w),!0;f&&w();try{(h=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),w()}),(0,o.touchGL)(b,w);let e=h.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return u=!0,!1;let t=x(e,e.VERTEX_SHADER,s),a=x(e,e.FRAGMENT_SHADER,c);if(!t||!a)return u=!0,!1;let r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.error("datamosh link:",e.getProgramInfoLog(r)),u=!0,!1;for(let t of v)g[t]=e.getUniformLocation(r,t);let i=e.createVertexArray();e.bindVertexArray(i);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let l=e.createTexture();return e.bindTexture(e.TEXTURE_2D,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),m=l,p=r,f=e,d=i,!0}catch(e){return console.error("datamosh init:",e),u=!0,!1}}())return void l.drawImage((0,t.effectFrame)(e),0,0,y,T);let R=f;(h.width!==y||h.height!==T)&&(h.width=y,h.height=T),R.activeTexture(R.TEXTURE0),R.bindTexture(R.TEXTURE_2D,m),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,!0);try{(0,r.uploadSourceTex)(R,m,e,(0,t.effectFrame)(e))}catch{return}let S=259*(e.contrast+255)/(255*(259-e.contrast)),_=e.animated&&null!=A?A/Math.max(300,e.animSpeed||3e3):0,C=(e.dmPalette?.length??0)>=2?e.dmPalette.slice(0,5):["#100a1e","#7a2ea8","#ff6a3d","#ffe9c7"],k=C.length,P=new Float32Array(15);C.forEach((e,t)=>{let[a,o,r]=function(e,t){let a=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!a)return t;let o=parseInt(a[1],16);return[(o>>16&255)/255,(o>>8&255)/255,(255&o)/255]}(e,[.5,.5,.5]);P[3*t]=a,P[3*t+1]=o,P[3*t+2]=r}),R.bindVertexArray(d),R.bindFramebuffer(R.FRAMEBUFFER,null),R.viewport(0,0,y,T),R.useProgram(p),R.uniform1i(g.uSrc,0),R.uniform2f(g.uRes,y,T),R.uniform1f(g.uTime,_),R.uniform1f(g.uAnimated,(0,i.animAmount)(e,A));let U=(0,a.coverageAmount)(e);R.uniform1f(g.uBlock,(e.dmBlock??22)/100),R.uniform1f(g.uDisplace,(e.dmDisplace??65)/100*U),R.uniform1f(g.uScatter,(e.dmScatter??22)/100*U),R.uniform1f(g.uSmear,(e.dmSmear??45)/100*U),R.uniform1f(g.uSplit,(e.dmSplit??45)/100*U),R.uniform1f(g.uGrain,(e.dmGrain??30)/100*U),R.uniform1f(g.uDuotone,(e.dmDuotone??90)/100*U),R.uniform3fv(g.uInks,P),R.uniform1i(g.uInkCount,k);let[I,M]=(0,n.scanUniform)(e.animPreset);R.uniform2f(g.uDir,I,-M),R.uniform1f(g.uSeed,(e.dmSeed??4)*1.7),R.uniform1f(g.uIntensity,(e.dmIntensity??100)/100),R.uniform1f(g.uCov,U),R.uniform1f(g.uContrast,S),R.uniform1f(g.uBright,e.brightness/100),R.uniform1f(g.uInvert,+!!e.invert),R.drawArrays(R.TRIANGLES,0,3),l.drawImage(h,0,0)}],36997);let y=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,T=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uPanel;      // grid cells across (world frequency of the tiling)
uniform float uSeam;       // 0..1 mullion darkness + glint
uniform float uRefract;    // 0..1 reed-lens bend + per-panel shift
uniform float uFlow;       // 0..1 vertical liquid warp strength
uniform float uViscosity;  // ripple scale (world frequency of the flow)
uniform float uSheen;      // 0..1 wet specular
uniform float uLight;      // light angle, radians
uniform float uPhase;      // 0..1 position inside one animation loop, 0 when still
uniform float uAnim;       // ANIMATION DEPTH 0..1 (Animation Intensity). Scales
                           // the reflection sweep, the water's advection and the
                           // gleam's swing; 0 is the still pane.
uniform float uContrast;   // global tone pipeline contrast factor
uniform float uBright;     // global brightness, -1..1
uniform float uInvert;     // 0/1
uniform sampler2D uPaneMask; // per-pane coverage: 1 = glazed, 0 = open frame
uniform vec2  uPaneCells;    // pane grid dims; x < 0.5 = every pane glazed

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// COVERAGE = HOW MANY PANES ARE GLAZED. The sheet is a grid, so coverage is
// resolved on that grid: each pane is fitted WHOLE or left as open frame. Never
// a region growing over the picture — glass comes in sheets, not in blobs.
float paneGlazed(vec2 cell) {
  if (uPaneCells.x < 0.5) return 1.0;
  return texture(uPaneMask, (cell + 0.5) / uPaneCells).r;
}

// Tone pipeline (same order as the other replacement engines), then invert.
vec3 srcAt(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// ---- value-noise fbm --------------------------------------------------------
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + vec2(19.1, 47.3);
    a *= 0.5;
  }
  return s;
}

// Seamlessly looping fbm: the field is advected by travel over one loop and
// crossfaded against a copy that is already one full period along, weighted by
// the phase itself. At uPhase 0 and 1 the result is the same field, so the water
// runs continuously and the export still loops.
float loopFbm(vec2 p, vec2 travel) {
  // Animation Intensity scales the TRAVEL, not the phase: shrinking the phase
  // would break the seam this function exists to hide (it needs the full 0..1
  // sweep for the crossfade to land back on the same field). Shorter travel is
  // a shallower current, and at 0 both taps collapse to fbm(p) — the still
  // water the paused frame draws.
  vec2 tr = travel * uAnim;
  float a = fbm(p + tr * uPhase);
  float b = fbm(p + tr * (uPhase - 1.0));
  return mix(a, b, uPhase);
}

// Glass height field: fluted reed bulge (per column) + liquid ripple. Feeds the
// normal that lights the wet surface.
float heightAt(vec2 uv, vec2 asp) {
  vec2 g = uv * asp * uPanel;
  float fcx = fract(g.x) * 2.0 - 1.0;              // -1..1 across the column
  float reed = sqrt(max(0.0, 1.0 - fcx * fcx));    // semicircle reed profile
  vec2 wp = uv * asp * uViscosity;
  float rip = loopFbm(wp, vec2(0.0, 0.30));
  return reed * 0.55 + rip * 0.9;
}

void main() {
  vec2 uv  = vUV;
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);

  // The panel grid is resolved first: the reflection sweep needs the cell id to
  // give every sheet its own beat, and Coverage is decided on this same grid.
  vec2 g   = uv * asp * uPanel;
  vec2 cell = floor(g);
  vec2 fc  = fract(g);

  // Is this pane glazed? Whole panes only — inside one, the FULL glass (bend,
  // mullions, sheen); where a pane is missing, the bare picture through the
  // open frame.
  vec3 plain = srcAt(uv);
  float gCov = paneGlazed(cell);

  // 1. REFLECTION SWEEP — the signature animation. A reflected window travels
  //    along the light axis: one wide bar with a thin companion, the pair fully
  //    off-frame at phase 0 and 1 so the loop closes invisibly. Each sheet is
  //    delayed by its own panel hash, so the glare crosses the wall sheet by
  //    sheet instead of as one straight line — non-coplanar glass.
  vec2 Ldir = vec2(cos(uLight), sin(uLight));
  float projS = dot(uv - 0.5, Ldir);                    // ≈ -0.7 .. 0.7
  float ps  = fract(uPhase + hash(cell + 3.7) * 0.18);
  float bc  = mix(-1.05, 1.05, ps);                     // bar centre, starts/ends off-frame
  float barA = exp(-pow((projS - bc) / 0.10, 2.0));     // wide pane of the reflection
  float barB = exp(-pow((projS - bc + 0.17) / 0.042, 2.0)); // thin mullion beside it
  float sweep = min(1.5, barA * 0.85 + barB) * uAnim;

  // 2. Liquid warp — anisotropic domain warp. Sideways drag varies down the
  //    frame, so the picture smears into wavering vertical ribbons.
  vec2 wp = uv * asp * uViscosity;
  float nx = loopFbm(wp, vec2(0.0, 0.30));
  float ny = loopFbm(wp * 1.7 + vec2(5.2, 1.3), vec2(-0.22, -0.22));
  vec2 flow = vec2((nx - 0.5), (ny - 0.5) * 0.30) * (uFlow * 0.10);

  // 3. Fluted panels — reed lens bends the horizontal sample within each column;
  //    a per-cell shift jogs the whole panel so sheets misalign at the seams.
  //    Under the sweep the bend deepens: glare reads as thicker glass.
  float fcx = fc.x * 2.0 - 1.0;
  float lens = fcx * sqrt(max(0.0, 1.0 - fcx * fcx));   // reed refraction slope
  vec2 panelShift = (hash22(cell) - 0.5) * uRefract * 0.018;
  vec2 refr = (vec2(lens * uRefract * 0.05, 0.0) + panelShift) * (1.0 + sweep * 0.35);

  vec2 suv = uv + flow + refr;

  // Chromatic dispersion through the glass — thickest where it bends most.
  float disp = (uRefract * 0.004 + uFlow * 0.002);
  vec2 dv = normalize(flow + refr + 1e-5) * disp;
  vec3 col;
  col.r = srcAt(suv + dv).r;
  col.g = srcAt(suv).g;
  col.b = srcAt(suv - dv).b;

  // 4. Mullions — the seams are ROUNDED GLASS BARS, not painted lines. Each seam
  //    is a half-round glass rod: it has its own cross-section normal, so it
  //    lenses the picture behind it, carries a running specular highlight and a
  //    bright fresnel rim. Adjacent cells each render half a rod, so the full
  //    round bar forms continuously across the shared border.
  vec2 edgeD = min(fc, 1.0 - fc);
  float bw    = mix(0.045, 0.10, uSeam);      // bar half-width grows with Seam
  bool  vert  = edgeD.x < edgeD.y;            // nearer seam axis
  float e1    = vert ? edgeD.x : edgeD.y;
  float t     = clamp(e1 / bw, 0.0, 1.0);     // 0 rod centre → 1 rod edge
  float inBar = 1.0 - smoothstep(0.82, 1.0, t);
  float dome  = sqrt(max(0.0, 1.0 - t * t));  // rounded cross-section height
  // rod normal points across the bar (semicircle), flat on top, sideways at rim
  vec2 nm = vec2(0.0);
  if (vert) nm.x = (fc.x < 0.5 ? 1.0 : -1.0) * t;
  else      nm.y = (fc.y < 0.5 ? 1.0 : -1.0) * t;
  vec3 Nbar = normalize(vec3(nm * 1.6, dome + 0.05));

  if (inBar > 0.001) {
    // lens the picture through the rod — the round glass bar magnifies and bends
    // what's behind it toward its axis (stronger throw than the flat panels).
    vec2 lensUV = suv - Nbar.xy * (0.03 + uRefract * 0.04);
    vec3 glass;
    glass.r = srcAt(lensUV + dv * 2.0).r;
    glass.g = srcAt(lensUV).g;
    glass.b = srcAt(lensUV - dv * 2.0).b;
    glass = mix(glass, glass * vec3(0.88, 0.94, 1.07), 0.4);     // faint cool glass tint
    glass *= mix(0.9, 1.05, dome);                               // gentle rim shade
    col = mix(col, glass, inBar);
    // BRIGHT SPECULAR CROWN — the signature glint line running along the rod's
    // top. Absolute white so the bar reads as glass even over a dark picture.
    float crown = smoothstep(0.5, 0.0, t);                       // thin line at rod centre
    col += vec3(1.0) * crown * crown * inBar * (0.35 + 0.6 * uSheen);
    // The passing reflection sets the rod alight as it crosses it — the rods are
    // what actually announce the sweep, the panes only bloom.
    col += vec3(1.0) * crown * inBar * sweep * (0.5 + 0.8 * uSheen);
    // directional running highlight (light angle) — glides along the bar
    vec3 Lb = normalize(vec3(cos(uLight), sin(uLight), 0.7));
    vec3 Hb = normalize(Lb + vec3(0.0, 0.0, 1.0));
    float sb = pow(max(dot(Nbar, Hb), 0.0), 30.0);
    col += vec3(1.0) * sb * inBar * (0.5 + 0.9 * uSheen);
    // FRESNEL RIM — bright cool edge where the glass curves away from view
    float fres = pow(1.0 - dome, 2.0);
    col += vec3(0.8, 0.9, 1.0) * fres * inBar * (0.4 + 0.6 * uSheen) * (1.0 + sweep);
  }

  // 5. Wet sheen — normal from the glass height field, lit by a moving specular
  //    plus a broad diagonal sweep.
  vec2 e = vec2(1.5 / uRes.x, 1.5 / uRes.y);
  float hL = heightAt(uv - vec2(e.x, 0.0), asp);
  float hR = heightAt(uv + vec2(e.x, 0.0), asp);
  float hD = heightAt(uv - vec2(0.0, e.y), asp);
  float hU = heightAt(uv + vec2(0.0, e.y), asp);
  vec3 N = normalize(vec3((hL - hR) * 3.0, (hD - hU) * 3.0, 1.0));

  vec3 L = normalize(vec3(cos(uLight), sin(uLight), 0.7));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), mix(12.0, 80.0, uSheen));

  // Standing diagonal gleam, one whole cycle per loop so it closes cleanly.
  // The gleam's TRAVEL is what animates (its standing shape is in the still
  // frame at uPhase 0), so the depth rides on the phase term alone.
  float gleam = 0.5 + 0.5 * sin(projS * 4.0 + uPhase * 6.28318 * uAnim);
  col += vec3(1.0) * spec * (0.5 + 0.9 * uSheen);
  col += vec3(0.9, 0.95, 1.0) * gleam * gleam * uSheen * 0.10;

  // The reflection's own bloom on the panes: cool white, scaled by how wet the
  // surface is, on top of the rod flare above.
  col += vec3(1.0, 0.99, 0.96) * sweep * (0.10 + 0.22 * uSheen);

  // 6. COVERAGE: glazed panes keep everything above; empty ones fall back to
  //    the picture at this pixel's own uv. One sample path either way, so there
  //    is never a displaced ghost blended over a sharp copy.
  col = mix(plain, col, gCov);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,A=!1,E=null,R=null,S=null,_=null,C=null,k=null,P={},U=["uSrc","uRes","uPanel","uSeam","uRefract","uFlow","uViscosity","uSheen","uLight","uPhase","uAnim","uContrast","uBright","uInvert","uPaneMask","uPaneCells"];function I(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("vitrine shader:",e.getShaderInfoLog(o)),null)}let M="vitrine";function L(){(0,o.releaseContext)(R),(0,o.forgetGL)(M),A=!1,E=null,R=null,S=null,_=null,C=null,k=null}function D(e){return Math.max(0,Math.min(1,e))}e.s(["renderVitrine",0,function(e,n,s,l,c,u=1){if(!e.source)return;if(!function(){if(A)return!1;if(R&&!R.isContextLost())return(0,o.touchGL)(M,L),!0;R&&L();try{(E=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),L()}),(0,o.touchGL)(M,L);let e=E.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return A=!0,!1;let t=I(e,e.VERTEX_SHADER,y),a=I(e,e.FRAGMENT_SHADER,T);if(!t||!a)return A=!0,!1;let r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.error("vitrine link:",e.getProgramInfoLog(r)),A=!0,!1;for(let t of(e.useProgram(r),U))P[t]=e.getUniformLocation(r,t);let i=e.createVertexArray();e.bindVertexArray(i);let n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),C=e.createTexture(),e.bindTexture(e.TEXTURE_2D,C),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),k=e.createTexture(),e.bindTexture(e.TEXTURE_2D,k),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),R=e,S=r,_=i,!0}catch(e){return console.error("vitrine init:",e),A=!0,!1}}())return void n.drawImage((0,t.effectFrame)(e),0,0,s,l);let h=R;(E.width!==s||E.height!==l)&&(E.width=s,E.height=l),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,C),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,!0);try{(0,r.uploadSourceTex)(h,C,e,(0,t.effectFrame)(e))}catch{return}let f=259*(e.contrast+255)/(255*(259-e.contrast)),d=!!e.animated&&null!=c,m=Math.max(300,e.animSpeed||3e3),p=d?c/m:0,g=p-Math.floor(p),v=d?.2*Math.sin(g*Math.PI*2)*(0,i.animAmount)(e,c):0,x=(e.vitrineLight??135)*Math.PI/180+v;h.viewport(0,0,s,l),h.useProgram(S),h.bindVertexArray(_);let b=4+22*D((e.vitrinePanel??45)/100);h.uniform1i(P.uSrc,0),h.uniform2f(P.uRes,s,l),h.uniform1f(P.uPanel,b);let w=(0,a.coverageAmount)(e),F=Math.max(1,Math.ceil(s/l*b)),B=Math.max(1,Math.ceil(b)),G=w<1?(0,a.solveCellCoverage)(e,w,F,B):null;if(h.activeTexture(h.TEXTURE1),h.bindTexture(h.TEXTURE_2D,k),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,!1),h.pixelStorei(h.UNPACK_ALIGNMENT,1),G){let e=new Uint8Array(G.length);for(let t=0;t<B;t++)e.set(G.subarray((B-1-t)*F,(B-t)*F),t*F);h.texImage2D(h.TEXTURE_2D,0,h.R8,F,B,0,h.RED,h.UNSIGNED_BYTE,e)}else h.texImage2D(h.TEXTURE_2D,0,h.R8,1,1,0,h.RED,h.UNSIGNED_BYTE,new Uint8Array([255]));h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,!0),h.uniform1i(P.uPaneMask,1),h.uniform2f(P.uPaneCells,G?F:0,G?B:0),h.activeTexture(h.TEXTURE0),h.uniform1f(P.uSeam,D((e.vitrineSeam??55)/100)),h.uniform1f(P.uRefract,D((e.vitrineRefract??50)/100)),h.uniform1f(P.uFlow,D((e.vitrineFlow??55)/100)),h.uniform1f(P.uViscosity,2+7*D((e.vitrineViscosity??40)/100)),h.uniform1f(P.uSheen,D((e.vitrineSheen??60)/100)),h.uniform1f(P.uLight,x),h.uniform1f(P.uPhase,g),h.uniform1f(P.uAnim,(0,i.animAmount)(e,c)),h.uniform1f(P.uContrast,f),h.uniform1f(P.uBright,e.brightness/100),h.uniform1f(P.uInvert,+!!e.invert),h.drawArrays(h.TRIANGLES,0,3),n.drawImage(E,0,0)}],34472);let F=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,B=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform vec2  uCenter;      // kaleidoscope centre, uv space (0..1)
uniform float uLength;      // Zoom: radial scale of sampled source detail
uniform float uCore;        // Segments: number of mirrored wedges
uniform float uStreaks;     // Twist: radius-dependent swirl, radians
uniform float uChroma;      // 0..1 prismatic seam fringe
uniform float uSpin;        // Rotate: overall mandala rotation, radians
uniform float uVignette;    // 0..1 petal gaps + corner darkening
uniform float uCov;         // 0..1 master Coverage: how far the fold happens
uniform float uTime;        // animation phase, 0 when still
uniform float uAnim;        // ANIMATION DEPTH 0..1 (Animation Intensity), 0 still.
                            // Every motion term below is multiplied by it, so it
                            // is a continuous amplitude, not an on/off gate: at 0
                            // the mandala is frame-identical to the paused frame,
                            // at 1 it runs the full designed breathe/twist/ripple.
uniform float uContrast;    // global tone pipeline contrast factor
uniform float uBright;      // global brightness, -1..1
uniform float uInvert;      // 0/1

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Shared tone pipeline (same order as the other replacement engines), + invert.
vec3 tone(vec3 c) {
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}
// Mirror-tile a uv into 0..1 so folded coords stay continuous at the frame edge.
vec2 mirrorUV(vec2 uv) {
  uv = abs(uv);
  uv = 1.0 - abs(1.0 - mod(uv, 2.0));
  return uv;
}
vec3 srcAt(vec2 uv) {
  return tone(texture(uSrc, mirrorUV(uv)).rgb);
}

void main() {
  // Aspect-correct the geometry so the mandala is round on non-square frames.
  vec2  asp = vec2(uRes.x / uRes.y, 1.0);
  vec2  c   = uCenter;
  vec2  d   = (vUV - c) * asp;          // vector from centre, corrected
  float r   = length(d);                // radius in corrected space
  float ang = atan(d.y, d.x);

  // 1. Rotate the whole mandala (SPIN + slow animation drift) and add a
  //    radius-dependent TWIST. The twist swings back and forth over time, so
  //    the spokes bow in and out — the mandala breathes like a live pinwheel.
  // The drift is gated too — uTime keeps running at any intensity, so without
  // uAnim here the mandala would still rotate at Intensity 0.
  //
  // uTime is the LOOP phase, 0..1 across one export loop (two animation
  // cycles, engine/motionLoop.ts). Every motion term is a whole number of
  // turns of it, so the last frame of a loop runs straight into the first.
  float ph   = uTime * TAU;
  float N    = max(2.0, floor(uCore + 0.5));
  float seg  = TAU / N;
  // Drift turns a WHOLE number of mirror wedges per loop (the fold makes a
  // one-wedge turn identical to no turn), picked so the turn stays near the
  // old ~1 rad per loop whatever the mirror count.
  float wedges = max(1.0, floor(N / TAU + 0.5));
  ang += uSpin + step(0.0001, uAnim) * wedges * seg * uTime;
  ang += (uStreaks + uAnim * 0.7 * sin(ph)) * r;

  // 2. Mirror-fold the angle into one of N wedges — the kaleidoscope mirror.
  float halfSeg = seg * 0.5;
  float aw   = mod(ang, seg);
  aw = abs(aw - halfSeg);                  // reflect about the wedge midline: 0..halfSeg

  // 3. Rebuild a sample coord from the folded angle and a ZOOM-scaled radius,
  //    then read the source (with an optional prismatic seam split).
  // Zoom pulse: source detail slowly inhales toward / exhales from the centre.
  float zr   = r * uLength * (1.0 + uAnim * 0.10 * sin(ph + 2.1));
  vec2  sd   = vec2(cos(aw), sin(aw)) * zr;
  // COVERAGE: lerp the folded sample coord back toward the pixel's own uv, so
  // lowering Coverage un-folds the kaleidoscope instead of fading a finished one
  // over the source. Still ONE tap per pixel, so there is no ghosted double.
  vec2  base = mix(vUV, c + sd / asp, uCov);

  vec3 col;
  // Dispersion: the prismatic seam fringe. R and B are sampled a little to
  // either side of the wedge angle so the mandala seams split into spectrum.
  // The old 0.05 ceiling was imperceptible; 0.22 rad at the top gives a real
  // rainbow spread, and it still pulses with the animation so the seams glint.
  float chroma = uChroma * 0.22 * (1.0 + uAnim * 0.6 * sin(ph + 1.0)) * uCov;
  if (chroma > 0.0005) {
    float a1 = aw + chroma, a2 = aw - chroma;
    vec2 bR = mix(vUV, c + vec2(cos(a1), sin(a1)) * zr / asp, uCov);
    vec2 bB = mix(vUV, c + vec2(cos(a2), sin(a2)) * zr / asp, uCov);
    col = vec3(
      texture(uSrc, mirrorUV(bR)).r,
      texture(uSrc, mirrorUV(base)).g,
      texture(uSrc, mirrorUV(bB)).b
    );
    col = tone(col);
  } else {
    col = srcAt(base);
  }

  // 4. Petal gaps: carve out pure black negative space between the spokes.
  // The distance from the seam (aw) determines if we are in a spoke or a gap.
  // We make the gaps widen as radius (r) increases, creating sharp petal shapes.
  float seamDist = aw / halfSeg; // 0.0 at the bright spoke, 1.0 at the dark middle
  
  float breathe = 1.0 + uAnim * 0.12 * sin(ph + 4.2);
  
  // spoke thickness shrinks as radius grows. uVignette controls the overall gap size.
  float baseThickness = mix(1.3, 0.4, uVignette);
  float thickness = mix(baseThickness, 0.08, smoothstep(0.0, 1.0, r)) * breathe;
  
  // Sharp, elegant cutoff for the pure black gaps
  float gap = smoothstep(thickness - 0.15, thickness + 0.05, seamDist);
  
  // The gaps are ALWAYS pure black. No ghosting of the original image!
  // Coverage opens the petals back up: at 0 no gap is carved at all.
  col *= clamp(1.0 - gap * uCov, 0.0, 1.0);

  // 5. Radiating energy: bright rings race outward from the centre along the
  //    spokes, giving the burst a real sense of pulsing outward. Rides on the
  //    spoke mask (1 - gap) so the dark petals stay clean.
  float ripple = 0.5 + 0.5 * sin(r * 9.0 - ph * 2.0);
  col += col * uAnim * 0.22 * ripple * (1.0 - gap) * uCov;

  // Corner sink so the mandala sits on darkness (shares the VIGNETTE control).
  col *= 1.0 - uVignette * uCov * 0.6 * smoothstep(0.55, 1.3, r);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,G=!1,V=null,O=null,N=null,X=null,z=null,W={},H=["uSrc","uRes","uCenter","uLength","uCore","uStreaks","uChroma","uSpin","uVignette","uCov","uTime","uAnim","uContrast","uBright","uInvert"];function q(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("starburst shader:",e.getShaderInfoLog(o)),null)}let Y="starburst";function j(){(0,o.releaseContext)(O),(0,o.forgetGL)(Y),G=!1,V=null,O=null,N=null,X=null,z=null}function K(e){return Math.max(0,Math.min(1,e))}e.s(["renderStarburst",0,function(e,n,s,l,c,u=1){if(!e.source)return;if(!function(){if(G)return!1;if(O&&!O.isContextLost())return(0,o.touchGL)(Y,j),!0;O&&j();try{(V=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),j()}),(0,o.touchGL)(Y,j);let e=V.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return G=!0,!1;let t=q(e,e.VERTEX_SHADER,F),a=q(e,e.FRAGMENT_SHADER,B);if(!t||!a)return G=!0,!1;let r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.error("starburst link:",e.getProgramInfoLog(r)),G=!0,!1;for(let t of(e.useProgram(r),H))W[t]=e.getUniformLocation(r,t);let i=e.createVertexArray();e.bindVertexArray(i);let n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),z=e.createTexture(),e.bindTexture(e.TEXTURE_2D,z),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),O=e,N=r,X=i,!0}catch(e){return console.error("starburst init:",e),G=!0,!1}}())return void n.drawImage((0,t.effectFrame)(e),0,0,s,l);let h=O;(V.width!==s||V.height!==l)&&(V.width=s,V.height=l),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,z),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,!0);try{(0,r.uploadSourceTex)(h,z,e,(0,t.effectFrame)(e))}catch{return}let f=259*(e.contrast+255)/(255*(259-e.contrast)),d=!!e.animated&&null!=c,m=Math.max(300,e.animSpeed||3e3),p=K((e.starburstCenterX??50)/100),g=1-K((e.starburstCenterY??50)/100);h.viewport(0,0,s,l),h.useProgram(N),h.bindVertexArray(X),h.uniform1i(W.uSrc,0),h.uniform2f(W.uRes,s,l),h.uniform2f(W.uCenter,p,g),h.uniform1f(W.uLength,1+14*K((e.starburstLength??62)/100)),h.uniform1f(W.uCore,Math.round(3+13*K((e.starburstCore??22)/100))),h.uniform1f(W.uStreaks,-3.5+7*K((e.starburstStreaks??55)/100)),h.uniform1f(W.uChroma,K((e.starburstChroma??0)/100)),h.uniform1f(W.uSpin,-3.14159+6.28318*K((e.starburstSpin??50)/100)),h.uniform1f(W.uVignette,K((e.starburstVignette??42)/100)),h.uniform1f(W.uCov,(0,a.coverageAmount)(e)),h.uniform1f(W.uTime,d?c/m/2%1:0),h.uniform1f(W.uAnim,(0,i.animAmount)(e,c)),h.uniform1f(W.uContrast,f),h.uniform1f(W.uBright,e.brightness/100),h.uniform1f(W.uInvert,+!!e.invert),h.drawArrays(h.TRIANGLES,0,3),n.drawImage(V,0,0)}],15783);let $=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,J=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform vec2  uCenter;      // focus / pull origin, uv space (0..1)
uniform float uStrength;    // radial pull, 0..~0.85 (streak length)
uniform float uFocus;       // radius of the sharp central eye, uv space
uniform float uBloom;       // 0..1 highlight glow
uniform float uTwist;       // static spiral of the streaks, -3..3 rad at the rim (0 = radial)
uniform float uTime;        // cycle phase in radians (0..2pi), 0 when still
uniform float uAnim;        // ANIMATION DEPTH 0..1 (Animation Intensity), 0 still.
                            // Both motion terms below are multiplied by it, so
                            // it reads as a continuous amplitude: at 0 the pull
                            // and swirl sit at their still values.
uniform float uContrast;    // global tone pipeline contrast factor
uniform float uBright;      // global brightness, -1..1
uniform float uInvert;      // 0/1

const int MAX_SAMPLES = 64;

// Shared tone pipeline (same order as the other replacement engines), + invert.
vec3 tone(vec3 c) {
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// Interleaved gradient noise, 0..1. Screen-stable, no visible structure — used
// to offset each pixel's tap ladder so neighbouring pixels sample DIFFERENT
// points along the streak. Without it the taps land on the same discrete ring
// radii frame-wide and the blur reads as stacked ghost copies ("layers").
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

void main() {
  vec2  asp = vec2(uRes.x / uRes.y, 1.0);
  vec2  c   = uCenter;
  vec2  d   = vUV - c;                       // ray from centre, uv space
  float r   = length(d * asp);               // aspect-correct radius

  // Animation: the burst blooms once per cycle. The pull swells and eases
  // (streaks lengthen and retract) and the glow flares with it below. No
  // rotation: the streaks stay radial, only the static Twist control turns
  // them. uTime is the cycle phase in radians, so the loop closes with no
  // seam, and sin() is zero at phase 0, so switching Animated on starts from
  // the still frame.
  // Capped where the old breath peaked: past 1.0 the march would cross the
  // centre and smear in a mirrored copy of the frame.
  float pull  = min(uStrength * (1.0 + uAnim * 0.35 * sin(uTime)), 0.95);
  float swirl = uTwist * r;
  float cs = cos(swirl), sn = sin(swirl);
  mat2  rot = mat2(cs, -sn, sn, cs);

  // 1. Radial march: walk N taps from the pixel toward the centre, averaging.
  //    Each tap scales the ray down by up to "pull", so displacement grows w/ radius.
  //
  //    Tap COUNT is adaptive: the streak this pixel travels is (pull * r) in uv,
  //    i.e. pull*r*uRes.y pixels long. One tap per ~1.2px keeps consecutive taps
  //    inside a texel of each other (no gaps = no bands), and pixels near the
  //    centre — whose streak is a few pixels — cost only the floor of 8 taps.
  float streakPx = pull * r * uRes.y;
  int   n = int(clamp(streakPx * 0.85, 8.0, float(MAX_SAMPLES)));

  //    Tap OFFSET is jittered per pixel by up to one tap spacing, so what is
  //    left of the gap turns into fine noise instead of a hard ring edge.
  float jitter = ign(gl_FragCoord.xy);

  vec3  acc  = vec3(0.0);
  float wsum = 0.0;
  vec3  bloomAcc = vec3(0.0);
  float bsum = 0.0;
  for (int i = 0; i < MAX_SAMPLES; i++) {
    if (i >= n) break;
    float t = (float(i) + jitter) / float(n);    // 0..1 along the ray
    float scale = 1.0 - pull * t;                // pull toward centre
    vec2  off = rot * (d * scale);
    vec2  suv = c + off;
    vec3  s = tone(texture(uSrc, suv).rgb);
    // Smooth forward weighting keeps the crisp outer sample dominant so the
    // streaks read as motion off a sharp subject, not uniform mush. Smoothstep
    // (not linear) so the tail fades out instead of ending on a visible step.
    float w = mix(1.0, 0.35, smoothstep(0.0, 1.0, t));
    acc  += s * w;
    wsum += w;
    // 3. Bloom energy: brights smeared along the streak, weighted by luminance\xb2.
    float lum = dot(s, vec3(0.299, 0.587, 0.114));
    bloomAcc += s * lum * lum * w;
    bsum += w;
  }
  vec3 col = acc / max(wsum, 1e-4);
  vec3 bloom = bloomAcc / max(bsum, 1e-4);

  // 2. Focus: blend the untouched source back over the central eye so the
  //    subject stays sharp inside the calm centre of the burst.
  if (uFocus > 0.001) {
    vec3 sharp = tone(texture(uSrc, vUV).rgb);
    // Wide ramp (0.15x → 1x of the radius): a narrow one puts a visible ring
    // where the sharp eye meets the blur.
    float eye = 1.0 - smoothstep(uFocus * 0.15, uFocus, r);
    col = mix(col, sharp, eye * 0.7);
  }

  // 3. Add the bloom glow on top (soft-additive, so only brights flare). It
  //    flares with the pull, so the brights burn hardest at full stretch.
  col += bloom * uBloom * 0.9 * (1.0 + uAnim * 0.4 * sin(uTime));

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,Z=!1,Q=null,ee=null,et=null,ea=null,eo=null,er={},ei=["uSrc","uRes","uCenter","uStrength","uFocus","uBloom","uTwist","uTime","uAnim","uContrast","uBright","uInvert"];function en(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("warpbloom shader:",e.getShaderInfoLog(o)),null)}function es(e){return Math.max(0,Math.min(1,e))}e.s(["renderWarpbloom",0,function(e,o,n,s,l,c=1){if(!e.source)return;if(!function(){if(Z)return!1;if(ee)return!0;try{(Q=document.createElement("canvas")).addEventListener("webglcontextlost",()=>{Z=!0});let e=Q.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return Z=!0,!1;let t=en(e,e.VERTEX_SHADER,$),a=en(e,e.FRAGMENT_SHADER,J);if(!t||!a)return Z=!0,!1;let o=e.createProgram();if(e.attachShader(o,t),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return console.error("warpbloom link:",e.getProgramInfoLog(o)),Z=!0,!1;for(let t of(e.useProgram(o),ei))er[t]=e.getUniformLocation(o,t);let r=e.createVertexArray();e.bindVertexArray(r);let i=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),eo=e.createTexture(),e.bindTexture(e.TEXTURE_2D,eo),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),ee=e,et=o,ea=r,!0}catch(e){return console.error("warpbloom init:",e),Z=!0,!1}}())return void o.drawImage((0,t.effectFrame)(e),0,0,n,s);let u=ee;(Q.width!==n||Q.height!==s)&&(Q.width=n,Q.height=s),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,eo),u.pixelStorei(u.UNPACK_FLIP_Y_WEBGL,!0);try{(0,r.uploadSourceTex)(u,eo,e,(0,t.effectFrame)(e))}catch{return}let h=259*(e.contrast+255)/(255*(259-e.contrast)),{amt:f,p:d}=(0,i.motionClock)(e,l),m=es((e.warpbloomCenterX??50)/100),p=1-es((e.warpbloomCenterY??50)/100);u.viewport(0,0,n,s),u.useProgram(et),u.bindVertexArray(ea);let g=(0,a.coverageAmount)(e);u.uniform1i(er.uSrc,0),u.uniform2f(er.uRes,n,s),u.uniform2f(er.uCenter,m,p),u.uniform1f(er.uStrength,(0+.85*es((e.warpbloomStrength??58)/100))*g),u.uniform1f(er.uFocus,0+.6*es((e.warpbloomFocus??28)/100)),u.uniform1f(er.uBloom,es((e.warpbloomBloom??45)/100)*g),u.uniform1f(er.uTwist,(e.warpbloomTwist??0)/100*3*g),u.uniform1f(er.uTime,d*Math.PI*2),u.uniform1f(er.uAnim,f),u.uniform1f(er.uContrast,h),u.uniform1f(er.uBright,e.brightness/100),u.uniform1f(er.uInvert,+!!e.invert),u.drawArrays(u.TRIANGLES,0,3),o.drawImage(Q,0,0)}],47152);let el=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ec=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uBlur;        // defocus disc radius, uv space
uniform float uGrain;       // 0..1 grain strength
uniform float uBloom;       // 0..1 highlight glow
uniform float uSat;         // saturation multiplier (1 = neutral)
uniform float uWarmth;      // -1..1 cool..warm grade
uniform float uVignette;    // 0..1 corner darkening
uniform float uTime;        // animation phase, 0 when still
uniform float uAnim;        // ANIMATION DEPTH 0..1 (Animation Intensity): the
                            // rate of the film-grain re-scatter. 0 = stable dust
uniform float uContrast;    // global tone pipeline contrast factor
uniform float uBright;      // global brightness, -1..1
uniform float uInvert;      // 0/1
${a.COV_GLSL}

const int SAMPLES = 32;
const float GOLDEN = 2.399963229728653; // golden angle (rad)

// Shared tone pipeline (same order as the other replacement engines), + invert.
vec3 tone(vec3 c) {
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// Dave Hoskins hash21 — decorrelated in both axes (the naive p.x*p.y hash
// bands into vertical streaks on a grain field, so we avoid it here).
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2  asp = vec2(uRes.x / uRes.y, 1.0);

  // 1. Defocus: golden-angle spiral of taps over a disc, gaussian-weighted.
  vec3  acc  = vec3(0.0);
  float wsum = 0.0;
  vec3  bloomAcc = vec3(0.0);
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i);
    float t  = (fi + 0.5) / float(SAMPLES);   // 0..1 (radial fraction)
    float rad = sqrt(t) * uBlur;              // sqrt = even area coverage
    float ang = fi * GOLDEN;
    vec2  off = vec2(cos(ang), sin(ang)) * rad / asp;
    vec3  s   = tone(texture(uSrc, vUV + off).rgb);
    float w   = exp(-2.2 * t);                // gaussian-ish falloff
    acc  += s * w;
    wsum += w;
    // 2. Bloom energy from the brights along the disc.
    float lum = dot(s, vec3(0.299, 0.587, 0.114));
    bloomAcc += s * lum * lum * w;
  }
  vec3 col   = acc / max(wsum, 1e-4);
  vec3 bloom = bloomAcc / max(wsum, 1e-4);

  // 2. Soft-additive bloom (only brights flare).
  col += bloom * uBloom * 0.9;

  // 3a. Saturation: push colour away from its grey luminance.
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(l), col, uSat);

  // 3b. Warmth grade: tilt toward amber / steel, gently rebalanced so overall
  //     brightness holds. Warm lifts R, drops B; cool the reverse.
  col.r = clamp(col.r + uWarmth * 0.09, 0.0, 1.0);
  col.b = clamp(col.b - uWarmth * 0.09, 0.0, 1.0);
  col.g = clamp(col.g + uWarmth * 0.02, 0.0, 1.0);

  // 4. Sprinkle film grain: SCATTERED specks (impulse noise), not uniform TV
  //    static. Most pixels stay clean; a sparse set flare bright/dark, over two
  //    grain scales so the dust clumps like scanned film. Denser as grain rises.
  //    Animated => the speck field re-scatters each frame; still => stable dust.
  // A re-scatter has no amplitude to scale — a hash field is either this
  // frame's or another one's, and any non-zero offset gives a completely
  // different (not a milder) field. So the depth lands on how OFTEN the specks
  // are re-drawn, inside the floor: at uAnim 0 the frame index pins to 0, which
  // is the stable dust the still frame shows, and it climbs to the full 24
  // re-scatters per clock-second at 1.
  float frame = floor(uTime * 24.0 * uAnim);
  vec2  fo   = vec2(frame * 1.7, frame * 2.3);
  vec2  gpF  = floor(vUV * uRes / 1.4);        // fine specks
  vec2  gpC  = floor(vUV * uRes / 3.0);        // coarse dust clumps
  float hF   = hash21(gpF + fo);
  float hC   = hash21(gpC + fo * 1.31 + 7.0);
  // High threshold => only the tail of the noise becomes a speck, so the dust
  // stays SPARSE (scattered flecks, not a solid field). Opens a little as grain
  // rises but never floods (~6% coverage min .. ~16% max). uGrain is 0..0.6.
  float thr  = mix(0.965, 0.86, clamp(uGrain / 0.6, 0.0, 1.0));
  float fine   = smoothstep(thr, 1.0, hF)        - smoothstep(thr, 1.0, 1.0 - hF);
  float coarse = smoothstep(thr + 0.02, 1.0, hC) - smoothstep(thr + 0.02, 1.0, 1.0 - hC);
  float speck  = fine * 0.85 + coarse * 0.45;
  // A whisper of uniform base so flat areas aren't dead-clean — kept tiny so it
  // never reads as full-frame static on dark backgrounds.
  float base   = (hash21(gpF + fo + 3.0) - 0.5) * 0.05;
  // Per-speck chroma tint so the dust reads analogue, not pure black/white.
  vec3  cn = vec3(
    hash21(gpF + fo + 11.0),
    hash21(gpF + fo + 23.0),
    hash21(gpF + fo + 41.0)
  ) - 0.5;
  vec3  grain = vec3(speck + base) + cn * abs(speck) * 0.5;
  float lumNow = dot(col, vec3(0.299, 0.587, 0.114));
  // Film dust shows most in the low-mids; ease it off in the deep shadows too so
  // pure-black areas stay calm, and pull back in the highlights.
  float grainMod = smoothstep(0.0, 0.12, lumNow) * mix(1.0, 0.55, smoothstep(0.4, 1.0, lumNow));
  col += grain * grainMod * uGrain;

  // 5. Vignette: sink the corners.
  vec2  d = vUV - 0.5;
  float r = length(d * asp);
  col *= 1.0 - uVignette * smoothstep(0.35, 1.1, r);

  // COVERAGE: an in/out gate on the pixel, not a wind-down of the grade. Inside
  // the covered region the full look (defocus, grain, grade, vignette); outside,
  // the untouched source; a thin feather between. Never a translucent fade.
  vec3 plain = tone(texture(uSrc, vUV).rgb);
  col = mix(plain, col, srcCovGate(vUV, dot(plain, vec3(0.299, 0.587, 0.114))));

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,eu=!1,eh=null,ef=null,ed=null,em=null,ep=null,eg={},ev=["uSrc","uRes","uBlur","uGrain","uBloom","uSat","uWarmth","uVignette","uTime","uAnim","uContrast","uBright","uInvert","uCovC","uCovP","uCovT"];function ex(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("lofi shader:",e.getShaderInfoLog(o)),null)}let eb="lofi";function ew(){(0,o.releaseContext)(ef),(0,o.forgetGL)(eb),eu=!1,eh=null,ef=null,ed=null,em=null,ep=null}function ey(e){return Math.max(0,Math.min(1,e))}e.s(["renderLofi",0,function(e,n,s,l,c,u=1){if(!e.source)return;if(!function(){if(eu)return!1;if(ef&&!ef.isContextLost())return(0,o.touchGL)(eb,ew),!0;ef&&ew();try{(eh=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),ew()}),(0,o.touchGL)(eb,ew);let e=eh.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return eu=!0,!1;let t=ex(e,e.VERTEX_SHADER,el),a=ex(e,e.FRAGMENT_SHADER,ec);if(!t||!a)return eu=!0,!1;let r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.error("lofi link:",e.getProgramInfoLog(r)),eu=!0,!1;for(let t of(e.useProgram(r),ev))eg[t]=e.getUniformLocation(r,t);let i=e.createVertexArray();e.bindVertexArray(i);let n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),ep=e.createTexture(),e.bindTexture(e.TEXTURE_2D,ep),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),ef=e,ed=r,em=i,!0}catch(e){return console.error("lofi init:",e),eu=!0,!1}}())return void n.drawImage((0,t.effectFrame)(e),0,0,s,l);let h=ef;(eh.width!==s||eh.height!==l)&&(eh.width=s,eh.height=l),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,ep),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,!0);try{(0,r.uploadSourceTex)(h,ep,e,(0,t.effectFrame)(e))}catch{return}let f=259*(e.contrast+255)/(255*(259-e.contrast)),d=!!e.animated&&null!=c,m=Math.max(300,e.animSpeed||3e3);h.viewport(0,0,s,l),h.useProgram(ed),h.bindVertexArray(em);let p=(0,a.coverageAmount)(e),g=(0,a.covGLUniforms)(p<1?(0,a.solveSourceCoverage)(e,p,s,l):null,!0);h.uniform2f(eg.uCovC,g.c[0],g.c[1]),h.uniform4f(eg.uCovP,g.p[0],g.p[1],g.p[2],g.p[3]),h.uniform1f(eg.uCovT,g.t),h.uniform1i(eg.uSrc,0),h.uniform2f(eg.uRes,s,l),h.uniform1f(eg.uBlur,0+.05*ey((e.lofiBlur??42)/100)),h.uniform1f(eg.uGrain,0+.6*ey((e.lofiGrain??55)/100)),h.uniform1f(eg.uBloom,ey((e.lofiBloom??30)/100)),h.uniform1f(eg.uSat,0+2*ey((e.lofiSaturation??55)/100)),h.uniform1f(eg.uWarmth,(ey((e.lofiWarmth??50)/100)-.5)*2),h.uniform1f(eg.uVignette,ey((e.lofiVignette??48)/100)),h.uniform1f(eg.uTime,d?c/m*2:0),h.uniform1f(eg.uAnim,(0,i.animAmount)(e,c)),h.uniform1f(eg.uContrast,f),h.uniform1f(eg.uBright,e.brightness/100),h.uniform1f(eg.uInvert,+!!e.invert),h.drawArrays(h.TRIANGLES,0,3),n.drawImage(eh,0,0)}],7512);let eT=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,eA=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uWeave;       // 0..1 fabric thread depth
uniform float uWeavePitch;  // px per thread
uniform float uHalfPitch;   // px halftone dot pitch
uniform float uReg;         // px plate misregistration throw
uniform float uInk;         // 0..2 master ink density
uniform float uFade;        // 0..1 vintage fade (desat + warm)
uniform float uGrain;       // 0..1 paper grain
uniform float uVignette;    // 0..1 corner darkening
uniform float uCov;         // 0..1 master Coverage: how much print is on the frame
uniform float uTime;        // animation phase, 0 when still
uniform float uAnim;        // ANIMATION DEPTH 0..1 (Animation Intensity): the
                            // amplitude of the weave sway and the rate of the
                            // grain re-scatter. 0 = the still cloth.
uniform float uContrast;    // global tone pipeline contrast factor
uniform float uBright;      // global brightness, -1..1
uniform float uInvert;      // 0/1

const float PI = 3.14159265;

// Shared tone pipeline (same order as the other replacement engines), + invert.
vec3 tone(vec3 c) {
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// Dave Hoskins hash21 — decorrelated in both axes (avoids grain banding).
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Rotate a uv-in-pixels by angle (degrees) about the frame centre.
vec2 rot(vec2 p, float deg) {
  float a = radians(deg);
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c) * p;
}

// One halftone plate: dot coverage 0..1 for the given ink amount, at a screen
// pitch and angle. Dot radius grows with sqrt(ink) so coverage is perceptually
// even; AA'd against the local pixel footprint so it stays crisp at any scale.
float plate(vec2 px, float pitch, float angle, float ink) {
  vec2 g = rot(px, angle) / pitch;
  vec2 c = fract(g) - 0.5;
  float d = length(c);
  float radius = sqrt(clamp(ink, 0.0, 1.0)) * 0.66;
  float aa = fwidth(d) + 0.004;
  return smoothstep(radius + aa, radius - aa, d);
}

void main() {
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  vec2 px  = vUV * uRes;                 // pixel-space coords

  // Per-plate registration offsets, in uv, fanned to distinct directions so the
  // fringe reads as CMYK misalignment rather than a single RGB shift. Static —
  // the plates stay locked (no animated drift).
  float reg = uReg / max(uRes.x, uRes.y);
  vec2 oC = rot(vec2(reg, 0.0),  25.0);
  vec2 oM = rot(vec2(reg, 0.0), 145.0);
  vec2 oY = rot(vec2(reg, 0.0), 265.0);

  // 1. GRADE each plate's source sample toward a faded, paper-warm vintage tone.
  //    (Sampled per-plate at its own offset so the misregistration is real.)
  vec3 sC = tone(texture(uSrc, vUV + oC).rgb);
  vec3 sM = tone(texture(uSrc, vUV + oM).rgb);
  vec3 sY = tone(texture(uSrc, vUV - oC).rgb);
  vec3 sK = tone(texture(uSrc, vUV + oY).rgb);

  // Vintage fade: desaturate toward luminance and warm-tint, scaled by uFade.
  #define FADE(c) mix(c, mix(vec3(dot(c, vec3(0.299,0.587,0.114))), c, 0.45) \
                          * vec3(1.06, 1.0, 0.90) + 0.03, uFade)
  sC = FADE(sC); sM = FADE(sM); sY = FADE(sY); sK = FADE(sK);

  // 2. SEPARATE into CMYK ink amounts (with a little grey-component black gen).
  float ic = (1.0 - sC.r);
  float im = (1.0 - sM.g);
  float iy = (1.0 - sY.b);
  float ik = (1.0 - max(sK.r, max(sK.g, sK.b)));      // black from the darkest
  ik = ik * 0.65;                                     // GCR: don't oversaturate K
  // Master ink density (coverage slider) with a gentle contrast curve.
  ic = pow(clamp(ic, 0.0, 1.0), 1.15) * uInk;
  im = pow(clamp(im, 0.0, 1.0), 1.15) * uInk;
  iy = pow(clamp(iy, 0.0, 1.0), 1.15) * uInk;
  ik = pow(clamp(ik, 0.0, 1.0), 1.15) * uInk;

  // 3. HALFTONE each plate at the classic CMYK screen angles.
  float covC = plate(px, uHalfPitch, 105.0, ic);
  float covM = plate(px, uHalfPitch,  75.0, im);
  float covY = plate(px, uHalfPitch,  90.0, iy);
  float covK = plate(px, uHalfPitch,  45.0, ik);

  // 4. PRINT: subtractive ink transmittance stacked on warm paper stock.
  vec3 paper = vec3(0.94, 0.915, 0.855);
  vec3 t = vec3(1.0);
  t *= mix(vec3(1.0), vec3(0.12, 0.66, 0.86), covC);  // cyan
  t *= mix(vec3(1.0), vec3(0.92, 0.14, 0.55), covM);  // magenta
  t *= mix(vec3(1.0), vec3(0.98, 0.86, 0.10), covY);  // yellow
  t *= mix(vec3(1.0), vec3(0.10, 0.10, 0.11), covK);  // key/black
  vec3 col = paper * t;

  // 5. WEAVE: warp/weft thread grid. Alternate which thread rides on top per
  //    cell (over-under), crowns catch light, the gaps between threads sink.
  vec2 wp = px / max(uWeavePitch, 1.0);
  // Sway is a signed excursion around the still thread grid, so the depth is
  // simply its amplitude.
  wp += vec2(sin(uTime * 0.7), cos(uTime * 0.6)) * 0.15 * uAnim;
  vec2 wf = fract(wp);
  float warp = sin(wf.x * PI);          // vertical thread crown (varies in x)
  float weft = sin(wf.y * PI);          // horizontal thread crown (varies in y)
  float over = mod(floor(wp.x) + floor(wp.y), 2.0);   // checker: who's on top
  float top = mix(weft, warp, over);
  float bot = mix(warp, weft, over);
  float crown = top * 0.85 + bot * 0.15;              // top thread dominates
  float gap = smoothstep(0.0, 0.5, min(warp, weft));  // dark valley at crossings
  float shade = mix(0.66, 1.12, crown) * mix(0.82, 1.0, gap);
  col *= mix(1.0, shade, uWeave);
  // A whisper of thread-coloured tint so the cloth reads warm, not just shaded.
  col = mix(col, col * vec3(1.02, 0.99, 0.95), uWeave * 0.5);

  // 6. GRAIN: fine paper speckle, animated re-scatter when living.
  // A re-scatter has no amplitude to scale — a hash field is either this
  // frame's or another one's, and any non-zero offset gives a completely
  // different (not a milder) field. So the depth lands on how OFTEN the specks
  // are re-drawn, inside the floor: at uAnim 0 the frame index pins to 0, which
  // is the stable dust the still frame shows, and it climbs to the full 12
  // re-scatters per clock-second at 1.
  float frame = floor(uTime * 12.0 * uAnim);
  vec2 gp = floor(px / 1.3) + vec2(frame * 1.7, frame * 2.3);
  float g = hash21(gp) - 0.5;
  col += g * uGrain * 0.16;

  // 6b. VIGNETTE: sink the corners like an old print.
  vec2 d = (vUV - 0.5) * asp;
  float r = length(d);
  col *= 1.0 - uVignette * uCov * smoothstep(0.35, 1.05, r);

  // 7. COVERAGE: how much of the frame the print has been pulled over. The ink,
  //    weave and grain above already thin with Coverage; the remainder lands on
  //    the pixel's OWN source colour (never a shifted copy of it), so lowering
  //    Coverage lifts the print off the photo instead of ghosting one over it.
  col = mix(tone(texture(uSrc, vUV).rgb), col, uCov);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,eE=!1,eR=null,eS=null,e_=null,eC=null,ek=null,eP={},eU=["uSrc","uRes","uWeave","uWeavePitch","uHalfPitch","uReg","uInk","uFade","uGrain","uVignette","uCov","uTime","uAnim","uContrast","uBright","uInvert"];function eI(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("retrostitch shader:",e.getShaderInfoLog(o)),null)}let eM="retrostitch";function eL(){(0,o.releaseContext)(eS),(0,o.forgetGL)(eM),eE=!1,eR=null,eS=null,e_=null,eC=null,ek=null}function eD(e){return Math.max(0,Math.min(1,e))}e.s(["renderRetroStitch",0,function(e,n,s,l,c,u=1){if(!e.source)return;if(!function(){if(eE)return!1;if(eS&&!eS.isContextLost())return(0,o.touchGL)(eM,eL),!0;eS&&eL();try{(eR=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),eL()}),(0,o.touchGL)(eM,eL);let e=eR.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return eE=!0,!1;let t=eI(e,e.VERTEX_SHADER,eT),a=eI(e,e.FRAGMENT_SHADER,eA);if(!t||!a)return eE=!0,!1;let r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.error("retrostitch link:",e.getProgramInfoLog(r)),eE=!0,!1;for(let t of(e.useProgram(r),eU))eP[t]=e.getUniformLocation(r,t);let i=e.createVertexArray();e.bindVertexArray(i);let n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),ek=e.createTexture(),e.bindTexture(e.TEXTURE_2D,ek),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),eS=e,e_=r,eC=i,!0}catch(e){return console.error("retrostitch init:",e),eE=!0,!1}}())return void n.drawImage((0,t.effectFrame)(e),0,0,s,l);let h=eS;(eR.width!==s||eR.height!==l)&&(eR.width=s,eR.height=l),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,ek),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,!0);try{(0,r.uploadSourceTex)(h,ek,e,(0,t.effectFrame)(e))}catch{return}let f=259*(e.contrast+255)/(255*(259-e.contrast)),d=!!e.animated&&null!=c,m=Math.max(300,e.animSpeed||3e3),p=Math.max(s,l),g=(3+8*eD((e.stitchScreen??45)/100))*(p/1e3);h.viewport(0,0,s,l),h.useProgram(e_),h.bindVertexArray(eC);let v=(0,a.coverageAmount)(e);h.uniform1i(eP.uSrc,0),h.uniform2f(eP.uRes,s,l),h.uniform1f(eP.uWeave,eD((e.stitchWeave??55)/100)*v),h.uniform1f(eP.uWeavePitch,Math.max(2,p/1e3*4)),h.uniform1f(eP.uHalfPitch,Math.max(2,g)),h.uniform1f(eP.uReg,(0+6*eD((e.stitchRegister??35)/100))*(p/1e3)*v),h.uniform1f(eP.uInk,(.55+1.15*eD((e.stitchInk??60)/100))*v),h.uniform1f(eP.uFade,eD((e.stitchFade??45)/100)*v),h.uniform1f(eP.uGrain,eD((e.stitchGrain??40)/100)*v),h.uniform1f(eP.uVignette,eD((e.stitchVignette??45)/100)),h.uniform1f(eP.uCov,v),h.uniform1f(eP.uTime,d?c/m*2:0),h.uniform1f(eP.uAnim,(0,i.animAmount)(e,c)),h.uniform1f(eP.uContrast,f),h.uniform1f(eP.uBright,e.brightness/100),h.uniform1f(eP.uInvert,+!!e.invert),h.drawArrays(h.TRIANGLES,0,3),n.drawImage(eR,0,0)}],94228)},93344,e=>{"use strict";let t=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,a=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,o=`
  float hash21(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }
`;e.s(["declarePI",0,t,"proceduralHash21",0,o,"rotation2",0,a])},22754,e=>{"use strict";var t=e.i(88884),a=e.i(97219),o=e.i(24092),r=e.i(93344);let i=`#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_rotation;

uniform vec4 u_colorBack;
uniform vec4 u_colorShadow;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_shadows;
uniform float u_angle;
uniform float u_stretch;
uniform float u_shape;
uniform float u_distortion;
uniform float u_highlights;
uniform float u_distortionShape;
uniform float u_shift;
uniform float u_blur;
uniform float u_edges;
uniform float u_marginLeft;
uniform float u_marginRight;
uniform float u_marginTop;
uniform float u_marginBottom;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_imageUV;

out vec4 fragColor;

${r.declarePI}
${r.rotation2}
${r.proceduralHash21}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float getUvFrame(vec2 uv, float softness) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);
  float left   = smoothstep(0., aax + softness, uv.x);
  float right  = 1. - smoothstep(1. - softness - aax, 1., uv.x);
  float bottom = smoothstep(0., aay + softness, uv.y);
  float top    = 1. - smoothstep(1. - softness - aay, 1., uv.y);
  return left * right * bottom * top;
}

const int MAX_RADIUS = 50;
vec4 samplePremultiplied(sampler2D tex, vec2 uv) {
  vec4 c = texture(tex, uv);
  c.rgb *= c.a;
  return c;
}
vec4 getBlur(sampler2D tex, vec2 uv, vec2 texelSize, vec2 dir, float sigma) {
  if (sigma <= .5) return texture(tex, uv);
  int radius = int(min(float(MAX_RADIUS), ceil(3.0 * sigma)));

  float twoSigma2 = 2.0 * sigma * sigma;
  float gaussianNorm = 1.0 / sqrt(TWO_PI * sigma * sigma);

  vec4 sum = samplePremultiplied(tex, uv) * gaussianNorm;
  float weightSum = gaussianNorm;

  for (int i = 1; i <= MAX_RADIUS; i++) {
    if (i > radius) break;

    float x = float(i);
    float w = exp(-(x * x) / twoSigma2) * gaussianNorm;

    vec2 offset = dir * texelSize * x;
    vec4 s1 = samplePremultiplied(tex, uv + offset);
    vec4 s2 = samplePremultiplied(tex, uv - offset);

    sum += (s1 + s2) * w;
    weightSum += 2.0 * w;
  }

  vec4 result = sum / weightSum;
  if (result.a > 0.) {
    result.rgb /= result.a;
  }

  return result;
}

vec2 rotateAspect(vec2 p, float a, float aspect) {
  p.x *= aspect;
  p = rotate(p, a);
  p.x /= aspect;
  return p;
}

float smoothFract(float x) {
  float f = fract(x);
  float w = fwidth(x);

  float edge = abs(f - 0.5) - 0.5;
  float band = smoothstep(-w, w, edge);

  return mix(f, 1.0 - f, band);
}

void main() {

  float patternRotation = -u_angle * PI / 180.;
  float patternSize = mix(200., 5., u_size);

  vec2 uv = v_imageUV;

  vec2 uvMask = gl_FragCoord.xy / u_resolution.xy;
  vec2 sw = vec2(.005);
  vec4 margins = vec4(u_marginLeft, u_marginTop, u_marginRight, u_marginBottom);
  float mask =
  smoothstep(margins[0], margins[0] + sw.x, uvMask.x + sw.x) *
  smoothstep(margins[2], margins[2] + sw.x, 1.0 - uvMask.x + sw.x) *
  smoothstep(margins[1], margins[1] + sw.y, uvMask.y + sw.y) *
  smoothstep(margins[3], margins[3] + sw.y, 1.0 - uvMask.y + sw.y);
  float maskOuter =
  smoothstep(margins[0] - sw.x, margins[0], uvMask.x + sw.x) *
  smoothstep(margins[2] - sw.x, margins[2], 1.0 - uvMask.x + sw.x) *
  smoothstep(margins[1] - sw.y, margins[1], uvMask.y + sw.y) *
  smoothstep(margins[3] - sw.y, margins[3], 1.0 - uvMask.y + sw.y);
  float maskStroke = maskOuter - mask;
  float maskInner =
  smoothstep(margins[0] - 2. * sw.x, margins[0], uvMask.x) *
  smoothstep(margins[2] - 2. * sw.x, margins[2], 1.0 - uvMask.x) *
  smoothstep(margins[1] - 2. * sw.y, margins[1], uvMask.y) *
  smoothstep(margins[3] - 2. * sw.y, margins[3], 1.0 - uvMask.y);
  float maskStrokeInner = maskInner - mask;

  uv -= .5;
  uv *= patternSize;
  uv = rotateAspect(uv, patternRotation, u_imageAspectRatio);

  float curve = 0.;
  float patternY = uv.y / u_imageAspectRatio;
  if (u_shape > 4.5) {
    // pattern
    curve = .5 + .5 * sin(.5 * PI * uv.x) * cos(.5 * PI * patternY);
  } else if (u_shape > 3.5) {
    // zigzag
    curve = 10. * abs(fract(.1 * patternY) - .5);
  } else if (u_shape > 2.5) {
    // wave
    curve = 4. * sin(.23 * patternY);
  } else if (u_shape > 1.5) {
    // lines irregular
    curve = .5 + .5 * sin(.5 * uv.x) * sin(1.7 * uv.x);
  } else {
    // lines
  }

  vec2 UvToFract = uv + curve;
  vec2 fractOrigUV = fract(uv);
  vec2 floorOrigUV = floor(uv);

  float x = smoothFract(UvToFract.x);
  float xNonSmooth = fract(UvToFract.x) + .0001;

  float highlightsWidth = 2. * max(.001, fwidth(UvToFract.x));
  highlightsWidth += 2. * maskStrokeInner;
  float highlights = smoothstep(0., highlightsWidth, xNonSmooth);
  highlights *= smoothstep(1., 1. - highlightsWidth, xNonSmooth);
  highlights = 1. - highlights;
  highlights *= u_highlights;
  highlights = clamp(highlights, 0., 1.);
  highlights *= mask;

  float shadows = pow(x, 1.3);
  float distortion = 0.;
  float fadeX = 1.;
  float frameFade = 0.;

  float aa = fwidth(xNonSmooth);
  aa = max(aa, fwidth(uv.x));
  aa = max(aa, fwidth(UvToFract.x));
  aa = max(aa, .0001);

  if (u_distortionShape == 1.) {
    distortion = -pow(1.5 * x, 3.);
    distortion += (.5 - u_shift);

    frameFade = pow(1.5 * x, 3.);
    aa = max(.2, aa);
    aa += mix(.2, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion = mix(.5, distortion, fadeX);
  } else if (u_distortionShape == 2.) {
    distortion = 2. * pow(x, 2.);
    distortion -= (.5 + u_shift);

    frameFade = pow(abs(x - .5), 4.);
    aa = max(.2, aa);
    aa += mix(.2, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion = mix(.5, distortion, fadeX);
    frameFade = mix(1., frameFade, .5 * fadeX);
  } else if (u_distortionShape == 3.) {
    distortion = pow(2. * (xNonSmooth - .5), 6.);
    distortion -= .25;
    distortion -= u_shift;

    frameFade = 1. - 2. * pow(abs(x - .4), 2.);
    aa = .15;
    aa += mix(.1, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    frameFade = mix(1., frameFade, fadeX);

  } else if (u_distortionShape == 4.) {
    x = xNonSmooth;
    distortion = sin((x + .25) * TWO_PI);
    shadows = .5 + .5 * asin(distortion) / (.5 * PI);
    distortion *= .5;
    distortion -= u_shift;
    frameFade = .5 + .5 * sin(x * TWO_PI);
  } else if (u_distortionShape == 5.) {
    distortion -= pow(abs(x), .2) * x;
    distortion += .33;
    distortion -= 3. * u_shift;
    distortion *= .33;

    frameFade = .3 * (smoothstep(.0, 1., x));
    shadows = pow(x, 2.5);

    aa = max(.1, aa);
    aa += mix(.1, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion *= fadeX;
  }

  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec2 grainUV = v_imageUV - .5;
  grainUV *= (.8 / vec2(length(dudx), length(dudy)));
  grainUV += .5;
  float grain = valueNoise(grainUV);
  grain = smoothstep(.4, .7, grain);
  grain *= u_grainMixer;
  distortion = mix(distortion, 0., grain);

  shadows = min(shadows, 1.);
  shadows += maskStrokeInner;
  shadows *= mask;
  shadows = min(shadows, 1.);
  shadows *= pow(u_shadows, 2.);
  shadows = clamp(shadows, 0., 1.);

  distortion *= 3. * u_distortion;
  frameFade *= u_distortion;

  fractOrigUV.x += distortion;
  floorOrigUV = rotateAspect(floorOrigUV, -patternRotation, u_imageAspectRatio);
  fractOrigUV = rotateAspect(fractOrigUV, -patternRotation, u_imageAspectRatio);

  uv = (floorOrigUV + fractOrigUV) / patternSize;
  uv += pow(maskStroke, 4.);

  uv += vec2(.5);

  uv = mix(v_imageUV, uv, smoothstep(0., .7, mask));
  float blur = mix(0., 50., u_blur);
  blur = mix(0., blur, smoothstep(.5, 1., mask));

  float edgeDistortion = mix(.0, .04, u_edges);
  edgeDistortion += .06 * frameFade * u_edges;
  edgeDistortion *= mask;
  float frame = getUvFrame(uv, edgeDistortion);

  float stretch = 1. - smoothstep(0., .5, xNonSmooth) * smoothstep(1., 1. - .5, xNonSmooth);
  stretch = pow(stretch, 2.);
  stretch *= mask;
  stretch *= getUvFrame(uv, .1 + .05 * mask * frameFade);
  uv.y = mix(uv.y, .5, u_stretch * stretch);

  vec4 image = getBlur(u_image, uv, 1. / u_resolution / u_pixelRatio, vec2(0., 1.), blur);
  image.rgb *= image.a;
  vec4 backColor = u_colorBack;
  backColor.rgb *= backColor.a;
  vec4 highlightColor = u_colorHighlight;
  highlightColor.rgb *= highlightColor.a;
  vec4 shadowColor = u_colorShadow;

  vec3 color = highlightColor.rgb * highlights;
  float opacity = highlightColor.a * highlights;

  shadows = mix(shadows * shadowColor.a, 0., highlights);
  color = mix(color, shadowColor.rgb * shadowColor.a, .5 * shadows);
  color += .5 * pow(shadows, .5) * shadowColor.rgb;
  opacity += shadows;
  color = clamp(color, vec3(0.), vec3(1.));
  opacity = clamp(opacity, 0., 1.);

  color += image.rgb * (1. - opacity) * frame;
  opacity += image.a * (1. - opacity) * frame;

  color += backColor.rgb * (1. - opacity);
  opacity += backColor.a * (1. - opacity);

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  grainOverlayStrength *= mask;
  color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`;var n=e.i(65443);let s=`#version 300 es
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
}`,l=["u_resolution","u_pixelRatio","u_imageAspectRatio","u_originX","u_originY","u_worldWidth","u_worldHeight","u_fit","u_scale","u_rotation","u_offsetX","u_offsetY","u_image","u_colorBack","u_colorShadow","u_colorHighlight","u_size","u_shadows","u_angle","u_stretch","u_shape","u_distortion","u_highlights","u_distortionShape","u_shift","u_blur","u_edges","u_marginLeft","u_marginRight","u_marginTop","u_marginBottom","u_grainMixer","u_grainOverlay"],c=null,u=null,h=null,f=null,d=null,m=!1,p={},g="paperfluted";function v(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("paperFluted shader:",e.getShaderInfoLog(o)),null)}function x(){(0,a.releaseContext)(u),(0,a.forgetGL)(g),m=!1,c=null,u=null,h=null,(0,o.forgetSourceTex)(f),f=null,d=null}let b=(e,t,a)=>{let o=e[t];return"number"==typeof o?o:a},w={lines:1,linesIrregular:2,wave:3,zigzag:4,pattern:5},y={prism:1,lens:2,contour:3,cascade:4,flat:5};e.s(["renderPaperFluted",0,function(e,r,T,A,E,R=1){if(!e.source)return;if(!function(){if(m)return!1;if(u&&!u.isContextLost())return(0,a.touchGL)(g,x),!0;if(u&&x(),"u"<typeof document)return!1;try{(c=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),x()}),(0,a.touchGL)(g,x);let e=c.getContext("webgl2",{alpha:!0,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return m=!0,!1;let t=v(e,e.VERTEX_SHADER,s),o=v(e,e.FRAGMENT_SHADER,i);if(!t||!o)return m=!0,!1;let r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,o),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.error("paperFluted link:",e.getProgramInfoLog(r)),m=!0,!1;for(let t of l)p[t]=e.getUniformLocation(r,t);let n=e.createVertexArray();e.bindVertexArray(n);let b=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,b),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let w=e.createTexture();return e.bindTexture(e.TEXTURE_2D,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),f=w,d=r,u=e,h=n,!0}catch(e){return console.error("paperFluted init:",e),m=!0,!1}}())return void r.drawImage((0,t.effectFrame)(e),0,0,T,A);let S=u;(c.width!==T||c.height!==A)&&(c.width=T,c.height=A),S.activeTexture(S.TEXTURE0),S.bindTexture(S.TEXTURE_2D,f),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,!1);try{(0,o.uploadSourceTex)(S,f,e,(0,t.effectFrame)(e))}catch{return}S.viewport(0,0,T,A),S.useProgram(d),S.bindVertexArray(h),S.clearColor(0,0,0,0),S.clear(S.COLOR_BUFFER_BIT);let _=T/A;S.uniform2f(p.u_resolution,T,A),S.uniform1f(p.u_pixelRatio,1),S.uniform1f(p.u_imageAspectRatio,_),S.uniform1f(p.u_originX,.5),S.uniform1f(p.u_originY,.5),S.uniform1f(p.u_worldWidth,0),S.uniform1f(p.u_worldHeight,0),S.uniform1f(p.u_fit,2),S.uniform1f(p.u_scale,1),S.uniform1f(p.u_rotation,0),S.uniform1f(p.u_offsetX,0),S.uniform1f(p.u_offsetY,0);let C=function(e,t){let a=b(e,"fgShift",0),o=b(e,"fgDistortion",.5),r=b(e,"fgHighlights",.1),i=(0,n.animAmount)(e,t);if(i<=0)return{shift:a,dist:o,hl:r};let s=t/(2*Math.max(300,e.animSpeed||3e3)),l=s-Math.floor(s),c=l+.25,u=1-Math.abs(2*(c-Math.floor(c))-1),h=u*u*u*(u*(6*u-15)+10)*2-1,f=Math.min(1,.016*(200-195*b(e,"fgSize",.5))/(3*Math.max(o,.25))),d=Math.pow(.5+.5*Math.cos(2*Math.PI*(l-.28)),6);return{shift:a+i*f*h,dist:o*(1+.12*i*h*h),hl:Math.min(1,Math.max(0,r*(1+.9*i*d)+.04*i*d))}}(e,E);S.uniform1i(p.u_image,0),S.uniform4f(p.u_colorBack,0,0,0,0),S.uniform4f(p.u_colorShadow,0,0,0,1),S.uniform4f(p.u_colorHighlight,1,1,1,1),S.uniform1f(p.u_size,b(e,"fgSize",.5)),S.uniform1f(p.u_shadows,b(e,"fgShadows",.25)),S.uniform1f(p.u_angle,b(e,"fgAngle",0)),S.uniform1f(p.u_stretch,b(e,"fgStretch",0)),S.uniform1f(p.u_shape,w[e.fgShape]??1),S.uniform1f(p.u_distortion,C.dist),S.uniform1f(p.u_highlights,C.hl),S.uniform1f(p.u_distortionShape,y[e.fgDistShape]??1),S.uniform1f(p.u_shift,C.shift),S.uniform1f(p.u_blur,b(e,"fgBlur",0)),S.uniform1f(p.u_edges,b(e,"fgEdges",.25));let k=b(e,"fgMargin",0);S.uniform1f(p.u_marginLeft,k),S.uniform1f(p.u_marginRight,k),S.uniform1f(p.u_marginTop,k),S.uniform1f(p.u_marginBottom,k),S.uniform1f(p.u_grainMixer,b(e,"fgGrainMixer",0)),S.uniform1f(p.u_grainOverlay,b(e,"fgGrainOverlay",0)),S.drawArrays(S.TRIANGLES,0,3),r.drawImage(c,0,0,T,A)}],22754)},1353,e=>{"use strict";var t=e.i(88884),a=e.i(65443),o=e.i(97219),r=e.i(24092),i=e.i(93344);let n=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec4 u_colorBack;
uniform vec4 u_colorC;
uniform vec4 u_colorM;
uniform vec4 u_colorY;
uniform vec4 u_colorK;
uniform float u_size;
uniform float u_minDot;
uniform float u_contrast;
uniform float u_grainSize;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_gridNoise;
uniform float u_softness;
uniform float u_floodC;
uniform float u_floodM;
uniform float u_floodY;
uniform float u_floodK;
uniform float u_gainC;
uniform float u_gainM;
uniform float u_gainY;
uniform float u_gainK;
uniform float u_type;
uniform sampler2D u_noiseTexture;

in vec2 v_imageUV;
out vec4 fragColor;

const float shiftC = -.5;
const float shiftM = -.25;
const float shiftY = .2;
const float shiftK = 0.;

// Precomputed sin/cos for rotation angles (15\xb0, 75\xb0, 0\xb0, 45\xb0)
const float cosC = 0.9659258;  const float sinC = 0.2588190;   // 15\xb0
const float cosM = 0.2588190;  const float sinM = 0.9659258;   // 75\xb0
const float cosY = 1.0;        const float sinY = 0.0;         // 0\xb0
const float cosK = 0.7071068;  const float sinK = 0.7071068;   // 45\xb0

${i.declarePI}

vec2 randomRG(vec2 p) {
  vec2 uv = floor(p) / 100. + .5;
  return texture(u_noiseTexture, fract(uv)).rg;
}
vec3 hash23(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.3183099, 0.3678794, 0.3141592)) + 0.1;
  p3 += dot(p3, p3.yzx + 19.19);
  return fract(vec3(p3.x * p3.y, p3.y * p3.z, p3.z * p3.x));
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

vec3 valueNoise3(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  vec3 a = hash23(i);
  vec3 b = hash23(i + vec2(1.0, 0.0));
  vec3 c = hash23(i + vec2(0.0, 1.0));
  vec3 d = hash23(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec3 x1 = mix(a, b, u.x);
  vec3 x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float getUvFrame(vec2 uv, vec2 pad) {
  float left   = smoothstep(-pad.x, 0., uv.x);
  float right  = smoothstep(1. + pad.x, 1., uv.x);
  float bottom = smoothstep(-pad.y, 0., uv.y);
  float top    = smoothstep(1. + pad.y, 1., uv.y);

  return left * right * bottom * top;
}

vec4 RGBAtoCMYK(vec4 rgba) {
  float k = 1. - max(max(rgba.r, rgba.g), rgba.b);
  float denom = 1. - k;
  vec3 cmy = vec3(0.);
  if (denom > 1e-5) {
    cmy = (1. - rgba.rgb - vec3(k)) / denom;
  }
  return vec4(cmy, k) * rgba.a;
}

vec3 applyContrast(vec3 rgb) {
  return clamp((rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
}

// Single-component CMYK extractors with contrast built-in, alpha-aware
float getCyan(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.r) / maxRGB : 0.) * rgba.a;
}
float getMagenta(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.g) / maxRGB : 0.) * rgba.a;
}
float getYellow(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.b) / maxRGB : 0.) * rgba.a;
}
float getBlack(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  return (1. - max(max(c.r, c.g), c.b)) * rgba.a;
}

vec2 cellCenterPos(vec2 uv, vec2 cellOffset, float channelIdx) {
  vec2 cellCenter = floor(uv) + .5 + cellOffset;
  return cellCenter + (randomRG(cellCenter + channelIdx * 50.) - .5) * u_gridNoise;
}

vec2 gridToImageUV(vec2 cellCenter, float cosA, float sinA, float shift, vec2 pad) {
  vec2 uvGrid = mat2(cosA, -sinA, sinA, cosA) * (cellCenter - shift);
  return uvGrid * pad + 0.5;
}

void colorMask(vec2 pos, vec2 cellCenter, float rad, float transparency, float grain, float channelAddon, float channelgain, float generalComp, bool isJoined, inout float outMask) {
  float dist = length(pos - cellCenter);

  float radius = rad;
  radius *= (1. + generalComp);
  radius += (.15 + channelgain * radius);
  radius = max(0., radius);
  radius = mix(0., radius, transparency);
  radius += channelAddon;
  radius *= (1. - grain);

  float mask = 1. - sst(0., radius, dist);
  if (isJoined) {
    // ink or sharp (joined)
    mask = pow(mask, 1.2);
  } else {
    // dots (separate)
    mask = sst(.5 - .5 * u_softness, .51 + .49 * u_softness, mask);
  }

  mask *= mix(1., mix(.5, 1., 1.5 * radius), u_softness);
  outMask += mask;
}

vec3 applyInk(vec3 paper, vec3 inkColor, float cov) {
  vec3 inkEffect = mix(vec3(1.0), inkColor, clamp(cov, 0.0, 1.0));
  return paper * inkEffect;
}

void main() {
  vec2 uv = v_imageUV;

  float cellsPerSide = mix(400.0, 7.0, pow(u_size, 0.7));
  float cellSizeY = 1.0 / cellsPerSide;
  vec2 pad = cellSizeY * vec2(1.0 / u_imageAspectRatio, 1.0);
  vec2 uvGrid = (uv - .5) / pad;
  float insideImageBox = getUvFrame(uv, pad);

  float generalComp = .1 * u_softness + .1 * u_gridNoise + .1 * (1. - step(0.5, u_type)) * (1.5 - u_softness);

  vec2 uvC = mat2(cosC, sinC, -sinC, cosC) * uvGrid + shiftC;
  vec2 uvM = mat2(cosM, sinM, -sinM, cosM) * uvGrid + shiftM;
  vec2 uvY = mat2(cosY, sinY, -sinY, cosY) * uvGrid + shiftY;
  vec2 uvK = mat2(cosK, sinK, -sinK, cosK) * uvGrid + shiftK;

  vec2 grainSize = mix(2000., 200., u_grainSize) * vec2(1., 1. / u_imageAspectRatio);
  vec2 grainUV = (v_imageUV - .5) * grainSize + .5;
  vec3 noiseValues = valueNoise3(grainUV);
  float grain = sst(.55, 1., noiseValues.r);
  grain *= u_grainMixer;

  vec4 outMask = vec4(0.);
  bool isJoined = u_type > 0.5;

  if (u_type < 1.5) {
    // dots or ink: per-cell color sampling
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));

        vec2 cellCenterC = cellCenterPos(uvC, cellOffset, 0.);
        vec4 texC = texture(u_image, gridToImageUV(cellCenterC, cosC, sinC, shiftC, pad));
        colorMask(uvC, cellCenterC, getCyan(texC), insideImageBox * texC.a, grain, u_floodC, u_gainC, generalComp, isJoined, outMask[0]);

        vec2 cellCenterM = cellCenterPos(uvM, cellOffset, 1.);
        vec4 texM = texture(u_image, gridToImageUV(cellCenterM, cosM, sinM, shiftM, pad));
        colorMask(uvM, cellCenterM, getMagenta(texM), insideImageBox * texM.a, grain, u_floodM, u_gainM, generalComp, isJoined, outMask[1]);

        vec2 cellCenterY = cellCenterPos(uvY, cellOffset, 2.);
        vec4 texY = texture(u_image, gridToImageUV(cellCenterY, cosY, sinY, shiftY, pad));
        colorMask(uvY, cellCenterY, getYellow(texY), insideImageBox * texY.a, grain, u_floodY, u_gainY, generalComp, isJoined, outMask[2]);

        vec2 cellCenterK = cellCenterPos(uvK, cellOffset, 3.);
        vec4 texK = texture(u_image, gridToImageUV(cellCenterK, cosK, sinK, shiftK, pad));
        colorMask(uvK, cellCenterK, getBlack(texK), insideImageBox * texK.a, grain, u_floodK, u_gainK, generalComp, isJoined, outMask[3]);
      }
    }
  } else {
    // sharp: direct px color sampling
    vec4 tex = texture(u_image, uv);
    tex.rgb = applyContrast(tex.rgb);
    insideImageBox *= tex.a;
    vec4 cmykOriginal = RGBAtoCMYK(tex);
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));

        colorMask(uvC, cellCenterPos(uvC, cellOffset, 0.), cmykOriginal.x, insideImageBox, grain, u_floodC, u_gainC, generalComp, isJoined, outMask[0]);
        colorMask(uvM, cellCenterPos(uvM, cellOffset, 1.), cmykOriginal.y, insideImageBox, grain, u_floodM, u_gainM, generalComp, isJoined, outMask[1]);
        colorMask(uvY, cellCenterPos(uvY, cellOffset, 2.), cmykOriginal.z, insideImageBox, grain, u_floodY, u_gainY, generalComp, isJoined, outMask[2]);
        colorMask(uvK, cellCenterPos(uvK, cellOffset, 3.), cmykOriginal.w, insideImageBox, grain, u_floodK, u_gainK, generalComp, isJoined, outMask[3]);
      }
    }
  }

  float shape;

  float C = outMask[0];
  float M = outMask[1];
  float Y = outMask[2];
  float K = outMask[3];

  if (isJoined) {
    // ink or sharp: apply threshold for joined dots
    float th = .5;
    float sLeft = th * u_softness;
    float sRight = (1. - th) * u_softness + .01;
    C = smoothstep(th - sLeft - fwidth(C), th + sRight, C);
    M = smoothstep(th - sLeft - fwidth(M), th + sRight, M);
    Y = smoothstep(th - sLeft - fwidth(Y), th + sRight, Y);
    K = smoothstep(th - sLeft - fwidth(K), th + sRight, K);
  }

  C *= u_colorC.a;
  M *= u_colorM.a;
  Y *= u_colorY.a;
  K *= u_colorK.a;

  vec3 ink = vec3(1.);
  ink = applyInk(ink, u_colorK.rgb, K);
  ink = applyInk(ink, u_colorC.rgb, C);
  ink = applyInk(ink, u_colorM.rgb, M);
  ink = applyInk(ink, u_colorY.rgb, Y);

  shape = clamp(max(max(C, M), max(Y, K)), 0., 1.);

  vec3 color = u_colorBack.rgb * u_colorBack.a;

  float opacity = u_colorBack.a;
  color = mix(color, ink, shape);
  opacity += shape;
  opacity = clamp(opacity, 0., 1.);

  float grainOverlay = mix(noiseValues.g, noiseValues.b, .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .5 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,s=`#version 300 es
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
}`,l=["u_resolution","u_pixelRatio","u_imageAspectRatio","u_originX","u_originY","u_worldWidth","u_worldHeight","u_fit","u_scale","u_rotation","u_offsetX","u_offsetY","u_image","u_noiseTexture","u_colorBack","u_colorC","u_colorM","u_colorY","u_colorK","u_size","u_minDot","u_contrast","u_softness","u_grainSize","u_grainMixer","u_grainOverlay","u_gridNoise","u_floodC","u_floodM","u_floodY","u_floodK","u_gainC","u_gainM","u_gainY","u_gainK","u_type"],c=null,u=null,h=null,f=null,d=null,m=null,p=!1,g={},v="paperhalftone",x={dots:0,ink:1,sharp:2};function b(e,t,a){let o=e.createShader(t);return(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(console.error("paperHalftone shader:",e.getShaderInfoLog(o)),null)}function w(){(0,o.releaseContext)(u),(0,o.forgetGL)(v),p=!1,c=null,u=null,h=null,(0,r.forgetSourceTex)(f),f=null,d=null,m=null}let y=(e,t,a)=>{let o=e[t];return"number"==typeof o?o:a};function T(e,t){if("string"!=typeof e)return t;let a=/^#?([0-9a-f]{6})$/i.exec(e.trim());if(!a)return t;let o=parseInt(a[1],16);return[(o>>16&255)/255,(o>>8&255)/255,(255&o)/255,1]}function A(e,t,a){let o=a<=e?0:a>=t?1:(a-e)/(t-e);return o*o*(3-2*o)}e.s(["renderPaperHalftone",0,function(e,i,E,R,S,_=1){if(!e.source)return;if(!function(){if(p)return!1;if(u&&!u.isContextLost())return(0,o.touchGL)(v,w),!0;if(u&&w(),"u"<typeof document)return!1;try{(c=document.createElement("canvas")).addEventListener("webglcontextlost",e=>{e.preventDefault(),w()}),(0,o.touchGL)(v,w);let e=c.getContext("webgl2",{alpha:!0,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!e)return p=!0,!1;let t=b(e,e.VERTEX_SHADER,s),a=b(e,e.FRAGMENT_SHADER,n);if(!t||!a)return p=!0,!1;let r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.error("paperHalftone link:",e.getProgramInfoLog(r)),p=!0,!1;for(let t of l)g[t]=e.getUniformLocation(r,t);let i=e.createVertexArray();e.bindVertexArray(i);let x=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,x),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let y=e.createTexture();return e.bindTexture(e.TEXTURE_2D,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),f=y,d=function(e){let t=new Uint8Array(262144);for(let e=0;e<t.length;e++)t[e]=256*Math.random()|0;let a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,256,256,0,e.RGBA,e.UNSIGNED_BYTE,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT),a}(e),m=r,u=e,h=i,!0}catch(e){return console.error("paperHalftone init:",e),p=!0,!1}}())return void i.drawImage((0,t.effectFrame)(e),0,0,E,R);let C=u;(c.width!==E||c.height!==R)&&(c.width=E,c.height=R),C.activeTexture(C.TEXTURE0),C.bindTexture(C.TEXTURE_2D,f),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,!1);try{(0,r.uploadSourceTex)(C,f,e,(0,t.effectFrame)(e))}catch{return}C.activeTexture(C.TEXTURE1),C.bindTexture(C.TEXTURE_2D,d),C.viewport(0,0,E,R),C.useProgram(m),C.bindVertexArray(h),C.clearColor(0,0,0,0),C.clear(C.COLOR_BUFFER_BIT);let k=E/R;C.uniform2f(g.u_resolution,E,R),C.uniform1f(g.u_pixelRatio,1),C.uniform1f(g.u_imageAspectRatio,k),C.uniform1f(g.u_originX,.5),C.uniform1f(g.u_originY,.5),C.uniform1f(g.u_worldWidth,0),C.uniform1f(g.u_worldHeight,0),C.uniform1f(g.u_fit,2),C.uniform1f(g.u_scale,y(e,"hcScale",1)),C.uniform1f(g.u_rotation,0),C.uniform1f(g.u_offsetX,0),C.uniform1f(g.u_offsetY,0),C.uniform1i(g.u_image,0),C.uniform1i(g.u_noiseTexture,1);let P=T(e.hcColorBack,[1,.98,.94,1]);C.uniform4f(g.u_colorBack,P[0],P[1],P[2],P[3]);let{amt:U,p:I}=(0,a.motionClock)(e,S),M=U>0?A(.86,.98,I):0,L=e=>U>0?1-U*(1-A(.03+.12*e,.17+.12*e,I)*(1-M)):1,D=T(e.hcC,[.349,.686,.773,1]);C.uniform4f(g.u_colorC,D[0],D[1],D[2],L(0));let F=T(e.hcM,[.847,.412,.486,1]);C.uniform4f(g.u_colorM,F[0],F[1],F[2],L(1));let B=T(e.hcY,[.98,.847,.361,1]);C.uniform4f(g.u_colorY,B[0],B[1],B[2],L(2));let G=T(e.hcK,[.176,.157,.141,1]);C.uniform4f(g.u_colorK,G[0],G[1],G[2],L(3)),C.uniform1f(g.u_size,y(e,"hcSize",.2)),C.uniform1f(g.u_minDot,y(e,"hcMinDot",0)),C.uniform1f(g.u_contrast,y(e,"hcContrast",1.25)),C.uniform1f(g.u_softness,y(e,"hcSoftness",.4)),C.uniform1f(g.u_grainSize,y(e,"hcGrainSize",.5)),C.uniform1f(g.u_grainMixer,y(e,"hcGrainMixer",.15)),C.uniform1f(g.u_grainOverlay,y(e,"hcGrainOverlay",.1)),C.uniform1f(g.u_gridNoise,y(e,"hcGridNoise",.45)),C.uniform1f(g.u_floodC,y(e,"hcFloodC",.15)),C.uniform1f(g.u_floodM,y(e,"hcFloodM",0)),C.uniform1f(g.u_floodY,y(e,"hcFloodY",0)),C.uniform1f(g.u_floodK,y(e,"hcFloodK",0)),C.uniform1f(g.u_gainC,y(e,"hcGainC",.3)),C.uniform1f(g.u_gainM,y(e,"hcGainM",0)),C.uniform1f(g.u_gainY,y(e,"hcGainY",.2)),C.uniform1f(g.u_gainK,y(e,"hcGainK",0)),C.uniform1f(g.u_type,x[e.hcType]??2),C.drawArrays(C.TRIANGLES,0,3),i.drawImage(c,0,0,E,R)}],1353)}]);