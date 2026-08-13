import { LogoIcon } from "@/components/LogoIcon";
import { PEARL_GRADIENT } from "@/shared/pearlGradient";
import { CORE_PCT, RING_PCT, RING_SCALES, TILT_COS } from "./callouts";

export function CompanyOrbitFallback() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <defs>
          <radialGradient id="vision-halo">
            <stop offset="25%" stopColor="#F2E3BC" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F0DCB4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="42" fill="url(#vision-halo)" />
        {RING_SCALES.map((r, i) => (
          <ellipse
            key={r}
            cx="50"
            cy="50"
            rx={r * RING_PCT}
            ry={r * RING_PCT * TILT_COS}
            fill="none"
            stroke="var(--color-subtle)"
            strokeWidth="0.18"
            opacity={0.5 - i * 0.045}
            transform="rotate(-10 50 50)"
          />
        ))}
      </svg>

      <div
        className="absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_20px_50px_-20px_rgba(90,78,44,0.5)]"
        style={{ width: `${CORE_PCT}%`, background: PEARL_GRADIENT }}
      >
        <LogoIcon className="absolute top-1/2 left-1/2 w-[40%] -translate-x-1/2 -translate-y-1/2 text-ink" />
      </div>
    </div>
  );
}
