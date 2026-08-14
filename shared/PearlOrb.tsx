"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import * as THREE from "three";

// Explicit width/height: without them the SVG has no intrinsic size and the texture loads empty
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#141510"/><circle cx="13.2" cy="13.2" r="8.9" fill="#F4ECD4"/><path d="M2.6 22.8Q8.5 26.5 13.2 21.2Q16.8 16.6 20.4 19.6Q25 23.4 30.4 20.6A15 15 0 0 1 2.6 22.8Z" fill="#141510"/></svg>`;

export function PearlOrb({ radius = 1 }: { radius?: number }) {
  const group = useRef<THREE.Group>(null);
  const glow = useRef<THREE.PointLight>(null);

  const texture = useMemo(() => {
    const t = new THREE.TextureLoader().load(
      `data:image/svg+xml;utf8,${encodeURIComponent(LOGO_SVG)}`,
    );
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (group.current)
      group.current.position.y = Math.sin(t * 0.65) * 0.05 * radius;
    // Breathing inner light is what sells it as lit from within rather than shaded
    if (glow.current) glow.current.intensity = 1.6 + Math.sin(t * 1.05) * 0.5;
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshPhysicalMaterial
          color="#F7EFD6"
          roughness={0.16}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.05}
          sheen={1}
          sheenColor={new THREE.Color("#FFF8E4")}
          sheenRoughness={0.3}
          emissive={new THREE.Color("#E3D2A0")}
          emissiveIntensity={0.12}
        />
      </mesh>

      <pointLight
        ref={glow}
        position={[radius * 0.6, radius * 0.5, radius * 1.6]}
        color="#FFE9B4"
        intensity={1.6}
        distance={radius * 6}
        decay={2}
      />

      {/* Sits just proud of the front pole so it reads over the opaque sphere */}
      <Billboard position={[0, 0, radius * 1.01]}>
        <mesh>
          <circleGeometry args={[radius * 0.52, 64]} />
          <meshBasicMaterial map={texture} transparent toneMapped={false} />
        </mesh>
      </Billboard>
    </group>
  );
}
