"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { OrbFallback } from "./OrbFallback";

// Keeps three.js out of the initial bundle entirely
const OrbScene = dynamic(() => import("./OrbScene").then((m) => m.OrbScene), {
  ssr: false,
  loading: () => <OrbFallback />,
});

export function Orb() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAnimate(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return animate ? <OrbScene /> : <OrbFallback />;
}
