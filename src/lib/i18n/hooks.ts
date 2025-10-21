'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export function useTranslation() {
  const { locale, t } = useLanguage();

  return { t: t, language: locale };
}
