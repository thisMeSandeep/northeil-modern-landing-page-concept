"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/shared/usePrefersReducedMotion";
import { HeroWater } from "./HeroWater";

// `children` is the server-rendered <Image>, passed through rather than imported, so
// the LCP asset keeps its priority hint and never enters the client bundle.
export function HeroMedia({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  // Measured on the untransformed frame — reading the element we also translate
  // would feed its own offset back into the progress
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const veil = useTransform(scrollYProgress, [0, 1], [0, 0.5]);

  return (
    <div
      ref={frame}
      className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]"
    >
      {/* Overscaled so an 8% drift can never expose the top edge */}
      <motion.div
        className="absolute inset-x-0 -top-[8%] h-[116%]"
        style={reduced ? undefined : { y }}
      >
        {children}
        <HeroWater />
      </motion.div>

      <div className="absolute inset-0 bg-linear-to-t from-ground via-ground/85 to-ground/40 lg:hidden" />
      <div className="absolute inset-0 hidden bg-linear-to-r from-ground from-2% via-ground/40 via-28% to-transparent to-62% lg:block" />

      {/* Deepens on the way out so the hero dissolves into Product rather than cutting */}
      <motion.div
        className="absolute inset-0 bg-ground"
        style={reduced ? { opacity: 0 } : { opacity: veil }}
      />
    </div>
  );
}
