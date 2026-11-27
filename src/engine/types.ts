export type WorkspaceMode = 'studio' | 'flow';
export type LeftModeTab = 'realtime' | 'generative';
export type LeftSubTab = 'explore' | 'favorites' | 'recipes';
export type FlowLeftTab = 'styles' | 'effects';

export type DeviceType = 'phone' | 'tablet' | 'desktop';

export type RightRailGroup =
  | 'style'
  | 'depth'
  | 'animation'
  | 'lights'
  | 'color'
  | 'postfx'
  | 'mask';

export type StyleCategoryId =
  | 'ascii'
  | 'pixel'
  | 'print'
  | 'geometric'
  | 'distort'
  | 'blur'
  | 'glitch'
  | 'light'
  | 'glass'
  | 'material';

export type StyleTag =
  | 'retro'
  | 'glitch'
  | 'minimal'
  | 'dense'
  | 'color'
  | 'mono'
  | 'geometric'
  | 'organic';

export interface StyleCategory {
  id: StyleCategoryId;
  label: string;
}

export interface StyleTile {
  id?: string;
  mode: string;
  label: string;
  glyph?: string;
  category: StyleCategoryId;
  tags: StyleTag[];
  isNew?: boolean;
  blurb?: string;
  set?: Record<string, unknown>;
}

export interface ShaderParamSpec {
  k: string;
  label: string;
  def: number;
  min: number;
  max: number;
  step: number;
  options?: string[];
  blend?: boolean;
  seed?: boolean;
}

export interface PostFxControlSpec {
  prop: string;
  label: string;
  kind?: 'range' | 'select' | 'color' | 'xy';
  min?: number;
  max?: number;
  step?: number;
  xProp?: string;
  yProp?: string;
  rProp?: string;
  options?: { value: string | number; label: string }[];
  fmt?: (v: number) => string;
}

export interface PostFxSpec {
  key: string;
  label: string;
  controls: PostFxControlSpec[];
}

export interface TextGridCell {
  ch: string;
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface TextGridCapture {
  cols: number;
  rows: number;
  drawn: number;
  ch: string[];
  rgba: Uint8ClampedArray;
}

export interface CurvePoint {
  x: number;
  y: number;
}

export interface EngineState {
  renderMode: string;
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement | null;
  sourceType: 'image' | 'video' | 'none';
  sourceName: string;
  sourceW: number;
  sourceH: number;
  originalSourceW: number;
  originalSourceH: number;

  // Typography / Grid
  fontSize: number;
  charSet: string;
  customChars: string;
  coverage: number;
  edgeEmphasis: number;
  darkThreshold: number;
  shadowCut: number;
  charOpacity: number;
  blendMode: string;
  invert: boolean;
  invertImage: boolean;
  dotGridOverlay: boolean;
  randomChars: boolean;

  // Backdrop
  bgMode: 'blur' | 'solid' | 'none';
  bgSolidColor: string;
  bgBlur: number;
  bgOpacity: number;

  // Color & Tonal
  brightness: number;
  contrast: number;
  saturation: number;
  grayscale: number;
  hue: number;
  levelsEnabled: boolean;
  levelsInBlack: number;
  levelsInWhite: number;
  levelsGamma: number;
  levelsOutBlack: number;
  levelsOutWhite: number;
  curvesEnabled: boolean;
  curvesRgb: CurvePoint[];

  // Dither
  ditherAlgo: string;
  ditherPalette: string;
  ditherChromaMode: 'standard' | 'luminance' | 'perChannel';
  ditherScale: number;
  ditherContrast: number;
  ditherAnimate: boolean;

  // Depth & Animation
  depthEnabled: boolean;
  depthParallax: number;
  depthFog: number;
  depthScale: number;
  animated: boolean;
  animPreset: 'none' | 'drift' | 'pulse' | 'scan' | 'flicker';
  animSpeed: number;
  animAmount: number;

  // Lights
  lightEnabled: boolean;
  lightAngle: number;
  lightIntensity: number;
  lightColor: string;

  // Mask
  maskEnabled: boolean;
  maskShape: 'none' | 'circle' | 'rect' | 'gradient';
  maskFeather: number;
  maskInvert: boolean;

  // Text Overlay
  textEnabled: boolean;
  textContent: string;
  textFont: string;
  textSize: number;
  textColor: string;
  textX: number;
  textY: number;
  textOpacity: number;

  // Generic / ShaderFX params bag
  params: Record<string, number | string | boolean>;

  // Post FX bag
  pfx: Record<string, Record<string, unknown>>;

  // Device detection
  device: DeviceType;

  // Recipe / share URL state
  recipeUrl: string | null;

  // Recording / export state
  recording: boolean;
}

export interface SavedRecipe {
  id: string;
  name: string;
  createdAt: number;
  renderMode: string;
  snapshot: Partial<EngineState>;
}
