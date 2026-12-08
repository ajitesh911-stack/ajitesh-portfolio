"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls, RoundedBox } from "@react-three/drei";

export type HeadphoneOptions = {
  body: string;
  cushion: string;
  metallic: boolean;
};

function Headphones({ body, cushion, metallic }: HeadphoneOptions) {
  const shell = { color: body, metalness: metallic ? 0.85 : 0.15, roughness: metallic ? 0.22 : 0.55 };
  return (
    <group position={[0, -0.15, 0]}>
      <mesh position={[0, 0.25, 0]}>
        <torusGeometry args={[1.05, 0.085, 24, 96, Math.PI]} />
        <meshStandardMaterial {...shell} />
      </mesh>
      <mesh position={[0, 0.25, 0]}>
        <torusGeometry args={[0.98, 0.06, 20, 96, Math.PI]} />
        <meshStandardMaterial color={cushion} roughness={0.9} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 1.05, -0.25, 0]}>
          <mesh position={[0, 0.32, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.5, 16]} />
            <meshStandardMaterial color="#9ca3af" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.46, 0.46, 0.3, 64]} />
            <meshStandardMaterial {...shell} />
          </mesh>
          <mesh position={[side * 0.155, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.3, 0.3, 0.02, 64]} />
            <meshStandardMaterial color="#e5e7eb" metalness={1} roughness={0.15} />
          </mesh>
          <mesh position={[-side * 0.2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.32, 0.12, 24, 64]} />
            <meshStandardMaterial color={cushion} roughness={0.95} />
          </mesh>
        </group>
      ))}
      <RoundedBox args={[0.08, 0.22, 0.05]} radius={0.02} position={[1.25, -0.4, 0.15]}>
        <meshStandardMaterial color="#39d0ff" emissive="#39d0ff" emissiveIntensity={1.2} />
      </RoundedBox>
    </group>
  );
}

export default function ProductScene({
  active,
  reducedMotion,
  options,
}: {
  active: boolean;
  reducedMotion: boolean;
  options: HeadphoneOptions;
}) {
  return (
    <Canvas camera={{ position: [2.2, 0.9, 3.4], fov: 40 }} dpr={[1, 2]} frameloop={active ? "always" : "never"}>
      <color attach="background" args={["#0b1224"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 4]} intensity={2.4} />
      <pointLight position={[-3, 1, -2]} intensity={25} color="#7c5cff" />
      <pointLight position={[3, -1, 2]} intensity={12} color="#39d0ff" />
      <Headphones {...options} />
      <ContactShadows position={[0, -1.05, 0]} opacity={0.55} scale={6} blur={2.4} far={2} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={1.4}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}
