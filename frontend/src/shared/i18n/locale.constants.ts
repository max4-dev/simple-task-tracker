export const LOCALES = ["ru","en","es","de","fr","it","pt-BR","pl","tr","ar","hi","bn","id","vi","zh-Hans","zh-Hant","ja","ko"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ru";
export const LOCALE_COOKIE = "tracker-locale";
export const LOCALE_COOKIE_MAX_AGE = 365 * 24 * 60 * 60;

export const LOCALE_NAMES: Record<Locale, string> = {
  "ru": "Русский",
  "en": "English",
  "es": "Español",
  "de": "Deutsch",
  "fr": "Français",
  "it": "Italiano",
  "pt-BR": "Português (Brasil)",
  "pl": "Polski",
  "tr": "Türkçe",
  "ar": "العربية",
  "hi": "हिन्दी",
  "bn": "বাংলা",
  "id": "Bahasa Indonesia",
  "vi": "Tiếng Việt",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
  "ja": "日本語",
  "ko": "한국어",
};

export function getDirection(locale: string) {
  return locale === "ar" ? "rtl" : "ltr";
}
