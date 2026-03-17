import { useAnimations, useGLTF, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef } from "react";
import * as THREE from "three";

const RobotModel = () => {
  const gltf = useGLTF("/assets/models/robot/Robot.glb");
  const texture = useTexture(
    "/assets/textures/floor/bright-colorful-neon-background.jpg",
  );

  const groupRef = useRef<THREE.Group>(null);
  const { actions, names } = useAnimations(gltf.animations, groupRef);
  //   console.log(actions, names);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // groupRef.current.rotation.y += delta * 0.5;
    // groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
  });
  useLayoutEffect(() => {
    if (!groupRef.current) return;

    const box = new THREE.Box3().setFromObject(groupRef.current);
    const minY = box.min.y;

    // 모델의 가장 아래쪽이 y=0에 오도록 자동 보정
    groupRef.current.position.y -= minY;
  }, []);

  useEffect(() => {
    // console.log("animation names:", names);

    const firstAction = actions[names[12]];
    firstAction?.reset().fadeIn(0.3).play();

    return () => {
      firstAction?.fadeOut(0.3);
    };
  }, [actions, names]);

  return (
    <group ref={groupRef} scale={0.28} position={[0, 0, 0]} rotateY={30}>
      <primitive object={gltf.scene} />
    </group>
  );
};

useGLTF.preload("/assets/models/robot/Robot.glb");

export default RobotModel;
