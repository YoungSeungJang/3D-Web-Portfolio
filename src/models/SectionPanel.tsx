import { Text } from "@react-three/drei";
import { useState } from "react";

type SectionPanelProps = {
  label: string;
  position: [number, number, number];
  active?: boolean;
  onClick?: () => void;
};

const SectionPanel = ({
  label,
  position,
  active = false,
  onClick,
}: SectionPanelProps) => {
  const [hovered, setHovered] = useState(false);

  const glow = active ? 4 : hovered ? 2.2 : 0.9;
  const lineColor = active ? "#67e8f9" : hovered ? "#38bdf8" : "#22d3ee";

  return (
    <group
      position={position}
      onClick={onClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.2, 2.2]} />
        <meshPhysicalMaterial
          color="#0f141a"
          roughness={0.75}
          metalness={0.45}
          clearcoat={0.08}
          clearcoatRoughness={0.4}
        />
      </mesh>

      {/* top panel */}
      <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.95, 0.05, 1.95]} />
        <meshPhysicalMaterial
          color="#18212b"
          roughness={0.18}
          metalness={0.2}
          clearcoat={0.45}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* neon border */}
      <mesh position={[0, 0.101, -0.9]}>
        <boxGeometry args={[1.78, 0.01, 0.04]} />
        <meshStandardMaterial
          color={lineColor}
          emissive={lineColor}
          emissiveIntensity={glow}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, 0.101, 0.9]}>
        <boxGeometry args={[1.78, 0.01, 0.04]} />
        <meshStandardMaterial
          color={lineColor}
          emissive={lineColor}
          emissiveIntensity={glow}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[-0.9, 0.101, 0]}>
        <boxGeometry args={[0.04, 0.01, 1.78]} />
        <meshStandardMaterial
          color={lineColor}
          emissive={lineColor}
          emissiveIntensity={glow}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0.9, 0.101, 0]}>
        <boxGeometry args={[0.04, 0.01, 1.78]} />
        <meshStandardMaterial
          color={lineColor}
          emissive={lineColor}
          emissiveIntensity={glow}
          toneMapped={false}
        />
      </mesh>

      <Text
        position={[0, 0.16, 0]}
        fontSize={0.22}
        color={active ? "#e0f2fe" : "#cbd5e1"}
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
};

export default SectionPanel;
