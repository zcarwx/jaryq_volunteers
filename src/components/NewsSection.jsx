import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CalendarDays, ClipboardList, Loader2, Newspaper, Send } from 'lucide-react';
import { CONFIG, NEWS_DATA } from '../data/siteData';
import { supabase, TELEGRAM_CHANNEL_URL, formatDate, localized } from '../lib/supabase';
import { SectionHeader, SECTION_BG, BRAND_CARD, BADGE_SAND, BTN_PRIMARY, BTN_SECONDARY } from './SectionHeader';
import { ModalShell, useFormIds } from './modals/formKit';

const CATEGORY_ICONS = { news: Newspaper, event: CalendarDays, report: ClipboardList };
const PAGE_SIZE = 6;

function categoryLabel(category, lang) {
  return NEWS_DATA.categories.find((c) => c.id === category)?.label[lang] || '';
}

function NewsCover({ item, lang, className }) {
  // Запоминаем именно URL: в предпросмотре админки обложка меняется на лету.
  const [failedUrl, setFailedUrl] = useState('');
  const FallbackIcon = CATEGORY_ICONS[item.category] || Newspaper;

  return (
    <div className={`relative overflow-hidden bg-[#F4F9FD] ${className}`}>
      {item.cover_url && failedUrl !== item.cover_url ? (
        <img
          src={item.cover_url}
          alt=""
          loading="lazy"
          onError={() => setFailedUrl(item.cover_url)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-brand-cloud via-white to-brand-sand/40 flex items-center justify-center">
          <div className="absolute inset-0 bg-grid-pattern opacity-40" />
          <div className="relative w-14 h-14 rounded-2xl bg-white/90 border border-brand-azure/20 flex items-center justify-center text-brand-azure shadow-md shadow-brand-ink/10">
            <FallbackIcon className="w-7 h-7" aria-hidden="true" />
          </div>
        </div>
      )}
      <span className={`${BADGE_SAND} absolute top-3.5 left-3.5 px-3 py-1 text-xs shadow-sm`}>
        {categoryLabel(item.category, lang)}
      </span>
    </div>
  );
}

/** Карточка новости. Без `onOpen` — статичный предпросмотр для админки. */
export function NewsCard({ item, lang, onOpen }) {
  const title = localized(item, 'title', lang);
  const summary = localized(item, 'summary', lang);

  return (
    <article className={`${BRAND_CARD} relative overflow-hidden group flex flex-col h-full`}>
      <NewsCover item={item} lang={lang} className="aspect-[16/10]" />
      <div className="p-5 sm:p-6 flex-1 flex flex-col bg-white">
        <p className="text-xs font-medium text-slate-500 mb-2">{formatDate(item.published_at, lang)}</p>
        <h3 className="font-display text-lg font-bold text-brand-ink group-hover:text-brand-azure transition-colors break-words">
          {onOpen ? (
            <button
              type="button"
              onClick={onOpen}
              className="text-left cursor-pointer after:absolute after:inset-0 after:rounded-2xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand-gold"
            >
              {title}
            </button>
          ) : (
            title
          )}
        </h3>
        {summary && <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3 break-words">{summary}</p>}
        <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-azure" aria-hidden="true">
          {NEWS_DATA.readMore[lang]}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </article>
  );
}

function NewsModal({ item, lang, onClose }) {
  const titleId = useFormIds('news')('title');
  return (
    <ModalShell isOpen={Boolean(item)} onClose={onClose} titleId={titleId} lang={lang} maxWidth="max-w-2xl">
      {item && (
        <article>
          <NewsCover item={item} lang={lang} className="aspect-[16/9]" />
          <div className="p-6 sm:p-8">
            <p className="text-xs font-medium text-slate-500 mb-2">{formatDate(item.published_at, lang)}</p>
            <h2 id={titleId} className="font-display text-2xl font-extrabold text-brand-ink break-words">
              {localized(item, 'title', lang)}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line break-words">
              {localized(item, 'body', lang) || localized(item, 'summary', lang)}
            </p>
          </div>
        </article>
      )}
    </ModalShell>
  );
}

function EmptyState({ lang }) {
  const channelUrl = TELEGRAM_CHANNEL_URL || CONFIG.SOCIALS.telegram;
  return (
    <div className={`${BRAND_CARD} max-w-xl mx-auto p-8 sm:p-10 text-center`}>
      <div className="w-14 h-14 rounded-2xl bg-brand-sand/50 border border-brand-sand flex items-center justify-center text-brand-azure mx-auto mb-4">
        <Newspaper className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="font-display text-xl font-bold text-brand-ink">{NEWS_DATA.emptyTitle[lang]}</h3>
      <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">{NEWS_DATA.emptyDesc[lang]}</p>
      {channelUrl && (
        <a href={channelUrl} target="_blank" rel="noopener noreferrer" className={`${BTN_PRIMARY} mt-6 px-6 py-3 text-sm`}>
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{NEWS_DATA.channelButton[lang]}</span>
        </a>
      )}
    </div>
  );
}

export function NewsSection({ lang }) {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(Boolean(supabase));
  const [activeCategory, setActiveCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!supabase) return undefined;
    let ignore = false;
    supabase
      .from('news')
      .select('id, title_ru, title_kz, summary_ru, summary_kz, body_ru, body_kz, category, cover_url, published_at')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .then(({ data }) => {
        if (ignore) return;
        // При ошибке data = null: посетитель видит обычное пустое состояние.
        setNews(data || []);
        setIsLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const filtered = activeCategory === 'all' ? news : news.filter((item) => item.category === activeCategory);

  const selectCategory = (id) => {
    setActiveCategory(id);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section id="news" className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.white}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={NEWS_DATA.eyebrow[lang]}
          title={NEWS_DATA.title[lang]}
          subtitle={NEWS_DATA.subtitle[lang]}
        />

        {isLoading && (
          <p className="flex items-center justify-center gap-2 text-sm text-slate-600" role="status">
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            {NEWS_DATA.loading[lang]}
          </p>
        )}

        {!isLoading && news.length === 0 && <EmptyState lang={lang} />}

        {news.length > 0 && (
          <>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10 sm:mb-12">
              {NEWS_DATA.categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectCategory(cat.id)}
                    className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-brand-azure hover:text-brand-ink hover:bg-brand-sand/40 bg-white border border-brand-azure/20'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="newsFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-brand-azure shadow-lg shadow-brand-ink/20"
                      />
                    )}
                    <span className="relative z-10">{cat.label[lang]}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {filtered.length > 0 ? (
                  <div className="flex flex-wrap justify-center gap-5">
                    {filtered.slice(0, visibleCount).map((item) => (
                      <div key={item.id} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
                        <NewsCard item={item} lang={lang} onOpen={() => setSelected(item)} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-sm sm:text-base text-slate-600">{NEWS_DATA.emptyCategory[lang]}</p>
                )}
              </motion.div>
            </AnimatePresence>

            {filtered.length > visibleCount && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                  className={`${BTN_SECONDARY} px-6 py-3 text-sm`}
                >
                  {NEWS_DATA.showMore[lang]}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <NewsModal item={selected} lang={lang} onClose={() => setSelected(null)} />
    </section>
  );
}
