import { useTexture } from "@react-three/drei";

const PadBody = () => {
  const textures = useTexture({
    map: "/assets/textures/pad/BaseColor.png",
    normalMap: "/assets/textures/pad/Normal.png",
    roughnessMap: "/assets/textures/pad/Roughness.png",
    metalnessMap: "/assets/textures/pad/Metallic.png",
    displacementMap: "/assets/textures/pad/Height.png",
  });

  return (
    <mesh castShadow receiveShadow>
      <boxGeometry args={[2, 0.2, 2]} />
      <meshStandardMaterial
        color="#111111"
        map={textures.map}
        normalMap={textures.normalMap}
        roughnessMap={textures.roughnessMap}
        metalnessMap={textures.metalnessMap}
        displacementMap={textures.displacementMap}
        displacementScale={0.02}
      />
    </mesh>
  );
};

export default PadBody;
