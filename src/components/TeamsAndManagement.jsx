import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, UserRound } from 'lucide-react';
import { TEAMS_DATA, MANAGEMENT_DATA } from '../data/siteData';
import { SectionHeader, SkyBackdrop, SECTION_BG, BRAND_CARD, BADGE_SAND } from './SectionHeader';
import { BrandLogo } from './BrandLogo';

function TeamCard({ team, lang, idx }) {
  const [expanded, setExpanded] = useState(false);
  const descId = `team-desc-${team.id}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
      className={`${BRAND_CARD} p-5 sm:p-6 flex flex-col group w-[82%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] xl:w-[calc(25%-0.9375rem)]`}
    >
      <div className="flex items-center gap-4 mb-4">
        <div
          className={`w-16 h-16 rounded-2xl overflow-hidden shadow-sm shrink-0 ${
            team.logoFrame === 'contrast'
              ? 'bg-brand-ink/90 p-0.5 ring-2 ring-brand-ink/60'
              : team.logoFit === 'contain'
                ? 'bg-white border border-brand-azure/15 p-1'
                : 'bg-[#F4F9FD] border border-brand-azure/15'
          }`}
        >
          <BrandLogo
            src={team.logo}
            alt={team.name}
            className={`w-full h-full ${
              team.logoFit === 'contain' ? 'object-contain' : 'object-cover rounded-[14px]'
            } transition-transform duration-500 group-hover:scale-105`}
            fallback={
              <div className="w-full h-full flex items-center justify-center text-brand-azure">
                <Sparkles className="w-6 h-6" />
              </div>
            }
          />
        </div>
        <h3 className="font-display text-lg sm:text-xl font-extrabold text-brand-ink leading-tight">
          {team.name}
        </h3>
      </div>

      <p
        id={descId}
        className={`text-sm text-slate-600 leading-relaxed ${expanded ? '' : 'line-clamp-4'}`}
      >
        {team.description[lang]}
      </p>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls={descId}
        className="mt-3 self-start inline-flex items-center gap-1 text-sm font-semibold text-brand-azure hover:text-brand-ink transition-colors cursor-pointer"
      >
        <span>{expanded ? TEAMS_DATA.lessLabel[lang] : TEAMS_DATA.moreLabel[lang]}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>
    </motion.article>
  );
}

function ManagerCard({ person, lang, idx }) {
  const isChair = idx === 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: idx * 0.08 }}
      className={`${BRAND_CARD} overflow-hidden flex flex-col w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] max-w-sm ${
        isChair ? 'ring-2 ring-brand-sand' : ''
      }`}
    >
      <div className="relative aspect-[4/5] bg-[#F4F9FD] overflow-hidden">
        <BrandLogo
          src={person.photo}
          alt={person.name}
          className="w-full h-full object-cover object-top"
          fallback={
            <div className="w-full h-full flex items-center justify-center text-brand-azure/50">
              <UserRound className="w-20 h-20" />
            </div>
          }
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/25 via-transparent to-transparent pointer-events-none" />
      </div>
      <div className="p-5 bg-white">
        <span className={`${BADGE_SAND} px-2.5 py-0.5 text-[11px] uppercase tracking-wider mb-2`}>
          {person.role[lang]}
        </span>
        <h3 className="font-display text-lg font-bold text-brand-ink leading-snug">{person.name}</h3>
      </div>
    </motion.div>
  );
}

export function TeamsAndManagement({ lang }) {
  return (
    <>
      {/* Команды — Air section (часть блока «О нас», без отдельной вкладки меню) */}
      <section id="teams" className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.air}`}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={TEAMS_DATA.eyebrow[lang]}
            title={TEAMS_DATA.title[lang]}
            subtitle={TEAMS_DATA.subtitle[lang]}
          />

          {/* Мобильные: горизонтальная лента со свайпом; от sm — flex-сетка с
              центрированием неполного последнего ряда (13 команд). */}
          <div className="-mx-4 px-4 pb-3 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:flex-wrap sm:justify-center sm:gap-5 items-start">
            {TEAMS_DATA.items.map((team, idx) => (
              <TeamCard key={team.id} team={team} lang={lang} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Management — показывается, когда заполнен MANAGEMENT_DATA.items */}
      {MANAGEMENT_DATA.items.length > 0 && (
        <section id="management" className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.sky}`}>
          <SkyBackdrop />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              tone="sky"
              eyebrow={MANAGEMENT_DATA.eyebrow[lang]}
              title={MANAGEMENT_DATA.title[lang]}
              subtitle={MANAGEMENT_DATA.subtitle[lang]}
            />

            <div className="flex flex-wrap justify-center gap-6">
              {MANAGEMENT_DATA.items.map((person, idx) => (
                <ManagerCard key={person.id} person={person} lang={lang} idx={idx} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
