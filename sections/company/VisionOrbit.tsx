"use client";

import dynamic from "next/dynamic";
import { SceneStage } from "@/shared/SceneStage";
import { CALLOUTS } from "./callouts";
import { CompanyOrbitFallback } from "./CompanyOrbitFallback";

const CompanyOrbitScene = dynamic(
  () => import("./CompanyOrbitScene").then((m) => m.CompanyOrbitScene),
  { ssr: false, loading: () => <CompanyOrbitFallback /> },
);

export function VisionOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[52rem]">
      <SceneStage
        className="absolute inset-0"
        fallback={<CompanyOrbitFallback />}
      >
        {(active) => <CompanyOrbitScene active={active} />}
      </SceneStage>

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden
      >
        {CALLOUTS.map(({ title, at, to, align }) => (
          <g key={title} stroke="var(--color-subtle)" strokeWidth="0.16">
            <path
              d={`M${at.x} ${at.y} L${to.x + (align === "left" ? -4 : 4)} ${to.y} L${to.x} ${to.y}`}
              fill="none"
            />
            <circle cx={at.x} cy={at.y} r="0.5" fill="var(--color-subtle)" />
          </g>
        ))}
      </svg>

      {CALLOUTS.map(({ title, to, align }) => (
        // Width in % of the stage, so a label can never outgrow the room its elbow left it
        <p
          key={title}
          className={`absolute w-[17%] text-[0.68rem] leading-snug whitespace-pre-line text-ink xl:text-xs ${align === "right" ? "text-right" : ""}`}
          style={{
            top: `${to.y}%`,
            left: align === "left" ? `${to.x + 1}%` : undefined,
            right: align === "right" ? `${100 - to.x + 1}%` : undefined,
            transform: "translateY(-50%)",
          }}
        >
          {title}
        </p>
      ))}
    </div>
  );
}
