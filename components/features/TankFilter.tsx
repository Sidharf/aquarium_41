"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function TankFilter() {
  const groupRef = useRef<THREE.Group>(null);
  const [on, setOn] = useState(false);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group
      position={[-0.5, 0.2, -0.2]}
      ref={groupRef}
      onClick={() => setOn((v) => !v)}
    >
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.06, 0.08, 0.25, 16]} />
        <meshStandardMaterial
          color="#c0c0c0"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 0.18, 0]} castShadow onClick={(e) => e.stopPropagation()}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial
          color={on ? "#4CD3A1" : "#6B7280"}
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}
