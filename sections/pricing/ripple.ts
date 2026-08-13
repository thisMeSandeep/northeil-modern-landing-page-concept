import { pctToWorld, ringPoint } from "@/shared/stageGeometry";

// Flatter than the company disc so it reads as ripples seen from above
export const TILT_COS = 0.34;
export const RING_PCT = 30;
export const RING_SCALES = [
  0.3, 0.42, 0.54, 0.66, 0.78, 0.9, 1, 1.1, 1.2, 1.3,
];

export const RING_RADII = RING_SCALES.map((s) => pctToWorld(s * RING_PCT));

export const CORE_PCT = 22;
export const CORE_R = pctToWorld(CORE_PCT / 2);
// Lifts the orb off the ripple plane so it rests on the surface rather than in it
export const CORE_LIFT = CORE_R * 0.72;

const at = (scale: number, deg: number) =>
  ringPoint(scale * RING_PCT, deg, TILT_COS);

export const CALLOUTS = [
  {
    title: "No per-user bloat",
    body: "Fair pricing that scales with your impact.",
    at: at(0.9, -108),
    to: { x: 40, y: 8 },
    align: "left" as const,
  },
  {
    title: "Cancel anytime",
    body: "No contracts. No hassle.",
    at: at(1.1, -22),
    to: { x: 80, y: 22 },
    align: "left" as const,
  },
  {
    title: "Built for teams of every size",
    body: "Start small, grow without limits.",
    at: at(1.2, 46),
    to: { x: 70, y: 78 },
    align: "left" as const,
  },
];
