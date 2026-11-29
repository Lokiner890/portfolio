'use client';

import { useState } from 'react';
import { RoundedBox } from '@react-three/drei';

const sofaColors = ['#A8B7B0', '#D9A184', '#8296BC'];

function Sofa() {
  const [colorIndex, setColorIndex] = useState(0);
  const color = sofaColors[colorIndex];

  return (
    <group
      position={[-0.65, 0, -0.6]}
      onClick={(event) => {
        event.stopPropagation();
        setColorIndex(prev => (prev + 1) % sofaColors.length);
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Seat */}
      <RoundedBox
        args={[1.8, 0.28, 0.75]}
        radius={0.09}
        smoothness={4}
        position={[0, 0.42, 0]}
      >
        <meshStandardMaterial color={color} />
      </RoundedBox>

      {/* Backrest */}
      <RoundedBox
        args={[1.8, 0.8, 0.22]}
        radius={0.08}
        position={[0, 0.67, -0.33]}
      >
        <meshStandardMaterial color={color} />
      </RoundedBox>

      {/* Armrests */}
      {[-0.83, 0.83].map(x => (
        <RoundedBox
          key={x}
          args={[0.2, 0.5, 0.8]}
          radius={0.07}
          position={[x, 0.55, 0]}
        >
          <meshStandardMaterial color={color} />
        </RoundedBox>
      ))}

      {/* Legs */}
      {[-0.7, 0.7].map(x => [-0.23, 0.23].map(z => (
        <mesh key={`${x}-${z}`} position={[x, 0.16, z]}>
          <boxGeometry args={[0.1, 0.24, 0.1]} />
          <meshStandardMaterial color="#463F3A" />
        </mesh>
      )),
      )}
    </group>
  );
}

function CoffeeTable() {
  return (
    <group position={[0.55, 0, 0.75]}>
      {/* Table top */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.48, 0.48, 0.1, 32]} />
        <meshStandardMaterial color="#C59A74" roughness={0.7} />
      </mesh>

      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.4, 16]} />
        <meshStandardMaterial color="#5E4A3D" />
      </mesh>

      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.06, 32]} />
        <meshStandardMaterial color="#5E4A3D" />
      </mesh>
    </group>
  );
}

export function Furniture() {
  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.025, 0.15]}
        receiveShadow
      >
        <planeGeometry args={[3, 2.5]} />
        <meshStandardMaterial color="#D9D0C4" roughness={1} />
      </mesh>

      <Sofa />
      <CoffeeTable />
    </group>
  );
}
