import { useEffect, useId, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, ExternalLink, MessageCircle, Mail, Instagram } from 'lucide-react';
import { CONFIG, FORM_COMMON, UI_TEXT, whatsappLink } from '../../data/siteData';

/* ── Стек открытых модалок: Escape и блокировка скролла относятся к верхней ── */
const modalStack = [];

/**
 * Общая оболочка модального окна: фон, Escape (только у верхнего окна),
 * блокировка прокрутки, role="dialog" + aria-modal, фокус внутрь и обратно.
 */
export function ModalShell({ isOpen, onClose, titleId, lang, children, maxWidth = 'max-w-xl', z = 'z-50' }) {
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const token = useRef({});

  useEffect(() => {
    if (!isOpen) return undefined;
    const me = token.current;
    modalStack.push(me);
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && modalStack[modalStack.length - 1] === me) {
        closeRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const t = setTimeout(() => panelRef.current?.focus(), 30);

    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
      modalStack.splice(modalStack.indexOf(me), 1);
      if (modalStack.length === 0) document.body.style.overflow = prevOverflow;
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={`fixed inset-0 ${z} flex items-center justify-center p-4 overflow-y-auto`}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-ink/50 backdrop-blur-sm"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.24 }}
            className={`relative z-10 w-full ${maxWidth} rounded-3xl bg-white border border-brand-azure/15 shadow-2xl shadow-brand-ink/25 my-auto max-h-[92vh] overflow-y-auto focus:outline-none`}
          >
            {children}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 sm:top-6 sm:right-6 p-2 rounded-xl bg-brand-cloud hover:bg-brand-sand/60 text-brand-azure hover:text-brand-ink transition-colors cursor-pointer"
              aria-label={UI_TEXT.close[lang]}
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function ModalHeader({ titleId, title, subtitle }) {
  return (
    <div className="mb-6 pr-12">
      <h2 id={titleId} className="font-display text-2xl font-extrabold text-brand-ink">
        {title}
      </h2>
      {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
    </div>
  );
}

/* ── Поля ─────────────────────────────────────────────────────────────────── */

export const INPUT_CLASS =
  'w-full px-4 py-3 rounded-xl bg-brand-cloud/60 border focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold/60 text-sm text-brand-ink placeholder:text-slate-400 transition-colors';

export function inputBorder(hasError) {
  return hasError ? 'border-rose-400 focus:border-rose-500' : 'border-brand-azure/20 focus:border-brand-azure';
}

/**
 * Поле формы с <label for>, звёздочкой required, aria-invalid и
 * aria-describedby на текст ошибки. `children(props)` рендерит сам контрол.
 */
export function Field({ id, label, required, error, lang, hint, children }) {
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [error ? errorId : null, hintId].filter(Boolean).join(' ') || undefined;
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider text-brand-ink/80 mb-1.5">
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="text-rose-600"> *</span>
            <span className="sr-only"> ({FORM_COMMON.required[lang]})</span>
          </>
        )}
      </label>
      {children({
        id,
        required,
        'aria-required': required || undefined,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
        className: `${INPUT_CLASS} ${inputBorder(Boolean(error))}`,
      })}
      {hint && (
        <p id={hintId} className="mt-1.5 text-xs text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-rose-600 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}

/** Обязательный чекбокс согласия на обработку ПДн со ссылкой на Политику. */
export function ConsentCheckbox({ id, checked, onChange, error, lang, onOpenPrivacy, showMinorNote }) {
  const errorId = `${id}-error`;
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          name="consent"
          type="checkbox"
          required
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 w-5 h-5 shrink-0 rounded accent-brand-azure cursor-pointer"
        />
        <label htmlFor={id} className="text-xs sm:text-sm text-slate-700 leading-relaxed cursor-pointer">
          {FORM_COMMON.consentLabelBefore[lang]}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="font-semibold text-brand-azure underline underline-offset-2 hover:text-brand-ink cursor-pointer"
          >
            {FORM_COMMON.consentLink[lang]}
          </button>
          <span aria-hidden="true" className="text-rose-600"> *</span>
        </label>
      </div>
      {showMinorNote && (
        <p className="mt-2 ml-8 text-xs text-slate-500 leading-relaxed">{FORM_COMMON.consentMinorNote[lang]}</p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 ml-8 text-xs text-rose-600 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}

/** Фирменная кнопка: глубокий синий + тёплое золото (без сине-голубого градиента). */
export const BTN_BRAND =
  'w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-azure hover:bg-brand-ink text-white font-extrabold text-sm ring-1 ring-brand-gold/0 hover:ring-brand-gold/70 shadow-lg shadow-brand-ink/25 disabled:opacity-70 transition-all cursor-pointer';

export function SubmitButton({ isSubmitting, label, lang }) {
  return (
    <button type="submit" disabled={isSubmitting} className={BTN_BRAND}>
      {isSubmitting ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>{FORM_COMMON.submitting[lang]}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </button>
  );
}

/** Ссылка на Google Форму — только если URL задан в конфиге. */
export function GoogleFormLink({ url, lang }) {
  if (!url) return null;
  return (
    <div className="pt-1 text-center">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-brand-azure transition-colors"
      >
        <span>{FORM_COMMON.openGoogleForm[lang]}</span>
        <ExternalLink className="w-3 h-3" aria-hidden="true" />
      </a>
    </div>
  );
}

/** Альтернативные каналы связи (только заполненные в CONFIG). */
export function DirectContacts({ lang, whatsappText = '', mailSubject = '', mailBody = '' }) {
  const wa = whatsappLink(whatsappText);
  const email = CONFIG.CONTACTS.email;
  const ig = CONFIG.SOCIALS.instagram;
  const linkClass =
    'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-brand-azure/25 text-brand-azure hover:bg-brand-sand/40 hover:text-brand-ink text-sm font-bold transition-colors';
  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          {FORM_COMMON.writeWhatsapp[lang]}
        </a>
      )}
      {email && (
        <a
          href={`mailto:${email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`}
          className={linkClass}
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          {FORM_COMMON.writeEmail[lang]}
        </a>
      )}
      {ig && (
        <a href={ig} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <Instagram className="w-4 h-4" aria-hidden="true" />
          {FORM_COMMON.writeInstagram[lang]}
        </a>
      )}
    </div>
  );
}

/** Отправка в Google Форму (no-cors). Возвращает false, если форма не подключена. */
export async function submitToGoogleForm(actionUrl, entries, values) {
  const configured = Boolean(actionUrl) && Object.keys(values).every((key) => entries[key]);
  if (!configured) return false;
  const params = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => params.append(entries[key], value));
  await fetch(actionUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
    body: params.toString(),
  });
  return true;
}

/** Фокус на первое поле с ошибкой. */
export function focusFirstError(formEl) {
  const el = formEl?.querySelector('[aria-invalid="true"]');
  if (el) el.focus();
}

export function useFormIds(prefix) {
  const uid = useId().replace(/:/g, '');
  return (name) => `${prefix}-${uid}-${name}`;
}
