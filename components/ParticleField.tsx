"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, Suspense } from "react";
import * as THREE from "three";

/**
 * ParticleField
 * -------------
 * A GPU point cloud of a few thousand particles arranged on a flowing wave
 * surface. A custom shader animates each point's height with layered sine
 * fields (a "neural wave"), sizes them by depth, and tints them purple→cyan.
 * The `scroll` prop (0..1) morphs the wave amplitude & camera so the field
 * "shifts as the user scrolls".
 */

const COUNT = 90; // grid resolution → COUNT * COUNT points

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uSize;
  attribute float aRand;
  varying float vElevation;
  varying float vRand;

  void main() {
    vRand = aRand;
    vec3 pos = position;

    float t = uTime * 0.6;
    // layered travelling waves
    float e = sin(pos.x * 0.6 + t) * 0.5;
    e += sin(pos.z * 0.5 - t * 1.2) * 0.5;
    e += sin((pos.x + pos.z) * 0.35 + t * 0.7) * 0.4;
    e *= (0.6 + uScroll * 1.4); // scroll amplifies the wave

    pos.y += e;
    vElevation = e;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = uSize * (1.0 + aRand) * (18.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vElevation;
  varying float vRand;

  void main() {
    // round soft points
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, d);

    float mixv = clamp(vElevation * 0.5 + 0.5, 0.0, 1.0);
    vec3 color = mix(uColorA, uColorB, mixv);
    color += vRand * 0.15;

    gl_FragColor = vec4(color, alpha * (0.5 + mixv * 0.5));
  }
`;

function Points({ scroll }: { scroll: React.MutableRefObject<number> }) {
  const matRef = useRef<THREE.ShaderMaterial>(null!);
  const pointsRef = useRef<THREE.Points>(null!);

  const { positions, rands } = useMemo(() => {
    const positions = new Float32Array(COUNT * COUNT * 3);
    const rands = new Float32Array(COUNT * COUNT);
    const spread = 22;
    let i = 0;
    for (let x = 0; x < COUNT; x++) {
      for (let z = 0; z < COUNT; z++) {
        positions[i * 3] = (x / COUNT - 0.5) * spread;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = (z / COUNT - 0.5) * spread;
        rands[i] = Math.sin(x * 12.9898 + z * 78.233) * 0.5 + 0.5;
        i++;
      }
    }
    return { positions, rands };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uSize: { value: 2.4 },
      uColorA: { value: new THREE.Color("#7a00ff") },
      uColorB: { value: new THREE.Color("#00e5ff") },
    }),
    []
  );

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      // smooth toward the latest scroll value
      matRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uScroll.value,
        scroll.current,
        0.05
      );
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
    }
  });

  return (
    <points ref={pointsRef} rotation={[-Math.PI / 3.1, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aRand"
          count={rands.length}
          array={rands}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleField({
  scroll,
}: {
  scroll: React.MutableRefObject<number>;
}) {
  return (
    <Canvas
      camera={{ position: [0, 6, 12], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <Points scroll={scroll} />
      </Suspense>
    </Canvas>
  );
}
