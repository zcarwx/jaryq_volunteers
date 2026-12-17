import { motion } from 'framer-motion';
import {
  Sparkles,
  Music,
  Trophy,
  HeartHandshake,
  Camera,
  CalendarCheck,
  Clock,
  Award,
  FileCheck2,
  Globe2,
  Rocket,
  PartyPopper,
} from 'lucide-react';
import { DIRECTIONS_DATA, BENEFITS_DATA } from '../data/siteData';
import { SectionHeader, SkyBackdrop, SECTION_BG, BRAND_CARD, BADGE_SAND } from './SectionHeader';

const ICON_MAP = {
  Sparkles,
  Music,
  Trophy,
  HeartHandshake,
  Camera,
  CalendarCheck,
  Clock,
  Award,
  FileCheck2,
  Globe2,
  Rocket,
  PartyPopper,
};

export function DirectionsAndBenefits({ lang }) {
  return (
    <>
      {/* 4. Направления — White section */}
      <section id="directions" className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.white}`}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 85% 30%, rgba(107, 174, 224, 0.14), transparent 70%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={DIRECTIONS_DATA.eyebrow[lang]}
            title={DIRECTIONS_DATA.title[lang]}
            subtitle={DIRECTIONS_DATA.subtitle[lang]}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {DIRECTIONS_DATA.items.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Sparkles;
              // Непарная последняя карточка (7 направлений) — по центру сетки.
              const isLoneLast =
                idx === DIRECTIONS_DATA.items.length - 1 && DIRECTIONS_DATA.items.length % 3 === 1;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className={`${BRAND_CARD} p-6 sm:p-8 flex flex-col group ${
                    isLoneLast ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2' : ''
                  }`}
                >
                  <div className="w-13 h-13 rounded-2xl bg-[#F4F9FD] border border-brand-azure/20 flex items-center justify-center text-brand-azure mb-6 group-hover:scale-105 group-hover:bg-brand-azure group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-brand-ink/20 transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-brand-ink mb-2.5 group-hover:text-brand-azure transition-colors">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description[lang]}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Что вы получите? — Soft Sky section */}
      <section className={`relative py-20 sm:py-28 ${SECTION_BG.sky}`}>
        <SkyBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tone="sky"
            eyebrow={BENEFITS_DATA.eyebrow[lang]}
            title={BENEFITS_DATA.title[lang]}
            subtitle={BENEFITS_DATA.subtitle[lang]}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {BENEFITS_DATA.items.map((benefit, idx) => {
              const Icon = ICON_MAP[benefit.icon] || Sparkles;
              return (
                <motion.div
                  key={benefit.badge}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`${BRAND_CARD} p-6 sm:p-7 flex flex-col justify-between group`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className={`${BADGE_SAND} px-3 py-1.5`}>
                        <Icon className="w-4 h-4 text-brand-azure" />
                        <span className="text-xs tracking-wider uppercase">
                          Бонус {benefit.badge}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-brand-ink mb-2">
                      {benefit.title[lang]}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {benefit.description[lang]}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
