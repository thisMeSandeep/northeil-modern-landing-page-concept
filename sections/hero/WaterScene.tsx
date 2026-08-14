"use client";

import { useEffect, useMemo, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  RIPPLE_GAP,
  RIPPLE_LIFE,
  RIPPLE_SLOTS,
  SRC,
  TEX,
  WATER_FADE,
  WATER_TOP,
  WAVE_AMP,
} from "./water";

/** y is already flipped to UV convention: 0 at the bottom of the canvas */
export type Pointer = { x: number; y: number; moved: boolean };

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;

  uniform sampler2D uMap;
  uniform vec2  uCanvas;
  uniform vec2  uTex;
  uniform float uTime;
  uniform vec4  uRipples[${RIPPLE_SLOTS}];

  varying vec2 vUv;

  // Reproduces CSS \`object-cover object-left\` so the canvas can cross-fade onto the
  // <Image> underneath without anything shifting
  vec2 coverUv(vec2 p) {
    float ca = uCanvas.x / uCanvas.y;
    float ta = uTex.x / uTex.y;
    if (ca > ta) {
      p.y = (p.y - 0.5) * (ta / ca) + 0.5;
    } else {
      p.x *= ca / ta;
    }
    return p;
  }

  void main() {
    vec2 base = coverUv(vUv);

    float water = smoothstep(${WATER_TOP.toFixed(4)}, ${(WATER_TOP - WATER_FADE).toFixed(4)}, base.y);
    vec2 offset = vec2(0.0);

    // Reflections wobble mostly up and down; the sideways term is what stops it
    // reading as a row of identical stripes
    offset.y += sin(base.x * 46.0 + uTime * 0.55) * 0.55;
    offset.y += sin(base.x * 77.0 - uTime * 0.41 + base.y * 22.0) * 0.28;
    offset.x += sin(base.y * 96.0 - uTime * 0.72) * 0.22;
    offset *= ${WAVE_AMP.toFixed(5)} * water;

    float aspect = uCanvas.x / uCanvas.y;
    for (int i = 0; i < ${RIPPLE_SLOTS}; i++) {
      vec4 r = uRipples[i];
      float age = uTime - r.z;
      if (r.w <= 0.0 || age < 0.0 || age > ${RIPPLE_LIFE.toFixed(1)}) continue;

      // Measured in screen space, or the rings come out elliptical
      vec2 d = (vUv - r.xy) * vec2(aspect, 1.0);
      float dist = length(d);
      float env = exp(-age * 1.5) * exp(-dist * 7.0) * smoothstep(0.0, 0.06, age);
      float ring = sin(dist * 58.0 - age * 8.0);
      offset += normalize(d + vec2(1e-5)) * ring * env * r.w * ${(WAVE_AMP * 3.2).toFixed(5)} * water;
    }

    vec3 col = texture2D(uMap, base + offset).rgb;
    // Faces tilted toward the sky pick up a little more light
    col += vec3(0.04, 0.038, 0.032) * clamp(offset.y / ${WAVE_AMP.toFixed(5)}, -1.0, 1.0) * water;

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Built out here so the per-frame uniform writes are closure locals rather than
// mutations of a memoised value
function buildWater(anisotropy: number, onReady: () => void) {
  const texture = new THREE.TextureLoader().load(SRC, onReady);
  // NoColorSpace keeps this a straight blit: the stored sRGB bytes reach the
  // framebuffer untouched, so the canvas matches the <Image> exactly
  texture.colorSpace = THREE.NoColorSpace;
  texture.anisotropy = anisotropy;

  const ripples = Array.from(
    { length: RIPPLE_SLOTS },
    () => new THREE.Vector4(0, 0, -99, 0),
  );

  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uMap: { value: texture },
      uCanvas: { value: new THREE.Vector2(1, 1) },
      uTex: { value: new THREE.Vector2(TEX.w, TEX.h) },
      uTime: { value: 0 },
      uRipples: { value: ripples },
    },
  });

  const spawn = { x: 0, y: 0, at: -99, slot: 0 };

  function update(t: number, w: number, h: number, p: Pointer) {
    material.uniforms.uTime.value = t;
    material.uniforms.uCanvas.value.set(w, h);

    if (!p.moved) return;
    p.moved = false;

    const aspect = w / h;
    const moved = Math.hypot((p.x - spawn.x) * aspect, p.y - spawn.y);
    if (moved < RIPPLE_GAP.dist || t - spawn.at < RIPPLE_GAP.seconds) return;

    ripples[spawn.slot].set(p.x, p.y, t, Math.min(1, moved * 12));
    spawn.x = p.x;
    spawn.y = p.y;
    spawn.at = t;
    spawn.slot = (spawn.slot + 1) % RIPPLE_SLOTS;
  }

  function dispose() {
    material.dispose();
    texture.dispose();
  }

  return { material, update, dispose };
}

function Water({
  pointer,
  onReady,
}: {
  pointer: RefObject<Pointer>;
  onReady: () => void;
}) {
  const size = useThree((s) => s.size);
  const anisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy());

  const water = useMemo(
    () => buildWater(anisotropy, onReady),
    [anisotropy, onReady],
  );

  useEffect(() => () => water.dispose(), [water]);

  useFrame(({ clock }) =>
    water.update(clock.elapsedTime, size.width, size.height, pointer.current),
  );

  return (
    <mesh material={water.material}>
      <planeGeometry args={[size.width, size.height]} />
    </mesh>
  );
}

export function WaterScene({
  pointer,
  onReady,
}: {
  pointer: RefObject<Pointer>;
  onReady: () => void;
}) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 1], zoom: 1 }}
      dpr={[1, 2]}
      gl={{ antialias: false, alpha: false }}
    >
      <Water pointer={pointer} onReady={onReady} />
    </Canvas>
  );
}
