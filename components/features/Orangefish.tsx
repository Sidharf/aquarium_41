"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Orangefish() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.x = 0.35 + Math.sin(t * 0.5) * 0.12;
      groupRef.current.position.y = -0.1 + Math.sin(t * 0.4) * 0.05;
      groupRef.current.position.z = -0.35 + Math.cos(t * 0.45) * 0.08;
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[0.35, -0.1, -0.35]}>
      <mesh castShadow>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#ff8c42" roughness={0.5} metalness={0} />
      </mesh>
      <mesh position={[0.04, 0.01, 0]} castShadow>
        <sphereGeometry args={[0.008, 8, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0.04, -0.01, 0]} castShadow>
        <sphereGeometry args={[0.008, 8, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
    </group>
  );
}
