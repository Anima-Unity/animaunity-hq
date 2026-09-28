import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, LucideIcon } from 'lucide-react';
import { Reveal } from '../landing-ui';
import { pad, TOTAL_CHAPTERS, FOCUS_RING } from './features-types-and-utils';

export interface OverviewCardItem {
  id?: string;
  icon: LucideIcon;
  data: {
    pill: string;
    title: string;
    desc: string;
    linkText: string;
  };
}

interface Chapter05Props {
  overviewCards: OverviewCardItem[];
  chapterWord: string;
  isId: boolean;
}

export function Chapter05Integration({ overviewCards, chapterWord, isId }: Chapter05Props) {
  return (
    <section
      id="integration"
      aria-label={isId ? 'Integrasi dan komunitas' : 'Integration and community'}
      className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12"
    >
      <Reveal>
        <div className="mb-8 flex items-center gap-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
            {chapterWord} {pad(5)} / {pad(TOTAL_CHAPTERS)}
          </span>
          <span aria-hidden className="h-px flex-1 bg-neutral-200" />
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {overviewCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <Reveal key={card.data.title} delay={i * 120} className="h-full">
              <div
                id={card.id}
                className="group relative flex h-full scroll-mt-28 flex-col gap-6 overflow-hidden rounded-3xl border border-neutral-300/80 bg-white p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-10"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-dashed border-primary/25"
                />

                <div className="relative inline-flex w-fit items-center gap-2 rounded-md bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                  <Icon className="h-3.5 w-3.5" />
                  <span>{card.data.pill}</span>
                </div>
                <h3 className="relative font-heading text-2xl font-bold text-neutral-900 sm:text-3xl">
                  {card.data.title}
                </h3>
                <p className="relative font-sans text-sm leading-relaxed text-neutral-600">{card.data.desc}</p>

                <div className="relative mt-auto pt-2">
                  <Link
                    href="/register"
                    className={`inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 font-heading text-sm font-bold text-neutral-900 transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white motion-reduce:transition-none ${FOCUS_RING}`}
                  >
                    <span>{card.data.linkText}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </Link>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
