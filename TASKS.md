# TASKS — ZHARYQ landing (React 19 + Vite 6 + Tailwind v4 + framer-motion + lucide-react)

Исполнитель: Antigravity. Задачи атомарные, выполнять **по порядку**, после каждой — `npm run build` без ошибок.

## Общие правила
- Не трогать: `dist/`, `package-lock.json`, логику отправки форм (`src/components/modals/ApplicationModal.jsx`, `PartnerModal.jsx`, `formKit.jsx`) — по формам решение будет позже.
- `src/data/siteData.js` — только реэкспорт; в нём разрешено лишь добавить строку `export * from './newsData';`.
- Все тексты — двуязычные `{ ru, kz }`, как в остальных `src/data/*.js`.
- Новые npm-зависимости не добавлять.
- Учитывать `base: '/jaryq_volunteers/'` (vite.config.js): пути к файлам из `public/` в JS строить через `import.meta.env.BASE_URL` (в проекте уже есть `CONFIG.BASE_URL`).
- Анимации — только через framer-motion или CSS с `@media (prefers-reduced-motion: reduce)` (в App уже есть `MotionConfig reducedMotion="user"`).

---

## T1. Логотип и favicon

**Файлы:** `src/data/siteConfig.js`, `index.html`, `public/` (новые png).

1. `siteConfig.js`: `BRAND_LOGO_URL: \`${BASE}images/zharyq_logo.jpg\``. Обновить TODO-комментарий над ним (там указано старое имя `zharyq-logo.png`).
2. Сгенерировать из `public/images/zharyq_logo.jpg` (150×150) иконки (macOS `sips`):
   - `public/favicon-32.png` (32×32), `public/apple-touch-icon.png` (180×180).
   - `sips -s format png -z 32 32 public/images/zharyq_logo.jpg --out public/favicon-32.png` и аналогично 180.
3. `index.html`: заменить обе строки `favicon.svg` на:
   ```html
   <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
   <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
   ```
   `public/favicon.svg` не удалять (запасной вариант).

**Готово, когда:** после `npm run build` в `dist/index.html` ссылки на иконки начинаются с `/jaryq_volunteers/`; в шапке, карточке Instagram и hero показывается новый логотип; битых картинок нет.

---

## T2. Instagram: актуальные цифры + автообновление

### T2.1 Немедленная правка данных
**Файл:** `src/data/siteConfig.js` → `INSTAGRAM_STATS.followers: 3030` (проверено по публичному профилю 28.12.2026; на сайте было 6400 — неверно). `posts` оставить, рядом комментарий `// TODO: сверить`.

### T2.2 Скрипт синхронизации
**Новый файл:** `scripts/fetch-instagram.mjs` (Node 20, только встроенный `fetch`, без зависимостей).
- Читает `process.env.IG_ACCESS_TOKEN`. Если токена нет → пишет в консоль предупреждение и выходит с кодом 0, **ничего не меняя** (сборка не должна падать).
- Запросы (Instagram API with Instagram Login, профессиональный аккаунт):
  - `https://graph.instagram.com/me?fields=username,followers_count,media_count&access_token=…`
  - `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=12&access_token=…`
- Картинки постов скачивает в `public/data/ig/<id>.jpg` (для VIDEO брать `thumbnail_url`), т.к. ссылки CDN Instagram протухают.
- Пишет `public/data/instagram.json`:
  ```json
  { "updatedAt": "ISO", "username": "...", "followers": 0, "posts": 0,
    "media": [{ "id": "", "caption": "", "type": "IMAGE|VIDEO|CAROUSEL_ALBUM", "image": "data/ig/<id>.jpg", "permalink": "", "timestamp": "ISO" }] }
  ```
  (`image` — путь без ведущего `/`, относительно base.)
- При ошибке API — `console.error` и выход с кодом 0 без перезаписи существующего json.
- Токен никогда не логировать.

### T2.3 CI
**Файл:** `.github/workflows/deploy.yml`
- В `on:` добавить `schedule: - cron: '0 3 * * *'` (ежедневно, 09:00 Алматы).
- Перед `npm run build` шаг:
  ```yaml
  - run: node scripts/fetch-instagram.mjs
    env:
      IG_ACCESS_TOKEN: ${{ secrets.IG_ACCESS_TOKEN }}
  ```
- В `.gitignore` добавить `public/data/ig/` и `public/data/instagram.json` (данные генерируются только в CI).

### T2.4 Подхват данных на сайте
**Новый файл:** `src/hooks/useInstagramData.js`
- `fetch(\`${import.meta.env.BASE_URL}data/instagram.json\`, { cache: 'no-cache' })` один раз (кэш на уровне модуля, чтобы два компонента не делали два запроса).
- Возвращает `{ followers, posts, media, updatedAt, isLive }`. При 404/ошибке — фолбэк на `CONFIG.INSTAGRAM_STATS`, `media: []`, `isLive: false`.

