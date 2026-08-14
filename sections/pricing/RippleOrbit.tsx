"use client";

import dynamic from "next/dynamic";
import { SceneStage } from "@/shared/SceneStage";
import { CALLOUTS } from "./ripple";
import { RippleFallback } from "./RippleFallback";

const RippleScene = dynamic(
  () => import("./RippleScene").then((m) => m.RippleScene),
  { ssr: false, loading: () => <RippleFallback /> },
);

export function RippleOrbit() {
  return (
    // Aspect is load-bearing: ripple.ts converts world units to stage % through it
    <div className="relative mx-auto aspect-[7/5] w-full max-w-[46rem]">
      <SceneStage className="absolute inset-0" fallback={<RippleFallback />}>
        {(active) => <RippleScene active={active} />}
      </SceneStage>

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden
      >
        {CALLOUTS.map(({ title, at, to }) => (
          <g key={title} stroke="var(--color-subtle)" strokeWidth="0.16">
            <path
              d={`M${at.x} ${at.y} L${at.x} ${to.y + 3} L${to.x - 3} ${to.y + 3}`}
              fill="none"
            />
            <circle cx={at.x} cy={at.y} r="0.45" fill="var(--color-subtle)" />
          </g>
        ))}
      </svg>

      {CALLOUTS.map(({ title, body, to }) => (
        <div
          key={title}
          className="absolute w-[22%]"
          style={{ left: `${to.x}%`, top: `${to.y}%` }}
        >
          <p className="text-[13px] font-medium text-ink">{title}</p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-subtle">
            {body}
          </p>
        </div>
      ))}
    </div>
  );
}
