import { Component, type ReactNode, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { OVERVIEW_CAMERA } from '../../data/networkLayers';
import type { NetworkLayerId } from '../../types/portfolio';
import { NetworkScene } from './NetworkScene';
import { NetworkFallback } from './NetworkFallback';
import {
  detectWebGLSupport,
  useIsCompactViewport,
  usePrefersReducedMotion,
} from './webglUtils';

interface CanvasErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  CanvasErrorBoundaryProps,
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface NetworkCanvasProps {
  selectedLayerId: NetworkLayerId | null;
  hoveredLayerId: NetworkLayerId | null;
  resetSignal: number;
  theme: 'dark' | 'light';
  onHoverLayer: (id: NetworkLayerId | null) => void;
  onSelectLayer: (id: NetworkLayerId) => void;
}

export function NetworkCanvas({
  selectedLayerId,
  hoveredLayerId,
  resetSignal,
  theme,
  onHoverLayer,
  onSelectLayer,
}: NetworkCanvasProps) {
  const { supported, isSoftwareGl } = useMemo(() => detectWebGLSupport(), []);
  const reducedMotion = usePrefersReducedMotion();
  const isCompact = useIsCompactViewport();
  const [contextLost, setContextLost] = useState(false);

  const fallbackEl = (
    <NetworkFallback
      selectedLayerId={selectedLayerId}
      hoveredLayerId={hoveredLayerId}
      theme={theme}
      onHoverLayer={onHoverLayer}
      onSelectLayer={onSelectLayer}
      reason={
        contextLost
          ? 'Interactive 2D architecture view active while graphics context recovers.'
          : 'Interactive conceptual architecture view.'
      }
    />
  );

  if (!supported || contextLost) {
    return fallbackEl;
  }

  return (
    <CanvasErrorBoundary fallback={fallbackEl}>
      <div
        className="relative h-full w-full select-none"
        aria-label="Interactive 3D four-layer conceptual network architecture. Select a layer below or click directly on a layer plane."
      >
        <Canvas
          dpr={isSoftwareGl ? 1 : [1, 2]}
          camera={{
            position: OVERVIEW_CAMERA.position,
            fov: isCompact ? 42 : 37,
            near: 0.1,
            far: 80,
          }}
          gl={{
            antialias: !isSoftwareGl,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: theme === 'light' ? 1.05 : 1.15,
            outputColorSpace: THREE.SRGBColorSpace,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (event: Event) => {
              event.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => {
              setContextLost(false);
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
            canvas.addEventListener('webglcontextrestored', handleRestored, false);
          }}
        >
          <NetworkScene
            selectedLayerId={selectedLayerId}
            hoveredLayerId={hoveredLayerId}
            resetSignal={resetSignal}
            theme={theme}
            isCompact={isCompact}
            reducedMotion={reducedMotion}
            onHoverLayer={onHoverLayer}
            onSelectLayer={onSelectLayer}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}

export default NetworkCanvas;
