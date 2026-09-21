'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { ArrowUpRight, Shield, Building2, Activity, PawPrint, Handshake, FileCheck2, Users } from 'lucide-react';
import { Reveal, THEME } from './landing-ui';

const DISPLAY = 'font-[family-name:var(--font-space-grotesk)]';

export function ImpactStoriesSection() {
  const { dictionary, locale } = useLocale();
  const { regional } = dictionary;
  const story = regional.featuredStory;
  const isId = locale.startsWith('id');

  const commitments = [
    {
      icon: PawPrint,
      theme: THEME.identity,
      title: isId ? 'Identitas yang menetap' : 'Identity that stays',
      desc: isId
        ? 'Satu identitas digital yang mengikuti hewan sepanjang hidupnya.'
        : 'One digital identity that follows an animal throughout its life.',
    },
    {
      icon: Handshake,
      theme: THEME.relationships,
      title: isId ? 'Perwalian berkelanjutan' : 'Lasting guardianship',
      desc: isId
        ? 'Setiap perpindahan, dari penyelamat ke shelter hingga adopter, tercatat dengan jelas.'
        : 'Every handover, from rescuer to shelter to adopter, is clearly recorded.',
    },
    {
      icon: FileCheck2,
      theme: THEME.integration,
      title: isId ? 'Riwayat yang bisa dipercaya' : 'Records you can trust',
      desc: isId
        ? 'Catatan kesehatan dan perjanjian adopsi tersimpan rapi dan mudah dibagikan.'
        : 'Health records and adoption agreements are kept tidy and easy to share.',
    },
    {
      icon: Users,
      theme: THEME.community,
      title: isId ? 'Aksi bersama' : 'Collective action',
      desc: isId
        ? 'Penyelamat, shelter, dokter hewan, dan donatur bergerak dalam satu jalur.'
        : 'Rescuers, shelters, vets, and donors move along the same path.',
    },
  ];

  return (
    <section id="impact" className="relative overflow-hidden border-t border-border bg-background py-28 scroll-mt-28">
      <div className="container relative z-10 mx-auto space-y-24 px-4 sm:px-6 lg:px-12">
        {/* KOMITMEN */}
        <div className="space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <span className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-primary-ink">
              <Activity className="h-4 w-4" />
              <span>
                {isId ? 'Arah kami' : 'Where we are heading'} · {regional.regionName}
              </span>
            </span>
            <h2 className="text-4xl font-bold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              {isId
                ? 'Setiap hewan berhak dikenali, dirawat, dan dijaga.'
                : 'Every animal deserves to be known, cared for, and looked after.'}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={i} delay={i * 100} className="h-full">
                  <div
                    className={`relative h-full overflow-hidden rounded-card border border-border bg-card p-8 shadow-flat transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${c.theme.hoverBorder}`}
                  >
                    <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${c.theme.dot}`} />
                    <div className="mb-6 flex items-center justify-between">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-control ${c.theme.soft} ${c.theme.text}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[10px] font-bold text-muted-foreground">0{i + 1}</span>
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-foreground">{c.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* CERITA */}
        <div className="space-y-12 border-t border-border pt-12">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-ink">
                {isId ? 'Cerita' : 'Stories'} · {regional.regionName}
              </span>
              <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-5xl">
                {isId ? 'Ekosistem Ini Dibangun untuk Kehidupan Nyata.' : 'This Ecosystem Is Built for Real Lives.'}
              </h2>
            </div>
            <Link
              href="/register"
              className={`group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary-ink hover:underline ${DISPLAY}`}
            >
              <span>{isId ? 'Bergabung ke ekosistem' : 'Join the ecosystem'}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <Reveal className="h-full md:col-span-7">
              <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-card border border-border bg-card p-8 shadow-flat sm:p-10">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />
                <span
                  aria-hidden
                  className={`pointer-events-none absolute right-6 top-2 select-none text-[9rem] font-bold leading-none text-foreground/[0.05] ${DISPLAY}`}
                >
                  “
                </span>
                <div className="relative space-y-4">
                  <span className="font-mono text-xs font-bold text-primary-ink">{story.badge}</span>
                  <h3 className="text-2xl font-bold leading-snug text-foreground sm:text-3xl">{story.quote}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{story.body}</p>
                </div>
                <div className="relative flex items-center justify-between border-t border-border pt-4 font-mono text-xs text-foreground">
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

            <Reveal delay={150} className="h-full md:col-span-5">
              <div
                className={`relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-card border border-border bg-card p-8 shadow-flat transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${THEME.integration.hoverBorder}`}
              >
                <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${THEME.integration.dot}`} />
                <div className="relative space-y-4">
                  <span className={`font-mono text-xs font-bold ${THEME.integration.text}`}>
                    {isId ? 'CARA KERJANYA' : 'HOW IT WORKS'}
                  </span>
                  <h3 className="text-2xl font-bold text-foreground">
                    {isId
                      ? 'Transparansi yang menenangkan hati adopter.'
                      : 'Transparency that gives adopters peace of mind.'}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {isId
                      ? 'Shelter dapat mencatat riwayat medis, menerbitkan perjanjian adopsi digital, dan menjaga identitas hewan tetap berlanjut setelah diadopsi.'
                      : 'Shelters can record medical history, issue digital adoption agreements, and keep an animal’s identity continuous after adoption.'}
                  </p>
                </div>
                <div className="relative flex items-center gap-2 border-t border-border pt-4 font-mono text-xs text-foreground">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${THEME.integration.soft} ${THEME.integration.text}`}
                  >
                    <Building2 className="h-3.5 w-3.5" />
                  </span>
                  {isId ? 'Untuk shelter mitra' : 'For partner shelters'}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
