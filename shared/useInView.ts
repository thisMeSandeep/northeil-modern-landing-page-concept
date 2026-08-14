"use client";

import { useEffect, useRef, useState } from "react";


export function useInView<T extends HTMLElement>(
  activeMargin = "300px",
  mountMargin = activeMargin,
) {
  const ref = useRef<T>(null);
  const [state, setState] = useState({ inView: false, seen: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const shared = mountMargin === activeMargin;

    const active = new IntersectionObserver(
      ([entry]) =>
        setState((prev) => ({
          inView: entry.isIntersecting,
          seen: prev.seen || (shared && entry.isIntersecting),
        })),
      { rootMargin: activeMargin },
    );
    active.observe(el);

    if (shared) return () => active.disconnect();

    const mount = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState((prev) => ({ ...prev, seen: true }));
        mount.disconnect();
      },
      { rootMargin: mountMargin },
    );
    mount.observe(el);

    return () => {
      active.disconnect();
      mount.disconnect();
    };
  }, [activeMargin, mountMargin]);

  return { ref, ...state };
}
