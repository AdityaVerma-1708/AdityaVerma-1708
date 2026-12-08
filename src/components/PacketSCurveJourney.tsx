import { type ReactNode, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Eye, EyeOff, Radio, Smartphone } from 'lucide-react';
import type { NavSectionId } from '../types/portfolio';

interface CubicSegment {
  p0: [number, number];
  c1: [number, number];
  c2: [number, number];
  p1: [number, number];
}

// Smooth C1-continuous S-curve in 1000x1000 coordinate space:
// Top-Left Source UE -> Sweeps Right -> Sweeps Left (gNB/RAN Relay) -> Sweeps Right -> Bottom-Right Receiver UE
const S_CURVE_SEGMENTS: CubicSegment[] = [
  {
    p0: [120, 14],
    c1: [120, 118],
    c2: [785, 102],
    p1: [785, 228],
  },
  {
    p0: [785, 228],
    c1: [785, 365],
    c2: [215, 365],
    p1: [215, 505],
  },
  {
    p0: [215, 505],
    c1: [215, 645],
    c2: [755, 645],
    p1: [755, 780],
  },
  {
    p0: [755, 780],
    c1: [755, 895],
    c2: [878, 895],
    p1: [878, 984],
  },
];

const S_CURVE_SVG_PATH = S_CURVE_SEGMENTS.map((seg, idx) => {
  const prefix = idx === 0 ? `M ${seg.p0[0]} ${seg.p0[1]} ` : '';
  return `${prefix}C ${seg.c1[0]} ${seg.c1[1]}, ${seg.c2[0]} ${seg.c2[1]}, ${seg.p1[0]} ${seg.p1[1]}`;
}).join(' ');

function evalCubic(seg: CubicSegment, u: number): [number, number] {
  const inv = 1 - u;
  const inv2 = inv * inv;
  const inv3 = inv2 * inv;
  const u2 = u * u;
  const u3 = u2 * u;

  const x =
    inv3 * seg.p0[0] +
    3 * inv2 * u * seg.c1[0] +
    3 * inv * u2 * seg.c2[0] +
    u3 * seg.p1[0];
  const y =
    inv3 * seg.p0[1] +
    3 * inv2 * u * seg.c1[1] +
    3 * inv * u2 * seg.c2[1] +
    u3 * seg.p1[1];

  return [x, y];
}

function evalSCurve(tRaw: number): [number, number] {
  const t = Math.max(0, Math.min(1, tRaw));
  const scaled = t * S_CURVE_SEGMENTS.length;
  const segIndex = Math.min(
    S_CURVE_SEGMENTS.length - 1,
    Math.floor(scaled)
  );
  const localU =
    segIndex === S_CURVE_SEGMENTS.length - 1 && t === 1
      ? 1
      : scaled - segIndex;
  return evalCubic(S_CURVE_SEGMENTS[segIndex], localU);
}

interface CurveGate {
  id: string;
  t: number;
  label: string;
  color: string;
  span: number;
}

const CURVE_GATES: CurveGate[] = [
  { id: 'gate-app', t: 0.14, label: 'TX · App', color: '#7CA398', span: 135 },
  { id: 'gate-l2', t: 0.34, label: 'TX · Layer 2', color: '#2DD4BF', span: 145 },
  { id: 'gate-gnb', t: 0.5, label: 'gNB / RAN Relay', color: '#F59E56', span: 155 },
  { id: 'gate-core', t: 0.69, label: 'Core / Systems', color: '#60A5FA', span: 145 },
  { id: 'gate-dl', t: 0.86, label: 'DL · Delivery', color: '#14B8A6', span: 135 },
];

interface PacketBlock {
  id: string;
  code: string;
  color: string;
  isPayload?: boolean;
}

