import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  ArrowRight,
  Handshake,
  UserPlus,
  Clock3,
  Sun,
} from 'lucide-react';
import { BRAND, CTA_DATA, CONTACTS_DATA, FOOTER_DATA } from '../data/siteData';
import { SkyBackdrop, SECTION_BG, BRAND_CARD, BADGE_SAND, BTN_PRIMARY, BTN_SECONDARY } from './SectionHeader';
import { KoshkarMuiz, SunRays } from './BrandOrnaments';

export function CtaAndContacts({ lang, onOpenModal }) {
  return (
    <>
      {/* 11a. Финальный блок призыва (CTA) — Контрастно-лазурный */}
      <section className={`relative py-16 sm:py-24 ${SECTION_BG.sky}`}>
        <SkyBackdrop />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative rounded-2xl p-8 sm:p-14 lg:p-16 overflow-hidden bg-gradient-to-br from-brand-azure to-brand-ink border border-white/20 text-white shadow-2xl shadow-brand-ink/30 text-center"
          >
            <SunRays className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-[700px] max-w-none text-brand-sand opacity-[0.12] pointer-events-none" />
            <KoshkarMuiz className="absolute -left-6 -top-6 w-36 h-36 text-white opacity-[0.08] -rotate-12 pointer-events-none" strokeWidth={1.6} />
            <KoshkarMuiz className="absolute -right-6 -bottom-6 w-36 h-36 text-white opacity-[0.08] rotate-12 pointer-events-none" strokeWidth={1.6} />

            <div className="relative z-10 max-w-3xl mx-auto">
              <span className={`${BADGE_SAND} px-3.5 py-1 text-xs uppercase tracking-widest mb-5`}>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-azure animate-pulse" />
                {CTA_DATA.eyebrow[lang]}
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white leading-[1.1]">
                {CTA_DATA.title[lang]}
              </h2>

              <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
                {CTA_DATA.subtitle[lang]}
              </p>

              {/* Advantage Tags */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                {CTA_DATA.tags.map((tag) => (
                  <span
                    key={tag.ru}
                    className="px-3.5 py-1.5 rounded-full bg-white/10 border border-brand-sand/40 text-xs sm:text-sm font-medium text-white backdrop-blur-sm"
                  >
                    <span className="text-brand-sand">✦</span> {tag[lang]}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenModal()}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4.5 rounded-2xl bg-brand-sand text-brand-ink hover:bg-white font-extrabold uppercase tracking-wide text-base sm:text-lg shadow-xl shadow-brand-ink/30 transition-all cursor-pointer"
                >
                  <span>{CTA_DATA.buttonText[lang]}</span>
                </motion.button>

                <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/90 font-medium">
                  <Clock3 className="w-4 h-4 text-brand-sand shrink-0" />
                  <span>{CTA_DATA.note[lang]}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 11b. Блок контактов — White section */}
      <section id="contacts" className={`relative py-16 sm:py-24 scroll-mt-20 ${SECTION_BG.white}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <span className={`${BADGE_SAND} px-3.5 py-1.5 text-xs uppercase tracking-widest mb-4`}>
                <SunRays className="w-6 h-3 text-brand-azure" rays={14} />
                {CONTACTS_DATA.eyebrow[lang]}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-brand-ink">
                {CONTACTS_DATA.title[lang]}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {CONTACTS_DATA.subtitle[lang]}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal()}
                  className={`${BTN_PRIMARY} px-5 py-3 text-sm`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{CONTACTS_DATA.joinButton[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('Отдел партнёрства')}
                  className={`${BTN_SECONDARY} px-5 py-3 text-sm`}
                >
                  <Handshake className="w-4 h-4" />
                  <span>{CONTACTS_DATA.partnerButton[lang]}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <a
                href={CONTACTS_DATA.phoneHref}
                className={`${BRAND_CARD} p-6 sm:p-7 flex flex-col justify-between group`}
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-sand/50 border border-brand-sand flex items-center justify-center text-brand-azure mb-6 group-hover:scale-105 group-hover:bg-brand-azure group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {CONTACTS_DATA.chairpersonLabel[lang]}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg sm:text-xl font-bold text-brand-ink group-hover:text-brand-azure transition-colors">
                      {CONTACTS_DATA.phoneDisplay}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-brand-azure group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${CONTACTS_DATA.email}`}
                className={`${BRAND_CARD} p-6 sm:p-7 flex flex-col justify-between group`}
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-sand/50 border border-brand-sand flex items-center justify-center text-brand-azure mb-6 group-hover:scale-105 group-hover:bg-brand-azure group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {CONTACTS_DATA.emailLabel[lang]}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg sm:text-xl font-bold text-brand-ink group-hover:text-brand-azure transition-colors break-all">
                      {CONTACTS_DATA.email}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-brand-azure group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 11c. Лаконичный светло-небесный футер */}
      <footer className="bg-[#F4F9FD] border-t border-brand-azure/15 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6BAEE0] via-brand-azure to-brand-sand p-[1.5px] shadow-sm">
              <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center">
                <span className="font-display font-extrabold text-sm text-gradient-sky">
                  {BRAND.monogram}
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 justify-center sm:justify-start">
                <span className="font-display font-extrabold uppercase text-brand-ink tracking-wider">
                  {BRAND.name}
                </span>
                <Sun className="w-3.5 h-3.5 text-brand-azure" />
              </div>
              <p className="text-xs text-slate-600">{FOOTER_DATA.slogan[lang]}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600">
            {lang === 'ru' ? FOOTER_DATA.copyright : FOOTER_DATA.copyrightKz}
          </p>
        </div>
      </footer>
    </>
  );
}
