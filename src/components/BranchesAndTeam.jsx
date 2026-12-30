import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Instagram, ArrowUpRight, Star, Sparkles, Clock } from 'lucide-react';
import { BRANCHES_DATA, VOLUNTEERS_DATA, getTeamById } from '../data/siteData';
import { BrandLogo } from './BrandLogo';
import {
  SectionHeader,
  SkyBackdrop,
  SECTION_BG,
  BRAND_CARD,
  BADGE_SAND,
  BADGE_AZURE,
  BTN_PRIMARY,
  BTN_SECONDARY,
} from './SectionHeader';

function VolunteerCard({ volunteer, badgeText, hoursLabel, lang, idx }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(volunteer.image) && !imgFailed;
  const team = getTeamById(volunteer.team);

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
      className={`${BRAND_CARD} overflow-hidden flex flex-col group w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(20%-1rem)]`}
    >
      {/* Portrait Frame */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F4F9FD]">
        {showImage ? (
          <img
            src={volunteer.image}
            alt={volunteer.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ objectPosition: 'top center' }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#6BAEE0]/30 via-[#F4F9FD] to-white flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full border-2 border-brand-sand bg-white flex items-center justify-center font-display text-2xl font-extrabold text-brand-azure shadow-sm">
              {initials}
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/25 via-transparent to-transparent opacity-60 pointer-events-none" />

        {/* Azure Badge */}
        <div className={`${BADGE_SAND} absolute top-3 left-3 px-2.5 py-1 text-[11px] font-extrabold shadow-md`}>
          <Star className="w-3 h-3 text-brand-azure fill-brand-azure" aria-hidden="true" />
          <span>{badgeText}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex-1 flex flex-col justify-between bg-white">
        <div>
          {/* Team badge */}
          {team && (
            <span className="inline-flex items-center gap-2 max-w-full mb-3 pl-1 pr-3 py-1 rounded-full bg-[#F4F9FD] border border-brand-azure/15">
              <BrandLogo
                src={team.logo}
                alt=""
                className="w-6 h-6 rounded-full object-cover ring-1 ring-brand-azure/15 shrink-0"
                fallback={<Sparkles className="w-4 h-4 text-brand-azure ml-1" />}
              />
              <span className="text-[11px] font-bold text-brand-ink truncate">{team.name}</span>
            </span>
          )}
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-azure mb-1">
            {volunteer.period[lang]}
          </p>
          <h3 className="font-display text-lg font-bold text-brand-ink leading-snug">
            {volunteer.name}
          </h3>
          {volunteer.hours ? (
            <p className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-sand/40 text-xs font-bold text-brand-ink">
              <Clock className="w-3.5 h-3.5 text-brand-azure" aria-hidden="true" />
              <span className="tabular-nums">{volunteer.hours}</span> {hoursLabel}
            </p>
          ) : null}
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {volunteer.achievement[lang]}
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
        className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.sky}`}
      >
        <SkyBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tone="sky"
            eyebrow={BRANCHES_DATA.eyebrow[lang]}
            title={BRANCHES_DATA.title[lang]}
            subtitle={BRANCHES_DATA.subtitle[lang]}
          />

          <div className="grid grid-cols-1 gap-6 sm:gap-8 max-w-3xl mx-auto">
            {BRANCHES_DATA.items.map((branch, idx) => {
              const isMain = branch.id === 'almaty';
              return (
                <motion.div
                  key={branch.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`${BRAND_CARD} relative p-7 sm:p-10 overflow-hidden group ${
                    isMain ? 'ring-2 ring-brand-sand' : ''
                  }`}
                >
                  <div
                    className={`absolute -right-14 -top-14 w-52 h-52 rounded-full blur-3xl pointer-events-none ${
                      isMain ? 'bg-brand-sand/40' : 'bg-[#6BAEE0]/25'
                    }`}
                  />

                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <span
                        className={`${isMain ? BADGE_AZURE : BADGE_SAND} px-3.5 py-1 text-xs uppercase tracking-wider mb-5 shadow-sm`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        {branch.badge[lang]}
                      </span>

                      <div className="flex items-center gap-2.5 mb-3">
                        <MapPin className="w-5 h-5 text-brand-azure shrink-0" />
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-brand-ink">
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
                            className="px-3 py-1.5 rounded-xl bg-[#F4F9FD] border border-brand-azure/15 text-xs sm:text-sm font-medium text-brand-ink"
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
                        className={`${isMain ? BTN_PRIMARY : BTN_SECONDARY} px-5 py-3 text-sm`}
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

      {/* 8. Волонтёры месяца (Зал славы) — White section */}
      <section id="team" className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.white}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={VOLUNTEERS_DATA.eyebrow[lang]}
            title={VOLUNTEERS_DATA.title[lang]}
            subtitle={VOLUNTEERS_DATA.subtitle[lang]}
          />

          <div className="flex flex-wrap justify-center gap-5">
            {VOLUNTEERS_DATA.items.map((volunteer, idx) => (
              <VolunteerCard
                key={volunteer.id}
                volunteer={volunteer}
                badgeText={VOLUNTEERS_DATA.badgeText[lang]}
                hoursLabel={VOLUNTEERS_DATA.hoursLabel[lang]}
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
