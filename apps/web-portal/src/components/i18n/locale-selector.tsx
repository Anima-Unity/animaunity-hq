'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLocale } from './locale-provider';
import { LocaleCode } from '@/lib/i18n/dictionaries';
import { Globe, ChevronDown, Check, Sparkles } from 'lucide-react';

/* Warna chip per region. Statis supaya terdeteksi Tailwind. */
const REGION_TONE: Record<string, string> = {
  ID: 'bg-rose-500/10 text-rose-500',
  US: 'bg-sky-500/10 text-sky-500',
  GB: 'bg-violet-500/10 text-violet-500',
};
const toneOf = (region: string) => REGION_TONE[region] ?? 'bg-muted text-muted-foreground';

interface ConfigOptionProps {
  langName: string;
  regionName: string;
  region: string;
  isSelected: boolean;
  onSelect: () => void;
}

function ConfigOption({ langName, regionName, region, isSelected, onSelect }: ConfigOptionProps) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      onClick={onSelect}
      className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-start text-xs transition-all duration-200 ${
        isSelected
          ? 'bg-secondary font-bold text-foreground ring-1 ring-border'
          : 'text-foreground hover:bg-accent/60'
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-2 start-0 w-0.5 rounded-full bg-primary transition-opacity duration-200 ${
          isSelected ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-bold transition-transform duration-200 group-hover:scale-105 ${toneOf(
          region
        )}`}
      >
        {region}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span>{langName}</span>
        <span className="font-mono text-[10px] font-normal text-muted-foreground">Region: {regionName}</span>
      </span>
      {isSelected && (
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="h-3 w-3" />
        </span>
      )}
    </button>
  );
}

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
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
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

  const renderOptions = () =>
    availableConfigurations.map((config) => (
      <ConfigOption
        key={config.code}
        langName={languageNames[config.lang]}
        regionName={regionNames[config.region]}
        region={config.region}
        isSelected={locale === config.code}
        onSelect={() => {
          setLocale(config.code);
          setIsOpen(false);
        }}
      />
    ));

  if (isMobile) {
    return (
      <div className="w-full space-y-2">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Select language and region"
          className="flex w-full items-center justify-between rounded-2xl border border-border/80 bg-background/80 px-4 py-3 font-mono text-xs text-foreground backdrop-blur-md transition-colors hover:border-primary/50 active:bg-secondary"
        >
          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 shrink-0 text-primary" />
            <span className="font-bold">{languageNames[currentLang]}</span>
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${toneOf(currentRegion)}`}>
              {currentRegion}
            </span>
          </div>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isOpen && (
          <div className="space-y-1 rounded-2xl border border-border/80 bg-card p-2 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none">
            <div className="mb-1 flex items-center justify-between border-b border-border/60 px-3 py-1.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Language & Region Configuration
              </span>
              <Sparkles className="h-3 w-3 text-primary" />
            </div>
            <div role="listbox" className="space-y-1">
              {renderOptions()}
            </div>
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
        className="group inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/60 py-1.5 pl-3 pr-2.5 font-mono text-xs text-foreground shadow-xs backdrop-blur transition-all duration-200 hover:border-primary/40 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Select language and region"
      >
        <Globe className="h-3.5 w-3.5 text-primary transition-transform duration-500 group-hover:rotate-[24deg]" />
        <span className="font-semibold">{languageNames[currentLang]}</span>
        <span className={`rounded px-1 py-0.5 text-[10px] font-bold ${toneOf(currentRegion)}`}>
          {currentRegion}
        </span>
        <ChevronDown
          className={`h-3 w-3 text-muted-foreground transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute end-0 z-50 mt-2 w-72 rounded-2xl bg-linear-to-br from-amber-400/40 via-rose-400/30 to-violet-400/40 p-px shadow-2xl animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 motion-reduce:animate-none">
          <div className="space-y-2 rounded-[15px] bg-card p-3">
            <div className="flex items-center justify-between border-b border-border/60 px-2.5 py-1">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Locale Resolver
              </span>
              <span className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[9px] text-primary">
                i18n System
              </span>
            </div>

            <div role="listbox" className="space-y-1">
              {renderOptions()}
            </div>

            <div className="flex items-center justify-between border-t border-border/60 px-2 pt-2 font-mono text-[10px] text-muted-foreground">
              <span>Current: {dictionary.regional.regionName}</span>
              <span className="rounded bg-secondary px-1.5 py-0.5 font-bold text-foreground">
                {dictionary.regional.currency}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
