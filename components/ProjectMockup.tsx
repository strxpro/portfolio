'use client';

import { motion } from 'framer-motion';
import type { Project } from '@/lib/projects';

function BrowserChrome({ domain, color }: { domain: string; color: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      </div>
      <div
        className="flex-1 truncate rounded-md px-3 py-1 text-center font-mono text-[10px] tracking-wide"
        style={{ backgroundColor: `${color}10`, color: `${color}` }}
      >
        {domain}
      </div>
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/30">live</div>
    </div>
  );
}

function SunVisual({ project }: { project: Project }) {
  const { color } = project;
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: color.bg }}>
      <motion.div
        aria-hidden
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
        className="absolute inset-0"
      >
        <div
          className="absolute left-1/2 top-[58%] h-[150%] w-[150%] -translate-x-1/2 rounded-full"
          style={{
            background: `radial-gradient(circle at center, ${color.glow} 0%, ${color.accent}55 35%, transparent 60%)`,
          }}
        />
      </motion.div>
      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: color.fg }}>
              IL GIRASOLE / 2024
            </div>
            <div className="mt-1 text-xs" style={{ color: `${color.fg}99` }}>
              Cucina sarda · Aglientu
            </div>
          </div>
          <div className="rounded-full border px-2 py-1" style={{ borderColor: `${color.fg}33` }}>
            <span className="font-mono text-[9px] uppercase tracking-[0.22em]" style={{ color: color.fg }}>
              Menu
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start">
          <div
            className="text-3xl leading-none md:text-5xl"
            style={{ color: color.fg, fontFamily: 'var(--font-display)', fontStyle: 'italic' }}
          >
            Il sole<br />a tavola.
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {['Antipasti', 'Primi', 'Secondi', 'Dolci'].map((c) => (
              <div
                key={c}
                className="rounded-md px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em]"
                style={{ background: `${color.fg}10`, color: color.fg }}
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function WaveVisual({ project }: { project: Project }) {
  const { color } = project;
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: color.bg }}>
      <svg className="absolute inset-x-0 bottom-0 h-[55%] w-full" viewBox="0 0 400 200" preserveAspectRatio="none">
        <defs>
          <linearGradient id="wave-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color.accent} stopOpacity="0.1" />
            <stop offset="100%" stopColor={color.accent} stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {[0, 12, 24].map((offset) => (
          <motion.path
            key={offset}
            d={`M0 ${100 + offset} Q100 ${60 + offset} 200 ${100 + offset} T400 ${100 + offset} L400 200 L0 200 Z`}
            fill={`url(#wave-grad)`}
            animate={{ d: [
              `M0 ${100 + offset} Q100 ${60 + offset} 200 ${100 + offset} T400 ${100 + offset} L400 200 L0 200 Z`,
              `M0 ${100 + offset} Q100 ${130 + offset} 200 ${100 + offset} T400 ${100 + offset} L400 200 L0 200 Z`,
              `M0 ${100 + offset} Q100 ${60 + offset} 200 ${100 + offset} T400 ${100 + offset} L400 200 L0 200 Z`,
            ] }}
            transition={{ duration: 6 + offset / 4, ease: 'easeInOut', repeat: Infinity }}
          />
        ))}
      </svg>

      <div
        className="absolute right-6 top-12 h-20 w-20 rounded-full"
        style={{ background: `radial-gradient(circle, ${color.glow} 0%, transparent 70%)` }}
      />

      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <div className="flex items-start justify-between">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: color.fg }}>
            RENA BIANCA / SUNBEDS
          </div>
          <div className="flex items-center gap-2 rounded-full border px-2 py-1" style={{ borderColor: `${color.fg}33` }}>
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full" style={{ background: color.accent }} />
              <span className="relative h-1.5 w-1.5 rounded-full" style={{ background: color.accent }} />
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.22em]" style={{ color: color.fg }}>
              live
            </span>
          </div>
        </div>

        <div>
          <div
            className="text-2xl leading-tight md:text-4xl"
            style={{ color: color.fg, fontFamily: 'var(--font-display)' }}
          >
            Sand. Salt.<br />
            <span style={{ fontStyle: 'italic', color: color.accent }}>Sundown.</span>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1">
            {Array.from({ length: 14 }).map((_, i) => {
              const taken = [2, 5, 8, 9, 11].includes(i);
              return (
                <div
                  key={i}
                  className="aspect-[3/4] rounded-sm"
                  style={{ background: taken ? color.accent : `${color.fg}18` }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ArchVisual({ project }: { project: Project }) {
  const { color } = project;
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: color.bg }}>
      <div className="absolute inset-0 grid grid-cols-12 gap-px opacity-[0.08]">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} style={{ background: color.fg }} />
        ))}
      </div>

      <div
        className="absolute left-1/2 top-12 h-[78%] w-[68%] -translate-x-1/2 rounded-t-[100%] border"
        style={{ borderColor: `${color.accent}66`, background: `linear-gradient(180deg, ${color.accent}12, transparent)` }}
      />
      <div
        className="absolute left-1/2 top-20 h-[58%] w-[44%] -translate-x-1/2 rounded-t-[100%] border"
        style={{ borderColor: `${color.accent}99`, background: `linear-gradient(180deg, ${color.glow}18, transparent)` }}
      />

      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: color.fg }}>
              VILLA DEA / ADMIN
            </div>
            <div className="mt-1 text-xs" style={{ color: `${color.fg}99` }}>
              Aglientu · Sardegna
            </div>
          </div>
          <div className="rounded-full px-2 py-1" style={{ background: color.accent }}>
            <span className="font-mono text-[9px] uppercase tracking-[0.22em]" style={{ color: color.bg }}>
              Booking
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {[
            ['Aug 12—19', 'Booked', '€4 200'],
            ['Aug 21—28', 'Hold', '€3 800'],
            ['Sep 02—09', 'Open', '€2 900'],
          ].map(([date, state, price], i) => (
            <motion.div
              key={date}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
              className="flex items-center justify-between rounded-md border px-3 py-2"
              style={{ borderColor: `${color.fg}18`, background: `${color.fg}06` }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: color.fg }}>
                {date}
              </span>
              <span
                className="rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em]"
                style={{
                  background: state === 'Booked' ? color.accent : state === 'Hold' ? `${color.accent}40` : `${color.fg}10`,
                  color: state === 'Booked' ? color.bg : color.fg,
                }}
              >
                {state}
              </span>
              <span className="font-mono text-[10px]" style={{ color: color.fg }}>
                {price}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SpotlightVisual({ project }: { project: Project }) {
  const { color } = project;
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: color.bg }}>
      <motion.div
        aria-hidden
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute -left-20 -top-20 h-[160%] w-[80%]"
        style={{
          background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, ${color.accent}30 30deg, transparent 60deg)`,
        }}
      />
      <div
        aria-hidden
        className="absolute right-0 top-0 h-full w-[40%]"
        style={{ background: `linear-gradient(90deg, transparent, ${color.bg})` }}
      />

      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: color.fg }}>
              GIGI RIVA · MATCH 23'
            </div>
            <div className="mt-1 text-xs" style={{ color: `${color.fg}99` }}>
              Santa Teresa Gallura · Live
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border px-2 py-1" style={{ borderColor: color.accent }}>
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full" style={{ background: color.accent }} />
              <span className="relative h-1.5 w-1.5 rounded-full" style={{ background: color.accent }} />
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.22em]" style={{ color: color.accent }}>
              live
            </span>
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between">
            <div className="flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: `${color.fg}99` }}>
                CAG
              </span>
              <span className="display-serif text-5xl md:text-6xl" style={{ color: color.fg }}>
                2
              </span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: `${color.fg}99` }}>
              78'
            </div>
            <div className="flex flex-col items-end">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: `${color.fg}99` }}>
                JUV
              </span>
              <span className="display-serif text-5xl md:text-6xl" style={{ color: color.fg }}>
                1
              </span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {['IG · 12k', 'TT · 8.4k', 'YT · live'].map((p) => (
              <div
                key={p}
                className="rounded-md px-2 py-1 text-center font-mono text-[9px] uppercase tracking-[0.22em]"
                style={{ background: `${color.fg}10`, color: color.fg }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AmphoraVisual({ project }: { project: Project }) {
  const { color } = project;
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: color.bg }}>
      <div className="absolute inset-0 grid-lines opacity-[0.08]" />

      <svg
        viewBox="0 0 240 320"
        className="absolute left-1/2 top-1/2 h-[78%] w-[42%] -translate-x-1/2 -translate-y-1/2"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="amph" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color.glow} stopOpacity="0.6" />
            <stop offset="100%" stopColor={color.accent} stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d="M120 20 C 100 20 95 40 100 60 L 100 80 C 60 100 40 160 80 240 C 100 280 140 280 160 240 C 200 160 180 100 140 80 L 140 60 C 145 40 140 20 120 20 Z"
          fill="url(#amph)"
          stroke={color.fg}
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <line x1="80" y1="140" x2="160" y2="140" stroke={color.fg} strokeOpacity="0.18" />
        <line x1="78" y1="180" x2="162" y2="180" stroke={color.fg} strokeOpacity="0.18" />
      </svg>

      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: color.fg }}>
              ANTIQUA · LOT 048
            </div>
            <div className="mt-1 text-xs" style={{ color: `${color.fg}99` }}>
              Roman amphora · 1st cent.
            </div>
          </div>
          <div className="rounded-full border px-2 py-1" style={{ borderColor: `${color.fg}33` }}>
            <span className="font-mono text-[9px] uppercase tracking-[0.22em]" style={{ color: color.fg }}>
              In stock
            </span>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div
              className="text-3xl leading-none md:text-4xl"
              style={{ color: color.fg, fontFamily: 'var(--font-display)', fontStyle: 'italic' }}
            >
              €1 850
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: `${color.fg}99` }}>
              Insured · Worldwide
            </div>
          </div>
          <div className="rounded-full px-3 py-2" style={{ background: color.accent }}>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: color.bg }}>
              Add to cart →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const visualMap = {
  sun: SunVisual,
  wave: WaveVisual,
  arch: ArchVisual,
  spotlight: SpotlightVisual,
  amphora: AmphoraVisual,
};

export function ProjectMockup({ project }: { project: Project }) {
  const Visual = visualMap[project.visual];
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
      <BrowserChrome domain={project.domain} color={project.color.fg} />
      <div className="absolute inset-0 top-[44px]">
        <Visual project={project} />
      </div>
    </div>
  );
}
