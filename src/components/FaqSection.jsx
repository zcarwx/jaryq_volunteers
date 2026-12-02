import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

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
        ru: 'Участие в ZHARYQ возможно строго с 15 лет. Если тебе ещё нет 15 — будем рады видеть тебя, как только исполнится!',
        kz: 'ZHARYQ-қа қатысу тек 15 жастан бастап мүмкін. Әлі 15-ке толмасаң — толған кезде сені күтеміз!',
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
        ru: 'Заполни короткую анкету на сайте — это займёт не больше 3 минут. Координатор свяжется с тобой в Telegram или по телефону, расскажет о ближайших проектах и поможет выбрать направление.',
        kz: 'Сайттағы қысқа анкетаны толтыр — 3 минуттан аспайды. Үйлестіруші Telegram немесе телефон арқылы хабарласып, жақын жобалар туралы айтып, бағыт таңдауға көмектеседі.',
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
        isOpen ? 'bg-sky-50/60 border-sky-200' : 'bg-white border-sky-100 hover:border-sky-200'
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
          <span className="font-display text-base sm:text-lg font-bold text-slate-900">
            {item.q[lang]}
          </span>
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
              isOpen ? 'bg-sky-500 text-white rotate-180' : 'bg-sky-50 border border-sky-200 text-sky-600'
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
    <section id="faq" className="relative py-20 sm:py-28 bg-white border-t border-sky-100 scroll-mt-20">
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
