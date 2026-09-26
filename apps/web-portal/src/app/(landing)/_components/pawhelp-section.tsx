'use client';

import React from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { HandCoins, ArrowUpRight } from 'lucide-react';
import { Reveal, CtaAction, ComingSoonTag } from './landing-ui';

const pad = (n: number) => String(n).padStart(2, '0');

function Eyebrow({ pill, index, total, chapterLabel }: { pill: string; index: number; total: number; chapterLabel: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
      <span className="rounded-md bg-primary/10 px-2.5 py-1 text-primary shadow-2xs">{pill}</span>
      <span aria-hidden className="font-normal text-primary/40">•</span>
      <span className="font-mono font-semibold text-neutral-600">
        {chapterLabel} {pad(index)} / {pad(total)}
      </span>
    </div>
  );
}

function StoryThread() {
  return (
    <div aria-hidden className="relative z-10 flex h-28 justify-center py-2">
      <svg viewBox="0 0 12 104" className="h-full w-3 overflow-visible text-primary">
        <path d="M6 0V96" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.5" />
        <circle cx="6" cy="100" r="4" className="fill-white stroke-primary" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function Campaign({ title, org, raised, goal, isId }: { title: string; org: string; raised: number; goal: number; isId: boolean }) {
  const pct = Math.min(100, Math.round((raised / goal) * 100));
  const fmt = (n: number) => `Rp${(n / 1_000_000).toFixed(1)}jt`;
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-300/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7">
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />
      <div className="mb-4 flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <HandCoins className="h-5 w-5" />
        </span>
        <ComingSoonTag isId={isId} />
      </div>
      <h3 className="font-heading text-lg font-bold text-neutral-900">{title}</h3>
      <p className="mt-1 font-mono text-xs text-neutral-600">{org}</p>

      <div className="mt-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-2 flex items-center justify-between font-mono text-xs">
          <span className="font-bold text-neutral-900">{fmt(raised)}</span>
          <span className="text-neutral-600">{isId ? 'dari' : 'of'} {fmt(goal)}</span>
        </div>
      </div>

      <CtaAction
        href="/pawhelp"
        available={false}
        isId={isId}
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-heading text-sm font-bold text-white shadow-sm transition-all hover:bg-primary/90"
      >
        {isId ? 'Donasi sekarang' : 'Donate now'} <ArrowUpRight className="h-4 w-4" />
      </CtaAction>
    </div>
  );
}

export function PawHelpSection() {
  const { locale } = useLocale();
  const isId = locale.startsWith('id');
  const chapterWord = isId ? 'Bab' : 'Chapter';

  return (
    <div className="relative overflow-hidden border-t border-neutral-300/60 bg-white py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      />
      <StoryThread />

      <section id="pawhelp" aria-labelledby="pawhelp-title" className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12">
        <Reveal>
          <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:mb-14 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <Eyebrow pill="PawHelp" index={9} total={11} chapterLabel={chapterWord} />
              <h2 id="pawhelp-title" className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-neutral-900 sm:text-5xl">
                {isId ? 'Bantu satu hewan, satu donasi sekaligus.' : 'Help one animal, one donation at a time.'}
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="border-l-2 border-primary pl-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isId
                  ? 'Galang dana perawatan darurat dan operasional shelter, dibayar aman lewat Midtrans.'
                  : 'Fund emergency care and shelter operations, paid securely through Midtrans.'}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal>
            <Campaign
              title={isId ? 'Operasi darurat Luna' : "Luna's emergency surgery"}
              org={isId ? 'Shelter Kasih Sayang' : 'Kasih Sayang Shelter'}
              raised={7_200_000}
              goal={12_000_000}
              isId={isId}
            />
          </Reveal>
          <Reveal delay={120}>
            <Campaign
              title={isId ? 'Pakan bulanan shelter' : 'Monthly shelter feed'}
              org={isId ? 'Komunitas Peduli Satwa' : 'Peduli Satwa Community'}
              raised={4_500_000}
              goal={10_000_000}
              isId={isId}
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
