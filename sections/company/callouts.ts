import { CAM, pctToWorld, stable, worldToPct } from "@/shared/stageGeometry";

export { CAM };

export const CORE_PCT = 20;
export const CORE_R = pctToWorld(CORE_PCT / 2);
// Nudged along the bowl axis so the pearl reads as floating in the throat, not sunk in it
export const CORE_POS: [number, number, number] = [0, 0.07, 0.09];

// --- the milky vortex -------------------------------------------------------
// A shallow dish of shingled ribbons. Each ribbon is its own cone frustum, so its
// normal turns through the full circle and picks up the key light on one flank —
// a flat annulus would shade dead-even and lose the design's gradient entirely.
export const BOWL_TILT = Math.asin(0.74);
export const BOWL_ROLL = -0.16;

const BOWL_IN = pctToWorld(8.5);
const BOWL_OUT = pctToWorld(31);
const BOWL_DEPTH = pctToWorld(13);
const BAND_COUNT = 9;

// Exponent > 1 bunches the ribbons toward the core, matching the design's spacing
const edge = (k: number) =>
  BOWL_IN + (BOWL_OUT - BOWL_IN) * (k / BAND_COUNT) ** 1.22;

export const BANDS = Array.from({ length: BAND_COUNT }, (_, i) => {
  const inner = edge(i);
  const outer = inner + (edge(i + 1) - inner) * 0.66;
  return {
    inner,
    outer,
    base: BOWL_DEPTH * (inner / BOWL_OUT) ** 2,
    rise: (outer - inner) * 0.6,
    // Ribbons drift off-axis a little and precess at their own rate, which is what
    // turns a set of concentric rings into something that reads as a vortex
    offset: 0.03 * ((i + 1) / BAND_COUNT),
    offsetAngle: i * 0.62,
    spin: 0.1 - i * 0.008,
  };
});

export const BOWL_OUT_PCT = worldToPct(BOWL_OUT);

// --- the wire cage ----------------------------------------------------------
export type Wire = {
  radiusPct: number;
  /** projected minor/major of the ellipse, i.e. sin of the plane's tilt */
  tilt: number;
  /** screen-space roll, applied after the tilt */
  roll: number;
  spin: number;
};

export const WIRES: Wire[] = [
  { radiusPct: 43, tilt: 0.3, roll: -0.22, spin: 0.028 },
  { radiusPct: 39, tilt: 0.78, roll: 0.34, spin: -0.02 },
  { radiusPct: 45, tilt: 0.46, roll: 0.1, spin: 0.034 },
  { radiusPct: 33, tilt: 0.62, roll: -0.48, spin: -0.042 },
];

/** Where a point on a wire lands on the stage, in % with y measured downward */
export function wirePoint(w: Wire, deg: number) {
  const a = (deg * Math.PI) / 180;
  const R = pctToWorld(w.radiusPct);
  const cos = Math.sqrt(1 - w.tilt * w.tilt);

  const x = R * Math.cos(a);
  const y = -R * Math.sin(a) * w.tilt;
  const z = R * Math.sin(a) * cos;

  const cr = Math.cos(w.roll);
  const sr = Math.sin(w.roll);
  const k = CAM.dist / (CAM.dist - z);

  return {
    x: stable(50 + worldToPct((x * cr - y * sr) * k)),
    y: stable(50 - worldToPct((x * sr + y * cr) * k)),
  };
}

export const PEARLS = [
  { wire: 0, deg: -28, r: 0.055, tint: "#3F4C40" },
  { wire: 0, deg: 96, r: 0.036, tint: "#EDE3CC" },
  { wire: 1, deg: -62, r: 0.048, tint: "#D9C9A2" },
  { wire: 1, deg: 42, r: 0.03, tint: "#6E7B6C" },
  { wire: 2, deg: -14, r: 0.042, tint: "#F2EEE6" },
  { wire: 2, deg: 128, r: 0.058, tint: "#3F4C40" },
  { wire: 3, deg: -104, r: 0.033, tint: "#EDE3CC" },
  { wire: 3, deg: 58, r: 0.026, tint: "#D9C9A2" },
];

// `at` sits on a wire; `to` is the elbow the label hangs off. Both chosen so the
// leader always runs outward — an anchor inside the elbow draws a backward hook.
export const CALLOUTS = [
  {
    title: "More human\nimpact",
    at: wirePoint(WIRES[1], -50),
    to: { x: 78, y: 10 },
    align: "left" as const,
  },
  {
    title: "Intelligent\nby design",
    at: wirePoint(WIRES[3], -60),
    to: { x: 80, y: 33 },
    align: "left" as const,
  },
  {
    title: "Focused on\nwhat matters",
    at: wirePoint(WIRES[0], 112),
    to: { x: 20, y: 62 },
    align: "right" as const,
  },
  {
    title: "Built for clarity\nand trust",
    at: wirePoint(WIRES[3], 20),
    to: { x: 80, y: 81 },
    align: "left" as const,
  },
];
