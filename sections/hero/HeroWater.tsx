"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePrefersReducedMotion } from "@/shared/usePrefersReducedMotion";
import { useMediaQuery } from "@/shared/useMediaQuery";
import type { Pointer } from "./WaterScene";

const WaterScene = dynamic(
  () => import("./WaterScene").then((m) => m.WaterScene),
  { ssr: false },
);

// The <Image> underneath stays the LCP element and is never removed. This mounts on
// top of it once the texture has decoded, then cross-fades in — so a failed load, a
// missing WebGL context or reduced motion all just leave the photo alone.
export function HeroWater() {
  const reduced = usePrefersReducedMotion();
  const capable = useMediaQuery("(min-width: 1024px) and (pointer: fine)");

  const host = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0.5, y: 0.5, moved: false });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el || reduced || !capable) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      pointer.current.x = (e.clientX - r.left) / r.width;
      pointer.current.y = 1 - (e.clientY - r.top) / r.height;
      pointer.current.moved = true;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, capable]);

  if (reduced || !capable) return null;

  return (
    <div
      ref={host}
      className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
      aria-hidden
    >
      <WaterScene pointer={pointer} onReady={() => setReady(true)} />
    </div>
  );
}
