'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useScroll, useTransform } from 'framer-motion';

export function About() {
  const t = useTranslations('about');
  const ref = useRef<HTMLElement>(null);
  const stats = t.raw('stats') as Array<{ k: string; v: string }>;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const yA = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);
  const yB = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const headlineRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!headlineRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          headlineRef.current?.classList.add('is-revealed');
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(headlineRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="about"
      className="relative isolate overflow-hidden border-t border-graphite/10 py-28 md:py-44"
    >
      <motion.div
        aria-hidden
        style={{ y: yA }}
        className="pointer-events-none absolute -left-32 top-32 h-[36vw] w-[36vw] max-h-[480px] max-w-[480px] rounded-full bg-gradient-to-br from-ocean/15 to-transparent blur-3xl"
      />

      <div className="container-x relative z-10">
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-graphite/30" />
          <span className="eyebrow">{t('label')}</span>
        </div>

        <h2
          ref={headlineRef}
          className="mt-10 text-display-md font-medium leading-[1.0] tracking-[-0.02em] text-graphite"
        >
          <span className="line-reveal">
            <span className="inline-block">{t('headlineA')}</span>
          </span>
          <br />
          <span className="line-reveal">
            <span className="inline-block">
              <span className="display-serif italic text-graphite/85">{t('headlineB')}</span>
            </span>
          </span>
        </h2>

        <div className="mt-16 grid gap-16 md:grid-cols-12 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: '-15%' }}
            className="md:col-span-5 md:col-start-1"
          >
            <div className="space-y-6 text-pretty text-base leading-relaxed text-graphite/82 md:text-lg">
              <p>{t('p1')}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            viewport={{ once: true, margin: '-15%' }}
            className="md:col-span-6 md:col-start-7"
          >
            <div className="space-y-6 text-pretty text-base leading-relaxed text-graphite/82 md:text-lg">
              <p>{t('p2')}</p>
              <p className="display-serif text-2xl italic leading-snug text-graphite md:text-3xl">
                {t('p3')}
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          style={{ y: yB }}
          className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-graphite/10 bg-graphite/5 md:grid-cols-4"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              viewport={{ once: true }}
              className="bg-paper p-6 md:p-8"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                {s.k}
              </div>
              <div className="display-serif mt-3 text-4xl text-graphite md:text-5xl">
                {s.v}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
