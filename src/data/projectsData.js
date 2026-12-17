/**
 * Галерея проектов ZHARYQ: категории и карточки проектов.
 */

export const PROJECT_CATEGORIES = [
  { id: 'all', label: { ru: 'Все', kz: 'Барлығы' } },
  { id: 'social', label: { ru: 'Социальные', kz: 'Әлеуметтік' } },
  { id: 'meetings', label: { ru: 'Развлекательные', kz: 'Ойын-сауық' } },
  { id: 'culture', label: { ru: 'Культура', kz: 'Мәдениет' } },
  { id: 'sport', label: { ru: 'Спорт', kz: 'Спорт' } },
];

export const PROJECTS_DATA = {
  eyebrow: { ru: 'Галерея проектов', kz: 'Жобалар галереясы' },
  title: { ru: 'Наши проекты', kz: 'Біздің жобалар' },
  subtitle: {
    ru: 'От камерных социальных встреч до многотысячных стадионов и музыкальных фестивалей.',
    kz: 'Шағын әлеуметтік кездесулерден бастап мыңдаған көрермен жинайтын стадиондар мен фестивальдерге дейін.',
  },
  /**
   * Локальные пути к изображениям из папки `public/images/`.
   * Для 12-го проекта («Субботники») файл ещё не загружен, поэтому используется
   * fallback-градиент; когда загрузите `public/images/project-12.jpg`,
   * просто укажите `image: '/images/project-12.jpg'`.
   */
  items: [
    {
      id: 1,
      title: { ru: 'Дома престарелых', kz: 'Қарттар үйіне қамқорлық' },
      category: 'social',
      categoryLabel: { ru: 'Социальные', kz: 'Әлеуметтік' },
      image: `${import.meta.env.BASE_URL}images/project-4.webp`,
      gradient: 'from-sky-100 via-blue-50 to-cyan-100',
    },
    {
      id: 2,
      title: { ru: 'Социальные работы', kz: 'Әлеуметтік жұмыстар' },
      category: 'social',
      categoryLabel: { ru: 'Социальные', kz: 'Әлеуметтік' },
      image: `${import.meta.env.BASE_URL}images/project-7.webp`,
      gradient: 'from-cyan-100 via-sky-50 to-blue-100',
    },
    {
      id: 3,
      title: { ru: 'Субботники', kz: 'Қалалық сенбіліктер' },
      category: 'social',
      categoryLabel: { ru: 'Социальные', kz: 'Әлеуметтік' },
      // TODO: положите фото с субботника в public/images/project-12.jpg
      image: `${import.meta.env.BASE_URL}images/project-12.jpg`,
      gradient: 'from-sky-100 via-cyan-50 to-blue-100',
    },
    {
      id: 4,
      title: { ru: 'Форумы', kz: 'Жастар форумдары' },
      category: 'meetings',
      categoryLabel: { ru: 'Развлекательные', kz: 'Ойын-сауық' },
      image: `${import.meta.env.BASE_URL}images/project-10.jpg`,
      gradient: 'from-blue-100 via-sky-50 to-indigo-100',
    },
    {
      id: 5,
      title: { ru: 'Вебинары', kz: 'Вебинарлар' },
      category: 'meetings',
      categoryLabel: { ru: 'Развлекательные', kz: 'Ойын-сауық' },
      image: `${import.meta.env.BASE_URL}images/project-6.webp`,
      gradient: 'from-indigo-100 via-sky-50 to-cyan-100',
    },
    {
      id: 6,
      title: { ru: 'Праздники', kz: 'Мерекелік кештер' },
      category: 'meetings',
      categoryLabel: { ru: 'Развлекательные', kz: 'Ойын-сауық' },
      image: `${import.meta.env.BASE_URL}images/project-9.jpg`,
      gradient: 'from-sky-100 via-indigo-50 to-blue-100',
    },
    {
      id: 7,
      title: { ru: 'Оркестры', kz: 'Оркестр кештері' },
      category: 'culture',
      categoryLabel: { ru: 'Культура', kz: 'Мәдениет' },
      image: `${import.meta.env.BASE_URL}images/project-2.jpg`,
      gradient: 'from-blue-100 via-sky-50 to-cyan-100',
    },
    {
      id: 8,
      title: { ru: 'Фестивали', kz: 'Қалалық фестивальдер' },
      category: 'culture',
      categoryLabel: { ru: 'Культура', kz: 'Мәдениет' },
      image: `${import.meta.env.BASE_URL}images/project-4.webp`,
      gradient: 'from-cyan-100 via-blue-50 to-sky-100',
    },
    {
      id: 9,
      title: { ru: 'Концерты', kz: 'Ірі концерттер' },
      category: 'culture',
      categoryLabel: { ru: 'Культура', kz: 'Мәдениет' },
      image: `${import.meta.env.BASE_URL}images/project-11.png`,
      gradient: 'from-sky-100 via-blue-100 to-indigo-100',
    },
    {
      id: 10,
      title: { ru: 'Просмотр матчей', kz: 'Матчтарды тамашалау' },
      category: 'sport',
      categoryLabel: { ru: 'Спорт', kz: 'Спорт' },
      image: `${import.meta.env.BASE_URL}images/project-8.webp`,
      gradient: 'from-sky-100 via-cyan-50 to-blue-100',
    },
    {
      id: 11,
      title: { ru: 'Спорт-фестивали', kz: 'Спорт-фестивальдер' },
      category: 'sport',
      categoryLabel: { ru: 'Спорт', kz: 'Спорт' },
      image: `${import.meta.env.BASE_URL}images/project-5.webp`,
      gradient: 'from-blue-100 via-sky-50 to-cyan-100',
    },
    {
      id: 12,
      title: { ru: 'Спортивные матчи', kz: 'Спорттық матчтар' },
      category: 'sport',
      categoryLabel: { ru: 'Спорт', kz: 'Спорт' },
      image: `${import.meta.env.BASE_URL}images/project-1.webp`,
      gradient: 'from-cyan-100 via-sky-50 to-blue-100',
    },
  ],
};
