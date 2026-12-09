import { useMemo, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';
import { useSpatialPrefs } from '../../hooks/useSpatialPrefs';

function InstancedParticles({ count, isDark, reducedMotion }: { count: number; isDark: boolean; reducedMotion: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const r = 4 + ((i * 17) % 100) * 0.08;
      const theta = i * 2.39996;
      const y = (((i * 31) % 100) / 100 - 0.5) * 7;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r - 2,
        speed: 0.15 + (i % 7) * 0.04,
        scale: 0.022 + (i % 5) * 0.008,
        accent: i % 11 === 0,
      };
    });
  }, [count]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i];
      dummy.position.set(
        s.x + Math.sin(t * s.speed + i) * 0.25,
        s.y + Math.cos(t * s.speed * 0.8 + i) * 0.25,
        s.z
      );
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={isDark ? '#A3A3A3' : '#525252'} transparent opacity={0.65} />
    </instancedMesh>
  );
}

function AlgoLattice({ isDark, reducedMotion, scrollRatio }: { isDark: boolean; reducedMotion: boolean; scrollRatio: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer, camera } = useThree();

  const nodes = useMemo<[number, number, number][]>(
    () => [
      [0, 1.5, 0],
      [-1.4, 0.35, 0.5],
      [1.4, 0.35, -0.4],
      [-2.1, -0.95, -0.2],
      [-0.6, -0.95, 0.7],
      [0.7, -0.95, 0.4],
      [2.1, -0.95, -0.6],
    ],
    []
  );

  const edges = useMemo<[number, number][]>(
    () => [
      [0, 1],
      [0, 2],
      [1, 3],
      [1, 4],
      [2, 5],
      [2, 6],
      [4, 5],
    ],
    []
  );

  useFrame(({ clock }) => {
    if (groupRef.current && !reducedMotion) {
      const t = clock.getElapsedTime();
      groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.25 + pointer.x * 0.22;
      groupRef.current.rotation.x = Math.cos(t * 0.2) * 0.08 - pointer.y * 0.14;
      groupRef.current.position.y = -scrollRatio * 1.4;
    }
    camera.position.x += (pointer.x * 0.65 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.35 + 0.2 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  const primaryStroke = isDark ? '#FFFFFF' : '#000000';
  const secondaryStroke = isDark ? '#404040' : '#D4D4D4';

  return (
    <group ref={groupRef}>
      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.2} floatIntensity={0.35}>
        {/* Outer Mathematical Icosahedron Wireframe */}
        <mesh rotation={[0.4, 0.3, 0]}>
          <icosahedronGeometry args={[2.9, 1]} />
          <meshStandardMaterial color={secondaryStroke} wireframe transparent opacity={0.35} />
        </mesh>

        {/* Orbital Ring */}
        <mesh rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[3.4, 0.015, 12, 96]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.45} />
        </mesh>

        {/* Connected Algorithm Graph Nodes */}
        {edges.map(([a, b], idx) => (
          <Line
            key={idx}
            points={[nodes[a], nodes[b]]}
            color={idx === 0 || idx === 6 ? '#3B82F6' : primaryStroke}
            lineWidth={1.2}
            transparent
            opacity={0.55}
          />
        ))}

        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[idx === 0 ? 0.19 : 0.13, 20, 20]} />
            <meshStandardMaterial
              color={idx === 0 ? '#3B82F6' : primaryStroke}
              emissive={idx === 0 ? '#3B82F6' : '#000000'}
              emissiveIntensity={idx === 0 ? 0.45 : 0}
              metalness={0.4}
              roughness={0.25}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

export function HeroUniverseCanvas({ scrollRatio = 0 }: { scrollRatio?: number }) {
  const { theme } = useTheme();
  const { reducedMotion, tabVisible, particleCount, dpr } = useSpatialPrefs();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const isDark = theme === 'dark';
  const active = tabVisible && inView && !reducedMotion;

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.2, 7.5], fov: 46 }}
        frameloop={active ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={isDark ? 0.55 : 0.75} />
        <directionalLight position={[5, 6, 5]} intensity={1.1} color="#FFFFFF" />
        <pointLight position={[-4, -2, 3]} intensity={0.75} color="#3B82F6" />
        <InstancedParticles count={particleCount} isDark={isDark} reducedMotion={reducedMotion} />
        <AlgoLattice isDark={isDark} reducedMotion={reducedMotion} scrollRatio={scrollRatio} />
      </Canvas>
    </div>
  );
}
