import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { CONFIG, FORM_COMMON, PARTNER_MODAL_TEXT } from '../../data/siteData';
import {
  ModalShell,
  ModalHeader,
  Field,
  ConsentCheckbox,
  SubmitButton,
  GoogleFormLink,
  DirectContacts,
  submitToGoogleForm,
  focusFirstError,
  useFormIds,
} from './formKit';
import { ResultScreen, isValidPhone } from './ApplicationModal';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { organization: '', contactPerson: '', contact: '', proposal: '', consent: false };

/** Отдельная форма для партнёров и организаторов событий (без возраста и волонтёрских формулировок). */
export function PartnerModal({ isOpen, lang, onClose, onOpenPrivacy }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('form');
  const formRef = useRef(null);
  const fid = useFormIds('partner');
  const titleId = fid('title');
  const T = PARTNER_MODAL_TEXT;

  useEffect(() => {
    if (isOpen) {
      setStatus('form');
      setErrors({});
    }
  }, [isOpen]);

  const set = (key) => (value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!values.organization.trim()) e.organization = T.errors.organizationRequired[lang];
    if (!values.contactPerson.trim()) e.contactPerson = T.errors.contactPersonRequired[lang];
    const c = values.contact.trim();
    if (!(EMAIL_RE.test(c) || isValidPhone(c))) e.contact = T.errors.contactInvalid[lang];
    if (values.proposal.trim().length < 20) e.proposal = T.errors.proposalRequired[lang];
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
    try {
      const sent = await submitToGoogleForm(CONFIG.PARTNER_FORM.actionUrl, CONFIG.PARTNER_FORM.entries, {
        organization: values.organization.trim(),
        contactPerson: values.contactPerson.trim(),
        contact: values.contact.trim(),
        proposal: values.proposal.trim(),
        consent: 'Да',
      });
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

  const summary = [
    `${T.fields.organization.label[lang]}: ${values.organization}`,
    `${T.fields.contactPerson.label[lang]}: ${values.contactPerson}`,
    `${T.fields.contact.label[lang]}: ${values.contact}`,
    '',
    values.proposal,
  ].join('\n');

  return (
    <ModalShell isOpen={isOpen} onClose={resetAndClose} titleId={titleId} lang={lang}>
      <div className="p-6 sm:p-8">
        <ModalHeader titleId={titleId} title={T.title[lang]} subtitle={T.subtitle[lang]} />

        {status === 'success' && (
          <ResultScreen
            icon={<CheckCircle2 className="w-8 h-8" />}
            title={T.successTitle[lang]}
            desc={T.successDesc[lang]}
            lang={lang}
            onClose={resetAndClose}
          />
        )}

        {(status === 'notConnected' || status === 'error') && (
          <ResultScreen
            icon={<Info className="w-8 h-8" />}
            title={status === 'error' ? FORM_COMMON.sendError[lang] : FORM_COMMON.notConnectedTitle[lang]}
            desc={status === 'error' ? '' : FORM_COMMON.notConnectedDesc[lang]}
            lang={lang}
            onClose={resetAndClose}
          >
            <DirectContacts
              lang={lang}
              whatsappText={`${T.emailSubject[lang]}\n${summary}`}
              mailSubject={T.emailSubject[lang]}
              mailBody={summary}
            />
            <GoogleFormLink url={CONFIG.PARTNER_FORM.viewUrl} lang={lang} />
          </ResultScreen>
        )}

        {status === 'form' && (
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
            <Field id={fid('org')} label={T.fields.organization.label[lang]} required error={errors.organization} lang={lang}>
              {(p) => (
                <input
                  {...p}
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  value={values.organization}
                  onChange={(e) => set('organization')(e.target.value)}
                  placeholder={T.fields.organization.placeholder[lang]}
                />
              )}
            </Field>

            <Field id={fid('person')} label={T.fields.contactPerson.label[lang]} required error={errors.contactPerson} lang={lang}>
              {(p) => (
                <input
                  {...p}
                  name="contactPerson"
                  type="text"
                  autoComplete="name"
                  value={values.contactPerson}
                  onChange={(e) => set('contactPerson')(e.target.value)}
                  placeholder={T.fields.contactPerson.placeholder[lang]}
                />
              )}
            </Field>

            <Field id={fid('contact')} label={T.fields.contact.label[lang]} required error={errors.contact} lang={lang}>
              {(p) => (
                <input
                  {...p}
                  name="contact"
                  type="text"
                  inputMode="email"
                  autoComplete="email"
                  value={values.contact}
                  onChange={(e) => set('contact')(e.target.value)}
                  placeholder={T.fields.contact.placeholder[lang]}
                />
              )}
            </Field>

            <Field id={fid('proposal')} label={T.fields.proposal.label[lang]} required error={errors.proposal} lang={lang}>
              {(p) => (
                <textarea
                  {...p}
                  name="proposal"
                  rows="4"
                  minLength={20}
                  maxLength={2000}
                  value={values.proposal}
                  onChange={(e) => set('proposal')(e.target.value)}
                  placeholder={T.fields.proposal.placeholder[lang]}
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
            />

            <SubmitButton isSubmitting={isSubmitting} label={T.submit[lang]} lang={lang} />
            <GoogleFormLink url={CONFIG.PARTNER_FORM.viewUrl} lang={lang} />
          </form>
        )}
      </div>
    </ModalShell>
  );
}
