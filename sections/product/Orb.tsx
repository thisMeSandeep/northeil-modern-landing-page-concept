"use client";

import dynamic from "next/dynamic";
import { SceneStage } from "@/shared/SceneStage";
import { OrbFallback } from "./OrbFallback";

// Keeps three.js out of the initial bundle entirely
const OrbScene = dynamic(() => import("./OrbScene").then((m) => m.OrbScene), {
  ssr: false,
  loading: () => <OrbFallback />,
});

export function Orb() {
  return (
    <SceneStage className="size-full" fallback={<OrbFallback />}>
      {(active) => <OrbScene active={active} />}
    </SceneStage>
  );
}
