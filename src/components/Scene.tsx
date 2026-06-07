import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { CompostBinData } from '@/types';
import { CompostBin } from './CompostBin';

interface SceneProps {
  bins: CompostBinData[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function Scene({ bins, selectedId, onSelect }: SceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 4, 8], fov: 45 }}
      gl={{ antialias: true }}
      onPointerMissed={() => onSelect(-1 as unknown as number)}
    >
      <color attach="background" args={['#c5e1f0']} />
      <fog attach="fog" args={['#c5e1f0', 10, 30]} />

      <ambientLight intensity={0.6} />
      <directionalLight
        position={[8, 12, 5]}
        intensity={1.1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[-5, 3, 3]} intensity={0.3} color="#ffd180" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.95, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#7cb342" roughness={1} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.94, 0]} receiveShadow>
        <circleGeometry args={[5, 64]} />
        <meshStandardMaterial color="#8d6e63" roughness={0.95} />
      </mesh>

      {bins.map((bin) => (
        <CompostBin
          key={bin.id}
          data={bin}
          selected={selectedId === bin.id}
          onClick={() => onSelect(bin.id)}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={15}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.2}
        enableDamping
        dampingFactor={0.08}
        target={[0, 0, 0]}
      />
    </Canvas>
  );
}
