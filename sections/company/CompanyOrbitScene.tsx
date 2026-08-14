"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PearlOrb } from "@/shared/PearlOrb";
import { pctToWorld } from "@/shared/stageGeometry";
import {
  BANDS,
  BOWL_ROLL,
  BOWL_TILT,
  CAM,
  CORE_POS,
  CORE_R,
  PEARLS,
  WIRES,
} from "./callouts";

function hash(i: number) {
  const x = Math.sin(i * 78.233 + 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

// Rings live in the XZ plane so a group's rotation.x reads straight off as the
// ellipse's projected ratio — the same convention callouts.ts projects with.
function ringXZ(r: number, segments = 200) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

// Stands in for the bloom the mockup gets from its renderer; postprocessing would
// cost a second render target for one section
function softSprite(stops: [number, string][]) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function disposeTree(root: THREE.Object3D) {
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    m.geometry?.dispose();
    const mat = m.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
    else mat?.dispose();
  });
}

function Vortex() {
  const discs = useMemo(
    () =>
      BANDS.map((b, i) => {
        const g = new THREE.Group();
        const ox = Math.cos(b.offsetAngle) * b.offset;
        const oz = Math.sin(b.offsetAngle) * b.offset;

        // depthWrite off lets the ribbons accumulate where they overlap, which is
        // what makes the throat read denser than the rim
        const ribbon = new THREE.Mesh(
          new THREE.CylinderGeometry(b.outer, b.inner, b.rise, 128, 1, true),
          new THREE.MeshPhysicalMaterial({
            color: new THREE.Color("#F2ECE0"),
            roughness: 0.22,
            metalness: 0,
            clearcoat: 0.9,
            clearcoatRoughness: 0.12,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.4 - i * 0.022,
            depthWrite: false,
          }),
        );
        ribbon.position.set(ox, b.base + b.rise / 2, oz);
        g.add(ribbon);

        const rim = new THREE.LineLoop(
          ringXZ(b.outer),
          new THREE.LineBasicMaterial({
            color: new THREE.Color("#FFF3D6"),
            transparent: true,
            opacity: 0.5 - i * 0.035,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        );
        rim.position.set(ox, b.base + b.rise, oz);
        g.add(rim);

        return g;
      }),
    [],
  );

  // Held through a ref because the memoised groups themselves are off-limits to mutation
  const live = useRef<(THREE.Group | null)[]>([]);

  useEffect(() => () => discs.forEach(disposeTree), [discs]);

  useFrame((_, delta) => {
    for (let i = 0; i < live.current.length; i++) {
      const g = live.current[i];
      if (g) g.rotation.y += delta * BANDS[i].spin;
    }
  });

  return (
    <group rotation-z={BOWL_ROLL}>
      <group rotation-x={BOWL_TILT}>
        {discs.map((d, i) => (
          <primitive
            key={BANDS[i].outer}
            object={d}
            ref={(el: THREE.Group | null) => {
              live.current[i] = el;
            }}
          />
        ))}
      </group>
    </group>
  );
}

function Cage() {
  const glowMap = useMemo(
    () =>
      softSprite([
        [0, "rgba(255,247,222,1)"],
        [0.45, "rgba(255,236,190,0.5)"],
        [1, "rgba(255,232,180,0)"],
      ]),
    [],
  );

  const wires = useMemo(
    () =>
      WIRES.map((w, wi) => {
        const R = pctToWorld(w.radiusPct);

        const line = new THREE.LineLoop(
          ringXZ(R),
          new THREE.LineBasicMaterial({
            color: new THREE.Color("#8A9084"),
            transparent: true,
            opacity: 0.5,
            depthWrite: false,
          }),
        );

        const spin = new THREE.Group();

        // Fine specks strung along the wire, like the mockup's beaded threads
        const count = 34;
        const dots = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          const a = ((i + hash(wi * 40 + i) * 0.6) / count) * Math.PI * 2;
          const r = R * (1 + (hash(wi * 71 + i) - 0.5) * 0.006);
          dots[i * 3] = Math.cos(a) * r;
          dots[i * 3 + 1] = 0;
          dots[i * 3 + 2] = Math.sin(a) * r;
        }
        const dotGeo = new THREE.BufferGeometry();
        dotGeo.setAttribute("position", new THREE.BufferAttribute(dots, 3));
        spin.add(
          new THREE.Points(
            dotGeo,
            new THREE.PointsMaterial({
              color: new THREE.Color("#6F7669"),
              size: 0.019,
              transparent: true,
              opacity: 0.8,
              sizeAttenuation: true,
              depthWrite: false,
            }),
          ),
        );

        const glows = new Float32Array(3 * 3);
        for (let i = 0; i < 3; i++) {
          const a = (hash(wi * 17 + i * 5) + i / 3) * Math.PI * 2;
          glows[i * 3] = Math.cos(a) * R;
          glows[i * 3 + 1] = 0;
          glows[i * 3 + 2] = Math.sin(a) * R;
        }
        const glowGeo = new THREE.BufferGeometry();
        glowGeo.setAttribute("position", new THREE.BufferAttribute(glows, 3));
        spin.add(
          new THREE.Points(
            glowGeo,
            new THREE.PointsMaterial({
              map: glowMap,
              color: new THREE.Color("#FFF0CC"),
              size: 0.19,
              transparent: true,
              opacity: 0.85,
              sizeAttenuation: true,
              depthWrite: false,
              blending: THREE.AdditiveBlending,
            }),
          ),
        );

        const pearlGeo = new THREE.SphereGeometry(1, 28, 28);
        for (const p of PEARLS.filter((p) => p.wire === wi)) {
          const a = (p.deg * Math.PI) / 180;
          const m = new THREE.Mesh(
            pearlGeo,
            new THREE.MeshPhysicalMaterial({
              color: new THREE.Color(p.tint),
              roughness: 0.14,
              metalness: 0.04,
              clearcoat: 1,
              clearcoatRoughness: 0.05,
            }),
          );
          m.position.set(Math.cos(a) * R, 0, Math.sin(a) * R);
          m.scale.setScalar(p.r);
          spin.add(m);
        }

        return { line, spin };
      }),
    [glowMap],
  );

  useEffect(
    () => () => {
      for (const w of wires) {
        disposeTree(w.line);
        disposeTree(w.spin);
      }
      glowMap.dispose();
    },
    [wires, glowMap],
  );

  const live = useRef<(THREE.Group | null)[]>([]);

  useFrame((_, delta) => {
    for (let i = 0; i < live.current.length; i++) {
      const g = live.current[i];
      if (g) g.rotation.y += delta * WIRES[i].spin;
    }
  });

  return (
    <>
      {wires.map((w, i) => (
        <group key={WIRES[i].radiusPct} rotation-z={WIRES[i].roll}>
          <group rotation-x={Math.asin(WIRES[i].tilt)}>
            <primitive object={w.line} />
            <primitive
              object={w.spin}
              ref={(el: THREE.Group | null) => {
                live.current[i] = el;
              }}
            />
          </group>
        </group>
      ))}
    </>
  );
}

function Bloom() {
  const { wide, throat } = useMemo(
    () => ({
      wide: softSprite([
        [0, "rgba(255,247,226,0.85)"],
        [0.4, "rgba(250,240,216,0.34)"],
        [1, "rgba(246,236,208,0)"],
      ]),
      throat: softSprite([
        [0, "rgba(255,244,212,0.95)"],
        [0.5, "rgba(255,236,186,0.35)"],
        [1, "rgba(255,232,178,0)"],
      ]),
    }),
    [],
  );

  useEffect(
    () => () => {
      wide.dispose();
      throat.dispose();
    },
    [wide, throat],
  );

  return (
    <>
      <mesh position={[0, 0.04, -0.55]} renderOrder={-2}>
        <planeGeometry args={[3, 3]} />
        <meshBasicMaterial
          map={wide}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      {/* Fringes out around the opaque pearl, so the throat reads lit from within */}
      <mesh position={[CORE_POS[0], CORE_POS[1], CORE_POS[2] - 0.02]}>
        <planeGeometry args={[1.5, 1.5]} />
        <meshBasicMaterial
          map={throat}
          transparent
          opacity={0.55}
          depthWrite={false}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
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
      <hemisphereLight args={["#FFF6E2", "#7C8A7D", 1.15]} />
      <directionalLight
        position={[-3.2, 3.6, 3.4]}
        intensity={2.3}
        color="#FFF4DC"
      />
      <directionalLight
        position={[2.6, -1.4, 1.2]}
        intensity={0.55}
        color="#A9B5A6"
      />
      <Bloom />
      <Vortex />
      <Cage />
      <group position={CORE_POS}>
        <PearlOrb radius={CORE_R} />
      </group>
    </Canvas>
  );
}
