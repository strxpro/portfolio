'use client';

import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="relative isolate overflow-hidden border-t border-graphite/10 bg-paper">
      <div className="container-x py-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-graphite">
            Claudio Taras
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
            {t('made')}
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
            {t('year')}
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="select-none overflow-hidden text-center"
      >
        <div
          className="display-serif leading-[0.85] text-graphite/[0.07]"
          style={{ fontSize: 'clamp(6rem, 22vw, 26rem)', fontStyle: 'italic' }}
        >
          claudio·taras
        </div>
      </div>
    </footer>
  );
}
