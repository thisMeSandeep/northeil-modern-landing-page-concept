"use client";

import { useRef, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PearlOrb } from "@/shared/PearlOrb";
import { OrbFallback } from "./OrbFallback";
import type { FlowPointer } from "./FlowStage";

const IDLE: FlowPointer = { x: 0.5, y: 0.5, near: 0 };

// A sphere looks identical however you spin it, so the cursor has to move the light
// rather than the mesh: the specular travels, and the whole orb leans a little.
function Reactive({ pointer }: { pointer: RefObject<FlowPointer> }) {
  const lean = useRef<THREE.Group>(null);
  const key = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    const p = pointer.current ?? IDLE;
    // Frame-rate independent easing — a fixed lerp factor drifts with refresh rate
    const k = 1 - Math.exp(-delta * 4);

    if (lean.current) {
      lean.current.position.x +=
        ((p.x - 0.5) * 0.28 - lean.current.position.x) * k;
      lean.current.position.y +=
        ((0.5 - p.y) * 0.18 - lean.current.position.y) * k;
    }

    if (key.current) {
      key.current.position.x += ((p.x - 0.5) * 9 - key.current.position.x) * k;
      key.current.position.y += ((0.5 - p.y) * 6 - key.current.position.y) * k;
      key.current.intensity += (2 + p.near * 5 - key.current.intensity) * k;
    }
  });

  return (
    <>
      <pointLight
        ref={key}
        position={[0, 0, 4]}
        color="#FFF1CE"
        distance={14}
      />
      <group ref={lean}>
        <PearlOrb radius={1} />
      </group>
    </>
  );
}

export function OrbScene({
  active,
  pointer,
}: {
  active: boolean;
  pointer: RefObject<FlowPointer>;
}) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 6.2], fov: 28 }}
      gl={{ antialias: true, alpha: true }}
      fallback={<OrbFallback />}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[-3.5, 4, 3]} intensity={1.9} />
      <directionalLight position={[3, 1, -2.5]} intensity={0.5} />
      <Reactive pointer={pointer} />
    </Canvas>
  );
}
