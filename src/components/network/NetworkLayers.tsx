import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { NETWORK_LAYERS } from '../../data/networkLayers';
import type { NetworkLayerId, NetworkLayerSpec } from '../../types/portfolio';
import { NetworkNode } from './NetworkNode';

// Build a chamfered octagonal architectural platform geometry once at module scope
function createChamferedSlabGeometry(): THREE.ExtrudeGeometry {
  const w = 2.45;
  const d = 2.15;
  const c = 0.42;

  const shape = new THREE.Shape();
  shape.moveTo(-w + c, -d);
  shape.lineTo(w - c, -d);
  shape.lineTo(w, -d + c);
  shape.lineTo(w, d - c);
  shape.lineTo(w - c, d);
  shape.lineTo(-w + c, d);
  shape.lineTo(-w, d - c);
  shape.lineTo(-w, -d + c);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });

  // Lay flat on XZ plane and center vertically so top face sits cleanly near y = 0
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -0.055, 0);
  return geo;
}

const SLAB_GEO = createChamferedSlabGeometry();
const SLAB_EDGES_GEO = new THREE.EdgesGeometry(SLAB_GEO, 22);
const HIT_PLANE_GEO = new THREE.BoxGeometry(5.1, 0.36, 4.5);

function createInnerEtchGeometry(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const verts = [
    // Subtle architectural crosshair & inset frame
    -2.1, 0.018, 0, 2.1, 0.018, 0,
    0, 0.018, -1.8, 0, 0.018, 1.8,
    -1.75, 0.018, -1.45, 1.75, 0.018, -1.45,
    1.75, 0.018, -1.45, 1.75, 0.018, 1.45,
    1.75, 0.018, 1.45, -1.75, 0.018, 1.45,
    -1.75, 0.018, 1.45, -1.75, 0.018, -1.45,
  ];
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  return geo;
}

const INNER_ETCH_GEO = createInnerEtchGeometry();

interface SingleLayerProps {
  layer: NetworkLayerSpec;
  layerIndex: number;
  isSelected: boolean;
  isHovered: boolean;
  anySelected: boolean;
  reveal: number;
  hubReveal: number;
  connectionsReveal: number;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  layerOffsetsRef: React.MutableRefObject<Record<NetworkLayerId, number>>;
  onHoverLayer: (id: NetworkLayerId | null) => void;
  onSelectLayer: (id: NetworkLayerId) => void;
}