function getPacketStateForProgress(progress: number): {
  phase: string;
  blocks: PacketBlock[];
  accentColor: string;
} {
  if (progress < 0.16) {
    return {
      phase: 'TX · Payload Init',
      accentColor: '#7CA398',
      blocks: [
        { id: 'h-edu', code: 'APP', color: '#7CA398' },
        { id: 'payload', code: 'DATA', color: '#222B29', isPayload: true },
      ],
    };
  }
  if (progress < 0.35) {
    return {
      phase: 'TX · L2 Encapsulate',
      accentColor: '#2DD4BF',
      blocks: [
        { id: 'h-l2', code: 'L2', color: '#2DD4BF' },
        { id: 'h-edu', code: 'APP', color: '#7CA398' },
        { id: 'payload', code: 'DATA', color: '#222B29', isPayload: true },
      ],
    };
  }
  if (progress < 0.56) {
    return {
      phase: 'RAN · gNB Transport',
      accentColor: '#F59E56',
      blocks: [
        { id: 'h-gtp', code: 'GTP-U', color: '#F59E56' },
        { id: 'h-l2', code: 'L2', color: '#2DD4BF' },
        { id: 'h-edu', code: 'APP', color: '#7CA398' },
        { id: 'payload', code: 'DATA', color: '#222B29', isPayload: true },
      ],
    };
  }
  if (progress < 0.78) {
    return {
      phase: 'Core · Transport Hop',
      accentColor: '#60A5FA',
      blocks: [
        { id: 'h-ip', code: 'IP/N3', color: '#60A5FA' },
        { id: 'h-l2', code: 'L2', color: '#2DD4BF' },
        { id: 'h-edu', code: 'APP', color: '#F59E56' },
        { id: 'payload', code: 'DATA', color: '#222B29', isPayload: true },
      ],
    };
  }
  if (progress < 0.93) {
    return {
      phase: 'DL · RX Decapsulate',
      accentColor: '#14B8A6',
      blocks: [
        { id: 'h-l2', code: 'DL-L2', color: '#14B8A6' },
        { id: 'payload', code: 'DATA', color: '#222B29', isPayload: true },
      ],
    };
  }
  return {
    phase: 'RX · Delivered to You',
    accentColor: '#F59E56',
    blocks: [{ id: 'app-ready', code: 'CONNECT', color: '#F59E56' }],
  };
}

interface PacketSCurveJourneyProps {
  activeSection: NavSectionId;
  theme: 'dark' | 'light';
  onNavigate: (id: NavSectionId) => void;
  children: ReactNode;
}

