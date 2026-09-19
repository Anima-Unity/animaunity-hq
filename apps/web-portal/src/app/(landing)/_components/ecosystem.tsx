'use client';

import React from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { ShieldCheck, HeartHandshake, Stethoscope, Users } from 'lucide-react';

export function EcosystemSection() {
  const { dictionary } = useLocale();
  const { cta } = dictionary;

  const pillars = [
    {
      icon: ShieldCheck,
      title: cta.roles.adopters.title,
      desc: cta.roles.adopters.desc,
    },
    {
      icon: HeartHandshake,
      title: cta.roles.shelters.title,
      desc: cta.roles.shelters.desc,
    },
    {
      icon: Stethoscope,
      title: cta.roles.vets.title,
      desc: cta.roles.vets.desc,
    },
    {
      icon: Users,
      title: dictionary.hero.pillars.community,
      desc: dictionary.meta.description,
    },
  ];

  return (
    <section id="ecosystem" className="py-20 border-t border-border/40 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary block mb-2">
            {dictionary.nav.ecosystem}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {dictionary.hero.titleLead} {dictionary.hero.titleHighlight} {dictionary.hero.titleEnd}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-border/60 bg-background/50 hover:bg-card transition-colors shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
