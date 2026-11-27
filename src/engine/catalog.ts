import {
  EngineState,
  PostFxSpec,
  ShaderParamSpec,
  StyleCategory,
  StyleTag,
  StyleTile,
} from './types';

export const STYLE_CATEGORIES: StyleCategory[] = [
  { id: 'ascii', label: 'ASCII & Text' },
  { id: 'pixel', label: 'Pixel & Blocks' },
  { id: 'print', label: 'Print & Paper' },
  { id: 'geometric', label: 'Geometric' },
  { id: 'distort', label: 'Distort' },
  { id: 'blur', label: 'Blur & Focus' },
  { id: 'glitch', label: 'Glitch & Signal' },
  { id: 'light', label: 'Light & Color' },
  { id: 'glass', label: 'Glass' },
  { id: 'material', label: 'Material & Texture' },
];

export const TAG_VOCAB: StyleTag[] = [
  'retro',
  'glitch',
  'minimal',
  'dense',
  'color',
  'mono',
  'geometric',
  'organic',
];

export const BLEND_MODES: string[] = [
  'Normal',
  'Multiply',
  'Screen',
  'Overlay',
  'Soft Light',
  'Hard Light',
  'Color Dodge',
  'Color Burn',
  'Darken',
  'Lighten',
  'Difference',
  'Exclusion',
  'Luminosity',
  'Color',
];

export const CHAR_SETS: { id: string; label: string; chars: string }[] = [
  { id: 'standard', label: 'Standard', chars: '@#S08Xx+=-;:. ' },
  { id: 'detailed', label: 'Detailed', chars: '$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,"^`\'. ' },
  { id: 'minimal', label: 'Minimal', chars: '@%#*+=-:. ' },
  { id: 'blocks', label: 'Blocks', chars: '█▓▒░ ' },
  { id: 'binary', label: 'Binary', chars: '01 ' },
  { id: 'braille', label: 'Braille', chars: '⣿⣷⣶⣦⣤⣄⣀⡀ ' },
  { id: 'dots', label: 'Dots', chars: '●◉◎○· ' },
];

export const DITHER_ALGOS: { group: string; items: { id: string; label: string }[] }[] = [
  {
    group: 'Ordered (fast, animated)',
    items: [
      { id: 'bayer2', label: 'Bayer 2×2' },
      { id: 'bayer4', label: 'Bayer 4×4' },
      { id: 'bayer8', label: 'Bayer 8×8' },
      { id: 'bayer16', label: 'Bayer 16×16' },
      { id: 'halftone', label: 'Halftone' },
      { id: 'radial', label: 'Radial' },
      { id: 'linesH', label: 'Lines Horizontal' },
      { id: 'linesV', label: 'Lines Vertical' },
      { id: 'linesD', label: 'Lines Diagonal' },
      { id: 'whiteNoise', label: 'White Noise' },
      { id: 'blueNoise', label: 'Blue Noise' },
    ],
  },
  {
    group: 'Error-diffusion (organic, stills)',
    items: [
      { id: 'floyd', label: 'Floyd–Steinberg' },
      { id: 'atkinson', label: 'Atkinson' },
      { id: 'stucki', label: 'Stucki' },
      { id: 'sierraLite', label: 'Sierra Lite' },
    ],
  },
];

export const DITHER_PALETTES: { id: string; label: string; colors: string[] }[] = [
  { id: 'original', label: 'Original Color', colors: [] },
  { id: 'bw', label: '1-Bit Mono', colors: ['#000000', '#ffffff'] },
  { id: 'gameboy', label: 'Game Boy', colors: ['#0f380f', '#306230', '#8bac0f', '#9bbc0f'] },
  { id: 'cga0', label: 'CGA Mode 4', colors: ['#000000', '#55ff55', '#ff5555', '#ffff55'] },
  { id: 'cyberpunk', label: 'Cyberpunk', colors: ['#090418', '#ff007f', '#00f0ff', '#fff200'] },
  { id: 'riso', label: 'Risograph', colors: ['#1a1a2e', '#ff48b0', '#0078bf', '#ffe800'] },
  { id: 'sepia', label: 'Sepia Ink', colors: ['#1f140e', '#5e3c23', '#b88655', '#f5e6cc'] },
];

