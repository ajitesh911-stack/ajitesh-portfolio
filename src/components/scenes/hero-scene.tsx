"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import type { Group, Mesh } from "three";

const barColors = ["#7c5cff", "#39d0ff", "#4ade80", "#f472b6", "#facc15"];

function Screen({ animate }: { animate: boolean }) {
  const bars = useRef<(Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    if (!animate) return;
    bars.current.forEach((bar, index) => {
      if (!bar) return;
      const height = 0.35 + Math.abs(Math.sin(clock.elapsedTime * 0.8 + index)) * 0.45;
      bar.scale.y = height;
      bar.position.y = -0.62 + height / 2;
    });
  });

  return (
    <group position={[0, 1.03, 0.046]}>
      <mesh>
        <planeGeometry args={[3, 1.86]} />
        <meshBasicMaterial color="#070d1c" />
      </mesh>
      <mesh position={[0, 0.8, 0.002]}>
        <planeGeometry args={[3, 0.18]} />
        <meshBasicMaterial color="#111a2f" />
      </mesh>
      {[-1.35, -1.25, -1.15].map((x, index) => (
        <mesh key={x} position={[x, 0.8, 0.004]}>
          <circleGeometry args={[0.028, 16]} />
          <meshBasicMaterial color={["#f87171", "#facc15", "#4ade80"][index]} />
        </mesh>
      ))}
      {[-1, -0.25, 0.5].map((x, index) => (
        <group key={x} position={[x + 0.25, 0.45, 0.003]}>
          <mesh>
            <planeGeometry args={[0.65, 0.34]} />
            <meshBasicMaterial color="#16213a" />
          </mesh>
          <mesh position={[-0.12, 0.02, 0.002]}>
            <planeGeometry args={[0.32, 0.07]} />
            <meshBasicMaterial color={barColors[index]} />
          </mesh>
        </group>
      ))}
      <mesh position={[1.15, 0.45, 0.003]}>
        <planeGeometry args={[0.55, 0.34]} />
        <meshBasicMaterial color="#16213a" />
      </mesh>
      <mesh position={[-0.35, -0.25, 0.003]}>
        <planeGeometry args={[2.1, 0.95]} />
        <meshBasicMaterial color="#0f1830" />
      </mesh>
      {barColors.concat(barColors.slice(0, 3)).map((color, index) => (
        <mesh
          key={index}
          ref={(node) => {
            bars.current[index] = node;
          }}
          position={[-1.18 + index * 0.24, -0.4, 0.006]}
          scale={[1, 0.6, 1]}
        >
          <planeGeometry args={[0.14, 1]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
      <mesh position={[1.1, -0.25, 0.002]}>
        <ringGeometry args={[0.22, 0.36, 48]} />
        <meshBasicMaterial color="#1e293b" />
      </mesh>
      <mesh position={[1.1, -0.25, 0.004]}>
        <ringGeometry args={[0.22, 0.36, 48, 1, 0, Math.PI * 1.4]} />
        <meshBasicMaterial color="#39d0ff" />
      </mesh>
    </group>
  );
}

function Laptop({ animate }: { animate: boolean }) {
  return (
    <group position={[0, -0.75, 0]}>
      <RoundedBox args={[3.3, 0.12, 2.2]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.28} />
      </RoundedBox>
      <mesh position={[0, 0.062, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.8, 1.05]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.062, 0.72]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.1, 0.5]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.35} />
      </mesh>
      <group position={[0, 0.06, -1.08]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[3.3, 2.08, 0.08]} radius={0.05} smoothness={4} position={[0, 1.03, 0]}>
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.28} />
        </RoundedBox>
        <Screen animate={animate} />
      </group>
    </group>
  );
}

function Phone() {
  return (
    <group>
      <RoundedBox args={[0.78, 1.55, 0.08]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#111827" metalness={0.7} roughness={0.25} />
      </RoundedBox>
      <mesh position={[0, 0, 0.042]}>
        <planeGeometry args={[0.68, 1.42]} />
        <meshBasicMaterial color="#0b1224" />
      </mesh>
      <mesh position={[0, 0.38, 0.044]}>
        <circleGeometry args={[0.2, 40]} />
        <meshBasicMaterial color="#7c5cff" />
      </mesh>
      {[0, -0.18, -0.36].map((y, index) => (
        <mesh key={y} position={[0, y - 0.05, 0.044]}>
          <planeGeometry args={[0.5 - index * 0.08, 0.08]} />
          <meshBasicMaterial color={index === 0 ? "#39d0ff" : "#334155"} />
        </mesh>
      ))}
      <mesh position={[0, -0.55, 0.044]}>
        <planeGeometry args={[0.52, 0.14]} />
        <meshBasicMaterial color="#4ade80" />
      </mesh>
    </group>
  );
}

function Rig({ animate }: { animate: boolean }) {
  const group = useRef<Group>(null);
  useFrame(({ pointer }, delta) => {
    if (!group.current || !animate) return;
    const ease = Math.min(delta * 3, 1);
    group.current.rotation.y += (pointer.x * 0.35 - 0.3 - group.current.rotation.y) * ease;
    group.current.rotation.x += (-pointer.y * 0.12 - group.current.rotation.x) * ease;
  });

  const speed = animate ? 1.6 : 0;
  return (
    <group ref={group} rotation={[0, -0.3, 0]}>
      <Laptop animate={animate} />
      <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.8}>
        <group position={[2.25, 0.35, 0.9]} rotation={[0.1, -0.45, 0.08]}>
          <Phone />
        </group>
      </Float>
      <Float speed={speed} rotationIntensity={1.4} floatIntensity={1.2}>
        <mesh position={[-2.05, 1.3, -0.2]}>
          <torusKnotGeometry args={[0.34, 0.11, 160, 24]} />
          <meshStandardMaterial color="#7c5cff" metalness={0.55} roughness={0.15} emissive="#3b1d9a" emissiveIntensity={0.35} />
        </mesh>
      </Float>
      <Float speed={speed} rotationIntensity={1} floatIntensity={1.4}>
        <mesh position={[1.75, 1.75, -0.9]}>
          <icosahedronGeometry args={[0.36, 0]} />
          <meshStandardMaterial color="#39d0ff" metalness={0.3} roughness={0.2} flatShading />
        </mesh>
      </Float>
      <Float speed={speed} rotationIntensity={0.6} floatIntensity={1}>
        <mesh position={[-2.05, -0.3, 1.1]}>
          <sphereGeometry args={[0.24, 48, 48]} />
          <meshStandardMaterial color="#f472b6" metalness={0.4} roughness={0.2} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene({ active, reducedMotion }: { active: boolean; reducedMotion: boolean }) {
  const animate = active && !reducedMotion;
  return (
    <Canvas
      camera={{ position: [0, 1.1, 7.2], fov: 38 }}
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} />
      <pointLight position={[-4, 2, 2]} intensity={30} color="#7c5cff" />
      <pointLight position={[4, -1, 3]} intensity={20} color="#39d0ff" />
      <Rig animate={animate} />
      <ContactShadows position={[0, -1.5, 0]} opacity={0.5} scale={10} blur={2.6} far={4} />
    </Canvas>
  );
}
