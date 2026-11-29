'use client';

import { ContactShadows, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';

import { RoomScene } from './RoomScene';

type RoomCanvasProps = {
  reducedMotion?: boolean;
};

export default function RoomCanvas({ reducedMotion = false }: RoomCanvasProps) {
  return (
    <Canvas
      orthographic
      camera={{
        position: [7, 6, 8],
        zoom: 65,
        near: 0.1,
        far: 100,
      }}
      dpr={[1, 1.5]}
      shadows
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      }}
      style={{
        width: '100%',
        height: '100%',
        background: 'transparent',
      }}
    >
      <ambientLight intensity={1.6} />

      <directionalLight
        position={[5, 9, 5]}
        intensity={3}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      <RoomScene reducedMotion={reducedMotion} />

      <ContactShadows
        position={[0, -0.65, 0]}
        opacity={0.35}
        scale={8}
        blur={2.5}
        far={3}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.15}
        target={[0, 0.6, 0]}
      />
    </Canvas>
  );
}
