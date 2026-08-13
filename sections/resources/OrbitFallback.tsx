import { LogoIcon } from "@/components/LogoIcon";
import { PEARL_GRADIENT } from "@/shared/pearlGradient";
import {
  CORE_PCT,
  NODES,
  RING_SCALES,
  RX,
  RY,
  SAT_PCT,
  SAT_SCALE,
  VB_SCALE,
} from "./nodes";

// SSR / no-WebGL / reduced-motion stand-in. Labels and icons live in the overlay,
// so this only has to draw the rings, core and spheres.
export function OrbitFallback() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full">
        <defs>
          <radialGradient id="orbit-halo">
            <stop offset="30%" stopColor="#F2DFAE" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F0DCB4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="165" fill="url(#orbit-halo)" />
        {RING_SCALES.map((s, i) => {
          const rot = s >= 1 ? (s === SAT_SCALE ? 0 : -6) : -14 + i * 6;
          return (
            <ellipse
              key={s}
              cx="200"
              cy="200"
              rx={RX * s * VB_SCALE}
              ry={RY * s * VB_SCALE}
              fill="none"
              stroke="var(--color-subtle)"
              strokeWidth="0.6"
              opacity={0.4 - i * 0.045}
              transform={`rotate(${rot} 200 200)`}
            />
          );
        })}
      </svg>

      <div
        className="absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_20px_50px_-20px_rgba(90,78,44,0.5)]"
        style={{ width: `${CORE_PCT}%`, background: PEARL_GRADIENT }}
      >
        <LogoIcon className="absolute top-1/2 left-1/2 w-[40%] -translate-x-1/2 -translate-y-1/2 text-ink" />
      </div>

      {NODES.map(({ title, tint, leftPct, topPct }) => (
        <div
          key={title}
          className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: `${leftPct}%`,
            top: `${topPct}%`,
            width: `${SAT_PCT}%`,
            background: `radial-gradient(circle at 34% 26%, color-mix(in oklab, ${tint} 42%, white) 0%, ${tint} 48%, color-mix(in oklab, ${tint} 62%, black) 100%)`,
          }}
        />
      ))}
    </div>
  );
}
