import { Points, PointMaterial } from "@react-three/drei";
import { useMemo } from "react";

const BackgroundParticles = () => {
  const positions = useMemo(() => {
    const arr = new Float32Array(120 * 3);

    for (let i = 0; i < 120; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 30; // x
      arr[i * 3 + 1] = Math.random() * 12 - 2; // y
      arr[i * 3 + 2] = (Math.random() - 0.5) * 30; // z
    }

    return arr;
  }, []);

  return (
    <Points positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#7dd3fc"
        size={0.04}
        sizeAttenuation
        depthWrite={false}
        opacity={0.18}
      />
    </Points>
  );
};

export default BackgroundParticles;
