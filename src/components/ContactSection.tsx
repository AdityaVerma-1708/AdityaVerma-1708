import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Radio,
  RotateCcw,
  Send,
  Smartphone,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/about';
import { SectionHeading } from './ui/SectionHeading';

interface ContactSectionProps {
  onOpenResume: () => void;
}

type HopStage = 'tx' | 'ran' | 'rx';

const STAGE_FRAMES: Record<
  HopStage,
  {
    title: string;
    detail: string;
    blocks: { id: string; label: string; color: string; isPayload?: boolean }[];
  }
> = {
  tx: {
    title: '1. TX Encapsulation (Source UE → Uu Uplink)',
    detail: 'Prepending Layer 2 (PDCP / RLC / MAC) headers around the profile payload.',
    blocks: [
      { id: 'mac', label: 'MAC / RLC', color: '#2DD4BF' },
      { id: 'pdcp', label: 'PDCP / IP', color: '#60A5FA' },
      { id: 'data', label: 'AV. Payload', color: '#222B29', isPayload: true },
    ],
  },
  ran: {
    title: '2. RAN & Transport Relay (gNB → Core UPF)',
    detail: 'Forwarding across Layer 2 transport & N3/GTP-U tunnel toward the serving gNB.',
    blocks: [
      { id: 'gtpu', label: 'GTP-U / N3', color: '#F59E56' },
      { id: 'pdcp', label: 'IP / Profile', color: '#60A5FA' },
      { id: 'data', label: 'AV. Payload', color: '#222B29', isPayload: true },
    ],
  },
  rx: {
    title: '3. RX Decapsulation (Downlink Uu → Receiver UE)',
    detail: 'Stripping transport & Layer 2 headers cleanly on reception — ready to connect.',
    blocks: [
      { id: 'app', label: 'App Ready · Connect with Aditya', color: '#F59E56' },
    ],
  },
};

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [transmissionKey, setTransmissionKey] = useState(0);
  const [hopStage, setHopStage] = useState<HopStage>('tx');

  const stageRef = useRef<HTMLDivElement>(null);
  const stageInView = useInView(stageRef, { once: true, amount: 0.35 });

  useEffect(() => {
    if (!stageInView) return;
    setHopStage('tx');
    const t1 = window.setTimeout(() => setHopStage('ran'), 950);
    const t2 = window.setTimeout(() => setHopStage('rx'), 1950);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [stageInView, transmissionKey]);

  const handleReplay = () => {
    setTransmissionKey((prev) => prev + 1);
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    }
  };

  const activeFrame = STAGE_FRAMES[hopStage];
  const delivered = hopStage === 'rx';

  const contactItems = [
    {
      id: 'email',
      label: 'Email',
      value: PROFILE_INFO.contact.email,
      href: PROFILE_INFO.contact.emailUrl,
      copyValue: PROFILE_INFO.contact.email,
      actionLabel: 'Email',
      isExternal: false,
      note: PROFILE_INFO.contact.emailNote,
      icon: Mail,
      accent: 'var(--accent-teal)',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: PROFILE_INFO.contact.linkedinLabel,
      href: PROFILE_INFO.contact.linkedinUrl,
      copyValue: PROFILE_INFO.contact.linkedinUrl,
      actionLabel: 'Open',
      isExternal: true,
      note: 'Connect professionally & follow career updates',
      icon: Linkedin,
      accent: 'var(--accent-blue)',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: PROFILE_INFO.contact.githubLabel,
      href: PROFILE_INFO.contact.githubUrl,
      copyValue: PROFILE_INFO.contact.githubUrl,
      actionLabel: 'Open',
      isExternal: true,
      note: 'Explore repositories, code & AI experiments',
      icon: Github,
      accent: 'var(--ink-primary)',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      value: PROFILE_INFO.contact.leetcodeLabel,
      href: PROFILE_INFO.contact.leetcodeUrl,
      copyValue: PROFILE_INFO.contact.leetcodeUrl,
      actionLabel: 'Open',
      isExternal: true,
      note: '300+ DSA & C++ problems solved',
      icon: Code2,
      accent: 'var(--accent-amber)',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: PROFILE_INFO.contact.instagramLabel,
      href: PROFILE_INFO.contact.instagramUrl,
      copyValue: PROFILE_INFO.contact.instagramUrl,
      actionLabel: 'Open',
      isExternal: true,
      note: 'Say hello & connect beyond engineering',
      icon: Instagram,
      accent: 'var(--accent-amber)',
    },
    {
      id: 'phone',
      label: 'Phone',
      value: PROFILE_INFO.contact.phone,
      href: PROFILE_INFO.contact.phoneUrl,
      copyValue: PROFILE_INFO.contact.phone,
      actionLabel: 'Call',
      isExternal: false,
      note: `${PROFILE_INFO.contact.location}`,
      icon: Phone,
      accent: 'var(--accent-teal)',
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] pb-16 pt-20 sm:pb-20 sm:pt-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div id="contact-heading">
            <SectionHeading
              index="06"
              eyebrow="Contact · End-to-End Delivery & Handshake"
              packetHeader="UE-1 → gNB / Core → UE-2"
              title="Complete the connection."
              description="From TX encapsulation at my device, through the RAN and transport network, to clean RX decapsulation on yours — pick a channel below to connect."
              accentColor="var(--accent-teal)"
            />
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex min-h-[44px] w-fit items-center gap-2.5 rounded-lg bg-[var(--accent-teal)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-teal-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-teal-hover)]"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span>View &amp; Download Resume</span>
          </button>
        </div>

        {/* 3GPP-Accurate 3-Hop Cellular End-to-End Transmission Stage */}
        <div
          ref={stageRef}
          className="mt-12 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex items-center gap-2.5 text-xs">
              <Send className="h-3.5 w-3.5 text-[var(--accent-teal)]" aria-hidden="true" />
              <span className="font-mono text-[var(--ink-body)]">
                5G End-to-End Flow: TX Encapsulation → gNB / Transport → RX Decapsulation
              </span>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] px-3 py-1.5 text-xs font-medium text-[var(--ink-body)] whitespace-nowrap transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[var(--accent-teal)]" aria-hidden="true" />
              <span>Replay Flow</span>
            </button>
          </div>

          {/* 3-Node Row: Source UE -> gNB / RAN & Core -> Receiver UE */}
          <div className="mt-7 grid grid-cols-1 items-center gap-4 lg:grid-cols-11">
            {/* Node 1: Source UE */}
            <div
              className={`flex items-center gap-3 rounded-xl border p-4 transition-colors lg:col-span-3 ${
                hopStage === 'tx'
                  ? 'border-[var(--accent-teal)] bg-[var(--bg-card-muted)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-card-muted)]/60'
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-teal)]/45 bg-[var(--bg-card)] text-[var(--accent-teal)]">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] text-[var(--accent-teal)]">
                  Source UE · TX
                </p>
                <p className="font-display truncate text-sm font-semibold text-[var(--ink-primary)]">
                  Aditya Verma
                </p>
                <p className="text-[11px] text-[var(--ink-muted)]">
                  Encapsulates L2 / IP
                </p>
              </div>
            </div>

            {/* Uplink Uu Channel */}
            <div className="flex flex-col items-center justify-center py-1 lg:col-span-1">
              <div className="relative h-[2px] w-full overflow-hidden bg-[var(--border-hairline)]">
                {stageInView && (
                  <motion.div
                    key={`ul-${transmissionKey}`}
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 0.9, ease: 'easeInOut' }}
                    className="h-full w-full bg-gradient-to-r from-transparent via-[var(--accent-teal)] to-transparent"
                  />
                )}
              </div>
              <span className="mt-1.5 font-mono text-[10px] text-[var(--ink-muted)] whitespace-nowrap">
                Uu (UL)
              </span>
            </div>

            {/* Node 2: gNB / RAN & Transport Core */}
            <div
              className={`flex items-center gap-3 rounded-xl border p-4 transition-colors lg:col-span-3 ${
                hopStage === 'ran'
                  ? 'border-[var(--accent-blue)] bg-[var(--bg-card-muted)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-card-muted)]/60'
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-blue)]/45 bg-[var(--bg-card)] text-[var(--accent-blue)]">
                <Radio className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] text-[var(--accent-blue)]">
                  RAN &amp; Transport
                </p>
                <p className="font-display truncate text-sm font-semibold text-[var(--ink-primary)]">
                  gNB · L2 &amp; UPF
                </p>
                <p className="text-[11px] text-[var(--ink-muted)]">
                  F1-U / N3 forwarding
                </p>
              </div>
            </div>

            {/* Downlink Uu Channel */}
            <div className="flex flex-col items-center justify-center py-1 lg:col-span-1">
              <div className="relative h-[2px] w-full overflow-hidden bg-[var(--border-hairline)]">
                {stageInView && (
                  <motion.div
                    key={`dl-${transmissionKey}`}
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 0.9, delay: 1.0, ease: 'easeInOut' }}
                    className="h-full w-full bg-gradient-to-r from-transparent via-[var(--accent-amber)] to-transparent"
                  />
                )}
              </div>
              <span className="mt-1.5 font-mono text-[10px] text-[var(--ink-muted)] whitespace-nowrap">
                Uu (DL)
              </span>
            </div>

            {/* Node 3: Receiver UE */}
            <div
              className={`flex items-center gap-3 rounded-xl border p-4 transition-colors lg:col-span-3 ${
                delivered
                  ? 'border-[var(--accent-amber)] bg-[var(--bg-card-muted)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-card-muted)]/60'
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-[var(--bg-card)] transition-colors ${
                  delivered
                    ? 'border-[var(--accent-amber)]/60 text-[var(--accent-amber)]'
                    : 'border-[var(--border-hairline)] text-[var(--ink-muted)]'
                }`}
              >
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] text-[var(--accent-amber)]">
                  Receiver UE · RX
                </p>
                <p className="font-display truncate text-sm font-semibold text-[var(--ink-primary)]">
                  {delivered ? 'Decapsulated · You' : 'Visitor Device'}
                </p>
                <p className="text-[11px] text-[var(--ink-muted)]">
                  {delivered ? 'Ready to connect' : 'Awaiting downlink...'}
                </p>
              </div>
            </div>
          </div>

          {/* Live Packet Frame Inspector */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] p-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold text-[var(--ink-primary)]">
                {activeFrame.title}
              </p>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                {activeFrame.detail}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <AnimatePresence mode="popLayout" initial={false}>
                {activeFrame.blocks.map((blk) => (
                  <motion.span
                    key={`${hopStage}-${blk.id}`}
                    layout
                    initial={{ opacity: 0, x: -10, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 10, scale: 0.85 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                    className="rounded-md px-2.5 py-1.5 font-mono text-[11px] font-semibold whitespace-nowrap"
                    style={{
                      backgroundColor: blk.color,
                      color: blk.isPayload ? '#F2F7F5' : '#1B2523',
                    }}
                  >
                    {blk.label}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Social & Direct Connection Channels Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {contactItems.map((item, idx) => {
            const Icon = item.icon;
            const isCopied = copiedKey === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 shadow-xs transition-colors hover:border-[var(--border-strong)] sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)]"
                    style={{ color: item.accent }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--ink-muted)]">
                      {item.label}
                    </p>
                    <a
                      href={item.href}
                      target={item.isExternal ? '_blank' : undefined}
                      rel={item.isExternal ? 'noopener noreferrer' : undefined}
                      className="mt-0.5 block truncate font-mono text-sm text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-teal)]"
                    >
                      {item.value}
                    </a>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">{item.note}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={item.href}
                    target={item.isExternal ? '_blank' : undefined}
                    rel={item.isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-teal)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-teal-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-teal-hover)]"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.copyValue)}
                    aria-label={`Copy ${item.label}`}
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] px-3 py-2 text-xs font-medium text-[var(--ink-body)] whitespace-nowrap transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                  >
                    {isCopied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[var(--accent-teal)]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-3.5 w-3.5 text-[var(--ink-muted)]"
                          aria-hidden="true"
                        />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
