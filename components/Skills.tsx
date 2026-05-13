'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export function Skills() {
  const t = useTranslations('skills');
  const items = t.raw('items') as Array<{ t: string; d: string }>;

  return (
    <section
      id="approach"
      className="relative isolate border-t border-graphite/10 py-28 md:py-44"
    >
      <div className="container-x">
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-graphite/30" />
          <span className="eyebrow">{t('label')}</span>
        </div>

        <h2 className="mt-8 max-w-4xl text-display-md font-medium leading-[1.0] tracking-[-0.02em] text-graphite">
          <span className="display-serif italic">{t('headline')}</span>
        </h2>

        <ul className="mt-20 divide-y divide-graphite/10 border-y border-graphite/10">
          {items.map((it, i) => (
            <motion.li
              key={it.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: '-15%' }}
              className="group grid grid-cols-12 gap-6 py-8 md:py-10"
            >
              <div className="col-span-12 flex items-baseline gap-4 md:col-span-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
                  0{i + 1}
                </span>
              </div>
              <div className="col-span-12 md:col-span-4">
                <h3 className="text-xl font-medium tracking-[-0.01em] text-graphite md:text-2xl">
                  {it.t}
                </h3>
              </div>
              <div className="col-span-12 md:col-span-7">
                <p className="text-pretty text-sm text-graphite/75 md:text-base">
                  {it.d}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
