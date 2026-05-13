'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Marquee } from './Marquee';

export function Hero() {
  const t = useTranslations('hero');
  const root = useRef<HTMLElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const orbX = useTransform(sx, (v) => `${v * 0.06}px`);
  const orbY = useTransform(sy, (v) => `${v * 0.06}px`);
  const counterX = useTransform(sx, (v) => `${v * -0.04}px`);
  const counterY = useTransform(sy, (v) => `${v * -0.04}px`);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX - window.innerWidth / 2);
      my.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  useEffect(() => {
    const onDone = () => {
      root.current?.classList.add('is-revealed');
    };
    window.addEventListener('preloader:done', onDone, { once: true });
    const t = setTimeout(onDone, 2200);
    return () => {
      window.removeEventListener('preloader:done', onDone);
      clearTimeout(t);
    };
  }, []);

  const tech = t('marquee');

  return (
    <section
      ref={root}
      id="top"
      className="relative isolate overflow-hidden pt-32 pb-12 md:pt-40 md:pb-20"
      style={{ minHeight: 'min(100vh, 1100px)' }}
    >
      {/* gentle paper-tone halo behind text on light mode */}
      <motion.div
        ref={orbRef}
        aria-hidden
        style={{ x: orbX, y: orbY }}
        className="pointer-events-none absolute -right-40 -top-32 h-[60vw] w-[60vw] max-h-[820px] max-w-[820px] rounded-full bg-gradient-to-br from-ocean/8 via-ocean/3 to-transparent blur-3xl"
      />
      <motion.div
        aria-hidden
        style={{ x: counterX, y: counterY }}
        className="pointer-events-none absolute -bottom-48 -left-40 h-[45vw] w-[45vw] max-h-[600px] max-w-[600px] rounded-full bg-gradient-to-tr from-graphite/4 to-transparent blur-3xl"
      />

      <div className="container-x relative z-10">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-graphite/30" />
            <span className="eyebrow">{t('eyebrow')}</span>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
              N 41° 06′ · E 9° 09′
            </span>
            <span className="h-px w-10 bg-graphite/30" />
          </div>
        </div>

        <h1 className="mt-12 md:mt-20">
          <span className="block text-display-xl font-medium leading-[0.88] tracking-[-0.04em] text-graphite">
            <span className="line-reveal">
              <span className="inline-block">{t('titleA')}</span>
            </span>
          </span>
          <span className="mt-1 block text-display-xl leading-[0.88] tracking-[-0.04em] text-graphite md:mt-2">
            <span className="line-reveal">
              <span className="inline-block">
                <span className="display-serif text-graphite/95">{t('titleB')}</span>
              </span>
            </span>
            <span className="line-reveal ml-3 md:ml-6">
              <span className="inline-block">
                <span className="display-serif italic text-ocean">{t('titleC')}</span>
              </span>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-16 md:grid-cols-12 md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
            className="md:col-span-7 lg:col-span-6 text-pretty text-base leading-relaxed text-graphite/85 md:text-lg"
          >
            {t('subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.35 }}
            className="flex flex-wrap items-center gap-3 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9 md:justify-end"
          >
            <a
              href="#work"
              data-cursor="WORK"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-graphite px-6 py-4 text-paper transition"
            >
              <span className="relative z-10 text-[12px] uppercase tracking-[0.22em]">
                {t('ctaPrimary')}
              </span>
              <span className="relative z-10 grid h-7 w-7 place-items-center rounded-full bg-paper text-graphite transition-transform duration-500 ease-quint-out group-hover:rotate-[45deg]">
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
              <span className="absolute inset-0 -translate-x-full bg-ocean transition-transform duration-500 ease-quint-out group-hover:translate-x-0" />
            </a>
            <a
              href="#about"
              data-cursor="READ"
              className="inline-flex items-center gap-2 rounded-full border border-graphite/30 px-5 py-4 text-[12px] uppercase tracking-[0.22em] text-graphite transition hover:border-graphite hover:bg-graphite/5"
            >
              {t('ctaSecondary')}
            </a>
          </motion.div>
        </div>
      </div>

      <div className="container-x relative z-10 mt-20 flex items-end justify-between md:mt-32">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="flex items-center gap-3"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-graphite/20">
            <svg viewBox="0 0 16 16" className="h-3 w-3 text-graphite" fill="none">
              <path
                d="M8 2V14M8 14L3 9M8 14L13 9"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
            {t('scrollHint')}
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="hidden items-center gap-2 md:flex"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
            05 · live products
          </span>
          <span className="h-px w-12 bg-graphite/30" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
            06 · languages
          </span>
        </motion.div>
      </div>

      <div className="relative z-10 mt-16 border-y border-graphite/10 py-5 md:mt-24">
        <Marquee>
          {tech.split('·').map((chunk, i) => (
            <span
              key={`${chunk.trim()}-${i}`}
              className="flex items-center gap-12 font-mono text-[12px] uppercase tracking-[0.22em] text-graphite/70"
            >
              {chunk.trim()}
              <span className="inline-block h-1 w-1 rounded-full bg-ocean/80" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
