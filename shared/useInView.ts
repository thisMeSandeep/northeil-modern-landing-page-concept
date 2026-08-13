"use client";

import { useEffect, useRef, useState } from "react";

// `seen` latches on first intersection so a canvas mounts once and then only
// gates its frameloop, rather than tearing down the WebGL context on every pass.
export function useInView<T extends HTMLElement>(rootMargin = "300px") {
  const ref = useRef<T>(null);
  const [state, setState] = useState({ inView: false, seen: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) =>
        setState((prev) => ({
          inView: entry.isIntersecting,
          seen: prev.seen || entry.isIntersecting,
        })),
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return { ref, ...state };
}
