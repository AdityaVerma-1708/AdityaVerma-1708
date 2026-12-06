import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { NavSectionId, NetworkLayerId } from '../types/portfolio';
import { HeroContent } from './HeroContent';
import { LayerInfoPanel } from './LayerInfoPanel';
import { NetworkFallback } from './network/NetworkFallback';
import { usePrefersReducedMotion } from './network/webglUtils';

const LazyNetworkCanvas = lazy(() => import('./network/NetworkCanvas'));

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onNavigate: (id: NavSectionId) => void;
  onOpenResume: () => void;
}

export function HeroSection({
  theme,
  onNavigate,
  onOpenResume,
}: HeroSectionProps) {
  const [selectedLayerId, setSelectedLayerId] = useState<NetworkLayerId | null>(null);
  const [hoveredLayerId, setHoveredLayerId] = useState<NetworkLayerId | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  const handleSelectLayer = useCallback((id: NetworkLayerId) => {
    setSelectedLayerId((prev) => (prev === id ? null : id));
  }, []);

  const handleResetOverview = useCallback(() => {
    setSelectedLayerId(null);
    setHoveredLayerId(null);
    setResetSignal((n) => n + 1);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedLayerId !== null) {
        handleResetOverview();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedLayerId, handleResetOverview]);

  return (
    <section
      id="home"
      aria-label="Introduction and interactive 3D engineering network"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[var(--bg-canvas)] pt-16"
    >
      {/* Subtle architectural background grid with soft radial illumination */}
      <div
        className="pointer-events-none absolute inset-0 bg-network-grid opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(20,184,166,0.08),transparent_58%),radial-gradient(ellipse_at_24%_30%,rgba(245,158,11,0.06),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:py-10">
        {/* Left Column: Crisp, unobstructed hero identity & CTAs */}
        <div className="lg:col-span-5 xl:col-span-5">
          <HeroContent
            onNavigate={onNavigate}
            onOpenResume={onOpenResume}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Right Column: Interactive 3D Four-Layer Network Architecture */}
        <div className="relative h-[440px] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] sm:h-[520px] lg:col-span-7 lg:h-[calc(100vh-7.5rem)] lg:max-h-[760px] lg:min-h-[560px]">
          <div className="pointer-events-none absolute left-4 top-3.5 z-20 flex flex-col gap-0.5 sm:left-5 sm:top-4">
            <span className="font-mono text-[11px] tracking-wide text-[var(--ink-secondary)]">
              Conceptual Architecture · Drag to orbit · Select a layer
            </span>
          </div>

          <Suspense
            fallback={
              <NetworkFallback
                selectedLayerId={selectedLayerId}
                hoveredLayerId={hoveredLayerId}
                theme={theme}
                onHoverLayer={setHoveredLayerId}
                onSelectLayer={handleSelectLayer}
                reason="Initializing interactive 3D architecture..."
              />
            }
          >
            <LazyNetworkCanvas
              selectedLayerId={selectedLayerId}
              hoveredLayerId={hoveredLayerId}
              resetSignal={resetSignal}
              theme={theme}
              onHoverLayer={setHoveredLayerId}
              onSelectLayer={handleSelectLayer}
            />
          </Suspense>

          <LayerInfoPanel
            selectedLayerId={selectedLayerId}
            hoveredLayerId={hoveredLayerId}
            onSelectLayer={handleSelectLayer}
            onHoverLayer={setHoveredLayerId}
            onResetOverview={handleResetOverview}
            onNavigateSection={onNavigate}
          />
        </div>
      </div>

      {/* Subtle scroll cue on desktop */}
      <div className="relative z-10 hidden justify-center pb-5 lg:flex">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-teal)]"
        >
          <span>Scroll to watch the portfolio packet flow from Aditya&apos;s UE to yours</span>
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
