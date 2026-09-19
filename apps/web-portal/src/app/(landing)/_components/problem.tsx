'use client';

import React from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { FileText, AlertCircle, Link2Off } from 'lucide-react';

export function ProblemSection() {
  const { dictionary } = useLocale();
  const { problem } = dictionary;

  const icons = [FileText, AlertCircle, Link2Off];

  return (
    <section className="py-20 bg-background text-foreground border-t border-border/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-primary block">
            {problem.pill}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {problem.title}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {problem.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problem.cards.map((card, idx) => {
            const Icon = icons[idx] || FileText;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-border/60 bg-card/50 space-y-3 shadow-xs hover:border-border transition-colors"
              >
                <div className="h-9 w-9 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold">{card.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
