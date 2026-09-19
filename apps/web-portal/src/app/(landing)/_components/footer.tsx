'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';

export function Footer() {
  const { dictionary } = useLocale();
  const { nav } = dictionary;

  return (
    <footer className="py-12 border-t border-border bg-background text-muted-foreground text-xs">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black text-sm">
            A
          </div>
          <span className="font-bold text-foreground tracking-tight text-sm">
            Anima<span className="text-primary font-medium">Unity</span>
          </span>
          <span className="text-muted-foreground ml-2">
            • {dictionary.regional.regionName} ({dictionary.regional.currency})
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 font-mono text-[11px] uppercase">
          <a href="#ecosystem" className="hover:text-foreground transition-colors">
            {nav.ecosystem}
          </a>
          <a href="#identity" className="hover:text-foreground transition-colors">
            {nav.identity}
          </a>
          <a href="#relationships" className="hover:text-foreground transition-colors">
            {nav.relationships}
          </a>
          <a href="#integration" className="hover:text-foreground transition-colors">
            {nav.integration}
          </a>
          <a href="#community" className="hover:text-foreground transition-colors">
            {nav.community}
          </a>
        </nav>

        <div className="font-mono text-[10px] text-muted-foreground">
          © {new Date().getFullYear()} Anima Unity. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
