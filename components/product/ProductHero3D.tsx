'use client';

import { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Float, Environment, ContactShadows, OrbitControls, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import { MATERIALS, type MaterialKey } from '@/lib/product-data';

interface CandleBoxProps {
  material: MaterialKey;
  scrollRef: React.MutableRefObject<number>;
  hasWindow: boolean;
  addons: string[];
}

function CandleDustCoverBox({ material, scrollRef, hasWindow, addons }: CandleBoxProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const candleRef = useRef<THREE.Group>(null);
  const flameRef = useRef<THREE.Mesh>(null);

  const W = 1.4, H = 2.5, D = 1.4;
  const lidH = H * 0.22;
  const baseH = H - lidH;
  const mat = MATERIALS[material];

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const p = scrollRef.current;

    groupRef.current.rotation.y += delta * 0.18;
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.08;

    if (lidRef.current) {
      const open = THREE.MathUtils.lerp(0, -Math.PI * 0.72, Math.min(1, p * 1.5));
      lidRef.current.rotation.x = open;
    }

    if (candleRef.current) {
      const rise = THREE.MathUtils.smoothstep(p, 0.15, 0.9);
      candleRef.current.position.y = -baseH / 2 - lidH / 2 + rise * (H * 0.55);
      candleRef.current.scale.setScalar(0.7 + rise * 0.35);
    }

    if (flameRef.current) {
      const flick = 1 + Math.sin(t * 8) * 0.08 + Math.cos(t * 13.7) * 0.05;
      flameRef.current.scale.set(flick * 0.9, flick, flick * 0.9);
    }
  });

  const foil = addons.includes('foil');
  const emboss = addons.includes('emboss');
  const softtouch = addons.includes('softtouch');
  const spotuv = addons.includes('spotuv');

  const finalRoughness = softtouch ? Math.min(0.9, mat.roughness + 0.3) : mat.roughness;
  const finalClearcoat = spotuv ? Math.max(mat.clearcoat, 0.85) : mat.clearcoat;

  return (
    <group ref={groupRef}>
      {/* Base */}
      <group position={[0, -lidH / 2, 0]}>
        <RoundedBox args={[W, baseH, D]} radius={0.02} smoothness={4} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={mat.color}
            roughness={finalRoughness}
            metalness={mat.metalness}
            clearcoat={finalClearcoat}
            clearcoatRoughness={0.15}
          />
        </RoundedBox>

        {/* Window cut (front face) */}
        {hasWindow && (
          <mesh position={[0, 0.1, D / 2 + 0.002]}>
            <planeGeometry args={[W * 0.55, baseH * 0.6]} />
            <meshPhysicalMaterial color="#FAF8F5" transmission={0.9} thickness={0.5} roughness={0.05} ior={1.45} transparent opacity={0.35} />
          </mesh>
        )}

        {/* Foil logo */}
        {foil && !hasWindow && (
          <mesh position={[0, 0.2, D / 2 + 0.003]}>
            <planeGeometry args={[W * 0.42, baseH * 0.18]} />
            <meshPhysicalMaterial color="#C9A876" metalness={0.95} roughness={0.18} emissive="#C9A876" emissiveIntensity={0.1} />
          </mesh>
        )}

        {/* Emboss detail (subtle raised ring) */}
        {emboss && (
          <mesh position={[0, -baseH * 0.3, D / 2 + 0.005]}>
            <torusGeometry args={[0.2, 0.008, 12, 32]} />
            <meshPhysicalMaterial color={mat.color} roughness={finalRoughness * 0.7} metalness={mat.metalness + 0.05} />
          </mesh>
        )}

        {/* Gold trim */}
        <mesh position={[0, baseH / 2 - 0.015, 0]} castShadow>
          <boxGeometry args={[W * 1.005, 0.012, D * 1.005]} />
          <meshPhysicalMaterial color="#C9A876" metalness={0.9} roughness={0.22} />
        </mesh>
      </group>

      {/* Lid group with pivot at back-top edge */}
      <group ref={lidRef} position={[0, baseH / 2 - lidH / 2, -D / 2]}>
        <group position={[0, 0, D / 2]}>
          <RoundedBox args={[W * 1.02, lidH, D * 1.02]} radius={0.02} smoothness={4} castShadow>
            <meshPhysicalMaterial
              color={mat.color}
              roughness={finalRoughness}
              metalness={mat.metalness}
              clearcoat={finalClearcoat}
              clearcoatRoughness={0.15}
            />
          </RoundedBox>
          {foil && (
            <mesh position={[0, lidH / 2 - 0.01, 0]}>
              <boxGeometry args={[W * 1.03, 0.014, D * 1.03]} />
              <meshPhysicalMaterial color="#C9A876" metalness={0.95} roughness={0.18} />
            </mesh>
          )}
        </group>
      </group>

      {/* Candle inside */}
      <group ref={candleRef} position={[0, -baseH / 2 - lidH / 2, 0]}>
        {/* Glass vessel */}
        <mesh castShadow>
          <cylinderGeometry args={[0.45, 0.4, 1.1, 40]} />
          <meshPhysicalMaterial color="#FAF8F5" roughness={0.05} metalness={0.02} transmission={0.7} thickness={0.6} ior={1.5} transparent opacity={0.75} clearcoat={1} />
        </mesh>
        {/* Wax */}
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.4, 0.36, 0.85, 40]} />
          <meshPhysicalMaterial color="#EEE1CC" roughness={0.6} metalness={0} sheen={0.3} sheenColor="#FAF8F5" />
        </mesh>
        {/* Label */}
        <mesh position={[0, -0.05, 0.451]}>
          <planeGeometry args={[0.55, 0.35]} />
          <meshPhysicalMaterial color="#5B1020" roughness={0.4} metalness={0.1} />
        </mesh>
        {/* Wick */}
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.14, 8]} />
          <meshBasicMaterial color="#3A2818" />
        </mesh>
        {/* Flame */}
        <mesh ref={flameRef} position={[0, 0.5, 0]}>
          <coneGeometry args={[0.06, 0.18, 12]} />
          <meshBasicMaterial color="#FFCA6E" transparent opacity={0.85} />
        </mesh>
        <pointLight position={[0, 0.55, 0]} intensity={0.6} color="#FFB84F" distance={2.5} />
      </group>
    </group>
  );
}

