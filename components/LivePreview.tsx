'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { Project } from '@/lib/projects';

type Props = {
  project: Project;
  onOpen: () => void;
  large?: boolean;
};

/**
 * Cartoon, hand-drawn-feel mockups for each project. No iframes (perf),
 * no stock screenshots — every mockup is unique SVG/CSS in light mode.
 */
export function LivePreview({ project, onOpen, large }: Props) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [4, -4]), { stiffness: 80, damping: 14 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-6, 6]), { stiffness: 80, damping: 14 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const aspect = large ? 'aspect-[16/9]' : 'aspect-[4/3]';

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onOpen}
      data-cursor="OPEN"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1400 }}
      className={`group relative ${aspect} w-full cursor-pointer overflow-hidden rounded-3xl border border-graphite/10 bg-chalk shadow-[0_30px_60px_-30px_rgba(61,91,255,0.25)] transition-shadow duration-500 hover:shadow-[0_40px_90px_-30px_rgba(61,91,255,0.45)]`}
    >
      {/* browser chrome */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-graphite/8 bg-chalk px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-graphite/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-graphite/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-graphite/15" />
        </div>
        <div className="flex flex-1 items-center gap-2 truncate rounded-md bg-graphite/5 px-3 py-1">
          <svg viewBox="0 0 16 16" className="h-3 w-3 text-graphite/50" fill="none">
            <path d="M8 1L13 3.5V8C13 11 10.5 13.5 8 14.5C5.5 13.5 3 11 3 8V3.5L8 1Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          <span className="truncate font-mono text-[10px] tracking-wide text-graphite/65">
            {project.domain}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-ocean opacity-75" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-ocean" />
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-graphite/55">
            live
          </span>
        </div>
      </div>

      {/* cartoon scene */}
      <div className="relative h-[calc(100%-2.6rem)] w-full overflow-hidden">
        {project.visual === 'sun' && <SunScene />}
        {project.visual === 'wave' && <WaveScene />}
        {project.visual === 'arch' && <ArchScene />}
        {project.visual === 'spotlight' && <StadiumScene />}
        {project.visual === 'amphora' && <AmphoraScene />}

        {/* hover overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="rounded-full bg-graphite/85 px-3 py-1.5 backdrop-blur-sm">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper">
              ({project.index}) · open case
            </span>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-full bg-ocean">
            <svg viewBox="0 0 16 16" className="h-4 w-4 text-chalk" fill="none">
              <path d="M3 13L13 3M13 3H6M13 3V10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================ */
/* Cartoon scenes — pure SVG/CSS, light mode, ocean+graphite     */
/* ============================================================ */

function CartoonChrome({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="relative h-full w-full bg-[radial-gradient(circle_at_30%_20%,#EEF1FF_0%,#F7F5EF_55%)]">
      <div className="absolute right-4 top-3 rounded-full bg-graphite/85 px-2.5 py-1">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-paper">
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}

function SunScene() {
  return (
    <CartoonChrome label="Il Girasole · 24">
      <svg viewBox="0 0 400 280" className="absolute inset-0 h-full w-full">
        {/* horizon line */}
        <line x1="0" y1="200" x2="400" y2="200" stroke="#0E0E10" strokeWidth="1" strokeDasharray="3 4" opacity="0.25" />
        {/* sun */}
        <circle cx="200" cy="160" r="52" fill="#3D5BFF" />
        <circle cx="200" cy="160" r="52" fill="none" stroke="#0E0E10" strokeWidth="1.5" />
        {/* sun rays */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const x1 = 200 + Math.cos(a) * 60;
          const y1 = 160 + Math.sin(a) * 60;
          const x2 = 200 + Math.cos(a) * 78;
          const y2 = 160 + Math.sin(a) * 78;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0E0E10" strokeWidth="1.2" strokeLinecap="round" />;
        })}
        {/* plates */}
        <ellipse cx="120" cy="232" rx="36" ry="6" fill="#0E0E10" opacity="0.08" />
        <circle cx="120" cy="220" r="18" fill="#FFFFFF" stroke="#0E0E10" strokeWidth="1.2" />
        <circle cx="120" cy="220" r="6" fill="#3D5BFF" />
        <ellipse cx="280" cy="232" rx="36" ry="6" fill="#0E0E10" opacity="0.08" />
        <circle cx="280" cy="220" r="18" fill="#FFFFFF" stroke="#0E0E10" strokeWidth="1.2" />
        <circle cx="280" cy="220" r="6" fill="#0E0E10" />
        {/* type */}
        <text x="20" y="40" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="22" fill="#0E0E10">il sole a tavola</text>
        <text x="20" y="58" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2" fill="#5C5E66">CUCINA SARDA · AGLIENTU</text>
      </svg>
    </CartoonChrome>
  );
}

function WaveScene() {
  return (
    <CartoonChrome label="Rena Bianca · sunbeds">
      <svg viewBox="0 0 400 280" className="absolute inset-0 h-full w-full">
        {/* wave */}
        <path d="M0 160 Q 50 130 100 160 T 200 160 T 300 160 T 400 160 L 400 280 L 0 280 Z" fill="#3D5BFF" opacity="0.18" />
        <path d="M0 160 Q 50 130 100 160 T 200 160 T 300 160 T 400 160" stroke="#0E0E10" strokeWidth="1.5" fill="none" />
        <path d="M0 175 Q 50 145 100 175 T 200 175 T 300 175 T 400 175" stroke="#3D5BFF" strokeWidth="1" fill="none" opacity="0.5" />
        {/* sun */}
        <circle cx="320" cy="80" r="22" fill="#3D5BFF" />
        <circle cx="320" cy="80" r="22" fill="none" stroke="#0E0E10" strokeWidth="1.5" />
        {/* sunbed grid */}
        {Array.from({ length: 14 }).map((_, i) => {
          const taken = [2, 5, 8, 9, 11].includes(i);
          const x = 28 + (i % 7) * 32;
          const y = 200 + Math.floor(i / 7) * 30;
          return (
            <g key={i}>
              <rect x={x} y={y} width="22" height="14" rx="2" fill={taken ? '#3D5BFF' : '#FFFFFF'} stroke="#0E0E10" strokeWidth="1" />
            </g>
          );
        })}
        {/* type */}
        <text x="20" y="40" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="22" fill="#0E0E10">sand · salt · sundown</text>
        <text x="20" y="58" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2" fill="#5C5E66">RENA BIANCA · 14 LETTINI</text>
      </svg>
    </CartoonChrome>
  );
}

function ArchScene() {
  return (
    <CartoonChrome label="Villa Dea · admin">
      <svg viewBox="0 0 400 280" className="absolute inset-0 h-full w-full">
        {/* villa silhouette - cartoon */}
        <path d="M80 200 L80 130 Q 80 80 130 80 Q 180 80 180 130 L180 200 Z" fill="#FFFFFF" stroke="#0E0E10" strokeWidth="1.5" />
        <rect x="100" y="150" width="20" height="40" fill="#3D5BFF" stroke="#0E0E10" strokeWidth="1.2" />
        <rect x="140" y="150" width="20" height="40" fill="#FFFFFF" stroke="#0E0E10" strokeWidth="1.2" />
        <line x1="80" y1="200" x2="180" y2="200" stroke="#0E0E10" strokeWidth="1.5" />
        {/* booking tile */}
        <g transform="translate(220 90)">
          <rect width="160" height="22" rx="4" fill="#3D5BFF" />
          <text x="10" y="15" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#FFFFFF">AUG 12—19</text>
          <text x="120" y="15" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#FFFFFF">€4 200</text>
          <rect y="32" width="160" height="22" rx="4" fill="#FFFFFF" stroke="#0E0E10" strokeWidth="1" />
          <text x="10" y="47" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#0E0E10">AUG 21—28</text>
          <text x="120" y="47" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#0E0E10">€3 800</text>
          <rect y="64" width="160" height="22" rx="4" fill="#FFFFFF" stroke="#0E0E10" strokeWidth="1" />
          <text x="10" y="79" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#0E0E10">SEP 02—09</text>
          <text x="120" y="79" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#0E0E10">€2 900</text>
        </g>
        {/* path */}
        <path d="M80 230 L 380 230" stroke="#0E0E10" strokeWidth="1" strokeDasharray="2 4" opacity="0.5" />
        {/* type */}
        <text x="20" y="40" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="20" fill="#0E0E10">villa dea · aglientu</text>
        <text x="20" y="56" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2" fill="#5C5E66">BOOKING.COM SYNC · LIVE</text>
      </svg>
    </CartoonChrome>
  );
}

function StadiumScene() {
  return (
    <CartoonChrome label="Cagliari · LIVE">
      <svg viewBox="0 0 400 280" className="absolute inset-0 h-full w-full">
        {/* pitch */}
        <ellipse cx="200" cy="170" rx="160" ry="58" fill="#3D5BFF" opacity="0.08" stroke="#0E0E10" strokeWidth="1.2" />
        <ellipse cx="200" cy="170" rx="50" ry="20" fill="none" stroke="#0E0E10" strokeWidth="1" opacity="0.5" />
        <line x1="200" y1="112" x2="200" y2="228" stroke="#0E0E10" strokeWidth="1" opacity="0.5" />
        {/* score */}
        <text x="120" y="100" fontFamily="Instrument Serif, serif" fontSize="46" fill="#0E0E10" textAnchor="middle">2</text>
        <text x="200" y="92" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="2" fill="#5C5E66" textAnchor="middle">78'</text>
        <text x="280" y="100" fontFamily="Instrument Serif, serif" fontSize="46" fill="#3D5BFF" textAnchor="middle">1</text>
        <text x="120" y="116" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#0E0E10" textAnchor="middle">CAG</text>
        <text x="280" y="116" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#0E0E10" textAnchor="middle">JUV</text>
        {/* live dot */}
        <circle cx="200" cy="48" r="4" fill="#3D5BFF">
          <animate attributeName="r" values="4;6;4" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <text x="210" y="52" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="2" fill="#0E0E10">LIVE STREAM</text>
        {/* social pipeline */}
        <g transform="translate(20 240)">
          {['IG · 12k', 'TT · 8.4k', 'YT · live', 'FB · 3k'].map((s, i) => (
            <g key={s} transform={`translate(${i * 90} 0)`}>
              <rect width="80" height="24" rx="12" fill="#FFFFFF" stroke="#0E0E10" strokeWidth="1" />
              <text x="40" y="16" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1" fill="#0E0E10" textAnchor="middle">{s}</text>
            </g>
          ))}
        </g>
      </svg>
    </CartoonChrome>
  );
}

function AmphoraScene() {
  return (
    <CartoonChrome label="Antiqua · Lot 048">
      <svg viewBox="0 0 400 280" className="absolute inset-0 h-full w-full">
        {/* shelf */}
        <line x1="40" y1="220" x2="360" y2="220" stroke="#0E0E10" strokeWidth="1.5" />
        {/* amphora */}
        <path d="M180 100 C 165 100 160 115 165 130 L 165 145 C 145 155 135 200 165 215 L 235 215 C 265 200 255 155 235 145 L 235 130 C 240 115 235 100 220 100 Q 200 96 180 100 Z" fill="#FFFFFF" stroke="#0E0E10" strokeWidth="1.5" />
        <line x1="170" y1="170" x2="230" y2="170" stroke="#0E0E10" strokeWidth="0.8" opacity="0.5" />
        <line x1="167" y1="190" x2="233" y2="190" stroke="#0E0E10" strokeWidth="0.8" opacity="0.5" />
        {/* handles */}
        <path d="M165 130 Q 155 140 165 155" stroke="#0E0E10" strokeWidth="1.2" fill="none" />
        <path d="M235 130 Q 245 140 235 155" stroke="#0E0E10" strokeWidth="1.2" fill="none" />
        {/* tag */}
        <g transform="translate(290 130)">
          <rect width="80" height="60" rx="4" fill="#3D5BFF" />
          <text x="10" y="22" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1" fill="#FFFFFF">LOT 048</text>
          <text x="10" y="44" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="20" fill="#FFFFFF">€1 850</text>
        </g>
        {/* type */}
        <text x="20" y="40" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="20" fill="#0E0E10">roman amphora · 1st cent.</text>
        <text x="20" y="56" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2" fill="#5C5E66">INSURED · WORLDWIDE SHIPPING</text>
      </svg>
    </CartoonChrome>
  );
}
