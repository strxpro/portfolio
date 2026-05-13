import type { SVGProps } from 'react';

const base = 'block rounded-[2px]';

export function FlagPL(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 16" className={base} {...props}>
      <rect width="24" height="8" fill="#F2EDE4" />
      <rect y="8" width="24" height="8" fill="#DC143C" />
    </svg>
  );
}

export function FlagIT(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 16" className={base} {...props}>
      <rect width="8" height="16" fill="#009246" />
      <rect x="8" width="8" height="16" fill="#F2EDE4" />
      <rect x="16" width="8" height="16" fill="#CE2B37" />
    </svg>
  );
}

export function FlagGB(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 16" className={base} {...props}>
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#F2EDE4" strokeWidth="2.4" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M12 0 V16 M0 8 H24" stroke="#F2EDE4" strokeWidth="3.6" />
      <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="1.8" />
    </svg>
  );
}

export function FlagES(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 16" className={base} {...props}>
      <rect width="24" height="16" fill="#AA151B" />
      <rect y="4" width="24" height="8" fill="#F1BF00" />
    </svg>
  );
}

export function FlagFR(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 16" className={base} {...props}>
      <rect width="8" height="16" fill="#0055A4" />
      <rect x="8" width="8" height="16" fill="#F2EDE4" />
      <rect x="16" width="8" height="16" fill="#EF4135" />
    </svg>
  );
}

export function FlagDE(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 16" className={base} {...props}>
      <rect width="24" height="5.33" fill="#000" />
      <rect y="5.33" width="24" height="5.33" fill="#DD0000" />
      <rect y="10.66" width="24" height="5.34" fill="#FFCE00" />
    </svg>
  );
}

export const flagsByLocale = {
  pl: FlagPL,
  it: FlagIT,
  en: FlagGB,
  es: FlagES,
  fr: FlagFR,
  de: FlagDE,
} as const;