export const BASE_STYLE_TILES: StyleTile[] = [
  // ASCII & TEXT
  { mode: 'characters', label: 'Characters', category: 'ascii', tags: ['dense', 'mono', 'retro'] },
  { mode: 'asciiStudio', label: 'ASCII Studio', glyph: '◉', category: 'ascii', tags: ['color', 'geometric', 'dense'], isNew: true },
  { mode: 'keycap', label: 'Keycap ASCII', glyph: '▣', category: 'ascii', tags: ['mono', 'dense', 'geometric'], isNew: true },
  { mode: 'block-chars', label: 'Block', glyph: '▛', category: 'ascii', tags: ['minimal', 'mono', 'geometric'] },
  { mode: 'dots', label: 'Dots', category: 'ascii', tags: ['minimal', 'organic', 'mono'] },
  { mode: 'mixed', label: 'Mixed', category: 'ascii', tags: ['dense', 'mono', 'retro'] },
  { mode: 'braille', label: 'Braille', glyph: '⣷', category: 'ascii', tags: ['dense', 'mono'] },

  // PIXEL & BLOCKS
  { mode: 'pixel', label: 'Pixel Art', glyph: '◧', category: 'pixel', tags: ['retro', 'color', 'geometric'], isNew: true },
  { mode: 'mosaic', label: 'Mosaic', glyph: '▣', category: 'pixel', tags: ['color', 'geometric', 'minimal'] },
  { mode: 'lego', label: 'LEGO', glyph: '▦', category: 'pixel', tags: ['color', 'geometric'] },
  { mode: '3d', label: 'Voxel', category: 'pixel', tags: ['geometric', 'dense'], isNew: true },
  { mode: 'hexmosaic', label: 'Hex Mosaic', glyph: '⬡', category: 'pixel', tags: ['geometric', 'color'] },
  { mode: 'ledmatrix', label: 'LED Matrix', glyph: '⣿', category: 'pixel', tags: ['retro', 'geometric'] },

  // PRINT & PAPER
  { mode: 'dither', label: 'Dither', glyph: '▚', category: 'print', tags: ['retro', 'dense', 'mono'] },
  { mode: 'stippling', label: 'Stippling', glyph: '⣠', category: 'print', tags: ['organic', 'mono'] },
  { mode: 'risograph', label: 'Risograph', glyph: '▚', category: 'print', tags: ['retro', 'color'] },
  { mode: 'comic', label: 'Comic', glyph: '◗', category: 'print', tags: ['retro', 'color'] },
  { mode: 'sketch', label: 'Sketch', glyph: '✎', category: 'print', tags: ['mono', 'minimal'] },
  { mode: 'engraving', label: 'Engraving', glyph: '≣', category: 'print', tags: ['mono', 'retro'] },
  { mode: 'warhol', label: 'Warhol', glyph: '⊞', category: 'print', tags: ['color', 'retro'] },
  { mode: 'blueprint', label: 'Blueprint', glyph: '◫', category: 'print', tags: ['retro', 'color'] },
  { mode: 'halftone', label: 'Halftone', glyph: '◉', category: 'print', tags: ['retro', 'mono'] },
  { mode: 'ukiyoe', label: 'Woodblock', glyph: '❀', category: 'print', tags: ['retro', 'color'] },
  { mode: 'posterize', label: 'Posterize', glyph: '◱', category: 'print', tags: ['color', 'retro'] },
  { mode: 'mezzotint', label: 'Mezzotint', glyph: '▚', category: 'print', tags: ['retro', 'mono'] },
  { mode: 'pointillize', label: 'Pointillize', glyph: '⣿', category: 'print', tags: ['color', 'retro'] },
  { mode: 'crosshatch', label: 'Crosshatch', glyph: '✕', category: 'print', tags: ['mono', 'geometric'] },
  { mode: 'halftonecmyk', label: 'CMYK Drops', glyph: '⣿', category: 'print', tags: ['color', 'retro'] },

  // GEOMETRIC
  { mode: 'cross', label: 'Cross', category: 'geometric', tags: ['geometric', 'mono'] },
  { mode: 'diamond', label: 'Diamond', category: 'geometric', tags: ['geometric', 'mono'] },
  { mode: 'lines', label: 'Lines', category: 'geometric', tags: ['minimal', 'geometric'] },
  { mode: 'diagonal', label: 'Diagonal', category: 'geometric', tags: ['geometric', 'minimal'] },
  { mode: 'specimen', label: 'Specimen', glyph: '⊞', category: 'geometric', tags: ['geometric', 'dense'] },
  { mode: 'lowpoly', label: 'Low Poly', glyph: '△', category: 'geometric', tags: ['geometric', 'color'] },
  { mode: 'droste', label: 'Droste', glyph: '回', category: 'geometric', tags: ['geometric', 'color'] },
  { mode: 'truchet', label: 'Truchet', glyph: '◜', category: 'geometric', tags: ['geometric', 'mono'] },
  { mode: 'isoextrude', label: 'Iso Extrude', glyph: '⬡', category: 'geometric', tags: ['geometric', 'dense'] },
  { mode: 'flowfield', label: 'Flow Field', glyph: '〰', category: 'geometric', tags: ['organic', 'color'] },
  { mode: 'lattice', label: 'Lattice', glyph: '⌗', category: 'geometric', tags: ['geometric', 'mono'] },
  { mode: 'topography', label: 'Topography', glyph: '◎', category: 'geometric', tags: ['organic', 'mono'] },
  { mode: 'forms', label: 'Forms', glyph: '◈', category: 'geometric', tags: ['geometric', 'color'] },
  { mode: 'schematic', label: 'Schematic', glyph: '⌖', category: 'geometric', tags: ['geometric', 'mono'] },
  { mode: 'neongrid', label: 'Neon Grid', glyph: '⌗', category: 'geometric', tags: ['color', 'retro'] },

  // DISTORT
  { mode: 'smudge', label: 'Smudge', glyph: '≈', category: 'distort', tags: ['organic', 'color'] },
  { mode: 'pinch', label: 'Pinch', glyph: '⊕', category: 'distort', tags: ['geometric', 'minimal'] },
  { mode: 'spherize', label: 'Spherize', glyph: '◉', category: 'distort', tags: ['geometric', 'organic'] },
  { mode: 'twirl', label: 'Twirl', glyph: '🌀', category: 'distort', tags: ['organic', 'color'] },
  { mode: 'ripple', label: 'ZigZag', glyph: '⚡', category: 'distort', tags: ['geometric', 'glitch'] },
  { mode: 'zigzag', label: 'Ripple', glyph: '◎', category: 'distort', tags: ['organic', 'minimal'] },
  { mode: 'polar', label: 'Polar', glyph: '⌖', category: 'distort', tags: ['geometric', 'color'] },
  { mode: 'shear', label: 'Shear', glyph: '▱', category: 'distort', tags: ['geometric', 'glitch'] },

  // BLUR & FOCUS
  { mode: 'motionblur', label: 'Motion Blur', glyph: '⇉', category: 'blur', tags: ['minimal', 'organic', 'mono'], isNew: true },
  { mode: 'tiltshift', label: 'Tilt-Shift', glyph: '▤', category: 'blur', tags: ['minimal', 'color'] },
  { mode: 'gaussianblur', label: 'Gaussian Blur', glyph: '◌', category: 'blur', tags: ['minimal', 'organic'] },
  { mode: 'radialblur', label: 'Radial Blur', glyph: '☼', category: 'blur', tags: ['organic', 'color'] },

  // GLITCH & SIGNAL
  { mode: 'crt', label: 'CRT Screen', glyph: '▓', category: 'glitch', tags: ['retro', 'glitch', 'color'] },
  { mode: 'pixelsort', label: 'Pixel Sort', glyph: '▥', category: 'glitch', tags: ['glitch', 'color'] },
  { mode: 'forensics', label: 'Forensics', glyph: '⌖', category: 'glitch', tags: ['glitch', 'mono'] },
  { mode: 'glitch', label: 'Digital Distortion', glyph: '▤', category: 'glitch', tags: ['glitch', 'color'] },
  { mode: 'datamosh', label: 'Datamosh', glyph: '▦', category: 'glitch', tags: ['glitch', 'color'] },
  { mode: 'lofi', label: 'Lofi', glyph: '▒', category: 'glitch', tags: ['retro', 'color'] },
  { mode: 'rgbsplit', label: 'RGB Split', glyph: '◈', category: 'glitch', tags: ['glitch', 'color'] },
  { mode: 'scanline', label: 'Scanline', glyph: '≡', category: 'glitch', tags: ['retro', 'mono'] },
  { mode: 'thermal', label: 'Thermal', glyph: '♨', category: 'glitch', tags: ['color', 'glitch'] },
  { mode: 'beacon', label: 'Beacon', glyph: '◉', category: 'glitch', tags: ['glitch', 'color'] },

  // LIGHT & COLOR
  { mode: 'disco', label: 'Disco', category: 'light', tags: ['color', 'retro'] },
  { mode: 'anaglyph', label: 'Anaglyph 3D', glyph: '◐', category: 'light', tags: ['retro', 'color'] },
  { mode: 'gradientmap', label: 'Gradient Map', glyph: '◧', category: 'light', tags: ['color', 'minimal'] },
  { mode: 'prism', label: 'Prism', glyph: '△', category: 'light', tags: ['color', 'geometric'] },
  { mode: 'dreamdust', label: 'Dreamdust', glyph: '✦', category: 'light', tags: ['organic', 'color'] },
  { mode: 'lightwind', label: 'Light Wind', glyph: '≈', category: 'light', tags: ['organic', 'color'] },
  { mode: 'starburst', label: 'Kaleidoscope', glyph: '✴', category: 'light', tags: ['color', 'organic'] },
  { mode: 'warpbloom', label: 'Warpbloom', glyph: '❃', category: 'light', tags: ['organic', 'color'] },
  { mode: 'duotone', label: 'Duotone', glyph: '◑', category: 'light', tags: ['color', 'minimal'] },
  { mode: 'edgeglow', label: 'Edge Glow', glyph: '◇', category: 'light', tags: ['glitch', 'color'] },
  { mode: 'lens', label: 'Aberration', glyph: '◉', category: 'light', tags: ['color', 'organic', 'glitch'], isNew: true },

  // GLASS
  { mode: 'frostedglass', label: 'Frosted Glass', glyph: '▩', category: 'glass', tags: ['minimal', 'organic', 'color'], isNew: true },
  { mode: 'stainedglass', label: 'Tinted Glass', glyph: '◈', category: 'glass', tags: ['color', 'geometric'] },
  { mode: 'shatter', label: 'Shatter', glyph: '❖', category: 'glass', tags: ['geometric', 'glitch'] },
  { mode: 'vitrine', label: 'Vitrine', glyph: '▦', category: 'glass', tags: ['organic', 'color'] },
  { mode: 'glassorb', label: 'Glass Orb', glyph: '⬤', category: 'glass', tags: ['color', 'organic', 'minimal'], isNew: true },
  { mode: 'flutedglass', label: 'Fluted Glass', glyph: '⦀', category: 'glass', tags: ['color', 'organic', 'minimal'], isNew: true },

  // MATERIAL & TEXTURE
  { mode: 'waves', label: 'Waves', glyph: '≈', category: 'material', tags: ['organic', 'color'] },
  { mode: 'oilpaint', label: 'Oil Paint', glyph: '❋', category: 'material', tags: ['organic', 'color'] },
  { mode: 'watercolor', label: 'Watercolor', glyph: '❍', category: 'material', tags: ['organic', 'color'] },
  { mode: 'chrome', label: 'Chrome', glyph: '◐', category: 'material', tags: ['color', 'geometric'] },
  { mode: 'thinfilm', label: 'Thin-Film', glyph: '◍', category: 'material', tags: ['color', 'organic'] },
  { mode: 'marble', label: 'Marble', glyph: '❖', category: 'material', tags: ['organic', 'color'] },
  { mode: 'molten', label: 'Molten Metal', glyph: '◈', category: 'material', tags: ['organic', 'color'] },
  { mode: 'crystallize', label: 'Crystallize', glyph: '◈', category: 'material', tags: ['geometric', 'color'] },
  { mode: 'emboss', label: 'Emboss', glyph: '◪', category: 'material', tags: ['mono', 'geometric'] },
];

