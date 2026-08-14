"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useInView } from "@/shared/useInView";
import { usePrefersReducedMotion } from "@/shared/usePrefersReducedMotion";
import { FlowBranches } from "./FlowBranches";
import { Orb } from "./Orb";

export type FlowPointer = { x: number; y: number; near: number };

const GLOW_MASK =
  "radial-gradient(circle 15rem at var(--px) var(--py), #000 0%, #000 22%, transparent 72%)";

export function FlowStage({ chips }: { chips: ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();

  const glow = useRef<HTMLDivElement>(null);
  // The orb reads this every frame; nothing here goes through React state, so a
  // pointermove never re-renders the 27 strands
  const pointer = useRef<FlowPointer>({ x: 0.5, y: 0.5, near: 0 });

  useEffect(() => {
    const host = ref.current;
    if (!host || reduced) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const write = () => {
      frame = 0;
      if (glow.current) {
        glow.current.style.setProperty("--px", `${x * 100}%`);
        glow.current.style.setProperty("--py", `${y * 100}%`);
      }
      pointer.current.x = x;
      pointer.current.y = y;
      // Falls off from the centre of the band, where the orb sits
      const d = Math.hypot((x - 0.5) * 2, (y - 0.5) * 1.4);
      pointer.current.near = Math.max(0, 1 - d);
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      if (!r.width || !r.height) return;
      x = (e.clientX - r.left) / r.width;
      y = (e.clientY - r.top) / r.height;
      frame ||= requestAnimationFrame(write);
    };

    const onLeave = () => {
      if (glow.current) glow.current.style.setProperty("--px", "-40%");
      pointer.current.near = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, reduced]);

  return (
    <div ref={ref} className="absolute inset-0">
      {/* animation-play-state does not inherit, so it has to reach the paths themselves:
          54 dashed strands repainting behind the fold is pure waste */}
      <div
        className={`absolute inset-0 hidden lg:block ${
          inView ? "" : "[&_path]:[animation-play-state:paused]"
        }`}
      >
        <FlowBranches />

        {!reduced && (
          <div
            ref={glow}
            className="absolute inset-0"
            style={
              {
                // Off-canvas until the pointer first moves, so nothing glows at rest
                "--px": "-40%",
                "--py": "50%",
                maskImage: GLOW_MASK,
                WebkitMaskImage: GLOW_MASK,
              } as CSSProperties
            }
          >
            <FlowBranches glow />
          </div>
        )}

        {chips}
      </div>

      {/* Square so the camera aspect is 1 and the sphere can't clip against the canvas edges */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="aspect-square h-[62%] lg:h-[52%]">
          <Orb pointer={pointer} />
        </div>
      </div>
    </div>
  );
}
