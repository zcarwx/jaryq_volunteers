import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  ImagePlus,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Settings,
  Trash2,
} from 'lucide-react';
import { NEWS_DATA } from '../../data/siteData';
import { supabase, TELEGRAM_BOT_USERNAME, formatDate, getBotDeepLink, localized } from '../../lib/supabase';
import { BrandMark } from '../BrandMark';
import { NewsCard } from '../NewsSection';
import { BRAND_CARD, BADGE_SAND, BTN_PRIMARY, BTN_SECONDARY } from '../SectionHeader';
import { Field, INPUT_CLASS, inputBorder, useFormIds } from '../modals/formKit';

const T = {
  title: { ru: 'Админка ZHARYQ', kz: 'ZHARYQ админкасы' },
  back: { ru: 'На главную', kz: 'Басты бетке' },
  signOut: { ru: 'Выйти', kz: 'Шығу' },
  loading: { ru: 'Загружаем...', kz: 'Жүктелуде...' },
  setupTitle: { ru: 'Supabase ещё не подключён', kz: 'Supabase әлі қосылмаған' },
  setupDesc: {
    ru: 'Чтобы админка заработала, добавь в файл .env эти переменные и пересобери сайт:',
    kz: 'Админка жұмыс істеуі үшін .env файлына мына айнымалыларды қосып, сайтты қайта жина:',
  },
  setupHint: {
    ru: 'Значения лежат в Supabase: Project Settings → API. Нужен именно публичный anon-ключ.',
    kz: 'Мәндері Supabase-те: Project Settings → API. Дәл жария anon кілті керек.',
  },
  loginTitle: { ru: 'Вход для модераторов', kz: 'Модераторларға кіру' },
  email: { ru: 'Email', kz: 'Email' },
  password: { ru: 'Пароль', kz: 'Құпиясөз' },
  signIn: { ru: 'Войти', kz: 'Кіру' },
  badCredentials: { ru: 'Неверный email или пароль.', kz: 'Email немесе құпиясөз қате.' },
  tabNews: { ru: 'Новости', kz: 'Жаңалықтар' },
  tabProjects: { ru: 'Открытые проекты', kz: 'Ашық жобалар' },
  addNews: { ru: 'Новая новость', kz: 'Жаңа жаңалық' },
  addProject: { ru: 'Новый проект', kz: 'Жаңа жоба' },
  editNews: { ru: 'Редактирование новости', kz: 'Жаңалықты өңдеу' },
  editProject: { ru: 'Редактирование проекта', kz: 'Жобаны өңдеу' },
  noNews: { ru: 'Новостей пока нет. Создай первую.', kz: 'Әзірге жаңалық жоқ. Біріншісін жаса.' },
  noProjects: { ru: 'Проектов пока нет. Создай первый.', kz: 'Әзірге жоба жоқ. Біріншісін жаса.' },
  untitled: { ru: 'Без названия', kz: 'Атаусыз' },
  edit: { ru: 'Изменить', kz: 'Өзгерту' },
  remove: { ru: 'Удалить', kz: 'Жою' },
  confirmRemove: { ru: 'Удалить новость без возможности восстановления?', kz: 'Жаңалық біржола жойылсын ба?' },
  confirmLeave: { ru: 'Есть несохранённые изменения. Закрыть без сохранения?', kz: 'Сақталмаған өзгерістер бар. Сақтамай жабу керек пе?' },
  save: { ru: 'Сохранить', kz: 'Сақтау' },
  cancel: { ru: 'Закрыть', kz: 'Жабу' },
  contentLang: { ru: 'Язык текста', kz: 'Мәтін тілі' },
  langIncomplete: { ru: 'заполнено не всё', kz: 'толық толтырылмаған' },
  missingLangs: {
    ru: 'Заполнены не все поля. Пустые поля посетители увидят на другом языке:',
    kz: 'Барлық өріс толтырылмаған. Бос өрістер келушілерге басқа тілде көрсетіледі:',
  },
  fieldTitle: { ru: 'Заголовок', kz: 'Тақырып' },
  fieldSummary: { ru: 'Кратко (для карточки)', kz: 'Қысқаша (карточкаға)' },
  fieldBody: { ru: 'Полный текст', kz: 'Толық мәтін' },
  category: { ru: 'Категория', kz: 'Санат' },
  status: { ru: 'Статус', kz: 'Мәртебе' },
  draft: { ru: 'Черновик', kz: 'Жоба нұсқа' },
  published: { ru: 'Опубликовано', kz: 'Жарияланған' },
  open: { ru: 'Набор открыт', kz: 'Қабылдау ашық' },
  closed: { ru: 'Набор закрыт', kz: 'Қабылдау жабық' },
  preview: { ru: 'Предпросмотр карточки', kz: 'Карточканы алдын ала көру' },
  cover: { ru: 'Обложка', kz: 'Мұқаба' },
  coverUpload: { ru: 'Загрузить файл', kz: 'Файл жүктеу' },
  coverUrl: { ru: 'или вставь ссылку https://...', kz: 'немесе https://... сілтемесін қой' },
  coverRemove: { ru: 'Убрать обложку', kz: 'Мұқабаны алып тастау' },
  coverInvalid: { ru: 'Нужна картинка JPG, PNG, WebP или GIF до 5 МБ.', kz: '5 МБ-қа дейінгі JPG, PNG, WebP немесе GIF сурет керек.' },
  titleRequired: { ru: 'Заполни заголовок хотя бы на одном языке.', kz: 'Тақырыпты кемінде бір тілде толтыр.' },
  nameRu: { ru: 'Название (RU)', kz: 'Атауы (RU)' },
  nameKz: { ru: 'Название (KZ)', kz: 'Атауы (KZ)' },
  eventDate: { ru: 'Дата и время (Алматы)', kz: 'Күні мен уақыты (Алматы)' },
  location: { ru: 'Место', kz: 'Өтетін орны' },
  spotsLimit: { ru: 'Лимит мест (пусто — без лимита)', kz: 'Орын лимиті (бос — шектеусіз)' },
  spotsInvalid: { ru: 'Укажи целое число от 1.', kz: '1-ден басталатын бүтін сан жаз.' },
  spots: { ru: 'мест', kz: 'орын' },
  copyLink: { ru: 'Скопировать ссылку для канала', kz: 'Арнаға арналған сілтемені көшіру' },
  copied: { ru: 'Скопировано', kz: 'Көшірілді' },
  copyManual: { ru: 'Скопируй ссылку вручную:', kz: 'Сілтемені қолмен көшір:' },
  noBot: { ru: 'Ссылка появится, когда в .env задан VITE_TELEGRAM_BOT_USERNAME.', kz: 'Сілтеме .env файлында VITE_TELEGRAM_BOT_USERNAME берілгенде пайда болады.' },
  requestError: { ru: 'Не получилось:', kz: 'Орындалмады:' },
  noAccess: { ru: 'нет прав на это действие или запись уже удалена', kz: 'бұл әрекетке құқық жоқ немесе жазба жойылған' },
};

