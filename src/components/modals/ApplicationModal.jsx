import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Info, Send } from 'lucide-react';
import { CONFIG, FORM_COMMON, FORM_OPTIONS, MODAL_TEXT, TELEGRAM_FORM_TEXT } from '../../data/siteData';
import { supabase, getBotDeepLink } from '../../lib/supabase';
import {
  ModalShell,
  ModalHeader,
  Field,
  ConsentCheckbox,
  SubmitButton,
  GoogleFormLink,
  DirectContacts,
  BTN_BRAND,
  submitToGoogleForm,
  focusFirstError,
  useFormIds,
} from './formKit';

// Номер WhatsApp: 10–15 цифр, допускается ведущий +, пробелы, дефисы и скобки.
const PHONE_RE = /^\+?\d{10,15}$/;
export const isValidPhone = (value) => PHONE_RE.test(value.trim().replace(/[\s()-]/g, ''));

const EMPTY = { name: '', age: '', contact: '', telegram: '', about: '', consent: false };

/**
 * Сохраняет заявку и возвращает её id для ссылки на бота.
 * id создаём в браузере, а не читаем через .select(): иначе анонимным посетителям
 * пришлось бы открыть чтение таблицы с персональными данными.
 */
async function saveApplication(row) {
  const table = supabase.from('volunteer_applications');
  const id = crypto.randomUUID?.();
  const { error } = await table.insert(id ? { id, ...row } : row);
  if (!error) return id || '';
  if (error.code !== '22P02') throw error;
  // id в таблице числовой, а не uuid — его назначит сама база.
  const retry = await table.insert(row);
  if (retry.error) throw retry.error;
  return '';
}

