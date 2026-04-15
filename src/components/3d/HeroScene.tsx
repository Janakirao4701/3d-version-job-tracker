"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Suspense } from "react";
import AuroraOrbs from "./AuroraOrbs";
import ParticleField from "./ParticleField";
import FloatingScreens from "./FloatingScreens";

export default function HeroScene() {
  return (
    <div className="three-canvas-container">
      <Canvas
        camera={{ position: [0, 1, 10], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} color="#1a1a3e" />
          <directionalLight position={[5, 8, 5]} intensity={0.6} />
          <pointLight position={[-5, 3, 2]} intensity={1.5} color="#8b5cf6" />
          <pointLight position={[5, 1, -2]} intensity={1.5} color="#6366f1" />
          <pointLight position={[0, -2, 5]} intensity={0.8} color="#06b6d4" />

          {/* Scene Objects */}
          <AuroraOrbs />
          <ParticleField />
          <FloatingScreens />
          <Stars
            radius={50}
            depth={50}
            count={1000}
            factor={3}
            saturation={0.3}
            fade
            speed={0.5}
          />

          {/* Floor Grid */}
          <gridHelper
            args={[30, 60, "#1a1a3e", "#101020"]}
            position={[0, -3, 0]}
          />

          {/* Orbit Controls */}
          <OrbitControls
            enableZoom={true}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.4}
            minDistance={5}
            maxDistance={20}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 6}
            target={[0, 0.5, 0]}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