**Файл:** `src/components/DepartmentsAndSocials.jsx` (`InstagramCard`)
- Брать `followers`/`posts` из хука (фолбэк — текущие `profile.*`).
- Если `isLive` — под цифрами мелкая подпись «Обновлено {дата}» / «Жаңартылды {дата}» (текст добавить в `SOCIALS_DATA` в `src/data/departmentsData.js`). Дата — `toLocaleDateString(lang === 'kz' ? 'kk-KZ' : 'ru-RU')`.
- Число подписчиков — анимированный счётчик от 0 при появлении в viewport (framer-motion `useInView` + `animate`), уважая reduced motion.

**Готово, когда:** без токена сайт собирается и показывает 3 030; с `public/data/instagram.json`, положенным вручную для проверки (потом удалить), карточка показывает цифры из json и дату обновления.

---

## T3. Новости

**Новые файлы:** `src/data/newsData.js`, `src/components/NewsSection.jsx`.
**Изменить:** `src/data/siteData.js` (одна строка экспорта), `src/data/commonData.js` (`NAV_LINKS`), `src/App.jsx`.

1. `newsData.js`:
   ```js
   export const NEWS_DATA = {
     title: { ru: 'Новости', kz: 'Жаңалықтар' },
     subtitle: { ru: '…', kz: '…' },
     tags: { all: {ru:'Все',kz:'Барлығы'}, announce: {ru:'Анонс',kz:'Анонс'}, results: {ru:'Итоги',kz:'Қорытынды'}, recruit: {ru:'Набор',kz:'Іріктеу'}, instagram: {ru:'Instagram',kz:'Instagram'} },
     showMore: {…}, readInstagram: { ru: 'Открыть в Instagram', kz: 'Instagram-да ашу' }, readMore: {…}, collapse: {…},
     items: [
       // Ручные новости. Пример (раскомментировать и заполнить реальными данными):
       // { id: 'n1', date: '2026-12-20', tag: 'announce', image: 'images/project-1.webp',
       //   title: { ru: '', kz: '' }, text: { ru: '', kz: '' }, link: '' },
     ],
   };
   ```
   Выдуманные новости не добавлять.
2. `NewsSection.jsx` (`<section id="news">`, стиль — как у соседних секций: `SectionHeader`, `BRAND_CARD`, `SECTION_BG` из `SectionHeader.jsx`):
   - Источник = `NEWS_DATA.items` + посты из `useInstagramData().media` (tag `instagram`, заголовок = первая строка caption до 80 символов, текст = остаток caption, ссылка = permalink, картинка = `BASE_URL + image`).
   - Сортировка по дате ↓, показать 6, кнопка «Показать ещё» (+6).
   - Фильтр-чипсы по тегам (показывать только теги, которые реально есть в данных).
   - Карточка: картинка 16:9 `loading="lazy"` (фолбэк — градиент с `BrandMark`), дата, бейдж тега, заголовок, текст `line-clamp-3` с «Подробнее/Свернуть», ссылка «Открыть в Instagram» при наличии.
   - Сетка: 1 / 2 / 3 колонки (sm / lg). Появление карточек — framer-motion, как в `ProjectsGallery.jsx`.
   - Если новостей 0 — секция **не рендерится** (return null).
3. `App.jsx`: вставить `<NewsSection lang={lang} />` после `<ProjectsGallery />`.
4. `NAV_LINKS`: после `projects` добавить `{ id: 'news', label: { ru: 'Новости', kz: 'Жаңалықтар' } }`. Пункт меню скрывать, если новостей нет (фильтр в `Navbar.jsx` по `document.getElementById(link.id)` после маунта ИЛИ экспортировать из newsData функцию-проверку — на выбор, главное: без ссылок «в никуда»).

**Готово, когда:** при одном раскомментированном примере секция и пункт меню видны, фильтры и «Показать ещё» работают; при пустых данных — ни секции, ни пункта меню; RU/KZ переключаются.

---

## T4. Тёмная тема «Ночное небо» (луна вместо солнца)

### T4.1 Механика
- `src/index.css`: добавить `@custom-variant dark (&:where(.dark, .dark *));` (Tailwind v4).
  Под `.dark` переопределить переменные: `--brand-white: #0B1426; --brand-cloud: #111E36; --brand-ink: #E6EEF7; --brand-sky-gradient: linear-gradient(180deg, #13284A 0%, #070E1F 100%);` + `color-scheme: dark`. Добавить dark-версии `.ice-card`, `.bg-grid-pattern` (линии `rgba(137,196,235,0.06)`), `.text-gradient-sky` (светлее: `#89C4EB → #C9E2F5`).
  Новые акценты: `--color-brand-moon: #E8EEF7`, `--color-brand-night: #0B1426`, `--color-brand-starlight: #C9D6EA` в `@theme`.
