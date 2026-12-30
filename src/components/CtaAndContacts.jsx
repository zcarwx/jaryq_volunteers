import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  ArrowRight,
  Handshake,
  UserPlus,
  Clock3,
  MessageCircle,
  Instagram,
  Send,
  Bot,
  Music2,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND,
  CONFIG,
  CTA_DATA,
  CONTACTS_DATA,
  FOOTER_DATA,
  NAV_LINKS,
  MODAL_TEXT,
  whatsappLink,
} from '../data/siteData';
import { TELEGRAM_BOT_USERNAME, TELEGRAM_CHANNEL_URL, getBotDeepLink } from '../lib/supabase';
import { SECTION_BG, BRAND_CARD, BADGE_SAND, BTN_PRIMARY, BTN_SECONDARY, SkyBackdrop } from './SectionHeader';
import { KoshkarMuiz, SunRays } from './BrandOrnaments';
import { BrandMark, StarIcon } from './BrandMark';

function ContactCard({ href, external, icon: Icon, label, value }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`${BRAND_CARD} p-6 sm:p-7 flex flex-col justify-between group`}
    >
      <div className="w-12 h-12 rounded-2xl bg-brand-sand/50 border border-brand-sand flex items-center justify-center text-brand-azure mb-6 group-hover:scale-105 group-hover:bg-brand-azure group-hover:text-white transition-all">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">{label}</p>
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-lg sm:text-xl font-bold text-brand-ink group-hover:text-brand-azure transition-colors break-all">
            {value}
          </span>
          <ArrowRight
            className="w-4 h-4 text-slate-500 group-hover:text-brand-azure group-hover:translate-x-1 transition-all shrink-0"
            aria-hidden="true"
          />
        </div>
      </div>
    </a>
  );
}

