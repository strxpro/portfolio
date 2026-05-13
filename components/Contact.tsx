'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function Contact() {
  const t = useTranslations('contact');
  const btnRef = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const onMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const radius = 180;
      if (dist < radius) {
        const t = 1 - dist / radius;
        x.set(dx * 0.35 * t);
        y.set(dy * 0.35 * t);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [x, y]);

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-graphite/10 py-32 md:py-52"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid grid-cols-12 opacity-[0.04]"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="border-l border-graphite" />
        ))}
      </div>

      <div className="container-x relative z-10">
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-graphite/30" />
          <span className="eyebrow">{t('label')}</span>
        </div>

        <h2 className="mt-10 text-display-lg font-medium leading-[0.95] tracking-[-0.03em] text-graphite">
          {t('headlineA')}
          <br />
          <span className="display-serif italic text-ocean">
            {t('headlineB')}
          </span>
        </h2>

        <div className="mt-14 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="max-w-md text-pretty text-base leading-relaxed text-graphite/85 md:text-lg">
              {t('subtitle')}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <motion.a
                ref={btnRef}
                style={{ x: sx, y: sy }}
                href={`mailto:${t('directEmail')}`}
                data-cursor="WRITE"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ocean px-7 py-5 text-paper"
              >
                <span className="relative z-10 text-[12px] uppercase tracking-[0.22em]">
                  {t('cta')}
                </span>
                <span className="relative z-10 grid h-7 w-7 place-items-center rounded-full bg-paper text-ocean transition-transform duration-500 ease-quint-out group-hover:rotate-[45deg]">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
                    <path
                      d="M3 13L13 3M13 3H6M13 3V10"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="absolute inset-0 -translate-y-full bg-graphite transition-transform duration-500 ease-quint-out group-hover:translate-y-0" />
              </motion.a>

              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
                {t('or')}
              </span>

              <a
                href={`mailto:${t('directEmail')}`}
                className="font-mono text-sm text-graphite underline decoration-bone/30 underline-offset-4 transition hover:decoration-terracotta"
              >
                {t('directEmail')}
              </a>
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <div className="rounded-2xl border border-graphite/10 bg-graphite/5 p-6 md:p-8">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-ocean opacity-75" />
                  <span className="relative h-2 w-2 rounded-full bg-ocean" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
                  {t('available')}
                </span>
              </div>

              <ul className="mt-6 space-y-4 text-sm text-graphite/80">
                <li className="flex justify-between gap-4 border-b border-graphite/10 pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                    Response
                  </span>
                  <span>≤ 24 h</span>
                </li>
                <li className="flex justify-between gap-4 border-b border-graphite/10 pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                    Studios
                  </span>
                  <span>Sardegna · Polska</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                    Languages
                  </span>
                  <span>PL · IT · EN</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
