"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

// useSyncExternalStore rather than an effect: setting state from a mount effect
// cascades a second render, and a lazy initial read would mismatch a restored scroll
export function useScrolled(past: number) {
  const snapshot = useCallback(() => window.scrollY > past, [past]);
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
