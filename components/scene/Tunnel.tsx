'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

type Props = {
  scrollRef: React.MutableRefObject<number>;
};

/**
 * Curve definition — a serpentine, gently looping path through 3D space.
 * Camera glides along this curve as the user scrolls; "rooms" sit on the
 * sides at fixed `t` values along the curve.
 */
const POINTS = [
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(2, 0.6, -10),
  new THREE.Vector3(-2.4, -0.4, -22),
  new THREE.Vector3(2.6, 0.5, -34),
  new THREE.Vector3(-1.8, 1.0, -46),
  new THREE.Vector3(1.4, -0.6, -58),
  new THREE.Vector3(-0.6, 0.4, -70),
  new THREE.Vector3(0, 0, -82),
];

export const TUNNEL_CURVE = new THREE.CatmullRomCurve3(POINTS, false, 'catmullrom', 0.5);

/** Section progress points along the curve (0..1) */
export const ROOMS = {
  hero: 0.04,
  about: 0.22,
  work: 0.42,
  skills: 0.66,
  contact: 0.86,
} as const;

function TunnelTube() {
  const geom = useMemo(() => {
    return new THREE.TubeGeometry(TUNNEL_CURVE, 480, 4.6, 28, false);
  }, []);

  return (
    <mesh geometry={geom}>
      {/* inside surface — tunel ma być widoczny od środka */}
      <meshBasicMaterial
        color="#FFFFFF"
        side={THREE.BackSide}
        transparent
        opacity={1}
      />
    </mesh>
  );
}

function TunnelGrid() {
  /** Cartoon ribs — niebieskie pierścienie wzdłuż tunelu */
  const ribs = useMemo(() => {
    const arr: { position: THREE.Vector3; rotation: THREE.Euler; key: number }[] = [];
    const RIBS = 80;
    for (let i = 1; i < RIBS; i++) {
      const t = i / RIBS;
      const p = TUNNEL_CURVE.getPointAt(t);
      const tan = TUNNEL_CURVE.getTangentAt(t);
      const rotation = new THREE.Euler();
      const m = new THREE.Matrix4();
      m.lookAt(new THREE.Vector3(0, 0, 0), tan, new THREE.Vector3(0, 1, 0));
      rotation.setFromRotationMatrix(m);
      arr.push({ position: p, rotation, key: i });
    }
    return arr;
  }, []);

  return (
    <group>
      {ribs.map((r) => (
        <mesh key={r.key} position={r.position} rotation={r.rotation}>
          <torusGeometry args={[4.55, 0.012, 6, 48]} />
          <meshBasicMaterial color="#3D5BFF" transparent opacity={0.32} />
        </mesh>
      ))}
    </group>
  );
}

function TunnelStripes() {
  /** Cienkie pionowe linie wewnątrz tunelu — nadają poczucie ruchu */
  const lines = useMemo(() => {
    const arr: { points: THREE.Vector3[]; key: number }[] = [];
    const COUNT = 12;
    const SAMPLES = 240;
    for (let i = 0; i < COUNT; i++) {
      const angle = (i / COUNT) * Math.PI * 2;
      const points: THREE.Vector3[] = [];
      for (let s = 0; s <= SAMPLES; s++) {
        const t = s / SAMPLES;
        const center = TUNNEL_CURVE.getPointAt(t);
        const tan = TUNNEL_CURVE.getTangentAt(t).normalize();
        const up = new THREE.Vector3(0, 1, 0);
        const right = new THREE.Vector3().crossVectors(tan, up).normalize();
        const localUp = new THREE.Vector3().crossVectors(right, tan).normalize();
        const radius = 4.45;
        const offset = right
          .clone()
          .multiplyScalar(Math.cos(angle) * radius)
          .add(localUp.multiplyScalar(Math.sin(angle) * radius));
        points.push(center.add(offset));
      }
      arr.push({ points, key: i });
    }
    return arr;
  }, []);

  return (
    <group>
      {lines.map((l) => {
        const geom = new THREE.BufferGeometry().setFromPoints(l.points);
        return (
          <line key={l.key}>
            <primitive object={geom} attach="geometry" />
            <lineBasicMaterial color="#0E0E10" transparent opacity={0.04} />
          </line>
        );
      })}
    </group>
  );
}

