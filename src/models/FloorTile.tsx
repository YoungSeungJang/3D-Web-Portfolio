import { Edges, useTexture } from "@react-three/drei";
import type { FloorTileProps } from "../types/type";

const FloorTile = ({ position }: FloorTileProps) => {
  const texture = useTexture("/assets/textures/floor/neon_base.jpg");

  return (
    <mesh position={position} receiveShadow castShadow>
      <boxGeometry args={[2, 0.2, 2]} />
      <meshStandardMaterial map={texture} />
      <Edges scale={1.001} color="#555" />
    </mesh>
  );
};

const FloorGrid = () => {
  const tiles = [];

  for (let x = -4; x <= 4; x++) {
    for (let z = -4; z <= 4; z++) {
      tiles.push(
        <FloorTile key={`${x}-${z}`} position={[x * 2, -0.1, z * 2]} />,
      );
    }
  }

  return <group>{tiles}</group>;
};

export default FloorGrid;
