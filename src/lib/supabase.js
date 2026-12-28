/**
 * Подключение к Supabase и ссылки на Telegram.
 * Значения берутся из .env (см. .env.example); без них сайт работает как раньше.
 */

import { createClient } from '@supabase/supabase-js';

const env = (key) => (import.meta.env[key] || '').trim();

const SUPABASE_URL = env('VITE_SUPABASE_URL');
const SUPABASE_ANON_KEY = env('VITE_SUPABASE_ANON_KEY');

function createSupabase() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  try {
    return createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } catch (error) {
    // Опечатка в URL не должна ронять весь лендинг.
    console.warn('Supabase не подключён:', error.message);
    return null;
  }
}

export const supabase = createSupabase();
export const isSupabaseConfigured = Boolean(supabase);

export const TELEGRAM_BOT_USERNAME = env('VITE_TELEGRAM_BOT_USERNAME').replace(/^@/, '');
export const TELEGRAM_CHANNEL_URL = env('VITE_TELEGRAM_CHANNEL_URL');

/** Ссылка на бота с параметром start (или '' если username бота не задан). */
export function getBotDeepLink(payload = '') {
  if (!TELEGRAM_BOT_USERNAME) return '';
  const base = `https://t.me/${TELEGRAM_BOT_USERNAME}`;
  return payload ? `${base}?start=${encodeURIComponent(payload)}` : base;
}

/** Окно «Поделиться» в Telegram: ссылка на сайт + текст. */
export function buildTelegramShareUrl(text) {
  const siteUrl = `${window.location.origin}${import.meta.env.BASE_URL}`;
  return `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}&text=${encodeURIComponent(text)}`;
}

/* ── Строки таблиц `news` и `projects` ───────────────────────────────────── */

/** Поле на активном языке; если перевода нет — на втором языке. */
export function localized(row, field, lang) {
  const other = lang === 'kz' ? 'ru' : 'kz';
  return row[`${field}_${lang}`]?.trim() || row[`${field}_${other}`]?.trim() || '';
}

/** Дата по времени Казахстана (UTC+5), в каком бы поясе ни был посетитель. */
export function formatDate(value, lang, { withTime = false } = {}) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return '';
  const hasTime = withTime && String(value).length > 10; // 'YYYY-MM-DD' — дата без времени
  return new Intl.DateTimeFormat(lang === 'kz' ? 'kk-KZ' : 'ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(hasTime ? { hour: '2-digit', minute: '2-digit' } : {}),
    timeZone: 'Etc/GMT-5', // знак в этих именах обратный: это UTC+5
  }).format(date);
}
