import { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  Check,
  Copy,
  FileDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  RotateCcw,
  Send,
  Smartphone,
} from 'lucide-react';
import { PACKET_SEGMENTS, PROFILE_INFO } from '../data/about';
import { SectionHeading } from './ui/SectionHeading';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [transmissionKey, setTransmissionKey] = useState(0);
  const [delivered, setDelivered] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const stageInView = useInView(stageRef, { once: true, amount: 0.35 });

  const payloadHeaders = PACKET_SEGMENTS.filter((seg) => seg.id !== 'contact');

  const handleReplay = () => {
    setDelivered(false);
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

  const contactItems = [
    {
      id: 'email',
      label: 'Email',
      value: PROFILE_INFO.contact.email,
      note: 'Placeholder address — replace with your personal email',
      icon: Mail,
      accent: '#22D3EE',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: PROFILE_INFO.contact.linkedinLabel,
      note: 'Professional profile placeholder — add your LinkedIn handle',
      icon: Linkedin,
      accent: '#60A5FA',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: PROFILE_INFO.contact.githubLabel,
      note: 'Code & repositories placeholder — add your GitHub handle',
      icon: Github,
      accent: '#A78BFA',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: PROFILE_INFO.contact.instagramLabel,
      note: 'Social profile placeholder — add your Instagram handle',
      icon: Instagram,
      accent: '#F472B6',
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-slate-800/70 bg-[#0B1220] pb-20 pt-20 sm:pb-24 sm:pt-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div id="contact-heading">
            <SectionHeading
              index="06"
              eyebrow="Contact · Packet Delivery & Handshake"
              packetHeader="Transmit TX · Aditya → You"
              title="Complete the connection."
              description="Every section you scrolled through assembled into one profile packet — now delivered from my device to yours. Pick a channel below to say hello."
              accentColor="#22D3EE"
            />
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex min-h-[44px] w-fit items-center gap-2.5 rounded-lg bg-[#22D3EE] px-6 py-2.5 text-sm font-semibold text-[#080D18] whitespace-nowrap transition-colors hover:bg-[#67E8F9]"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span>View &amp; Download Resume</span>
          </button>
        </div>

        {/* Interactive Node-to-Node Packet Transmission Stage (Aditya -> Visitor) */}
        <div
          ref={stageRef}
          className="mt-12 overflow-hidden rounded-2xl border border-slate-800/90 bg-[#080E1B] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-2.5 text-xs">
              <Send className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span className="font-mono text-slate-300">
                End-to-End Portfolio Packet Transmission
              </span>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#101B2C] px-3 py-1.5 text-xs font-medium text-slate-300 whitespace-nowrap transition-colors hover:border-slate-500 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>Replay Transmission</span>
            </button>
          </div>

          {/* Source Node -> Animated Channel -> Destination Node */}
          <div className="mt-7 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            {/* Source Node: Aditya Verma */}
            <div className="flex items-center gap-3.5 rounded-xl border border-slate-800 bg-[#101B2C]/85 p-4 md:col-span-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#22D3EE]/40 bg-[#080D18] text-[#22D3EE]">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#22D3EE]">
                  Sender · AV.
                </p>
                <p className="font-display truncate text-sm font-semibold text-[#F8FAFC]">
                  Aditya Verma
                </p>
                <p className="text-[11px] text-slate-400">
                  6 headers encapsulated
                </p>
              </div>
            </div>

            {/* Animated Wireless / Optical Transmission Track */}
            <div className="relative flex flex-col items-center justify-center py-4 md:col-span-6">
              {/* Base channel rail */}
              <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-slate-800">
                {stageInView && (
                  <motion.div
                    key={`beam-${transmissionKey}`}
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{
                      duration: 1.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#22D3EE] to-[#A78BFA]"
                  />
                )}
              </div>

              {/* Moving Encapsulated Multi-Header Packet */}
              <div className="relative mt-4 h-11 w-full overflow-hidden">
                {stageInView && (
                  <motion.div
                    key={`packet-${transmissionKey}`}
                    initial={{ left: '0%', x: '0%', opacity: 0.25 }}
                    animate={{ left: '100%', x: '-100%', opacity: 1 }}
                    transition={{
                      duration: 1.85,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onAnimationComplete={() => setDelivered(true)}
                    className="absolute top-0 flex items-center gap-0.5 rounded-lg border border-slate-600/80 bg-[#111C2D] p-1 shadow-lg"
                  >
                    {payloadHeaders.map((seg) => (
                      <span
                        key={seg.id}
                        className="flex h-7 items-center rounded px-1.5 font-mono text-[10px] font-medium text-[#080D18]"
                        style={{ backgroundColor: seg.color }}
                      >
                        {seg.headerCode}
                      </span>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Encapsulated Header Breakdown Legend */}
              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-slate-400">
                {payloadHeaders.map((seg, idx) => (
                  <span key={seg.id} className="inline-flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: seg.color }}
                      aria-hidden="true"
                    />
                    <span>{seg.shortLabel}</span>
                    {idx < payloadHeaders.length - 1 && (
                      <span className="text-slate-600" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Destination Node: Visitor */}
            <motion.div
              animate={{
                borderColor: delivered
                  ? 'rgba(167, 139, 250, 0.65)'
                  : 'rgba(30, 41, 59, 1)',
              }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-3.5 rounded-xl border bg-[#101B2C]/85 p-4 md:col-span-3"
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border bg-[#080D18] transition-colors duration-300 ${
                  delivered
                    ? 'border-[#A78BFA]/60 text-[#A78BFA]'
                    : 'border-slate-700 text-slate-400'
                }`}
              >
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#A78BFA]">
                  Receiver · You
                </p>
                <p className="font-display truncate text-sm font-semibold text-[#F8FAFC]">
                  {delivered ? 'Packet Delivered' : 'Receiving Packet'}
                </p>
                <p className="text-[11px] text-slate-400">
                  {delivered
                    ? 'Ready to connect below'
                    : 'Awaiting handshake...'}
                </p>
              </div>
            </motion.div>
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
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800/90 bg-[#111C2D] p-5 transition-colors hover:border-slate-700 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1323]"
                    style={{ color: item.accent }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-sm text-[#F8FAFC]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{item.note}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.value)}
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-[#101B2C] px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-slate-500 hover:text-white"
                >
                  {isCopied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#22D3EE]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 text-slate-400"
                        aria-hidden="true"
                      />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
