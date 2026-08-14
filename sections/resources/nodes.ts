// Single source of truth: the 3D scene and the HTML overlay both derive from these,
// so a satellite sphere and its label can never drift apart.
import { stable } from "@/shared/stageGeometry";

export const CAM = { fov: 28, dist: 6.2 };
const HALF = CAM.dist * Math.tan(((CAM.fov / 2) * Math.PI) / 180);

export const CORE_R = 0.38;
export const SAT_R = 0.13;
export const RX = 1.13;
export const RY = 0.7;

export const RING_SCALES = [0.42, 0.62, 0.82, 1, 1.16];
// Satellites ride the outermost ring, which is why that ring must not rotate
export const SAT_SCALE = 1.16;

const RAW = [
  {
    title: "Insights",
    body: "Ideas and perspectives from experts and teams building the future.",
    tint: "#3B4A3E",
    angle: -72,
    label: "left-[135%] top-1/2 -translate-y-1/2",
  },
  {
    title: "Templates",
    body: "Ready-to-use frameworks and tools to get work done faster.",
    tint: "#7C63A8",
    angle: 228,
    label: "left-[135%] top-1/2 -translate-y-1/2",
  },
  {
    title: "AI Guides",
    body: "Step-by-step guidance on using AI to solve real team challenges.",
    tint: "#5B7FB0",
    angle: 38,
    label: "top-[135%] left-1/2 -translate-x-1/2",
  },
  {
    title: "Playbooks",
    body: "Battle-tested strategies to level up your team and processes.",
    tint: "#C9B489",
    angle: 118,
    label: "left-[135%] top-1/2 -translate-y-1/2",
  },
];

export const NODES = RAW.map((n) => {
  const a = (n.angle * Math.PI) / 180;
  const wx = RX * SAT_SCALE * Math.cos(a);
  const wy = -RY * SAT_SCALE * Math.sin(a);
  return {
    ...n,
    world: [wx, wy, 0] as [number, number, number],
    leftPct: stable(50 + (wx / HALF) * 50),
    topPct: stable(50 - (wy / HALF) * 50),
  };
});

// Diameters as a % of the square canvas, so HTML/SVG layers match the 3D meshes
export const SAT_PCT = stable(((SAT_R * 2) / (HALF * 2)) * 100);
export const CORE_PCT = stable(((CORE_R * 2) / (HALF * 2)) * 100);

// World units -> the fallback SVG's 400x400 viewBox, so both draw identical rings
export const VB_SCALE = stable(200 / HALF);
