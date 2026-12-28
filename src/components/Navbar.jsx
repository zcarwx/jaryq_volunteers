import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sun } from 'lucide-react';
import { BRAND, NAV_LINKS, UI_TEXT } from '../data/siteData';
import { BrandMark } from './BrandMark';

export function Navbar({ lang, setLang, onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 backdrop-blur-xl border-b border-white/20 ${
        scrolled
          ? 'bg-brand-azure/80 shadow-lg shadow-brand-ink/15'
          : 'bg-gradient-to-r from-brand-azure/90 to-brand-sky/85'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 flex items-center justify-between gap-4">
          {/* Left: Minimalist Monogram Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group shrink-0"
            aria-label={UI_TEXT.home[lang]}
          >
            <span className="block rounded-xl ring-1 ring-brand-gold/70 shadow-md shadow-brand-ink/20 group-hover:shadow-lg group-hover:shadow-brand-gold/40 transition-shadow">
              <BrandMark className="w-10 h-10 rounded-xl" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-black uppercase text-base tracking-wider text-white">
                {BRAND.name}
              </span>
              <span className="text-[10px] font-semibold tracking-[0.2em] text-brand-sand uppercase mt-0.5 flex items-center gap-1">
                <Sun className="w-2.5 h-2.5 text-brand-gold" aria-hidden="true" />
                {BRAND.kzName}
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="px-3 py-2 text-sm font-medium text-white/85 hover:text-white rounded-lg hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                {link.label[lang]}
              </a>
            ))}
          </nav>

          {/* Right: Language Switcher + CTA + Mobile Burger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              className="flex items-center p-0.5 rounded-xl bg-white/10 border border-white/25"
              role="group"
              aria-label={UI_TEXT.langSwitcher[lang]}
            >
              <button
                type="button"
                onClick={() => setLang('ru')}
                aria-pressed={lang === 'ru'}
                lang="ru"
                title="Русский"
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  lang === 'ru'
                    ? 'bg-brand-gold text-brand-ink shadow-sm'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                RU
              </button>
              <button
                type="button"
                onClick={() => setLang('kz')}
                aria-pressed={lang === 'kz'}
                lang="kk"
                title="Қазақша"
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  lang === 'kz'
                    ? 'bg-brand-gold text-brand-ink shadow-sm'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                ҚАЗ
              </button>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenModal()}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-sand to-brand-gold text-brand-ink text-sm font-bold shadow-lg shadow-brand-ink/20 hover:shadow-brand-gold/40 transition-shadow cursor-pointer"
            >
              <span>{UI_TEXT.join[lang]}</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-xl bg-white/10 border border-white/25 text-white hover:bg-white/20 transition-colors cursor-pointer"
              aria-label={mobileOpen ? UI_TEXT.menuClose[lang] : UI_TEXT.menuOpen[lang]}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            id="mobile-menu"
            className="lg:hidden overflow-hidden bg-brand-azure/90 backdrop-blur-xl border-b border-white/15"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className="block px-4 py-3 rounded-xl text-base font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {link.label[lang]}
                </a>
              ))}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-brand-sand to-brand-gold text-brand-ink font-bold text-base shadow-lg shadow-brand-ink/20 cursor-pointer"
                >
                  <span>{UI_TEXT.join[lang]}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
