import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { countryToLocale, routing } from '@/i18n/routing';

export const runtime = 'edge';

export async function GET() {
  const h = await headers();
  const country =
    h.get('x-vercel-ip-country') ||
    h.get('cf-ipcountry') ||
    h.get('x-country-code') ||
    '';

  const locale = countryToLocale[country.toUpperCase()] || routing.defaultLocale;

  return NextResponse.json({
    country: country || null,
    locale,
    available: routing.locales,
  });
}
