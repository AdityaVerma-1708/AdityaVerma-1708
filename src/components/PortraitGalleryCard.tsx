import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  User,
} from 'lucide-react';
import { PORTRAIT_PHOTOS } from '../data/about';
import type { PortraitPhotoItem } from '../types/portfolio';
import { BrandLogo } from './ui/BrandLogo';

type GalleryMode = 'stack' | 'single';

function PhotoCardSurface({
  photo,
  isFront,
}: {
  photo: PortraitPhotoItem;
  isFront: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(photo.src && !imgFailed);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-lg">
      {/* Subtle architectural corner viewfinder marks */}
      <span
        className="pointer-events-none absolute left-3 top-3 z-20 h-3 w-3 border-l-2 border-t-2"
        style={{ borderColor: photo.accentColor }}
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-3 top-3 z-20 h-3 w-3 border-r-2 border-t-2"
        style={{ borderColor: photo.accentColor }}
        aria-hidden="true"
      />

      {/* Visual Media or Clean Editorial Portrait Placeholder */}
      <div className="relative flex-1 overflow-hidden bg-[var(--bg-card-muted)] bg-network-grid-dense">
        {showImage ? (
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={
              photo.objectPosition
                ? { objectPosition: photo.objectPosition }
                : undefined
            }
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
            {/* Soft ambient radial wash tinted with this moment's accent */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                background: `radial-gradient(circle at 50% 42%, ${photo.accentColor}, transparent 68%)`,
              }}
              aria-hidden="true"
            />
            <div
              className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 bg-[var(--bg-card)] text-[var(--ink-primary)] shadow-sm"
              style={{ borderColor: photo.accentColor }}
            >
              <BrandLogo className="h-7 w-auto" accentColor={photo.accentColor} />
            </div>
            <div className="relative z-10 mt-4 flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--ink-secondary)]">
              <Camera
                className="h-3.5 w-3.5"
                style={{ color: photo.accentColor }}
                aria-hidden="true"
              />
              <span>Photo Slot {photo.index}</span>
            </div>
            <p className="relative z-10 mt-1.5 max-w-[230px] text-xs leading-relaxed text-[var(--ink-muted)]">
              {photo.location}
            </p>
          </div>
        )}

        {/* Frame index tag in top-right */}
        <span className="absolute right-4 top-4 z-20 rounded bg-[var(--bg-overlay)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ink-primary)] tabular-nums">
          {photo.index} / 0{PORTRAIT_PHOTOS.length}
        </span>
      </div>

      {/* Caption footer strip */}
      <div
        className={`border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-3.5 transition-opacity duration-200 ${
          isFront ? 'opacity-100' : 'opacity-65'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-mono text-[11px] font-medium"
            style={{ color: photo.accentColor }}
          >
            {photo.label}
          </span>
          <span className="font-mono text-[10px] text-[var(--ink-muted)]">
            {showImage ? photo.location : 'Ready for Photo'}
          </span>
        </div>
        <p className="font-display mt-1 text-sm font-semibold text-[var(--ink-primary)]">
          {photo.caption}
        </p>
      </div>
    </div>
  );
}

export function PortraitGalleryCard() {
  const [mode, setMode] = useState<GalleryMode>('stack');
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const total = PORTRAIT_PHOTOS.length;

  useEffect(() => {
    if (mode !== 'stack' || !autoPlay) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [mode, autoPlay, total]);

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  // Order visible stacked cards (back-to-front so activeIndex sits cleanly on top)
  const stackedOrder = [2, 1, 0].map((offset) => ({
    offset,
    photo: PORTRAIT_PHOTOS[(activeIndex + offset) % total],
  }));

  const primaryPhoto = PORTRAIT_PHOTOS[0];

  return (
    <div className="flex flex-col">
      {/* Header bar with Single Portrait vs Animated Stack mode switcher */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-[var(--ink-muted)]">
          Portrait &amp; Life Moments
        </span>

        <div
          className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] p-0.5"
          role="group"
          aria-label="Portrait display mode"
        >
          <button
            type="button"
            onClick={() => setMode('single')}
            aria-pressed={mode === 'single'}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              mode === 'single'
                ? 'bg-[var(--accent-teal)] text-[var(--accent-teal-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <User className="h-3 w-3" aria-hidden="true" />
            <span>Single</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('stack')}
            aria-pressed={mode === 'stack'}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              mode === 'stack'
                ? 'bg-[var(--accent-teal)] text-[var(--accent-teal-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Layers className="h-3 w-3" aria-hidden="true" />
            <span>Photo Stack</span>
          </button>
        </div>
      </div>

      {/* Stage Area */}
      {mode === 'single' ? (
        <motion.div
          key="single-portrait"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="aspect-[4/5] w-full max-w-[360px] self-center lg:max-w-none"
        >
          <PhotoCardSurface photo={primaryPhoto} isFront />
        </motion.div>
      ) : (
        <div className="flex flex-col items-center">
          {/* Interactive Fanned Card Stack */}
          <div className="relative aspect-[4/5] w-full max-w-[360px] select-none lg:max-w-none">
            <AnimatePresence initial={false} mode="popLayout">
              {stackedOrder.map(({ offset, photo }) => {
                const isFront = offset === 0;
                const rotateDeg = offset === 0 ? 0 : offset === 1 ? 3.5 : -3;
                const translateX = offset === 0 ? 0 : offset === 1 ? 14 : -12;
                const translateY = offset * 10;
                const scale = 1 - offset * 0.045;

                return (
                  <motion.div
                    key={photo.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 24, rotate: 6 }}
                    animate={{
                      opacity: isFront ? 1 : offset === 1 ? 0.85 : 0.6,
                      scale,
                      x: translateX,
                      y: translateY,
                      rotate: rotateDeg,
                      zIndex: 30 - offset * 10,
                    }}
                    exit={{ opacity: 0, x: -70, rotate: -8, scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 25 }}
                    onClick={isFront ? handleNext : undefined}
                    className={`absolute inset-0 ${
                      isFront ? 'cursor-pointer' : 'pointer-events-none'
                    }`}
                    title={isFront ? 'Click to cycle to next photo' : undefined}
                  >
                    <PhotoCardSurface photo={photo} isFront={isFront} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Controls & Progress Dots */}
          <div className="mt-6 flex w-full max-w-[360px] items-center justify-between gap-3 lg:max-w-none">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                aria-label={autoPlay ? 'Pause photo cycle' : 'Play photo cycle'}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                {autoPlay ? (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>Auto</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>Paused</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Select photo">
              {PORTRAIT_PHOTOS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Show ${item.label}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      isSelected ? 'w-5' : 'w-2 bg-[var(--border-strong)] hover:opacity-80'
                    }`}
                    style={isSelected ? { backgroundColor: item.accentColor } : undefined}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