function Room({
  t,
  side,
  shape,
  color,
  scrollRef,
}: {
  t: number;
  side: 'left' | 'right';
  shape: 'cube' | 'sphere' | 'octa' | 'torus' | 'cone';
  color: string;
  scrollRef: React.MutableRefObject<number>;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const center = useMemo(() => TUNNEL_CURVE.getPointAt(t), [t]);
  const tan = useMemo(() => TUNNEL_CURVE.getTangentAt(t).normalize(), [t]);
  const right = useMemo(() => {
    const up = new THREE.Vector3(0, 1, 0);
    return new THREE.Vector3().crossVectors(tan, up).normalize();
  }, [tan]);
  const offset = useMemo(() => {
    const sign = side === 'left' ? -1 : 1;
    return right.clone().multiplyScalar(2.6 * sign);
  }, [right, side]);
  const position = useMemo(() => center.clone().add(offset), [center, offset]);

  useFrame((s) => {
    if (!ref.current) return;
    const tt = s.clock.elapsedTime;
    const scroll = scrollRef.current;
    ref.current.rotation.x = tt * 0.3 + scroll * Math.PI;
    ref.current.rotation.y = tt * 0.2;
    ref.current.position.y = position.y + Math.sin(tt * 0.6 + t * 8) * 0.18;
  });

  return (
    <mesh ref={ref} position={position}>
      {shape === 'cube' && <boxGeometry args={[0.9, 0.9, 0.9]} />}
      {shape === 'sphere' && <icosahedronGeometry args={[0.55, 0]} />}
      {shape === 'octa' && <octahedronGeometry args={[0.65, 0]} />}
      {shape === 'torus' && <torusGeometry args={[0.55, 0.18, 12, 32]} />}
      {shape === 'cone' && <coneGeometry args={[0.55, 0.95, 6]} />}
      <meshToonMaterial color={color} />
    </mesh>
  );
}

function CameraOnCurve({ scrollRef }: Props) {
  const { camera, mouse } = useThree();

  useFrame(() => {
    const p = scrollRef.current;
    // Scroll maps to a portion of the curve; we leave a margin at each end
    const t = THREE.MathUtils.clamp(p * 0.96 + 0.02, 0, 1);
    const lookAhead = THREE.MathUtils.clamp(t + 0.018, 0, 1);

    const point = TUNNEL_CURVE.getPointAt(t);
    const target = TUNNEL_CURVE.getPointAt(lookAhead);

    // mild mouse parallax — drobny offset poprzeczny
    const tan = TUNNEL_CURVE.getTangentAt(t).normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const right = new THREE.Vector3().crossVectors(tan, up).normalize();
    const sway = right.clone().multiplyScalar(mouse.x * 0.4).add(up.clone().multiplyScalar(mouse.y * 0.25));

    camera.position.lerp(point.clone().add(sway), 0.12);
    camera.lookAt(target);
  });

  return null;
}

export function Tunnel({ scrollRef }: Props) {
  return (
    <>
      <TunnelTube />
      <TunnelGrid />
      <TunnelStripes />

      {/* Rooms — low-poly cartoon shapes flanking the curve */}
      <Room t={ROOMS.about} side="left" shape="cube" color="#3D5BFF" scrollRef={scrollRef} />
      <Room t={ROOMS.about} side="right" shape="sphere" color="#0E0E10" scrollRef={scrollRef} />

      <Room t={ROOMS.work} side="left" shape="octa" color="#3D5BFF" scrollRef={scrollRef} />
      <Room t={ROOMS.work} side="right" shape="torus" color="#0E0E10" scrollRef={scrollRef} />
      <Room t={ROOMS.work + 0.06} side="left" shape="cone" color="#3D5BFF" scrollRef={scrollRef} />

      <Room t={ROOMS.skills} side="left" shape="torus" color="#0E0E10" scrollRef={scrollRef} />
      <Room t={ROOMS.skills} side="right" shape="octa" color="#3D5BFF" scrollRef={scrollRef} />

      <Room t={ROOMS.contact} side="left" shape="sphere" color="#3D5BFF" scrollRef={scrollRef} />
      <Room t={ROOMS.contact} side="right" shape="cube" color="#0E0E10" scrollRef={scrollRef} />

      <CameraOnCurve scrollRef={scrollRef} />
    </>
  );
}