const glassVariant = (
  id: string,
  label: string,
  glyph: string,
  tags: StyleTag[],
  glassFrost = 20,
  fontSize = 45,
  extra: Record<string, unknown> = {},
): StyleTile => ({
  mode: 'liquidglass',
  id: `glass-${id}`,
  label,
  glyph,
  category: 'glass',
  tags,
  isNew: true,
  set: { glassStyle: id, glassFrost, fontSize, ...extra },
});

export const GLASS_VARIANT_TILES: StyleTile[] = [
  glassVariant('cross', 'Cross Reeded', '▦', ['geometric', 'dense']),
  glassVariant('hammered', 'Hammered', '▨', ['organic', 'dense']),
  glassVariant('diamond', 'Diamond Glass', '◆', ['geometric', 'color']),
  glassVariant('hexagon', 'Hexagon', '⬡', ['geometric', 'minimal']),
  glassVariant('ripple', 'Ripple', '◎', ['organic', 'minimal']),
  glassVariant('crackle', 'Ice Crackle', '❄', ['organic', 'dense']),
  glassVariant('chevron', 'Chevron Prism', '∧', ['geometric', 'color'], 0, 75, {
    glassRefraction: 55,
    glassDispersion: 10,
  }),
  glassVariant('seedy', 'Seedy Bubbles', '⁙', ['organic', 'minimal']),
  glassVariant('pixel', 'Glass Pixel', '▩', ['geometric', 'retro']),
  glassVariant('jello', 'Jello', '◍', ['organic', 'color'], 18, 58, {
    glassRefraction: 130,
    glassDispersion: 50,
    glassDepth: 100,
    glassSplay: 100,
  }),
];

