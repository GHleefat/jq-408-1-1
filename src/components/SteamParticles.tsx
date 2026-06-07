import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SteamParticlesProps {
  count: number;
  position?: [number, number, number];
}

export function SteamParticles({ count, position = [0, 0, 0] }: SteamParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return Array.from({ length: Math.max(count, 1) }, () => ({
      offset: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 0.4,
      radius: 0.05 + Math.random() * 0.08,
      drift: (Math.random() - 0.5) * 0.3,
    }));
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current || count === 0) return;
    const t = state.clock.getElapsedTime();
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const phase = ((t * p.speed) + p.offset) % 1;
      const y = phase * 1.2;
      const x = Math.sin(t * p.speed * 2 + p.offset) * p.drift * phase;
      const z = Math.cos(t * p.speed * 2 + p.offset) * p.drift * phase;
      const scale = 0.2 + phase * 0.8;
      dummy.position.set(position[0] + x, position[1] + y, position[2] + z);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      if (meshRef.current.instanceColor) {
        const alpha = 1 - phase;
        const color = new THREE.Color(0xffffff).multiplyScalar(0.9 + alpha * 0.1);
        meshRef.current.instanceColor.setXYZ(i, color.r, color.g, color.b);
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  });

  if (count === 0) return null;

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, particles.length]}>
      <sphereGeometry args={[0.15, 8, 8]} />
      <meshBasicMaterial
        transparent
        opacity={0.35}
        color="#e8f5e9"
      />
    </instancedMesh>
  );
}
