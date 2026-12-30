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
  Send,
  Bot,
  Music2,
} from 'lucide-react';
import { DEPARTMENTS_DATA, SOCIALS_DATA, UI_TEXT, formatCompact } from '../data/siteData';
import { BrandMark } from './BrandMark';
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

const EXTRA_ICONS = { tiktok: Music2 };
const TELEGRAM_ICONS = { channel: Send, bot: Bot };

/**
 * Квадратные логотипы отделов в широком контейнере: object-contain + белая
 * подложка и отступы, чтобы текст логотипа не обрезался.
 * Без логотипа — та же белая рамка с иконкой (визуально в одном ряду с остальными).
 */
function DepartmentVisual({ dept, lang }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = DEPT_ICONS[dept.icon] || Handshake;
  const showImage = Boolean(dept.image) && !imgFailed;

  return (
    <div className="relative h-52 sm:h-56 overflow-hidden bg-white border-b border-brand-azure/10 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-cloud via-white to-brand-sand/20" />
      {showImage ? (
        <img
          src={dept.image}
          alt={dept.title[lang]}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="relative h-full w-auto max-w-full object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative h-full aspect-square max-w-full rounded-xl bg-gradient-to-br from-brand-azure to-brand-ink flex flex-col items-center justify-center gap-3 text-white shadow-lg shadow-brand-ink/20">
          <Icon className="w-12 h-12 text-brand-gold" aria-hidden="true" />
          <span className="font-display text-xs font-extrabold tracking-[0.2em] uppercase">ZHARYQ</span>
        </div>
      )}
    </div>
  );
}

function InstagramCard({ profile, lang }) {
  const hasStats = profile.posts > 0 && profile.followers > 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={`${BRAND_CARD} p-6 sm:p-8 flex flex-col justify-between gap-6`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl p-[2.5px] bg-gradient-to-tr from-brand-gold via-brand-sand to-brand-azure shrink-0 shadow-md shadow-brand-ink/15">
            <BrandMark className="w-full h-full rounded-[13px]" alt={profile.name[lang]} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-lg font-extrabold text-brand-ink">{profile.handle}</span>
              {profile.verified && <BadgeCheck className="w-4 h-4 text-brand-azure shrink-0" aria-label="verified" />}
            </div>
            <p className="text-sm font-medium text-slate-600">{profile.name[lang]}</p>
            <span className={`${BADGE_SAND} mt-1 px-2.5 py-0.5 text-[11px]`}>{profile.city[lang]}</span>
          </div>
        </div>
        <Instagram className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true" />
      </div>

      {hasStats && (
        <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#F4F9FD] border border-brand-azure/15">
          <div className="text-center">
            <div className="font-display text-xl font-extrabold text-brand-ink tabular-nums">
              {formatCompact(profile.posts, lang)}
            </div>
            <div className="text-xs text-slate-600">{SOCIALS_DATA.postsLabel[lang]}</div>
          </div>
          <div className="text-center border-l border-brand-azure/20">
            <div className="font-display text-xl font-extrabold text-brand-azure tabular-nums">
              {formatCompact(profile.followers, lang)}
            </div>
            <div className="text-xs text-slate-600">{SOCIALS_DATA.followersLabel[lang]}</div>
          </div>
        </div>
      )}

      <p className="text-sm text-slate-600 leading-relaxed">{profile.bio[lang]}</p>

      <a href={profile.url} target="_blank" rel="noopener noreferrer" className={`${BTN_PRIMARY} w-full px-5 py-3.5 text-sm`}>
        <Instagram className="w-4 h-4" aria-hidden="true" />
        <span>{SOCIALS_DATA.subscribeText[lang]}</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </motion.div>
  );
}

function TelegramCard({ item, lang }) {
  const Icon = TELEGRAM_ICONS[item.id] || Send;
  return (
    <div className={`${BRAND_CARD} flex-1 min-w-[240px] p-6 flex flex-col justify-between gap-5`}>
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-brand-sand/50 border border-brand-sand flex items-center justify-center text-brand-azure shrink-0">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-lg font-extrabold text-brand-ink">{item.title[lang]}</h3>
          {item.handle && <p className="text-sm font-medium text-brand-azure break-all">{item.handle}</p>}
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.desc[lang]}</p>
        </div>
      </div>
      <a href={item.url} target="_blank" rel="noopener noreferrer" className={`${BTN_SECONDARY} w-full px-5 py-3 text-sm`}>
        <span>{item.button[lang]}</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}

export function DepartmentsAndSocials({ lang, onSelectDepartment }) {
  const ig = SOCIALS_DATA.instagram;
  const extras = SOCIALS_DATA.extra.filter((s) => s.url);
  const telegram = SOCIALS_DATA.telegram.filter((s) => s.url);
  const channelsCount = (ig.url ? 1 : 0) + telegram.length + extras.length;
  const socialsTitle = channelsCount > 1 ? SOCIALS_DATA.titleMany : SOCIALS_DATA.titleSingle;

  return (
    <>
      {/* 9. Отделы организации — Soft Sky section */}
      <section id="departments" className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.sky}`}>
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
                  <DepartmentVisual dept={dept} lang={lang} />

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <div className={`${BADGE_AZURE} px-3 py-1 text-[11px] uppercase tracking-wider mb-3`}>
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{UI_TEXT.departmentBadge[lang]}</span>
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
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      {dept.instagram && (
                        <a
                          href={dept.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-brand-azure hover:text-brand-ink hover:bg-brand-sand/40 transition-colors"
                        >
                          <Instagram className="w-4 h-4" aria-hidden="true" />
                          <span>{DEPARTMENTS_DATA.instagramButton[lang]}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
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

      {/* 10. Соцсети — заголовок в единственном/множественном числе по числу каналов */}
      {channelsCount > 0 && (
        <section id="socials" className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.air}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow={SOCIALS_DATA.eyebrow[lang]}
              title={socialsTitle[lang]}
              subtitle={SOCIALS_DATA.subtitle[lang]}
            />

            <div className="grid grid-cols-1 gap-6 sm:gap-8 max-w-2xl mx-auto">
              {ig.url && <InstagramCard profile={ig} lang={lang} />}

              {telegram.length > 0 && (
                <div className="flex flex-wrap gap-6">
                  {telegram.map((item) => (
                    <TelegramCard key={item.id} item={item} lang={lang} />
                  ))}
                </div>
              )}

              {extras.length > 0 && (
                <div className="flex flex-wrap justify-center gap-3">
                  {extras.map((s) => {
                    const Icon = EXTRA_ICONS[s.id] || ExternalLink;
                    return (
                      <a
                        key={s.id}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${BTN_SECONDARY} px-5 py-3 text-sm`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                        <span>{s.name}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
