'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { projects, type Project } from '@/lib/projects';
import { LivePreview } from './LivePreview';
import { ProjectModal } from './ProjectModal';
import type { Locale } from '@/i18n/routing';

export function ProjectsSection() {
  const t = useTranslations('projects');
  const locale = useLocale() as Locale;
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section
      id="work"
      className="relative isolate border-t border-graphite/10 py-28 md:py-44"
    >
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-graphite/30" />
              <span className="eyebrow">{t('label')}</span>
            </div>
            <h2 className="mt-8 text-display-md font-medium leading-[1.0] tracking-[-0.02em] text-graphite">
              {t('headline')}
              <br />
              <span className="display-serif italic text-graphite/70">
                {t('headlineSub')}
              </span>
            </h2>
          </div>
          <div className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-ash md:block">
            ↳ studio · 5 / 5 · cases
          </div>
        </div>

        <ul className="mt-20 grid gap-x-8 gap-y-24 md:grid-cols-12">
          {projects.map((p, i) => {
            const featured = p.slug === 'cagliari-club' || p.slug === 'villa-dea';
            return (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: (i % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: '-10%' }}
                className={`group flex flex-col gap-6 ${
                  featured
                    ? 'md:col-span-12'
                    : i % 2 === 0
                    ? 'md:col-span-7'
                    : 'md:col-span-5 md:mt-32'
                }`}
              >
                <LivePreview
                  project={p}
                  onOpen={() => setActive(p)}
                  large={featured}
                />

                <div className="mt-2 flex items-start justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ocean">
                        ({p.index})
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                        {p.category[locale]} · {p.year}
                      </span>
                    </div>
                    <h3 className="mt-3 text-2xl font-medium tracking-[-0.01em] text-graphite md:text-3xl">
                      {p.brand}
                    </h3>
                    <p className="mt-2 max-w-xl text-pretty text-sm text-graphite/75 md:text-base">
                      {p.tagline[locale]}
                    </p>
                  </div>
                  <div className="hidden shrink-0 self-end md:block">
                    <span className="inline-flex items-center gap-2 rounded-full border border-graphite/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-graphite transition group-hover:border-ocean group-hover:bg-ocean/10 group-hover:text-ocean">
                      {t('viewCase')}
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
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
