/**
 * Decorative ZHARYQ brand graphics: қошқар мүйіз ornament, rising-sun rays
 * and a soaring bird. Purely visual — aria-hidden, pointer-events-none.
 * Colour follows `currentColor` (set via className, e.g. "text-white").
 */

import { useId } from 'react';

const HORN_PATH =
  'M30 52 V30 ' +
  'M30 30 C30 16 14 10 9 19 C5 27 15 32 20 26 C23 21 18 18 15 21 ' +
  'M30 30 C30 16 46 10 51 19 C55 27 45 32 40 26 C37 21 42 18 45 21 ' +
  'M30 44 C24 40 16 42 16 48 C16 53 22 54 24 50 ' +
  'M30 44 C36 40 44 42 44 48 C44 53 38 54 36 50';

export function KoshkarMuiz({ className = '', strokeWidth = 2.2 }) {
  return (
    <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
      <path d={HORN_PATH} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SunRays({ className = '', rays = 28 }) {
  const lines = Array.from({ length: rays + 1 }, (_, i) => {
    const angle = Math.PI - (Math.PI * i) / rays;
    const r1 = 130;
    const r2 = i % 2 === 0 ? 300 : 240;
    return {
      x1: 300 + r1 * Math.cos(angle),
      y1: 300 - r1 * Math.sin(angle),
      x2: 300 + r2 * Math.cos(angle),
      y2: 300 - r2 * Math.sin(angle),
    };
  });

  return (
    <svg viewBox="0 0 600 300" fill="none" className={className} aria-hidden="true">
      <path d="M190 300 A110 110 0 0 1 410 300 Z" fill="currentColor" />
      {lines.map((l, i) => (
        <line key={i} {...l} stroke="currentColor" strokeWidth={i % 2 === 0 ? 6 : 3} strokeLinecap="round" />
      ))}
    </svg>
  );
}

export function SoaringBird({ className = '' }) {
  return (
    <svg viewBox="0 0 120 40" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 22 C18 6 38 4 56 20 C58 22 62 22 64 20 C82 4 102 6 120 22 C100 14 82 16 66 30 C62 34 58 34 54 30 C38 16 20 14 0 22 Z"
      />
    </svg>
  );
}

/** Ready-made background layer for the hero / sky sections. */
export function BrandOrnaments({ className = '', tone = 'text-white' }) {
  // У каждого экземпляра свой id паттерна (раньше 5 одинаковых id="zharyq-ornament-band").
  const patternId = `zharyq-ornament-band-${useId().replace(/:/g, '')}`;
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${tone} ${className}`} aria-hidden="true">
      {/* Rising sun behind the headline */}
      <SunRays className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[900px] max-w-none sm:w-[1200px] opacity-[0.12]" />

      {/* Қошқар мүйіз — large corner motifs */}
      <KoshkarMuiz className="absolute -left-10 top-24 w-56 h-56 sm:w-72 sm:h-72 opacity-[0.12] -rotate-12" strokeWidth={1.6} />
      <KoshkarMuiz className="absolute -right-12 bottom-24 w-56 h-56 sm:w-80 sm:h-80 opacity-[0.10] rotate-12" strokeWidth={1.6} />

      {/* Ornament band along the bottom edge */}
      <svg className="zharyq-ornament-band absolute bottom-6 inset-x-0 w-full h-10 opacity-[0.15]" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="48" height="40" patternUnits="userSpaceOnUse">
            <svg x="4" y="0" width="40" height="40" viewBox="0 0 60 60" fill="none">
              <path d={HORN_PATH} stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Soaring birds */}
      <SoaringBird className="absolute right-[12%] top-28 w-28 sm:w-40 opacity-[0.15] -rotate-6" />
      <SoaringBird className="absolute right-[24%] top-44 w-14 sm:w-20 opacity-[0.10] rotate-3" />
      <SoaringBird className="absolute left-[14%] top-[58%] w-16 sm:w-24 opacity-[0.08] -rotate-3" />
    </div>
  );
}

export default BrandOrnaments;
