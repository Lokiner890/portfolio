'use client';

import { useRef } from 'react';
import { Group } from 'three';
import { useFrame } from '@react-three/fiber';

import { Furniture } from './Furniture';

type RoomSceneProps = {
  reducedMotion?: boolean;
};

export function RoomScene({ reducedMotion = false }: RoomSceneProps) {
  const roomRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!roomRef.current || reducedMotion) return;

    const t = clock.getElapsedTime();

    // Floating animation
    roomRef.current.position.y = Math.sin(t * 0.8) * 0.12;

    // Gentle rotation
    roomRef.current.rotation.y = Math.sin(t * 0.35) * 0.12;
  });

  return (
    <group ref={roomRef}>
      {/* Floor */}
      <mesh position={[0, -0.12, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.2, 0.24, 4.2]} />
        <meshStandardMaterial color="#9C8D80" />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 1.25, -2]} castShadow receiveShadow>
        <boxGeometry args={[4.2, 2.5, 0.15]} />
        <meshStandardMaterial color="#E5DED3" roughness={0.95} />
      </mesh>

      {/* Left wall */}
      <mesh position={[-2, 1.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.15, 2.5, 4.2]} />
        <meshStandardMaterial color="#D4CABF" roughness={0.95} />
      </mesh>

      {/* Window on back wall */}
      <mesh position={[0.9, 1.5, -1.91]}>
        <planeGeometry args={[1.1, 1.1]} />
        <meshStandardMaterial color="#8BABB8" />
      </mesh>

      {/* Window frame */}
      <mesh position={[0.9, 1.5, -1.88]}>
        <boxGeometry args={[0.055, 1.1, 0.04]} />
        <meshStandardMaterial color="#F4F1EB" />
      </mesh>

      <mesh position={[0.9, 1.5, -1.88]}>
        <boxGeometry args={[1.1, 0.055, 0.04]} />
        <meshStandardMaterial color="#F4F1EB" />
      </mesh>

      <Furniture />
    </group>
  );
}
