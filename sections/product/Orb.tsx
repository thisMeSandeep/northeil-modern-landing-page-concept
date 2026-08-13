"use client";

import dynamic from "next/dynamic";
import { useInView } from "@/shared/useInView";
import { usePrefersReducedMotion } from "@/shared/usePrefersReducedMotion";
import { OrbFallback } from "./OrbFallback";

// Keeps three.js out of the initial bundle entirely
const OrbScene = dynamic(() => import("./OrbScene").then((m) => m.OrbScene), {
  ssr: false,
  loading: () => <OrbFallback />,
});

export function Orb() {
  const { ref, inView, seen } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();

  return (
    <div ref={ref} className="size-full">
      {!reduced && seen ? <OrbScene active={inView} /> : <OrbFallback />}
    </div>
  );
}
