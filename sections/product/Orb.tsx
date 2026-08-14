"use client";

import dynamic from "next/dynamic";
import type { RefObject } from "react";
import { SceneStage } from "@/shared/SceneStage";
import type { FlowPointer } from "./FlowStage";
import { OrbFallback } from "./OrbFallback";

// Keeps three.js out of the initial bundle entirely
const OrbScene = dynamic(() => import("./OrbScene").then((m) => m.OrbScene), {
  ssr: false,
  loading: () => <OrbFallback />,
});

export function Orb({ pointer }: { pointer: RefObject<FlowPointer> }) {
  return (
    <SceneStage className="size-full" fallback={<OrbFallback />}>
      {(active) => <OrbScene active={active} pointer={pointer} />}
    </SceneStage>
  );
}
