import { Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";

type SectionPanelProps = {
  label: string;
  position: [number, number, number];
  active?: boolean;
  onClick?: () => void;
};

const CORNER_POSITIONS: [number, number][] = [
  [-1.05, -1.05],
  [-1.05, 1.05],
  [1.05, -1.05],
  [1.05, 1.05],
];

const SectionPanel = ({
  label,
  position,
  active = false,
  onClick,
}: SectionPanelProps) => {
  const [hovered, setHovered] = useState(false);

  const underGlowRef = useRef<THREE.MeshStandardMaterial>(null);
  const edgeFrontRef = useRef<THREE.MeshStandardMaterial>(null);
  const edgeBackRef = useRef<THREE.MeshStandardMaterial>(null);
  const edgeLeftRef = useRef<THREE.MeshStandardMaterial>(null);
  const edgeRightRef = useRef<THREE.MeshStandardMaterial>(null);
  const innerGlowRef = useRef<THREE.MeshStandardMaterial>(null);
  const cornerMatsRef = useRef<(THREE.MeshStandardMaterial | null)[]>([
    null,
    null,
    null,
    null,
  ]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    let pulse: number;
    if (active) {
      pulse = 2.0 + Math.abs(Math.sin(t * 5)) * 6.0;
    } else if (hovered) {
      pulse = 1.0 + Math.abs(Math.sin(t * 3)) * 4.0;
    } else {
      pulse = 0.3 + Math.abs(Math.sin(t * 1.5)) * 2.2;
    }

    const glowColor = active ? "#a5f3fc" : hovered ? "#67e8f9" : "#22d3ee";

    const edgeMats = [
      { ref: underGlowRef, mul: 0.3 },
      { ref: edgeFrontRef, mul: 1 },
      { ref: edgeBackRef, mul: 1 },
      { ref: edgeLeftRef, mul: 1 },
      { ref: edgeRightRef, mul: 1 },
      { ref: innerGlowRef, mul: 0.25 },
    ];
    for (const { ref, mul } of edgeMats) {
      if (ref.current) {
        ref.current.color.set(glowColor);
        ref.current.emissive.set(glowColor);
        ref.current.emissiveIntensity = pulse * mul;
      }
    }
    for (const mat of cornerMatsRef.current) {
      if (mat) {
        mat.color.set(glowColor);
        mat.emissive.set(glowColor);
        mat.emissiveIntensity = pulse * 1.4;
      }
    }
  });

  const initialColor = active ? "#a5f3fc" : "#22d3ee";

  return (
    <group
      position={position}
      onClick={onClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* under-glow */}
      <mesh position={[0, -0.11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.8, 2.8]} />
        <meshStandardMaterial
          ref={underGlowRef}
          color={initialColor}
          emissive={initialColor}
          emissiveIntensity={0.24}
          transparent
          opacity={0.08}
          toneMapped={false}
        />
      </mesh>

      {/* base platform */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.2, 2.3]} />
        <meshPhysicalMaterial
          color="#0a0f15"
          roughness={0.55}
          metalness={0.7}
          clearcoat={0.15}
          clearcoatRoughness={0.3}
        />
      </mesh>

      {/* glass top */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.04, 2.0]} />
        <meshPhysicalMaterial
          color="#1a2535"
          roughness={0.05}
          metalness={0.1}
          clearcoat={0.9}
          clearcoatRoughness={0.05}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* neon edge strips — 4 sides */}
      <mesh position={[0, 0.12, -1.05]}>
        <boxGeometry args={[2.1, 0.08, 0.05]} />
        <meshStandardMaterial
          ref={edgeFrontRef}
          color={initialColor}
          emissive={initialColor}
          emissiveIntensity={0.8}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 0.12, 1.05]}>
        <boxGeometry args={[2.1, 0.08, 0.05]} />
        <meshStandardMaterial
          ref={edgeBackRef}
          color={initialColor}
          emissive={initialColor}
          emissiveIntensity={0.8}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[-1.05, 0.12, 0]}>
        <boxGeometry args={[0.05, 0.08, 2.1]} />
        <meshStandardMaterial
          ref={edgeLeftRef}
          color={initialColor}
          emissive={initialColor}
          emissiveIntensity={0.8}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[1.05, 0.12, 0]}>
        <boxGeometry args={[0.05, 0.08, 2.1]} />
        <meshStandardMaterial
          ref={edgeRightRef}
          color={initialColor}
          emissive={initialColor}
          emissiveIntensity={0.8}
          toneMapped={false}
        />
      </mesh>

      {/* corner accents — 4 corners */}
      {CORNER_POSITIONS.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.13, z]}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial
            ref={(mat) => {
              cornerMatsRef.current[i] = mat;
            }}
            color={initialColor}
            emissive={initialColor}
            emissiveIntensity={1.12}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* inner surface glow */}
      <mesh position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.7, 1.7]} />
        <meshStandardMaterial
          ref={innerGlowRef}
          color={initialColor}
          emissive={initialColor}
          emissiveIntensity={0.2}
          transparent
          opacity={0.15}
          toneMapped={false}
        />
      </mesh>

      {/* label */}
      <Text
        position={[0, 0.22, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.22}
        color={active ? "#e0f2fe" : "#94a3b8"}
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
};

export default SectionPanel;
