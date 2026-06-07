import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { CompostBinData } from '@/types';
import { temperatureToColor, humidityToHeight, maturityToParticleCount } from '@/utils/colorMappings';
import { SteamParticles } from './SteamParticles';

interface CompostBinProps {
  data: CompostBinData;
  selected: boolean;
  onClick: () => void;
}

export function CompostBin({ data, selected, onClick }: CompostBinProps) {
  const bodyRef = useRef<THREE.Mesh>(null);
  const compostRef = useRef<THREE.Mesh>(null);
  const targetColor = useMemo(() => temperatureToColor(data.temperature), [data.temperature]);
  const targetHeight = useMemo(() => humidityToHeight(data.humidity), [data.humidity]);
  const particleCount = useMemo(() => maturityToParticleCount(data.maturity), [data.maturity]);

  const currentColor = useRef(new THREE.Color(0x8d6e63));
  const currentHeight = useRef(0.5);

  useFrame((_, delta) => {
    if (bodyRef.current && bodyRef.current.material instanceof THREE.MeshStandardMaterial) {
      currentColor.current.lerp(targetColor, Math.min(delta * 3, 1));
      bodyRef.current.material.color.copy(currentColor.current);
      bodyRef.current.material.emissive.copy(currentColor.current).multiplyScalar(selected ? 0.3 : 0.1);
    }
    if (compostRef.current) {
      currentHeight.current += (targetHeight - currentHeight.current) * Math.min(delta * 3, 1);
      compostRef.current.scale.y = currentHeight.current;
      compostRef.current.position.y = -0.9 + (currentHeight.current * 0.9);
    }
  });

  return (
    <group position={data.position} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      <mesh ref={bodyRef} castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[1.4, 1.8, 1.4]} />
        <meshStandardMaterial color="#8d6e63" roughness={0.7} metalness={0.1} />
      </mesh>

      <mesh position={[0, 0, 0.71]} castShadow>
        <boxGeometry args={[1.5, 1.85, 0.08]} />
        <meshStandardMaterial color="#4e342e" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0, -0.71]} castShadow>
        <boxGeometry args={[1.5, 1.85, 0.08]} />
        <meshStandardMaterial color="#4e342e" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[0.71, 0, 0]} castShadow>
        <boxGeometry args={[0.08, 1.85, 1.5]} />
        <meshStandardMaterial color="#4e342e" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[-0.71, 0, 0]} castShadow>
        <boxGeometry args={[0.08, 1.85, 1.5]} />
        <meshStandardMaterial color="#4e342e" roughness={0.6} metalness={0.4} />
      </mesh>

      <mesh position={[0, 0.95, 0]} castShadow>
        <boxGeometry args={[1.6, 0.12, 1.6]} />
        <meshStandardMaterial color="#5d4037" roughness={0.5} metalness={0.5} />
      </mesh>

      <mesh ref={compostRef} position={[0, -0.45, 0]}>
        <boxGeometry args={[1.2, 0.9, 1.2]} />
        <meshStandardMaterial color="#3e2723" roughness={0.95} />
      </mesh>

      <SteamParticles count={particleCount} position={[data.position[0], data.position[1] + 1.1, data.position[2]]} />

      {selected && (
        <mesh position={[0, -0.92, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.0, 1.2, 48]} />
          <meshBasicMaterial color="#81c784" transparent opacity={0.8} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}
