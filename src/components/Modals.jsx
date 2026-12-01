import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ExternalLink,
  ArrowRight,
  Check,
  Sparkles,
} from 'lucide-react';
import {
  DEPARTMENTS_DATA,
  FORM_OPTIONS,
  GOOGLE_FORM_CONFIG,
  MODAL_TEXT,
} from '../data/siteData';

export function DepartmentModal({ department, lang, onClose, onApply }) {
  useEffect(() => {
    if (!department) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [department, onClose]);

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

export function ApplicationModal({ isOpen, initialDirection, lang, onClose }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState(FORM_OPTIONS.cities[0].value);
  const [direction, setDirection] = useState(FORM_OPTIONS.directions[0].value);
  const [contact, setContact] = useState('');
  const [about, setAbout] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const isGoogleFormConfigured =
    GOOGLE_FORM_CONFIG.formActionUrl &&
    !GOOGLE_FORM_CONFIG.formActionUrl.includes('YOUR_FORM_ID');

  useEffect(() => {
    if (isOpen) {
      setIsSuccess(false);
      setErrors({});
      if (initialDirection) {
        setDirection(initialDirection);
      }
    }
  }, [isOpen, initialDirection]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) {
      nextErrors.name = MODAL_TEXT.errors.nameRequired[lang];
    }

    const numericAge = Number(age);
    if (!age.trim()) {
      nextErrors.age = MODAL_TEXT.errors.ageRequired[lang];
    } else if (Number.isNaN(numericAge) || numericAge < 10 || numericAge > 99) {
      nextErrors.age = MODAL_TEXT.errors.ageInvalid[lang];
    } else if (numericAge < 15) {
      nextErrors.age = MODAL_TEXT.errors.ageUnder15[lang];
    }

    if (!contact.trim() || contact.trim().length < 3) {
      nextErrors.contact = MODAL_TEXT.errors.contactRequired[lang];
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const { entries, formActionUrl } = GOOGLE_FORM_CONFIG;
    const params = new URLSearchParams();
    params.append(entries.name, name.trim());
    params.append(entries.age, age.trim());
    params.append(entries.city, city);
    params.append(entries.direction, direction);
    params.append(entries.contact, contact.trim());
    params.append(entries.about, about.trim());

    try {
      if (isGoogleFormConfigured) {
        await fetch(formActionUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          },
          body: params.toString(),
        });
      } else {
        await new Promise((resolve) => setTimeout(resolve, 650));
      }
      setIsSuccess(true);
    } catch {
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setName('');
    setAge('');
    setContact('');
    setAbout('');
    setErrors({});
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.24 }}
            className="relative z-10 w-full max-w-xl rounded-3xl bg-white border border-sky-100 shadow-2xl shadow-sky-900/15 overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
          >
            <div className="p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-slate-900">
                    {MODAL_TEXT.title[lang]}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{MODAL_TEXT.subtitle[lang]}</p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="p-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-6 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 mx-auto mb-5 shadow-md shadow-sky-500/15">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
                    {MODAL_TEXT.successTitle[lang]}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                    {MODAL_TEXT.successDesc[lang]}
                  </p>

                  {!isGoogleFormConfigured && (
                    <div className="mb-6 p-4 rounded-2xl bg-sky-50 border border-sky-200 text-xs sm:text-sm text-sky-800">
                      <p className="mb-2">{MODAL_TEXT.fallbackNotice[lang]}</p>
                      <a
                        href={GOOGLE_FORM_CONFIG.fallbackFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-bold text-sky-600 underline underline-offset-4 hover:text-blue-700"
                      >
                        <span>{MODAL_TEXT.fallbackLink[lang]}</span>
                      </a>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-sm shadow-lg shadow-sky-500/25 cursor-pointer"
                  >
                    {MODAL_TEXT.closeButton[lang]}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                      {MODAL_TEXT.fields.name.label[lang]} *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder={MODAL_TEXT.fields.name.placeholder[lang]}
                      className="w-full px-4 py-3 rounded-xl bg-sky-50/50 border border-sky-200 focus:border-sky-500 focus:bg-white focus:outline-none text-sm text-slate-900 placeholder:text-slate-400 transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-600 font-medium">{errors.name}</p>
                    )}
                  </div>

                  {/* Age & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        {MODAL_TEXT.fields.age.label[lang]} *
                      </label>
                      <input
                        type="number"
                        min="10"
                        max="99"
                        value={age}
                        onChange={(e) => {
                          setAge(e.target.value);
                          if (errors.age) setErrors((prev) => ({ ...prev, age: '' }));
                        }}
                        placeholder={MODAL_TEXT.fields.age.placeholder[lang]}
                        className="w-full px-4 py-3 rounded-xl bg-sky-50/50 border border-sky-200 focus:border-sky-500 focus:bg-white focus:outline-none text-sm text-slate-900 placeholder:text-slate-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        {MODAL_TEXT.fields.city.label[lang]} *
                      </label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-sky-50/50 border border-sky-200 focus:border-sky-500 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors"
                      >
                        {FORM_OPTIONS.cities.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {errors.age && (
                    <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-xs leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{errors.age}</span>
                    </div>
                  )}

                  {/* Direction */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                      {MODAL_TEXT.fields.direction.label[lang]} *
                    </label>
                    <select
                      value={direction}
                      onChange={(e) => setDirection(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-sky-50/50 border border-sky-200 focus:border-sky-500 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors"
                    >
                      {FORM_OPTIONS.directions.map((dir) => (
                        <option key={dir.value} value={dir.value}>
                          {dir.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Contact */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                      {MODAL_TEXT.fields.contact.label[lang]} *
                    </label>
                    <input
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact) setErrors((prev) => ({ ...prev, contact: '' }));
                      }}
                      placeholder={MODAL_TEXT.fields.contact.placeholder[lang]}
                      className="w-full px-4 py-3 rounded-xl bg-sky-50/50 border border-sky-200 focus:border-sky-500 focus:bg-white focus:outline-none text-sm text-slate-900 placeholder:text-slate-400 transition-colors"
                    />
                    {errors.contact && (
                      <p className="mt-1.5 text-xs text-rose-600 font-medium">{errors.contact}</p>
                    )}
                  </div>

                  {/* About */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                      {MODAL_TEXT.fields.about.label[lang]}
                    </label>
                    <textarea
                      rows="3"
                      value={about}
                      onChange={(e) => setAbout(e.target.value)}
                      placeholder={MODAL_TEXT.fields.about.placeholder[lang]}
                      className="w-full px-4 py-3 rounded-xl bg-sky-50/50 border border-sky-200 focus:border-sky-500 focus:bg-white focus:outline-none text-sm text-slate-900 placeholder:text-slate-400 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-extrabold text-sm shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 disabled:opacity-70 transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{MODAL_TEXT.submitting[lang]}</span>
                      </>
                    ) : (
                      <span>{MODAL_TEXT.submit[lang]}</span>
                    )}
                  </button>

                  {!isGoogleFormConfigured && (
                    <div className="pt-2 text-center">
                      <a
                        href={GOOGLE_FORM_CONFIG.fallbackFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-sky-600 transition-colors"
                      >
                        <span>{MODAL_TEXT.fallbackLink[lang]}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
