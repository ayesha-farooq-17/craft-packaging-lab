'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Float } from '@react-three/drei';
import * as THREE from 'three';

export type BoxFinish = 'gloss' | 'matte' | 'kraft' | 'foil' | 'softtouch' | 'rigid';

export interface PackagingBoxProps {
  size: [number, number, number];
  color: string;
  finish?: BoxFinish;
  trimColor?: string;
  hasTrim?: boolean;
  hasLogoBand?: boolean;
  rotationSpeed?: [number, number, number];
  emissiveIntensity?: number;
}

function getMaterialProps(finish: BoxFinish, color: string) {
  switch (finish) {
    case 'gloss':
      return { color, roughness: 0.18, metalness: 0.05, clearcoat: 1.0, clearcoatRoughness: 0.05 };
    case 'matte':
      return { color, roughness: 0.9, metalness: 0.0, clearcoat: 0.0 };
    case 'kraft':
      return { color, roughness: 0.95, metalness: 0.0, clearcoat: 0.0, sheen: 0.3, sheenColor: '#8b6a3f' };
    case 'foil':
      return { color, roughness: 0.25, metalness: 0.85, clearcoat: 0.8, clearcoatRoughness: 0.1 };
    case 'softtouch':
      return { color, roughness: 0.78, metalness: 0.02, clearcoat: 0.15, sheen: 0.6, sheenColor: '#ffffff' };
    case 'rigid':
    default:
      return { color, roughness: 0.35, metalness: 0.1, clearcoat: 0.6, clearcoatRoughness: 0.2 };
  }
}

export default function PackagingBox({
  size,
  color,
  finish = 'gloss',
  trimColor = '#C9A876',
  hasTrim = false,
  hasLogoBand = false,
  rotationSpeed = [0, 0.2, 0],
}: PackagingBoxProps) {
  const groupRef = useRef<THREE.Group>(null);
  const matProps = useMemo(() => getMaterialProps(finish, color), [finish, color]);
  const [w, h, d] = size;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x += rotationSpeed[0] * delta;
    groupRef.current.rotation.y += rotationSpeed[1] * delta;
    groupRef.current.rotation.z += rotationSpeed[2] * delta;
  });

  return (
    <group ref={groupRef}>
      <RoundedBox args={size} radius={Math.min(w, h, d) * 0.03} smoothness={4} castShadow receiveShadow>
        <meshPhysicalMaterial {...matProps} />
      </RoundedBox>

      {hasTrim && (
        <>
          {/* Gold trim band around top edge */}
          <mesh position={[0, h / 2 - h * 0.08, 0]} castShadow>
            <boxGeometry args={[w * 1.01, h * 0.02, d * 1.01]} />
            <meshPhysicalMaterial color={trimColor} metalness={0.9} roughness={0.2} clearcoat={0.6} />
          </mesh>
          {/* Bottom trim */}
          <mesh position={[0, -h / 2 + h * 0.08, 0]} castShadow>
            <boxGeometry args={[w * 1.01, h * 0.015, d * 1.01]} />
            <meshPhysicalMaterial color={trimColor} metalness={0.9} roughness={0.25} />
          </mesh>
        </>
      )}

      {hasLogoBand && (
        <mesh position={[0, 0, d / 2 + 0.001]}>
          <planeGeometry args={[w * 0.55, h * 0.18]} />
          <meshPhysicalMaterial color={trimColor} metalness={0.85} roughness={0.15} emissive={trimColor} emissiveIntensity={0.05} />
        </mesh>
      )}
    </group>
  );
}