const CONTENT_LANGS = ['ru', 'kz'];
const NEWS_TEXT_FIELDS = ['title', 'summary', 'body'];
const EMPTY_NEWS = {
  title_ru: '',
  title_kz: '',
  summary_ru: '',
  summary_kz: '',
  body_ru: '',
  body_kz: '',
  category: 'news',
  cover_url: '',
  status: 'draft',
  published_at: null,
};
const EMPTY_PROJECT = {
  title_ru: '',
  title_kz: '',
  event_date: '',
  location: '',
  spots_limit: '',
  status: 'open',
  cover_url: '',
};
const IMAGE_EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

/** Берёт из строки БД только поля формы; null превращает в пустую строку. */
function toForm(empty, row) {
  return Object.fromEntries(Object.keys(empty).map((key) => [key, row?.[key] ?? empty[key]]));
}

/* datetime-local ↔ ISO: модератор всегда вводит время Алматы (UTC+5). */
const ALMATY_OFFSET_MS = 5 * 60 * 60 * 1000;
function isoToInput(iso) {
  const time = iso ? Date.parse(iso) : NaN;
  return Number.isNaN(time) ? '' : new Date(time + ALMATY_OFFSET_MS).toISOString().slice(0, 16);
}
function inputToIso(value) {
  return value ? new Date(`${value}+05:00`).toISOString() : null;
}

