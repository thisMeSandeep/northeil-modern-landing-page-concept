"use client";

import dynamic from "next/dynamic";
import { SceneStage } from "@/shared/SceneStage";
import { OrbitFallback } from "./OrbitFallback";

const OrbitScene = dynamic(
  () => import("./OrbitScene").then((m) => m.OrbitScene),
  { ssr: false, loading: () => <OrbitFallback /> },
);

export function OrbitStage() {
  return (
    <SceneStage className="absolute inset-0" fallback={<OrbitFallback />}>
      {(active) => <OrbitScene active={active} />}
    </SceneStage>
  );
}
