(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,26824,e=>{e.q("/GlyphForge/app/_next/static/media/sketchPlanWorker.1g5_qvx28vuu0.ts")},26636,23479,73423,e=>{"use strict";var t=e.i(9729);let a=`#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,o=`#version 300 es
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
`;e.s(["FRAG_HEADER",0,o,"VERTEX_SHADER",0,a],23479);let l=[{id:"soft",name:"Soft",hasBlobs:!0,uniforms:[{name:"u_blur",label:"Blur",min:0,max:1,step:.01,default:.7,group:"shape"},{name:"u_spread",label:"Spread",min:.4,max:1.6,step:.01,default:1,group:"shape"},{name:"u_speed",label:"Drift",min:0,max:.5,step:.002,default:.05,group:"motion"}],fragment:`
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
`}];function r(e){return l.find(t=>t.id===e)??l[0]}e.s(["buildFragmentSource",0,function(e){return o+e.fragment},"getMode",0,r],73423);let n=[{name:"Soft Cloud",gradient:{type:"shader",modeId:"soft",palette:["#f5c7ff","#ffe1a8","#a9d3ff","#c9b3ff"],blobOffsets:[[-.3,-.2],[.3,-.25],[-.15,.3],[.35,.2],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1,saturation:1.05,grain:.02},animate:!0}},{name:"Iridescent Mesh",gradient:{type:"shader",modeId:"mesh",palette:["#f5a9d0","#ffe9a8","#9fc5ff","#c6a7ff"],blobOffsets:[[-.35,-.25],[.4,-.2],[-.2,.3],[.3,.25],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1,saturation:1.1,grain:.02},animate:!0}},{name:"Smoke",gradient:{type:"shader",modeId:"smoke",palette:["#231a2e","#3f2a52","#7a4d99","#ffb8e1"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1.1,saturation:1.1,grain:.03},animate:!0}},{name:"Aurora",gradient:{type:"shader",modeId:"aurora",palette:["#03051c","#3E7BFF","#4ADEA8","#B990FF"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1.05,saturation:1.15,grain:.02},animate:!0}},{name:"Plasma",gradient:{type:"shader",modeId:"plasma",palette:["#FF548A","#FF9358","#FFC98A","#8C2E5A"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1.1,saturation:1.2,grain:.02},animate:!0}},{name:"Marble",gradient:{type:"shader",modeId:"marble",palette:["#0d0810","#7a5e97","#f7e7d4","#d3a8ff"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1.15,saturation:1,grain:.03},animate:!0}},{name:"Waves",gradient:{type:"shader",modeId:"waves",palette:["#020b2a","#5DE1FF","#4C7BFF","#0AB8B0"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1,contrast:1,saturation:1.15,grain:.02},animate:!0}},{name:"Iridescent",gradient:{type:"shader",modeId:"iridescent",palette:["#FFC8E0","#B9E9FF","#FF87C6","#7B9EFF"],blobOffsets:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],params:{},grade:{brightness:1.05,contrast:1,saturation:1.15,grain:.02},animate:!0}}];for(let e of n){let t=r(e.gradient.modeId),a={};for(let o of t.uniforms)a[o.name]=e.gradient.params[o.name]??o.default;e.gradient.params=a}t.backgrounds.filter(e=>"image"===e.type&&e.src.startsWith("/GlyphForge/app/demos/")).slice(0,40).map(e=>e.src),e.s(["SHADER_PRESETS",0,n],26636)},87068,91341,e=>{"use strict";var t=e.i(61008),a=e.i(52035),o=e.i(23479),l=e.i(73423);function r(e,t,a,o,r,n){let i=(0,l.getMode)(a.modeId),s=a=>e.getUniformLocation(t,a),u=s("u_time");u&&e.uniform1f(u,n);let m=s("u_resolution");m&&e.uniform2f(m,o,r);let c=Math.max(1,Math.min(8,a.palette.length)),p=s("u_blobCount");p&&e.uniform1i(p,c);let f=new Float32Array(24);for(let e=0;e<8;e++){let[t,o,l]=function(e){let t=e.replace("#",""),a=parseInt(3===t.length?t.split("").map(e=>e+e).join(""):6===t.length?t:"000000",16);return[(a>>16&255)/255,(a>>8&255)/255,(255&a)/255]}(a.palette[e]??a.palette[a.palette.length-1]??"#000000");f[3*e+0]=t,f[3*e+1]=o,f[3*e+2]=l}let d=s("u_colors[0]");if(d&&e.uniform3fv(d,f),i.hasBlobs){let t=new Float32Array(16);for(let e=0;e<8;e++){let o=a.blobOffsets[e]??[0,0];t[2*e+0]=o[0],t[2*e+1]=o[1]}let o=s("u_blobOffsets[0]");o&&e.uniform2fv(o,t)}let h=a.grade,b=s("u_brightness");b&&e.uniform1f(b,h.brightness);let g=s("u_contrast");g&&e.uniform1f(g,h.contrast);let v=s("u_saturation");v&&e.uniform1f(v,h.saturation);let x=s("u_grain");for(let t of(x&&e.uniform1f(x,h.grain),i.uniforms)){let o=s(t.name);if(!o)continue;let l=a.params[t.name]??t.default;e.uniform1f(o,l)}}e.s(["setShaderUniforms",0,r],91341);let n=null,i=null,s=null,u=new Map,m=!1;var c=e.i(74247),p=e.i(82546),f=e.i(74121),d=e.i(62940),h=e.i(3818),b=e.i(16986),g=e.i(3574),v=e.i(51067),x=e.i(44172),_=e.i(60282),y=e.i(67731),w=e.i(77609),S=e.i(97850),k=e.i(83268),M=e.i(76157),C=e.i(86168),F=e.i(27771),A=e.i(56425),R=e.i(48852),E=e.i(76028),T=e.i(72632),P=e.i(88999),I=e.i(63238),B=e.i(36322),D=e.i(11339),z=e.i(36997),O=e.i(39190),L=e.i(41785),W=e.i(34472),G=e.i(15783),q=e.i(47152),X=e.i(7512),H=e.i(94228),U=e.i(79665),V=e.i(22754),N=e.i(1353),Y=e.i(90806);let $=window.localStorage?.getItem("composeDebug")==="1",j=new Set(["dither","halftone","glitch","crt","risograph","waves","stippling","liquidglass","specimen","lattice","blueprint","topography","prism","marble","dreamdust","lightwind","forms","forensics","datamosh","ukiyoe","molten","vitrine","starburst","warpbloom","lofi","retrostitch","crosshatch","duotone","edgeglow","glassorb","ledmatrix","neongrid","posterize","rgbsplit","scanline","thermal"]),Z={dither:v.renderDitherEngine,halftone:x.renderHalftone,glitch:_.renderGlitch,crt:y.renderCRT,risograph:w.renderRisograph,waves:S.renderWaves,stippling:k.renderStippling,liquidglass:M.renderLiquidGlass,specimen:C.renderSpecimen,lattice:F.renderLattice,blueprint:A.renderBlueprint,topography:R.renderTopography,prism:E.renderPrism,marble:T.renderMarble,dreamdust:P.renderDreamdust,lightwind:I.renderLightwind,forms:B.renderFormHalftone,forensics:D.renderForensics,datamosh:z.renderDatamosh,ukiyoe:O.renderUkiyoe,molten:L.renderMolten,vitrine:W.renderVitrine,starburst:G.renderStarburst,warpbloom:q.renderWarpbloom,lofi:X.renderLofi,retrostitch:H.renderRetroStitch,crosshatch:U.renderCrosshatch,duotone:U.renderDuotone,edgeglow:U.renderEdgeGlow,glassorb:U.renderGlassOrb,ledmatrix:U.renderLedMatrix,neongrid:U.renderNeonGrid,posterize:U.renderPosterize,rgbsplit:U.renderRgbSplit,scanline:U.renderScanline,thermal:U.renderThermal,beacon:U.renderBeacon,emboss:U.renderEmboss,halftonecmyk:N.renderPaperHalftone,lens:U.renderLens,flutedglass:V.renderPaperFluted},K=new Set(["color","blur","postfx"]);function J(e,t){let a=document.createElement("canvas");return a.width=Math.max(1,Math.round(e)),a.height=Math.max(1,Math.round(t)),a}function Q(e,t=!1){return e.getContext("2d",{willReadFrequently:t})}function ee(e,a,o,l,r=1){let n={...t.RECIPE_DEFAULTS,...e};return n.postEffects||(n.postEffects=Object.fromEntries(Object.entries(t.POSTFX_DEFAULTS).map(([e,t])=>[e,{...t}]))),n.source=a,n._bgFrameSource=a,n.sourceW=o/r,n.sourceH=l/r,n._imgW=o,n._imgH=l,n}function et(e,o,l,r=1){var n,i;if(!e.enabled)return o;let s=e.motion?.length?{...e.params,...Object.fromEntries(e.motion.map(e=>[e.param,(0,a.evalMotion)(e,l/1e3)]))}:e.params;e={...e,params:s};let u=o.width,m=o.height,v=J(u,m),x=Q(v);if(K.has(e.group)){let a,l;x.drawImage(o,0,0);let s=ee(e.params,o,u,m,r);"postfx"===e.group&&e.mode&&e.mode in t.POSTFX_DEFAULTS&&(n=e.mode,i=e.params,a=Object.fromEntries(Object.entries(t.POSTFX_DEFAULTS).map(([e,t])=>[e,{...t}])),l=i.__fx??{},a[n]={...t.POSTFX_DEFAULTS[n],...l,enabled:!1!==l.enabled},s.postEffects=a);try{let e,t,a;(0,p.applyPostProcessing)(x,u,m,s,r),e=e=>s[e],t=e=>s[e],a=e=>!0===s._previewTile||!(0,f.isPostFxLocked)(e),s.levelsEnabled&&a("levels")&&(0,b.applyLevelsToContext)(x,u,m,{inBlack:e("levelsInBlack"),inWhite:e("levelsInWhite"),gamma:e("levelsGamma"),outBlack:e("levelsOutBlack"),outWhite:e("levelsOutWhite"),channel:s.levelsChannel}),s.curvesEnabled&&a("curves")&&(0,g.applyCurvesToContext)(x,u,m,{rgb:t("curvesRgb"),r:t("curvesR"),g:t("curvesG"),b:t("curvesB")})}catch(t){return console.warn("[compose] adjustment failed:",e.group,t),o}return v}let _=e.mode??e.group;if((0,f.isModeLocked)(_))return o;if(!j.has(_)){let t=ee({...e.params,renderMode:_},o,u,m,r),a=Q(o,!0);try{t.imageData=a.getImageData(0,0,u,m)}catch(t){return console.warn("[compose] imageData read failed:",e.group,t),o}try{(0,c.render)(t,v,x,null,null,l,r)}catch(e){return console.warn("[compose] characters render failed:",e),o}return v}let y=Z[_]??(0,Y.getProRenderer)(_);if(!y)return console.warn("[compose] engine not loaded for mode:",_),o;let w=ee({...e.params,renderMode:_},o,u,m,r);try{(0,d.captureAnimStyleBase)(x,u,m,w,l),y(w,x,u,m,l,r),(0,d.applyAnimStyle)(x,u,m,w,l),(0,h.applyShimmer)(x,u,m,w,l)}catch(t){return console.warn("[compose] effect failed:",e.group,t),o}if($){let t=0;try{let e=x.getImageData(0,0,Math.min(u,64),Math.min(m,64)).data;for(let a=3;a<e.length;a+=4)e[a]>0&&t++}catch{t=-1}console.warn("[compose] pass",e.group,{w:u,h:m,litOf4096:t,hasSource:!!w.source,srcW:w.source?.width,algo:w.ditherAlgo,palette:w.ditherPalette,scale:w.ditherScale})}return v}let ea=new Map,eo=new Map,el=new Map,er=new Set;function en(){for(let e of er)e()}let ei=new Map;function es(e,t){let a=e.get(t);return!!a&&(a.tries>=3||Date.now()-a.at<1500*a.tries)}function eu(e,t,a){let o=(e.get(t)?.tries??0)+1;e.set(t,{tries:o,at:Date.now()}),o<3?setTimeout(en,1500*o):console.warn(`[compose] ${a} failed to load after ${o} tries:`,t)}function em(e){if(!e)return null;let t=ea.get(e);if(t)return t.complete&&t.naturalWidth>0?t:null;if(es(ei,e))return null;let a=new Image;return a.crossOrigin="anonymous",a.onload=()=>{ei.delete(e),en()},a.onerror=()=>{ea.get(e)===a&&ea.delete(e),eu(ei,e,"image")},a.src=e,ea.set(e,a),null}let ec=new Map;function ep(e){let t=eo.get(e);if(t){if(t.error&&!es(ec,e))return eo.delete(e),ep(e)}else(t=document.createElement("video")).crossOrigin="anonymous",t.muted=!0,t.playsInline=!0,t.preload="auto",t.onloadeddata=()=>{ec.delete(e),en()},t.onerror=()=>{let a=t;eo.get(e)===a&&eo.delete(e),eu(ec,e,"video")},t.src=e,eo.set(e,t);return t}let ef=!1,ed=new Set;function eh(e,t,a,o=!1){if(e.readyState<1)return null;let l=e.duration||0,r=t.startAt+a*(t.rate||1);if(t.loop&&l>0&&(r%=l),r=Math.max(0,Math.min(l>0?l-.001:r,r)),o)return e.paused||e.pause(),Math.abs(e.currentTime-r)>.001&&(e.currentTime=r),r;e.loop=!!t.loop;let n=t.rate||1;return e.playbackRate!==n&&(e.playbackRate=n),e.paused&&e.play().catch(()=>{}),Math.abs(e.currentTime-r)>.12&&(e.currentTime=r),r}function eb(e,t,a,o,l){let r=t instanceof HTMLVideoElement?t.videoWidth:t instanceof HTMLCanvasElement?t.width:t.naturalWidth,n=t instanceof HTMLVideoElement?t.videoHeight:t instanceof HTMLCanvasElement?t.height:t.naturalHeight;if(!r||!n)return;let i="cover"===l?Math.max(a/r,o/n):Math.min(a/r,o/n),s=r*i,u=n*i;e.drawImage(t,(a-s)/2,(o-u)/2,s,u)}function eg(e,t,a,c,p,f,d,h=!1){let b=J(t,a),g=Q(b);switch(e.type){case"solid":g.fillStyle=e.color,g.fillRect(0,0,t,a);break;case"photo":{let o=em(e.src);o&&eb(g,o,t,a,e.fit);break}case"video":{let o=ep(e.src);if((h||!ef)&&eh(o,e,f,h),o.readyState>=2&&o.videoWidth){eb(g,o,t,a,e.fit);let l=el.get(e.src);l&&l.width===o.videoWidth&&l.height===o.videoHeight||(l=J(o.videoWidth,o.videoHeight),el.set(e.src,l)),Q(l).drawImage(o,0,0)}else{let o=el.get(e.src);o&&eb(g,o,t,a,e.fit)}break}case"text":e.bg&&"transparent"!==e.bg&&(g.fillStyle=e.bg,g.fillRect(0,0,t,a)),g.fillStyle=e.color,g.font=`400 ${e.size}px var(--font-ui), ui-monospace, monospace`,g.textBaseline="middle",g.fillText(e.text,6,a/2);break;case"gradient":if("shader"===e.gradient.type){let c=e.gradient;if(h){let e=!1===c.animate?c.frozenAt??0:f,p=function(e,t,a,c){if(!(i||!m&&((i=(n=document.createElement("canvas")).getContext("webgl2",{premultipliedAlpha:!1,antialias:!1,preserveDrawingBuffer:!0}))?(s=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,s),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),!0):(m=!0,n=null,!1))))return null;let p=i,f=n,d=function(e){if(u.has(e))return u.get(e);let t=i,a=null;try{let r=(0,l.getMode)(e),n=t.createShader(t.VERTEX_SHADER);if(t.shaderSource(n,o.VERTEX_SHADER),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(n)??"vertex compile failed");let i=t.createShader(t.FRAGMENT_SHADER);if(t.shaderSource(i,(0,l.buildFragmentSource)(r)),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(i)??"fragment compile failed");if(a=t.createProgram(),t.attachShader(a,n),t.attachShader(a,i),t.linkProgram(a),t.deleteShader(n),t.deleteShader(i),!t.getProgramParameter(a,t.LINK_STATUS))throw Error(t.getProgramInfoLog(a)??"link failed")}catch(t){console.warn(`[flow] offscreen shader ${e} failed:`,t),a=null}return u.set(e,a),a}(e.modeId);if(!d)return null;let h=p.getParameter(p.MAX_TEXTURE_SIZE),b=Math.max(1,Math.min(Math.round(t),h)),g=Math.max(1,Math.min(Math.round(a),h));(f.width!==b||f.height!==g)&&(f.width=b,f.height=g),p.viewport(0,0,b,g),p.useProgram(d);let v=p.getAttribLocation(d,"a_pos");return p.bindBuffer(p.ARRAY_BUFFER,s),p.enableVertexAttribArray(v),p.vertexAttribPointer(v,2,p.FLOAT,!1,0,0),r(p,d,e,b,g,c),p.clearColor(0,0,0,0),p.clear(p.COLOR_BUFFER_BIT),p.drawArrays(p.TRIANGLE_STRIP,0,4),f}(c,t,a,e);if(p){g.drawImage(p,0,0,p.width,p.height,0,0,t,a);break}}let p=d?document.querySelector(`canvas[data-shader-layer-id="${d}"]`):null;p&&p.width>0&&g.drawImage(p,0,0,p.width,p.height,0,0,t,a);break}!function(e,t,a,o){if("linear"===o.type){let l=o.angle*Math.PI/180,r=Math.max(t,a),n=e.createLinearGradient(t/2-Math.cos(l)*r,a/2-Math.sin(l)*r,t/2+Math.cos(l)*r,a/2+Math.sin(l)*r);o.stops.forEach(e=>n.addColorStop(Math.min(1,Math.max(0,e.pos)),e.color)),e.fillStyle=n,e.fillRect(0,0,t,a);return}if("radial"===o.type){let l=o.cx/100*t,r=o.cy/100*a,n=e.createRadialGradient(l,r,0,l,r,Math.max(t,a));o.stops.forEach(e=>n.addColorStop(Math.min(1,Math.max(0,e.pos)),e.color)),e.fillStyle=n,e.fillRect(0,0,t,a);return}if("mesh"===o.type){e.fillStyle=o.base,e.fillRect(0,0,t,a);let l=Math.max(t,a);for(let r of o.points){let o=r.x/100*t,n=r.y/100*a,i=e.createRadialGradient(o,n,0,o,n,r.radius/100*l);i.addColorStop(0,r.color),i.addColorStop(1,function(e){let t=/^#?([a-f\d]{6})$/i.exec(e.trim());if(!t)return e;let a=parseInt(t[1],16);return`rgba(${a>>16&255},${a>>8&255},${255&a},0)`}(r.color)),e.fillStyle=i,e.fillRect(0,0,t,a)}return}e.fillStyle="#1a1730",e.fillRect(0,0,t,a)}(g,t,a,e.gradient);break;case"below":c&&g.drawImage(c,p.x,p.y,t,a,0,0,t,a)}return b}e.s(["awaitSeek",0,function(e){return new Promise(t=>{let a=!1,o=()=>{a||(a=!0,e.removeEventListener("seeked",o),t())};e.addEventListener("seeked",o),setTimeout(o,2e3)})},"getImage",0,em,"getVideo",0,ep,"groupForMode",0,function(e){return j.has(e)?e:"characters"},"onAssetReady",0,function(e){return er.add(e),()=>{er.delete(e)}},"onVideoExportHold",0,function(e){return ed.add(e),()=>{ed.delete(e)}},"renderLayer",0,function(e,t,a){let o=Math.max(1,Math.round(e.w)),l=Math.max(1,Math.round(e.h)),r=eg(e.source,o,l,t,{x:e.x,y:e.y},a,e.id),n=1e3*a;for(let t of e.effects)r=et(t,r,n);return r},"renderSource",0,eg,"runEffectPass",0,et,"seekVideo",0,eh,"setVideoExportHold",0,function(e){if(ef!==e)for(let t of(ef=e,ed))t(e)}],87068)},4912,e=>{"use strict";let t=[{key:"vignette",label:"Vignette",controls:[{prop:"center",label:"Position",kind:"xy",xProp:"vigX",yProp:"vigY",rProp:"size"},{prop:"intensity",label:"Amount",min:0,max:100},{prop:"size",label:"Size",min:0,max:100},{prop:"feather",label:"Feather",min:0,max:100},{prop:"roundness",label:"Roundness",min:0,max:100},{prop:"shape",label:"Shape",kind:"select",options:[{value:"round",label:"Round"},{value:"rect",label:"Rectangular"}]},{prop:"color",label:"Colour",kind:"color"}]},{key:"scanLines",label:"Scan Lines",controls:[{prop:"intensity",label:"Intensity",min:0,max:100},{prop:"spacing",label:"Spacing",min:1,max:10},{prop:"thickness",label:"Thickness",min:1,max:6},{prop:"color",label:"Colour",kind:"color"}]},{key:"crtCurve",label:"CRT Curvature",controls:[{prop:"intensity",label:"Curvature",min:0,max:100}]},{key:"chromatic",label:"Chromatic",controls:[{prop:"center",label:"Center",kind:"xy",xProp:"cx",yProp:"cy"},{prop:"offset",label:"Offset",min:1,max:40},{prop:"angle",label:"Angle",min:0,max:360,fmt:e=>`${e}\xb0`},{prop:"radial",label:"Radial",min:0,max:100}]},{key:"bloom",label:"Bloom",controls:[{prop:"spotlight",label:"Spotlight",kind:"xy",xProp:"spotlightX",yProp:"spotlightY",rProp:"spotlightR"},{prop:"spotlightR",label:"Spotlight Radius",min:0,max:100},{prop:"threshold",label:"Threshold",min:0,max:100},{prop:"intensity",label:"Intensity",min:0,max:100},{prop:"blur",label:"Softness",min:0,max:100},{prop:"spread",label:"Spread",min:0,max:100},{prop:"glow",label:"Glow",min:0,max:100},{prop:"tint",label:"Tint",kind:"color"},{prop:"tintAmount",label:"Tint Amount",min:0,max:100},{prop:"vignette",label:"Vignette",min:0,max:100},{prop:"vignetteSoftness",label:"Vignette Softness",min:0,max:100}]},{key:"charBloom",label:"Character Bloom",controls:[{prop:"intensity",label:"Intensity",min:0,max:100}]},{key:"charChroma",label:"Character Chromatic",controls:[{prop:"offset",label:"Offset",min:1,max:20}]},{key:"filmGrain",label:"Film Grain",controls:[{prop:"intensity",label:"Intensity",min:0,max:100},{prop:"colour",label:"Colour",min:0,max:100}]},{key:"glitch",label:"Glitch",controls:[{prop:"intensity",label:"Intensity",min:0,max:100},{prop:"sliceMax",label:"Slice Size",min:2,max:80},{prop:"rgb",label:"RGB Split",min:0,max:100}]},{key:"rgbSplit",label:"RGB Split",controls:[{prop:"offset",label:"Offset",min:1,max:20}]},{key:"pixelate",label:"Pixelate",controls:[{prop:"size",label:"Size",min:2,max:30}]},{key:"halftone",label:"Halftone",controls:[{prop:"size",label:"Size",min:2,max:20},{prop:"shape",label:"Shape",kind:"select",options:[{value:"dots",label:"Dots"},{value:"squares",label:"Squares"},{value:"lines",label:"Lines"}]},{prop:"colour",label:"Colour",kind:"select",options:[{value:"source",label:"From image"},{value:"mono",label:"Mono"}]}]},{key:"ascii",label:"ASCII",controls:[{prop:"charset",label:"Character Set",kind:"select",options:[{value:"forensic",label:"Forensic (bitmap)"},{value:"standard",label:"Standard"},{value:"blocks",label:"Blocks"},{value:"dots",label:"Dots"},{value:"minimal",label:"Minimal"},{value:"binary",label:"Binary"}]},{prop:"size",label:"Size",min:4,max:64},{prop:"color",label:"Colour",kind:"select",options:[{value:"source",label:"Source"},{value:"green",label:"Terminal Green"},{value:"amber",label:"Amber"},{value:"white",label:"White"}]},{prop:"invert",label:"Invert",kind:"select",options:[{value:0,label:"Off"},{value:1,label:"On"}]}]},{key:"diffuse",label:"Diffuse",controls:[{prop:"amount",label:"Amount",min:0,max:100},{prop:"mode",label:"Mode",kind:"select",options:[{value:"normal",label:"Normal"},{value:"lighten",label:"Lighten Only"},{value:"darken",label:"Darken Only"}]}]},{key:"threshold",label:"Threshold",controls:[{prop:"cutoff",label:"Cutoff",min:0,max:100},{prop:"smoothness",label:"Smoothness",min:0,max:100}]},{key:"reduceNoise",label:"Reduce Noise",controls:[{prop:"amount",label:"Amount",min:0,max:100},{prop:"radius",label:"Radius",kind:"select",options:[{value:1,label:"3 × 3"},{value:2,label:"5 × 5"}]}]},{key:"pinch",label:"Pinch",controls:[{prop:"amount",label:"Amount",min:-150,max:150},{prop:"radius",label:"Radius",min:10,max:150},{prop:"centerX",label:"Center X",min:0,max:100},{prop:"centerY",label:"Center Y",min:0,max:100}]},{key:"spherize",label:"Spherize",controls:[{prop:"amount",label:"Amount",min:-150,max:150},{prop:"radius",label:"Radius",min:10,max:150},{prop:"centerX",label:"Center X",min:0,max:100},{prop:"centerY",label:"Center Y",min:0,max:100}]},{key:"twirl",label:"Twirl",controls:[{prop:"amount",label:"Amount",min:-300,max:300},{prop:"radius",label:"Radius",min:10,max:150},{prop:"centerX",label:"Center X",min:0,max:100},{prop:"centerY",label:"Center Y",min:0,max:100}]},{key:"ripple",label:"ZigZag",controls:[{prop:"amount",label:"Amount",min:0,max:100},{prop:"wavelength",label:"Wavelength",min:5,max:100}]},{key:"zigzag",label:"Ripple",controls:[{prop:"amount",label:"Amount",min:0,max:100},{prop:"ridges",label:"Ridges",min:1,max:20},{prop:"radius",label:"Radius",min:10,max:150},{prop:"centerX",label:"Center X",min:0,max:100},{prop:"centerY",label:"Center Y",min:0,max:100}]},{key:"polar",label:"Polar",controls:[{prop:"mode",label:"Mode",kind:"select",options:[{value:"rect2polar",label:"Rect → Polar"},{value:"polar2rect",label:"Polar → Rect"}]},{prop:"rotation",label:"Rotation",min:0,max:100}]},{key:"shear",label:"Shear",controls:[{prop:"amount",label:"Amount",min:-100,max:100},{prop:"period",label:"Period",min:25,max:300}]},{key:"fragment",label:"Fragment",controls:[{prop:"offset",label:"Offset",min:1,max:40},{prop:"copies",label:"Copies",min:2,max:8}]},{key:"filmDust",label:"Film Dust",controls:[{prop:"density",label:"Density",min:0,max:100}]},{key:"noise",label:"Noise",controls:[{prop:"amount",label:"Amount",min:0,max:100},{prop:"size",label:"Size",min:1,max:10},{prop:"colour",label:"Colour",min:0,max:100}]},{key:"sharpen",label:"Sharpen",controls:[{prop:"amount",label:"Amount",min:0,max:100}]},{key:"advBlur",label:"Blur",controls:[{prop:"type",label:"Type",kind:"select",options:[{value:"gaussian",label:"Gaussian"},{value:"zoom",label:"Zoom"},{value:"progressive",label:"Progressive"}]},{prop:"amount",label:"Amount",min:0,max:100},{prop:"focus",label:"Focus (Zoom)",min:0,max:100},{prop:"progNear",label:"Near (Progressive)",min:0,max:100},{prop:"progFar",label:"Far (Progressive)",min:0,max:100},{prop:"progAngle",label:"Angle (Progressive)",min:0,max:360}]}],a=Object.fromEntries(t.map(e=>[e.key,e.controls]));e.s(["POSTFX_CONTROLS",0,a,"POSTFX_EFFECTS",0,t])},11245,e=>{"use strict";var t=e.i(65443),a=e.i(30787);let o=null,l=null;function r(){return o||(o=new Float32Array(65536)),l||(l=new Float32Array(65536)),[o,l]}let n=null,i=null,s="",u=null,m=null;function c(e,t,a,o,l,r,n,i,s){let u=Math.max(.004,n),m=u/Math.max(1e-4,s),c=Math.max(0,Math.floor((a-u)*256)),p=Math.min(255,Math.ceil((a+u)*256)),f=Math.max(0,Math.floor((o-m)*256)),d=Math.min(255,Math.ceil((o+m)*256)),h=1/(u*u),b=l*i,g=r*i;for(let l=f;l<=d;l++){let r=((l+.5)/256-o)*s;for(let o=c;o<=p;o++){let n=(o+.5)/256-a,i=(n*n+r*r)*h;if(i>1)continue;let s=.5+.5*Math.cos(Math.sqrt(i)*Math.PI),u=256*l+o;e[u]+=b*s,t[u]+=g*s}}}function p(e){let t=e.replace("#",""),a=parseInt(3===t.length?t.split("").map(e=>e+e).join(""):t,16);return[a>>16&255,a>>8&255,255&a]}let f=null,d=null,h=null;e.s(["renderSmudge",0,function(e,b,g,v,x,_=1){if(!e.source)return;let y=(0,a.sampleFrame)(e,g,v);if(!y)return;f||(d=(f=document.createElement("canvas")).getContext("2d")),(f.width!==g||f.height!==v)&&(f.width=g,f.height=v),h&&h.width===g&&h.height===v||(h=new ImageData(g,v));let w=h.data,[S,k]=e.smudgeDemo?function(e){let t=Math.max(.01,(e.smudgeRadius??18)/100),a=(e.smudgeStrength??100)/100*.35,o=`${t}:${a}`;if(n&&i&&o===s)return[n,i];for(let[e,l,r,u]of(n=new Float32Array(65536),i=new Float32Array(65536),s=o,[[.1,.3,.62,.56],[.9,.58,.46,.82]])){let o=(r-e)/64,s=(u-l)*.625/64;for(let m=1;m<=64;m++){let p=m/64;c(n,i,e+(r-e)*p,l+(u-l)*p,o,s,t,a,.625)}}return[n,i]}(e):r(),M=(e.smudgeStrength??100)/100*1.15,{amt:C,p:F}=(0,t.motionClock)(e,x);C>0&&!e.smudgeDemo&&(function(){if(!o)return!1;for(let e=0;e<o.length;e+=7)if(0!==o[e]||0!==l[e])return!0;return!1}()?M*=1+.35*C*Math.sin(2*Math.PI*F):[S,k]=function(e,t,a,o){u||(u=new Float32Array(65536),m=new Float32Array(65536)),u.fill(0),m.fill(0);let l=Math.min(1,Math.max(0,(a-.04)/.5)),r=1-Math.min(1,Math.max(0,(a-.62)/.33)),n=l*l*(3-2*l),i=r*r*(3-2*r);if(n<=0||i<=0)return[u,m];let s=Math.max(.01,(e.smudgeRadius??18)/100),p=(e.smudgeStrength??100)/100*.8*t*i,f=e=>[.1+.8*e,.34+.3*e-.08*Math.sin(2*Math.PI*e)],d=Math.max(1,Math.round(64*n));for(let e=1;e<=d;e++){let[t,a]=f((e-1)/64),[l,r]=f(e/64);c(u,m,l,r,l-t,(r-a)*o,s,p,o)}return[u,m]}(e,C,F,v/g));let A=(e.smudgeColor??70)/100,R=Math.max(.004,(e.smudgeReveal??40)/100*.5),[E,T,P]=p(e.smudgeColorA||"#1a0602"),[I,B,D]=p(e.smudgeColorB||"#ff9a1e"),z=g-1.001,O=v-1.001,L=[0,0],W=1/R;for(let e=0;e<v;e++){let t=e/v,a=e*g*4;for(let o=0;o<g;o++){!function(e,t,a,o,l){let r=256*a-.5,n=256*o-.5;r<0?r=0:r>254.999&&(r=254.999),n<0?n=0:n>254.999&&(n=254.999);let i=0|r,s=0|n,u=r-i,m=n-s,c=256*s+i,p=c+1,f=c+256,d=f+1,h=(1-u)*(1-m),b=u*(1-m),g=(1-u)*m,v=u*m;l[0]=e[c]*h+e[p]*b+e[f]*g+e[d]*v,l[1]=t[c]*h+t[p]*b+t[f]*g+t[d]*v}(S,k,o/g,t,L);let l=o-L[0]*g*M,r=e-L[1]*g*M,n=l<0?0:l>z?z:l,i=r<0?0:r>O?O:r,s=0|n,u=0|i,m=n-s,c=i-u,p=(u*g+s)*4,f=p+4,d=p+4*g,h=d+4,b=(1-m)*(1-c),v=m*(1-c),x=(1-m)*c,_=m*c,C=y[p]*b+y[f]*v+y[d]*x+y[h]*_,F=y[p+1]*b+y[f+1]*v+y[d+1]*x+y[h+1]*_,R=y[p+2]*b+y[f+2]*v+y[d+2]*x+y[h+2]*_,G=Math.sqrt(L[0]*L[0]+L[1]*L[1])*W;if(G>1&&(G=1),(G=G*G*(3-2*G)*A)>.72&&(G=.72),G>.001){let t=(e*g+o)*4,a=(.299*y[t]+.587*y[t+1]+.114*y[t+2])/255,l=E+(I-E)*a,r=T+(B-T)*a,n=P+(D-P)*a;C+=(l-C)*G,F+=(r-F)*G,R+=(n-R)*G}let q=a+4*o;w[q]=C,w[q+1]=F,w[q+2]=R,w[q+3]=255}}d.putImageData(h,0,0),b.drawImage(f,0,0)},"smudgeClear",0,function(){o&&o.fill(0),l&&l.fill(0)},"smudgePush",0,function(e,t,a,o,l,n,i){let[s,u]=r();c(s,u,e,t,a,o,l,n,i)}])},89661,e=>{"use strict";let t=null,a=new Set;function o(e){t=e,a.forEach(e=>e())}e.s(["clearPostFxGizmo",0,function(e){t?.effectKey===e&&o(null)},"getPostFxGizmo",0,function(){return t},"setPostFxGizmo",0,o,"subscribePostFxGizmo",0,function(e){return a.add(e),()=>{a.delete(e)}}])}]);