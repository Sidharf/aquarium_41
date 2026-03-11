"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

export function Shipwreck() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = -0.15 + Math.sin(state.clock.elapsedTime * 0.3) * 0.01;
    }
  });

  return (
    <group ref={groupRef} position={[-0.45, -0.15, -0.3]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.25, 0.12, 0.15]} />
        <meshStandardMaterial
          color="#8B7355"
          metalness={0.3}
          roughness={0.8}
        />
      </mesh>
      <mesh position={[0, 0.08, 0]} castShadow>
        <boxGeometry args={[0.08, 0.06, 0.08]} />
        <meshStandardMaterial color="#5D4E37" roughness={0.8} />
      </mesh>
      <Text
        position={[0, 0, 0.08]}
        rotation={[0, 0, 0]}
        fontSize={0.04}
        color="#1F2933"
        anchorX="center"
        anchorY="middle"
      >
        seabench
      </Text>
    </group>
  );
}
