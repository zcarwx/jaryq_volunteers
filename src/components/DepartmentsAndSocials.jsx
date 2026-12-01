import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Handshake,
  BarChart3,
  Clapperboard,
  ArrowRight,
  Instagram,
  BadgeCheck,
  ExternalLink,
  Sun,
} from 'lucide-react';
import { DEPARTMENTS_DATA, SOCIALS_DATA } from '../data/siteData';
import { SectionHeader } from './SectionHeader';

const DEPT_ICONS = {
  Handshake,
  BarChart3,
  Clapperboard,
};

function DepartmentVisual({ dept }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = DEPT_ICONS[dept.icon] || Handshake;
  const showImage = Boolean(dept.image) && !imgFailed;

  if (showImage) {
    return (
      <div className="relative h-52 sm:h-56 overflow-hidden bg-sky-50">
        <img
          src={dept.image}
          alt={dept.title.ru}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white/90 to-transparent" />
      </div>
    );
  }

  return (
    <div className="relative h-52 sm:h-56 overflow-hidden bg-gradient-to-br from-sky-100 via-blue-50 to-white flex flex-col items-center justify-center p-6">
      <div className="absolute inset-0 bg-grid-pattern opacity-45" />
      <div className="relative z-10 flex items-end gap-2.5 mb-3">
        <span className="w-3.5 h-8 rounded-t-md bg-sky-200 border border-sky-300" />
        <span className="w-3.5 h-14 rounded-t-md bg-sky-400 border border-sky-500" />
        <span className="w-3.5 h-20 rounded-t-md bg-gradient-to-t from-blue-600 to-sky-400 shadow-lg shadow-sky-500/30" />
        <span className="w-3.5 h-11 rounded-t-md bg-sky-300 border border-sky-400" />
      </div>
      <div className="relative z-10 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-sky-200 text-sky-700 text-xs font-bold tracking-widest uppercase shadow-sm">
        <Icon className="w-3.5 h-3.5 text-sky-500" />
        <span>ZHARYQ ANALYTICS</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}

export function DepartmentsAndSocials({ lang, onSelectDepartment }) {
  return (
    <>
      {/* 9. Отделы организации — Soft Sky section */}
      <section
        id="departments"
        className="relative py-20 sm:py-28 bg-sky-50/70 border-y border-sky-100 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={DEPARTMENTS_DATA.eyebrow[lang]}
            title={DEPARTMENTS_DATA.title[lang]}
            subtitle={DEPARTMENTS_DATA.subtitle[lang]}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEPARTMENTS_DATA.items.map((dept, idx) => {
              const Icon = DEPT_ICONS[dept.icon] || Handshake;
              return (
                <motion.div
                  key={dept.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="ice-card rounded-3xl overflow-hidden flex flex-col group"
                >
                  <DepartmentVisual dept={dept} />

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <div className="inline-flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-wider mb-3">
                        <Icon className="w-4 h-4" />
                        <span>{lang === 'ru' ? 'Профильный отдел' : 'Арнайы бөлім'}</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-2.5">
                        {dept.title[lang]}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                        {dept.shortDesc[lang]}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectDepartment(dept)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-50 hover:bg-gradient-to-r hover:from-sky-500 hover:to-blue-600 text-sky-700 hover:text-white border border-sky-200 hover:border-transparent font-bold text-sm transition-all cursor-pointer"
                    >
                      <span>{DEPARTMENTS_DATA.moreButton[lang]}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Наши соцсети — White section */}
      <section className="relative py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={SOCIALS_DATA.eyebrow[lang]}
            title={SOCIALS_DATA.title[lang]}
            subtitle={SOCIALS_DATA.subtitle[lang]}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {SOCIALS_DATA.profiles.map((profile, idx) => (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="ice-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                {/* Instagram Widget Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 rounded-full p-[2.5px] bg-gradient-to-tr ${profile.badgeColor} shrink-0 shadow-md shadow-sky-500/20`}
                    >
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                        <Sun className="w-7 h-7 text-sky-500" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-display text-lg font-extrabold text-slate-900">
                          {profile.handle}
                        </span>
                        <BadgeCheck className="w-4 h-4 text-sky-500 shrink-0" />
                      </div>
                      <p className="text-sm font-medium text-slate-600">{profile.name}</p>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 border border-sky-200 text-sky-700">
                        {profile.city[lang]}
                      </span>
                    </div>
                  </div>
                  <Instagram className="w-5 h-5 text-slate-400 shrink-0" />
                </div>

                {/* Counters */}
                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100">
                  <div className="text-center">
                    <div className="font-display text-xl font-extrabold text-slate-900 tabular-nums">
                      {profile.posts}
                    </div>
                    <div className="text-xs text-slate-500">{SOCIALS_DATA.postsLabel[lang]}</div>
                  </div>
                  <div className="text-center border-l border-sky-200">
                    <div className="font-display text-xl font-extrabold text-sky-600 tabular-nums">
                      {profile.followers}
                    </div>
                    <div className="text-xs text-slate-500">{SOCIALS_DATA.followersLabel[lang]}</div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{profile.bio[lang]}</p>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-sm shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-shadow"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{SOCIALS_DATA.subscribeText[lang]}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
