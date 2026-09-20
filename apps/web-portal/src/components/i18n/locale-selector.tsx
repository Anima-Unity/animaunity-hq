'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLocale } from './locale-provider';
import { LocaleCode } from '@/lib/i18n/dictionaries';
import { Globe, ChevronDown, Check, Sparkles } from 'lucide-react';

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
          className="w-full flex items-center justify-between px-4 py-3 rounded-2xl border border-border/80 bg-background/80 backdrop-blur-md text-xs font-mono text-foreground hover:border-primary/50 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 text-primary shrink-0" />
            <span className="font-bold">{languageNames[currentLang]}</span>
            <span className="text-muted-foreground">[{currentRegion}]</span>
          </div>
          <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="p-2 rounded-2xl bg-card border border-border/80 space-y-1 shadow-lg">
            <div className="flex items-center justify-between px-3 py-1.5 border-b border-border/60 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">
                Language & Region Configuration
              </span>
              <Sparkles className="h-3 w-3 text-primary" />
            </div>
            {availableConfigurations.map((config) => {
              const isSelected = locale === config.code;
              return (
                <button
                  key={config.code}
                  onClick={() => {
                    setLocale(config.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs text-start transition-all ${
                    isSelected
                      ? 'bg-primary text-primary-foreground font-bold shadow-xs'
                      : 'hover:bg-accent/60 text-foreground'
                  }`}
                >
                  <div className="flex flex-col">
                    <span>{languageNames[config.lang]}</span>
                    <span className={`text-[10px] font-mono ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                      Region: {regionNames[config.region]}
                    </span>
                  </div>
                  {isSelected && <Check className="h-4 w-4 text-primary-foreground shrink-0" />}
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
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-background/60 hover:bg-card text-xs font-mono text-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shadow-xs"
        aria-expanded={isOpen}
        aria-label="Select language and region"
      >
        <Globe className="h-3.5 w-3.5 text-primary" />
        <span className="font-semibold">{languageNames[currentLang]}</span>
        <span className="text-muted-foreground">({currentRegion})</span>
        <ChevronDown className={`h-3 w-3 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute end-0 mt-2 w-72 rounded-2xl bg-card border border-border/80 shadow-2xl p-3 z-50 space-y-2">
          <div className="flex items-center justify-between px-2.5 py-1 border-b border-border/60">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">
              Locale Resolver
            </span>
            <span className="text-[9px] font-mono bg-primary/10 text-primary px-1.5 py-0.5 rounded">
              i18n System
            </span>
          </div>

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
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs text-start transition-all ${
                    isSelected
                      ? 'bg-primary text-primary-foreground font-bold shadow-xs'
                      : 'hover:bg-accent/60 text-foreground'
                  }`}
                >
                  <div className="flex flex-col">
                    <span>{languageNames[config.lang]}</span>
                    <span className={`text-[10px] font-mono ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                      Region: {regionNames[config.region]}
                    </span>
                  </div>
                  {isSelected && <Check className="h-4 w-4 text-primary-foreground shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-border/60 text-[10px] text-muted-foreground px-2 font-mono flex items-center justify-between">
            <span>Current: {dictionary.regional.regionName}</span>
            <span className="font-bold text-foreground">{dictionary.regional.currency}</span>
          </div>
        </div>
      )}
    </div>
  );
}
