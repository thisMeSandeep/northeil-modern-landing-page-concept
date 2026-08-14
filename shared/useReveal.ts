"use client";

import { useEffect, useRef, useState } from "react";

// Latches on first intersection and disconnects — a reveal should happen once, not
// replay every time the element crosses the fold. The negative bottom margin holds
// the trigger back until the element is properly on screen rather than just touching it.
export function useReveal<T extends HTMLElement>(
  rootMargin = "0px 0px -12% 0px",
) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { rootMargin, threshold: 0.1 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return { ref, shown };
}
