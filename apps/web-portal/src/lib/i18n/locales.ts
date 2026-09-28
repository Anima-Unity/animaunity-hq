export const LOCALES = [
  'id-ID',
  'en-US',
  'en-GB',
  'ru-RU',
  'zh-CN',
  'tr-TR',
  'ja-JP',
  'ms-MY',
] as const;

export type LocaleCode = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: LocaleCode = 'id-ID';

/** Tipe standar untuk dictionary per section: wajib lengkap di semua locale. */
export type LocalizedDictionary<T> = Record<LocaleCode, T>;

export function isLocaleCode(value: string): value is LocaleCode {
  return (LOCALES as readonly string[]).includes(value);
}

/** Fallback aman untuk locale yang tidak dikenali. */
export function resolveLocale(value: string | undefined | null): LocaleCode {
  return value && isLocaleCode(value) ? value : DEFAULT_LOCALE;
}
