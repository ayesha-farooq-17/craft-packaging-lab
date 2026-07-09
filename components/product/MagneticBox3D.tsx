'use client';

import { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Float, Environment, ContactShadows, OrbitControls, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import { MATERIALS, type MaterialKey } from '@/lib/product-data';

function MagneticRigidBox({ material, scrollRef, addons }: { material: MaterialKey; scrollRef: React.MutableRefObject<number>; addons: string[] }) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const productRef = useRef<THREE.Group>(null);

  const W = 3.0, H = 0.9, D = 2.0;
  const lidH = H * 0.5;
  const baseH = H - lidH;
  const mat = MATERIALS[material];
  const foil = addons.includes('foil');
  const softtouch = addons.includes('softtouch');

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const p = scrollRef.current;
    groupRef.current.rotation.y += delta * 0.15;
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.06;

    if (lidRef.current) {
      const open = THREE.MathUtils.lerp(0, -Math.PI * 0.55, Math.min(1, p * 1.5));
      lidRef.current.rotation.x = open;
    }
    if (productRef.current) {
      const rise = THREE.MathUtils.smoothstep(p, 0.15, 0.9);
      productRef.current.position.y = -baseH / 2 + rise * 0.35;
      productRef.current.scale.setScalar(0.6 + rise * 0.4);
    }
  });

  const finalRoughness = softtouch ? Math.min(0.95, mat.roughness + 0.3) : mat.roughness;

  return (
    <group ref={groupRef}>
      {/* Base */}
      <group position={[0, -lidH / 2, 0]}>
        <RoundedBox args={[W, baseH, D]} radius={0.025} smoothness={4} castShadow receiveShadow>
          <meshPhysicalMaterial color={mat.color} roughness={finalRoughness} metalness={mat.metalness} clearcoat={mat.clearcoat} clearcoatRoughness={0.15} />
        </RoundedBox>
        {/* Gold trim around top edge of base */}
        <mesh position={[0, baseH / 2 - 0.01, 0]} castShadow>
          <boxGeometry args={[W * 1.005, 0.012, D * 1.005]} />
          <meshPhysicalMaterial color="#C9A876" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Interior tray - flocked look */}
        <mesh position={[0, baseH / 2 - 0.05, 0]} receiveShadow>
          <boxGeometry args={[W * 0.9, 0.02, D * 0.9]} />
          <meshPhysicalMaterial color="#3D0A15" roughness={0.95} metalness={0} sheen={0.9} sheenColor="#5B1020" />
        </mesh>
      </group>

      {/* Lid group with pivot at back edge */}
      <group ref={lidRef} position={[0, baseH / 2 - lidH / 2, -D / 2]}>
        <group position={[0, 0, D / 2]}>
          <RoundedBox args={[W * 1.02, lidH, D * 1.02]} radius={0.025} smoothness={4} castShadow>
            <meshPhysicalMaterial color={mat.color} roughness={finalRoughness} metalness={mat.metalness} clearcoat={mat.clearcoat} clearcoatRoughness={0.15} />
          </RoundedBox>
          {/* Foil crest on lid top */}
          {foil && (
            <mesh position={[0, lidH / 2 + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[W * 0.35, D * 0.35]} />
              <meshPhysicalMaterial color="#C9A876" metalness={0.95} roughness={0.15} emissive="#C9A876" emissiveIntensity={0.08} />
            </mesh>
          )}
          {/* Interior liner visible on lid underside */}
          <mesh position={[0, -lidH / 2 - 0.001, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[W * 0.95, D * 0.95]} />
            <meshPhysicalMaterial color="#5B1020" roughness={0.85} metalness={0} sheen={0.6} sheenColor="#8B2338" />
          </mesh>
        </group>
      </group>

      {/* Product inside — a small perfume bottle */}
      <group ref={productRef} position={[0, -baseH / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.6, 0.5, 0.35]} />
          <meshPhysicalMaterial color="#5B1020" roughness={0.15} transmission={0.4} thickness={0.6} ior={1.5} clearcoat={1} transparent opacity={0.85} />
        </mesh>
        <mesh position={[0, 0.35, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.15, 16]} />
          <meshPhysicalMaterial color="#C9A876" metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0, 0.18]}>
          <planeGeometry args={[0.42, 0.28]} />
          <meshBasicMaterial color="#FAF8F5" />
        </mesh>
      </group>
    </group>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useState(() => {
    const arr = new Float32Array(80 * 3);
    for (let i = 0; i < 80; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  })[0];
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.getElapsedTime() * 0.02; });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial color="#C9A876" size={0.028} transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function MagneticBox3D({ material, addons, scrollProgress }: { material: MaterialKey; addons: string[]; scrollProgress: React.MutableRefObject<number> }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  if (!ready) return null;

  return (
    <Canvas shadows dpr={[1, 1.75]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} camera={{ position: [2.5, 1.6, 4.5], fov: 40 }}>
      <fog attach="fog" args={[0xFAF8F5, 8, 20]} />
      <ambientLight intensity={0.4} color="#FAF8F5" />
      <directionalLight position={[4, 6, 4]} intensity={1.7} color="#FFF5E1" castShadow shadow-mapSize={[2048, 2048]}>
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 0.1, 30]} />
      </directionalLight>
      <directionalLight position={[-5, 2, -3]} intensity={0.5} color="#E4B0BA" />
      <pointLight position={[0, -2, 3]} intensity={0.35} color="#C9A876" />
      <spotLight position={[0, 5, 2]} angle={0.5} penumbra={0.8} intensity={0.9} color="#ffffff" castShadow />

      <Suspense fallback={null}>
        <Environment preset="studio" background={false} environmentIntensity={0.5} />
        <MagneticRigidBox material={material} scrollRef={scrollProgress} addons={addons} />
        <Particles />
        <ContactShadows position={[0, -1.4, 0]} opacity={0.4} scale={10} blur={2.5} far={4} color="#3D0A15" />
      </Suspense>

      <OrbitControls enablePan={false} enableZoom={true} minDistance={3} maxDistance={7} minPolarAngle={Math.PI / 6} maxPolarAngle={Math.PI * 0.65} rotateSpeed={0.6} />
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
