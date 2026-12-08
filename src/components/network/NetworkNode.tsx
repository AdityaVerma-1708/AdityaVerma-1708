import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Shared module-level geometries to minimize draw-call overhead and GPU allocations
const BASE_HEX_GEO = new THREE.CylinderGeometry(0.15, 0.18, 0.08, 6);
const COLLAR_GEO = new THREE.TorusGeometry(0.155, 0.014, 10, 24);
const CORE_OCTA_GEO = new THREE.OctahedronGeometry(0.11, 0);
const HUB_ICOSA_GEO = new THREE.IcosahedronGeometry(0.155, 0);
const HUB_ORBIT_RING_GEO = new THREE.TorusGeometry(0.28, 0.011, 10, 36);
const BEACON_PIN_GEO = new THREE.CylinderGeometry(0.012, 0.025, 0.14, 6);

interface NetworkNodeProps {
  position: [number, number, number];
  color: string;
  glowColor: string;
  isHub?: boolean;
  scale?: number;
  highlightStrength: number; // 0 = dimmed, 0.55 = default, 1.0 = active/hovered
  reveal: number; // 0..1 intro animation progress
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  phaseOffset: number;
}

export function NetworkNode({
  position,
  color,
  glowColor,
  isHub = false,
  scale = 1,
  highlightStrength,
  reveal,
  theme,
  reducedMotion,
  phaseOffset,
}: NetworkNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Mesh>(null);
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const collarMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const orbitMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const baseColor = useMemo(() => new THREE.Color(color), [color]);
  const brightColor = useMemo(() => new THREE.Color(glowColor), [glowColor]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetScale = scale * Math.max(0.001, reveal) * (0.94 + highlightStrength * 0.14);
      const nextScale = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, dt);
      groupRef.current.scale.setScalar(nextScale);
    }

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y += dt * (isHub ? 0.55 : 0.35);
      coreRef.current.position.y = 0.15 + Math.sin(t * 1.4 + phaseOffset) * 0.018;
    }

    if (orbitRef.current && !reducedMotion) {
      orbitRef.current.rotation.z = t * 0.45 + phaseOffset;
      orbitRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.6 + phaseOffset) * 0.18;
    }

    if (coreMatRef.current) {
      const targetEmissive = isHub
        ? 0.45 + highlightStrength * 1.15
        : 0.25 + highlightStrength * 0.95;
      coreMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        coreMatRef.current.emissiveIntensity,
        targetEmissive * reveal,
        7,
        dt
      );
    }

    if (collarMatRef.current) {
      const targetCollar = 0.15 + highlightStrength * 0.65;
      collarMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        collarMatRef.current.emissiveIntensity,
        targetCollar * reveal,
        7,
        dt
      );
    }

    if (orbitMatRef.current) {
      const targetOrbit = 0.2 + highlightStrength * 0.8;
      orbitMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        orbitMatRef.current.emissiveIntensity,
        targetOrbit * reveal,
        7,
        dt
      );
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Part 1: Anodized hexagonal metallic pedestal (bottom-flush on layer slab) */}
      <mesh geometry={BASE_HEX_GEO} position={[0, 0.04, 0]}>
        <meshStandardMaterial
          color={theme === 'light' ? '#364743' : '#252E2C'}
          metalness={0.78}
          roughness={0.28}
        />
      </mesh>

      {/* Part 2: Metallic collar rim */}
      <mesh
        geometry={COLLAR_GEO}
        position={[0, 0.085, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          ref={collarMatRef}
          color={baseColor}
          emissive={baseColor}
          emissiveIntensity={0.35}
          metalness={0.65}
          roughness={0.22}
        />
      </mesh>

      {/* Part 3: Faceted luminous core */}
      <mesh
        ref={coreRef}
        geometry={isHub ? HUB_ICOSA_GEO : CORE_OCTA_GEO}
        position={[0, 0.15, 0]}
      >
        <meshStandardMaterial
          ref={coreMatRef}
          color={brightColor}
          emissive={baseColor}
          emissiveIntensity={0.65}
          metalness={0.25}
          roughness={0.18}
        />
      </mesh>

      {/* Part 4 (Hubs): Orbital signal ring and vertical beacon pin */}
      {isHub && (
        <>
          <mesh
            ref={orbitRef}
            geometry={HUB_ORBIT_RING_GEO}
            position={[0, 0.15, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshStandardMaterial
              ref={orbitMatRef}
              color={brightColor}
              emissive={baseColor}
              emissiveIntensity={0.5}
              metalness={0.75}
              roughness={0.2}
            />
          </mesh>
          <mesh geometry={BEACON_PIN_GEO} position={[0, 0.34, 0]}>
            <meshStandardMaterial
              color="#CBD5E1"
              emissive={baseColor}
              emissiveIntensity={0.3}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        </>
      )}
    </group>
  );
}
