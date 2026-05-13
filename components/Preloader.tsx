'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { PreloaderScene } from './scene/PreloaderScene';

export function Preloader() {
  const t = useTranslations('preloader');
  const [progress, setProgress] = useState(0);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 2400;

    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setProgress(eased);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 350);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!done) return;
    const tid = setTimeout(() => {
      document.body.style.overflow = '';
      setRemoved(true);
      window.dispatchEvent(new CustomEvent('preloader:done'));
    }, 1300);
    return () => clearTimeout(tid);
  }, [done]);

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] overflow-hidden bg-paper text-graphite preloader-mask ${
        done ? 'preloader-out' : ''
      }`}
      aria-hidden
    >
      {/* 3D particle assembly */}
      <div className="absolute inset-0">
        <PreloaderScene progress={progress} />
      </div>

      {/* corner labels */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-6 top-6 md:left-10 md:top-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-graphite/70">
            C / T — 2026
          </div>
          <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
            Italo · Polacco
          </div>
        </div>

        <div className="absolute right-6 top-6 text-right md:right-10 md:top-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-graphite/70">
            {t('tagline')}
          </div>
          <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
            Sardegna ↔ Polska
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 px-6 pb-6 md:px-10 md:pb-10">
          <div className="flex items-end justify-between gap-6">
            <div className="flex flex-col">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
                {t('loading')}
              </span>
              <span
                className="display-serif mt-1 leading-none text-graphite"
                style={{ fontSize: 'clamp(4rem, 14vw, 12rem)' }}
              >
                {String(count).padStart(2, '0')}
                <span className="text-ocean">.</span>
              </span>
            </div>

            <div className="hidden flex-col items-end self-end md:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                Booting cinematic engine
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                {[
                  'particles',
                  'shaders',
                  'iframes',
                  'i18n',
                  'lenis',
                ][Math.min(4, Math.floor(progress * 5))]}{' '}
                ↓
              </span>
            </div>
          </div>

          {/* progress bar */}
          <div className="mt-6 h-px w-full bg-graphite/10">
            <div
              className="h-full bg-ocean transition-[width] duration-100"
              style={{ width: `${count}%` }}
            />
          </div>
          <div className="mt-2 grid grid-cols-12 gap-1">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className="h-[2px] w-full"
                style={{
                  background: progress * 12 > i ? '#E85D2F' : 'rgba(242,237,228,0.1)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
