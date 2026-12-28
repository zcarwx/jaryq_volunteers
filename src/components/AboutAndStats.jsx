import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ABOUT_DATA } from '../data/siteData';
import { SectionHeader, SkyBackdrop, SECTION_BG, BRAND_CARD } from './SectionHeader';

function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/**
 * Счётчик: в исходном DOM сразу финальное число (SEO, без JS, reduced motion).
 * Анимация 0 → target запускается, только когда блок впервые появляется в
 * зоне видимости и пользователь не просил уменьшить движение.
 */
function CountUpNumber({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!inView || reduceMotion) {
      setDisplay(target);
      return undefined;
    }
    let frameId;
    const duration = target >= 1000 ? 1500 : 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, reduceMotion, target]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">
        {formatNumber(display)}
        {suffix}
      </span>
      <span className="sr-only">
        {formatNumber(target)}
        {suffix}
      </span>
    </span>
  );
}

export function AboutAndStats({ lang }) {
  return (
    <section
      id="about"
      className={`relative py-20 sm:py-28 scroll-mt-20 ${SECTION_BG.sky}`}
    >
      <SkyBackdrop />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tone="sky"
          eyebrow={ABOUT_DATA.eyebrow[lang]}
          title={ABOUT_DATA.title[lang]}
          subtitle={ABOUT_DATA.manifesto[lang]}
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {ABOUT_DATA.stats.map((stat, idx) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`${BRAND_CARD} p-6 sm:p-8 relative overflow-hidden group`}
            >
              <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-brand-sand/30 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-azure">
                <CountUpNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2.5 text-sm sm:text-base font-semibold text-slate-700 leading-snug">
                {stat.label[lang]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
