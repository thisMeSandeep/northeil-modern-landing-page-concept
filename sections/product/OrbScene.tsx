"use client";

import { Canvas } from "@react-three/fiber";
import { PearlOrb } from "@/shared/PearlOrb";
import { OrbFallback } from "./OrbFallback";

export function OrbScene({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 6.2], fov: 28 }}
      gl={{ antialias: true, alpha: true }}
      fallback={<OrbFallback />}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[-3.5, 4, 3]} intensity={2.2} />
      <directionalLight position={[3, 1, -2.5]} intensity={0.5} />
      <PearlOrb radius={1} />
    </Canvas>
  );
}