function errorText(error, lang) {
  // PGRST116: запрос не вернул строк — RLS не пустила или записи уже нет.
  const detail = error.code === 'PGRST116' ? T.noAccess[lang] : error.message;
  return `${T.requestError[lang]} ${detail}`;
}

/* ── Общие элементы ──────────────────────────────────────────────────────── */

function ErrorNote({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-700">
      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
      <span className="min-w-0 break-words">{children}</span>
    </p>
  );
}

function LoadingNote({ lang }) {
  return (
    <p role="status" className="flex items-center justify-center gap-2 py-12 text-sm text-slate-600">
      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
      {T.loading[lang]}
    </p>
  );
}

function SegmentButton({ isActive, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
        isActive ? 'bg-brand-azure text-white shadow-sm' : 'text-brand-azure hover:bg-brand-sand/40'
      }`}
    >
      {children}
    </button>
  );
}

function Segments({ label, children }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-white border border-brand-azure/20">
      {children}
    </div>
  );
}

function StatusBadge({ isLive, children }) {
  return (
    <span
      className={
        isLive
          ? `${BADGE_SAND} px-2.5 py-0.5 text-[11px]`
          : 'inline-flex rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600'
      }
    >
      {children}
    </span>
  );
}

function Thumb({ url }) {
  return (
    <div className="w-20 h-14 rounded-xl overflow-hidden bg-brand-cloud border border-brand-azure/10 shrink-0">
      {url && <img src={url} alt="" loading="lazy" className="w-full h-full object-cover" />}
    </div>
  );
}

function useRows(table, orderBy) {
  const [state, setState] = useState({ rows: [], isLoading: true, error: null });

  const reload = useCallback(async () => {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .order(orderBy, { ascending: false, nullsFirst: true });
    setState((prev) => ({ rows: data || prev.rows, isLoading: false, error }));
  }, [table, orderBy]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { ...state, reload };
}

/** Создаёт или обновляет строку. `.single()` превращает «0 строк из-за RLS» в ошибку. */
async function saveRow(table, id, row) {
  const query = id ? supabase.from(table).update(row).eq('id', id) : supabase.from(table).insert(row);
  const { error } = await query.select('id').single();
  if (error) throw error;
}

/** Обложка: загрузка в bucket `media` или ссылка. */
function CoverField({ id, folder, value, onChange, onUploadingChange, lang }) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const upload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = ''; // чтобы можно было выбрать тот же файл повторно
    if (!file) return;
    const ext = IMAGE_EXT[file.type];
    if (!ext || file.size > MAX_IMAGE_BYTES) {
      setError(T.coverInvalid[lang]);
      return;
    }
    setError('');
    setIsUploading(true);
    onUploadingChange(true);
    const bucket = supabase.storage.from('media');
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error: uploadError } = await bucket.upload(path, file, { contentType: file.type });
    if (uploadError) setError(errorText(uploadError, lang));
    else onChange(bucket.getPublicUrl(path).data.publicUrl);
    setIsUploading(false);
    onUploadingChange(false);
  };

  return (
    <div className="space-y-3">
      <Field id={id} label={T.cover[lang]} error={error} lang={lang}>
        {(p) => (
          <input {...p} type="url" value={value} onChange={(e) => onChange(e.target.value.trim())} placeholder={T.coverUrl[lang]} />
        )}
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        {value && <Thumb url={value} />}
        <label
          className={`${BTN_SECONDARY} px-4 py-2.5 text-sm focus-within:ring-2 focus-within:ring-brand-gold ${
            isUploading ? 'opacity-60 pointer-events-none' : ''
          }`}
        >
          {isUploading ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <ImagePlus className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{isUploading ? T.loading[lang] : T.coverUpload[lang]}</span>
          <input type="file" accept={Object.keys(IMAGE_EXT).join(',')} onChange={upload} disabled={isUploading} className="sr-only" />
        </label>
        {value && !isUploading && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-sm font-semibold text-slate-600 hover:text-rose-600 underline underline-offset-2 cursor-pointer"
          >
            {T.coverRemove[lang]}
          </button>
        )}
      </div>
    </div>
  );
}

function EditorActions({ isSaving, isUploading, onClose, lang }) {
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      <button type="submit" disabled={isSaving || isUploading} className={`${BTN_PRIMARY} px-6 py-3 text-sm disabled:opacity-60`}>
        {isSaving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
        {T.save[lang]}
      </button>
      <button type="button" onClick={onClose} className={`${BTN_SECONDARY} px-6 py-3 text-sm`}>
        {T.cancel[lang]}
      </button>
    </div>
  );
}

/** Состояние формы редактора: значения, сохранение, защита несохранённых правок. */
function useEditor(initial, { lang, onSaved, onClose }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const initialRef = useRef(initial);

  const set = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const save = async (table, id, row) => {
    setError('');
    setIsSaving(true);
    try {
      await saveRow(table, id, row);
      onSaved();
    } catch (e) {
      setError(errorText(e, lang));
      setIsSaving(false);
    }
  };

  const close = () => {
    const isDirty = Object.keys(form).some((key) => form[key] !== initialRef.current[key]);
    if (!isDirty || window.confirm(T.confirmLeave[lang])) onClose();
  };

  return { form, set, error, setError, isSaving, isUploading, setIsUploading, save, close };
}

/* ── Новости ─────────────────────────────────────────────────────────────── */

function NewsEditor({ item, lang, onSaved, onClose }) {
  const editor = useEditor(toForm(EMPTY_NEWS, item), { lang, onSaved, onClose });
  const { form, set } = editor;
  const [contentLang, setContentLang] = useState(lang);
  const fid = useFormIds('news-editor');

  const isIncomplete = (code) => NEWS_TEXT_FIELDS.some((field) => !form[`${field}_${code}`].trim());
  const missing = CONTENT_LANGS.filter(isIncomplete);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title_ru.trim() && !form.title_kz.trim()) {
      editor.setError(T.titleRequired[lang]);
      return;
    }
    const row = { ...form, cover_url: form.cover_url || null };
    CONTENT_LANGS.forEach((code) =>
      NEWS_TEXT_FIELDS.forEach((field) => {
        row[`${field}_${code}`] = form[`${field}_${code}`].trim();
      }),
    );
    // Дата ставится при первой публикации и дальше не меняется.
    if (row.status === 'published' && !row.published_at) row.published_at = new Date().toISOString();
    editor.save('news', item?.id, row);
  };

  const key = (field) => `${field}_${contentLang}`;
  const textLang = contentLang === 'kz' ? 'kk' : 'ru';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-6 lg:gap-8 items-start">
      <form onSubmit={handleSubmit} noValidate className="rounded-2xl bg-white border border-brand-azure/15 p-5 sm:p-7 space-y-5">
        <h2 className="font-display text-xl font-extrabold text-brand-ink">{item ? T.editNews[lang] : T.addNews[lang]}</h2>

        <div>
          <Segments label={T.contentLang[lang]}>
            {CONTENT_LANGS.map((code) => (
              <SegmentButton key={code} isActive={contentLang === code} onClick={() => setContentLang(code)}>
                {code.toUpperCase()}
                {isIncomplete(code) && (
                  <>
                    <span className="w-2 h-2 rounded-full bg-amber-500 ring-2 ring-white" aria-hidden="true" />
                    <span className="sr-only">({T.langIncomplete[lang]})</span>
                  </>
                )}
              </SegmentButton>
            ))}
          </Segments>
          {missing.length > 0 && (
            <p className="mt-2 text-xs text-slate-600">
              {T.missingLangs[lang]} <span className="font-bold">{missing.join(', ').toUpperCase()}</span>
            </p>
          )}
        </div>

        <Field id={fid('title')} label={`${T.fieldTitle[lang]} (${contentLang.toUpperCase()})`} lang={lang}>
          {(p) => <input {...p} type="text" lang={textLang} value={form[key('title')]} onChange={(e) => set(key('title'))(e.target.value)} />}
        </Field>
        <Field id={fid('summary')} label={`${T.fieldSummary[lang]} (${contentLang.toUpperCase()})`} lang={lang}>
          {(p) => (
            <textarea {...p} rows="3" lang={textLang} value={form[key('summary')]} onChange={(e) => set(key('summary'))(e.target.value)} />
          )}
        </Field>
        <Field id={fid('body')} label={`${T.fieldBody[lang]} (${contentLang.toUpperCase()})`} lang={lang}>
          {(p) => <textarea {...p} rows="10" lang={textLang} value={form[key('body')]} onChange={(e) => set(key('body'))(e.target.value)} />}
        </Field>

        <CoverField
          id={fid('cover')}
          folder="news"
          value={form.cover_url}
          onChange={set('cover_url')}
          onUploadingChange={editor.setIsUploading}
          lang={lang}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field id={fid('category')} label={T.category[lang]} lang={lang}>
            {(p) => (
              <select {...p} value={form.category} onChange={(e) => set('category')(e.target.value)}>
                {NEWS_DATA.categories
                  .filter((c) => c.id !== 'all')
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label[lang]}
                    </option>
                  ))}
              </select>
            )}
          </Field>
          <Field id={fid('status')} label={T.status[lang]} lang={lang}>
            {(p) => (
              <select {...p} value={form.status} onChange={(e) => set('status')(e.target.value)}>
                <option value="draft">{T.draft[lang]}</option>
                <option value="published">{T.published[lang]}</option>
              </select>
            )}
          </Field>
        </div>

        <ErrorNote>{editor.error}</ErrorNote>
        <EditorActions isSaving={editor.isSaving} isUploading={editor.isUploading} onClose={editor.close} lang={lang} />
      </form>

      <aside className="lg:sticky lg:top-24">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-ink/80">
          {T.preview[lang]} · {contentLang.toUpperCase()}
        </p>
        <NewsCard
          item={{
            ...form,
            title_ru: form.title_ru || (form.title_kz ? '' : T.untitled.ru),
            title_kz: form.title_kz || (form.title_ru ? '' : T.untitled.kz),
            published_at: form.published_at || new Date().toISOString(),
          }}
          lang={contentLang}
        />
      </aside>
    </div>
  );
}

function NewsTab({ lang }) {
  const { rows, isLoading, error, reload } = useRows('news', 'published_at');
  const [editing, setEditing] = useState(null); // null | 'new' | строка таблицы
  const [actionError, setActionError] = useState('');

  const remove = async (item) => {
    if (!window.confirm(T.confirmRemove[lang])) return;
    setActionError('');
    const { error: removeError } = await supabase.from('news').delete().eq('id', item.id).select('id').single();
    if (removeError) setActionError(errorText(removeError, lang));
    reload();
  };

  if (editing) {
    return (
      <NewsEditor
        item={editing === 'new' ? null : editing}
        lang={lang}
        onClose={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          reload();
        }}
      />
    );
  }

  return (
    <ListLayout
      lang={lang}
      title={T.tabNews[lang]}
      addLabel={T.addNews[lang]}
      onAdd={() => setEditing('new')}
      isLoading={isLoading}
      error={actionError || (error && errorText(error, lang))}
      emptyText={rows.length === 0 && !error ? T.noNews[lang] : ''}
    >
      {rows.map((item) => (
        <li key={item.id} className={`${BRAND_CARD} p-4 flex flex-wrap items-center gap-4`}>
          <Thumb url={item.cover_url} />
          <div className="flex-1 min-w-[180px]">
            <p className="font-display font-bold text-brand-ink break-words">{localized(item, 'title', lang) || T.untitled[lang]}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <StatusBadge isLive={item.status === 'published'}>
                {item.status === 'published' ? T.published[lang] : T.draft[lang]}
              </StatusBadge>
              <span>{NEWS_DATA.categories.find((c) => c.id === item.category)?.label[lang]}</span>
              <span>{formatDate(item.published_at, lang)}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setEditing(item)} className={`${BTN_SECONDARY} px-4 py-2.5 text-sm`}>
              <Pencil className="w-4 h-4" aria-hidden="true" />
              {T.edit[lang]}
            </button>
            <button
              type="button"
              onClick={() => remove(item)}
              aria-label={`${T.remove[lang]}: ${localized(item, 'title', lang)}`}
              className="inline-flex items-center justify-center px-3 py-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </li>
      ))}
    </ListLayout>
  );
}

/* ── Открытые проекты ────────────────────────────────────────────────────── */

function ProjectEditor({ item, lang, onSaved, onClose }) {
  const initial = toForm(EMPTY_PROJECT, item);
  initial.event_date = isoToInput(initial.event_date);
  initial.spots_limit = String(initial.spots_limit);
  const editor = useEditor(initial, { lang, onSaved, onClose });
  const { form, set } = editor;
  const [spotsError, setSpotsError] = useState('');
  const fid = useFormIds('project-editor');

  const handleSubmit = (event) => {
    event.preventDefault();
    const limit = form.spots_limit.trim();
    const isLimitValid = !limit || (Number.isInteger(Number(limit)) && Number(limit) >= 1);
    setSpotsError(isLimitValid ? '' : T.spotsInvalid[lang]);
    if (!form.title_ru.trim() && !form.title_kz.trim()) {
      editor.setError(T.titleRequired[lang]);
      return;
    }
    editor.setError('');
    if (!isLimitValid) return;
    // spots_taken не отправляем: этот счётчик ведёт бот.
    editor.save('projects', item?.id, {
      title_ru: form.title_ru.trim(),
      title_kz: form.title_kz.trim(),
      event_date: inputToIso(form.event_date),
      location: form.location.trim(),
      spots_limit: limit ? Number(limit) : null,
      status: form.status,
      cover_url: form.cover_url || null,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-3xl rounded-2xl bg-white border border-brand-azure/15 p-5 sm:p-7 space-y-5">
      <h2 className="font-display text-xl font-extrabold text-brand-ink">{item ? T.editProject[lang] : T.addProject[lang]}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field id={fid('title-ru')} label={T.nameRu[lang]} lang={lang}>
          {(p) => <input {...p} type="text" lang="ru" value={form.title_ru} onChange={(e) => set('title_ru')(e.target.value)} />}
        </Field>
        <Field id={fid('title-kz')} label={T.nameKz[lang]} lang={lang}>
          {(p) => <input {...p} type="text" lang="kk" value={form.title_kz} onChange={(e) => set('title_kz')(e.target.value)} />}
        </Field>
        <Field id={fid('date')} label={T.eventDate[lang]} lang={lang}>
          {(p) => <input {...p} type="datetime-local" value={form.event_date} onChange={(e) => set('event_date')(e.target.value)} />}
        </Field>
        <Field id={fid('location')} label={T.location[lang]} lang={lang}>
          {(p) => <input {...p} type="text" value={form.location} onChange={(e) => set('location')(e.target.value)} />}
        </Field>
        <Field id={fid('spots')} label={T.spotsLimit[lang]} error={spotsError} lang={lang}>
          {(p) => (
            <input
              {...p}
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              value={form.spots_limit}
              onChange={(e) => set('spots_limit')(e.target.value)}
            />
          )}
        </Field>
        <Field id={fid('status')} label={T.status[lang]} lang={lang}>
          {(p) => (
            <select {...p} value={form.status} onChange={(e) => set('status')(e.target.value)}>
              <option value="open">{T.open[lang]}</option>
              <option value="closed">{T.closed[lang]}</option>
            </select>
          )}
        </Field>
      </div>

      <CoverField
        id={fid('cover')}
        folder="projects"
        value={form.cover_url}
        onChange={set('cover_url')}
        onUploadingChange={editor.setIsUploading}
        lang={lang}
      />

      <ErrorNote>{editor.error}</ErrorNote>
      <EditorActions isSaving={editor.isSaving} isUploading={editor.isUploading} onClose={editor.close} lang={lang} />
    </form>
  );
}

function CopyLinkButton({ projectId, lang }) {
  const [isCopied, setIsCopied] = useState(false);
  const link = getBotDeepLink(`reg_${projectId}`);

  useEffect(() => {
    if (!isCopied) return undefined;
    const timer = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setIsCopied(true);
    } catch {
      window.prompt(T.copyManual[lang], link);
    }
  };

  const Icon = isCopied ? Check : Copy;
  return (
    <button type="button" onClick={copy} disabled={!link} className={`${BTN_SECONDARY} px-4 py-2.5 text-sm disabled:opacity-50`}>
      <Icon className="w-4 h-4" aria-hidden="true" />
      <span aria-live="polite">{isCopied ? T.copied[lang] : T.copyLink[lang]}</span>
    </button>
  );
}

function ProjectsTab({ lang }) {
  const { rows, isLoading, error, reload } = useRows('projects', 'event_date');
  const [editing, setEditing] = useState(null); // null | 'new' | строка таблицы

  if (editing) {
    return (
      <ProjectEditor
        item={editing === 'new' ? null : editing}
        lang={lang}
        onClose={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          reload();
        }}
      />
    );
  }

  return (
    <ListLayout
      lang={lang}
      title={T.tabProjects[lang]}
      addLabel={T.addProject[lang]}
      onAdd={() => setEditing('new')}
      isLoading={isLoading}
      error={error && errorText(error, lang)}
      emptyText={rows.length === 0 && !error ? T.noProjects[lang] : ''}
      note={!TELEGRAM_BOT_USERNAME && T.noBot[lang]}
    >
      {rows.map((item) => (
        <li key={item.id} className={`${BRAND_CARD} p-4 flex flex-wrap items-center gap-4`}>
          <Thumb url={item.cover_url} />
          <div className="flex-1 min-w-[180px]">
            <p className="font-display font-bold text-brand-ink break-words">{localized(item, 'title', lang) || T.untitled[lang]}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <StatusBadge isLive={item.status === 'open'}>{item.status === 'open' ? T.open[lang] : T.closed[lang]}</StatusBadge>
              <span>{formatDate(item.event_date, lang, { withTime: true })}</span>
              {item.location && <span>{item.location}</span>}
              {item.spots_limit > 0 && (
                <span className="tabular-nums">
                  {item.spots_taken || 0} / {item.spots_limit} {T.spots[lang]}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyLinkButton projectId={item.id} lang={lang} />
            <button type="button" onClick={() => setEditing(item)} className={`${BTN_SECONDARY} px-4 py-2.5 text-sm`}>
              <Pencil className="w-4 h-4" aria-hidden="true" />
              {T.edit[lang]}
            </button>
          </div>
        </li>
      ))}
    </ListLayout>
  );
}

function ListLayout({ lang, title, addLabel, onAdd, isLoading, error, emptyText, note, children }) {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-extrabold text-brand-ink">{title}</h2>
        <button type="button" onClick={onAdd} className={`${BTN_PRIMARY} px-5 py-3 text-sm`}>
          <Plus className="w-4 h-4" aria-hidden="true" />
          {addLabel}
        </button>
      </div>
      <ErrorNote>{error}</ErrorNote>
      {note && <p className="text-sm text-slate-600">{note}</p>}
      {isLoading ? (
        <LoadingNote lang={lang} />
      ) : emptyText ? (
        <p className="py-12 text-center text-sm text-slate-600">{emptyText}</p>
      ) : (
        <ul className="space-y-3">{children}</ul>
      )}
    </section>
  );
}

/* ── Вход и каркас страницы ──────────────────────────────────────────────── */

function SetupNotice({ lang }) {
  return (
    <div className="max-w-lg mx-auto mt-8 rounded-2xl bg-white border border-brand-azure/15 p-6 sm:p-8 text-center">
      <div className="w-14 h-14 rounded-2xl bg-brand-sand/50 border border-brand-sand flex items-center justify-center text-brand-azure mx-auto mb-4">
        <Settings className="w-6 h-6" aria-hidden="true" />
      </div>
      <h2 className="font-display text-xl font-extrabold text-brand-ink">{T.setupTitle[lang]}</h2>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{T.setupDesc[lang]}</p>
      <pre className="mt-4 rounded-xl bg-brand-cloud p-4 text-left text-sm text-brand-ink overflow-x-auto">
        {'VITE_SUPABASE_URL=\nVITE_SUPABASE_ANON_KEY='}
      </pre>
      <p className="mt-4 text-xs text-slate-600 leading-relaxed">{T.setupHint[lang]}</p>
    </div>
  );
}

function LoginForm({ lang }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fid = useFormIds('login');
  const inputClass = `${INPUT_CLASS} ${inputBorder(Boolean(error))}`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (authError) {
      setError(authError.code === 'invalid_credentials' ? T.badCredentials[lang] : errorText(authError, lang));
      setIsSubmitting(false);
    }
    // При успехе форму заменит onAuthStateChange в AdminPage.
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-8 rounded-2xl bg-white border border-brand-azure/15 p-6 sm:p-8 space-y-4">
      <h2 className="font-display text-xl font-extrabold text-brand-ink">{T.loginTitle[lang]}</h2>
      <Field id={fid('email')} label={T.email[lang]} required lang={lang}>
        {(p) => (
          <input
            {...p}
            className={inputClass}
            type="email"
            name="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        )}
      </Field>
      <Field id={fid('password')} label={T.password[lang]} required lang={lang}>
        {(p) => (
          <input
            {...p}
            className={inputClass}
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        )}
      </Field>
      <ErrorNote>{error}</ErrorNote>
      <button type="submit" disabled={isSubmitting} className={`${BTN_PRIMARY} w-full px-6 py-3.5 text-sm disabled:opacity-60`}>
        {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
        {T.signIn[lang]}
      </button>
    </form>
  );
}

function Dashboard({ lang }) {
  const [tab, setTab] = useState('news');
  // Обе вкладки смонтированы, чтобы переключение не стирало несохранённую форму.
  return (
    <>
      <div className="mb-6">
        <Segments label={T.title[lang]}>
          <SegmentButton isActive={tab === 'news'} onClick={() => setTab('news')}>
            {T.tabNews[lang]}
          </SegmentButton>
          <SegmentButton isActive={tab === 'projects'} onClick={() => setTab('projects')}>
            {T.tabProjects[lang]}
          </SegmentButton>
        </Segments>
      </div>
      <div hidden={tab !== 'news'}>
        <NewsTab lang={lang} />
      </div>
      <div hidden={tab !== 'projects'}>
        <ProjectsTab lang={lang} />
      </div>
    </>
  );
}

export function AdminPage({ lang, setLang }) {
  const [session, setSession] = useState(undefined); // undefined — ещё проверяем

  useEffect(() => {
    if (!supabase) return undefined;
    // Первое событие (INITIAL_SESSION) приходит сразу после подписки.
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F9FD] text-slate-900">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-brand-azure/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrandMark className="w-9 h-9 rounded-xl" />
            <h1 className="font-display text-base sm:text-lg font-extrabold text-brand-ink">{T.title[lang]}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === 'ru' ? 'kz' : 'ru')}
              lang={lang === 'ru' ? 'kk' : 'ru'}
              className="px-3 py-2 rounded-xl text-sm font-bold text-brand-azure hover:bg-brand-sand/40 transition-colors cursor-pointer"
            >
              {lang === 'ru' ? 'Қазақша' : 'Русский'}
            </button>
            <a href="#hero" className={`${BTN_SECONDARY} px-4 py-2 text-sm`}>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {T.back[lang]}
            </a>
            {session && (
              <button type="button" onClick={() => supabase.auth.signOut()} className={`${BTN_SECONDARY} px-4 py-2 text-sm`}>
                <LogOut className="w-4 h-4" aria-hidden="true" />
                {T.signOut[lang]}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {!supabase && <SetupNotice lang={lang} />}
        {supabase && session === undefined && <LoadingNote lang={lang} />}
        {supabase && session === null && <LoginForm lang={lang} />}
        {session && <Dashboard lang={lang} />}
      </main>
    </div>
  );
}
