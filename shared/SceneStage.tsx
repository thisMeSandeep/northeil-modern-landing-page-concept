"use client";

import type { ReactNode } from "react";
import { useInView } from "./useInView";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

// Mounts a WebGL scene on first approach, then gates its frameloop on visibility.
// `children` is a render prop so each section keeps its own module-scope dynamic import.
export function SceneStage({
  children,
  fallback,
  className,
}: {
  children: (active: boolean) => ReactNode;
  fallback: ReactNode;
  className?: string;
}) {
  const { ref, inView, seen } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();

  return (
    <div ref={ref} className={className}>
      {!reduced && seen ? children(inView) : fallback}
    </div>
  );
}
