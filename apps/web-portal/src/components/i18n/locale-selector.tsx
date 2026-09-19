'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLocale } from './locale-provider';
import { LocaleCode } from '@/lib/i18n/dictionaries';
import { Globe, ChevronDown, Check } from 'lucide-react';

export function LanguageRegionSelector({ isMobile = false }: { isMobile?: boolean }) {
  const { locale, setLocale, dictionary } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languageNames: Record<string, string> = {
    en: 'English',
    id: 'Bahasa Indonesia',
  };

  const regionNames: Record<string, string> = {
    ID: 'Indonesia',
    US: 'United States',
    GB: 'United Kingdom',
  };

  const currentLang = locale.split('-')[0];
  const currentRegion = locale.split('-')[1];

  const availableConfigurations: { code: LocaleCode; lang: string; region: string }[] = [
    { code: 'id-ID', lang: 'id', region: 'ID' },
    { code: 'en-ID', lang: 'en', region: 'ID' },
    { code: 'en-US', lang: 'en', region: 'US' },
    { code: 'en-GB', lang: 'en', region: 'GB' },
  ];

  if (isMobile) {
    return (
      <div className="w-full space-y-2">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-border bg-background text-xs font-mono text-foreground"
        >
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary shrink-0" />
            <span>{languageNames[currentLang]}</span>
            <span className="text-muted-foreground">({currentRegion})</span>
          </div>
          <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="p-2 rounded-xl bg-muted/50 border border-border/60 space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground px-2 block py-1">
              Language & Region
            </span>
            {availableConfigurations.map((config) => {
              const isSelected = locale === config.code;
              return (
                <button
                  key={config.code}
                  onClick={() => {
                    setLocale(config.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-start transition-colors ${
                    isSelected
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'hover:bg-background text-foreground'
                  }`}
                >
                  <div className="flex flex-col">
                    <span>{languageNames[config.lang]}</span>
                    <span className="text-[10px] text-muted-foreground">
                      Region: {regionNames[config.region]}
                    </span>
                  </div>
                  {isSelected && <Check className="h-4 w-4 text-primary" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border/80 bg-background/50 hover:bg-card text-xs font-mono text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
        aria-expanded={isOpen}
        aria-label="Select language and region"
      >
        <Globe className="h-3.5 w-3.5 text-muted-foreground" />
        <span>{languageNames[currentLang]}</span>
        <span className="text-muted-foreground">({currentRegion})</span>
        <ChevronDown className="h-3 w-3 text-muted-foreground" />
      </button>

      {isOpen && (
        <div className="absolute end-0 mt-2 w-64 rounded-2xl bg-card border border-border/80 shadow-2xl p-3 z-50 space-y-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground px-2 block mb-1">
              Language & Region
            </span>
            <div className="space-y-1">
              {availableConfigurations.map((config) => {
                const isSelected = locale === config.code;
                return (
                  <button
                    key={config.code}
                    onClick={() => {
                      setLocale(config.code);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs text-start transition-colors ${
                      isSelected
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span>{languageNames[config.lang]}</span>
                      <span className="text-[10px] text-muted-foreground">
                        Region: {regionNames[config.region]}
                      </span>
                    </div>
                    {isSelected && <Check className="h-4 w-4 text-primary" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-border/60 text-[10px] text-muted-foreground px-2 font-mono">
            Current: {dictionary.regional.regionName} • {dictionary.regional.currency}
          </div>
        </div>
      )}
    </div>
  );
}
