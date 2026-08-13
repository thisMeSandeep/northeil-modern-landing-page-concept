import {
  LightbulbIcon,
  NotebookIcon,
  RocketLaunchIcon,
  SparkleIcon,
} from "@phosphor-icons/react/ssr";
import { NODES, SAT_PCT } from "./nodes";
import { OrbitStage } from "./OrbitStage";

const ICONS = {
  Insights: LightbulbIcon,
  Templates: NotebookIcon,
  "AI Guides": SparkleIcon,
  Playbooks: RocketLaunchIcon,
} as const;

export function KnowledgeOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[44rem]">
      <OrbitStage />

      {/* Text stays server-rendered DOM — inside the canvas it would lose SSR and screen readers */}
      {NODES.map(({ title, body, leftPct, topPct, label }) => {
        const Icon = ICONS[title as keyof typeof ICONS];
        return (
          <div
            key={title}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${leftPct}%`,
              top: `${topPct}%`,
              width: `${SAT_PCT}%`,
            }}
          >
            <div className="relative aspect-square w-full">
              <Icon
                weight="fill"
                aria-hidden
                className="absolute top-1/2 left-1/2 size-[48%] -translate-x-1/2 -translate-y-1/2 text-white"
              />
            </div>
            <div className={`absolute ${label} w-36`}>
              <p className="text-[13px] font-medium text-ink">{title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-subtle">
                {body}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
