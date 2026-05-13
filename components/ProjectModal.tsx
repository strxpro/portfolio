'use client';

import { useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { LivePreview } from './LivePreview';
import type { Project } from '@/lib/projects';
import type { Locale } from '@/i18n/routing';

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const t = useTranslations('projects');
  const locale = useLocale() as Locale;

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-paper/90 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="container-tight relative my-12 grid gap-10 md:my-20 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-7">
              <div className="sticky top-12">
                <LivePreview project={project} onOpen={() => {}} large />
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                  ({project.index})
                </span>
                <button
                  onClick={onClose}
                  data-cursor="CLOSE"
                  className="group flex items-center gap-2 rounded-full border border-graphite/20 px-4 py-2 transition hover:border-graphite hover:bg-graphite/5"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
                    {t('close')}
                  </span>
                  <svg viewBox="0 0 16 16" className="h-3 w-3 text-graphite" fill="none">
                    <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <h3 className="display-serif mt-6 text-4xl leading-tight text-graphite md:text-5xl">
                {project.brand}
              </h3>

              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ocean">
                {project.category[locale]}
              </div>

              <p className="mt-6 text-pretty text-base leading-relaxed text-graphite/85">
                {project.description[locale]}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-graphite/10 bg-graphite/5">
                <div className="bg-paper p-4">
                  <div className="eyebrow">{t('year')}</div>
                  <div className="mt-2 text-lg text-graphite">{project.year}</div>
                </div>
                <div className="bg-paper p-4">
                  <div className="eyebrow">{t('role')}</div>
                  <div className="mt-2 text-sm text-graphite">{project.role[locale]}</div>
                </div>
              </div>

              <div className="mt-8">
                <div className="eyebrow">{t('highlights')}</div>
                <ul className="mt-3 space-y-2">
                  {project.highlights[locale].map((h, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-graphite/85">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ocean" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <div className="eyebrow">{t('stack')}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-graphite/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-graphite/85"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="eyebrow">{t('scopeLabel')}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.scope.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-graphite/5 px-3 py-1 text-[11px] text-graphite/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="group mt-10 inline-flex items-center gap-3 overflow-hidden rounded-full bg-ocean px-6 py-4 text-paper"
              >
                <span className="text-[12px] uppercase tracking-[0.22em]">
                  {t('viewLive')}
                </span>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-paper text-ocean transition-transform duration-500 ease-quint-out group-hover:rotate-[45deg]">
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
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
