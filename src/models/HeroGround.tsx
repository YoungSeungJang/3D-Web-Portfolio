const HeroGround = () => {
  return (
    <group>
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[2, 0.3, 2]} />
        <meshStandardMaterial color="#2b2b2b" />
      </mesh>

      <mesh position={[-1, -0.2, 0]} receiveShadow>
        <boxGeometry args={[1.8, 0.15, 1.8]} />
        <meshStandardMaterial color="#202020" />
      </mesh>

      <mesh position={[1, -0.2, 0]} receiveShadow>
        <boxGeometry args={[1.8, 0.15, 1.8]} />
        <meshStandardMaterial color="#202020" />
      </mesh>

      <mesh position={[0, -0.2, -1]} receiveShadow>
        <boxGeometry args={[1.8, 0.15, 1.8]} />
        <meshStandardMaterial color="#202020" />
      </mesh>

      <mesh position={[0, -0.2, 1]} receiveShadow>
        <boxGeometry args={[1.8, 0.15, 1.8]} />
        <meshStandardMaterial color="#202020" />
      </mesh>
    </group>
  );
};

export default HeroGround;
