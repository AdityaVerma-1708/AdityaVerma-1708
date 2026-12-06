import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, RotateCcw, X } from 'lucide-react';
import { NETWORK_LAYERS } from '../data/networkLayers';
import type { NavSectionId, NetworkLayerId } from '../types/portfolio';

interface LayerInfoPanelProps {
  selectedLayerId: NetworkLayerId | null;
  hoveredLayerId: NetworkLayerId | null;
  onSelectLayer: (id: NetworkLayerId) => void;
  onHoverLayer: (id: NetworkLayerId | null) => void;
  onResetOverview: () => void;
  onNavigateSection: (section: NavSectionId) => void;
}

export function LayerInfoPanel({
  selectedLayerId,
  hoveredLayerId,
  onSelectLayer,
  onHoverLayer,
  onResetOverview,
  onNavigateSection,
}: LayerInfoPanelProps) {
  const selectedLayer =
    NETWORK_LAYERS.find((layer) => layer.id === selectedLayerId) ?? null;
  const hoveredLayer =
    !selectedLayer && hoveredLayerId
      ? NETWORK_LAYERS.find((layer) => layer.id === hoveredLayerId) ?? null
      : null;

  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex flex-col items-center gap-2 sm:inset-x-5 sm:bottom-4">
      {/* Contextual Hover Preview */}
      <AnimatePresence mode="wait">
        {hoveredLayer && (
          <motion.div
            key={`hover-${hoveredLayer.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none w-full max-w-xl rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-overlay)] px-4 py-2.5 shadow-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: hoveredLayer.color }}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  Layer {hoveredLayer.index}
                </span>
                <span className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                  {hoveredLayer.title}
                </span>
              </div>
              <span className="text-xs text-[var(--ink-secondary)]">
                Click layer to inspect
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              {hoveredLayer.subtitle}
            </p>
          </motion.div>
        )}

        {/* Selected Layer Detailed Inspector Card */}
        {selectedLayer && (
          <motion.div
            key={`selected-${selectedLayer.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto w-full max-w-xl rounded-xl border border-[var(--border-strong)] bg-[var(--bg-overlay)] p-4 shadow-2xl sm:p-5"
            role="region"
            aria-label={`${selectedLayer.title} layer details`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: selectedLayer.color }}
                    aria-hidden="true"
                  />
                  <span className="font-mono tabular-nums">
                    Layer {selectedLayer.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Conceptual Architecture</span>
                </div>
                <h2 className="font-display mt-1 text-lg font-semibold text-[var(--ink-primary)]">
                  {selectedLayer.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onResetOverview}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                aria-label="Return to full network overview"
                title="Reset Overview (Esc)"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {selectedLayer.description}
            </p>

            {/* Unboxed inline technology list */}
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[var(--border-hairline)] pt-3 font-mono text-xs text-[var(--ink-body)]">
              {selectedLayer.technologies.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span>{tech}</span>
                  {idx < selectedLayer.technologies.length - 1 && (
                    <span className="text-[var(--ink-muted)]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigateSection(selectedLayer.targetSection)}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-[#090D12] whitespace-nowrap transition-opacity hover:opacity-90"
                style={{ backgroundColor: selectedLayer.color }}
              >
                <span>{selectedLayer.actionLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onResetOverview}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] px-3.5 py-2 text-xs font-medium text-[var(--ink-body)] whitespace-nowrap transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full Network Overview</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unified Compact Bottom Layer Selector Dock */}
      <div
        className="pointer-events-auto flex w-full max-w-xl flex-wrap items-center justify-between gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-overlay)] p-1.5 shadow-md"
        role="toolbar"
        aria-label="Conceptual network layers"
      >
        <div className="flex flex-1 flex-wrap items-center gap-1">
          {NETWORK_LAYERS.map((layer) => {
            const isSelected = selectedLayerId === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() =>
                  isSelected ? onResetOverview() : onSelectLayer(layer.id)
                }
                onMouseEnter={() => onHoverLayer(layer.id)}
                onMouseLeave={() => onHoverLayer(null)}
                aria-pressed={isSelected}
                className={`flex min-h-[36px] flex-1 items-center justify-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-card-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: layer.color }}
                  aria-hidden="true"
                />
                <span className="truncate">{layer.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {selectedLayerId && (
          <button
            type="button"
            onClick={onResetOverview}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-body)] whitespace-nowrap transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            title="Reset camera overview"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        )}
      </div>
    </div>
  );
}
