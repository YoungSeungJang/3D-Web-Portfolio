import { useTexture } from "@react-three/drei";

const FloorBase = () => {
  return (
    <group position={[0, -0.11, 0]}>
      {/* 하부 베이스 */}
      <mesh receiveShadow>
        <boxGeometry args={[18, 0.22, 18]} />
        <meshPhysicalMaterial
          color="#0b0f14"
          roughness={0.72}
          metalness={0.55}
          clearcoat={0.08}
          clearcoatRoughness={0.45}
        />
      </mesh>

      {/* 상부 패널 */}
      <mesh position={[0, 0.045, 0]} receiveShadow>
        <boxGeometry args={[17.6, 0.04, 17.6]} />
        <meshPhysicalMaterial
          color="#161b22"
          roughness={0.32}
          metalness={0.38}
          clearcoat={0.22}
          clearcoatRoughness={0.18}
        />
      </mesh>
    </group>
  );
};

export default FloorBase;
