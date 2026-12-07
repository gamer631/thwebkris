"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function DigitalMatter() {
  const mesh = useRef<Mesh | null>(null);

  useFrame((state, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += delta * 0.09;
    mesh.current.rotation.y += delta * 0.14;
    mesh.current.rotation.z = state.pointer.x * 0.12;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.28} floatIntensity={0.45}>
      <Sphere ref={mesh} args={[1, 96, 96]} scale={1.48}>
        <MeshDistortMaterial
          color="#526fff"
          roughness={0.18}
          metalness={0.72}
          distort={0.38}
          speed={1.8}
          radius={1}
        />
      </Sphere>
    </Float>
  );
}

export function HeroExperience() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art-fallback">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />
        <div className="core-shape" />
      </div>
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<div className="hero-art-fallback" />}
      >
        <Stars radius={7} depth={2.5} count={260} factor={2.2} saturation={0.25} fade speed={0.35} />
        <ambientLight intensity={1.15} />
        <directionalLight position={[3, 4, 5]} intensity={2.4} color="#dce5ff" />
        <pointLight position={[-3, -2, 1]} intensity={3.5} color="#7c4dff" />
        <DigitalMatter />
      </Canvas>
      <div className="hero-art-label">DIGITAL<br />MATTER / 001</div>
    </div>
  );
}
