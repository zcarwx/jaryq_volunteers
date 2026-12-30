import { useRef } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { DEPARTMENTS_DATA, UI_TEXT } from '../../data/siteData';
import { ModalShell, ModalHeader, BTN_BRAND, useFormIds } from './formKit';

export function DepartmentModal({ department, lang, onClose, onApply }) {
  const fid = useFormIds('dept');
  const titleId = fid('title');
  // Держим последний отдел, чтобы содержимое не пропадало во время анимации закрытия.
  const lastDept = useRef(department);
  if (department) lastDept.current = department;
  const dept = lastDept.current;

  return (
    <ModalShell isOpen={Boolean(department)} onClose={onClose} titleId={titleId} lang={lang} maxWidth="max-w-lg">
      {dept && (
        <div className="p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-brand-sand text-brand-ink mb-3">
            <Sparkles className="w-3 h-3 text-brand-azure" aria-hidden="true" />
            ZHARYQ
          </span>
          <ModalHeader titleId={titleId} title={dept.title[lang]} />

          <p className="-mt-2 text-sm sm:text-base text-slate-600 leading-relaxed mb-6">{dept.fullDesc[lang]}</p>

          <div className="space-y-3 mb-7">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{UI_TEXT.departmentTasks[lang]}</p>
            <ul className="space-y-3">
              {dept.tasks[lang].map((task) => (
                <li key={task} className="flex items-start gap-3 p-3 rounded-2xl bg-brand-cloud/70 border border-brand-azure/10">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-brand-gold/30 border border-brand-gold flex items-center justify-center text-brand-azure shrink-0">
                    <Check className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-slate-700 leading-snug">{task}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => {
              const dir = dept.directionValue;
              onClose();
              onApply(dir);
            }}
            className={BTN_BRAND}
          >
            <span>{DEPARTMENTS_DATA.applyButton[lang]}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </ModalShell>
  );
}
