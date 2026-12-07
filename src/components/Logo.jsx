'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Krooz TV mark: white "K" with a small crimson square on a solid teal tile.
 * Same drawing as public/brand/krooz-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="kz-logo__mark">
      <rect width="64" height="64" rx="14" fill="#0f766e" />
      <path d="M16 13h9v15l16-15h12L35 30l20 21H42L25 37v14h-9z" fill="#ffffff" />
      <rect x="44" y="40" width="9" height="9" rx="2" fill="#fb7185" />
    </svg>
  );
}

/** Krooz TV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="kz-logo" aria-label="Krooz TV, home" onClick={onClick}>
      <LogoMark />
      <span className="kz-logo__text">
        <span className="kz-logo__name">Krooz TV</span>
      </span>
    </Link>
  );
}
