import { AlertTriangle } from 'lucide-react';
import { PRIVACY_DATA } from '../../data/siteData';
import { ModalShell, ModalHeader, useFormIds } from './formKit';

/** «Политика конфиденциальности / Құпиялылық саясаты» — открывается поверх форм (z-60). */
export function PrivacyModal({ isOpen, lang, onClose }) {
  const fid = useFormIds('privacy');
  const titleId = fid('title');

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} titleId={titleId} lang={lang} maxWidth="max-w-2xl" z="z-[60]">
      <div className="p-6 sm:p-8">
        <ModalHeader titleId={titleId} title={PRIVACY_DATA.title[lang]} subtitle={PRIVACY_DATA.updated[lang]} />

        <div className="mb-6 flex items-start gap-2.5 p-3.5 rounded-xl bg-brand-sand/40 border border-brand-gold/60 text-xs sm:text-sm text-brand-ink leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-brand-azure shrink-0 mt-0.5" aria-hidden="true" />
          <span>{PRIVACY_DATA.draftNotice[lang]}</span>
        </div>

        <div className="space-y-5">
          {PRIVACY_DATA.sections.map((section) => (
            <section key={section.title.ru}>
              <h3 className="font-display text-base font-bold text-brand-ink mb-1.5">{section.title[lang]}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{section.text[lang]}</p>
            </section>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}
