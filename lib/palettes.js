export const TRANSPARENT_COLOR = {
  r: 0,
  g: 0,
  b: 0,
  a: 0,
  rgba: 'rgba(0,0,0,0)',
  hex: 'transparent',
};

export function hexToColorObject(hex) {
  const clean = hex.startsWith('#') ? hex.slice(1) : hex;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return {
    r,
    g,
    b,
    a: 255,
    rgba: `rgba(${r},${g},${b},1)`,
    hex: `#${clean.toLowerCase()}`,
  };
}

export const PREMADE_PALETTES = [
  {
    id: 'yoto-brights',
    name: 'Yoto LED Brights',
    description: 'High-contrast colors tuned for Yoto RGB LEDs (no pure black)',
    hexColors: [
      '#ffffff', '#d1d5db', '#64748b', '#1e293b',
      '#ef4444', '#f97316', '#facc15', '#84cc16',
      '#22c55e', '#14b8a6', '#38bdf8', '#2563eb',
      '#6366f1', '#a855f7', '#ec4899', '#b45309',
    ],
  },
  {
    id: 'pico-8',
    name: 'PICO-8 (16)',
    description: 'Bright, playful 16-color arcade palette',
    hexColors: [
      '#000000', '#1d2b53', '#7e2553', '#008751',
      '#ab5236', '#5f574f', '#c2c3c7', '#fff1e8',
      '#ff004d', '#ffa300', '#ffec27', '#00e436',
      '#29adff', '#83769c', '#ff77a8', '#ffccaa',
    ],
  },
  {
    id: 'sweetie-16',
    name: 'Sweetie 16',
    description: 'Soft storybook palette with warm tones and calm blues',
    hexColors: [
      '#1a1c2c', '#5d275d', '#b13e53', '#ef7d57',
      '#ffcd75', '#a7f070', '#38b764', '#257179',
      '#29366f', '#3b5dc9', '#41a6f6', '#73eff7',
      '#f4f4f4', '#94b0c2', '#566c86', '#333c57',
    ],
  },
  {
    id: 'dawnbringer-16',
    name: 'DawnBringer 16',
    description: 'Classic earthy palette great for animals and nature',
    hexColors: [
      '#140c1c', '#442434', '#30346d', '#4e4a4e',
      '#854c30', '#346524', '#d04648', '#757161',
      '#597dce', '#d27d2c', '#8595a1', '#6daa2c',
      '#d2aa99', '#6dc2ca', '#dad45e', '#deeed6',
    ],
  },
  {
    id: 'endesga-32',
    name: 'Endesga 32',
    description: 'Rich 32-color palette with smooth light/dark ramps',
    hexColors: [
      '#be4a2f', '#d77643', '#ead4aa', '#e4a672',
      '#b86f50', '#733e39', '#3e2731', '#a22633',
      '#e43b44', '#f77622', '#feae34', '#fee761',
      '#63c74d', '#3e8948', '#265c42', '#193c3e',
      '#124e89', '#0099db', '#2ce8f5', '#ffffff',
      '#c0cbdc', '#8b9bb4', '#5a6988', '#3a4466',
      '#262b44', '#181425', '#ff0044', '#68386c',
      '#b55088', '#f6757a', '#e8b796', '#c28569',
    ],
  },
  {
    id: 'bedtime',
    name: 'Bedtime / Night',
    description: 'Cozy moons, stars, indigos, and warm night-light glows',
    hexColors: [
      '#fffbeb', '#fde68a', '#fbbf24', '#f59e0b',
      '#f9a8d4', '#c4b5fd', '#818cf8', '#4f46e5',
      '#312e81', '#67e8f9', '#0ea5e9', '#1e3a5f',
    ],
  },
];

export function getPremadePalette(id) {
  return PREMADE_PALETTES.find((p) => p.id === id) || null;
}

export function getPremadePaletteColors(id) {
  const palette = getPremadePalette(id);
  if (!palette) return [];
  return palette.hexColors.map(hexToColorObject);
}

export function getPremadePaletteRgb(id) {
  return getPremadePaletteColors(id).map((c) => [c.r, c.g, c.b]);
}
