'use client';

import { ReactNode } from 'react';

export function Marquee({
  children,
  reverse = false,
  className = '',
}: {
  children: ReactNode;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`mask-fade-x overflow-hidden whitespace-nowrap ${className}`}>
      <div
        className={`inline-flex gap-12 will-change-transform ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
        style={{ minWidth: '200%' }}
      >
        <div className="inline-flex shrink-0 gap-12">{children}</div>
        <div className="inline-flex shrink-0 gap-12" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
