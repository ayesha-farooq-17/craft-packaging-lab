'use client';

import { useRef, useEffect, useState, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, PerspectiveCamera, AdaptiveDpr } from '@react-three/drei';
import OrbitingScene from './OrbitingScene';

export default function Hero3D() {
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    const onScroll = () => {
      const h = window.innerHeight;
      scrollRef.current = Math.min(Math.max(window.scrollY / h, 0), 1);
    };
    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouse, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0">
      {ready && (
        <Canvas
          shadows
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          camera={{ position: [0, 0.3, 8.2], fov: 38 }}
        >
          {/* Transparent canvas so hero section ivory shows through */}
          <fog attach="fog" args={[0xFAF8F5, 12, 22]} />

          {/* Warm 3-point lighting */}
          <ambientLight intensity={0.35} color="#FAF8F5" />
          <directionalLight position={[5, 8, 6]} intensity={1.8} color="#FFF5E1" castShadow shadow-mapSize={[2048, 2048]}>
            <orthographicCamera attach="shadow-camera" args={[-8, 8, 8, -8, 0.1, 40]} />
          </directionalLight>
          <directionalLight position={[-6, 3, -4]} intensity={0.6} color="#E4B0BA" />
          <pointLight position={[0, -3, 4]} intensity={0.4} color="#C9A876" />
          <spotLight position={[0, 6, 3]} angle={0.5} penumbra={0.8} intensity={0.9} color="#ffffff" castShadow />

          <Suspense fallback={null}>
            <Environment preset="studio" background={false} environmentIntensity={0.55} />
            <OrbitingScene scrollRef={scrollRef} mouseRef={mouseRef} />
            <ContactShadows position={[0, -2.4, 0]} opacity={0.35} scale={16} blur={2.4} far={5} color="#3D0A15" />
          </Suspense>

          <AdaptiveDpr pixelated />
        </Canvas>
      )}

      {/* Vignette overlays */}
      <div className="pointer-events-none absolute inset-0" style={{
        background: 'radial-gradient(1400px 700px at 50% 30%, transparent 40%, rgba(250,248,245,0.4) 100%)'
      }} />
    </div>
  );
}
