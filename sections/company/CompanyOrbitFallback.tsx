import { LogoIcon } from "@/components/LogoIcon";
import { PEARL_GRADIENT } from "@/shared/pearlGradient";
import { worldToPct } from "@/shared/stageGeometry";
import { BANDS, BOWL_ROLL, CORE_PCT, WIRES } from "./callouts";

const deg = (rad: number) => (rad * 180) / Math.PI;

export function CompanyOrbitFallback() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <defs>
          <radialGradient id="vision-halo">
            <stop offset="20%" stopColor="#F6E9C4" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#F2DFB6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="46" fill="url(#vision-halo)" />

        <g transform={`rotate(${deg(BOWL_ROLL)} 50 50)`}>
          {BANDS.map((b, i) => {
            const rx = worldToPct(b.outer);
            return (
              <ellipse
                key={rx}
                cx="50"
                cy="50"
                rx={rx}
                ry={rx * 0.74}
                fill="#F6F1E6"
                fillOpacity={0.34 - i * 0.02}
                stroke="#FFF3D6"
                strokeOpacity={0.5 - i * 0.035}
                strokeWidth="0.3"
              />
            );
          })}
        </g>

        {WIRES.map((w) => (
          <ellipse
            key={w.radiusPct}
            cx="50"
            cy="50"
            rx={w.radiusPct}
            ry={w.radiusPct * w.tilt}
            fill="none"
            stroke="var(--color-subtle)"
            strokeWidth="0.16"
            opacity="0.5"
            transform={`rotate(${deg(w.roll)} 50 50)`}
          />
        ))}
      </svg>

      <div
        className="absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_20px_50px_-20px_rgba(90,78,44,0.5)]"
        style={{ width: `${CORE_PCT}%`, background: PEARL_GRADIENT }}
      >
        <LogoIcon className="absolute top-1/2 left-1/2 w-[52%] -translate-x-1/2 -translate-y-1/2 text-ink" />
      </div>
    </div>
  );
}
