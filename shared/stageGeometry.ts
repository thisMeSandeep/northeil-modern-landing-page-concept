// Every orbit stage is a square canvas with this camera. Layers that need to line up
// (3D meshes, SVG leader lines, HTML labels) must convert through here rather than
// each guessing its own radii — that mismatch has bitten this project repeatedly.
export const CAM = { fov: 28, dist: 6.2 };

export const HALF = CAM.dist * Math.tan(((CAM.fov / 2) * Math.PI) / 180);

// Math.sin/cos/tan/pow are not required to be correctly rounded, so two engines can
// disagree in the last bit — and server and client are two engines. Any number headed
// for markup goes through here first, or React sees a hydration mismatch. 1e-4 of a
// stage percentage is under a thousandth of a pixel, so nothing moves.
export const stable = (n: number) => Math.round(n * 1e4) / 1e4;

/** % of the stage (0 at centre, 50 at edge) -> world units */
export const pctToWorld = (pct: number) => (pct / 50) * HALF;

/** world units -> % of the stage measured from the centre */
export const worldToPct = (w: number) => stable((w / HALF) * 50);