- **Новый файл** `src/hooks/useTheme.js`: `theme` ('light'|'dark'), `toggleTheme`. Старт: `localStorage['zharyq-theme']`, иначе `prefers-color-scheme`. Ставит/снимает класс `dark` на `<html>`, обновляет `<meta name="theme-color">` (`#1E6091` / `#0B1426`).
- `index.html`: в `<head>` маленький inline-скрипт до загрузки бандла, который сразу ставит класс `dark` по тем же правилам (без «вспышки» светлой темы). С `<body>` убрать `bg-white text-slate-900` → `bg-white text-slate-900 dark:bg-[#0B1426] dark:text-slate-100`.
- `App.jsx`: использовать хук, передать `theme`, `onToggleTheme` в `Navbar`; корневой div — добавить `dark:bg-[#0B1426] dark:text-slate-100`.
- `Navbar.jsx`: кнопка-переключатель (иконки lucide `Sun`/`Moon`, плавная смена через `AnimatePresence`) рядом с переключателем языка, и в мобильном меню. `aria-label` и `aria-pressed`; тексты `themeLight`/`themeDark` добавить в `UI_TEXT` (`commonData.js`). Иконка `Sun` у подписи бренда → в тёмной теме `Moon` (через `dark:hidden` / `hidden dark:inline`). Фон шапки в dark: `dark:from-[#0B1426]/90 dark:to-[#13284A]/85`, при скролле `dark:bg-[#0B1426]/85`.

### T4.2 Ночная графика
**Файл:** `src/components/BrandOrnaments.jsx`
- Добавить `export function CrescentMoon({ className })` — SVG-полумесяц (две окружности через `<mask>`, `useId` для id как у паттерна), мягкое свечение (`filter: drop-shadow`).
- Добавить `export function StarField({ className, count = 60 })` — звёзды с **детерминированными** координатами (сид-генератор, не `Math.random` на каждый рендер), 2–3 размера, часть мерцает (CSS `@keyframes twinkle` в `index.css`, отключать при reduced motion).
- В `BrandOrnaments`: `SunRays` получить `className` + `dark:hidden`; добавить `<CrescentMoon className="hidden dark:block …" />` в то же место (над заголовком) и `<StarField className="hidden dark:block" />`. Птиц оставить (в dark — `dark:opacity-[0.06]`).
- `Hero.jsx`: «тёплое солнечное свечение» → в dark холодное лунное (`dark:bg-[#C9D6EA]/15`); фон hero — ночной градиент; бейджи/кнопки — dark-варианты. Иконку `Sun` в бейдже заменить на `Moon` в dark.
- `SectionHeader.jsx` и `CtaAndContacts.jsx`: маленькие `SunRays`-разделители → в dark показывать маленький `CrescentMoon` / звезду (`StarIcon` из `BrandMark.jsx`).
- Логотип в hero (водяной знак) в dark: `dark:opacity-[0.06] dark:invert-0 dark:mix-blend-screen` — подобрать, чтобы не было светлого квадрата jpg.

### T4.3 Покраска компонентов
- В первую очередь `src/components/SectionHeader.jsx` — общие токены: `SECTION_BG.white → + dark:bg-[#0B1426]`, `air → + dark:bg-[#0E1A30]`, `sky → + dark:bg-[#13284A]`; `BRAND_CARD → + dark:bg-[#12213B]/90 dark:border-white/10`; кнопки/бейджи — dark-варианты.
- Затем пройти **каждый** компонент: `Hero, AboutAndStats, TeamsAndManagement, DirectionsAndBenefits, ProjectsGallery, NewsSection, BranchesAndTeam, DepartmentsAndSocials, FaqSection, CtaAndContacts, Navbar` и модалки `DepartmentModal, PrivacyModal` + **только стили** в `ApplicationModal, PartnerModal, formKit` (логику не трогать): все `bg-white`, `bg-[#F4F9FD]`, `text-slate-900/700/600`, `border-*` получают `dark:` пару (`text-slate-100/300/400`, `border-white/10`).
- Золото (`brand-gold`) в dark заменять на «лунное серебро» только в декоре; CTA-кнопки остаются заметными (золотая кнопка на тёмном фоне допустима).

**Готово, когда:** в тёмной теме нет ни одного светлого блока/белой карточки; текст читается (контраст ≥ 4.5:1 для основного текста); выбор темы сохраняется после перезагрузки и нет вспышки светлой темы; при системной тёмной теме сайт открывается тёмным; в светлой теме внешний вид не изменился.

---

## T5. Улучшения интерфейса

1. **Активный пункт меню** (`Navbar.jsx`): `IntersectionObserver` по секциям из `NAV_LINKS`, текущий пункт подсвечен (`bg-white/15 text-white` + `aria-current="true"`).
2. **Кнопка «Наверх»** (новый `src/components/ScrollToTop.jsx`, подключить в `App.jsx`): появляется после 600px скролла, справа снизу, круглая, с `aria-label` (текст в `UI_TEXT`), dark-вариант.
3. **Мобильное меню** (`Navbar.jsx`): блокировать скролл `body`, пока меню открыто; закрывать по `Escape`.
4. **Полоса прогресса чтения** под шапкой (2px, `brand-gold`, в dark — `brand-moon`), framer-motion `useScroll` + `scaleX`.

**Готово, когда:** все 4 пункта работают на мобильном (375px) и десктопе, с клавиатуры, в обеих темах.

---

## Финальная проверка (для исполнителя)
- `npm run build` — без ошибок и новых предупреждений.
- Ручной прогон: светлая/тёмная тема × RU/KZ × 375px/1440px.
- Перечислить изменённые/созданные файлы в ответе.