export const SHADER_FX_SPECS: Record<
  string,
  { label: string; glyph: string; category: StyleTile['category']; tags: StyleTag[]; blurb: string; params: ShaderParamSpec[] }
> = {
  cyanotype: {
    label: 'Cyanotype',
    glyph: '◩',
    category: 'print',
    tags: ['retro', 'mono'],
    blurb: 'Prussian blue shadows on cream paper with brushed edges.',
    params: [
      { k: 'exposure', label: 'Sun Time', def: 1, min: 0.2, max: 2, step: 0.01 },
      { k: 'blue', label: 'Prussian Depth', def: 0.65, min: 0, max: 1, step: 0.01 },
      { k: 'age', label: 'Yellowing', def: 0.5, min: 0, max: 1, step: 0.01 },
      { k: 'paper', label: 'Paper Tooth', def: 0.3, min: 0, max: 1, step: 0.01 },
      { k: 'bleed', label: 'Wick', def: 0.25, min: 0, max: 1, step: 0.01 },
      { k: 'brush', label: 'Ragged Coat', def: 0, min: 0, max: 1, step: 0.01 },
      { k: 'rinse', label: 'Rinse Streaks', def: 0, min: 0, max: 1, step: 0.01 },
    ],
  },
  hexhalftone: {
    label: 'Honeycomb Screen',
    glyph: '⬢',
    category: 'print',
    tags: ['retro', 'geometric'],
    blurb: 'Halftone dots packed on a hexagonal grid.',
    params: [
      { k: 'size', label: 'Dot Size', def: 13, min: 3, max: 40, step: 0.5 },
      { k: 'angle', label: 'Screen Angle', def: 0, min: 0, max: 60, step: 1 },
      { k: 'color', label: 'Photo Colour Ink', def: 0, min: 0, max: 1, step: 0.01 },
      { k: 'paper', label: 'Paper Tone', def: 0.45, min: 0, max: 1, step: 0.01 },
      { k: 'shape', label: 'Dot Shape', def: 0, min: 0, max: 1, step: 0.01 },
    ],
  },
  paperstock: {
    label: 'Crumpled Print',
    glyph: '▢',
    category: 'print',
    tags: ['minimal', 'organic'],
    blurb: 'Printed on crumpled, grainy paper stock.',
    params: [
      { k: 'intensity', label: 'Paper Strength', def: 0.8, min: 0, max: 1, step: 0.01 },
      { k: 'crumple', label: 'Crush', def: 0.95, min: 0, max: 2, step: 0.01 },
      { k: 'crumple_scale', label: 'Crease Size', def: 5, min: 1, max: 10, step: 0.1 },
      { k: 'flatness', label: 'Smoothing', def: 7, min: 1, max: 60, step: 0.1 },
      { k: 'fiber', label: 'Pulp Fibres', def: 0.44, min: 0, max: 1, step: 0.01 },
      { k: 'tear', label: 'Torn Edge', def: 0, min: 0, max: 1, step: 0.01 },
    ],
  },
  oilpool: {
    label: 'Petrol Sheen',
    glyph: '◉',
    category: 'material',
    tags: ['color', 'organic'],
    blurb: 'Iridescent rainbow oil film over the image.',
    params: [
      { k: 'scale', label: 'Scale', def: 1, min: 0.3, max: 3, step: 0.01 },
      { k: 'bands', label: 'Bands', def: 0.6, min: 0, max: 1, step: 0.01 },
      { k: 'strength', label: 'Strength', def: 0.6, min: 0, max: 1, step: 0.01 },
      { k: 'islands', label: 'Puddle Islands', def: 0, min: 0, max: 1, step: 0.01 },
    ],
  },
  anodized: {
    label: 'Heat Tint',
    glyph: '◆',
    category: 'material',
    tags: ['color'],
    blurb: 'Anodized titanium bronze, violet, blue, and gold over brushed metal.',
    params: [
      { k: 'shift', label: 'Oxide Shift', def: 0.18, min: 0, max: 1, step: 0.01 },
      { k: 'brush', label: 'Brushing', def: 0.5, min: 0, max: 1, step: 0.01 },
      { k: 'metal', label: 'Metal', def: 0.6, min: 0, max: 1, step: 0.01 },
      { k: 'torch', label: 'Torch Rings', def: 0, min: 0, max: 1, step: 0.01 },
    ],
  },
};

