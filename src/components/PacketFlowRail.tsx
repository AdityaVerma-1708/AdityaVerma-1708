import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ChevronRight, Layers, Smartphone } from 'lucide-react';
import { PACKET_SEGMENTS } from '../data/about';
import type { NavSectionId } from '../types/portfolio';

interface PacketFlowRailProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

export function PacketFlowRail({
  activeSection,
  onNavigate,
}: PacketFlowRailProps) {
  const [visible, setVisible] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [injectionPulseKey, setInjectionPulseKey] = useState(0);

  const prevIndexRef = useRef(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
  });

  // Vertical travel percentage along the desktop optical conduit (6% to 74% so packet never clips UE-2)
  const packetTop = useTransform(smoothProgress, [0.06, 0.96], ['5%', '73%']);
  // Horizontal travel percentage for compact mobile/tablet top conduit
  const mobilePacketLeft = useTransform(smoothProgress, [0.06, 0.96], ['4%', '82%']);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 110);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeIndex = Math.max(
    0,
    PACKET_SEGMENTS.findIndex((seg) => seg.id === activeSection)
  );

  // Trigger a crisp horizontal injection wave whenever a new header wraps onto the packet
  useEffect(() => {
    if (activeIndex !== prevIndexRef.current) {
      if (activeIndex > prevIndexRef.current) {
        setInjectionPulseKey((k) => k + 1);
      }
      prevIndexRef.current = activeIndex;
    }
  }, [activeIndex]);

  const payloadHeaders = PACKET_SEGMENTS.filter((seg) => seg.id !== 'contact');
  const encapsulatedCount = Math.min(activeIndex + 1, payloadHeaders.length);
  const encapsulatedHeaders = payloadHeaders.slice(0, encapsulatedCount);
  const currentSegment = PACKET_SEGMENTS[activeIndex] ?? PACKET_SEGMENTS[0];
  const isDelivered = activeSection === 'contact';

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* DESKTOP ON-SCREEN VERTICAL PACKET FLOW CONDUIT (lg+) */}
          <motion.aside
            key="desktop-packet-rail"
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Live scrolling packet encapsulation flow from Aditya's UE to Visitor's UE"
            className="pointer-events-none fixed bottom-5 right-4 top-20 z-30 hidden lg:flex xl:right-5"
          >
            {collapsed ? (
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => setCollapsed(false)}
                  className="pointer-events-auto flex flex-col items-center gap-2 rounded-xl border border-slate-700/80 bg-[#0A1221]/95 px-2.5 py-4 text-[11px] font-medium text-slate-200 shadow-xl transition-colors hover:border-[#22D3EE]/60"
                  title="Expand live packet flow rail"
                >
                  <Layers className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span className="font-mono text-[10px] text-[#22D3EE] tabular-nums">
                    {encapsulatedCount}/{payloadHeaders.length}
                  </span>
                </button>
              </div>
            ) : (
              <div className="pointer-events-auto relative flex w-[184px] flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#09101E]/95 p-3 shadow-2xl xl:w-[196px]">
                {/* Collapse button */}
                <button
                  type="button"
                  onClick={() => setCollapsed(true)}
                  className="absolute right-2 top-2 z-20 inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-200"
                  aria-label="Hide packet flow rail"
                  title="Minimize side conduit"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>

                {/* TOP TERMINAL: SOURCE UE (ADITYA) */}
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="group relative z-10 flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#101B2C]/90 px-2.5 py-2 text-left transition-colors hover:border-[#22D3EE]/50"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#22D3EE]/40 bg-[#080D18] text-[#22D3EE]">
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 pr-3">
                    <p className="font-mono text-[10px] text-[#22D3EE]">
                      Source UE
                    </p>
                    <p className="font-display truncate text-xs font-semibold text-[#F8FAFC]">
                      Aditya · AV.
                    </p>
                  </div>
                </button>

                {/* CENTER VERTICAL OPTICAL CHANNEL + FLOWING PACKET */}
                <div className="relative my-2 flex-1 overflow-hidden">
                  {/* Static vertical backbone rail */}
                  <div
                    className="pointer-events-none absolute bottom-1 left-4 top-1 w-[2px] bg-slate-800/90"
                    aria-hidden="true"
                  />

                  {/* Scroll-synced glowing optical transmission beam */}
                  <motion.div
                    style={{
                      scaleY: smoothProgress,
                      transformOrigin: '50% 0%',
                    }}
                    className="pointer-events-none absolute bottom-1 left-4 top-1 w-[2px] bg-gradient-to-b from-[#22D3EE] via-[#60A5FA] to-[#A78BFA]"
                    aria-hidden="true"
                  />

                  {/* Background Waypoint Checkpoints (clickable jump markers along the rail) */}
                  <div className="absolute inset-y-2 left-0 right-0 flex flex-col justify-between">
                    {payloadHeaders.map((seg, idx) => {
                      const passed = idx <= activeIndex;
                      const isCurrent = seg.id === activeSection;
                      return (
                        <button
                          key={seg.id}
                          type="button"
                          onClick={() => onNavigate(seg.id)}
                          className="group relative flex items-center gap-2.5 py-0.5 pl-2.5 text-left"
                          title={`Jump to ${seg.label}`}
                        >
                          <span
                            className="relative z-10 h-3 w-3 shrink-0 rounded-full border transition-colors"
                            style={{
                              borderColor: passed ? seg.color : '#334155',
                              backgroundColor: isCurrent
                                ? seg.color
                                : passed
                                ? '#0F1A2C'
                                : '#080D18',
                            }}
                            aria-hidden="true"
                          />
                          <span
                            className={`truncate font-mono text-[10px] transition-colors ${
                              isCurrent
                                ? 'font-semibold text-[#F8FAFC]'
                                : passed
                                ? 'text-slate-400 group-hover:text-slate-200'
                                : 'text-slate-600 group-hover:text-slate-400'
                            }`}
                          >
                            {seg.headerCode} · {seg.shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* LIVE FLOWING ENCAPSULATED PACKET RIDING THE RAIL */}
                  <motion.div
                    style={{ top: packetTop }}
                    className="pointer-events-none absolute left-1 right-0 z-20"
                  >
                    {/* Horizontal optical injection beam from page content when a new header wraps */}
                    <AnimatePresence mode="popLayout">
                      {injectionPulseKey > 0 && (
                        <motion.div
                          key={`inject-${injectionPulseKey}`}
                          initial={{ scaleX: 0, opacity: 0.95 }}
                          animate={{ scaleX: 1, opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                          style={{
                            transformOrigin: '0% 50%',
                            backgroundColor: currentSegment.color,
                          }}
                          className="absolute -left-5 top-1/2 h-[2px] w-7 -translate-y-1/2 rounded-full"
                          aria-hidden="true"
                        />
                      )}
                    </AnimatePresence>

                    {/* The Physical Moving Packet Container */}
                    <motion.div
                      layout
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="rounded-xl border border-slate-600/85 bg-[#0E182B]/98 p-2 shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
                    >
                      <div className="mb-1.5 flex items-center justify-between gap-1 border-b border-slate-800 pb-1">
                        <span className="font-mono text-[9px] font-medium uppercase tracking-wider text-[#22D3EE]">
                          {isDelivered ? 'Packet Ready' : 'Live Packet'}
                        </span>
                        <span className="font-mono text-[9px] text-slate-400 tabular-nums">
                          {encapsulatedCount}/{payloadHeaders.length}
                        </span>
                      </div>

                      {/* Stacked Encapsulated Headers Wrapping Around Payload (Newest on Top!) */}
                      <div className="flex flex-col gap-1">
                        <AnimatePresence initial={false}>
                          {[...encapsulatedHeaders].reverse().map((header) => {
                            const isNewest =
                              header.id === currentSegment.id ||
                              (isDelivered && header.id === 'learning');
                            return (
                              <motion.div
                                key={header.id}
                                layout
                                initial={{ opacity: 0, x: -16, scale: 0.92 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -12, scale: 0.9 }}
                                transition={{
                                  type: 'spring',
                                  stiffness: 380,
                                  damping: 26,
                                }}
                                className="flex items-center justify-between gap-1.5 rounded-md border px-1.5 py-1"
                                style={{
                                  borderColor: isNewest
                                    ? header.color
                                    : 'rgba(51, 65, 85, 0.75)',
                                  backgroundColor: isNewest
                                    ? 'rgba(17, 28, 45, 0.98)'
                                    : 'rgba(11, 18, 32, 0.92)',
                                }}
                              >
                                <div className="flex min-w-0 items-center gap-1.5">
                                  <span
                                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                                    style={{ backgroundColor: header.color }}
                                    aria-hidden="true"
                                  />
                                  <span className="truncate font-mono text-[10px] font-medium text-[#F8FAFC]">
                                    {header.headerCode}
                                  </span>
                                  <span className="truncate text-[10px] text-slate-300">
                                    {header.shortLabel}
                                  </span>
                                </div>
                              </motion.div>
                            );
                          })}
                        </AnimatePresence>

                        {/* Core Payload Base Block */}
                        <div className="mt-0.5 flex items-center justify-between rounded border border-dashed border-slate-700/80 bg-[#080D18]/85 px-1.5 py-0.5 font-mono text-[9px] text-slate-400">
                          <span>DATA</span>
                          <span>AV. Profile</span>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>

                {/* BOTTOM TERMINAL: RECEIVER UE (VISITOR / YOU) */}
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={`relative z-10 flex items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-colors ${
                    isDelivered
                      ? 'border-[#A78BFA]/70 bg-[#151F36]'
                      : 'border-slate-800 bg-[#101B2C]/90 hover:border-slate-600'
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-[#080D18] transition-colors ${
                      isDelivered
                        ? 'border-[#A78BFA]/60 text-[#A78BFA]'
                        : 'border-slate-700 text-slate-400'
                    }`}
                  >
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-[#A78BFA]">
                      Receiver UE
                    </p>
                    <p className="font-display truncate text-xs font-semibold text-[#F8FAFC]">
                      {isDelivered ? 'Delivered · You' : 'Visitor · You'}
                    </p>
                  </div>
                </button>
              </div>
            )}
          </motion.aside>

          {/* MOBILE & TABLET COMPACT TOP FLOWING PACKET STRIP (< lg) */}
          <motion.aside
            key="mobile-packet-strip"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile packet encapsulation flow"
            className="fixed inset-x-0 top-16 z-30 border-b border-slate-800/85 bg-[#09101E]/95 px-4 py-2 lg:hidden"
          >
            <div className="mx-auto flex max-w-2xl items-center gap-3">
              {/* Source UE */}
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="flex items-center gap-1 font-mono text-[10px] font-medium text-[#22D3EE] whitespace-nowrap shrink-0"
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AV.</span>
              </button>

              {/* Horizontal flowing channel + moving encapsulated chip */}
              <div className="relative flex h-6 flex-1 items-center">
                <div className="h-[2px] w-full rounded-full bg-slate-800">
                  <motion.div
                    style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
                    className="h-full w-full rounded-full bg-gradient-to-r from-[#22D3EE] via-[#60A5FA] to-[#A78BFA]"
                  />
                </div>

                {/* Moving mini packet riding horizontally */}
                <motion.div
                  style={{ left: mobilePacketLeft }}
                  className="pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center gap-0.5 rounded border border-slate-600 bg-[#0E182B] px-1 py-0.5 shadow-md"
                >
                  {encapsulatedHeaders.map((h) => (
                    <span
                      key={h.id}
                      className="h-2.5 w-2 rounded-[2px]"
                      style={{ backgroundColor: h.color }}
                      aria-hidden="true"
                    />
                  ))}
                </motion.div>
              </div>

              {/* Active header label + Receiver UE */}
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 whitespace-nowrap shrink-0"
              >
                <span style={{ color: currentSegment.color }}>
                  {currentSegment.headerCode}
                </span>
                <span className="text-slate-500">→</span>
                <span className={isDelivered ? 'text-[#A78BFA]' : 'text-slate-400'}>
                  You
                </span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
