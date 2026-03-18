import { Points, PointMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";

const MAIN_COUNT = 120;
const SUB_COUNT = 30;

const SparkleParticles = () => {
  const mainRef = useRef<THREE.Points>(null);
  const subRef = useRef<THREE.Points>(null);

  const [mainPositions] = useState(() => {
    const arr = new Float32Array(MAIN_COUNT * 3);

    for (let i = 0; i < MAIN_COUNT; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 14; // 좌우
      arr[i * 3 + 1] = Math.random() * 6 + 1.5; // 바닥보다 위
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2; // 너무 멀지 않게
    }

    return arr;
  });

  const [subPositions] = useState(() => {
    const arr = new Float32Array(SUB_COUNT * 3);

    for (let i = 0; i < SUB_COUNT; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = Math.random() * 5 + 2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }

    return arr;
  });

  const [mainPhases] = useState(() => {
    const arr = new Float32Array(MAIN_COUNT);
    for (let i = 0; i < MAIN_COUNT; i++) {
      arr[i] = Math.random() * Math.PI * 2;
    }
    return arr;
  });

  const [subPhases] = useState(() => {
    const arr = new Float32Array(SUB_COUNT);
    for (let i = 0; i < SUB_COUNT; i++) {
      arr[i] = Math.random() * Math.PI * 2;
    }
    return arr;
  });

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (mainRef.current) {
      const geometry = mainRef.current.geometry;
      const pos = geometry.attributes.position as THREE.BufferAttribute;

      for (let i = 0; i < MAIN_COUNT; i++) {
        const baseY = mainPositions[i * 3 + 1];
        pos.array[i * 3 + 1] = baseY + Math.sin(t * 0.8 + mainPhases[i]) * 0.04;
      }

      pos.needsUpdate = true;

      const material = mainRef.current.material as THREE.PointsMaterial;
      material.opacity = 0.28 + Math.sin(t * 2.0) * 0.04;
    }

    if (subRef.current) {
      const geometry = subRef.current.geometry;
      const pos = geometry.attributes.position as THREE.BufferAttribute;

      for (let i = 0; i < SUB_COUNT; i++) {
        const baseY = subPositions[i * 3 + 1];
        pos.array[i * 3 + 1] = baseY + Math.sin(t * 1.1 + subPhases[i]) * 0.05;
      }

      pos.needsUpdate = true;

      const material = subRef.current.material as THREE.PointsMaterial;
      material.opacity = 0.14 + Math.sin(t * 2.4) * 0.03;
    }
  });

  return (
    <group>
      <Points
        ref={mainRef}
        positions={mainPositions}
        stride={3}
        frustumCulled={false}
      >
        <PointMaterial
          transparent
          color="#7dd3fc"
          size={0.08}
          sizeAttenuation
          depthWrite={false}
          opacity={0.28}
        />
      </Points>

      <Points
        ref={subRef}
        positions={subPositions}
        stride={3}
        frustumCulled={false}
      >
        <PointMaterial
          transparent
          color="#e0f2fe"
          size={0.14}
          sizeAttenuation
          depthWrite={false}
          opacity={0.14}
        />
      </Points>
    </group>
  );
};

export default SparkleParticles;