export const SHADER_FX_TILES: StyleTile[] = Object.entries(SHADER_FX_SPECS).map(([mode, spec]) => ({
  mode,
  label: spec.label,
  glyph: spec.glyph,
  category: spec.category,
  tags: spec.tags,
  isNew: true,
  blurb: spec.blurb,
}));

export const ALL_STYLE_TILES: StyleTile[] = [
  ...BASE_STYLE_TILES,
  ...GLASS_VARIANT_TILES,
  ...SHADER_FX_TILES,
];

export const POSTFX_EFFECTS: PostFxSpec[] = [
  {
    key: 'coloroverlay',
    label: 'Color Overlay',
    controls: [
      { prop: 'overlayColor', label: 'Colour', kind: 'color' },
      { prop: 'overlayOpacity', label: 'Opacity', min: 0, max: 100 },
      {
        prop: 'overlayBlend',
        label: 'Blend',
        kind: 'select',
        options: BLEND_MODES.map((v) => ({ value: v, label: v })),
      },
    ],
  },
  {
    key: 'vignette',
    label: 'Vignette',
    controls: [
      { prop: 'intensity', label: 'Amount', min: 0, max: 100 },
      { prop: 'size', label: 'Size', min: 0, max: 100 },
      { prop: 'feather', label: 'Feather', min: 0, max: 100 },
      { prop: 'roundness', label: 'Roundness', min: 0, max: 100 },
      {
        prop: 'shape',
        label: 'Shape',
        kind: 'select',
        options: [
          { value: 'round', label: 'Round' },
          { value: 'rect', label: 'Rectangular' },
        ],
      },
      { prop: 'color', label: 'Colour', kind: 'color' },
    ],
  },
  {
    key: 'scanLines',
    label: 'Scan Lines',
    controls: [
      { prop: 'intensity', label: 'Intensity', min: 0, max: 100 },
      { prop: 'spacing', label: 'Spacing', min: 1, max: 10 },
      { prop: 'thickness', label: 'Thickness', min: 1, max: 6 },
      { prop: 'color', label: 'Colour', kind: 'color' },
    ],
  },
  {
    key: 'crtCurve',
    label: 'CRT Curvature',
    controls: [{ prop: 'intensity', label: 'Curvature', min: 0, max: 100 }],
  },
  {
    key: 'chromatic',
    label: 'Chromatic',
    controls: [
      { prop: 'offset', label: 'Offset', min: 1, max: 40 },
      { prop: 'angle', label: 'Angle', min: 0, max: 360, fmt: (v) => `${v}°` },
      { prop: 'radial', label: 'Radial', min: 0, max: 100 },
    ],
  },
  {
    key: 'bloom',
    label: 'Bloom',
    controls: [
      { prop: 'threshold', label: 'Threshold', min: 0, max: 100 },
      { prop: 'intensity', label: 'Intensity', min: 0, max: 100 },
      { prop: 'blur', label: 'Softness', min: 0, max: 100 },
      { prop: 'tint', label: 'Tint', kind: 'color' },
      { prop: 'tintAmount', label: 'Tint Amount', min: 0, max: 100 },
    ],
  },
  {
    key: 'charBloom',
    label: 'Character Bloom',
    controls: [{ prop: 'intensity', label: 'Intensity', min: 0, max: 100 }],
  },
  {
    key: 'charChroma',
    label: 'Character Chromatic',
    controls: [{ prop: 'offset', label: 'Offset', min: 1, max: 20 }],
  },
  {
    key: 'filmGrain',
    label: 'Film Grain',
    controls: [
      { prop: 'intensity', label: 'Intensity', min: 0, max: 100 },
      { prop: 'colour', label: 'Colour', min: 0, max: 100 },
    ],
  },
  {
    key: 'glitch',
    label: 'Glitch',
    controls: [
      { prop: 'intensity', label: 'Intensity', min: 0, max: 100 },
      { prop: 'sliceMax', label: 'Slice Size', min: 2, max: 80 },
      { prop: 'rgb', label: 'RGB Split', min: 0, max: 100 },
    ],
  },
  {
    key: 'rgbSplit',
    label: 'RGB Split',
    controls: [{ prop: 'offset', label: 'Offset', min: 1, max: 20 }],
  },
  {
    key: 'pixelate',
    label: 'Pixelate',
    controls: [{ prop: 'size', label: 'Size', min: 2, max: 30 }],
  },
  {
    key: 'halftone',
    label: 'Halftone',
    controls: [
      { prop: 'size', label: 'Size', min: 2, max: 20 },
      {
        prop: 'shape',
        label: 'Shape',
        kind: 'select',
        options: [
          { value: 'dots', label: 'Dots' },
          { value: 'squares', label: 'Squares' },
          { value: 'lines', label: 'Lines' },
        ],
      },
      {
        prop: 'colour',
        label: 'Colour',
        kind: 'select',
        options: [
          { value: 'source', label: 'From image' },
          { value: 'mono', label: 'Mono' },
        ],
      },
    ],
  },
  {
    key: 'filmDust',
    label: 'Film Dust',
    controls: [{ prop: 'density', label: 'Density', min: 0, max: 100 }],
  },
  {
    key: 'noise',
    label: 'Noise',
    controls: [
      { prop: 'amount', label: 'Amount', min: 0, max: 100 },
      { prop: 'size', label: 'Size', min: 1, max: 10 },
      { prop: 'colour', label: 'Colour', min: 0, max: 100 },
    ],
  },
  {
    key: 'sharpen',
    label: 'Sharpen',
    controls: [{ prop: 'amount', label: 'Amount', min: 0, max: 100 }],
  },
  {
    key: 'threshold',
    label: 'Threshold',
    controls: [
      { prop: 'cutoff', label: 'Cutoff', min: 0, max: 100 },
      { prop: 'smoothness', label: 'Smoothness', min: 0, max: 100 },
    ],
  },
  {
    key: 'advBlur',
    label: 'Blur & Lens',
    controls: [
      {
        prop: 'type',
        label: 'Type',
        kind: 'select',
        options: [
          { value: 'gaussian', label: 'Gaussian' },
          { value: 'lens', label: 'Lens Blur' },
          { value: 'tilt', label: 'Tilt-Shift' },
          { value: 'directional', label: 'Directional' },
          { value: 'radial', label: 'Radial' },
          { value: 'zoom', label: 'Zoom' },
        ],
      },
      { prop: 'amount', label: 'Amount', min: 0, max: 100 },
      { prop: 'angle', label: 'Angle', min: 0, max: 360 },
      { prop: 'focus', label: 'Focus', min: 0, max: 100 },
    ],
  },
];

