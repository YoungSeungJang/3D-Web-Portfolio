import PadBody from "./PadBody";

const NeonPad = ({
  position,
  active = false,
}: {
  position: [number, number, number];
  active?: boolean;
}) => {
  const glow = active ? 4 : 1.5;

  return (
    <group position={position as [number, number, number]}>
      {/* bottom base */}
      {/* <mesh receiveShadow castShadow>
        <boxGeometry args={[2.2, 0.18, 2.2]} />
        <meshPhysicalMaterial
          color="#111111"
          roughness={0.7}
          metalness={0.6}
          clearcoat={0.3}
          clearcoatRoughness={0.4}
        />
      </mesh> */}
      <PadBody />

      {/* top acrylic */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1.9, 0.05, 1.9]} />
        <meshPhysicalMaterial
          color="#0f172a"
          roughness={0.15}
          transmission={0.65}
          thickness={0.5}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* neon strip */}
      <mesh position={[0, 0.11, 0]}>
        <boxGeometry args={[1.75, 0.01, 1.75]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={glow}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
};

export default NeonPad;
