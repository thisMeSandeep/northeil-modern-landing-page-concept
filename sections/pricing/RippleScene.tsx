"use client";

import { useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PearlOrb } from "@/shared/PearlOrb";
import { CAM } from "@/shared/stageGeometry";
import {
  BEADS,
  CORE_POS,
  CORE_R,
  poolHeight,
  RING_COUNT,
  RIPPLE_R,
  ringAlpha,
  ringHeight,
  ringPhase,
  ringRadius,
  TILT,
} from "./ripple";

function hash(i: number) {
  const x = Math.sin(i * 45.164 + 23.14) * 43758.5453;
  return x - Math.floor(x);
}

function radialTexture(stops: [number, string][]) {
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

// A unit circle every ring shares — travelling outward is a scale, not new geometry
function unitCircle(segments = 200) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a), Math.sin(a), 0));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

const RING_TINT = new THREE.Color("#9E9B8D");
const GROUND = new THREE.Color("#F3EFEC");

function build() {
  const root = new THREE.Group();
  root.rotation.x = -TILT;

  const circle = unitCircle();
  const rings = Array.from({ length: RING_COUNT }, () => {
    const l = new THREE.LineLoop(
      circle,
      new THREE.LineBasicMaterial({
        color: RING_TINT,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    l.renderOrder = 1;
    root.add(l);
    return l;
  });

  // Specks ride a ring rather than sitting at a fixed radius, so they read as beads
  // strung on the thread. Their colour is lerped to the page as the ring dissolves —
  // PointsMaterial has one opacity for the whole cloud, so fading has to be per-vertex.
  const SPECKS = 44;
  const speckRing = new Int32Array(SPECKS);
  const speckAngle = new Float32Array(SPECKS);
  for (let i = 0; i < SPECKS; i++) {
    speckRing[i] = Math.floor(hash(i) * RING_COUNT);
    speckAngle[i] = hash(i + 300) * Math.PI * 2;
  }
  const speckGeo = new THREE.BufferGeometry();
  speckGeo.setAttribute(
    "position",
    new THREE.BufferAttribute(new Float32Array(SPECKS * 3), 3),
  );
  speckGeo.setAttribute(
    "color",
    new THREE.BufferAttribute(new Float32Array(SPECKS * 3), 3),
  );
  const speckPos = speckGeo.attributes.position.array as Float32Array;
  const speckCol = speckGeo.attributes.color.array as Float32Array;
  const speckPoints = new THREE.Points(
    speckGeo,
    new THREE.PointsMaterial({
      size: 0.018,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
      depthWrite: false,
    }),
  );
  speckPoints.renderOrder = 2;
  root.add(speckPoints);

  const glintMap = radialTexture([
    [0, "rgba(255,248,226,1)"],
    [0.4, "rgba(255,238,196,0.45)"],
    [1, "rgba(255,234,186,0)"],
  ]);
  const GLINTS = 14;
  const glintRing = new Int32Array(GLINTS);
  const glintAngle = new Float32Array(GLINTS);
  for (let i = 0; i < GLINTS; i++) {
    glintRing[i] = Math.floor(hash(i + 90) * RING_COUNT);
    glintAngle[i] = hash(i + 700) * Math.PI * 2;
  }
  const glintGeo = new THREE.BufferGeometry();
  glintGeo.setAttribute(
    "position",
    new THREE.BufferAttribute(new Float32Array(GLINTS * 3), 3),
  );
  glintGeo.setAttribute(
    "color",
    new THREE.BufferAttribute(new Float32Array(GLINTS * 3), 3),
  );
  const glintPos = glintGeo.attributes.position.array as Float32Array;
  const glintCol = glintGeo.attributes.color.array as Float32Array;
  const glintPoints = new THREE.Points(
    glintGeo,
    new THREE.PointsMaterial({
      map: glintMap,
      size: 0.13,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  glintPoints.renderOrder = 3;
  root.add(glintPoints);

  // Warm pool of light where the pearl meets the water — with no surface left to
  // shade, this is what still sells the contact
  const causticMap = radialTexture([
    [0, "rgba(255,244,214,0.65)"],
    [0.45, "rgba(255,234,186,0.22)"],
    [1, "rgba(255,230,178,0)"],
  ]);
  const caustic = new THREE.Mesh(
    new THREE.PlaneGeometry(CORE_R * 4.4, CORE_R * 4.4),
    new THREE.MeshBasicMaterial({
      map: causticMap,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      toneMapped: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  caustic.position.z = 0.012;
  caustic.renderOrder = 0;
  root.add(caustic);

  const beadGeo = new THREE.SphereGeometry(1, 32, 32);
  const beads = BEADS.map((b) => {
    const m = new THREE.Mesh(
      beadGeo,
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(b.tint),
        roughness: 0.12,
        metalness: 0.04,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
      }),
    );
    m.scale.setScalar(b.r);
    root.add(m);
    return m;
  });

  const stemCount = BEADS.filter((b) => b.stem).length;
  const stemGeo = new THREE.BufferGeometry();
  stemGeo.setAttribute(
    "position",
    new THREE.BufferAttribute(new Float32Array(stemCount * 6), 3),
  );
  const stemPos = stemGeo.attributes.position.array as Float32Array;
  const stems = new THREE.LineSegments(
    stemGeo,
    new THREE.LineBasicMaterial({
      color: new THREE.Color("#8B9083"),
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    }),
  );
  stems.renderOrder = 2;
  root.add(stems);

  const tmp = new THREE.Color();

  function update(t: number) {
    const radius: number[] = [];
    const height: number[] = [];
    const alpha: number[] = [];

    for (let i = 0; i < RING_COUNT; i++) {
      const p = ringPhase(i, t);
      const r = ringRadius(p);
      const h = ringHeight(p);
      const a = ringAlpha(p);
      radius.push(r);
      height.push(h);
      alpha.push(a);

      rings[i].scale.set(r, r, 1);
      rings[i].position.z = h;
      (rings[i].material as THREE.LineBasicMaterial).opacity = a * 0.5;
    }

    for (let i = 0; i < SPECKS; i++) {
      const k = speckRing[i];
      speckPos[i * 3] = Math.cos(speckAngle[i]) * radius[k];
      speckPos[i * 3 + 1] = Math.sin(speckAngle[i]) * radius[k];
      speckPos[i * 3 + 2] = height[k] + 0.004;
      tmp.copy(GROUND).lerp(RING_TINT, alpha[k]);
      speckCol[i * 3] = tmp.r;
      speckCol[i * 3 + 1] = tmp.g;
      speckCol[i * 3 + 2] = tmp.b;
    }
    speckGeo.attributes.position.needsUpdate = true;
    speckGeo.attributes.color.needsUpdate = true;

    for (let i = 0; i < GLINTS; i++) {
      const k = glintRing[i];
      glintPos[i * 3] = Math.cos(glintAngle[i]) * radius[k];
      glintPos[i * 3 + 1] = Math.sin(glintAngle[i]) * radius[k];
      glintPos[i * 3 + 2] = height[k] + 0.008;
      const a = alpha[k];
      glintCol[i * 3] = a;
      glintCol[i * 3 + 1] = a * 0.95;
      glintCol[i * 3 + 2] = a * 0.82;
    }
    glintGeo.attributes.position.needsUpdate = true;
    glintGeo.attributes.color.needsUpdate = true;

    let s = 0;
    for (let i = 0; i < BEADS.length; i++) {
      const b = BEADS[i];
      const r = RIPPLE_R * b.rFrac;
      const a = (b.deg * Math.PI) / 180 + t * 0.024;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      const z = poolHeight(r, t);
      beads[i].position.set(x, y, z + b.r * 0.86 + (b.stem ?? 0));

      if (b.stem) {
        stemPos[s++] = x;
        stemPos[s++] = y;
        stemPos[s++] = z;
        stemPos[s++] = x;
        stemPos[s++] = y;
        stemPos[s++] = z + b.stem;
      }
    }
    stemGeo.attributes.position.needsUpdate = true;
  }

  function dispose() {
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
    glintMap.dispose();
    causticMap.dispose();
  }

  update(0);
  return { root, update, dispose };
}

function Pool() {
  // build() keeps its buffers as closure locals and hands back update(), so the
  // per-frame writes stay out of the component where they'd count as mutation
  const pool = useMemo(() => build(), []);

  useEffect(() => () => pool.dispose(), [pool]);

  useFrame(({ clock }) => pool.update(clock.elapsedTime));

  return <primitive object={pool.root} />;
}

export function RippleScene({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, CAM.dist], fov: CAM.fov }}
      gl={{ antialias: true, alpha: true }}
    >
      <hemisphereLight args={["#FFF9EC", "#93A093", 1.35]} />
      <directionalLight
        position={[-3.4, 3.2, 4.2]}
        intensity={1.7}
        color="#FFF7E6"
      />
      <directionalLight
        position={[3.2, -1.2, 1.6]}
        intensity={0.35}
        color="#BDC6B8"
      />
      <Pool />
      <group position={CORE_POS}>
        <PearlOrb radius={CORE_R} />
      </group>
    </Canvas>
  );
}
