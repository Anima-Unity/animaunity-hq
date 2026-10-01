'use client';

import React from 'react';
import { Building2, Megaphone, PawPrint, UsersRound, TrendingUp } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

// Teks (label, deskripsi, template growth) ada di impact-metrics.dictionary.ts.
// Urutan harus sama dengan dictionary.items.
const metrics = [
  {
    icon: PawPrint,
    value: '120K+',
    growth: '32%',
    iconClass: 'bg-emerald-100/80 text-emerald-600',
    growthClass: 'text-emerald-600',
  },
  {
    icon: UsersRound,
    value: '45K+',
    growth: '28%',
    iconClass: 'bg-pink-100/80 text-pink-500',
    growthClass: 'text-emerald-600',
  },
  {
    icon: Building2,
    value: '1,2K+',
    growth: '41%',
    iconClass: 'bg-sky-100/80 text-sky-600',
    growthClass: 'text-emerald-600',
  },
  {
    icon: Megaphone,
    value: '850+',
    growth: '56%',
    iconClass: 'bg-orange-100/80 text-orange-500',
    growthClass: 'text-emerald-600',
  },
];

export function ImpactMetrics() {
  const { dictionary } = useLocale();
  const t = dictionary.impactMetrics;

  return (
    <section className="relative z-20 -mt-10 sm:-mt-16 px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl rounded-[28px] sm:rounded-[36px] border border-white/90 bg-white/95 p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(6,78,59,0.08)] backdrop-blur-xl">
        {/* Decorative Floating Leaves */}
        <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 hidden sm:flex flex-col gap-2 opacity-60">
          <span className="text-xl rotate-[-20deg]">🍃</span>
          <span className="text-sm rotate-[15deg] ml-2">🌿</span>
        </div>
        <div className="pointer-events-none absolute right-4 bottom-4 hidden sm:flex flex-col gap-1 opacity-60">
          <span className="text-lg rotate-[35deg]">🍃</span>
        </div>

        {/* Floating Doodle Text */}
        <div
          className="absolute right-6 top-4 sm:top-6 rotate-[6deg] text-right font-handwriting font-black pointer-events-none select-none z-10"
          style={{ color: 'var(--color-brand-dark, #064E3B)' }}
        >
          <span className="block text-sm sm:text-base lg:text-lg leading-tight">{t.doodleLine1}</span>
          <span className="block text-base sm:text-lg lg:text-xl font-black leading-tight">
            {t.doodleLine2}
          </span>
          <div className="flex items-center justify-end gap-1 text-rose-400 text-xs sm:text-sm font-normal -mt-0.5">
            <span>↓</span> <span>♡</span>
          </div>
        </div>

        {/* Grid Metrics */}
        <div className="grid gap-6 md:gap-0 md:grid-cols-2 lg:grid-cols-4 pt-2">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            const item = t.items[index];

            return (
              <div
                key={metric.value}
                className={[
                  'relative flex flex-col justify-between px-2 sm:px-4 py-2 lg:px-6',
                  index !== 0
                    ? 'border-t border-slate-100/80 md:border-t-0 md:border-l md:border-slate-100/80'
                    : '',
                ].join(' ')}
              >
                <div>
                  <div
                    className={`mb-4 grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-300 hover:scale-105 ${metric.iconClass}`}
                  >
                    <Icon className="h-6 w-6 stroke-[2.2]" />
                  </div>

                  <div
                    className="text-3xl sm:text-4xl font-black tracking-tight"
                    style={{ color: 'var(--color-neutral-900, #0F172A)' }}
                  >
                    {metric.value}
                  </div>

                  <div
                    className="mt-1 text-sm font-bold tracking-wide"
                    style={{ color: 'var(--color-brand-dark, #064E3B)' }}
                  >
                    {item.label}
                  </div>

                  <p
                    className="mt-2.5 max-w-xs text-xs sm:text-sm leading-relaxed font-medium"
                    style={{ color: 'var(--color-neutral-600, #64748B)' }}
                  >
                    {item.description}
                  </p>
                </div>

                <div className={`mt-4 inline-flex items-center gap-1.5 text-xs font-bold ${metric.growthClass}`}>
                  <TrendingUp className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>{t.growthTemplate.replace('{value}', metric.growth)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ImpactMetrics;
