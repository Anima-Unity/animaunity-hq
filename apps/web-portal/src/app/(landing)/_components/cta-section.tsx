'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, PawPrint } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

export function CtaSection() {
  const { dictionary } = useLocale();
  const { cta } = dictionary;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-emerald-50/80 py-20 sm:py-28 text-center select-none">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ICON BADGE */}
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800 shadow-xs">
          <PawPrint className="h-6 w-6" />
        </div>

        <h2 className="font-handwriting text-4xl sm:text-5xl lg:text-6xl font-bold text-emerald-950 tracking-tight">
          {cta?.title || 'Be part of a kinder world.'}
        </h2>
        
        <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-lg mx-auto leading-relaxed">
          {cta?.description || 'Together, we can build a connected identity and care ecosystem for every animal.'}
        </p>

        {/* ACTION BUTTON */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition-all hover:bg-emerald-800 active:scale-[0.98]"
          >
            <span>{cta?.button || 'Get Started'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* DECORATIVE HANDWRITING ACCENT */}
        <div className="mt-8 font-handwriting text-2xl sm:text-3xl font-bold text-emerald-800/80 -rotate-2">
          Every animal counts! ♡
        </div>

      </div>
    </section>
  );
}
