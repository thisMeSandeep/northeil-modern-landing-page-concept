"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { cancelFrame, frame } from "motion/react";
import { usePrefersReducedMotion } from "@/shared/usePrefersReducedMotion";

export function SmoothScroll() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      // Touch is left alone: native momentum already feels better than anything
      // we'd synthesise, and smoothing it fights the platform
      syncTouch: false,
      anchors: true,
      autoRaf: false,
    });

    // Driven from motion's loop rather than its own rAF. Two independent loops read
    // and write scroll in an undefined order, which costs the hero parallax a frame.
    const update = (data: { timestamp: number }) => lenis.raf(data.timestamp);
    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
}