function SingleNetworkLayer({
  layer,
  layerIndex,
  isSelected,
  isHovered,
  anySelected,
  reveal,
  hubReveal,
  connectionsReveal,
  theme,
  reducedMotion,
  layerOffsetsRef,
  onHoverLayer,
  onSelectLayer,
}: SingleLayerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const slabMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const edgeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const etchMatRef = useRef<THREE.LineBasicMaterial>(null);
  const linkMatRef = useRef<THREE.LineBasicMaterial>(null);

  const layerColor = useMemo(() => new THREE.Color(layer.color), [layer.color]);

  // Intra-layer node connection lines
  const internalLinksGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const verts: number[] = [];
    layer.internalEdges.forEach(([aIdx, bIdx]) => {
      const a = layer.nodes[aIdx];
      const b = layer.nodes[bIdx];
      verts.push(a.position[0], 0.12, a.position[2]);
      verts.push(b.position[0], 0.12, b.position[2]);
    });
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    return geo;
  }, [layer]);

  useEffect(() => {
    return () => {
      internalLinksGeo.dispose();
    };
  }, [internalLinksGeo]);

  const highlightStrength = isSelected
    ? 1.0
    : isHovered
    ? 0.9
    : anySelected
    ? 0.22
    : 0.56;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    const floatOffset = reducedMotion
      ? 0
      : Math.sin(t * 0.72 + layerIndex * 1.15) * 0.052;
    const hoverLift = isSelected ? 0.11 : isHovered ? 0.075 : 0;
    const introLift = (1 - reveal) * -0.45;
    const totalOffset = floatOffset + hoverLift + introLift;

    layerOffsetsRef.current[layer.id] = totalOffset;

    if (groupRef.current) {
      const targetY = layer.elevation + totalOffset;
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        targetY,
        8,
        dt
      );
      const targetScale = 0.86 + reveal * 0.14 + (isSelected ? 0.035 : isHovered ? 0.02 : 0);
      const nextScale = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, dt);
      groupRef.current.scale.set(nextScale, Math.max(0.01, reveal), nextScale);
    }

    if (slabMatRef.current) {
      const targetOpacity = (isSelected ? 0.88 : isHovered ? 0.82 : anySelected ? 0.42 : 0.68) * reveal;
      slabMatRef.current.opacity = THREE.MathUtils.damp(
        slabMatRef.current.opacity,
        targetOpacity,
        7,
        dt
      );
      const targetEmissive = (isSelected ? 0.18 : isHovered ? 0.12 : 0.025) * reveal;
      slabMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        slabMatRef.current.emissiveIntensity,
        targetEmissive,
        7,
        dt
      );
    }

    if (edgeMatRef.current) {
      const targetEdgeOpacity = (isSelected ? 0.95 : isHovered ? 0.85 : anySelected ? 0.22 : 0.46) * reveal;
      edgeMatRef.current.opacity = THREE.MathUtils.damp(
        edgeMatRef.current.opacity,
        targetEdgeOpacity,
        8,
        dt
      );
    }

    if (etchMatRef.current) {
      const targetEtch = (isSelected ? 0.26 : isHovered ? 0.2 : 0.09) * reveal;
      etchMatRef.current.opacity = THREE.MathUtils.damp(
        etchMatRef.current.opacity,
        targetEtch,
        7,
        dt
      );
    }

    if (linkMatRef.current) {
      const targetLink = (isSelected ? 0.85 : isHovered ? 0.72 : anySelected ? 0.16 : 0.42) * connectionsReveal;
      linkMatRef.current.opacity = THREE.MathUtils.damp(
        linkMatRef.current.opacity,
        targetLink,
        8,
        dt
      );
    }
  });

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    document.body.style.cursor = 'pointer';
    onHoverLayer(layer.id);
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    document.body.style.cursor = 'auto';
    onHoverLayer(null);
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelectLayer(layer.id);
  };

  return (
    <group ref={groupRef} position={[0, layer.elevation, 0]}>
      {/* Invisible simplified proxy collider for reliable raycasting */}
      <mesh
        geometry={HIT_PLANE_GEO}
        position={[0, 0.1, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <meshBasicMaterial visible={false} />
      </mesh>

      {/* Beveled architectural layer slab: anodized eucalyptus slate in dark, machined slate-titanium in light */}
      <mesh geometry={SLAB_GEO}>
        <meshPhysicalMaterial
          ref={slabMatRef}
          color={theme === 'light' ? '#3F4B50' : '#36423F'}
          emissive={layerColor}
          emissiveIntensity={0.03}
          metalness={theme === 'light' ? 0.56 : 0.48}
          roughness={theme === 'light' ? 0.26 : 0.32}
          clearcoat={theme === 'light' ? 0.72 : 0.55}
          clearcoatRoughness={0.22}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {/* Glowing perimeter edge frame */}
      <lineSegments geometry={SLAB_EDGES_GEO}>
        <lineBasicMaterial
          ref={edgeMatRef}
          color={layer.color}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </lineSegments>

      {/* Subtle etched internal architectural lines */}
      <lineSegments geometry={INNER_ETCH_GEO}>
        <lineBasicMaterial
          ref={etchMatRef}
          color={layer.color}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </lineSegments>

      {/* Intra-layer node connection lines */}
      <lineSegments geometry={internalLinksGeo}>
        <lineBasicMaterial
          ref={linkMatRef}
          color={theme === 'light' ? layer.color : layer.glowColor}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </lineSegments>

      {/* Composite procedural nodes on this layer */}
      {layer.nodes.map((node, nodeIdx) => (
        <NetworkNode
          key={node.id}
          position={node.position}
          color={layer.color}
          glowColor={layer.glowColor}
          isHub={node.isHub}
          scale={node.scale ?? 1}
          highlightStrength={highlightStrength}
          reveal={node.isHub && layer.id === 'connectivity' ? hubReveal : reveal}
          theme={theme}
          reducedMotion={reducedMotion}
          phaseOffset={layerIndex * 1.4 + nodeIdx * 0.7}
        />
      ))}
    </group>
  );
}

interface NetworkLayersProps {
  selectedLayerId: NetworkLayerId | null;
  hoveredLayerId: NetworkLayerId | null;
  layerReveals: Record<NetworkLayerId, number>;
  hubReveal: number;
  connectionsReveal: number;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  layerOffsetsRef: React.MutableRefObject<Record<NetworkLayerId, number>>;
  onHoverLayer: (id: NetworkLayerId | null) => void;
  onSelectLayer: (id: NetworkLayerId) => void;
}

export function NetworkLayers({
  selectedLayerId,
  hoveredLayerId,
  layerReveals,
  hubReveal,
  connectionsReveal,
  theme,
  reducedMotion,
  layerOffsetsRef,
  onHoverLayer,
  onSelectLayer,
}: NetworkLayersProps) {
  return (
    <group>
      {NETWORK_LAYERS.map((layer, index) => (
        <SingleNetworkLayer
          key={layer.id}
          layer={layer}
          layerIndex={index}
          isSelected={selectedLayerId === layer.id}
          isHovered={hoveredLayerId === layer.id}
          anySelected={selectedLayerId !== null}
          reveal={layerReveals[layer.id]}
          hubReveal={hubReveal}
          connectionsReveal={connectionsReveal}
          theme={theme}
          reducedMotion={reducedMotion}
          layerOffsetsRef={layerOffsetsRef}
          onHoverLayer={onHoverLayer}
          onSelectLayer={onSelectLayer}
        />
      ))}
    </group>
  );
}
