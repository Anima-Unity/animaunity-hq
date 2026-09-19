'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { ArrowUpRight } from 'lucide-react';

export function CTASection() {
  const { dictionary } = useLocale();
  const { cta } = dictionary;

  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="inline-block px-3 py-1 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-xs font-mono uppercase tracking-widest">
            {cta.pill}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            {cta.title}
          </h2>
          <p className="text-sm sm:text-base opacity-90 leading-relaxed max-w-2xl mx-auto font-light">
            {cta.description}
          </p>

          <div className="pt-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-background text-foreground font-bold text-xs uppercase tracking-wider hover:opacity-95 transition-transform active:scale-95 shadow-xl"
            >
              <span>{cta.button}</span>
              <ArrowUpRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