export function createDefaultState(): EngineState {
  return {
    renderMode: 'pixel',
    source: null,
    sourceType: 'none',
    sourceName: 'sample-cosmos.png',
    sourceW: 716,
    sourceH: 1280,
    originalSourceW: 716,
    originalSourceH: 1280,

    fontSize: 11,
    charSet: 'standard',
    customChars: '@#S08Xx+=-;:. ',
    coverage: 100,
    edgeEmphasis: 0,
    darkThreshold: 30,
    shadowCut: -1,
    charOpacity: 100,
    blendMode: 'Normal',
    invert: false,
    invertImage: false,
    dotGridOverlay: false,
    randomChars: false,

    bgMode: 'blur',
    bgSolidColor: '#000000',
    bgBlur: 8,
    bgOpacity: 100,

    brightness: 0,
    contrast: 20,
    saturation: 100,
    grayscale: 0,
    hue: 0,
    levelsEnabled: false,
    levelsInBlack: 0,
    levelsInWhite: 255,
    levelsGamma: 1,
    levelsOutBlack: 0,
    levelsOutWhite: 255,
    curvesEnabled: false,
    curvesRgb: [
      { x: 0, y: 0 },
      { x: 0.25, y: 0.25 },
      { x: 0.75, y: 0.75 },
      { x: 1, y: 1 },
    ],

    ditherAlgo: 'bayer8',
    ditherPalette: 'cyberpunk',
    ditherChromaMode: 'standard',
    ditherScale: 2,
    ditherContrast: 120,
    ditherAnimate: false,

    depthEnabled: false,
    depthParallax: 40,
    depthFog: 0,
    depthScale: 0,
    animated: false,
    animPreset: 'none',
    animSpeed: 1,
    animAmount: 50,

    lightEnabled: false,
    lightAngle: 45,
    lightIntensity: 50,
    lightColor: '#ffffff',

    maskEnabled: false,
    maskShape: 'none',
    maskFeather: 30,
    maskInvert: false,

    textEnabled: false,
    textContent: 'GLYPHFORGE',
    textFont: 'monospace',
    textSize: 48,
    textColor: '#ffffff',
    textX: 50,
    textY: 50,
    textOpacity: 100,

    params: {
      glassStyle: 'cross',
      glassFrost: 20,
      glassRefraction: 40,
      glassDispersion: 15,
      sfx_cyanotype_exposure: 1,
      sfx_cyanotype_blue: 0.65,
      sfx_cyanotype_age: 0.5,
      sfx_cyanotype_paper: 0.3,
      sfx_cyanotype_bleed: 0.25,
      sfx_cyanotype_brush: 0,
      sfx_cyanotype_rinse: 0,
      sfx_hexhalftone_size: 13,
      sfx_hexhalftone_angle: 0,
      sfx_hexhalftone_color: 0,
      sfx_hexhalftone_paper: 0.45,
      sfx_hexhalftone_shape: 0,
      sfx_paperstock_intensity: 0.8,
      sfx_paperstock_crumple: 0.95,
      sfx_paperstock_crumple_scale: 5,
      sfx_paperstock_flatness: 7,
      sfx_paperstock_displace: 0.0016,
      sfx_paperstock_fiber: 0.44,
      sfx_paperstock_fiber_scale: 1.7,
      sfx_paperstock_light_angle: 0.18,
      sfx_paperstock_light_elev: 0.52,
      sfx_paperstock_tear: 0,
      sfx_oilpool_scale: 1,
      sfx_oilpool_bands: 0.6,
      sfx_oilpool_strength: 0.6,
      sfx_oilpool_islands: 0,
      sfx_anodized_shift: 0.18,
      sfx_anodized_brush: 0.5,
      sfx_anodized_metal: 0.6,
      sfx_anodized_torch: 0,
    },

    pfx: {
      coloroverlay: { enabled: false, overlayColor: '#ffffff', overlayOpacity: 50, overlayBlend: 'Normal' },
      vignette: { enabled: false, intensity: 40, size: 65, feather: 50, roundness: 80, shape: 'round', color: '#000000' },
      scanLines: { enabled: false, intensity: 35, spacing: 3, thickness: 1, color: '#000000' },
      crtCurve: { enabled: false, intensity: 30 },
      chromatic: { enabled: false, offset: 3, angle: 0, radial: 0 },
      bloom: { enabled: false, intensity: 40, threshold: 60, blur: 50, tint: '#ffffff', tintAmount: 0 },
      charBloom: { enabled: false, intensity: 60 },
      charChroma: { enabled: false, offset: 3 },
      filmGrain: { enabled: false, intensity: 30, colour: 0 },
      glitch: { enabled: false, intensity: 20, sliceMax: 20, rgb: 0 },
      rgbSplit: { enabled: false, offset: 2 },
      pixelate: { enabled: false, size: 4 },
      halftone: { enabled: false, size: 4, shape: 'dots', colour: 'source' },
      filmDust: { enabled: false, density: 20 },
      noise: { enabled: false, amount: 40, size: 2, colour: 0 },
      sharpen: { enabled: false, amount: 40 },
      threshold: { enabled: false, cutoff: 50, smoothness: 0 },
      advBlur: { enabled: false, type: 'gaussian', amount: 35, angle: 0, focus: 50 },
    },

    recording: false,

    device: 'desktop',
    recipeUrl: null,
  };
}
