'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { Shield } from 'lucide-react';

export function Footer() {
  const { dictionary } = useLocale();
  const { regional } = dictionary;

  return (
    <footer className="py-16 bg-background border-t border-border/60 text-xs font-mono text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <span className="font-bold text-foreground block">ANIMA UNITY OS</span>
              <span className="text-[10px]">REGION: {regional.regionName} ({regional.currency})</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-[11px] font-bold uppercase">
            <a href="#ecosystem" className="hover:text-primary transition-colors">Ecosystem</a>
            <a href="#identity" className="hover:text-primary transition-colors">Identity</a>
            <a href="#relationships" className="hover:text-primary transition-colors">Relationships</a>
            <a href="#integration" className="hover:text-primary transition-colors">Integration</a>
            <a href="#community" className="hover:text-primary transition-colors">Community</a>
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px]">
          <span>© 2026 Anima Unity Inc. All rights reserved.</span>
          <span className="text-primary font-bold">SYSTEM STATUS: OPERATIONAL</span>
        </div>
      </div>
    </footer>
  );
}
