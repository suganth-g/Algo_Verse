import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';
import { useSpatialPrefs } from '../../hooks/useSpatialPrefs';

export type OrbState = 'idle' | 'thinking' | 'responding';

function OrbCore({ state, isDark, reducedMotion }: { state: OrbState; isDark: boolean; reducedMotion: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particleCount = 36;

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    const speed = state === 'thinking' ? 2.6 : state === 'responding' ? 1.5 : 0.6;

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y = t * speed * 0.6;
      coreRef.current.rotation.x = Math.sin(t * speed * 0.4) * 0.25;
      const pulse = state === 'thinking' ? 1 + Math.sin(t * 5) * 0.08 : 1 + Math.sin(t * 2) * 0.03;
      coreRef.current.scale.setScalar(pulse);
    }

    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z = -t * speed * 0.5;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.7) * 0.2;
    }

    if (particlesRef.current) {
      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2 + t * speed * 0.4;
        const radius = 1.45 + Math.sin(t * 2 + i) * 0.08;
        dummy.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle * 2) * 0.35,
          Math.sin(angle) * radius
        );
        dummy.scale.setScalar(0.032);
        dummy.updateMatrix();
        particlesRef.current.setMatrixAt(i, dummy.matrix);
      }
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const baseColor = isDark ? '#FFFFFF' : '#111111';
  const emissive = state === 'idle' ? '#1E3A8A' : '#3B82F6';

  return (
    <group>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.82, 2]} />
        <meshStandardMaterial
          color={baseColor}
          wireframe
          emissive={emissive}
          emissiveIntensity={state === 'thinking' ? 0.9 : 0.35}
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.22, 0.02, 12, 64]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={state === 'thinking' ? 0.9 : 0.45} />
      </mesh>
      <instancedMesh ref={particlesRef} args={[undefined, undefined, particleCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color={state === 'thinking' ? '#3B82F6' : baseColor} />
      </instancedMesh>
    </group>
  );
}

export function AIOrbCanvas({ state }: { state: OrbState }) {
  const { theme } = useTheme();
  const { reducedMotion, tabVisible, dpr } = useSpatialPrefs();

  return (
    <div className="w-full h-36 sm:h-44 rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] overflow-hidden">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 3.8], fov: 42 }}
        frameloop={tabVisible && !reducedMotion ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[2, 3, 4]} intensity={1} color="#3B82F6" />
        <OrbCore state={state} isDark={theme === 'dark'} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
