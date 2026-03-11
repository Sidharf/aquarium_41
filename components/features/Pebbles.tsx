"use client";

import { useRef } from "react";
import * as THREE from "three";
import { MOCK_PEBBLES } from "@/data/mock";

export function Pebbles() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[0, -0.42, 0]}>
      {MOCK_PEBBLES.map((p, i) => (
        <mesh
          key={p.id}
          position={[p.x, 0, p.z]}
          scale={p.scale}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial
            color="#d4a574"
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}
