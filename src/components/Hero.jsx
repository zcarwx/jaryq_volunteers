import { motion } from 'framer-motion';
import { Building2, Landmark, Sparkles, ArrowRight, ChevronDown } from 'lucide-react';
import { HERO_DATA } from '../data/siteData';

export function Hero({ lang, onOpenModal }) {
  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 overflow-hidden bg-white"
    >
      {/* Decorative Light-Blue Grid & Soft Radial Sky Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-65 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 18%, rgba(186, 230, 253, 0.72), rgba(224, 242, 254, 0.52) 44%, #FFFFFF 78%)',
        }}
      />
      <motion.div
        animate={{ opacity: [0.45, 0.7, 0.45], scale: [1, 1.06, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[420px] sm:w-[760px] sm:h-[440px] rounded-full bg-sky-300/30 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Badge Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-2 rounded-full bg-white/90 border border-sky-200 backdrop-blur-md text-xs sm:text-sm font-medium text-slate-700 mb-7 shadow-sm shadow-sky-900/5"
        >
          <span className="inline-flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-sky-500" />
            <span>{HERO_DATA.badges[0].text[lang]}</span>
          </span>
          <span className="text-sky-300">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Landmark className="w-3.5 h-3.5 text-blue-600" />
            <span>{HERO_DATA.badges[1].text[lang]}</span>
          </span>
          <span className="text-sky-300">·</span>
          <span className="inline-flex items-center gap-1.5 text-sky-700 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>{HERO_DATA.badges[2].text[lang]}</span>
          </span>
        </motion.div>

        {/* Bilingual Slogan Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mb-4 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm tracking-wide"
        >
          <span className="px-3 py-1 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 font-bold">
            {HERO_DATA.kazakhSlogan}
          </span>
          <span className="hidden sm:inline text-slate-400">/</span>
          <span className="text-slate-600 font-medium">{HERO_DATA.russianSlogan}</span>
        </motion.div>

        {/* Main Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] text-slate-900"
        >
          <span>{HERO_DATA.titleLine1[lang]}</span>
          <br />
          <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
            {HERO_DATA.titleLine2[lang]}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="mt-6 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed"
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
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-extrabold text-base shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/40 transition-shadow cursor-pointer"
          >
            <span>{HERO_DATA.primaryCta[lang]}</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={scrollToAbout}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white border border-sky-200 text-sky-700 hover:bg-sky-50 font-semibold text-base shadow-sm transition-all cursor-pointer"
          >
            <span>{HERO_DATA.secondaryCta[lang]}</span>
            <ChevronDown className="w-4 h-4 text-sky-500" />
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
