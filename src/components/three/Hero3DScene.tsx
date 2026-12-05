"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function RoccoCrestAndCulinaryOrbits() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Smooth pointer parallax
      const targetX = state.pointer.x * 0.25;
      const targetY = state.pointer.y * 0.16;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX + Math.sin(t * 0.25) * 0.15,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -targetY * 0.6,
        0.04
      );
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.18;
      outerRingRef.current.rotation.x = Math.sin(t * 0.3) * 0.25;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.24;
      innerRingRef.current.rotation.y = Math.cos(t * 0.35) * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[1.9, 0.1, 0]}>
      {/* 3D Restaurant Crest / Emblem */}
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
        <mesh ref={outerRingRef}>
          <torusGeometry args={[1.45, 0.03, 24, 96]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        <mesh ref={innerRingRef}>
          <torusGeometry args={[1.1, 0.022, 24, 84]} />
          <meshStandardMaterial
            color="#E8C97A"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>

        {/* Emerald Gem Core */}
        <mesh>
          <octahedronGeometry args={[0.52, 0]} />
          <meshPhysicalMaterial
            color="#0E5A44"
            metalness={0.2}
            roughness={0.08}
            transmission={0.35}
            thickness={0.8}
            clearcoat={1}
          />
        </mesh>

        {/* Gold Monogram Halo */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72, 0.015, 16, 64]} />
          <meshStandardMaterial
            color="#F3E3B4"
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>
      </Float>

      {/* Floating 3D Culinary Elements: Stylized Artisanal Pizza Disc */}
      <Float speed={2.1} rotationIntensity={0.6} floatIntensity={0.7} position={[-2.1, 1.05, -0.6]}>
        <group rotation={[0.45, 0.3, 0.2]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.44, 0.05, 32]} />
            <meshStandardMaterial color="#C89B54" roughness={0.65} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.36, 0.36, 0.02, 32]} />
            <meshStandardMaterial color="#A8291E" roughness={0.5} />
          </mesh>
          <mesh position={[0.1, 0.045, 0.08]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color="#F6EFE2" roughness={0.35} />
          </mesh>
          <mesh position={[-0.12, 0.045, -0.06]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshStandardMaterial color="#14634D" roughness={0.4} />
          </mesh>
        </group>
      </Float>

      {/* Floating 3D Cocktail / Mocktail Coupe */}
      <Float speed={1.9} rotationIntensity={0.4} floatIntensity={0.6} position={[-1.4, -1.15, 0.4]}>
        <group rotation={[0.15, 0, -0.18]}>
          {/* Bowl */}
          <mesh position={[0, 0.22, 0]}>
            <coneGeometry args={[0.28, 0.24, 32, 1, true]} />
            <meshPhysicalMaterial
              color="#E8C97A"
              metalness={0.4}
              roughness={0.1}
              transparent
              opacity={0.75}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Stem */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.35, 16]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Base */}
          <mesh position={[0, -0.18, 0]}>
            <cylinderGeometry args={[0.16, 0.18, 0.02, 24]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      </Float>

      {/* Floating Brass Spice Sphere */}
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.8} position={[1.45, -1.0, 0.5]}>
        <mesh>
          <icosahedronGeometry args={[0.16, 1]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.92} roughness={0.2} />
        </mesh>
      </Float>
    </group>
  );
}

export function Hero3DScene() {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none opacity-85">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#F3E3B4" />
        <pointLight position={[-4, -2, 3]} intensity={1.2} color="#10B981" />
        <pointLight position={[3, 2, 4]} intensity={1.4} color="#D4AF37" />
        <Environment resolution={128}>
          <Lightformer form="ring" intensity={2.2} color="#F3E3B4" position={[4, 4, 4]} scale={5} />
          <Lightformer form="rect" intensity={1.4} color="#10B981" position={[-5, -2, 3]} scale={[6, 3, 1]} />
        </Environment>
        <RoccoCrestAndCulinaryOrbits />
        <Sparkles
          count={48}
          scale={[10, 6, 4]}
          size={1.8}
          speed={0.35}
          opacity={0.45}
          color="#E8C97A"
        />
      </Canvas>
    </div>
  );
}
