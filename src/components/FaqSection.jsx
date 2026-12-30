import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { CONFIG } from '../data/siteData';

const MIN_AGE = CONFIG.MIN_AGE;

const FAQ_DATA = {
  eyebrow: { ru: 'Вопросы и ответы', kz: 'Сұрақ-жауап' },
  title: { ru: 'Частые вопросы новичков', kz: 'Жаңа еріктілердің жиі қоятын сұрақтары' },
  subtitle: {
    ru: 'Собрали ответы на то, что чаще всего спрашивают перед вступлением в команду.',
    kz: 'Командаға қосылар алдында жиі қойылатын сұрақтарға жауаптар.',
  },
  items: [
    {
      q: { ru: 'С какого возраста можно стать волонтёром?', kz: 'Ерікті болуға неше жастан болады?' },
      a: {
        ru: `Участие в ZHARYQ возможно с ${MIN_AGE} лет. Если тебе ещё нет ${MIN_AGE} — будем рады видеть тебя, как только исполнится! До 18 лет анкету лучше заполнить вместе с родителем.`,
        kz: `ZHARYQ-қа қатысу ${MIN_AGE} жастан бастап мүмкін. Әлі ${MIN_AGE}-ке толмасаң — толған кезде сені күтеміз! 18 жасқа дейін анкетаны ата-анаңмен бірге толтырған дұрыс.`,
      },
    },
    {
      q: {
        ru: 'Выдаёте ли вы волонтёрские часы и сертификаты?',
        kz: 'Еріктілік сағаттары мен сертификаттар беріледі ме?',
      },
      a: {
        ru: 'Да. Мы ведём официальный учёт часов на всех мероприятиях и проектах сообщества. Подтверждение часов и сертификат можно получить у координатора — они пригодятся для учёбы и поступления.',
        kz: 'Иә. Барлық іс-шаралар мен жобаларда сағаттар ресми түрде есепке алынады. Сағаттарды растау мен сертификатты үйлестірушіден алуға болады — бұл оқу мен түсу үшін пайдалы.',
      },
    },
    {
      q: { ru: 'Сколько времени нужно уделять в неделю?', kz: 'Аптасына қанша уақыт бөлу керек?' },
      a: {
        ru: 'Жёсткого графика нет: ты сам выбираешь мероприятия, на которые можешь прийти. Кто-то участвует пару раз в месяц, кто-то — каждую неделю. Учёба всегда в приоритете.',
        kz: 'Қатаң кесте жоқ: қай іс-шараға келе алатыныңды өзің таңдайсың. Біреулер айына бірнеше рет, біреулер апта сайын қатысады. Оқу әрқашан бірінші орында.',
      },
    },
    {
      q: { ru: 'Как проходит отбор?', kz: 'Іріктеу қалай өтеді?' },
      a: {
        ru: 'Заполни короткую анкету на сайте — это займёт не больше 3 минут. Координатор напишет тебе в WhatsApp на номер из анкеты, расскажет о ближайших проектах и поможет выбрать направление.',
        kz: 'Сайттағы қысқа анкетаны толтыр — 3 минуттан аспайды. Үйлестіруші анкетадағы нөміріңе WhatsApp арқылы жазып, жақын жобалар туралы айтып, бағыт таңдауға көмектеседі.',
      },
    },
    {
      q: { ru: 'Нужен ли опыт волонтёрства?', kz: 'Еріктілік тәжірибесі қажет пе?' },
      a: {
        ru: 'Нет. Мы рады новичкам: перед мероприятиями проводим инструктаж, а опытные участники и координаторы всегда помогут разобраться.',
        kz: 'Жоқ. Жаңадан келгендерге қуаныштымыз: іс-шаралар алдында нұсқаулық өткіземіз, ал тәжірибелі қатысушылар мен үйлестірушілер әрқашан көмектеседі.',
      },
    },
    {
      q: { ru: 'Нужно ли что-то платить?', kz: 'Бірдеңе төлеу керек пе?' },
      a: {
        ru: 'Нет, участие в ZHARYQ полностью бесплатное. Никаких взносов и вложений — только твоё время и желание помогать.',
        kz: 'Жоқ, ZHARYQ-қа қатысу толығымен тегін. Ешқандай жарна мен салым жоқ — тек сенің уақытың мен көмектесуге деген ниетің.',
      },
    },
  ],
};

function FaqItem({ item, lang, isOpen, onToggle, id }) {
  return (
    <div
      className={`rounded-2xl border transition-colors ${
        isOpen ? 'bg-brand-cloud/70 border-brand-azure/25' : 'bg-white border-brand-azure/15 hover:border-brand-azure/30'
      }`}
    >
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
        >
          <span className="font-display text-base sm:text-lg font-bold text-brand-ink">
            {item.q[lang]}
          </span>
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
              isOpen ? 'bg-brand-azure text-white rotate-180' : 'bg-brand-sand/50 border border-brand-gold/60 text-brand-azure'
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {item.a[lang]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqSection({ lang }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-20 sm:py-28 bg-white border-t border-brand-azure/10 scroll-mt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={FAQ_DATA.eyebrow[lang]}
          title={FAQ_DATA.title[lang]}
          subtitle={FAQ_DATA.subtitle[lang]}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-3"
        >
          {FAQ_DATA.items.map((item, i) => (
            <FaqItem
              key={item.q.ru}
              id={`faq-${i}`}
              item={item}
              lang={lang}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
