import { BRAND_ASSETS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

/**
 * Единый знак бренда ZHARYQ: золотое солнце с лучами и «Z» на глубоком синем.
 * Используется в шапке, футере, карточке Instagram и как favicon (public/favicon.svg).
 * Если в CONFIG.BRAND_LOGO_URL указан файл логотипа — показывается он.
 */
export function BrandSunMark({ className = '' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#102A43" />
      <g stroke="#F3C65F" strokeWidth="3" strokeLinecap="round">
        <path d="M32 7v6M32 51v6M7 32h6M51 32h6M14.3 14.3l4.2 4.2M45.5 45.5l4.2 4.2M14.3 49.7l4.2-4.2M45.5 18.5l4.2-4.2" />
      </g>
      <circle cx="32" cy="32" r="14" fill="#F3C65F" />
      <path d="M25.5 25.5h13l-13 13h13" fill="none" stroke="#102A43" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BrandMark({ className = 'w-10 h-10', alt = '' }) {
  const fallback = <BrandSunMark className={className} />;
  if (!BRAND_ASSETS.logo) return fallback;
  return (
    <BrandLogo
      src={BRAND_ASSETS.logo}
      alt={alt}
      className={`${className} object-contain`}
      fallback={fallback}
    />
  );
}

/** Маленькая звезда-разделитель вместо символа ✦ (у части шрифтов нет глифа). */
export function StarIcon({ className = 'w-3 h-3' }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M8 0c.5 4.2 3.8 7.5 8 8-4.2.5-7.5 3.8-8 8-.5-4.2-3.8-7.5-8-8C4.2 7.5 7.5 4.2 8 0z" />
    </svg>
  );
}

export default BrandMark;
