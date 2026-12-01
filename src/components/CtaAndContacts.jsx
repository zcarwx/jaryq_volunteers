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

export function CtaAndContacts({ lang, onOpenModal }) {
  return (
    <>
      {/* 11a. Финальный блок призыва (CTA) — Контрастно-лазурный */}
      <section className="relative py-16 sm:py-24 bg-sky-50/70 border-t border-sky-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative rounded-[32px] p-8 sm:p-14 lg:p-16 overflow-hidden bg-gradient-to-br from-sky-600 to-blue-700 text-white shadow-2xl shadow-sky-600/25 text-center"
          >
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[280px] rounded-full bg-cyan-300/25 blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-24 -right-12 w-72 h-72 rounded-full bg-sky-300/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-white bg-white/15 border border-white/25 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-200 animate-pulse" />
                {CTA_DATA.eyebrow[lang]}
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                {CTA_DATA.title[lang]}
              </h2>

              <p className="mt-4 text-base sm:text-lg text-sky-100 leading-relaxed">
                {CTA_DATA.subtitle[lang]}
              </p>

              {/* Advantage Tags */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                {CTA_DATA.tags.map((tag) => (
                  <span
                    key={tag.ru}
                    className="px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs sm:text-sm font-medium text-white backdrop-blur-sm"
                  >
                    ✦ {tag[lang]}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenModal()}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4.5 rounded-2xl bg-white text-sky-700 hover:bg-sky-50 font-extrabold text-base sm:text-lg shadow-xl shadow-blue-950/20 transition-all cursor-pointer"
                >
                  <span>{CTA_DATA.buttonText[lang]}</span>
                </motion.button>

                <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-sky-100 font-medium">
                  <Clock3 className="w-4 h-4 text-cyan-200 shrink-0" />
                  <span>{CTA_DATA.note[lang]}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 11b. Блок контактов — White section */}
      <section id="contacts" className="relative py-16 sm:py-24 bg-white border-t border-sky-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-sky-700 bg-sky-50 border border-sky-200 mb-4">
                {CONTACTS_DATA.eyebrow[lang]}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                {CONTACTS_DATA.title[lang]}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {CONTACTS_DATA.subtitle[lang]}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-sm shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-shadow cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{CONTACTS_DATA.joinButton[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('Отдел партнёрства')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-sky-200 text-sky-700 hover:bg-sky-50 font-semibold text-sm shadow-sm transition-all cursor-pointer"
                >
                  <Handshake className="w-4 h-4 text-sky-500" />
                  <span>{CONTACTS_DATA.partnerButton[lang]}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <a
                href={CONTACTS_DATA.phoneHref}
                className="ice-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between group"
              >
                <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 mb-6 group-hover:scale-105 group-hover:bg-sky-500 group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    {CONTACTS_DATA.chairpersonLabel[lang]}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                      {CONTACTS_DATA.phoneDisplay}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-500 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${CONTACTS_DATA.email}`}
                className="ice-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between group"
              >
                <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 mb-6 group-hover:scale-105 group-hover:bg-sky-500 group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    {CONTACTS_DATA.emailLabel[lang]}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors break-all">
                      {CONTACTS_DATA.email}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-500 group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 11c. Лаконичный светло-небесный футер */}
      <footer className="bg-sky-50 border-t border-sky-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-cyan-400 p-[1.5px] shadow-sm">
              <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center">
                <span className="font-display font-extrabold text-sm text-gradient-sky">
                  {BRAND.monogram}
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 justify-center sm:justify-start">
                <span className="font-display font-bold text-slate-900 tracking-wider">
                  {BRAND.name}
                </span>
                <Sun className="w-3.5 h-3.5 text-sky-500" />
              </div>
              <p className="text-xs text-slate-600">{FOOTER_DATA.slogan[lang]}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-500">
            {lang === 'ru' ? FOOTER_DATA.copyright : FOOTER_DATA.copyrightKz}
          </p>
        </div>
      </footer>
    </>
  );
}
