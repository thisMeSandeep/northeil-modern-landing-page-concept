"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PearlOrb } from "@/shared/PearlOrb";
import {
  CAM,
  CORE_R,
  NODES,
  RING_SCALES,
  RX,
  RY,
  SAT_R,
  SAT_SCALE,
} from "./nodes";


// Deterministic scatter — Math.random during render is impure and unstable across re-renders
function hash(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function ellipse(rx: number, ry: number, segments = 160) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * rx, Math.sin(a) * ry, 0));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

// Built imperatively so disposal is explicit and R3F's line/points JSX typing is sidestepped
function Rings() {
  const ref = useRef<THREE.Group>(null);

  const { spinning, fixed } = useMemo(() => {
    const spinning = new THREE.Group();
    const fixed = new THREE.Group();

    RING_SCALES.forEach((s, i) => {
      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color("#8C8F87"),
        transparent: true,
        opacity: 0.4 - i * 0.045,
      });
      const loop = new THREE.LineLoop(ellipse(RX * s, RY * s), mat);
      const outer = s >= 1;
      // The satellite ring stays unrotated so the spheres lie exactly on it
      loop.rotation.z = outer
        ? s === SAT_SCALE
          ? 0
          : (-6 * Math.PI) / 180
        : ((-14 + i * 6) * Math.PI) / 180;
      (outer ? fixed : spinning).add(loop);
    });

    const g = spinning;
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = hash(i) * Math.PI * 2;
      const s = 0.42 + hash(i + 97) * 0.78;
      pos[i * 3] = Math.cos(a) * RX * s;
      pos[i * 3 + 1] = Math.sin(a) * RY * s;
      pos[i * 3 + 2] = (hash(i + 211) - 0.5) * 0.35;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.add(
      new THREE.Points(
        pg,
        new THREE.PointsMaterial({
          color: new THREE.Color("#7E8279"),
          size: 0.032,
          transparent: true,
          opacity: 0.75,
          sizeAttenuation: true,
        }),
      ),
    );
    return { spinning, fixed };
  }, []);

  useEffect(
    () => () => {
      for (const g of [spinning, fixed]) {
        g.traverse((o) => {
          const m = o as THREE.Mesh;
          m.geometry?.dispose();
          const mat = m.material as THREE.Material | undefined;
          mat?.dispose();
        });
      }
    },
    [spinning, fixed],
  );

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.035;
  });

  return (
    <>
      <primitive object={spinning} ref={ref} />
      <primitive object={fixed} />
    </>
  );
}

function Satellites() {
  return (
    <>
      {NODES.map(({ title, tint, world }) => (
        <mesh key={title} position={world}>
          <sphereGeometry args={[SAT_R, 48, 48]} />
          <meshPhysicalMaterial
            color={tint}
            roughness={0.12}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>
      ))}
    </>
  );
}

export function OrbitScene({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, CAM.dist], fov: CAM.fov }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[-3, 3.5, 4]} intensity={2.1} />
      <directionalLight position={[3, -1, 2]} intensity={0.7} />
      <Rings />
      <PearlOrb radius={CORE_R} />
      <Satellites />
    </Canvas>
  );
}
