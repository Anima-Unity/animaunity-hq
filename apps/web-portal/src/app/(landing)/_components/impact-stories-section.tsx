'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { formatNumber } from '@/lib/i18n/formatters';
import {
  ArrowUpRight,
  Shield,
  Building2,
  Activity,
  PawPrint,
  Handshake,
  FileCheck2,
  Users,
} from 'lucide-react';
import { CountUp, Reveal, THEME } from './landing-ui';

export function ImpactStoriesSection() {
  const { dictionary, locale } = useLocale();
  const { regional } = dictionary;
  const story = regional.featuredStory;
  const isId = locale.startsWith('id');

  const metrics = [
    {
      icon: PawPrint,
      theme: THEME.identity,
      value: 12000,
      format: (n: number) => `${formatNumber(n, locale)}+`,
      label: isId ? 'Hewan Terhubung' : 'Animals Connected',
    },
    {
      icon: Handshake,
      theme: THEME.integration,
      value: regional.partnerCount,
      format: (n: number) => `${formatNumber(n, locale)}+`,
      label: `${isId ? 'Mitra Kesejahteraan' : 'Welfare Partners'} (${regional.regionName})`,
    },
    {
      icon: FileCheck2,
      theme: THEME.relationships,
      value: 100,
      format: (n: number) => `${n}%`,
      label: isId ? 'Kontrak Ditandatangani' : 'Signed Contracts',
    },
    {
      icon: Users,
      theme: THEME.community,
      value: 3400,
      format: (n: number) => formatNumber(n, locale),
      label: isId ? 'Anggota Komunitas' : 'Community Members',
    },
  ];

  return (
    <section id="impact" className="py-28 bg-background border-t border-border/40 relative overflow-hidden scroll-mt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-violet-400/10 blur-3xl"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 space-y-24 relative z-10">
        {/* IMPACT METRICS TELEMETRY */}
        <div className="space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold flex items-center gap-2">
              <Activity className="h-4 w-4 animate-pulse motion-reduce:animate-none" />
              <span>
                {isId ? 'Kontinuitas Terukur' : 'Measurable Continuity'} • {regional.regionName}
              </span>
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tighter">
              {isId ? 'Membangun Kepercayaan Melalui Angka Nyata.' : 'Building Trust Through Real Numbers.'}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={i} delay={i * 100} className="h-full">
                  <div
                    className={`group relative h-full overflow-hidden rounded-3xl border border-border/80 bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${m.theme.hoverBorder}`}
                  >
                    <div aria-hidden className={`absolute inset-x-0 top-0 h-1 opacity-70 ${m.theme.dot}`} />
                    <div
                      aria-hidden
                      className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-50 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${m.theme.wash}`}
                    />
                    <div
                      className={`relative mb-6 flex h-10 w-10 items-center justify-center rounded-xl ${m.theme.soft} ${m.theme.text}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="relative font-mono text-4xl font-black tabular-nums text-foreground lg:text-3xl xl:text-5xl">
                      <CountUp value={m.value} format={m.format} />
                    </div>
                    <div
                      className={`relative mt-2 font-mono text-xs font-bold uppercase tracking-wider ${m.theme.text}`}
                    >
                      {m.label}
                    </div>
                    <span
                      aria-hidden
                      className={`absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-700 group-hover:w-full ${m.theme.dot}`}
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* FEATURED EDITORIAL STORIES */}
        <div className="pt-12 border-t border-border/60 space-y-12">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">
                {isId ? 'Kisah Nyata Terhubung' : 'Real Lives Connected'} • {regional.regionName}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight">
                {isId ? 'Ekosistem Ini Ada untuk Kehidupan Nyata.' : 'This Ecosystem Exists for Real Stories.'}
              </h2>
            </div>
            <Link
              href="/register"
              className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-primary hover:underline"
            >
              <span>{isId ? 'Lihat Direktori Ekosistem' : 'View Ecosystem Directory'}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <Reveal className="md:col-span-7 h-full">
              <div
                className={`relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-3xl border bg-card p-8 shadow-xl sm:p-10 ${THEME.identity.border} ${THEME.identity.glow}`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-6 top-2 select-none font-serif text-[10rem] leading-none text-foreground/[0.05]"
                >
                  “
                </span>
                <div className="relative space-y-4 font-mono">
                  <span className={`text-xs font-bold ${THEME.identity.text}`}>{story.badge}</span>
                  <h3 className="font-sans text-2xl font-bold leading-snug text-foreground sm:text-3xl">
                    {story.quote}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-muted-foreground sm:text-sm">{story.body}</p>
                </div>
                <div className="relative flex items-center justify-between border-t border-border/60 pt-4 font-mono text-xs text-foreground">
                  <span className="flex items-center gap-2">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${THEME.identity.soft} ${THEME.identity.text}`}
                    >
                      <Shield className="h-3.5 w-3.5" />
                    </span>
                    {story.entity}
                  </span>
                  <span className="text-muted-foreground">{story.type}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150} className="md:col-span-5 h-full">
              <div className="group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-border/80 bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-sky-500/50">
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-6 top-2 select-none font-serif text-[8rem] leading-none text-foreground/[0.05]"
                >
                  “
                </span>
                <div className="relative space-y-4 font-mono">
                  <span className={`text-xs font-bold ${THEME.integration.text}`}>
                    {isId ? 'EKOSISTEM GLOBAL' : 'GLOBAL ECOSYSTEM'}
                  </span>
                  <h3 className="font-sans text-2xl font-bold text-foreground">
                    {isId
                      ? '"Transparansi medis yang lengkap memberikan ketenangan pikiran total bagi adopter selter kami."'
                      : '"Complete medical transparency gave our shelter adopters total peace of mind."'}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {isId
                      ? 'Selter terverifikasi menggunakan Anima Unity untuk mendigitalisasi rekam medis, menerbitkan perjanjian yang sah, dan menjaga kontinuitas identitas hewan.'
                      : 'Verified shelters use Anima Unity to digitize medical records, issue binding agreements, and maintain continuous animal identity.'}
                  </p>
                </div>
                <div className="relative flex items-center justify-between border-t border-border/60 pt-4 font-mono text-xs text-foreground">
                  <span className="flex items-center gap-2">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${THEME.integration.soft} ${THEME.integration.text}`}
                    >
                      <Building2 className="h-3.5 w-3.5" />
                    </span>
                    {isId ? 'Mitra Selter Global' : 'Global Shelter Partner'}
                  </span>
                  <span className="text-muted-foreground">{isId ? 'Audit Lolos' : 'Audit Passed'}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
