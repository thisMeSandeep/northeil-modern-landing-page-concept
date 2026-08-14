import { LogoIcon } from "@/components/LogoIcon";
import { PEARL_GRADIENT } from "@/shared/pearlGradient";
import {
  BEADS,
  CORE_POS,
  CORE_R,
  RING_COUNT,
  RIPPLE_R,
  ringAlpha,
  ringPhase,
  ringRadius,
  ripplePoint,
  spanToStage,
  toStage,
} from "./ripple";

// The scene frozen at t=0, read off the same ring functions it animates
const CRESTS = Array.from({ length: RING_COUNT }, (_, i) => {
  const p = ringPhase(i, 0);
  return { frac: ringRadius(p) / RIPPLE_R, alpha: ringAlpha(p) * 0.5 };
});

export function RippleFallback() {
  const core = toStage(CORE_POS[0], CORE_POS[1]);

  return (
    <div className="absolute inset-0" aria-hidden>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
      >
        <defs>
          <radialGradient id="ripple-halo">
            <stop offset="15%" stopColor="#F6E9C4" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#F0DCB4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="58" rx="50" ry="34" fill="url(#ripple-halo)" />

        {CRESTS.map(({ frac, alpha }) => {
          const right = ripplePoint(frac, 0);
          const top = ripplePoint(frac, 90);
          const bottom = ripplePoint(frac, -90);
          return (
            <ellipse
              key={frac}
              cx="50"
              cy={(top.y + bottom.y) / 2}
              rx={right.x - 50}
              ry={(bottom.y - top.y) / 2}
              fill="none"
              stroke="var(--color-subtle)"
              strokeWidth="0.16"
              opacity={alpha}
            />
          );
        })}

        {BEADS.map((b) => {
          const p = ripplePoint(b.rFrac, b.deg);
          return (
            <circle
              key={`${b.rFrac}-${b.deg}`}
              cx={p.x}
              cy={p.y}
              r={spanToStage(b.r)}
              fill={b.tint}
            />
          );
        })}
      </svg>

      <div
        className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_20px_50px_-20px_rgba(90,78,44,0.5)]"
        style={{
          left: `${core.x}%`,
          top: `${core.y}%`,
          width: `${spanToStage(CORE_R * 2)}%`,
          background: PEARL_GRADIENT,
        }}
      >
        <LogoIcon className="absolute top-1/2 left-1/2 w-[52%] -translate-x-1/2 -translate-y-1/2 text-ink" />
      </div>
    </div>
  );
}
