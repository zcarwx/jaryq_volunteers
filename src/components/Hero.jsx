import { motion } from 'framer-motion';
import { Building2, Landmark, Sparkles, ArrowRight, ChevronDown, Sun } from 'lucide-react';
import { HERO_DATA } from '../data/siteData';
import { BrandOrnaments } from './BrandOrnaments';

const BRAND_SLOGAN = 'ЖАРЫҚПЕН БИІККЕ, ЖЕҢІСКЕ БІРГЕ';

export function Hero({ lang, onOpenModal }) {
  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-24 overflow-hidden bg-brand-sky-gradient text-white"
    >
      {/* Warm sun glow */}
      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[420px] sm:w-[760px] sm:h-[460px] rounded-full bg-brand-gold/40 blur-[120px] pointer-events-none"
      />

      {/* Brand ornaments: қошқар мүйіз, sun rays, birds */}
      <BrandOrnaments />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Badge Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-2 rounded-full bg-white/15 border border-white/30 backdrop-blur-md text-xs sm:text-sm font-medium text-white mb-6 shadow-sm shadow-brand-ink/10"
        >
          <span className="inline-flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-brand-sand" />
            <span>{HERO_DATA.badges[0].text[lang]}</span>
          </span>
          <span className="text-white/50">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Landmark className="w-3.5 h-3.5 text-brand-sand" />
            <span>{HERO_DATA.badges[1].text[lang]}</span>
          </span>
          <span className="text-white/50">·</span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>{HERO_DATA.badges[2].text[lang]}</span>
          </span>
        </motion.div>

        {/* Brand Slogan Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mb-6 flex flex-col items-center gap-2"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-brand-sand to-brand-gold text-brand-ink font-display font-extrabold uppercase tracking-[0.14em] text-[11px] sm:text-sm shadow-lg shadow-brand-azure/25 ring-1 ring-white/60">
            <Sun className="w-4 h-4 text-brand-azure" />
            {BRAND_SLOGAN}
          </span>
          <span className="text-white/90 text-xs sm:text-sm font-medium tracking-wide">
            {HERO_DATA.russianSlogan}
          </span>
        </motion.div>

        {/* Main Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="heading-accent text-4xl sm:text-6xl lg:text-7xl leading-[1.02] text-white drop-shadow-[0_2px_12px_rgba(16,42,67,0.25)]"
        >
          <span>{HERO_DATA.titleLine1[lang]}</span>
          <br />
          <span className="text-brand-gold drop-shadow-[0_2px_10px_rgba(16,42,67,0.3)]">
            {HERO_DATA.titleLine2[lang]}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="mt-6 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-white leading-relaxed drop-shadow-[0_1px_6px_rgba(16,42,67,0.25)]"
        >
          {HERO_DATA.subtitle[lang]}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenModal()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-sand to-brand-gold text-brand-ink font-display font-extrabold uppercase tracking-wide text-base shadow-xl shadow-brand-azure/30 hover:shadow-2xl hover:shadow-brand-azure/40 ring-1 ring-white/60 transition-shadow cursor-pointer"
          >
            <span>{HERO_DATA.primaryCta[lang]}</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={scrollToAbout}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/15 border border-white/50 backdrop-blur-md text-white hover:bg-white hover:text-brand-azure font-semibold text-base transition-colors cursor-pointer"
          >
            <span>{HERO_DATA.secondaryCta[lang]}</span>
            <ChevronDown className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom fade into light sections */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
