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
} from 'lucide-react';
import { DIRECTIONS_DATA, BENEFITS_DATA } from '../data/siteData';
import { SectionHeader } from './SectionHeader';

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
};

export function DirectionsAndBenefits({ lang }) {
  return (
    <>
      {/* 4. 6 Направлений (3x2 Grid) — White section */}
      <section id="directions" className="relative py-20 sm:py-28 bg-white scroll-mt-20">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 85% 30%, rgba(186, 230, 253, 0.35), transparent 70%)',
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
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="ice-card rounded-3xl p-6 sm:p-8 flex flex-col group"
                >
                  <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-100/80 border border-sky-200 flex items-center justify-center text-sky-600 mb-6 group-hover:scale-105 group-hover:from-sky-500 group-hover:to-blue-600 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-sky-500/25 transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-2.5 group-hover:text-sky-700 transition-colors">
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
      <section className="relative py-20 sm:py-28 bg-sky-50/70 border-y border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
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
                  className="ice-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-700">
                        <Icon className="w-4 h-4 text-sky-600" />
                        <span className="text-xs font-bold tracking-wider uppercase">
                          Бонус {benefit.badge}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mb-2">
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
