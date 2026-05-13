import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'pl', 'it', 'es', 'fr', 'de'],
  defaultLocale: 'en',
  localePrefix: 'always',
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);

export const localeMeta: Record<Locale, { name: string; native: string; flag: string }> = {
  en: { name: 'English', native: 'English', flag: 'gb' },
  pl: { name: 'Polish', native: 'Polski', flag: 'pl' },
  it: { name: 'Italian', native: 'Italiano', flag: 'it' },
  es: { name: 'Spanish', native: 'Español', flag: 'es' },
  fr: { name: 'French', native: 'Français', flag: 'fr' },
  de: { name: 'German', native: 'Deutsch', flag: 'de' },
};

export const countryToLocale: Record<string, Locale> = {
  PL: 'pl',
  IT: 'it', SM: 'it', VA: 'it',
  ES: 'es', AR: 'es', MX: 'es', CO: 'es', CL: 'es', PE: 'es',
  FR: 'fr', BE: 'fr', LU: 'fr', MC: 'fr',
  DE: 'de', AT: 'de', CH: 'de', LI: 'de',
  GB: 'en', US: 'en', IE: 'en', AU: 'en', CA: 'en', NZ: 'en',
};
