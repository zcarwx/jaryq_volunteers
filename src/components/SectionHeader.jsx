import { motion } from 'framer-motion';
import { BrandOrnaments, SunRays } from './BrandOrnaments';

/* ── Shared ZHARYQ brand tokens for section/card styling ─────────────────────
 * Sky   #6BAEE0 · Sand #E8D49E · Azure #1E6091 · Ink #102A43 · Air #F4F9FD
 * Contrast: ink on sky ≈ 6:1, ink on sand ≈ 10:1, white on azure ≈ 6.6:1.
 */
export const SECTION_BG = {
  white: 'bg-white',
  air: 'bg-[#F4F9FD]',
  sky: 'bg-[#6BAEE0] overflow-hidden',
};

export const BRAND_CARD =
  'rounded-2xl bg-white/95 backdrop-blur-sm border border-brand-azure/15 shadow-[0_10px_30px_-14px_rgba(16,42,67,0.22)] hover:border-brand-azure/35 hover:shadow-[0_22px_40px_-16px_rgba(16,42,67,0.3)] transition-all duration-300';

export const BADGE_SAND =
  'inline-flex items-center gap-1.5 rounded-full bg-brand-sand text-brand-ink border border-brand-ink/10 font-bold';

export const BADGE_AZURE =
  'inline-flex items-center gap-1.5 rounded-full bg-brand-azure text-white font-bold';

export const BTN_PRIMARY =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-brand-azure hover:bg-brand-ink text-white font-bold shadow-lg shadow-brand-ink/20 transition-colors cursor-pointer';

export const BTN_SECONDARY =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-brand-sand/40 border border-brand-azure/25 text-brand-azure hover:text-brand-ink font-bold shadow-sm transition-colors cursor-pointer';

/** Light national ornament layer for sky-blue sections. */
export function SkyBackdrop() {
  return <BrandOrnaments className="opacity-80" />;
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'center', tone = 'light' }) {
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';
  const onSky = tone === 'sky';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`relative flex flex-col max-w-3xl mb-12 md:mb-14 ${alignment}`}
    >
      <span className={`${BADGE_SAND} px-3.5 py-1.5 text-xs uppercase tracking-widest mb-5 shadow-sm`}>
        <SunRays className="w-6 h-3 text-brand-azure" rays={14} />
        {eyebrow}
      </span>

      <h2 className="font-display font-extrabold uppercase tracking-tight text-brand-ink text-[1.75rem] sm:text-4xl lg:text-[3.25rem] leading-[1.08]">
        {title}
      </h2>

      <span className="mt-5 flex items-center gap-1.5" aria-hidden="true">
        <span className={`h-1 w-10 rounded-full ${onSky ? 'bg-brand-ink' : 'bg-brand-azure'}`} />
        <span className={`h-1 w-4 rounded-full ${onSky ? 'bg-white' : 'bg-brand-sand'}`} />
        <span className={`h-1 w-1.5 rounded-full ${onSky ? 'bg-white/70' : 'bg-brand-sand/70'}`} />
      </span>

      {subtitle && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed ${
            onSky ? 'text-brand-ink/90 font-medium' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
