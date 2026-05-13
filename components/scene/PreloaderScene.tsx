'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

type Props = { progress: number };

/**
 * Lightweight preloader: a single torus knot that morphs from chaos to
 * a calm centered loop, plus a subtle blue ring. No postprocessing.
 */
function MorphKnot({ progress }: Props) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((s) => {
    const m = ref.current;
    if (!m) return;
    const t = s.clock.elapsedTime;
    const eased = 1 - Math.pow(1 - progress, 3);
    m.rotation.x = t * 0.6 + (1 - eased) * Math.PI * 1.4;
    m.rotation.y = t * 0.4;
    m.scale.setScalar(0.6 + eased * 0.7);
  });

  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[1, 0.18, 96, 12, 2, 3]} />
      <meshToonMaterial color="#3D5BFF" />
    </mesh>
  );
}

function Ring({ progress }: Props) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.z = s.clock.elapsedTime * 0.4;
    const scale = 1.5 + (1 - progress) * 0.5;
    ref.current.scale.set(scale, scale, scale);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.15 + progress * 0.4;
  });
  return (
    <mesh ref={ref} position={[0, 0, -0.5]}>
      <ringGeometry args={[2.2, 2.22, 96]} />
      <meshBasicMaterial color="#0E0E10" transparent side={THREE.DoubleSide} />
    </mesh>
  );
}

function Dots({ progress }: Props) {
  const group = useRef<THREE.Group>(null);
  const COUNT = 24;
  const positions = useMemo(() => {
    return Array.from({ length: COUNT }).map((_, i) => {
      const a = (i / COUNT) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * 2.6, Math.sin(a) * 2.6, 0);
    });
  }, []);

  useFrame((s) => {
    if (!group.current) return;
    group.current.rotation.z = s.clock.elapsedTime * 0.2;
    group.current.children.forEach((c, i) => {
      const phase = i / COUNT;
      const visible = progress > phase;
      c.scale.setScalar(visible ? 1 : 0.2);
    });
  });

  return (
    <group ref={group}>
      {positions.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial color="#3D5BFF" />
        </mesh>
      ))}
    </group>
  );
}

export function PreloaderScene({ progress }: Props) {
  return (
    <Canvas
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.4]}
      camera={{ fov: 50, near: 0.1, far: 50, position: [0, 0, 5] }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 3, 2]} intensity={0.5} />
      <MorphKnot progress={progress} />
      <Ring progress={progress} />
      <Dots progress={progress} />
    </Canvas>
  );
}
