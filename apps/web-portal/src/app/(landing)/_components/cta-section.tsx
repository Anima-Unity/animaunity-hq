'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { ArrowUpRight, Sparkles, User, Building, Stethoscope } from 'lucide-react';
import { Reveal, THEME } from './landing-ui';

const ROLES = [
  { key: 'adopters', icon: User, theme: THEME.relationships },
  { key: 'shelters', icon: Building, theme: THEME.community },
  { key: 'vets', icon: Stethoscope, theme: THEME.integration },
] as const;

export function CtaSection() {
  const { dictionary } = useLocale();
  const { cta } = dictionary;

  return (
    <section className="py-28 bg-background border-t border-border/40 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <Reveal>
          {/* Gradient hairline border */}
          <div className="rounded-3xl bg-linear-to-br from-amber-400/40 via-rose-400/30 to-violet-400/40 p-px shadow-2xl">
            <div className="relative space-y-12 overflow-hidden rounded-[23px] bg-card p-10 sm:p-16 lg:p-20">
              {/* Ambient wash + orbit */}
              <div
                aria-hidden
                className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-violet-400/10 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] animate-spin rounded-full border border-dashed border-border/60 [animation-duration:90s] motion-reduce:animate-none"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-rose-500" />
              </div>

              <div className="relative max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono uppercase tracking-widest font-bold">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{cta.pill}</span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tighter">{cta.title}</h2>
                <p className="text-base sm:text-lg text-muted-foreground font-light leading-relaxed">
                  {cta.description}
                </p>
              </div>

              <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
                {ROLES.map((role, i) => {
                  const Icon = role.icon;
                  const roleData = cta.roles[role.key];
                  return (
                    <Reveal key={role.key} delay={i * 120} className="h-full">
                      <div
                        className={`group relative h-full space-y-3 overflow-hidden rounded-2xl border border-border/80 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${role.theme.hoverBorder}`}
                      >
                        <div aria-hidden className={`absolute inset-x-0 top-0 h-0.5 ${role.theme.dot}`} />
                        <div className="flex items-center justify-between">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${role.theme.soft} ${role.theme.text}`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="text-[10px] font-bold text-muted-foreground/60">0{i + 1}</span>
                        </div>
                        <div className={`font-bold ${role.theme.text}`}>{roleData.title}</div>
                        <p className="font-sans text-xs leading-relaxed text-muted-foreground">{roleData.desc}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <div className="relative pt-6 border-t border-border/60">
                <Link
                  href="/register"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-4 font-mono text-sm font-extrabold uppercase tracking-wider text-primary-foreground shadow-xl shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-primary/30 active:scale-[0.98]"
                >
                  <span
                    aria-hidden
                    className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-primary-foreground/20 transition-all duration-700 group-hover:left-[150%]"
                  />
                  <span className="relative">{cta.button}</span>
                  <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
