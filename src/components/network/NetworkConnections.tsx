import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NETWORK_LAYERS, VERTICAL_LINKS } from '../../data/networkLayers';
import type { NetworkLayerId } from '../../types/portfolio';

interface NetworkConnectionsProps {
  activeLayerId: NetworkLayerId | null;
  hoveredLayerId: NetworkLayerId | null;
  connectionsReveal: number; // 0..1
  gridReveal: number; // 0..1
  theme: 'dark' | 'light';
  layerOffsetsRef: React.MutableRefObject<Record<NetworkLayerId, number>>;
}

export function NetworkConnections({
  activeLayerId,
  hoveredLayerId,
  connectionsReveal,
  gridReveal,
  theme,
  layerOffsetsRef,
}: NetworkConnectionsProps) {
  const verticalLinesRef = useRef<THREE.LineSegments>(null);
  const verticalMatRef = useRef<THREE.LineBasicMaterial>(null);
  const gridMatRef = useRef<THREE.LineBasicMaterial>(null);

  const layerMap = useMemo(() => {
    const map: Record<NetworkLayerId, (typeof NETWORK_LAYERS)[number]> = {
      application: NETWORK_LAYERS[0],
      connectivity: NETWORK_LAYERS[1],
      systems: NETWORK_LAYERS[2],
      foundations: NETWORK_LAYERS[3],
    };
    return map;
  }, []);

  // Pre-build BufferGeometry for vertical inter-layer backbone links
  const verticalGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(VERTICAL_LINKS.length * 2 * 3);
    const colors = new Float32Array(VERTICAL_LINKS.length * 2 * 3);
    const tmpColor = new THREE.Color();

    VERTICAL_LINKS.forEach((link, idx) => {
      const fromLayer = layerMap[link.fromLayer];
      const toLayer = layerMap[link.toLayer];
      const fromNode = fromLayer.nodes[link.fromNodeIndex];
      const toNode = toLayer.nodes[link.toNodeIndex];

      const baseIdx = idx * 6;
      positions[baseIdx] = fromNode.position[0];
      positions[baseIdx + 1] = fromLayer.elevation + 0.14;
      positions[baseIdx + 2] = fromNode.position[2];

      positions[baseIdx + 3] = toNode.position[0];
      positions[baseIdx + 4] = toLayer.elevation + 0.04;
      positions[baseIdx + 5] = toNode.position[2];

      tmpColor.set(link.color);
      colors[baseIdx] = tmpColor.r;
      colors[baseIdx + 1] = tmpColor.g;
      colors[baseIdx + 2] = tmpColor.b;
      colors[baseIdx + 3] = tmpColor.r;
      colors[baseIdx + 4] = tmpColor.g;
      colors[baseIdx + 5] = tmpColor.b;
    });

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [layerMap]);

  // Subtle architectural base floor reference grid below Layer 4
  const floorGridGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const size = 9;
    const divisions = 12;
    const step = (size * 2) / divisions;
    const verts: number[] = [];

    for (let i = 0; i <= divisions; i++) {
      const p = -size + i * step;
      verts.push(-size, 0, p, size, 0, p);
      verts.push(p, 0, -size, p, 0, size);
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      verticalGeometry.dispose();
      floorGridGeometry.dispose();
    };
  }, [verticalGeometry, floorGridGeometry]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // Keep vertical backbone endpoints synced with gentle layer breathing motion
    if (verticalLinesRef.current) {
      const posAttr = verticalGeometry.attributes.position as THREE.BufferAttribute;
      const offsets = layerOffsetsRef.current;

      for (let i = 0; i < VERTICAL_LINKS.length; i++) {
        const link = VERTICAL_LINKS[i];
        const fromLayer = layerMap[link.fromLayer];
        const toLayer = layerMap[link.toLayer];
        const fromY = fromLayer.elevation + (offsets[link.fromLayer] || 0) + 0.14;
        const toY = toLayer.elevation + (offsets[link.toLayer] || 0) + 0.04;

        posAttr.setY(i * 2, fromY);
        posAttr.setY(i * 2 + 1, toY);
      }
      posAttr.needsUpdate = true;
    }

    if (verticalMatRef.current) {
      const focused = activeLayerId || hoveredLayerId;
      const targetOpacity = (focused ? 0.34 : 0.24) * connectionsReveal;
      verticalMatRef.current.opacity = THREE.MathUtils.damp(
        verticalMatRef.current.opacity,
        targetOpacity,
        6,
        dt
      );
    }

    if (gridMatRef.current) {
      gridMatRef.current.opacity = THREE.MathUtils.damp(
        gridMatRef.current.opacity,
        0.13 * gridReveal,
        5,
        dt
      );
    }
  });

  return (
    <group>
      {/* Vertical backbone connections between layers */}
      <lineSegments ref={verticalLinesRef} geometry={verticalGeometry}>
        <lineBasicMaterial
          ref={verticalMatRef}
          vertexColors
          transparent
          opacity={0}
          depthWrite={false}
        />
      </lineSegments>

      {/* Architectural reference grid beneath Layer 4 */}
      <lineSegments
        geometry={floorGridGeometry}
        position={[0, -3.35, 0]}
      >
        <lineBasicMaterial
          ref={gridMatRef}
          color={theme === 'light' ? '#95ABA2' : '#526661'}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
