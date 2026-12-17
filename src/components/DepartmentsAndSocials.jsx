import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Handshake,
  FileText,
  Clapperboard,
  ArrowRight,
  Instagram,
  BadgeCheck,
  ExternalLink,
  Sun,
} from 'lucide-react';
import { DEPARTMENTS_DATA, SOCIALS_DATA } from '../data/siteData';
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

const DEPT_ICONS = {
  Handshake,
  FileText,
  Clapperboard,
};

function DepartmentVisual({ dept }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = DEPT_ICONS[dept.icon] || Handshake;
  const showImage = Boolean(dept.image) && !imgFailed;

  if (showImage) {
    return (
      <div className="relative h-52 sm:h-56 overflow-hidden bg-[#F4F9FD]">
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
    <div className="relative h-52 sm:h-56 overflow-hidden bg-gradient-to-br from-[#6BAEE0]/30 via-[#F4F9FD] to-white flex flex-col items-center justify-center p-6">
      <div className="absolute inset-0 bg-grid-pattern opacity-45" />
      <div className="relative z-10 w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-azure to-brand-ink text-white flex items-center justify-center shadow-xl shadow-brand-ink/25 mb-4 rotate-[-4deg]">
        <Icon className="w-9 h-9" />
      </div>
      <div className={`${BADGE_SAND} relative z-10 px-3 py-1 text-xs tracking-widest uppercase shadow-sm`}>
        <span>ZHARYQ</span>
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
        className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.sky}`}
      >
        <SkyBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tone="sky"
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
                  className={`${BRAND_CARD} overflow-hidden flex flex-col group`}
                >
                  <DepartmentVisual dept={dept} />

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <div className={`${BADGE_AZURE} px-3 py-1 text-[11px] uppercase tracking-wider mb-3`}>
                        <Icon className="w-3.5 h-3.5" />
                        <span>{lang === 'ru' ? 'Профильный отдел' : 'Арнайы бөлім'}</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-brand-ink mb-2.5">
                        {dept.title[lang]}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                        {dept.shortDesc[lang]}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectDepartment(dept)}
                        className={`${BTN_SECONDARY} w-full px-5 py-3 text-sm hover:!bg-brand-azure hover:!text-white hover:border-transparent`}
                      >
                        <span>{DEPARTMENTS_DATA.moreButton[lang]}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      {dept.instagram && (
                        <a
                          href={dept.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-brand-azure hover:text-brand-ink hover:bg-brand-sand/40 transition-colors"
                        >
                          <Instagram className="w-4 h-4" />
                          <span>{DEPARTMENTS_DATA.instagramButton[lang]}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Наши соцсети — White section */}
      <section className={`relative py-20 sm:py-28 ${SECTION_BG.air}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={SOCIALS_DATA.eyebrow[lang]}
            title={SOCIALS_DATA.title[lang]}
            subtitle={SOCIALS_DATA.subtitle[lang]}
          />

          <div className="grid grid-cols-1 gap-6 sm:gap-8 max-w-2xl mx-auto">
            {SOCIALS_DATA.profiles.filter((profile) => profile.url).map((profile, idx) => (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className={`${BRAND_CARD} p-6 sm:p-8 flex flex-col justify-between gap-6`}
              >
                {/* Instagram Widget Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 rounded-full p-[2.5px] bg-gradient-to-tr ${profile.badgeColor} shrink-0 shadow-md shadow-brand-ink/15`}
                    >
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                        <BrandLogo
                          src={profile.logo}
                          alt={profile.name}
                          className="w-full h-full object-cover"
                          fallback={<Sun className="w-7 h-7 text-brand-azure" />}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-display text-lg font-extrabold text-brand-ink">
                          {profile.handle}
                        </span>
                        <BadgeCheck className="w-4 h-4 text-brand-azure shrink-0" />
                      </div>
                      <p className="text-sm font-medium text-slate-600">{profile.name}</p>
                      <span className={`${BADGE_SAND} mt-1 px-2.5 py-0.5 text-[11px]`}>
                        {profile.city[lang]}
                      </span>
                    </div>
                  </div>
                  <Instagram className="w-5 h-5 text-slate-500 shrink-0" />
                </div>

                {/* Counters */}
                {profile.posts && profile.followers && (
                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#F4F9FD] border border-brand-azure/15">
                  <div className="text-center">
                    <div className="font-display text-xl font-extrabold text-brand-ink tabular-nums">
                      {profile.posts}
                    </div>
                    <div className="text-xs text-slate-600">{SOCIALS_DATA.postsLabel[lang]}</div>
                  </div>
                  <div className="text-center border-l border-brand-azure/20">
                    <div className="font-display text-xl font-extrabold text-brand-azure tabular-nums">
                      {profile.followers}
                    </div>
                    <div className="text-xs text-slate-600">{SOCIALS_DATA.followersLabel[lang]}</div>
                  </div>
                </div>
                )}

                <p className="text-sm text-slate-600 leading-relaxed">{profile.bio[lang]}</p>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN_PRIMARY} w-full px-5 py-3.5 text-sm`}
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
