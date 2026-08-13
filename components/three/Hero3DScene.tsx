"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { initScenePointer, scenePointer } from "./scenePointer";

function GlassCore() {
  const group = useRef<THREE.Group>(null);
  const reduceMotion = useReducedMotion();
  const elapsed = useRef(0);

  useEffect(() => {
    const cleanup = initScenePointer();
    return cleanup;
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;

    elapsed.current += delta;
    const t = elapsed.current;
    const damp = reduceMotion ? 0 : Math.min(delta * 3.2, 1);

    if (reduceMotion) {
      g.rotation.x += (0 - g.rotation.x) * 0.04;
      g.rotation.y += (0 - g.rotation.y) * 0.04;
      return;
    }

    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      scenePointer.y * 0.35 + Math.sin(t * 0.25) * 0.08,
      damp
    );
    g.rotation.y = THREE.MathUtils.lerp(
      g.rotation.y,
      scenePointer.x * 0.45 + Math.cos(t * 0.2) * 0.12,
      damp
    );
  });

  return (
    <group ref={group}>
      <Float
        speed={reduceMotion ? 0 : 1.6}
        rotationIntensity={reduceMotion ? 0 : 0.7}
        floatIntensity={reduceMotion ? 0 : 1.4}
      >
        <mesh>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshPhysicalMaterial
            color="#eaf6ff"
            transmission={1}
            thickness={0.85}
            roughness={0.06}
            ior={1.5}
            attenuationColor="#0088ff"
            attenuationDistance={1.4}
            clearcoat={1}
            clearcoatRoughness={0.15}
            flatShading
            envMapIntensity={1.3}
          />
        </mesh>
      </Float>

      <Float
        speed={reduceMotion ? 0 : 2.2}
        rotationIntensity={reduceMotion ? 0 : 1.1}
        floatIntensity={reduceMotion ? 0 : 0.9}
      >
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[2.05, 0.085, 24, 96]} />
          <meshPhysicalMaterial
            color="#0088ff"
            metalness={0.95}
            roughness={0.18}
            envMapIntensity={1.6}
          />
        </mesh>
      </Float>

      {[-1.9, 1.7, 0.4].map((x, i) => (
        <Float
          key={i}
          speed={reduceMotion ? 0 : 2.6}
          rotationIntensity={reduceMotion ? 0 : 0.8}
          floatIntensity={reduceMotion ? 0 : 1.2}
        >
          <mesh position={[x, i % 2 === 0 ? 1.35 : -1.5, 0.6]} scale={0.32}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transmission={0.9}
              thickness={0.5}
              roughness={0.08}
              ior={1.45}
              attenuationColor="#0088ff"
              attenuationDistance={0.8}
              clearcoat={1}
              envMapIntensity={1.2}
            />
          </mesh>
        </Float>
      ))}

      <Sparkles
        count={reduceMotion ? 0 : 42}
        scale={7}
        size={2.4}
        speed={reduceMotion ? 0 : 0.35}
        opacity={0.5}
        color="#0088ff"
        position={[0, 0, -1]}
      />
    </group>
  );
}

function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <mesh position={[4, 2, 0]}>
        <planeGeometry args={[2, 2]} />
        <meshBasicMaterial color="#cfe8ff" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-4, -1, 2]}>
        <planeGeometry args={[2, 2]} />
        <meshBasicMaterial color="#bcdcff" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 3, -3]}>
        <boxGeometry args={[2.4, 1.6, 0.2]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </Environment>
  );
}

export default function Hero3DScene() {
  return (
    <div
      className="h-full w-full"
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 5, 4]} intensity={1.4} />
        <pointLight position={[4.5, 3, 5]} intensity={42} color="#0088ff" />
        <pointLight position={[-4, -2, 3]} intensity={16} color="#ff7902" />
        <StudioEnvironment />
        <GlassCore />
      </Canvas>
    </div>
  );
}
