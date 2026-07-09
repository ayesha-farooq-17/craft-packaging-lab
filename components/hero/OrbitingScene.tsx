'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Float } from '@react-three/drei';
import * as THREE from 'three';
import PackagingBox from './PackagingBox';

interface OrbitConfig {
  radius: number;
  angularSpeed: number;
  yOffset: number;
  phase: number;
  tilt: number;
  box: {
    size: [number, number, number];
    color: string;
    finish: 'gloss' | 'matte' | 'kraft' | 'foil' | 'softtouch' | 'rigid';
    trimColor?: string;
    hasTrim?: boolean;
    hasLogoBand?: boolean;
    rotationSpeed?: [number, number, number];
  };
}

const ORBITS: OrbitConfig[] = [
  { radius: 3.0, angularSpeed: 0.10, yOffset: 0.6, phase: 0.0, tilt: 0.08,
    box: { size: [0.9, 0.55, 0.9], color: '#5B1020', finish: 'gloss', hasTrim: true, trimColor: '#C9A876', rotationSpeed: [0, 0.35, 0] } },
  { radius: 3.3, angularSpeed: -0.08, yOffset: -0.9, phase: 1.2, tilt: -0.12,
    box: { size: [1.1, 0.7, 0.7], color: '#B08A5C', finish: 'kraft', rotationSpeed: [0.1, 0.25, 0] } },
  { radius: 4.2, angularSpeed: 0.07, yOffset: 1.4, phase: 2.4, tilt: 0.15,
    box: { size: [0.7, 0.9, 0.7], color: '#1A1210', finish: 'matte', hasLogoBand: true, trimColor: '#C9A876', rotationSpeed: [0, -0.3, 0.05] } },
  { radius: 4.5, angularSpeed: -0.06, yOffset: -0.4, phase: 3.5, tilt: -0.08,
    box: { size: [1.3, 0.5, 0.9], color: '#FAF8F5', finish: 'softtouch', hasTrim: true, trimColor: '#5B1020', rotationSpeed: [0.05, 0.2, 0] } },
  { radius: 4.0, angularSpeed: 0.09, yOffset: 1.8, phase: 4.7, tilt: 0.05,
    box: { size: [0.8, 1.2, 0.6], color: '#E4B0BA', finish: 'gloss', rotationSpeed: [0, 0.4, 0] } },
  { radius: 3.6, angularSpeed: -0.11, yOffset: -1.6, phase: 5.6, tilt: -0.15,
    box: { size: [0.6, 0.6, 0.9], color: '#2E4A3D', finish: 'matte', hasTrim: true, trimColor: '#C9A876', rotationSpeed: [0.08, 0.3, 0] } },
  { radius: 5.2, angularSpeed: 0.05, yOffset: 0.2, phase: 0.6, tilt: 0.2,
    box: { size: [1.0, 0.4, 1.0], color: '#C9A876', finish: 'foil', rotationSpeed: [0, 0.22, 0.05] } },
  { radius: 5.0, angularSpeed: -0.05, yOffset: 1.0, phase: 2.0, tilt: -0.1,
    box: { size: [0.75, 0.75, 0.75], color: '#8B2338', finish: 'gloss', hasLogoBand: true, trimColor: '#E2C58D', rotationSpeed: [0.05, -0.25, 0] } },
  { radius: 4.8, angularSpeed: 0.06, yOffset: -1.2, phase: 3.2, tilt: 0.12,
    box: { size: [1.2, 0.6, 0.8], color: '#EEEAE3', finish: 'softtouch', hasTrim: true, trimColor: '#5B1020', rotationSpeed: [0, 0.28, 0.02] } },
  { radius: 5.4, angularSpeed: -0.045, yOffset: -0.2, phase: 4.4, tilt: -0.2,
    box: { size: [0.85, 0.85, 0.85], color: '#3D0A15', finish: 'gloss', hasTrim: true, trimColor: '#C9A876', rotationSpeed: [0.03, 0.32, 0] } },
];

function OrbitingBox({ config, scrollRef }: { config: OrbitConfig; scrollRef: React.MutableRefObject<number> }) {
  const anchorRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!anchorRef.current) return;
    const t = state.clock.getElapsedTime();
    const angle = config.phase + t * config.angularSpeed;
    const p = scrollRef.current;

    // Depth shift with scroll: some boxes move toward viewer, some away
    const depthShift = Math.sin(config.phase * 2) * p * 2.5;
    // Slight radial expansion with scroll
    const r = config.radius + p * 0.6;
    anchorRef.current.position.x = Math.cos(angle) * r;
    anchorRef.current.position.z = Math.sin(angle) * r + depthShift;
    anchorRef.current.position.y = config.yOffset + Math.sin(t * 0.5 + config.phase) * 0.15;

    anchorRef.current.rotation.y = -angle + config.tilt;
  });

  return (
    <group ref={anchorRef}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4} floatingRange={[-0.1, 0.1]}>
        <PackagingBox {...config.box} />
      </Float>
    </group>
  );
}

