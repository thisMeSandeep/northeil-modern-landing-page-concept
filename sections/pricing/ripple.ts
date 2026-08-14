import { CAM, HALF, stable } from "@/shared/stageGeometry";

// The mockup's composition is wide and flat, so this stage breaks from the square
// the other orbits use. Everything below converts through the same aspect, which is
// the only reason the SVG leaders can be trusted to land on the 3D surface.
export const ASPECT = 7 / 5;
const HALF_W = HALF * ASPECT;

/** world units -> stage %, y measured downward */
export const toStage = (x: number, y: number) => ({
  x: stable(50 + (x / HALF_W) * 50),
  y: stable(50 - (y / HALF) * 50),
});

/** a world-space length -> % of the stage's width */
export const spanToStage = (w: number) => stable((w / HALF_W) * 50);

export const TILT_COS = 0.42;
export const TILT = Math.acos(TILT_COS);
const TILT_SIN = Math.sin(TILT);

export const RIPPLE_R = 2;

const smooth = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};

// The pool is drawn as travelling crest lines with nothing between them. Each ring is
// born at RING_START, widens to the rim and dissolves, so the motion is the ripple
// spreading rather than anything spinning.
export const RING_COUNT = 11;
export const RING_START = 0.26;
/** seconds for one ring to cross the pool */
export const RING_PERIOD = 23;
export const RING_LIFT = 0.07;

/** 0 as a ring leaves the pearl, 1 as it reaches the rim */
export const ringPhase = (i: number, t: number) =>
  (i / RING_COUNT + t / RING_PERIOD) % 1;

export const ringRadius = (p: number) =>
  RING_START + p * (RIPPLE_R - RING_START);

export const ringHeight = (p: number) => RING_LIFT * (1 - p) ** 2;

// Fading in and out along the journey is what hides the wrap back to the centre
export const ringAlpha = (p: number) =>
  smooth(p / 0.12) * smooth((1 - p) / 0.28);

/** Height of the implied water at a radius — beads read this so they float with it */
export function poolHeight(r: number, t: number) {
  const p = Math.max(
    0,
    Math.min(1, (r - RING_START) / (RIPPLE_R - RING_START)),
  );
  return ringHeight(p) + 0.014 * Math.sin(t * 0.9 - r * 5.5);
}

export const CORE_R = 0.423;
const CORE_LIFT = CORE_R * 0.92;
// Sits a touch below its own radius, so the pearl breaks the surface rather than hovering
export const CORE_POS: [number, number, number] = [
  0,
  CORE_LIFT * TILT_SIN,
  CORE_LIFT * TILT_COS,
];

/** Where a point on the flat pool lands on the stage, in % */
export function ripplePoint(rFrac: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  const R = RIPPLE_R * rFrac;
  const z = -R * Math.sin(a) * TILT_SIN;
  const k = CAM.dist / (CAM.dist - z);
  return toStage(R * Math.cos(a) * k, R * Math.sin(a) * TILT_COS * k);
}

export const BEADS = [
  { rFrac: 0.66, deg: 137, r: 0.075, tint: "#3B4B3E" },
  { rFrac: 0.82, deg: 173, r: 0.055, tint: "#EDE6D6", stem: 0.3 },
  { rFrac: 0.93, deg: 66, r: 0.062, tint: "#F1EBDD" },
  { rFrac: 0.96, deg: 40, r: 0.058, tint: "#44543F", stem: 0.42 },
  { rFrac: 0.76, deg: -5, r: 0.105, tint: "#33422F" },
  { rFrac: 0.56, deg: -37, r: 0.082, tint: "#EFE3C8" },
  { rFrac: 0.88, deg: -138, r: 0.05, tint: "#D9CFB4" },
];

export const CALLOUTS = [
  {
    title: "No per-user bloat",
    body: "Fair pricing that scales with your impact.",
    at: ripplePoint(0.72, 116),
    to: { x: 46, y: 3 },
  },
  {
    title: "Cancel anytime",
    body: "No contracts. No hassle.",
    at: ripplePoint(0.96, 60),
    to: { x: 76, y: 19 },
  },
  {
    title: "Built for teams of every size",
    body: "Start small, grow without limits.",
    at: ripplePoint(0.92, -80),
    to: { x: 70, y: 78 },
  },
];
