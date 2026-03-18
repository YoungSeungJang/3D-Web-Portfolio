import { Points, PointMaterial } from "@react-three/drei";
import { useState } from "react";

const BackgroundParticles = () => {
  const [positions] = useState(() => {
    const arr = new Float32Array(80 * 3);

    for (let i = 0; i < 80; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 20; // x
      arr[i * 3 + 1] = Math.random() * 8 + 2; // y: 바닥보다 위쪽만
      arr[i * 3 + 2] = -8 - Math.random() * 12; // z: 씬 뒤쪽만
    }

    return arr;
  });

  return (
    <Points positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#7dd3fc"
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.08}
      />
    </Points>
  );
};

export default BackgroundParticles;
