import { EngineState } from '../types';

const VERT_SRC = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform float u_time;
uniform int u_mode;
uniform float u_scale;
uniform float u_intensity;
uniform float u_paramA;
uniform float u_paramB;
uniform float u_brightness;
uniform float u_contrast;
uniform float u_saturation;
uniform float u_grayscale;
uniform float u_invert;
in vec2 v_uv;
out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec3 gradeColor(vec3 c) {
  if (u_invert > 0.5) c = 1.0 - c;
  c = (c - 0.5) * u_contrast + 0.5 + u_brightness;
  float l = luma(c);
  c = mix(vec3(l), c, u_saturation * (1.0 - u_grayscale));
  return clamp(c, 0.0, 1.0);
}

vec3 sampleGraded(vec2 uv) {
  return gradeColor(texture(u_tex, clamp(uv, 0.001, 0.999)).rgb);
}

void main() {
  vec2 uv = v_uv;
  vec2 px = 1.0 / max(u_res, vec2(1.0));
  vec3 col = sampleGraded(uv);

  // 1: Fluted Glass / Liquid Glass
  if (u_mode == 1) {
    float ribs = max(8.0, u_scale * 2.5);
    float wave = sin(uv.x * ribs * 6.28318 + u_time * 0.8);
    vec2 offset = vec2(wave * 0.018 * u_intensity, cos(uv.y * ribs * 3.14) * 0.004 * u_paramA);
    float disp = 0.008 * u_paramB;
    col = vec3(
      sampleGraded(uv + offset + vec2(disp, 0.0)).r,
      sampleGraded(uv + offset).g,
      sampleGraded(uv + offset - vec2(disp, 0.0)).b
    );
    col += vec3(0.06) * pow(max(0.0, wave), 4.0);
  }
  // 2: Glass Orb / Lens / Aberration
  else if (u_mode == 2) {
    vec2 d = uv - 0.5;
    float r = length(d);
    float barrel = 1.0 + 0.45 * u_intensity * (r * r);
    vec2 uvr = 0.5 + d * (barrel + 0.03 * u_intensity);
    vec2 uvg = 0.5 + d * barrel;
    vec2 uvb = 0.5 + d * (barrel - 0.03 * u_intensity);
    col = vec3(sampleGraded(uvr).r, sampleGraded(uvg).g, sampleGraded(uvb).b);
  }
  // 3: Frosted Glass / Vitrine / Shatter
  else if (u_mode == 3) {
    float n1 = hash21(floor(uv * u_res * 0.5) + floor(u_time * 2.0) * 0.01);
    float n2 = hash21(floor(uv * u_res * 0.5) + 19.3);
    vec2 off = (vec2(n1, n2) - 0.5) * 0.035 * u_intensity;
    col = sampleGraded(uv + off);
  }
  // 4: Cyanotype
  else if (u_mode == 4) {
    float l = pow(luma(col), 1.0 / max(0.2, u_paramA));
    float tooth = (hash21(uv * u_res * 0.5) - 0.5) * 0.08 * u_paramB;
    vec3 prussian = vec3(0.05, 0.16, 0.36);
    vec3 cream = vec3(0.95, 0.93, 0.86);
    col = mix(prussian, cream, clamp(l + tooth, 0.0, 1.0));
  }
  // 5: Blueprint
  else if (u_mode == 5) {
    float gx = luma(sampleGraded(uv + vec2(px.x, 0.0))) - luma(sampleGraded(uv - vec2(px.x, 0.0)));
    float gy = luma(sampleGraded(uv + vec2(0.0, px.y))) - luma(sampleGraded(uv - vec2(0.0, px.y)));
    float edge = clamp(length(vec2(gx, gy)) * 5.0, 0.0, 1.0);
    float grid = step(0.96, fract(uv.x * 24.0)) + step(0.96, fract(uv.y * 24.0));
    vec3 bg = vec3(0.04, 0.18, 0.45);
    col = mix(bg, vec3(0.85, 0.94, 1.0), clamp(edge + grid * 0.12, 0.0, 1.0));
  }
  // 6: Halftone / Honeycomb / CMYK Drops / Pointillize
  else if (u_mode == 6) {
    float cell = max(4.0, u_scale);
    vec2 p = uv * u_res;
    vec2 id = floor(p / cell);
    vec2 local = fract(p / cell) - 0.5;
    vec3 c = sampleGraded((id + 0.5) * cell / u_res);
    float l = luma(c);
    float d = length(local);
    float mask = smoothstep(l * 0.55 + 0.05, l * 0.55 - 0.05, d);
    col = mix(vec3(0.06), c * 1.15, mask);
  }
  // 7: CRT Screen / Scanline
  else if (u_mode == 7) {
    vec2 d = uv - 0.5;
    vec2 crtUv = uv + d * dot(d, d) * 0.18 * u_intensity;
    float shift = 0.004 * u_intensity;
    vec3 c = vec3(
      sampleGraded(crtUv + vec2(shift, 0.0)).r,
      sampleGraded(crtUv).g,
      sampleGraded(crtUv - vec2(shift, 0.0)).b
    );
    float scan = 0.8 + 0.2 * sin(crtUv.y * u_res.y * 1.5);
    float triad = 0.88 + 0.12 * sin(crtUv.x * u_res.x * 2.0);
    col = c * scan * triad;
  }
  // 8: Thermal
  else if (u_mode == 8) {
    float l = luma(col);
    vec3 a = vec3(0.05, 0.02, 0.22);
    vec3 b = vec3(0.75, 0.10, 0.48);
    vec3 c = vec3(0.98, 0.58, 0.08);
    vec3 d = vec3(1.0, 0.98, 0.72);
    col = l < 0.33 ? mix(a, b, l / 0.33) : l < 0.66 ? mix(b, c, (l - 0.33) / 0.33) : mix(c, d, (l - 0.66) / 0.34);
  }
  // 9: Petrol Sheen / Thin-Film / Anodized / Chrome
  else if (u_mode == 9) {
    float l = luma(col);
    float ph = l * 6.28318 * max(0.5, u_scale * 0.2) + u_time * 0.5 + u_paramA * 4.0;
    vec3 irid = 0.5 + 0.5 * cos(ph + vec3(0.0, 2.094, 4.188));
    col = mix(col, irid * (0.4 + 0.8 * l), 0.75 * u_intensity);
  }
  // 10: Edge Glow / Schematic / Neon Grid / Topography
  else if (u_mode == 10) {
    float gx = luma(sampleGraded(uv + vec2(px.x * 2.0, 0.0))) - luma(sampleGraded(uv - vec2(px.x * 2.0, 0.0)));
    float gy = luma(sampleGraded(uv + vec2(0.0, px.y * 2.0))) - luma(sampleGraded(uv - vec2(0.0, px.y * 2.0)));
    float edge = clamp(length(vec2(gx, gy)) * 4.0, 0.0, 1.0);
    col = col * 0.25 + col * edge * 2.4;
  }
  // 11: Twirl / Pinch / Spherize / Ripple / ZigZag / Polar / Shear
  else if (u_mode == 11) {
    vec2 d = uv - 0.5;
    float r = length(d);
    float ang = atan(d.y, d.x) + (1.0 - smoothstep(0.0, 0.55, r)) * 2.5 * u_intensity * sin(u_time * 0.5 + 1.0);
    vec2 suv = 0.5 + vec2(cos(ang), sin(ang)) * r;
    col = sampleGraded(suv);
  }
  // 12: Duotone / Gradient Map / Warhol / Posterize
  else if (u_mode == 12) {
    float l = floor(luma(col) * 5.0) / 5.0;
    col = mix(vec3(0.08, 0.04, 0.24), vec3(0.98, 0.42, 0.65), l);
  }
  // 13: Kaleidoscope / Starburst / Droste / Prism
  else if (u_mode == 13) {
    vec2 d = uv - 0.5;
    float r = length(d);
    float a = atan(d.y, d.x);
    float seg = 6.28318 / 8.0;
    a = abs(mod(a, seg) - seg * 0.5);
    vec2 kuv = 0.5 + vec2(cos(a), sin(a)) * r;
    col = sampleGraded(kuv);
  }
  // 14: Emboss
  else if (u_mode == 14) {
    float c1 = luma(sampleGraded(uv - px * 2.0));
    float c2 = luma(sampleGraded(uv + px * 2.0));
    float e = clamp(0.5 + (c2 - c1) * 3.0, 0.0, 1.0);
    col = vec3(e);
  }
  // 15: Radial / Motion / Gaussian Blur / Tilt-Shift
  else if (u_mode == 15) {
    vec2 dir = (uv - 0.5) * 0.015 * u_intensity;
    vec3 acc = vec3(0.0);
    for (int i = -4; i <= 4; i++) {
      acc += sampleGraded(uv + dir * float(i) * 0.25);
    }
    col = acc / 9.0;
  }
  // 16: Glitch / Datamosh / RGB Split / Pixel Sort
  else if (u_mode == 16) {
    float band = floor(uv.y * 40.0 + u_time * 3.0);
    float rnd = hash21(vec2(band, 1.0));
    float shift = (rnd > 0.72 ? (rnd - 0.72) * 0.16 * u_intensity : 0.0);
    col = vec3(
      sampleGraded(uv + vec2(shift + 0.008 * u_intensity, 0.0)).r,
      sampleGraded(uv + vec2(shift, 0.0)).g,
      sampleGraded(uv + vec2(shift - 0.008 * u_intensity, 0.0)).b
    );
  }

  fragColor = vec4(col, 1.0);
}`;

const MODE_TO_SHADER_ID: Record<string, number> = {
  flutedglass: 1,
  liquidglass: 1,
  glassorb: 2,
  lens: 2,
  anaglyph: 2,
  frostedglass: 3,
  stainedglass: 3,
  shatter: 3,
  vitrine: 3,
  paperstock: 3,
  cyanotype: 4,
  blueprint: 5,
  hexhalftone: 6,
  halftone: 6,
  halftonecmyk: 6,
  pointillize: 6,
  stippling: 6,
  crt: 7,
  scanline: 7,
  lofi: 7,
  thermal: 8,
  oilpool: 9,
  anodized: 9,
  thinfilm: 9,
  chrome: 9,
  molten: 9,
  marble: 9,
  edgeglow: 10,
  schematic: 10,
  neongrid: 10,
  topography: 10,
  lattice: 10,
  sketch: 10,
  engraving: 10,
  crosshatch: 10,
  twirl: 11,
  pinch: 11,
  spherize: 11,
  ripple: 11,
  zigzag: 11,
  polar: 11,
  shear: 11,
  waves: 11,
  smudge: 11,
  duotone: 12,
  gradientmap: 12,
  warhol: 12,
  posterize: 12,
  risograph: 12,
  comic: 12,
  ukiyoe: 12,
  mezzotint: 12,
  starburst: 13,
  droste: 13,
  prism: 13,
  warpbloom: 13,
  dreamdust: 13,
  lightwind: 13,
  disco: 13,
  emboss: 14,
  crystallize: 14,
  oilpaint: 14,
  watercolor: 14,
  lowpoly: 14,
  truchet: 14,
  isoextrude: 14,
  flowfield: 14,
  forms: 14,
  specimen: 14,
  motionblur: 15,
  tiltshift: 15,
  gaussianblur: 15,
  radialblur: 15,
  glitch: 16,
  datamosh: 16,
  rgbsplit: 16,
  pixelsort: 16,
  forensics: 16,
  beacon: 16,
};

let glCanvas: HTMLCanvasElement | null = null;
let gl: WebGL2RenderingContext | null = null;
let program: WebGLProgram | null = null;
let tex: WebGLTexture | null = null;
let vao: WebGLVertexArrayObject | null = null;

function ensureGL(): boolean {
  if (gl && !gl.isContextLost() && program && tex && vao) return true;
  glCanvas = document.createElement('canvas');
  gl = glCanvas.getContext('webgl2', { preserveDrawingBuffer: true, premultipliedAlpha: false });
  if (!gl) return false;

  const compile = (type: number, src: string) => {
    const sh = gl!.createShader(type)!;
    gl!.shaderSource(sh, src);
    gl!.compileShader(sh);
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  program = gl.createProgram()!;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);

  vao = gl.createVertexArray()!;
  gl.bindVertexArray(vao);
  const buf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return true;
}

export function renderWebGLMode(
  ctx: CanvasRenderingContext2D,
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  w: number,
  h: number,
  s: EngineState,
  timeMs: number,
): boolean {
  const shaderId = MODE_TO_SHADER_ID[s.renderMode];
  if (!shaderId || !ensureGL() || !gl || !glCanvas || !program || !tex || !vao) return false;

  if (glCanvas.width !== w || glCanvas.height !== h) {
    glCanvas.width = w;
    glCanvas.height = h;
  }

  gl.viewport(0, 0, w, h);
  gl.useProgram(program);
  gl.bindVertexArray(vao);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);

  const u = (name: string) => gl!.getUniformLocation(program!, name);
  gl.uniform1i(u('u_tex'), 0);
  gl.uniform2f(u('u_res'), w, h);
  gl.uniform1f(u('u_time'), s.animated ? timeMs * 0.001 * s.animSpeed : 0);
  gl.uniform1i(u('u_mode'), shaderId);
  gl.uniform1f(u('u_scale'), Number(s.params.sfx_hexhalftone_size ?? s.fontSize ?? 12));
  gl.uniform1f(u('u_intensity'), (s.coverage / 100) * (Number(s.params.glassRefraction ?? 50) / 50));
  gl.uniform1f(u('u_paramA'), Number(s.params.sfx_cyanotype_exposure ?? s.params.sfx_oilpool_scale ?? 1));
  gl.uniform1f(u('u_paramB'), Number(s.params.glassDispersion ?? 15) / 15);
  gl.uniform1f(u('u_brightness'), s.brightness / 100);
  gl.uniform1f(u('u_contrast'), (100 + s.contrast) / 100);
  gl.uniform1f(u('u_saturation'), s.saturation / 100);
  gl.uniform1f(u('u_grayscale'), s.grayscale / 100);
  gl.uniform1f(u('u_invert'), s.invertImage ? 1 : 0);

  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  ctx.drawImage(glCanvas, 0, 0, w, h);
  return true;
}
