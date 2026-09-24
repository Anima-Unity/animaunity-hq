'use client';

import React from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { Shield } from 'lucide-react';
import { THEME } from './landing-ui';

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
    <footer className="relative overflow-hidden border-t border-neutral-300/80 bg-white py-16 font-mono text-xs text-neutral-600">
      <div className="container relative mx-auto space-y-8 px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            {/* Brand seal: the same orbit rings from the Hero and CTA, closing the loop here */}
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
              <div className="motion-safe:animate-spin absolute inset-0 z-0 rounded-full border border-dashed border-primary/30 [animation-duration:18s]" />
              <div className="motion-safe:animate-spin absolute inset-[3px] z-0 rounded-full border border-neutral-200 [animation-direction:reverse] [animation-duration:28s]" />
              <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
                <Shield className="h-4 w-4" />
              </div>
            </div>
            <div>
              <span className="font-heading block text-sm font-extrabold text-neutral-900">
                ANIMA UNITY
              </span>
              <span className="text-[10px] text-neutral-600">
                {isId ? 'Wilayah' : 'Region'}: {regional.regionName} ({regional.currency})
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[11px] font-bold">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group flex items-center gap-1.5 transition-colors hover:text-primary"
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
          <span className="font-sans text-xs text-neutral-600">
            {isId
              ? 'Dibangun dengan sepenuh hati untuk hewan dan orang-orang yang merawatnya.'
              : 'Built with care for animals and the people who look after them.'}
          </span>
        </div>
      </div>
    </footer>
  );
}
