'use client';

import { useState, useRef, useEffect } from 'react';

import { Languages, Check } from 'lucide-react';

import { useLanguage } from '@/contexts/LanguageContext';
import { i18nConfig, type Locale } from '@/lib/i18n/config';

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { locale, setLocale, t } = useLanguage();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleLocaleChange = (newLocale: Locale) => {
    setLocale(newLocale);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center space-x-2 rounded-lg p-2.5 text-gray-700 transition-all duration-300 hover:bg-gradient-to-r hover:from-primary-50 hover:to-accent-50 hover:text-primary-600 hover:shadow-md dark:text-gray-300 dark:hover:from-primary-900/30 dark:hover:to-accent-900/30 dark:hover:text-primary-400"
        aria-label={t.header.selectLanguage}
        title={t.header.selectLanguage}
      >
        <Languages size={20} className="transition-transform duration-300 group-hover:scale-110" />
        <span className="hidden text-sm font-medium md:inline-block">
          {i18nConfig.localeFlags[locale]}
        </span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl transition-all duration-200 dark:border-gray-700 dark:bg-gray-800">
          <div className="p-2">
            {i18nConfig.locales.map((loc) => (
              <button
                key={loc}
                onClick={() => handleLocaleChange(loc)}
                className={`flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm transition-all duration-200 ${
                  locale === loc
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                    : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                <span className="flex items-center space-x-3">
                  <span className="text-lg">{i18nConfig.localeFlags[loc]}</span>
                  <span className="font-medium">{i18nConfig.localeNames[loc]}</span>
                </span>
                {locale === loc && (
                  <Check size={16} className="text-primary-600 dark:text-primary-400" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
