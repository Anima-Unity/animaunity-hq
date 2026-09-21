'use client';

import React from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { Shield } from 'lucide-react';
import { THEME } from './landing-ui';

const DISPLAY = 'font-[family-name:var(--font-space-grotesk)]';

export function Footer() {
  const { dictionary, locale } = useLocale();
  const { regional, nav } = dictionary;
  const isId = locale.startsWith('id');

  const links = [
    { href: '#ecosystem', label: nav.ecosystem, dot: 'bg-primary' },
    { href: '#identity', label: nav.identity, dot: THEME.identity.dot },
    { href: '#relationships', label: nav.relationships, dot: THEME.relationships.dot },
    { href: '#integration', label: nav.integration, dot: THEME.integration.dot },
    { href: '#community', label: nav.community, dot: THEME.community.dot },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background py-16 font-mono text-xs text-muted-foreground">
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 -bottom-[0.2em] select-none whitespace-nowrap text-center text-[14vw] font-bold leading-none tracking-tighter text-foreground/[0.03] ${DISPLAY}`}
      >
        ANIMA UNITY
      </div>

      <div className="container relative mx-auto space-y-8 px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            {/* Ganti dengan aset mascot resmi Anima Unity bila sudah tersedia */}
            <div className="flex h-8 w-8 items-center justify-center rounded-control bg-primary text-primary-foreground">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <span className={`block text-sm font-bold text-foreground ${DISPLAY}`}>ANIMA UNITY</span>
              <span className="text-[10px]">
                {isId ? 'Wilayah' : 'Region'}: {regional.regionName} ({regional.currency})
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[11px] font-bold">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group flex items-center gap-1.5 transition-colors hover:text-primary-ink"
              >
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 scale-0 rounded-full transition-transform duration-200 group-hover:scale-100 ${link.dot}`}
                />
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-[10px] sm:flex-row">
          <span>
            © 2026 Anima Unity. {isId ? 'Hak cipta dilindungi.' : 'All rights reserved.'}
          </span>
          <span className="font-sans text-xs">
            {isId
              ? 'Dibangun dengan sepenuh hati untuk hewan dan orang-orang yang merawatnya.'
              : 'Built with care for animals and the people who look after them.'}
          </span>
        </div>
      </div>
    </footer>
  );
}
