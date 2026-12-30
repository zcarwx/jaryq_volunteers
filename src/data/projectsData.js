/**
 * Галерея проектов ZHARYQ: категории и карточки проектов.
 */

export const PROJECT_CATEGORIES = [
  { id: 'all', label: { ru: 'Все', kz: 'Барлығы' } },
  { id: 'social', label: { ru: 'Социальные', kz: 'Әлеуметтік' } },
  { id: 'education', label: { ru: 'Образовательные', kz: 'Білім беру' } },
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
   * Пути к изображениям из `public/images/` (имена чувствительны к регистру!).
   * `image: ''` — показывается аккуратная фирменная заглушка без 404-запроса.
   * `imagePosition` — CSS object-position для вертикальных фото в карточке 4:3.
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
      // TODO: фото с субботника (горизонтальное 4:3, ≥1400×1050) → public/images/project-12.jpg,
      // затем: image: `${import.meta.env.BASE_URL}images/project-12.jpg`
      image: '',
      gradient: 'from-sky-100 via-cyan-50 to-blue-100',
    },
    {
      id: 4,
      title: { ru: 'Форумы', kz: 'Жастар форумдары' },
      category: 'education',
      categoryLabel: { ru: 'Образовательные', kz: 'Білім беру' },
      image: `${import.meta.env.BASE_URL}images/project-10.jpg`,
      gradient: 'from-blue-100 via-sky-50 to-indigo-100',
    },
    {
      id: 5,
      title: { ru: 'Вебинары', kz: 'Вебинарлар' },
      category: 'education',
      categoryLabel: { ru: 'Образовательные', kz: 'Білім беру' },
      // TODO: фото не по теме (ночная площадка) и вертикальное — заменить на горизонтальное 4:3 с вебинара
      image: `${import.meta.env.BASE_URL}images/project-6.webp`,
      imagePosition: 'center 58%',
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
      // TODO: низкое разрешение (512×365) — заменить на ≥1400×1050
      image: `${import.meta.env.BASE_URL}images/project-2.jpg`,
      gradient: 'from-blue-100 via-sky-50 to-cyan-100',
    },
    {
      id: 8,
      title: { ru: 'Фестивали', kz: 'Қалалық фестивальдер' },
      category: 'culture',
      categoryLabel: { ru: 'Культура', kz: 'Мәдениет' },
      // Раньше здесь дублировалось фото «Домов престарелых» (project-4); project-3 — фестиваль.
      image: `${import.meta.env.BASE_URL}images/project-3.webp`,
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
      // TODO: вертикальное фото (1400×1867) — заменить на горизонтальное 4:3
      image: `${import.meta.env.BASE_URL}images/project-5.webp`,
      imagePosition: 'center 40%',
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
