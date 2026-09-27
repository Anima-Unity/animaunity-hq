'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLocale } from './locale-provider';
import { LocaleCode } from '@/lib/i18n/dictionaries';
import { Globe, ChevronDown, Check } from 'lucide-react';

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
      className={`relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-start text-xs transition-colors ${
        isSelected ? 'bg-primary/10 font-bold text-neutral-900' : 'text-neutral-700 hover:bg-neutral-100'
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-2 start-0 w-1 rounded-full bg-primary ${
          isSelected ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <span
        className={`relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-lg font-mono text-[10px] font-bold transition-colors ${
          isSelected ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-600'
        }`}
      >
        <span
          aria-hidden
          className={`absolute left-1 top-1 h-1 w-1.5 rounded-[1.5px] bg-white/40 transition-opacity ${
            isSelected ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {region}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="font-sans font-medium text-neutral-900">{langName}</span>
        <span className="font-sans text-[10px] text-neutral-500">Wilayah: {regionName}</span>
      </span>
      {isSelected && (
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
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
    ru: 'Русский',
    zh: '中文',
    tr: 'Türkçe',
    ja: '日本語',
    ms: 'Bahasa Melayu',
  };

  const regionNames: Record<string, string> = {
    ID: 'Indonesia',
    US: 'United States',
    GB: 'United Kingdom',
    RU: 'Rusia',
    CN: 'China',
    TR: 'Turki (Istanbul)',
    JP: 'Jepang',
    MY: 'Malaysia',
  };

  const currentLang = locale.split('-')[0];
  const currentRegion = locale.split('-')[1];

  const availableConfigurations: { code: LocaleCode; lang: string; region: string }[] = [
    { code: 'id-ID', lang: 'id', region: 'ID' },
    { code: 'en-ID', lang: 'en', region: 'ID' },
    { code: 'en-US', lang: 'en', region: 'US' },
    { code: 'en-GB', lang: 'en', region: 'GB' },
    { code: 'ru-RU', lang: 'ru', region: 'RU' },
    { code: 'zh-CN', lang: 'zh', region: 'CN' },
    { code: 'tr-TR', lang: 'tr', region: 'TR' },
    { code: 'ja-JP', lang: 'ja', region: 'JP' },
    { code: 'ms-MY', lang: 'ms', region: 'MY' },
  ];

  const renderOptions = () =>
    availableConfigurations.map((config) => (
      <ConfigOption
        key={config.code}
        langName={languageNames[config.lang] || config.lang}
        regionName={regionNames[config.region] || config.region}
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
          className="flex w-full items-center justify-between rounded-xl border border-neutral-300 bg-white px-4 py-3 font-sans text-xs font-semibold text-neutral-900 transition-colors hover:border-neutral-400 active:bg-neutral-50"
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
              <span
                aria-hidden
                className={`absolute inset-0 rounded-full border border-dashed border-primary/40 transition-opacity duration-300 [animation-duration:6s] ${
                  isOpen ? 'motion-safe:animate-spin opacity-100' : 'opacity-50'
                }`}
              />
              <Globe className="relative h-4 w-4 text-primary" />
            </span>
            <span>{languageNames[currentLang] || currentLang}</span>
            <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-neutral-600">
              {currentRegion}
            </span>
          </div>
          <ChevronDown
            className={`h-4 w-4 text-neutral-500 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isOpen && (
          <div className="space-y-1 rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none">
            <div role="listbox" className="max-h-60 overflow-y-auto space-y-1 pr-1">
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
        className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white py-2 pl-3 pr-2.5 font-sans text-xs font-semibold text-neutral-900 shadow-xs transition-colors hover:border-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Select language and region"
      >
        <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
          <span
            aria-hidden
            className={`absolute inset-0 rounded-full border border-dashed border-primary/40 transition-opacity duration-300 [animation-duration:6s] ${
              isOpen ? 'motion-safe:animate-spin opacity-100' : 'opacity-50'
            }`}
          />
          <Globe className="relative h-3.5 w-3.5 text-primary" />
        </span>
        <span>{languageNames[currentLang] || currentLang}</span>
        <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-neutral-600">
          {currentRegion}
        </span>
        <ChevronDown
          className={`h-3 w-3 text-neutral-500 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute end-0 z-50 mt-2 w-72 space-y-2 rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 motion-reduce:animate-none">
          <div role="listbox" className="max-h-72 overflow-y-auto space-y-1 pr-1">
            {renderOptions()}
          </div>

          <div className="flex items-center justify-between border-t border-neutral-100 px-2 pt-2 text-[10px] text-neutral-500">
            <span>Aktif: {dictionary.regional.regionName}</span>
            <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 font-mono font-bold text-neutral-700">
              {dictionary.regional.currency}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
