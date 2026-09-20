'use client';

import React from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { Shield } from 'lucide-react';
import { THEME } from './landing-ui';

const LINKS = [
  { href: '#ecosystem', label: 'Ecosystem', dot: 'bg-primary' },
  { href: '#identity', label: 'Identity', dot: THEME.identity.dot },
  { href: '#relationships', label: 'Relationships', dot: THEME.relationships.dot },
  { href: '#integration', label: 'Integration', dot: THEME.integration.dot },
  { href: '#community', label: 'Community', dot: THEME.community.dot },
];

export function Footer() {
  const { dictionary } = useLocale();
  const { regional } = dictionary;

  return (
    <footer className="relative overflow-hidden py-16 bg-background border-t border-border/60 text-xs font-mono text-muted-foreground">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-rose-400/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-[0.22em] select-none whitespace-nowrap text-center text-[14vw] font-black leading-none tracking-tighter text-foreground/[0.03]"
      >
        ANIMA UNITY
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-12 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-linear-to-br from-amber-400 via-rose-400 to-violet-400 p-px">
              <div className="flex h-8 w-8 items-center justify-center rounded-[11px] bg-primary font-bold text-primary-foreground">
                <Shield className="h-4 w-4" />
              </div>
            </div>
            <div>
              <span className="font-bold text-foreground block">ANIMA UNITY OS</span>
              <span className="text-[10px]">
                REGION: {regional.regionName} ({regional.currency})
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[11px] font-bold uppercase">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group flex items-center gap-1.5 transition-colors hover:text-primary"
              >
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 scale-0 rounded-full transition-transform duration-300 group-hover:scale-100 ${link.dot}`}
                />
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px]">
          <span>© 2026 Anima Unity Inc. All rights reserved.</span>
          <span className="flex items-center gap-2 font-bold text-emerald-500">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            SYSTEM STATUS: OPERATIONAL
          </span>
        </div>
      </div>
    </footer>
  );
}