export function CtaAndContacts({ lang, onOpenModal, onOpenPartner, onOpenPrivacy }) {
  const { CONTACTS, SOCIALS } = CONFIG;
  const wa = whatsappLink(MODAL_TEXT.whatsappMessage[lang]);
  const address = CONTACTS.address[lang];
  const telegramChannel = TELEGRAM_CHANNEL_URL || SOCIALS.telegram;
  const telegramBot = getBotDeepLink();

  const contactCards = [
    CONTACTS.phone && {
      key: 'phone',
      href: `tel:${CONTACTS.phone}`,
      icon: Phone,
      label: CONTACTS_DATA.chairpersonLabel[lang],
      value: CONTACTS.phoneDisplay || CONTACTS.phone,
    },
    wa && {
      key: 'whatsapp',
      href: wa,
      external: true,
      icon: MessageCircle,
      label: CONTACTS_DATA.whatsappLabel[lang],
      value: CONTACTS_DATA.whatsappAction[lang],
    },
    CONTACTS.email && {
      key: 'email',
      href: `mailto:${CONTACTS.email}`,
      icon: Mail,
      label: CONTACTS_DATA.emailLabel[lang],
      value: CONTACTS.email,
    },
    SOCIALS.instagram && {
      key: 'instagram',
      href: SOCIALS.instagram,
      external: true,
      icon: Instagram,
      label: CONTACTS_DATA.instagramLabel[lang],
      value: SOCIALS.instagramHandle,
    },
    telegramChannel && {
      key: 'telegram-channel',
      href: telegramChannel,
      external: true,
      icon: Send,
      label: CONTACTS_DATA.telegramChannelLabel[lang],
      value: CONTACTS_DATA.telegramChannelAction[lang],
    },
    telegramBot && {
      key: 'telegram-bot',
      href: telegramBot,
      external: true,
      icon: Bot,
      label: CONTACTS_DATA.telegramBotLabel[lang],
      value: `@${TELEGRAM_BOT_USERNAME}`,
    },
  ].filter(Boolean);

  const socialLinks = [
    SOCIALS.instagram && { key: 'instagram', href: SOCIALS.instagram, icon: Instagram, name: 'Instagram' },
    telegramChannel && {
      key: 'telegram-channel',
      href: telegramChannel,
      icon: Send,
      name: CONTACTS_DATA.telegramChannelLabel[lang],
    },
    telegramBot && { key: 'telegram-bot', href: telegramBot, icon: Bot, name: CONTACTS_DATA.telegramBotLabel[lang] },
    SOCIALS.tiktok && { key: 'tiktok', href: SOCIALS.tiktok, icon: Music2, name: 'TikTok' },
    wa && { key: 'whatsapp', href: wa, icon: MessageCircle, name: 'WhatsApp' },
  ].filter(Boolean);

  const scrollTo = (id) => (e) => {
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 11a. Финальный блок призыва (CTA) */}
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
                <span className="w-1.5 h-1.5 rounded-full bg-brand-azure animate-pulse motion-reduce:animate-none" />
                {CTA_DATA.eyebrow[lang]}
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white leading-[1.1]">
                {CTA_DATA.title[lang]}
              </h2>

              <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">{CTA_DATA.subtitle[lang]}</p>

              {/* Advantage Tags — SVG-звезда вместо глифа ✦ (tofu в части шрифтов) */}
              <ul className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                {CTA_DATA.tags.map((tag) => (
                  <li
                    key={tag.ru}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-brand-sand/40 text-xs sm:text-sm font-medium text-white backdrop-blur-sm"
                  >
                    <StarIcon className="w-3 h-3 text-brand-sand shrink-0" />
                    {tag[lang]}
                  </li>
                ))}
              </ul>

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
                  <Clock3 className="w-4 h-4 text-brand-sand shrink-0" aria-hidden="true" />
                  <span>{CTA_DATA.note[lang]}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 11b. Контакты */}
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
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{CONTACTS_DATA.subtitle[lang]}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" onClick={() => onOpenModal()} className={`${BTN_PRIMARY} px-5 py-3 text-sm`}>
                  <UserPlus className="w-4 h-4" aria-hidden="true" />
                  <span>{CONTACTS_DATA.joinButton[lang]}</span>
                </button>
                <button type="button" onClick={onOpenPartner} className={`${BTN_SECONDARY} px-5 py-3 text-sm`}>
                  <Handshake className="w-4 h-4" aria-hidden="true" />
                  <span>{CONTACTS_DATA.partnerButton[lang]}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {contactCards.map(({ key, ...card }) => (
                <ContactCard key={key} {...card} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11c. Футер: бренд, разделы, соцсети, контакты, политика */}
      <footer className="bg-[#F4F9FD] border-t border-brand-azure/15 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3">
                <BrandMark className="w-10 h-10 rounded-xl" />
                <span className="font-display font-extrabold uppercase text-brand-ink tracking-wider">{BRAND.name}</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-brand-azure">{BRAND.slogan[lang]}</p>
              <p className="mt-1 text-xs text-slate-600">{BRAND.tagline[lang]}</p>
            </div>

            <nav aria-label={FOOTER_DATA.navTitle[lang]}>
              <h2 className="text-xs font-bold uppercase tracking-wider text-brand-ink mb-3">{FOOTER_DATA.navTitle[lang]}</h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`} onClick={scrollTo(link.id)} className="text-slate-600 hover:text-brand-azure transition-colors">
                      {link.label[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {socialLinks.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-brand-ink mb-3">{FOOTER_DATA.socialsTitle[lang]}</h2>
                <ul className="space-y-2 text-sm">
                  {socialLinks.map(({ key, href, icon: Icon, name }) => (
                    <li key={key}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-slate-600 hover:text-brand-azure transition-colors"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-brand-ink mb-3">{FOOTER_DATA.contactsTitle[lang]}</h2>
              <ul className="space-y-2 text-sm text-slate-600">
                {address && (
                  <li className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 text-brand-azure shrink-0" aria-hidden="true" />
                    <span>
                      {FOOTER_DATA.addressLabel[lang]}: {address}
                    </span>
                  </li>
                )}
                {CONTACTS.phone && (
                  <li>
                    <a href={`tel:${CONTACTS.phone}`} className="inline-flex items-center gap-2 hover:text-brand-azure transition-colors">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      {CONTACTS.phoneDisplay || CONTACTS.phone}
                    </a>
                  </li>
                )}
                {CONTACTS.email && (
                  <li>
                    <a href={`mailto:${CONTACTS.email}`} className="inline-flex items-center gap-2 hover:text-brand-azure transition-colors break-all">
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {CONTACTS.email}
                    </a>
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="inline-flex items-center gap-2 font-semibold text-brand-azure hover:text-brand-ink underline underline-offset-2 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    {FOOTER_DATA.privacyLink[lang]}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-10 pt-6 border-t border-brand-azure/10 text-xs sm:text-sm text-slate-600 text-center">
            {FOOTER_DATA.copyright[lang]}
          </p>
        </div>
      </footer>
    </>
  );
}
