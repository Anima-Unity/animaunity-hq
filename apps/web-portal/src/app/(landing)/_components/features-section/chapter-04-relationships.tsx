import React from 'react';
import { HeartHandshake, Check } from 'lucide-react';
import { Reveal } from '../landing-ui';
import { Eyebrow, ChapterTitle } from './features-types-and-utils';

interface ThreadStep {
  label: string;
  title: string;
  badge: string;
  tone: 'done' | 'current' | 'live';
}

interface Chapter04Props {
  relationshipsDeepDive: {
    pill: string;
    title: string;
    desc: string;
  };
  thread: readonly ThreadStep[];
  chapterWord: string;
  isId: boolean;
}

export function Chapter04Relationships({
  relationshipsDeepDive,
  thread,
  chapterWord,
  isId,
}: Chapter04Props) {
  return (
    <section
      id="relationships"
      aria-labelledby="relationships-title"
      className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <Reveal className="order-2 lg:order-1 lg:col-span-6">
          <div className="rounded-3xl border border-neutral-300/80 bg-white/95 p-5 shadow-xl shadow-primary/5 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-neutral-200 pb-4">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <HeartHandshake className="h-3.5 w-3.5" />
                </span>
                <span className="font-heading text-xs font-black uppercase tracking-wider text-neutral-900">
                  {isId ? 'Perjalanan perwalian' : 'Guardianship journey'}
                </span>
              </div>
              <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
                {isId ? 'Contoh alur' : 'Sample flow'}
              </span>
            </div>

            <ol className="space-y-4 pl-10 font-mono text-xs">
              {thread.map((step, idx) => {
                const done = step.tone === 'done';
                const current = step.tone === 'current';
                const live = step.tone === 'live';
                const isLast = idx === thread.length - 1;
                return (
                  <li key={step.label} aria-current={current ? 'step' : undefined} className="relative">
                    {!isLast && (
                      <span
                        aria-hidden
                        className={`absolute -left-7 top-1/2 h-[calc(100%+1rem)] ${
                          done ? 'w-px bg-primary' : 'border-l border-dashed border-neutral-300'
                        }`}
                      />
                    )}

                    <span
                      aria-hidden
                      className={`absolute -left-10 top-1/2 z-10 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border-2 ${
                        done ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-primary bg-white'
                      }`}
                    >
                      {done ? (
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      ) : (
                        <>
                          {live && (
                            <span className="absolute inset-0 animate-ping rounded-full bg-primary/30 motion-reduce:hidden" />
                          )}
                          <span className="relative h-2 w-2 rounded-full bg-primary" />
                        </>
                      )}
                    </span>

                    <div
                      className={`flex items-center justify-between gap-3 rounded-2xl border bg-white p-4 transition-transform duration-300 hover:translate-x-1 motion-reduce:transition-none motion-reduce:hover:translate-x-0 ${
                        current ? 'border-primary shadow-xs' : 'border-neutral-200'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <span
                          className={`block text-[10px] uppercase ${
                            current ? 'font-bold text-primary' : 'text-neutral-600'
                          }`}
                        >
                          {step.label}
                        </span>
                        <span className="font-bold text-neutral-900">{step.title}</span>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] font-bold ${
                          done
                            ? 'border border-emerald-200/60 bg-emerald-50 text-emerald-700'
                            : 'bg-primary/10 text-primary'
                        }`}
                      >
                        {live && (
                          <span className="h-1.5 w-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
                        )}
                        {step.badge}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>

        <Reveal delay={150} className="order-1 space-y-6 lg:order-2 lg:col-span-6">
          <Eyebrow pill={relationshipsDeepDive.pill} index={4} chapterLabel={chapterWord} />
          <ChapterTitle id="relationships-title" size="md">
            {relationshipsDeepDive.title}
          </ChapterTitle>
          <p className="font-sans text-base leading-relaxed text-neutral-600">
            {relationshipsDeepDive.desc}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
