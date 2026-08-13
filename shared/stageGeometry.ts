// Every orbit stage is a square canvas with this camera. Layers that need to line up
// (3D meshes, SVG leader lines, HTML labels) must convert through here rather than
// each guessing its own radii — that mismatch has bitten this project repeatedly.
export const CAM = { fov: 28, dist: 6.2 };

export const HALF = CAM.dist * Math.tan(((CAM.fov / 2) * Math.PI) / 180);

/** % of the stage (0 at centre, 50 at edge) -> world units */
export const pctToWorld = (pct: number) => (pct / 50) * HALF;

/** world units -> % of the stage measured from the centre */
export const worldToPct = (w: number) => (w / HALF) * 50;

/** Point on a tilted ring, in stage % with y measured downward (screen convention) */
export function ringPoint(radiusPct: number, deg: number, tiltCos: number) {
  const a = (deg * Math.PI) / 180;
  return {
    x: 50 + radiusPct * Math.cos(a),
    y: 50 + radiusPct * tiltCos * Math.sin(a),
  };
}
