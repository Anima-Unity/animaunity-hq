'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { ArrowUpRight, Sparkles, User, Building, Stethoscope } from 'lucide-react';

export function CtaSection() {
  const { dictionary } = useLocale();
  const { cta } = dictionary;

  return (
    <section className="py-28 bg-background border-t border-border/40 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="p-10 sm:p-16 lg:p-20 rounded-3xl bg-card border border-border/80 shadow-2xl space-y-12">
          
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono uppercase tracking-widest font-bold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{cta.pill}</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tighter">
              {cta.title}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground font-light leading-relaxed">
              {cta.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="p-6 rounded-2xl bg-background border border-border/80 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold">
                <User className="h-4 w-4" />
                <span>{cta.roles.adopters.title}</span>
              </div>
              <p className="text-muted-foreground font-sans text-xs leading-relaxed">
                {cta.roles.adopters.desc}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-background border border-border/80 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Building className="h-4 w-4" />
                <span>{cta.roles.shelters.title}</span>
              </div>
              <p className="text-muted-foreground font-sans text-xs leading-relaxed">
                {cta.roles.shelters.desc}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-background border border-border/80 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Stethoscope className="h-4 w-4" />
                <span>{cta.roles.vets.title}</span>
              </div>
              <p className="text-muted-foreground font-sans text-xs leading-relaxed">
                {cta.roles.vets.desc}
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-border/60">
            <Link
              href="/register"
              className="px-8 py-4 rounded-full bg-primary text-primary-foreground text-sm font-mono uppercase tracking-wider font-extrabold shadow-xl hover:shadow-primary/25 hover:scale-[1.02] active:scale-98 transition-all inline-flex items-center gap-2"
            >
              <span>{cta.button}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
