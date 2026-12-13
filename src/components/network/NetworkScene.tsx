import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { NETWORK_LAYERS, OVERVIEW_CAMERA } from '../../data/networkLayers';
import type { NetworkLayerId } from '../../types/portfolio';
import { NetworkLayers } from './NetworkLayers';
import { NetworkConnections } from './NetworkConnections';
import { SignalParticles } from './SignalParticles';

const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();

function smoothWindow(elapsed: number, start: number, duration: number): number {
  const t = THREE.MathUtils.clamp((elapsed - start) / duration, 0, 1);
  return t * t * (3 - 2 * t);
}

interface NetworkSceneProps {
  selectedLayerId: NetworkLayerId | null;
  hoveredLayerId: NetworkLayerId | null;
  resetSignal: number;
  theme: 'dark' | 'light';
  isCompact: boolean;
  reducedMotion: boolean;
  onHoverLayer: (id: NetworkLayerId | null) => void;
  onSelectLayer: (id: NetworkLayerId) => void;
}

export function NetworkScene({
  selectedLayerId,
  hoveredLayerId,
  resetSignal,
  theme,
  isCompact,
  reducedMotion,
  onHoverLayer,
  onSelectLayer,
}: NetworkSceneProps) {
  const { gl, scene, camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const rigGroupRef = useRef<THREE.Group>(null);
  const userDraggingRef = useRef(false);
  const manualOrbitActiveRef = useRef(false);
  const introStartRef = useRef<number | null>(null);

  const layerOffsetsRef = useRef<Record<NetworkLayerId, number>>({
    application: 0,
    connectivity: 0,
    systems: 0,
    foundations: 0,
  });

  // Staged intro progress state (only updates during the first ~2.5s)
  const [introStages, setIntroStages] = useState(() =>
    reducedMotion
      ? {
          grid: 1,
          hub: 1,
          layers: { application: 1, connectivity: 1, systems: 1, foundations: 1 },
          connections: 1,
          particles: 1,
          done: true,
        }
      : {
          grid: 0,
          hub: 0,
          layers: { application: 0, connectivity: 0, systems: 0, foundations: 0 },
          connections: 0,
          particles: 0,
          done: false,
        }
  );
  const introDoneRef = useRef(reducedMotion);

  // Generate procedural studio environment map for metallic & clearcoat specular reflections
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  // Reset manual orbit lock whenever selection changes or explicit reset is requested
  useEffect(() => {
    manualOrbitActiveRef.current = false;
  }, [selectedLayerId, resetSignal]);

  const selectedLayer = useMemo(
    () => NETWORK_LAYERS.find((l) => l.id === selectedLayerId) ?? null,
    [selectedLayerId]
  );

  // Clear cursor on unmount
  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    // 1. Staged 2.4-second intro sequence (non-blocking)
    if (!introDoneRef.current) {
      if (introStartRef.current === null) {
        introStartRef.current = elapsed;
      }
      const t = elapsed - introStartRef.current;

      const grid = smoothWindow(t, 0.05, 0.45);
      const hub = smoothWindow(t, 0.3, 0.55);
      const connectivity = smoothWindow(t, 0.55, 0.65);
      const systems = smoothWindow(t, 0.72, 0.65);
      const application = smoothWindow(t, 0.88, 0.65);
      const foundations = smoothWindow(t, 1.02, 0.65);
      const connections = smoothWindow(t, 1.25, 0.7);
      const particles = smoothWindow(t, 1.65, 0.75);
      const done = t >= 2.55;

      if (done) {
        introDoneRef.current = true;
      }

      setIntroStages({
        grid,
        hub,
        layers: { application, connectivity, systems, foundations },
        connections,
        particles,
        done,
      });
    }

    // 2. Subtle ambient rotation + mouse parallax on the network rig
    if (rigGroupRef.current && !reducedMotion) {
      const targetRotY = selectedLayer
        ? 0.08
        : state.pointer.x * 0.16 + Math.sin(elapsed * 0.18) * 0.07;
      const targetRotX = selectedLayer ? 0 : -state.pointer.y * 0.07;

      rigGroupRef.current.rotation.y = THREE.MathUtils.damp(
        rigGroupRef.current.rotation.y,
        targetRotY,
        3.2,
        dt
      );
      rigGroupRef.current.rotation.x = THREE.MathUtils.damp(
        rigGroupRef.current.rotation.x,
        targetRotX,
        3.2,
        dt
      );
    }

    // 3. Smooth damped camera transition when selecting a layer or returning to overview
    if (!userDraggingRef.current && !manualOrbitActiveRef.current) {
      const distanceScale = isCompact ? 1.22 : 1.0;

      if (selectedLayer) {
        _targetCamPos.set(
          selectedLayer.cameraPosition[0] * distanceScale,
          selectedLayer.cameraPosition[1],
          selectedLayer.cameraPosition[2] * distanceScale
        );
        _targetLookAt.set(
          selectedLayer.cameraTarget[0],
          selectedLayer.cameraTarget[1],
          selectedLayer.cameraTarget[2]
        );
      } else {
        const px = reducedMotion ? 0 : state.pointer.x * 0.45;
        const py = reducedMotion ? 0 : state.pointer.y * 0.25;
        _targetCamPos.set(
          OVERVIEW_CAMERA.position[0] * distanceScale + px,
          OVERVIEW_CAMERA.position[1] + py,
          OVERVIEW_CAMERA.position[2] * distanceScale
        );
        _targetLookAt.set(
          OVERVIEW_CAMERA.target[0],
          OVERVIEW_CAMERA.target[1],
          OVERVIEW_CAMERA.target[2]
        );
      }

      const dampingLambda = reducedMotion ? 20 : 4.2;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, dampingLambda, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, dampingLambda, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, dampingLambda, dt);

      if (controlsRef.current) {
        controlsRef.current.target.x = THREE.MathUtils.damp(
          controlsRef.current.target.x,
          _targetLookAt.x,
          dampingLambda,
          dt
        );
        controlsRef.current.target.y = THREE.MathUtils.damp(
          controlsRef.current.target.y,
          _targetLookAt.y,
          dampingLambda,
          dt
        );
        controlsRef.current.target.z = THREE.MathUtils.damp(
          controlsRef.current.target.z,
          _targetLookAt.z,
          dampingLambda,
          dt
        );
        controlsRef.current.update();
      } else {
        camera.lookAt(_targetLookAt);
      }
    }
  });

  const sceneBg = theme === 'light' ? '#9BA5A9' : '#2B3432';

  return (
    <>
      <color attach="background" args={[sceneBg]} />
      <fogExp2 attach="fog" args={[sceneBg, theme === 'light' ? 0.022 : 0.026]} />

      {/* 3-Point Studio Lighting Rig tuned for Muted Eucalyptus Slate (dark) and Brushed Silver-Grey (light) */}
      <hemisphereLight
        args={[
          theme === 'light' ? '#E4EAEB' : '#D8ECE6',
          theme === 'light' ? '#586468' : '#1E2624',
          theme === 'light' ? 1.0 : 0.92,
        ]}
      />
      <directionalLight
        position={[7, 10, 8]}
        intensity={theme === 'light' ? 1.5 : 1.4}
        color="#FFF9F0"
      />
      <directionalLight
        position={[-8, 3, -6]}
        intensity={theme === 'light' ? 0.78 : 0.7}
        color="#2DD4BF"
      />
      <pointLight
        position={[0, 4.5, 2]}
        intensity={theme === 'light' ? 0.72 : 0.78}
        distance={14}
        color="#F59E56"
      />
      <pointLight
        position={[0, -2.5, 3]}
        intensity={theme === 'light' ? 0.54 : 0.52}
        distance={12}
        color="#60A5FA"
      />

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping={!reducedMotion}
        dampingFactor={0.06}
        rotateSpeed={0.55}
        minPolarAngle={Math.PI / 5.5}
        maxPolarAngle={Math.PI / 1.95}
        onStart={() => {
          userDraggingRef.current = true;
          manualOrbitActiveRef.current = true;
        }}
        onEnd={() => {
          userDraggingRef.current = false;
        }}
      />

      <group ref={rigGroupRef} position={[0, 0.12, 0]}>
        <NetworkLayers
          selectedLayerId={selectedLayerId}
          hoveredLayerId={hoveredLayerId}
          layerReveals={introStages.layers}
          hubReveal={introStages.hub}
          connectionsReveal={introStages.connections}
          theme={theme}
          reducedMotion={reducedMotion}
          layerOffsetsRef={layerOffsetsRef}
          onHoverLayer={onHoverLayer}
          onSelectLayer={onSelectLayer}
        />

        <NetworkConnections
          activeLayerId={selectedLayerId}
          hoveredLayerId={hoveredLayerId}
          connectionsReveal={introStages.connections}
          gridReveal={introStages.grid}
          theme={theme}
          layerOffsetsRef={layerOffsetsRef}
        />

        <SignalParticles
          activeLayerId={selectedLayerId}
          hoveredLayerId={hoveredLayerId}
          reveal={introStages.particles}
          isCompact={isCompact}
          reducedMotion={reducedMotion}
          layerOffsetsRef={layerOffsetsRef}
        />
      </group>
    </>
  );
}
