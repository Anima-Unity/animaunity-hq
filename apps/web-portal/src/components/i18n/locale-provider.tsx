'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { LocaleCode, Dictionary, getDictionary } from '@/lib/i18n/dictionaries';

interface LocaleContextType {
  locale: LocaleCode;
  dictionary: Dictionary;
  setLocale: (locale: LocaleCode) => void;
  language: string;
  region: string;
  suggestedLocale: LocaleCode | null;
  dismissBanner: () => void;
  bannerDismissed: boolean;
}

const LocaleContext = createContext<LocaleContextType | null>(null);

export function LocaleProvider({
  initialLocale = 'en-US',
  children,
}: {
  initialLocale?: LocaleCode;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<LocaleCode>(initialLocale);
  const [dictionary, setDictionary] = useState<Dictionary>(getDictionary(initialLocale));
  const [suggestedLocale, setSuggestedLocale] = useState<LocaleCode | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const setLocale = (newLocale: LocaleCode) => {
    setLocaleState(newLocale);
    setDictionary(getDictionary(newLocale));
    localStorage.setItem('au_user_locale', newLocale);
    document.documentElement.lang = newLocale;
    document.documentElement.dir = getDictionary(newLocale).dir;
  };

  const dismissBanner = () => {
    setBannerDismissed(true);
  };

  useEffect(() => {
    const saved = localStorage.getItem('au_user_locale') as LocaleCode | null;
    if (saved && saved !== locale) {
      setLocale(saved);
      return;
    }

    const navLang = navigator.language;
    if (navLang) {
      if (navLang.startsWith('id') && locale !== 'id-ID') {
        setSuggestedLocale('id-ID');
      } else if (navLang.startsWith('en-GB') && locale !== 'en-GB') {
        setSuggestedLocale('en-GB');
      }
    }
  }, []);

  const language = locale.split('-')[0];
  const region = locale.split('-')[1];

  return (
    <LocaleContext.Provider
      value={{
        locale,
        dictionary,
        setLocale,
        language,
        region,
        suggestedLocale,
        dismissBanner,
        bannerDismissed,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within a LocaleProvider');
  return ctx;
}
