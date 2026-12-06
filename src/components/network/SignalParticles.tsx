import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NETWORK_LAYERS, VERTICAL_LINKS } from '../../data/networkLayers';
import type { NetworkLayerId } from '../../types/portfolio';

// Module-level scratch objects: zero GC allocations inside useFrame
const _dummy = new THREE.Object3D();
const _posA = new THREE.Vector3();
const _posB = new THREE.Vector3();
const _pos = new THREE.Vector3();
const _color = new THREE.Color();

const PARTICLE_GEO = new THREE.OctahedronGeometry(0.048, 0);

interface ParticleTrack {
  kind: 'horizontal' | 'vertical';
  layerId: NetworkLayerId;
  toLayerId?: NetworkLayerId;
  from: [number, number, number];
  to: [number, number, number];
  speed: number;
  offset: number;
  direction: 1 | -1;
  color: string;
}

interface SignalParticlesProps {
  activeLayerId: NetworkLayerId | null;
  hoveredLayerId: NetworkLayerId | null;
  reveal: number; // 0..1
  isCompact: boolean;
  reducedMotion: boolean;
  layerOffsetsRef: React.MutableRefObject<Record<NetworkLayerId, number>>;
}

export function SignalParticles({
  activeLayerId,
  hoveredLayerId,
  reveal,
  isCompact,
  reducedMotion,
  layerOffsetsRef,
}: SignalParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const tracks = useMemo<ParticleTrack[]>(() => {
    const list: ParticleTrack[] = [];
    const layerMap: Record<NetworkLayerId, (typeof NETWORK_LAYERS)[number]> = {
      application: NETWORK_LAYERS[0],
      connectivity: NETWORK_LAYERS[1],
      systems: NETWORK_LAYERS[2],
      foundations: NETWORK_LAYERS[3],
    };

    // Horizontal intra-layer signal paths (disciplined count)
    const perLayerHorizontal = isCompact ? 2 : 4;
    NETWORK_LAYERS.forEach((layer, layerIdx) => {
      for (let i = 0; i < perLayerHorizontal; i++) {
        const edge = layer.internalEdges[(i * 2) % layer.internalEdges.length];
        const a = layer.nodes[edge[0]];
        const b = layer.nodes[edge[1]];
        list.push({
          kind: 'horizontal',
          layerId: layer.id,
          from: [a.position[0], layer.elevation + 0.14, a.position[2]],
          to: [b.position[0], layer.elevation + 0.14, b.position[2]],
          speed: 0.24 + ((layerIdx + i) % 3) * 0.065,
          offset: (i * 0.27 + layerIdx * 0.19) % 1,
          direction: i % 2 === 0 ? 1 : -1,
          color: layer.glowColor,
        });
      }
    });

    // Vertical inter-layer data packets
    const verticalIndices = isCompact ? [0, 1, 2, 7, 11] : [0, 1, 2, 3, 5, 7, 9, 11, 13, 14];
    verticalIndices.forEach((idx, i) => {
      const link = VERTICAL_LINKS[idx % VERTICAL_LINKS.length];
      const fromLayer = layerMap[link.fromLayer];
      const toLayer = layerMap[link.toLayer];
      const fromNode = fromLayer.nodes[link.fromNodeIndex];
      const toNode = toLayer.nodes[link.toNodeIndex];
      list.push({
        kind: 'vertical',
        layerId: link.fromLayer,
        toLayerId: link.toLayer,
        from: [fromNode.position[0], fromLayer.elevation + 0.14, fromNode.position[2]],
        to: [toNode.position[0], toLayer.elevation + 0.08, toNode.position[2]],
        speed: 0.22 + (i % 4) * 0.05,
        offset: (i * 0.31) % 1,
        direction: i % 3 === 0 ? -1 : 1,
        color: link.color,
      });
    });

    return list;
  }, [isCompact]);

  // Apply per-instance colors once when tracks initialize
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    tracks.forEach((track, i) => {
      _color.set(track.color);
      mesh.setColorAt(i, _color);
    });
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [tracks]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const elapsed = state.clock.elapsedTime;
    const focused = activeLayerId || hoveredLayerId;
    const offsets = layerOffsetsRef.current;

    for (let i = 0; i < tracks.length; i++) {
      const track = tracks[i];
      const rawT = reducedMotion
        ? track.offset
        : (elapsed * track.speed * track.direction + track.offset + 100) % 1;

      const offsetA = offsets[track.layerId] || 0;
      const offsetB =
        track.kind === 'vertical' && track.toLayerId
          ? offsets[track.toLayerId] || 0
          : offsetA;

      _posA.set(track.from[0], track.from[1] + offsetA, track.from[2]);
      _posB.set(track.to[0], track.to[1] + offsetB, track.to[2]);
      _pos.lerpVectors(_posA, _posB, rawT);

      const isRelevant =
        !focused ||
        track.layerId === focused ||
        track.toLayerId === focused;

      // Smooth fade at path endpoints
      const edgeFade = Math.sin(rawT * Math.PI);
      const scale =
        reveal *
        (isRelevant ? 1.05 : 0.42) *
        (0.45 + edgeFade * 0.75);

      _dummy.position.copy(_pos);
      _dummy.rotation.set(elapsed * 1.1 + i, elapsed * 0.9, 0);
      _dummy.scale.setScalar(Math.max(0.001, scale));
      _dummy.updateMatrix();
      mesh.setMatrixAt(i, _dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[PARTICLE_GEO, undefined, tracks.length]}
      frustumCulled={false}
    >
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}
