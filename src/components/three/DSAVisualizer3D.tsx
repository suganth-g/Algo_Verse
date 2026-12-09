import { Canvas } from '@react-three/fiber';
import { Line, OrbitControls, Text } from '@react-three/drei';
import { useTheme } from '../../context/ThemeContext';
import { useSpatialPrefs } from '../../hooks/useSpatialPrefs';
import type { VisualStep, NodeState } from '../../utils/dsaAlgorithms';

function getColor(state: NodeState, isDark: boolean) {
  if (state === 'active') return '#3B82F6';
  if (state === 'done') return '#10B981';
  if (state === 'visited') return isDark ? '#525252' : '#A3A3A3';
  return isDark ? '#FFFFFF' : '#111111';
}

export function DSAVisualizer3D({ step }: { step: VisualStep }) {
  const { theme } = useTheme();
  const { dpr } = useSpatialPrefs();
  const isDark = theme === 'dark';

  return (
    <div className="w-full h-[300px] sm:h-[340px] rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] overflow-hidden">
      <Canvas dpr={dpr} camera={{ position: [0, 0.7, 7.6], fov: 44 }}>
        <ambientLight intensity={isDark ? 0.65 : 0.85} />
        <directionalLight position={[4, 6, 5]} intensity={1.1} />
        <OrbitControls enableZoom={true} enablePan={false} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 4} />

        {step.layout === 'bars' ? (
          <group position={[0, -1.2, 0]}>
            {step.nodes.map((node) => {
              const height = Math.max(0.45, ((node.value ?? 30) / 100) * 2.7);
              const color = getColor(node.state, isDark);
              return (
                <group key={node.id} position={[node.x, 0, node.z]}>
                  <mesh position={[0, height / 2, 0]}>
                    <boxGeometry args={[0.68, height, 0.68]} />
                    <meshStandardMaterial color={color} metalness={0.25} roughness={0.35} />
                  </mesh>
                  <Text
                    position={[0, -0.32, 0.35]}
                    fontSize={0.24}
                    color={isDark ? '#FFFFFF' : '#000000'}
                    anchorX="center"
                    anchorY="middle"
                  >
                    {node.label}
                  </Text>
                </group>
              );
            })}
          </group>
        ) : (
          <group>
            {step.edges.map(([a, b], idx) => {
              const n1 = step.nodes[a];
              const n2 = step.nodes[b];
              if (!n1 || !n2) return null;
              return (
                <Line
                  key={idx}
                  points={[
                    [n1.x, n1.y, n1.z],
                    [n2.x, n2.y, n2.z],
                  ]}
                  color={isDark ? '#525252' : '#A3A3A3'}
                  lineWidth={1.6}
                />
              );
            })}
            {step.nodes.map((node) => {
              const color = getColor(node.state, isDark);
              return (
                <group key={node.id} position={[node.x, node.y, node.z]}>
                  <mesh>
                    <sphereGeometry args={[0.36, 24, 24]} />
                    <meshStandardMaterial
                      color={color}
                      emissive={node.state === 'active' ? '#3B82F6' : '#000000'}
                      emissiveIntensity={node.state === 'active' ? 0.35 : 0}
                      metalness={0.3}
                      roughness={0.3}
                    />
                  </mesh>
                  <Text
                    position={[0, 0, 0.42]}
                    fontSize={0.22}
                    color={node.state === 'active' ? '#FFFFFF' : isDark ? '#000000' : '#FFFFFF'}
                    anchorX="center"
                    anchorY="middle"
                  >
                    {node.label}
                  </Text>
                </group>
              );
            })}
          </group>
        )}
      </Canvas>
    </div>
  );
}
