import { LogoIcon } from "@/components/LogoIcon";
import { PEARL_GRADIENT } from "@/shared/pearlGradient";
import { worldToPct } from "@/shared/stageGeometry";
import { CORE_LIFT, CORE_PCT, RING_PCT, RING_SCALES, TILT_COS } from "./ripple";

export function RippleFallback() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <defs>
          <radialGradient id="ripple-halo">
            <stop offset="20%" stopColor="#F3E5C0" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F0DCB4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="44" fill="url(#ripple-halo)" />
        {RING_SCALES.map((s, i) => (
          <ellipse
            key={s}
            cx="50"
            cy="50"
            rx={s * RING_PCT}
            ry={s * RING_PCT * TILT_COS}
            fill="none"
            stroke="var(--color-subtle)"
            strokeWidth="0.16"
            opacity={0.5 - i * 0.028}
          />
        ))}
      </svg>

      <div
        className="absolute left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_20px_50px_-20px_rgba(90,78,44,0.5)]"
        style={{
          top: `${50 - worldToPct(CORE_LIFT)}%`,
          width: `${CORE_PCT}%`,
          background: PEARL_GRADIENT,
        }}
      >
        <LogoIcon className="absolute top-1/2 left-1/2 w-[40%] -translate-x-1/2 -translate-y-1/2 text-ink" />
      </div>
    </div>
  );
}
