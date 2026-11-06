'use client';

import React, { createContext, useContext, useState } from 'react';
import { LocaleCode, Dictionary, getDictionary } from '@/lib/i18n/dictionaries';

interface LocaleContextType {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  dictionary: Dictionary;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({
  children,
  initialLocale = 'id-ID',
}: {
  children: React.ReactNode;
  initialLocale?: LocaleCode;
}) {
  const [locale, setLocaleState] = useState<LocaleCode>(initialLocale);
  const [dictionary, setDictionary] = useState<Dictionary>(() => getDictionary(initialLocale));

  const setLocale = (newLocale: LocaleCode) => {
    setLocaleState(newLocale);
    setDictionary(getDictionary(newLocale));
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, dictionary }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