export function ApplicationModal({ isOpen, initialDirection, lang, onClose, onOpenPrivacy }) {
  const [values, setValues] = useState(EMPTY);
  const [city, setCity] = useState(FORM_OPTIONS.cities[0].value);
  const [direction, setDirection] = useState(FORM_OPTIONS.directions[0].value);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('form'); // form | success | notConnected | error
  const [insertedId, setInsertedId] = useState('');
  const formRef = useRef(null);
  const fid = useFormIds('volunteer');
  const titleId = fid('title');

  useEffect(() => {
    if (!isOpen) return;
    setStatus('form');
    setErrors({});
    if (initialDirection && FORM_OPTIONS.directions.some((d) => d.value === initialDirection)) {
      setDirection(initialDirection);
    }
  }, [isOpen, initialDirection]);

  const set = (key) => (value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const e = {};
    const t = MODAL_TEXT.errors;
    if (!values.name.trim()) e.name = t.nameRequired[lang];

    const ageStr = values.age.trim();
    const age = Number(ageStr);
    if (!ageStr) e.age = t.ageRequired[lang];
    else if (!Number.isInteger(age) || age < 1 || age > 99) e.age = t.ageInvalid[lang];
    else if (age < CONFIG.MIN_AGE) e.age = t.ageUnderMin[lang];

    if (!isValidPhone(values.contact)) e.contact = t.contactRequired[lang];
    const telegram = values.telegram.trim();
    if (telegram && !TELEGRAM_FORM_TEXT.usernamePattern.test(telegram)) e.telegram = TELEGRAM_FORM_TEXT.invalid[lang];
    if (!values.consent) e.consent = FORM_COMMON.errors.consentRequired[lang];

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) {
      setTimeout(() => focusFirstError(formRef.current), 0);
      return;
    }
    setIsSubmitting(true);
    const telegram = values.telegram.trim().replace(/^@/, '');
    const about = values.about.trim();
    try {
      if (supabase) {
        const id = await saveApplication({
          name: values.name.trim(),
          age: Number(values.age),
          city,
          direction,
          whatsapp: values.contact.trim(),
          telegram_username: telegram || null,
          about: about || null,
          lang,
        });
        setInsertedId(id);
        setStatus('success');
        return;
      }
      const sent = await submitToGoogleForm(CONFIG.VOLUNTEER_FORM.actionUrl, CONFIG.VOLUNTEER_FORM.entries, {
        name: values.name.trim(),
        age: values.age.trim(),
        city,
        direction,
        contact: values.contact.trim(),
        // В Google Форме нет отдельного поля для Telegram — дописываем в «О себе».
        about: [about, telegram && `Telegram: @${telegram}`].filter(Boolean).join('\n'),
        consent: 'Да',
      });
      setInsertedId('');
      setStatus(sent ? 'success' : 'notConnected');
    } catch {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    if (status === 'success') setValues(EMPTY);
    setErrors({});
    setStatus('form');
    onClose();
  };

  const botLink = getBotDeepLink(`apply_${insertedId || 'new'}`);
  const whatsappText = `${MODAL_TEXT.whatsappMessage[lang]}\n${values.name} · ${values.age} · ${direction}`;

  return (
    <ModalShell isOpen={isOpen} onClose={resetAndClose} titleId={titleId} lang={lang}>
      <div className="p-6 sm:p-8">
        <ModalHeader titleId={titleId} title={MODAL_TEXT.title[lang]} subtitle={MODAL_TEXT.subtitle[lang]} />

        {status === 'success' && (
          <ResultScreen
            icon={<CheckCircle2 className="w-8 h-8" />}
            title={MODAL_TEXT.successTitle[lang]}
            desc={MODAL_TEXT.successDesc[lang]}
            lang={lang}
            onClose={resetAndClose}
          >
            {botLink && (
              <>
                <p className="text-sm text-slate-600 leading-relaxed">{TELEGRAM_FORM_TEXT.botHint[lang]}</p>
                <a href={botLink} target="_blank" rel="noopener noreferrer" className={`${BTN_BRAND} !w-auto px-7`}>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{TELEGRAM_FORM_TEXT.botButton[lang]}</span>
                </a>
              </>
            )}
          </ResultScreen>
        )}

        {(status === 'notConnected' || status === 'error') && (
          <ResultScreen
            icon={<Info className="w-8 h-8" />}
            title={status === 'error' ? FORM_COMMON.sendError[lang] : FORM_COMMON.notConnectedTitle[lang]}
            desc={status === 'error' ? '' : FORM_COMMON.notConnectedDesc[lang]}
            lang={lang}
            onClose={resetAndClose}
          >
            <DirectContacts lang={lang} whatsappText={whatsappText} />
            <GoogleFormLink url={CONFIG.GOOGLE_FORM_URL} lang={lang} />
          </ResultScreen>
        )}

        {status === 'form' && (
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
            <Field id={fid('name')} label={MODAL_TEXT.fields.name.label[lang]} required error={errors.name} lang={lang}>
              {(p) => (
                <input
                  {...p}
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => set('name')(e.target.value)}
                  placeholder={MODAL_TEXT.fields.name.placeholder[lang]}
                />
              )}
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field id={fid('age')} label={MODAL_TEXT.fields.age.label[lang]} required error={errors.age} lang={lang}>
                {(p) => (
                  <input
                    {...p}
                    name="age"
                    type="number"
                    inputMode="numeric"
                    min={CONFIG.MIN_AGE}
                    max="99"
                    step="1"
                    value={values.age}
                    onChange={(e) => set('age')(e.target.value)}
                    placeholder={MODAL_TEXT.fields.age.placeholder[lang]}
                  />
                )}
              </Field>

              <Field id={fid('city')} label={MODAL_TEXT.fields.city.label[lang]} required lang={lang}>
                {(p) => (
                  <select
                    {...p}
                    name="city"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    {FORM_OPTIONS.cities.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label[lang]}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
            </div>

            <Field id={fid('direction')} label={MODAL_TEXT.fields.direction.label[lang]} required lang={lang}>
              {(p) => (
                <select {...p} name="direction" value={direction} onChange={(e) => setDirection(e.target.value)}>
                  {FORM_OPTIONS.directions.map((dir) => (
                    <option key={dir.value} value={dir.value}>
                      {dir.label[lang]}
                    </option>
                  ))}
                </select>
              )}
            </Field>

            <Field id={fid('contact')} label={MODAL_TEXT.fields.contact.label[lang]} required error={errors.contact} lang={lang}>
              {(p) => (
                <input
                  {...p}
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={values.contact}
                  onChange={(e) => set('contact')(e.target.value)}
                  placeholder={MODAL_TEXT.fields.contact.placeholder[lang]}
                />
              )}
            </Field>

            <Field id={fid('telegram')} label={TELEGRAM_FORM_TEXT.label[lang]} error={errors.telegram} lang={lang}>
              {(p) => (
                <input
                  {...p}
                  name="telegram"
                  type="text"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={values.telegram}
                  onChange={(e) => set('telegram')(e.target.value)}
                  placeholder={TELEGRAM_FORM_TEXT.placeholder[lang]}
                />
              )}
            </Field>

            <Field id={fid('about')} label={MODAL_TEXT.fields.about.label[lang]} lang={lang}>
              {(p) => (
                <textarea
                  {...p}
                  name="about"
                  rows="3"
                  maxLength={1000}
                  value={values.about}
                  onChange={(e) => set('about')(e.target.value)}
                  placeholder={MODAL_TEXT.fields.about.placeholder[lang]}
                  className={`${p.className} resize-none`}
                />
              )}
            </Field>

            <ConsentCheckbox
              id={fid('consent')}
              checked={values.consent}
              onChange={set('consent')}
              error={errors.consent}
              lang={lang}
              onOpenPrivacy={onOpenPrivacy}
              showMinorNote
            />

            <SubmitButton isSubmitting={isSubmitting} label={MODAL_TEXT.submit[lang]} lang={lang} />
            <GoogleFormLink url={CONFIG.GOOGLE_FORM_URL} lang={lang} />
          </form>
        )}
      </div>
    </ModalShell>
  );
}

export function ResultScreen({ icon, title, desc, lang, onClose, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-4 text-center" role="status">
      <div className="w-16 h-16 rounded-full bg-brand-sand/50 border border-brand-gold flex items-center justify-center text-brand-azure mx-auto mb-5">
        {icon}
      </div>
      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-brand-ink mb-2">{title}</h3>
      {desc && <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">{desc}</p>}
      {children && <div className="mb-6 space-y-3">{children}</div>}
      <button type="button" onClick={onClose} className={`${BTN_BRAND} !w-auto px-7`}>
        {FORM_COMMON.closeButton[lang]}
      </button>
    </motion.div>
  );
}
