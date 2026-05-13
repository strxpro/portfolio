'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { LanguageSelector } from './LanguageSelector';

export function Navbar() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5 md:py-7'
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <a
          href="#top"
          data-cursor="HOME"
          className="group flex items-center gap-3"
        >
          <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-graphite/20 bg-paper/40 backdrop-blur-md">
            <span className="display-serif text-lg leading-none text-graphite">c</span>
            <span className="absolute inset-0 -translate-x-full bg-ocean transition-transform duration-500 ease-quint-out group-hover:translate-x-0" />
            <span className="display-serif relative z-10 text-lg leading-none text-graphite mix-blend-difference">
              c
            </span>
          </span>
          <span className="hidden flex-col leading-none md:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
              Claudio Taras
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.22em] text-ash">
              Independent · Sardegna ↔ PL
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-graphite/15 bg-paper/40 px-2 py-2 backdrop-blur-md md:flex">
          {(
            [
              ['#work', t('work')],
              ['#about', t('about')],
              ['#approach', t('approach')],
              ['#contact', t('contact')],
            ] as const
          ).map(([href, label]) => (
            <a
              key={href}
              href={href}
              data-cursor="GO"
              className="rounded-full px-4 py-1.5 text-[12px] uppercase tracking-[0.18em] text-graphite/80 transition hover:bg-graphite/5 hover:text-graphite"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-graphite/15 bg-paper/40 px-3 py-2 backdrop-blur-md md:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-ocean opacity-75" />
              <span className="relative h-2 w-2 rounded-full bg-ocean" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
              {t('available')}
            </span>
          </span>
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
}
