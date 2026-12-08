"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";

function Tree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.5, 12]} />
        <meshStandardMaterial color="#7c4a2d" />
      </mesh>
      <mesh position={[0, 0.75, 0]}>
        <coneGeometry args={[0.35, 0.8, 16]} />
        <meshStandardMaterial color="#15803d" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Window({ position, night, width = 0.42 }: { position: [number, number, number]; night: boolean; width?: number }) {
  return (
    <mesh position={position}>
      <planeGeometry args={[width, 0.38]} />
      <meshStandardMaterial
        color={night ? "#fde68a" : "#93c5fd"}
        emissive={night ? "#fbbf24" : "#000000"}
        emissiveIntensity={night ? 1.6 : 0}
        metalness={night ? 0 : 0.6}
        roughness={0.15}
      />
    </mesh>
  );
}

function House({ night }: { night: boolean }) {
  return (
    <group position={[0, -0.6, 0]}>
      <mesh position={[0, -0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.2, 64]} />
        <meshStandardMaterial color={night ? "#14532d" : "#4ade80"} roughness={1} />
      </mesh>
      <mesh position={[-0.35, 0.55, 0]}>
        <boxGeometry args={[2.2, 1.1, 1.6]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.7} />
      </mesh>
      <mesh position={[0.95, 0.85, 0.15]}>
        <boxGeometry args={[1.2, 1.7, 1.3]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
      </mesh>
      <mesh position={[-0.35, 1.13, 0]}>
        <boxGeometry args={[2.4, 0.08, 1.8]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0.95, 1.73, 0.15]}>
        <boxGeometry args={[1.35, 0.08, 1.45]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <Window position={[-0.95, 0.6, 0.801]} night={night} width={0.6} />
      <Window position={[-0.2, 0.6, 0.801]} night={night} width={0.6} />
      <Window position={[0.95, 1.25, 0.801]} night={night} width={0.8} />
      <mesh position={[0.95, 0.38, 0.802]}>
        <planeGeometry args={[0.4, 0.75]} />
        <meshStandardMaterial color="#7c4a2d" />
      </mesh>
      <mesh position={[-0.6, 0.02, 1.45]}>
        <boxGeometry args={[1.4, 0.05, 0.8]} />
        <meshStandardMaterial color="#0ea5e9" emissive="#0369a1" emissiveIntensity={night ? 0.9 : 0.2} metalness={0.3} roughness={0.1} />
      </mesh>
      <mesh position={[0.95, 0.01, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.45, 1.2]} />
        <meshStandardMaterial color="#d6d3d1" />
      </mesh>
      <Tree position={[-2.1, 0, -0.9]} />
      <Tree position={[2.1, 0, -0.7]} scale={1.2} />
      <Tree position={[-2.2, 0, 1.1]} scale={0.8} />
      <Tree position={[2.2, 0, 1.4]} scale={0.9} />
      {night && <pointLight position={[0.95, 0.9, 1.2]} intensity={3} color="#fbbf24" distance={4} />}
    </group>
  );
}

export default function PropertyScene({
  active,
  reducedMotion,
  night,
}: {
  active: boolean;
  reducedMotion: boolean;
  night: boolean;
}) {
  return (
    <Canvas camera={{ position: [5, 3.2, 5.4], fov: 38 }} dpr={[1, 2]} frameloop={active ? "always" : "never"}>
      <color attach="background" args={[night ? "#060b1a" : "#bae6fd"]} />
      <ambientLight intensity={night ? 0.25 : 0.8} />
      <directionalLight position={[4, 6, 3]} intensity={night ? 0.4 : 2.3} color={night ? "#a5b4fc" : "#ffffff"} />
      <House night={night} />
      <ContactShadows position={[0, -0.62, 0]} opacity={0.4} scale={7} blur={2} far={3} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.8}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.3}
      />
    </Canvas>
  );
}
