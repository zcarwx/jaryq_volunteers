import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HeartHandshake,
  PartyPopper,
  Music,
  Trophy,
  Sparkles,
  GraduationCap,
  CalendarDays,
  MapPin,
  Users,
  Send,
} from 'lucide-react';
import { OPEN_PROJECTS_DATA, PROJECT_CATEGORIES, PROJECTS_DATA } from '../data/siteData';
import { supabase, formatDate, getBotDeepLink, localized } from '../lib/supabase';
import { SectionHeader, SECTION_BG, BRAND_CARD, BADGE_SAND, BTN_PRIMARY } from './SectionHeader';

const CATEGORY_ICONS = {
  social: HeartHandshake,
  education: GraduationCap,
  meetings: PartyPopper,
  culture: Music,
  sport: Trophy,
};

function ProjectCard({ project, lang }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image) && !imgFailed;
  const FallbackIcon = CATEGORY_ICONS[project.category] || Sparkles;

  return (
    <div className={`${BRAND_CARD} overflow-hidden group flex flex-col`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F4F9FD]">
        {showImage ? (
          <img
            src={project.image}
            alt={project.title[lang]}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${project.gradient} flex flex-col items-center justify-center p-6 text-center relative`}
          >
            <div className="absolute inset-0 bg-grid-pattern opacity-40" />
            <div className="relative z-10 w-14 h-14 rounded-2xl bg-white/90 border border-brand-azure/20 flex items-center justify-center text-brand-azure mb-2 shadow-md shadow-brand-ink/10">
              <FallbackIcon className="w-7 h-7" />
            </div>
            <span className="relative z-10 text-xs font-bold uppercase tracking-widest text-brand-ink">
              ZHARYQ
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/35 via-transparent to-transparent opacity-60 pointer-events-none" />

        <span className={`${BADGE_SAND} absolute top-3.5 left-3.5 px-3 py-1 text-xs shadow-sm`}>
          {project.categoryLabel[lang]}
        </span>
      </div>

      <div className="p-5 flex-1 flex items-center justify-between gap-2 bg-white">
        <h3 className="font-display text-lg font-bold text-brand-ink group-hover:text-brand-azure transition-colors">
          {project.title[lang]}
        </h3>
        <span className="w-2 h-2 rounded-full bg-brand-sand group-hover:bg-brand-azure group-hover:shadow-[0_0_10px_rgba(30,96,145,0.5)] transition-all shrink-0" />
      </div>
    </div>
  );
}

function OpenProjectCard({ project, lang }) {
  const [imgFailed, setImgFailed] = useState(false);
  const date = formatDate(project.event_date, lang, { withTime: true });
  const limit = project.spots_limit || 0;
  const taken = project.spots_taken || 0;
  const isFull = limit > 0 && taken >= limit;
  const joinUrl = getBotDeepLink(`reg_${project.id}`);

  return (
    <article className={`${BRAND_CARD} overflow-hidden group flex flex-col h-full`}>
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F9FD]">
        {project.cover_url && !imgFailed ? (
          <img
            src={project.cover_url}
            alt=""
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brand-cloud via-white to-brand-sand/40 flex items-center justify-center">
            <div className="absolute inset-0 bg-grid-pattern opacity-40" />
            <div className="relative w-14 h-14 rounded-2xl bg-white/90 border border-brand-azure/20 flex items-center justify-center text-brand-azure shadow-md shadow-brand-ink/10">
              <CalendarDays className="w-7 h-7" aria-hidden="true" />
            </div>
          </div>
        )}
        {!isFull && (
          <span className={`${BADGE_SAND} absolute top-3.5 left-3.5 px-3 py-1 text-xs shadow-sm`}>
            {OPEN_PROJECTS_DATA.badge[lang]}
          </span>
        )}
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col bg-white">
        <h4 className="font-display text-lg font-bold text-brand-ink break-words">{localized(project, 'title', lang)}</h4>

        <ul className="mt-3 mb-5 space-y-2 text-sm text-slate-600">
          {date && (
            <li className="flex items-start gap-2">
              <CalendarDays className="w-4 h-4 mt-0.5 text-brand-azure shrink-0" aria-hidden="true" />
              <span>{date}</span>
            </li>
          )}
          {project.location && (
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-brand-azure shrink-0" aria-hidden="true" />
              <span className="break-words min-w-0">{project.location}</span>
            </li>
          )}
          {limit > 0 && (
            <li className="flex items-start gap-2">
              <Users className="w-4 h-4 mt-0.5 text-brand-azure shrink-0" aria-hidden="true" />
              <span>
                {OPEN_PROJECTS_DATA.spots[lang]}:{' '}
                <span className="font-bold text-brand-ink tabular-nums">
                  {taken} / {limit}
                </span>
              </span>
            </li>
          )}
        </ul>

        {isFull ? (
          <p className="mt-auto rounded-xl bg-brand-cloud px-5 py-3 text-center text-sm font-bold text-slate-600">
            {OPEN_PROJECTS_DATA.full[lang]}
          </p>
        ) : (
          joinUrl && (
            <a
              href={joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN_PRIMARY} mt-auto w-full px-5 py-3 text-sm`}
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{OPEN_PROJECTS_DATA.joinButton[lang]}</span>
            </a>
          )
        )}
      </div>
    </article>
  );
}

/** Блок «Открытые наборы». Нет Supabase или открытых проектов — ничего не рендерит. */
function OpenProjects({ lang }) {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (!supabase) return undefined;
    let ignore = false;
    supabase
      .from('projects')
      .select('id, title_ru, title_kz, event_date, location, spots_limit, spots_taken, cover_url')
      .eq('status', 'open')
      .order('event_date', { ascending: true })
      .then(({ data }) => {
        if (!ignore) setProjects(data || []);
      });
    return () => {
      ignore = true;
    };
  }, []);

  if (projects.length === 0) return null;

  return (
    <div className="mb-14 sm:mb-16">
      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-brand-ink text-center mb-6 sm:mb-8">
        {OPEN_PROJECTS_DATA.title[lang]}
      </h3>
      <div className="flex flex-wrap justify-center gap-5">
        {projects.map((project) => (
          <div key={project.id} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
            <OpenProjectCard project={project} lang={lang} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsGallery({ lang }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS_DATA.items
      : PROJECTS_DATA.items.filter((item) => item.category === activeCategory);

  return (
    <section id="projects" className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.air}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={PROJECTS_DATA.eyebrow[lang]}
          title={PROJECTS_DATA.title[lang]}
          subtitle={PROJECTS_DATA.subtitle[lang]}
        />

        <OpenProjects lang={lang} />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10 sm:mb-12">
          {PROJECT_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-brand-azure hover:text-brand-ink hover:bg-brand-sand/40 bg-white border border-brand-azure/20'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-brand-azure shadow-lg shadow-brand-ink/20"
                  />
                )}
                <span className="relative z-10">{cat.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid: при смене фильтра сетка целиком плавно сменяется
            (mode="wait"), поэтому карточки не накладываются друг на друга. */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="flex flex-wrap justify-center gap-5"
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] xl:w-[calc(25%-0.9375rem)]"
              >
                <ProjectCard project={project} lang={lang} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
