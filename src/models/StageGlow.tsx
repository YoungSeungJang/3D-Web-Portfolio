const StageGlow = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
      <ringGeometry args={[1.4, 2.2, 64]} />
      <meshStandardMaterial
        color="#0ea5e9"
        emissive="#0ea5e9"
        emissiveIntensity={0.9}
        toneMapped={false}
        transparent
        opacity={0.22}
      />
    </mesh>
  );
};

export default StageGlow;
