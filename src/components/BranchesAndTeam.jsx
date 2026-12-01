import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Instagram, ArrowUpRight, Star, Sparkles } from 'lucide-react';
import { BRANCHES_DATA, VOLUNTEERS_DATA } from '../data/siteData';
import { SectionHeader } from './SectionHeader';

function VolunteerCard({ volunteer, badgeText, lang, idx }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(volunteer.image) && !imgFailed;

  const initials = volunteer.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: idx * 0.07 }}
      whileHover={{ y: -5 }}
      className="rounded-3xl bg-white ring-2 ring-sky-400/50 shadow-md shadow-sky-900/5 hover:ring-sky-500 hover:shadow-xl hover:shadow-sky-500/15 transition-all duration-300 overflow-hidden flex flex-col group"
    >
      {/* Portrait Frame */}
      <div className="relative aspect-[4/5] overflow-hidden bg-sky-50">
        {showImage ? (
          <img
            src={volunteer.image}
            alt={volunteer.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-sky-100 via-blue-50 to-white flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full border-2 border-sky-400 bg-white flex items-center justify-center font-display text-2xl font-extrabold text-sky-600 shadow-sm">
              {initials}
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent opacity-60 pointer-events-none" />

        {/* Azure Badge */}
        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white text-[11px] font-extrabold shadow-md shadow-sky-500/30">
          <Star className="w-3 h-3 fill-white" />
          <span>{badgeText.replace('★ ', '')}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex-1 flex flex-col justify-between bg-white">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-sky-600 mb-1">
            {volunteer.period[lang]}
          </p>
          <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
            {volunteer.name}
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            “{volunteer.quote[lang]}”
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function BranchesAndTeam({ lang }) {
  return (
    <>
      {/* 7. Наши филиалы — Soft Sky section */}
      <section
        id="branches"
        className="relative py-20 sm:py-28 bg-sky-50/70 border-y border-sky-100 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={BRANCHES_DATA.eyebrow[lang]}
            title={BRANCHES_DATA.title[lang]}
            subtitle={BRANCHES_DATA.subtitle[lang]}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {BRANCHES_DATA.items.map((branch, idx) => {
              const isMain = branch.id === 'almaty';
              return (
                <motion.div
                  key={branch.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative rounded-3xl p-7 sm:p-10 overflow-hidden border transition-all duration-300 group ${
                    isMain
                      ? 'bg-gradient-to-br from-sky-100/80 via-white to-blue-50 border-sky-200 hover:border-sky-300 shadow-lg shadow-sky-900/5 hover:shadow-xl hover:shadow-sky-500/10'
                      : 'bg-white border-sky-100 hover:border-sky-300 shadow-md shadow-sky-900/5 hover:shadow-xl hover:shadow-sky-500/10'
                  }`}
                >
                  <div
                    className={`absolute -right-14 -top-14 w-52 h-52 rounded-full blur-3xl pointer-events-none ${
                      isMain ? 'bg-sky-300/35' : 'bg-blue-200/30'
                    }`}
                  />

                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-5 ${
                          isMain
                            ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm'
                            : 'bg-sky-50 text-sky-700 border border-sky-200'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        {branch.badge[lang]}
                      </span>

                      <div className="flex items-center gap-2.5 mb-3">
                        <MapPin className="w-5 h-5 text-sky-500 shrink-0" />
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                          {branch.city[lang]}
                        </h3>
                      </div>

                      <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
                        {branch.description[lang]}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-8">
                        {branch.highlights.map((hl) => (
                          <span
                            key={hl.ru}
                            className="px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-100 text-xs sm:text-sm font-medium text-sky-800"
                          >
                            {hl[lang]}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <a
                        href={branch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all ${
                          isMain
                            ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40'
                            : 'bg-white border border-sky-200 text-sky-700 hover:bg-sky-50 shadow-sm'
                        }`}
                      >
                        <Instagram className="w-4 h-4" />
                        <span>{branch.buttonLabel[lang]}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Волонтёры года (Зал славы) — White section */}
      <section id="team" className="relative py-20 sm:py-28 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={VOLUNTEERS_DATA.eyebrow[lang]}
            title={VOLUNTEERS_DATA.title[lang]}
            subtitle={VOLUNTEERS_DATA.subtitle[lang]}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {VOLUNTEERS_DATA.items.map((volunteer, idx) => (
              <VolunteerCard
                key={volunteer.id}
                volunteer={volunteer}
                badgeText={VOLUNTEERS_DATA.badgeText[lang]}
                lang={lang}
                idx={idx}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
