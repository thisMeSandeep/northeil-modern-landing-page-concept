"use client";

import type { ReactNode } from "react";
import { useReveal } from "./useReveal";

// Content stays in the DOM either way — only opacity and transform change — so
// crawlers and screen readers never depend on the observer having fired. Under
// reduced motion the global rule collapses the duration and it simply snaps in.
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-reveal ${
        shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
