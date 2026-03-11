"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Plant() {
  const groupRef = useRef<THREE.Group>(null);
  const dragVelocity = useRef(0);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const sway = Math.sin(t * 0.8) * 0.08 + dragVelocity.current * 0.3;
      groupRef.current.rotation.z = sway;
      dragVelocity.current *= 0.98;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0.4, -0.05, -0.38]}
      onPointerDown={(e) => e.stopPropagation()}
      onPointerMove={(e) => {
        if (e.buttons) dragVelocity.current += e.movementX * 0.01;
      }}
    >
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.03, 0.25, 8]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.8} />
      </mesh>
      <mesh position={[0.06, 0.2, 0]} castShadow>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#228B22" roughness={0.7} />
      </mesh>
      <mesh position={[-0.04, 0.22, 0]} castShadow>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#228B22" roughness={0.7} />
      </mesh>
      <mesh position={[0.03, 0.28, 0]} castShadow>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshStandardMaterial color="#228B22" roughness={0.7} />
      </mesh>
    </group>
  );
}
