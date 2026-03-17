import * as THREE from "three";

type LinkLineProps = {
  from: [number, number, number];
  to: [number, number, number];
  active?: boolean;
};

const LinkLine = ({ from, to, active = false }: LinkLineProps) => {
  const fromVec = new THREE.Vector3(...from);
  const toVec = new THREE.Vector3(...to);

  const center = new THREE.Vector3()
    .addVectors(fromVec, toVec)
    .multiplyScalar(0.5);
  const dir = new THREE.Vector3().subVectors(toVec, fromVec);
  const length = dir.length();

  const angle = Math.atan2(dir.x, dir.z);

  const color = active ? "#67e8f9" : "#38bdf8";
  const emissiveIntensity = active ? 3.5 : 0.45;

  return (
    <group position={[center.x, center.y, center.z]} rotation={[0, angle, 0]}>
      {/* 메인 라인 */}
      <mesh>
        <boxGeometry args={[0.06, 0.01, length]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
          transparent
          opacity={active ? 0.95 : 0.45}
        />
      </mesh>

      {/* 안쪽 얇은 코어 라인 */}
      <mesh position={[0, 0.002, 0]}>
        <boxGeometry args={[0.02, 0.006, length]} />
        <meshStandardMaterial
          color="#e0f2fe"
          emissive="#e0f2fe"
          emissiveIntensity={active ? 2.2 : 0.25}
          toneMapped={false}
          transparent
          opacity={active ? 0.9 : 0.3}
        />
      </mesh>
    </group>
  );
};

export default LinkLine;
