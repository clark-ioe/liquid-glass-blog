import { headers } from 'next/headers';

import { i18nConfig, type Locale } from './config';

/**
 * Get the current locale on the server side
 * This checks for a cookie set by the client-side language selector
 */
export function getServerLocale(): Locale {
  try {
    const headersList = headers();
    const cookieHeader = headersList.get('cookie');

    if (cookieHeader) {
      const cookies = cookieHeader.split(';').reduce(
        (acc, cookie) => {
          const [key, value] = cookie.trim().split('=');
          acc[key] = value;
          return acc;
        },
        {} as Record<string, string>,
      );

      const locale = cookies['locale'];
      if (locale && i18nConfig.locales.includes(locale as Locale)) {
        return locale as Locale;
      }
    }
  } catch (error) {
    // In case headers() is not available or fails
    console.error('Error getting server locale:', error);
  }

  // Check environment variable
  const envLang = process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE;
  if (envLang && i18nConfig.locales.includes(envLang as Locale)) {
    return envLang as Locale;
  }

  return i18nConfig.defaultLocale;
}
