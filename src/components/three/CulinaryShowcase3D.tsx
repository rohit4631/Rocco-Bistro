"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

export type ShowcaseModelKey = "pizza" | "tandoori" | "pasta" | "beverage";

function PizzaModel() {
  return (
    <group rotation={[0.25, 0, 0]}>
      {/* Dark Slate Board */}
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[1.65, 1.7, 0.08, 48]} />
        <meshStandardMaterial color="#16191D" roughness={0.75} metalness={0.2} />
      </mesh>
      {/* Artisanal Crust */}
      <mesh position={[0, 0.0, 0]}>
        <cylinderGeometry args={[1.3, 1.32, 0.08, 48]} />
        <meshStandardMaterial color="#C8934A" roughness={0.72} />
      </mesh>
      {/* Crust Rim */}
      <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.24, 0.09, 20, 64]} />
        <meshStandardMaterial color="#B87E35" roughness={0.7} />
      </mesh>
      {/* Tomato Sauce */}
      <mesh position={[0, 0.045, 0]}>
        <cylinderGeometry args={[1.15, 1.15, 0.02, 48]} />
        <meshStandardMaterial color="#9E251B" roughness={0.45} />
      </mesh>
      {/* Mozzarella Medallions */}
      {[
        [0.45, 0.35],
        [-0.5, 0.3],
        [0.1, -0.55],
        [-0.45, -0.45],
        [0.65, -0.25],
        [0, 0.1],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 0.07, z]}>
          <cylinderGeometry args={[0.2, 0.22, 0.03, 24]} />
          <meshStandardMaterial color="#F5EFE0" roughness={0.35} />
        </mesh>
      ))}
      {/* Fresh Basil Accents */}
      {[
        [0.25, 0.15],
        [-0.25, 0.48],
        [0.35, -0.45],
        [-0.55, -0.1],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 0.1, z]} rotation={[0.2, idx * 1.1, 0.1]}>
          <boxGeometry args={[0.18, 0.02, 0.11]} />
          <meshStandardMaterial color="#166534" roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

function TandooriPlatterModel() {
  return (
    <group rotation={[0.22, 0, 0]}>
      {/* Brass-Rimmed Stoneware Platter */}
      <mesh position={[0, -0.08, 0]}>
        <cylinderGeometry args={[1.6, 1.45, 0.1, 48]} />
        <meshStandardMaterial color="#14171B" roughness={0.6} metalness={0.3} />
      </mesh>
      <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.58, 0.025, 16, 64]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Charred Tandoori Pieces */}
      {[
        [-0.45, 0.25, 0.3],
        [0.38, 0.3, -0.2],
        [-0.2, -0.45, 0.5],
        [0.45, -0.35, -0.4],
      ].map(([x, z, rot], idx) => (
        <mesh key={idx} position={[x, 0.14, z]} rotation={[0.2, rot, 0.1]}>
          <capsuleGeometry args={[0.22, 0.35, 12, 24]} />
          <meshStandardMaterial color="#A6341B" roughness={0.55} />
        </mesh>
      ))}
      {/* Hammered Brass Chutney Bowl */}
      <mesh position={[0.05, 0.08, 0.05]}>
        <cylinderGeometry args={[0.3, 0.2, 0.22, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0.05, 0.19, 0.05]}>
        <cylinderGeometry args={[0.26, 0.26, 0.02, 32]} />
        <meshStandardMaterial color="#15803D" roughness={0.4} />
      </mesh>
    </group>
  );
}

function PastaBowlModel() {
  return (
    <group rotation={[0.2, 0, 0]}>
      {/* Matte Black Ceramic Bowl */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[1.45, 0.85, 0.55, 48]} />
        <meshStandardMaterial color="#121417" roughness={0.45} metalness={0.25} />
      </mesh>
      {/* Gold Rim */}
      <mesh position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.45, 0.02, 16, 64]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Creamy Sauce & Pasta Mound */}
      <mesh position={[0, 0.24, 0]}>
        <sphereGeometry args={[1.05, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.6]} />
        <meshStandardMaterial color="#E6D2A2" roughness={0.45} />
      </mesh>
      {/* Artisanal Pasta Ribbons */}
      {[0, 0.7, 1.4, 2.1, 2.8].map((angle, idx) => (
        <mesh
          key={idx}
          position={[Math.cos(angle) * 0.35, 0.36, Math.sin(angle) * 0.35]}
          rotation={[0.4, angle, 0.3]}
        >
          <torusGeometry args={[0.26, 0.055, 12, 32]} />
          <meshStandardMaterial color="#DFC07C" roughness={0.4} />
        </mesh>
      ))}
      {/* Herb Garnish */}
      <mesh position={[0, 0.52, 0]}>
        <octahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial color="#15803D" roughness={0.4} />
      </mesh>
    </group>
  );
}

function BeverageCoupeModel() {
  return (
    <group position={[0, -0.25, 0]}>
      {/* Crystal Coupe Bowl */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.92, 0.14, 0.65, 48, 1, true]} />
        <meshPhysicalMaterial
          color="#E8F5EF"
          roughness={0.05}
          metalness={0.05}
          transmission={0.75}
          thickness={0.4}
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Emerald Botanical Liquid */}
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.84, 0.2, 0.48, 48]} />
        <meshPhysicalMaterial
          color="#0F6B4E"
          roughness={0.1}
          transmission={0.45}
          thickness={0.6}
        />
      </mesh>
      {/* Gold Rim */}
      <mesh position={[0, 1.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.92, 0.018, 16, 64]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.15} />
      </mesh>
      {/* Stem & Base */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.045, 0.055, 1.0, 24]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.52, 0.56, 0.06, 40]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

function RotatingStage({ model, autoRotate }: { model: ShowcaseModelKey; autoRotate: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current && autoRotate) {
      ref.current.rotation.y += delta * 0.45;
    }
  });

  return (
    <group ref={ref}>
      {model === "pizza" && <PizzaModel />}
      {model === "tandoori" && <TandooriPlatterModel />}
      {model === "pasta" && <PastaBowlModel />}
      {model === "beverage" && <BeverageCoupeModel />}
    </group>
  );
}

export function CulinaryShowcase3D({
  model,
  autoRotate,
}: {
  model: ShowcaseModelKey;
  autoRotate: boolean;
}) {
  return (
    <div className="h-[360px] sm:h-[430px] w-full rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#0E1216] to-[#060708] overflow-hidden relative">
      <Canvas camera={{ position: [0, 2.2, 4.2], fov: 38 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.55} />
        <spotLight position={[4, 6, 4]} angle={0.4} penumbra={0.8} intensity={2.2} color="#F3E3B4" />
        <pointLight position={[-3, 2, -3]} intensity={1.1} color="#10B981" />
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={2.4} color="#F3E3B4" position={[3, 5, 4]} scale={[6, 4, 1]} />
          <Lightformer form="ring" intensity={1.4} color="#10B981" position={[-4, 2, -3]} scale={4} />
        </Environment>
        <RotatingStage model={model} autoRotate={autoRotate} />
        <ContactShadows position={[0, -0.5, 0]} opacity={0.55} scale={6} blur={2.4} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.2}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#9E988C]">
        <span>Drag to Rotate 360°</span>
        <span className="text-[#D4AF37]">Interactive 3D Stage</span>
      </div>
    </div>
  );
}
