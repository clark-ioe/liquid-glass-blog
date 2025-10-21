'use client';

import { createContext, useContext, useEffect, ReactNode } from 'react';

import { useRouter } from 'next/navigation';

import { type Locale } from '@/lib/i18n/config';
import { getTranslation, type TranslationKeys } from '@/lib/i18n/translations';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationKeys;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
  locale: Locale;
}

export function LanguageProvider({ children, locale }: LanguageProviderProps) {
  const router = useRouter();

  useEffect(() => {
    // Update HTML lang attribute when locale changes
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (newLocale: Locale) => {
    // Get current path without locale
    const currentPath = window.location.pathname;
    const pathWithoutLocale = currentPath.replace(/^\/(en|zh|ja|es|fr|de)/, '') || '/';

    // Navigate to the new locale path
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  const t = getTranslation(locale);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
