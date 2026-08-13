"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PearlOrb } from "@/shared/PearlOrb";
import { CAM, CORE_R, RING_RADII, TILT_COS } from "./callouts";

const TILT = Math.acos(TILT_COS);

function hash(i: number) {
  const x = Math.sin(i * 78.233 + 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function circle(r: number, segments = 192) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

// Rings are true circles on a tilted plane, so perspective does the ellipse for us.
// Spinning that plane about its own axis leaves the rings identical while the beads orbit.
function Disc() {
  const spin = useRef<THREE.Group>(null);

  const { rings, beads } = useMemo(() => {
    const rings = new THREE.Group();
    RING_RADII.forEach((r, i) => {
      rings.add(
        new THREE.LineLoop(
          circle(r),
          new THREE.LineBasicMaterial({
            color: new THREE.Color("#9A9689"),
            transparent: true,
            opacity: 0.5 - i * 0.045,
          }),
        ),
      );
    });

    const beads = new THREE.Group();
    const geo = new THREE.SphereGeometry(1, 20, 20);
    const tints = ["#4A5A4C", "#C8BA95", "#8E9B8F", "#E4DAC0"];
    for (let i = 0; i < 14; i++) {
      const r = RING_RADII[i % RING_RADII.length];
      const a = hash(i) * Math.PI * 2;
      const s = 0.026 + hash(i + 31) * 0.03;
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(tints[i % tints.length]),
          roughness: 0.15,
          clearcoat: 1,
          clearcoatRoughness: 0.06,
        }),
      );
      m.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
      m.scale.setScalar(s);
      beads.add(m);
    }
    return { rings, beads };
  }, []);

  useEffect(
    () => () => {
      for (const g of [rings, beads]) {
        g.traverse((o) => {
          const m = o as THREE.Mesh;
          m.geometry?.dispose();
          (m.material as THREE.Material | undefined)?.dispose();
        });
      }
    },
    [rings, beads],
  );

  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.z += delta * 0.06;
  });

  return (
    <group rotation={[TILT, 0, -0.18]}>
      <primitive object={rings} />
      <group ref={spin}>
        <primitive object={beads} />
      </group>
    </group>
  );
}

export function CompanyOrbitScene({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, CAM.dist], fov: CAM.fov }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[-3, 3.5, 4]} intensity={2.1} />
      <directionalLight position={[3, -1, 2]} intensity={0.6} />
      <Disc />
      <PearlOrb radius={CORE_R} />
    </Canvas>
  );
}
