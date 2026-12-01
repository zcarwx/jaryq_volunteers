import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ABOUT_DATA } from '../data/siteData';
import { SectionHeader } from './SectionHeader';

function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function CountUpNumber({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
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
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {formatNumber(display)}
      {suffix}
    </span>
  );
}

export function AboutAndStats({ lang }) {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-sky-50/70 border-y border-sky-100 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={ABOUT_DATA.eyebrow[lang]}
          title={ABOUT_DATA.title[lang]}
          subtitle={ABOUT_DATA.manifesto[lang]}
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {ABOUT_DATA.stats.map((stat, idx) => (
            <motion.div
              key={stat.label.ru}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="ice-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative overflow-hidden group"
            >
              <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-sky-400/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
                <CountUpNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2.5 text-sm sm:text-base font-medium text-slate-600 leading-snug">
                {stat.label[lang]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
