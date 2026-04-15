"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function AuroraOrbs() {
  const orb1Ref = useRef<THREE.Mesh>(null);
  const orb2Ref = useRef<THREE.Mesh>(null);
  const orb3Ref = useRef<THREE.Mesh>(null);

  const mat1 = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#6366f1"),
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
      }),
    []
  );

  const mat2 = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#8b5cf6"),
        transparent: true,
        opacity: 0.06,
        side: THREE.DoubleSide,
      }),
    []
  );

  const mat3 = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#06b6d4"),
        transparent: true,
        opacity: 0.05,
        side: THREE.DoubleSide,
      }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (orb1Ref.current) {
      orb1Ref.current.position.x = -3 + Math.sin(t * 0.2) * 1.5;
      orb1Ref.current.position.y = 2 + Math.cos(t * 0.15) * 0.8;
      orb1Ref.current.scale.setScalar(1 + Math.sin(t * 0.3) * 0.1);
    }
    if (orb2Ref.current) {
      orb2Ref.current.position.x = 3 + Math.cos(t * 0.18) * 1.2;
      orb2Ref.current.position.y = -1 + Math.sin(t * 0.22) * 0.6;
      orb2Ref.current.scale.setScalar(1 + Math.cos(t * 0.25) * 0.08);
    }
    if (orb3Ref.current) {
      orb3Ref.current.position.x = Math.sin(t * 0.15) * 2;
      orb3Ref.current.position.y = -3 + Math.cos(t * 0.2) * 0.5;
      orb3Ref.current.scale.setScalar(1 + Math.sin(t * 0.35) * 0.12);
    }
  });

  return (
    <>
      <mesh ref={orb1Ref} position={[-3, 2, -8]} material={mat1}>
        <sphereGeometry args={[4, 32, 32]} />
      </mesh>
      <mesh ref={orb2Ref} position={[3, -1, -6]} material={mat2}>
        <sphereGeometry args={[3.5, 32, 32]} />
      </mesh>
      <mesh ref={orb3Ref} position={[0, -3, -5]} material={mat3}>
        <sphereGeometry args={[3, 32, 32]} />
      </mesh>
    </>
  );
}
