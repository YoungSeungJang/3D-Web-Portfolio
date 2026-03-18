import {
  ContactShadows,
  Environment,
  GizmoHelper,
  GizmoViewport,
  Grid,
  OrbitControls,
  Scroll,
  ScrollControls,
  TransformControls,
  useGLTF,
  useHelper,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import {
  BoxGeometry,
  DirectionalLight,
  DirectionalLightHelper,
  Mesh,
} from "three";
import { Crow } from "./models/Scene";
import RobotModel from "./models/Robot";
import HeroGround from "./models/HeroGround";
import NeonPad from "./models/NeonPad";
import FloorGrid from "./models/FloorTile";
import FloorBase from "./models/Floor";
import SectionPanel from "./models/SectionPanel";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import SectionLinks from "./models/SectionLinks";
import StageGlow from "./models/StageGlow";
import BackgroundParticles from "./models/BackgroundParticles";
import SparkleParticles from "./models/SparkleParticles";

// const Crow = () => {
//   const gltf = useGLTF("/assets/models/crow/scene.gltf");
//   console.log(gltf);
//   return <primitive object={gltf.scene} />;
// };

function App() {
  return (
    <>
      <div className="bg-[#f9f9f9] w-[58dvw] h-[100dvh]">
        <Canvas
          // orthographic // orthographic 사용 여부
          camera={{
            position: [2, 4, 10], // 카메라 위치
            fov: 50, // 시야각 (Field of View)
            near: 0.1, // 가까운 클리핑 평면
            far: 1000, // 먼 클리핑 평면
          }}
        >
          <color attach="background" args={["#050816"]} />
          {/* <fog attach="fog" args={["#050816", 10, 26]} /> */}
          {/* <BackgroundParticles /> */}
          <SparkleParticles />
          {/* <StageGlow /> */}
          <RobotModel />
          {/* <spotLight
            position={[0, 6, -6]}
            angle={0.45}
            penumbra={1}
            intensity={0.6}
            color="#38bdf8"
          /> */}
          {/* <HeroGround /> */}
          {/* <NeonPad position={[1, 1, 1]} /> */}
          {/* <FloorGrid /> */}
          <SectionLinks activeLabel="INTRO" />
          <SectionPanel label="ABOUT" position={[-2, 0.02, -2]} active />
          <SectionPanel label="SKILLS" position={[2, 0.02, -2]} />
          <SectionPanel label="PROJECTS" position={[-2, 0.02, 2]} />
          <SectionPanel label="CONTACT" position={[2, 0.02, 2]} />
          <FloorBase />
          {/* <ContactShadows
            position={[0, 0.01, 0]}
            opacity={0.6}
            scale={10}
            blur={2}
          /> */}
          {/* <ScrollControls pages={2}>
            <Scroll></Scroll>
            <Scroll html>
              <h1>Section1</h1>
            </Scroll>
          </ScrollControls> */}
          {/* <ambientLight intensity={0.5} />
          <directionalLight
            position={[4, 8, 4]}
            intensity={1.5}
            color="#ffffff"
          /> */}
          <ambientLight intensity={0.3} />
          <directionalLight
            position={[4, 8, 4]}
            intensity={1.1}
            color="#ffffff"
            castShadow
          />
          <Environment preset="studio" environmentIntensity={0.15} />
          {/* <DebugLight /> */}
          <OrbitControls />
          <axesHelper args={[10]} />
          {/* <gridHelper args={[2, 2]} /> */}
          {/* <Grid infiniteGrid /> */}
          {/* <TransformControls>
            <directionalLight position={[1, 1, 5]} intensity={3} />
          </TransformControls> */}
          <EffectComposer>
            <Bloom
              intensity={1.4}
              luminanceThreshold={0.08}
              luminanceSmoothing={0.85}
              mipmapBlur
            />
          </EffectComposer>
          <GizmoHelper>
            <GizmoViewport />
          </GizmoHelper>
        </Canvas>
      </div>
    </>
  );
}

export default App;
