'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { routing, type Locale, localeMeta } from '@/i18n/routing';
import { flagsByLocale } from './Flags';
import { AnimatePresence, motion } from 'framer-motion';

export function LanguageSelector() {
  const locale = useLocale() as Locale;
  const t = useTranslations('lang');
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const switchTo = (next: Locale) => {
    router.replace(pathname, { locale: next });
    setOpen(false);
  };

  const CurrentFlag = flagsByLocale[locale];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        data-cursor="LANG"
        className="group flex items-center gap-2.5 rounded-full border border-graphite/15 bg-paper/40 px-3.5 py-2 backdrop-blur-md transition hover:border-graphite/40"
      >
        <CurrentFlag className="h-3.5 w-5" />
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
          {locale}
        </span>
        <svg
          className={`h-3 w-3 text-ash transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-[calc(100%+10px)] w-[260px] overflow-hidden rounded-2xl border border-graphite/15 bg-paper/95 backdrop-blur-xl shadow-2xl"
            role="listbox"
          >
            <div className="border-b border-graphite/10 px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                {t('label')}
              </div>
              <div className="mt-1 text-[11px] text-ash/80">{t('auto')}</div>
            </div>
            <ul className="py-1">
              {routing.locales.map((loc) => {
                const Flag = flagsByLocale[loc];
                const meta = localeMeta[loc];
                const active = loc === locale;
                return (
                  <li key={loc}>
                    <button
                      type="button"
                      onClick={() => switchTo(loc)}
                      role="option"
                      aria-selected={active}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-ocean/10 text-graphite'
                          : 'text-graphite/85 hover:bg-graphite/5'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Flag className="h-3.5 w-5" />
                        <span className="text-[13px]">{meta.native}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                        {loc}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
