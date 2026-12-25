export interface BannerAsset {
  id: string;
  indexLabel: string;
  title: string;
  shortName: string;
  description: string;
  paletteLabel: string;
  src: string;
  /** Safe vertical normalized bounds [0..1] avoiding any matte border */
  safeTop: number;
  safeBottom: number;
  /** Initial framing values (relative to safe bounds) */
  defaultZoom: number;
  defaultPanX: number;
  defaultPanY: number;
  /** Default left-side midnight fade strength [0..1] */
  defaultLeftFade: number;
}

export interface BannerAdjustments {
  zoom: number; // 1.0 .. 2.0 (1.0 = max clean fit inside safe bounds)
  panX: number; // 0 .. 1
  panY: number; // 0 .. 1
  brightness: number; // 75 .. 130 (%)
  contrast: number; // 80 .. 135 (%)
  saturation: number; // 60 .. 145 (%)
  hueShift: number; // -25 .. 25 (deg)
  leftFade: number; // 0 .. 1 (midnight-navy clean gradient for avatar area)
  neuralOverlay: boolean; // optional subtle procedural neural light particles on right side
}

export interface GradePreset {
  id: string;
  label: string;
  values: Pick<
    BannerAdjustments,
    'brightness' | 'contrast' | 'saturation' | 'hueShift' | 'leftFade' | 'neuralOverlay'
  >;
}

export interface ExportFormatOption {
  id: 'image/png' | 'image/jpeg' | 'image/webp';
  label: string;
  ext: 'png' | 'jpg' | 'webp';
  detail: string;
}

export interface ExportSizeOption {
  id: string;
  label: string;
  width: number;
  height: number;
  note: string;
}

export const BANNER_ASSETS: BannerAsset[] = [
  {
    id: 'holographic-ribbons',
    indexLabel: '01',
    title: 'Holographic Ribbons',
    shortName: 'midnight-ribbons',
    description:
      'Clean midnight-navy gradient on the left flowing into glowing cyan-blue and warm champagne-gold glass ribbons with delicate neural lines.',
    paletteLabel: 'Midnight Navy · Cyan · Champagne Gold',
    src: '/src/assets/images/banner_primary_ribbons_1798187595382.jpg',
    safeTop: 0.322,
    safeBottom: 0.658,
    defaultZoom: 1.0,
    defaultPanX: 0.5,
    defaultPanY: 0.5,
    defaultLeftFade: 0.25,
  },
  {
    id: 'architectural-facets',
    indexLabel: '02',
    title: 'Architectural Facets',
    shortName: 'architectural-facets',
    description:
      'Interlocking frosted-glass geometric chevrons entering from the right with luminous sapphire-cyan refraction and warm gold rim edges.',
    paletteLabel: 'Deep Slate · Sapphire Cyan · Brushed Gold',
    src: '/src/assets/images/banner_variant_sculpted_1798187595480.jpg',
    safeTop: 0.0,
    safeBottom: 1.0,
    defaultZoom: 1.0,
    defaultPanX: 0.5,
    defaultPanY: 0.5,
    defaultLeftFade: 0.35,
  },
  {
    id: 'liquid-horizon',
    indexLabel: '03',
    title: 'Liquid Horizon',
    shortName: 'liquid-horizon',
    description:
      'Sweeping translucent silk-glass ribbons converging along a dark mirrored horizon with radiant teal-cyan and liquid amber-gold highlights.',
    paletteLabel: 'Abyssal Navy · Teal Cyan · Amber Gold',
    src: '/src/assets/images/banner_variant_waves_1798187597018.jpg',
    safeTop: 0.0,
    safeBottom: 1.0,
    defaultZoom: 1.0,
    defaultPanX: 0.5,
    defaultPanY: 0.5,
    defaultLeftFade: 0.2,
  },
  {
    id: 'dichroic-planes',
    indexLabel: '04',
    title: 'Dichroic Planes',
    shortName: 'dichroic-planes',
    description:
      'Crisp diagonal prismatic glass beams illuminated with cobalt, ice-cyan, and burnished gold specular highlights over quiet bokeh nodes.',
    paletteLabel: 'Obsidian Slate · Cobalt Cyan · Burnished Gold',
    src: '/src/assets/images/banner_variant_prismatic_1798187597427.jpg',
    safeTop: 0.268,
    safeBottom: 0.732,
    defaultZoom: 1.0,
    defaultPanX: 0.5,
    defaultPanY: 0.5,
    defaultLeftFade: 0.3,
  },
];

export const GRADE_PRESETS: GradePreset[] = [
  {
    id: 'original',
    label: 'Original',
    values: {
      brightness: 100,
      contrast: 100,
      saturation: 100,
      hueShift: 0,
      leftFade: 0.25,
      neuralOverlay: false,
    },
  },
  {
    id: 'executive',
    label: 'Deep Executive',
    values: {
      brightness: 94,
      contrast: 112,
      saturation: 92,
      hueShift: 0,
      leftFade: 0.55,
      neuralOverlay: false,
    },
  },
  {
    id: 'cyan-focus',
    label: 'Luminous Cyan',
    values: {
      brightness: 106,
      contrast: 108,
      saturation: 118,
      hueShift: -10,
      leftFade: 0.3,
      neuralOverlay: true,
    },
  },
  {
    id: 'champagne',
    label: 'Warm Gold',
    values: {
      brightness: 103,
      contrast: 106,
      saturation: 112,
      hueShift: 12,
      leftFade: 0.35,
      neuralOverlay: true,
    },
  },
];

export const EXPORT_SIZES: ExportSizeOption[] = [
  {
    id: 'linkedin-standard',
    label: 'LinkedIn Standard',
    width: 1584,
    height: 396,
    note: 'Exact 4:1 recommended upload size',
  },
  {
    id: 'linkedin-2x',
    label: 'LinkedIn Retina 2×',
    width: 3168,
    height: 792,
    note: 'Ultra-crisp 4:1 master file',
  },
  {
    id: 'x-header',
    label: 'X / Twitter Header',
    width: 1500,
    height: 500,
    note: '3:1 social cover crop',
  },
];

export const EXPORT_FORMATS: ExportFormatOption[] = [
  {
    id: 'image/png',
    label: 'PNG',
    ext: 'png',
    detail: 'Lossless sharp edges',
  },
  {
    id: 'image/jpeg',
    label: 'JPG',
    ext: 'jpg',
    detail: 'Smaller upload size',
  },
  {
    id: 'image/webp',
    label: 'WebP',
    ext: 'webp',
    detail: 'Modern compact quality',
  },
];

export function getDefaultAdjustments(asset: BannerAsset): BannerAdjustments {
  return {
    zoom: asset.defaultZoom,
    panX: asset.defaultPanX,
    panY: asset.defaultPanY,
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueShift: 0,
    leftFade: asset.defaultLeftFade,
    neuralOverlay: false,
  };
}
