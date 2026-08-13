"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PearlOrb } from "@/shared/PearlOrb";
import { CAM } from "@/shared/stageGeometry";
import { CORE_LIFT, CORE_R, RING_RADII, TILT_COS } from "./ripple";

const TILT = Math.acos(TILT_COS);

function hash(i: number) {
  const x = Math.sin(i * 45.164 + 23.14) * 43758.5453;
  return x - Math.floor(x);
}

function circle(r: number, segments = 200) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

function Ripples() {
  const spin = useRef<THREE.Group>(null);

  const { rings, beads } = useMemo(() => {
    const rings = new THREE.Group();
    RING_RADII.forEach((r, i) => {
      rings.add(
        new THREE.LineLoop(
          circle(r),
          new THREE.LineBasicMaterial({
            color: new THREE.Color("#B0A78F"),
            transparent: true,
            opacity: 0.5 - i * 0.028,
          }),
        ),
      );
    });

    const beads = new THREE.Group();
    const geo = new THREE.SphereGeometry(1, 24, 24);
    const tints = ["#2F4034", "#EFE6CC", "#4A5A4C", "#F3ECD8"];
    for (let i = 0; i < 11; i++) {
      const r = RING_RADII[3 + (i % (RING_RADII.length - 3))];
      const a = hash(i) * Math.PI * 2;
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(tints[i % tints.length]),
          roughness: 0.1,
          clearcoat: 1,
          clearcoatRoughness: 0.04,
        }),
      );
      m.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
      m.scale.setScalar(0.03 + hash(i + 53) * 0.028);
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
    if (spin.current) spin.current.rotation.z += delta * 0.05;
  });

  return (
    <group rotation={[TILT, 0, 0]}>
      <primitive object={rings} />
      <group ref={spin}>
        <primitive object={beads} />
      </group>
    </group>
  );
}

export function RippleScene({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, CAM.dist], fov: CAM.fov }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[-3, 3.5, 4]} intensity={2.2} />
      <directionalLight position={[3, -1, 2]} intensity={0.6} />
      <Ripples />
      <group position={[0, CORE_LIFT, 0]}>
        <PearlOrb radius={CORE_R} />
      </group>
    </Canvas>
  );
}
