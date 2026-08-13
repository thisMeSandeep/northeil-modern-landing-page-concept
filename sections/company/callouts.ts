// Single source of truth for the stage's geometry. The SVG/HTML layers work in % of
// the square stage; the 3D scene needs world units. Everything below derives from one
// camera so leader lines always land on the rings that are actually drawn.
export const CAM = { fov: 28, dist: 6.2 };
const HALF = CAM.dist * Math.tan(((CAM.fov / 2) * Math.PI) / 180);

const pctToWorld = (pct: number) => (pct / 50) * HALF;

export const TILT_COS = 0.53;
// Rings deliberately occupy a modest share of the stage so callouts have edge room
export const RING_PCT = 26;
export const RING_SCALES = [0.42, 0.58, 0.74, 0.9, 1.02, 1.12];

export const RING_RADII = RING_SCALES.map((s) => pctToWorld(s * RING_PCT));

export const CORE_PCT = 27;
export const CORE_R = pctToWorld(CORE_PCT / 2);

function anchor(scale: number, deg: number) {
  const rx = scale * RING_PCT;
  const a = (deg * Math.PI) / 180;
  return { x: 50 + rx * Math.cos(a), y: 50 + rx * TILT_COS * Math.sin(a) };
}

// `at` touches a ring; `to` is the elbow the label sits against
export const CALLOUTS = [
  {
    title: "More human\nimpact",
    at: anchor(1.12, -50),
    to: { x: 80, y: 26 },
    align: "left" as const,
  },
  {
    title: "Intelligent\nby design",
    at: anchor(0.9, 8),
    to: { x: 82, y: 50 },
    align: "left" as const,
  },
  {
    title: "Focused on\nwhat matters",
    at: anchor(1.12, 190),
    to: { x: 18, y: 44 },
    align: "right" as const,
  },
  {
    title: "Built for clarity\nand trust",
    at: anchor(1.02, 55),
    to: { x: 78, y: 70 },
    align: "left" as const,
  },
];
