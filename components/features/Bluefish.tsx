"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const WIGGLE_DURATION = 3;

export function Bluefish() {
  const groupRef = useRef<THREE.Group>(null);
  const [wiggleUntil, setWiggleUntil] = useState(0);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      if (t < wiggleUntil) {
        const remaining = wiggleUntil - t;
        groupRef.current.rotation.z = Math.sin(t * 20) * 0.3 * (remaining / WIGGLE_DURATION);
        groupRef.current.position.x += Math.sin(t * 25) * 0.002;
      } else {
        groupRef.current.rotation.z = 0;
        groupRef.current.position.x = Math.sin(t * 0.4) * 0.15;
      }
      groupRef.current.position.y = Math.sin(t * 0.3) * 0.08;
      groupRef.current.position.z = Math.cos(t * 0.35) * 0.1;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0, 0]}
      onClick={() => setWiggleUntil(performance.now() / 1000 + WIGGLE_DURATION)}
    >
      <mesh castShadow>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[0.05, 0, 0]} castShadow>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#facc15" roughness={0.5} />
      </mesh>
      <mesh position={[-0.07, 0.02, 0]} castShadow>
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.2} />
      </mesh>
      <mesh position={[-0.07, -0.02, 0]} castShadow>
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.2} />
      </mesh>
    </group>
  );
}