function FloatingParticles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useState(() => {
    const arr = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  })[0];

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#C9A876" size={0.025} transparent opacity={0.4} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export interface ProductHero3DProps {
  material: MaterialKey;
  addons: string[];
  windowCut: boolean;
  scrollProgress: React.MutableRefObject<number>;
  allowRotate?: boolean;
}

export default function ProductHero3D({ material, addons, windowCut, scrollProgress, allowRotate = true }: ProductHero3DProps) {
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);

  if (!ready) return null;

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [1.8, 0.8, 4.2], fov: 40 }}
    >
      <fog attach="fog" args={[0xFAF8F5, 8, 18]} />
      <ambientLight intensity={0.4} color="#FAF8F5" />
      <directionalLight position={[4, 6, 4]} intensity={1.6} color="#FFF5E1" castShadow shadow-mapSize={[2048, 2048]}>
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 0.1, 30]} />
      </directionalLight>
      <directionalLight position={[-5, 2, -3]} intensity={0.5} color="#E4B0BA" />
      <pointLight position={[0, -2, 3]} intensity={0.35} color="#C9A876" />
      <spotLight position={[0, 5, 2]} angle={0.5} penumbra={0.8} intensity={0.9} color="#ffffff" castShadow />

      <Suspense fallback={null}>
        <Environment preset="studio" background={false} environmentIntensity={0.5} />
        <CandleDustCoverBox material={material} scrollRef={scrollProgress} hasWindow={windowCut} addons={addons} />
        <FloatingParticles />
        <ContactShadows position={[0, -1.9, 0]} opacity={0.4} scale={10} blur={2.5} far={4} color="#3D0A15" />
      </Suspense>

      {allowRotate && <OrbitControls enablePan={false} enableZoom={true} minDistance={3} maxDistance={7} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI * 0.7} autoRotate={false} rotateSpeed={0.6} />}
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
