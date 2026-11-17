export const locales = [
  "en",
  "es",
  "pt",
  "de",
  "fr",
  "it",
  "ja",
  "ko",
  "zh-Hans",
  "zh-Hant",
  "id",
  "tr",
  "hi",
] as const;

export type Locale = (typeof locales)[number];

/** Native names shown in the locale switcher — the same in every locale. */
export const localeNames: Record<Locale, string> = {
  en: "🇺🇸 English",
  es: "🇪🇸 Español",
  pt: "🇧🇷 Português",
  de: "🇩🇪 Deutsch",
  fr: "🇫🇷 Français",
  it: "🇮🇹 Italiano",
  ja: "🇯🇵 日本語",
  ko: "🇰🇷 한국어",
  "zh-Hans": "🇨🇳 简体中文",
  "zh-Hant": "🇹🇼 繁體中文",
  id: "🇮🇩 Bahasa Indonesia",
  tr: "🇹🇷 Türkçe",
  hi: "🇮🇳 हिन्दी",
};

/**
 * Locales whose privacy/terms pages are translated (the `apps` namespace in
 * `messages/<locale>.json`). Every other locale renders the English legal text.
 */
export const legalLocales = ["en", "es", "pt"] as const satisfies Locale[];

export type LegalLocale = (typeof legalLocales)[number];

/** The locale to load legal copy from for a page rendered in `locale`. */
export const legalLocale = (locale: string): LegalLocale =>
  (legalLocales as readonly string[]).includes(locale)
    ? (locale as LegalLocale)
    : "en";
