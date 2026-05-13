import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center bg-ink text-bone">
        <div className="text-center">
          <div
            className="leading-none italic"
            style={{ fontFamily: 'var(--font-display, Georgia, serif)', fontSize: 'clamp(6rem, 14vw, 12rem)' }}
          >
            404
          </div>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-mist">
            Page not found · Pagina non trovana
          </p>
          <Link
            href="/en"
            className="mt-8 inline-block rounded-full border border-bone/30 px-6 py-3 font-mono text-xs uppercase tracking-[0.22em] hover:bg-bone/5"
          >
            Back home
          </Link>
        </div>
      </body>
    </html>
  );
}
