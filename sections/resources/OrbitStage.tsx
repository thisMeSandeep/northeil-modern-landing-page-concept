"use client";

import dynamic from "next/dynamic";
import { useInView } from "@/shared/useInView";
import { usePrefersReducedMotion } from "@/shared/usePrefersReducedMotion";
import { OrbitFallback } from "./OrbitFallback";

const OrbitScene = dynamic(
  () => import("./OrbitScene").then((m) => m.OrbitScene),
  { ssr: false, loading: () => <OrbitFallback /> },
);

export function OrbitStage() {
  const { ref, inView, seen } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();

  return (
    <div ref={ref} className="absolute inset-0">
      {!reduced && seen ? <OrbitScene active={inView} /> : <OrbitFallback />}
    </div>
  );
}