export function PacketSCurveJourney({
  activeSection,
  theme,
  onNavigate,
  children,
}: PacketSCurveJourneyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showOverlay, setShowOverlay] = useState(true);
  const [progressBucket, setProgressBucket] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 52%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 26,
    mass: 0.45,
  });

  const packetLeft = useTransform(smoothProgress, (t) => {
    const [x] = evalSCurve(t);
    return `${(x / 1000) * 100}%`;
  });

  const packetTop = useTransform(smoothProgress, (t) => {
    const [, y] = evalSCurve(t);
    return `${(y / 1000) * 100}%`;
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const bucket =
      latest < 0.16
        ? 0
        : latest < 0.35
        ? 1
        : latest < 0.56
        ? 2
        : latest < 0.78
        ? 3
        : latest < 0.93
        ? 4
        : 5;
    if (bucket !== progressBucket) {
      setProgressBucket(bucket);
    }
  });

  const bucketSampleProgress = [0.05, 0.25, 0.45, 0.68, 0.86, 0.98][
    progressBucket
  ];
  const packetState = getPacketStateForProgress(bucketSampleProgress);
  const isLight = theme === 'light';

  return (
    <div ref={containerRef} className="relative bg-[var(--bg-canvas)]">
      {/* TOP-LEFT SOURCE UE ANCHOR */}
      <div className="relative z-20 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 pt-10 sm:px-8">
        <div className="flex items-center gap-3.5 rounded-xl border border-[var(--accent-teal)]/45 bg-[var(--bg-card)] px-4 py-3 shadow-sm">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-teal)]/40 bg-[var(--bg-surface)] text-[var(--accent-teal)]">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-[11px] text-[var(--accent-teal)]">
              Source UE · TX Encapsulation Start
            </p>
            <p className="font-display text-sm font-semibold text-[var(--ink-primary)]">
              Aditya Verma (AV.) → Scrolling Packet Path
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowOverlay((v) => !v)}
          className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--ink-body)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
        >
          {showOverlay ? (
            <>
              <EyeOff className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              <span>Hide Signal Path</span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5 text-[var(--accent-teal)]" aria-hidden="true" />
              <span>Show Signal Path</span>
            </>
          )}
        </button>
      </div>

      {/* FULL-HEIGHT S-CURVE SVG BACKBONE + HORIZONTAL CROSSING BARS */}
      {showOverlay && (
        <div
          className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <defs>
              <linearGradient
                id="scurve-beam-grad"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor={isLight ? '#0F766E' : '#5EEAD4'} />
                <stop offset="50%" stopColor={isLight ? '#C96A2B' : '#FDBA74'} />
                <stop offset="100%" stopColor={isLight ? '#2563EB' : '#93C5FD'} />
              </linearGradient>
            </defs>

            <path
              d={S_CURVE_SVG_PATH}
              fill="none"
              stroke={isLight ? '#C5D5CE' : '#4A5955'}
              strokeWidth="2.2"
              vectorEffect="non-scaling-stroke"
              strokeDasharray="6 6"
              strokeOpacity="0.9"
            />

            <motion.path
              d={S_CURVE_SVG_PATH}
              fill="none"
              stroke="url(#scurve-beam-grad)"
              strokeWidth="2.6"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: smoothProgress }}
              strokeOpacity="0.88"
            />

            {CURVE_GATES.map((gate, idx) => {
              const [gx, gy] = evalSCurve(gate.t);
              const reached = bucketSampleProgress >= gate.t - 0.04;
              return (
                <g key={gate.id}>
                  <line
                    x1={Math.max(40, gx - gate.span)}
                    y1={gy}
                    x2={Math.min(960, gx + gate.span)}
                    y2={gy}
                    stroke={reached ? gate.color : isLight ? '#C5D5CE' : '#4A5955'}
                    strokeWidth={reached ? '1.6' : '1.1'}
                    strokeOpacity={reached ? '0.72' : '0.45'}
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle
                    cx={gx}
                    cy={gy}
                    r={idx === 2 ? '5' : '3.5'}
                    fill={reached ? gate.color : isLight ? '#FFFFFF' : '#2B3432'}
                    stroke={gate.color}
                    strokeWidth="1.4"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}
          </svg>

          {/* Mid-Curve gNB / RAN Transport Relay Badge */}
          <div
            style={{ left: '21.5%', top: '50.5%' }}
            className="absolute hidden -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-lg border border-[var(--accent-amber)]/50 bg-[var(--bg-overlay)] px-3 py-1.5 shadow-md md:flex"
          >
            <Radio
              className="h-3.5 w-3.5 text-[var(--accent-amber)]"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] font-medium text-[var(--ink-primary)] whitespace-nowrap">
              gNB / L2 Transport Relay
            </span>
          </div>
        </div>
      )}

      {/* LIVE MOVING ENCAPSULATED PACKET RIDING ALONG THE S-CURVE */}
      {showOverlay && (
        <div
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            style={{ left: packetLeft, top: packetTop }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="flex flex-col items-center gap-1 rounded-xl border bg-[var(--bg-overlay)] px-2.5 py-2 shadow-xl"
              style={{ borderColor: packetState.accentColor }}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: packetState.accentColor }}
                />
                <span className="font-mono text-[10px] font-semibold text-[var(--ink-primary)] whitespace-nowrap">
                  {packetState.phase}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <AnimatePresence mode="popLayout" initial={false}>
                  {packetState.blocks.map((block) => (
                    <motion.span
                      key={block.id}
                      layout
                      initial={{ opacity: 0, scale: 0.78, x: -8 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.75, x: -8 }}
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 26,
                      }}
                      className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold whitespace-nowrap"
                      style={{
                        backgroundColor: block.color,
                        color: block.isPayload ? '#F2F7F5' : '#1B2523',
                      }}
                    >
                      <span>{block.code}</span>
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}

      {/* PORTFOLIO SECTIONS */}
      <div className="relative z-10">{children}</div>

      {/* BOTTOM-RIGHT RECEIVER UE ANCHOR */}
      <div className="relative z-20 mx-auto flex max-w-7xl justify-end px-5 pb-12 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className={`flex items-center gap-3.5 rounded-xl border px-4 py-3 text-left shadow-sm transition-colors ${
            activeSection === 'contact'
              ? 'border-[var(--accent-amber)]/75 bg-[var(--bg-card)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-card)] hover:border-[var(--accent-amber)]/60'
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-amber)]/45 bg-[var(--bg-surface)] text-[var(--accent-amber)]">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-[11px] text-[var(--accent-amber)]">
              Receiver UE · RX Decapsulation Complete
            </p>
            <p className="font-display text-sm font-semibold text-[var(--ink-primary)]">
              Visitor Device (You) · Handshake Ready
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
