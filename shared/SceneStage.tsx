"use client";

import { useEffect, type ReactNode } from "react";
import { useInView } from "./useInView";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { warmThree } from "./warmThree";

// Mounts a WebGL scene well before it is reached, then gates its frameloop on actual
// visibility. `children` is a render prop so each section keeps its own module-scope
// dynamic import.
export function SceneStage({
  children,
  fallback,
  className,
}: {
  children: (active: boolean) => ReactNode;
  fallback: ReactNode;
  className?: string;
}) {
  // Roughly a viewport and a half of runway: enough to fetch, evaluate and compile
  // before the section is on screen, without mounting everything at once
  const { ref, inView, seen } = useInView<HTMLDivElement>("100px", "1400px");
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!reduced) warmThree();
  }, [reduced]);

  return (
    <div ref={ref} className={className}>
      {!reduced && seen ? children(inView) : fallback}
    </div>
  );
}
