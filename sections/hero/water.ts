export const SRC = "/images/hero.webp";
export const TEX = { w: 1536, h: 1024 };

// Measured off hero.webp: the strongest horizontal edge in the frame sits 67% down,
// where the treeline meets its own reflection. Texture v runs bottom-up, so the
// shoreline is at 1 - 0.67 and everything below it is water.
export const WATER_TOP = 1 - 0.67;
export const WATER_FADE = 0.14;

export const WAVE_AMP = 0.0075;
export const RIPPLE_SLOTS = 4;
export const RIPPLE_LIFE = 3;
/** Minimum pointer travel (in canvas widths) and delay between two ripples */
export const RIPPLE_GAP = { dist: 0.018, seconds: 0.09 };