function CentralRigidBox({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const lidPivotRef = useRef<THREE.Group>(null);
  const productRef = useRef<THREE.Group>(null);

  const W = 2.0, H = 1.2, D = 2.0;
  const baseH = H * 0.7;
  const lidH = H * 0.3;

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const p = scrollRef.current;

    // Gentle continuous rotation
    groupRef.current.rotation.y += delta * 0.15;
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.08;

    if (lidPivotRef.current) {
      // Lid opens as scroll progresses (0..1) mapped to 0..120deg
      const openAngle = THREE.MathUtils.lerp(0, -Math.PI * 0.65, Math.min(1, p * 1.4));
      lidPivotRef.current.rotation.x = openAngle;
    }

    if (productRef.current) {
      // Product rises out after lid has begun opening
      const rise = THREE.MathUtils.smoothstep(p, 0.15, 0.9);
      productRef.current.position.y = -baseH / 2 + rise * (H * 0.9);
      productRef.current.scale.setScalar(0.6 + rise * 0.45);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Base */}
      <group position={[0, -lidH / 2, 0]}>
        <RoundedBox args={[W, baseH, D]} radius={0.03} smoothness={4} castShadow receiveShadow>
          <meshPhysicalMaterial color="#5B1020" roughness={0.28} metalness={0.08} clearcoat={0.8} clearcoatRoughness={0.15} />
        </RoundedBox>
        {/* Gold trim */}
        <mesh position={[0, baseH / 2 - 0.03, 0]} castShadow>
          <boxGeometry args={[W * 1.005, 0.025, D * 1.005]} />
          <meshPhysicalMaterial color="#C9A876" metalness={0.95} roughness={0.18} />
        </mesh>
        {/* Front logo emboss */}
        <mesh position={[0, 0, D / 2 + 0.002]}>
          <planeGeometry args={[W * 0.35, baseH * 0.32]} />
          <meshPhysicalMaterial color="#C9A876" metalness={0.9} roughness={0.22} emissive="#C9A876" emissiveIntensity={0.08} />
        </mesh>
      </group>

      {/* Lid pivot at back-top edge */}
      <group ref={lidPivotRef} position={[0, baseH / 2 - lidH / 2, -D / 2]}>
        <group position={[0, 0, D / 2]}>
          <RoundedBox args={[W * 1.02, lidH, D * 1.02]} radius={0.03} smoothness={4} castShadow>
            <meshPhysicalMaterial color="#5B1020" roughness={0.28} metalness={0.08} clearcoat={0.8} clearcoatRoughness={0.15} />
          </RoundedBox>
          <mesh position={[0, lidH / 2 - 0.015, 0]}>
            <boxGeometry args={[W * 1.03, 0.02, D * 1.03]} />
            <meshPhysicalMaterial color="#C9A876" metalness={0.95} roughness={0.18} />
          </mesh>
        </group>
      </group>

      {/* Product inside — a smaller stacked jar/bottle */}
      <group ref={productRef} position={[0, -baseH / 2, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.7, 32]} />
          <meshPhysicalMaterial color="#FAF8F5" roughness={0.15} metalness={0.05} clearcoat={0.9} transmission={0.15} thickness={0.4} ior={1.4} />
        </mesh>
        <mesh position={[0, 0.4, 0]} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.08, 32]} />
          <meshPhysicalMaterial color="#C9A876" metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0, 0.351]}>
          <planeGeometry args={[0.55, 0.35]} />
          <meshBasicMaterial color="#5B1020" />
        </mesh>
      </group>
    </group>
  );
}

function SoftParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const particles = useMemo(() => {
    const n = 80;
    const positions = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[particles, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#C9A876" size={0.03} transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function OrbitingScene({ scrollRef, mouseRef }: {
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const sceneRef = useRef<THREE.Group>(null);
  const cameraTargetRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!sceneRef.current) return;
    const { x, y } = mouseRef.current;
    // subtle parallax
    sceneRef.current.rotation.y = THREE.MathUtils.lerp(sceneRef.current.rotation.y, x * 0.15, 0.05);
    sceneRef.current.rotation.x = THREE.MathUtils.lerp(sceneRef.current.rotation.x, -y * 0.08, 0.05);

    // Camera zoom in with scroll
    const p = scrollRef.current;
    const camera = state.camera;
    const targetZ = THREE.MathUtils.lerp(8.2, 5.2, p);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, p * 0.4, 0.06);
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={sceneRef}>
      {ORBITS.map((cfg, i) => (
        <OrbitingBox key={i} config={cfg} scrollRef={scrollRef} />
      ))}
      <CentralRigidBox scrollRef={scrollRef} />
      <SoftParticles />
    </group>
  );
}
