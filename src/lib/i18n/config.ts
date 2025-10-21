// Internationalization configuration
// This should match next.config.js i18n configuration
export const i18nConfig = {
  defaultLocale: 'en' as const,
  locales: ['en', 'zh', 'ja', 'es', 'fr', 'de'] as const,
  localeFlags: {
    en: '🇬🇧',
    zh: '🇨🇳',
    ja: '🇯🇵',
    es: '🇪🇸',
    fr: '🇫🇷',
    de: '🇩🇪',
  } as const,
  localeNames: {
    en: 'English',
    zh: '中文',
    ja: '日本語',
    es: 'Español',
    fr: 'Français',
    de: 'Deutsch',
  } as const,
};

export type Locale = (typeof i18nConfig.locales)[number];
export type Language = Locale; // Alias for backward compatibility

export const languageNames: Record<Language, string> = {
  en: 'English',
  zh: '中文',
  ja: '日本語',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
};

export function isValidLocale(locale: string): locale is Locale {
  return i18nConfig.locales.includes(locale as Locale);
}

export function getDefaultLocale(): Locale {
  const envLocale = process.env.NEXT_PUBLIC_DEFAULT_LOCALE;
  if (envLocale && isValidLocale(envLocale)) {
    return envLocale;
  }
  return i18nConfig.defaultLocale;
}
