import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check, Sparkles } from 'lucide-react';
import { DEPARTMENTS_DATA } from '../../data/siteData';

export function DepartmentModal({ department, lang, onClose, onApply }) {
  useEffect(() => {
    if (!department) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [department, onClose]);

  useEffect(() => {
    if (!department) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [department]);

  return (
    <AnimatePresence>
      {department && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white border border-sky-100 shadow-2xl shadow-sky-900/15 overflow-hidden"
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sky-50 border border-sky-200 text-sky-700 mb-3">
                    <Sparkles className="w-3 h-3 text-sky-500" />
                    ZHARYQ
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-slate-900">
                    {department.title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {department.fullDesc[lang]}
              </p>

              <div className="space-y-3 mb-7">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {lang === 'ru' ? 'Основные задачи отдела:' : 'Бөлімнің негізгі міндеттері:'}
                </p>
                {department.tasks[lang].map((task) => (
                  <div
                    key={task}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-sky-50/60 border border-sky-100"
                  >
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-sky-500/15 border border-sky-300 flex items-center justify-center text-sky-600 shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="text-sm text-slate-700 leading-snug">{task}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  const dir = department.directionValue;
                  onClose();
                  onApply(dir);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-extrabold text-sm shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-shadow cursor-pointer"
              >
                <span>{DEPARTMENTS_DATA.applyButton[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
