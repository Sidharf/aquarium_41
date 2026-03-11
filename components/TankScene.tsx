"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Waterline } from "./features/Waterline";
import { TankFilter } from "./features/TankFilter";
import { Shipwreck } from "./features/Shipwreck";
import { Bluefish } from "./features/Bluefish";
import { Orangefish } from "./features/Orangefish";
import { Pebbles } from "./features/Pebbles";
import { Plant } from "./features/Plant";

function TankContent() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 3, 2]} intensity={1.2} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-1, 1, 0.5]} intensity={0.4} color="#5DA9FF" />
      <Waterline />
      <TankFilter />
      <Shipwreck />
      <Bluefish />
      <Orangefish />
      <Pebbles />
      <Plant />
    </>
  );
}

export function TankScene() {
  return (
    <div className="w-full h-full min-h-screen bg-[#F7F9FB]">
      <Canvas
        shadows
        camera={{ position: [0, 0, 1.2], fov: 50 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={["#e8f4f8"]} />
        <TankContent />
        <OrbitControls
          enablePan={false}
          minDistance={0.6}
          maxDistance={2.5}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}
