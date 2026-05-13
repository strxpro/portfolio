'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect, useState } from 'react';
import { Tunnel } from './Tunnel';
import { useScrollProgress } from './useScrollProgress';

export function Scene() {
  const scrollRef = useScrollProgress();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setEnabled(false);
      return;
    }
    // Skip 3D on tiny mobile devices for safety
    const tooSmall = window.innerWidth < 380;
    setEnabled(!tooSmall);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    >
      <Canvas
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        dpr={[1, 1.4]}
        camera={{ fov: 70, near: 0.05, far: 220, position: [0, 0, 0] }}
        style={{ background: 'transparent' }}
      >
        <fog attach="fog" args={['#F7F5EF', 8, 38]} />
        <hemisphereLight args={['#FFFFFF', '#DCE2FF', 0.9]} />
        <directionalLight position={[3, 4, 2]} intensity={0.4} color="#FFFFFF" />

        <Suspense fallback={null}>
          <Tunnel scrollRef={scrollRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}
