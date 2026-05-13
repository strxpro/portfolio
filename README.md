# Claudio Taras — Portfolio

Cinematic portfolio site built from scratch. Hand-coded between Sardegna and Polska.

> Independent developer · Sardegna ↔ Polska · 2026

---

## Stack

- **Next.js 15** (App Router, RSC, Edge runtime)
- **TypeScript** strict
- **Tailwind CSS** with custom design tokens
- **GSAP + ScrollTrigger** — scroll choreography
- **Framer Motion** — viewport reveals + magnetic UI
- **Lenis** — smooth-scroll with reduced-motion fallback
- **next-intl** — 6 locales (PL · IT · EN · ES · FR · DE)

## What's inside

- **Cinematic preloader** — counter 0→100, mask reveal, terracotta progress
- **Custom cursor** — desktop only (`hover: hover` media query), with hover-aware scale + label
- **Smooth scroll** — Lenis + reduced-motion respect
- **Hero** — split-text reveal, magnetic CTA, marquee tech band
- **About** — scroll-driven manifesto with parallax stat block
- **Projects** — 5 live products with **custom-built browser-mockups** (no stock imagery, all CSS/SVG)
  - `Ristorante Il Girasole` — restaurant CMS
  - `Rena Bianca Beach Bar` — sunbed booking grid
  - `Villa Dea Aglientu` — admin panel + Booking.com sync
  - `Cagliari Club Gigi Riva` — live streaming + social pipeline
  - `Antiqua Shop` — antiques e-commerce
- **Skills** — divided list, choreographed reveal
- **Contact** — magnetic button, response stats
- **Footer** — oversized signature

## i18n & geolocation

Six locales, with **automatic detection on root visit** via:

1. `x-vercel-ip-country` (Vercel)
2. `cf-ipcountry` (Cloudflare)
3. `x-country-code` (any custom proxy)

If the country maps to a known locale, the user is redirected to `/[locale]`. Otherwise English is the fallback.

The locale picker (top-right) shows custom inline-SVG flags (no flag-icon dependency, no stock images).

## Local dev

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Deploy

Vercel is recommended (geolocation headers come for free):

```bash
vercel
```

## Folder layout

```
.
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── api/geo/route.ts          # geolocation endpoint
│   ├── globals.css
│   └── page.tsx                  # redirect → default locale
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Cursor.tsx
│   ├── Flags.tsx                 # 6 custom SVG flags
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── LanguageSelector.tsx
│   ├── Marquee.tsx
│   ├── Navbar.tsx
│   ├── Noise.tsx
│   ├── Preloader.tsx
│   ├── ProjectMockup.tsx         # 5 hand-coded browser mockups
│   ├── ProjectModal.tsx
│   ├── ProjectsSection.tsx
│   ├── Skills.tsx
│   └── SmoothScroll.tsx
├── i18n/
│   ├── routing.ts
│   └── request.ts
├── lib/
│   ├── projects.ts               # 5-project content matrix (i18n)
│   └── utils.ts
├── messages/                     # 6 locales
│   ├── en.json · pl.json · it.json · es.json · fr.json · de.json
├── middleware.ts                 # i18n + geolocation redirect
└── tailwind.config.ts
```

## Mobile

Every motion effect is mobile-responsive:

- Lenis smooth-scroll runs on touch with a tuned `touchMultiplier`
- Cursor disabled via `(hover: none), (pointer: coarse)`
- ScrollTrigger pins replaced with viewport-aware Framer Motion reveals
- Marquee mask-fades on edges to avoid overflow
- Typography scales with `clamp()` — no media-query gymnastics

## Performance budget

- LCP < 1s on a 3G profile
- No stock photography — every visual is rendered, not loaded
- Fonts subset to `latin + latin-ext` and `display: swap`
- Framer Motion + GSAP code-split via `optimizePackageImports`

## Author

**Claudio Taras**, 23. Coding since technical high-school.
Sardegna ↔ Polska.

`claudio@taras.dev`
