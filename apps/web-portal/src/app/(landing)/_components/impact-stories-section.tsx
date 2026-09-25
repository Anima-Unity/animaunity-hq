'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import {
  ArrowUpRight,
  Shield,
  Building2,
  PawPrint,
  Handshake,
  FileCheck2,
  Users,
  Radio,
  Quote,
} from 'lucide-react';
import { Reveal, THEME, type NodeId } from './landing-ui';

/* ───────────────────────── util ───────────────────────── */

const pad = (n: number) => String(n).padStart(2, '0');

/** Pola yang sama persis dengan Eyebrow di FeaturesSection — menyambung penomoran bab. */
function Eyebrow({
  pill,
  index,
  total,
  chapterLabel,
}: {
  pill: string;
  index: number;
  total: number;
  chapterLabel: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
      <span className="rounded-md bg-primary/10 px-2.5 py-1 text-primary shadow-2xs">{pill}</span>
      <span aria-hidden className="font-normal text-primary/40">
        •
      </span>
      <span className="font-mono font-semibold text-neutral-600">
        {chapterLabel} {pad(index)} / {pad(total)}
      </span>
    </div>
  );
}

/** Frasa sorot pada headline — perlakuan yang sama dengan kata "Identity." di hero (warna primary + garis bawah). */
function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-primary underline decoration-primary/40 decoration-[3px] underline-offset-[6px]">
      {children}
    </span>
  );
}

/** Benang cerita antar bab — kini dialiri partikel seperti konektor di hero (dimatikan saat reduced-motion). */
function StoryThread() {
  return (
    <div aria-hidden className="relative z-10 flex h-28 justify-center py-2">
      <svg viewBox="0 0 12 104" className="h-full w-3 overflow-visible text-primary">
        <path d="M6 0V96" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.5" />
        <circle cx="6" cy="100" r="4" className="fill-white stroke-primary" strokeWidth="1.5" />
        <circle r="3" fill="currentColor" className="motion-reduce:hidden">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="M6 0V96" />
        </circle>
      </svg>
    </div>
  );
}

/**
 * Rel perjalanan empat pilar (desktop). Logika dominant/softened sama dengan node di hero:
 * pilar yang di-hover menyalakan ruas dari awal perjalanan sampai node-nya.
 * Posisi node = pusat kolom grid (12.5% / 37.5% / 62.5% / 87.5%).
 */
const RAIL_X = ['12.5%', '37.5%', '62.5%', '87.5%'];

function PillarRail({ active }: { active: number | null }) {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 hidden h-6 w-full overflow-visible text-primary lg:block"
    >
      <line
        x1={RAIL_X[0]}
        x2={RAIL_X[3]}
        y1="12"
        y2="12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        opacity="0.5"
      />
      {active !== null && active > 0 && (
        <line x1={RAIL_X[0]} x2={RAIL_X[active]} y1="12" y2="12" stroke="currentColor" strokeWidth="2.5" />
      )}
      {RAIL_X.map((x, i) => {
        const dominant = active === i;
        const softened = active !== null && !dominant;
        return (
          <circle
            key={x}
            cx={x}
            cy="12"
            r={dominant ? 6 : 4}
            strokeWidth="1.5"
            className={`stroke-primary transition-opacity duration-300 ${dominant ? 'fill-primary' : 'fill-white'} ${
              softened ? 'opacity-40' : 'opacity-100'
            }`}
          />
        );
      })}
      <circle cx="12.5%" cy="12" r="3.5" fill="currentColor" className="motion-reduce:hidden">
        <animate attributeName="cx" values="12.5%;87.5%" dur="6s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

/* ───────────────────────── Section ───────────────────────── */

export function ImpactStoriesSection() {
  const { dictionary, locale } = useLocale();
  const { regional } = dictionary;
  const story = regional.featuredStory;
  const isId = locale.startsWith('id');
  const chapterWord = isId ? 'Bab' : 'Chapter';
  const [active, setActive] = useState<number | null>(null);

  const commitments: {
    id: NodeId;
    icon: typeof PawPrint;
    title: string;
    desc: string;
  }[] = [
    {
      id: 'identity',
      icon: PawPrint,
      title: isId ? 'Identitas yang menetap' : 'Identity that stays',
      desc: isId
        ? 'Satu identitas digital yang mengikuti hewan sepanjang hidupnya.'
        : 'One digital identity that follows an animal throughout its life.',
    },
    {
      id: 'relationships',
      icon: Handshake,
      title: isId ? 'Perwalian berkelanjutan' : 'Lasting guardianship',
      desc: isId
        ? 'Setiap perpindahan, dari penyelamat ke shelter hingga adopter, tercatat dengan jelas.'
        : 'Every handover, from rescuer to shelter to adopter, is clearly recorded.',
    },
    {
      id: 'integration',
      icon: FileCheck2,
      title: isId ? 'Riwayat yang bisa dipercaya' : 'Records you can trust',
      desc: isId
        ? 'Catatan kesehatan dan perjanjian adopsi tersimpan rapi dan mudah dibagikan.'
        : 'Health records and adoption agreements are kept tidy and easy to share.',
    },
    {
      id: 'community',
      icon: Users,
      title: isId ? 'Aksi bersama' : 'Collective action',
      desc: isId
        ? 'Penyelamat, shelter, dokter hewan, dan donatur bergerak dalam satu jalur.'
        : 'Rescuers, shelters, vets, and donors move along the same path.',
    },
  ];

  const steps = isId
    ? ['Catat riwayat medis', 'Terbitkan perjanjian adopsi digital', 'Jaga identitas tetap berlanjut']
    : ['Record medical history', 'Issue digital adoption agreements', 'Keep identity continuous'];

  return (
    <div className="relative overflow-hidden border-t border-neutral-300/60 bg-white py-20 sm:py-24">
      {/* GRID STRUKTUR — pola identik dengan FeaturesSection agar dua section terasa satu kanvas */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      />

      <StoryThread />

      {/* 06 · KOMITMEN */}
      <section
        id="impact"
        aria-labelledby="impact-title"
        className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12"
      >
        <Reveal>
          <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:mb-16 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <Eyebrow
                pill={isId ? 'Arah kami' : 'Where we are heading'}
                index={6}
                total={11}
                chapterLabel={chapterWord}
              />
              <h2
                id="impact-title"
                className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl"
              >
                {isId ? (
                  <>
                    Setiap hewan berhak <Highlight>dikenali, dirawat, dan dijaga.</Highlight>
                  </>
                ) : (
                  <>
                    Every animal deserves to be <Highlight>known, cared for, and looked after.</Highlight>
                  </>
                )}
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="border-l-2 border-primary pl-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {regional.regionName}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Empat pilar = satu perjalanan hewan. Di desktop dihubungkan rel + partikel; hover menyorot satu pilar. */}
        <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:-mx-3 lg:grid-cols-4 lg:gap-0 lg:pt-10">
          <PillarRail active={active} />
          {commitments.map((c, i) => {
            const Icon = c.icon;
            const t = THEME[c.id];
            const dominant = active === i;
            const softened = active !== null && !dominant;
            return (
              <Reveal key={c.id} delay={i * 100} className="h-full lg:px-3">
                <article
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-300/80 bg-white p-7 shadow-xs transition-all duration-300 motion-reduce:transition-none sm:p-8 ${t.hoverBorder} ${
                    dominant ? '-translate-y-1 shadow-xl motion-reduce:translate-y-0' : ''
                  } ${softened ? 'lg:opacity-70' : ''}`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 transition-all duration-300 motion-reduce:transition-none ${
                      dominant ? 'h-1.5' : 'h-1'
                    } ${t.dot}`}
                  />

                  <div className="mb-7 flex items-center justify-between border-b border-neutral-200 pb-3">
                    <span className={`font-mono text-[10px] font-bold uppercase tracking-widest ${t.text}`}>
                      {isId ? 'Pilar' : 'Pillar'} 0{i + 1}
                    </span>
                    <span className={`h-2 w-2 rounded-full ${t.dot}`} />
                  </div>

                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 motion-reduce:transition-none ${t.soft} ${t.text} ${
                      dominant ? 'scale-110 motion-reduce:scale-100' : ''
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mb-3 font-heading text-lg font-bold text-neutral-900">{c.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-neutral-600">{c.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <StoryThread />

      {/* 07 · BUKTI & KOMUNITAS */}
      <section
        id="stories"
        aria-labelledby="stories-title"
        className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12"
      >
        <Reveal className="mb-10 flex flex-col justify-between gap-6 border-b border-neutral-200 pb-8 sm:flex-row sm:items-end">
          <div className="space-y-5">
            <Eyebrow pill={isId ? 'Cerita' : 'Stories'} index={7} total={11} chapterLabel={chapterWord} />
            <h2
              id="stories-title"
              className="font-heading text-3xl font-bold leading-[1.1] text-neutral-900 sm:text-5xl"
            >
              {isId ? (
                <>
                  Ekosistem Ini Dibangun untuk <Highlight>Kehidupan Nyata.</Highlight>
                </>
              ) : (
                <>
                  This Ecosystem Is Built for <Highlight>Real Lives.</Highlight>
                </>
              )}
            </h2>
          </div>
          {/* CTA disamakan dengan tombol utama hero (pill, bayangan primary) — tujuan tetap /register */}
          <Link
            href="/register"
            className="group inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-primary px-6 py-3 font-heading text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none sm:self-auto"
          >
            <span>{isId ? 'Bergabung ke ekosistem' : 'Join the ecosystem'}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Quote card — anatomi disamakan dengan panel detail pillar & Pet ID card di hero */}
          <Reveal className="h-full md:col-span-7">
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-300/80 bg-white/95 shadow-xl shadow-primary/5">
              <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-7 pb-4 pt-6 sm:px-8">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Quote className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-900">
                    {story.badge}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {story.type}
                </span>
              </div>

              <div className="relative flex-1 space-y-4 px-7 pt-6 sm:px-8">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-2 right-4 select-none font-heading text-8xl font-bold leading-none text-neutral-900/[0.05] sm:text-9xl"
                >
                  &ldquo;
                </span>
                <h3 className="relative font-heading text-2xl font-bold leading-snug text-neutral-900 sm:text-3xl">
                  {story.quote}
                </h3>
                <p className="relative max-w-prose font-sans text-sm leading-relaxed text-neutral-600">{story.body}</p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-neutral-200 bg-primary/5 px-7 py-4 font-mono text-xs text-neutral-900 sm:px-8">
                <span className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Shield className="h-3.5 w-3.5" />
                  </span>
                  {story.entity}
                </span>
                <span className="text-neutral-600">Anima Unity Ecosystem</span>
              </div>
            </div>
          </Reveal>

          {/* How it works — alur tiga langkah bergaya konektor hero, indikator "connected" tetap berdenyut */}
          <Reveal delay={150} className="h-full md:col-span-5">
            <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-300/80 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />

              <div className="mb-6 flex items-center justify-between gap-2 border-b border-neutral-200 pb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
                  {isId ? 'Cara kerjanya' : 'How it works'}
                </span>
                <Radio className="h-4 w-4 text-primary motion-safe:animate-pulse motion-reduce:animate-none" />
              </div>

              <div className="flex-1 space-y-4">
                <h3 className="font-heading text-2xl font-bold text-neutral-900">
                  {isId
                    ? 'Transparansi yang menenangkan hati adopter.'
                    : 'Transparency that gives adopters peace of mind.'}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-neutral-600">
                  {isId
                    ? 'Shelter dapat mencatat riwayat medis, menerbitkan perjanjian adopsi digital, dan menjaga identitas hewan tetap berlanjut setelah diadopsi.'
                    : 'Shelters can record medical history, issue digital adoption agreements, and keep an animal’s identity continuous after adoption.'}
                </p>

                <div className="relative pt-2">
                  <span
                    aria-hidden
                    className="absolute bottom-3 left-3 top-5 -translate-x-1/2 border-l border-dashed border-primary/40"
                  />
                  <ol className="space-y-3">
                    {steps.map((step, i) => (
                      <li key={step} className="relative flex items-center gap-3">
                        <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-white font-mono text-[10px] font-bold text-primary">
                          {i + 1}
                        </span>
                        <span className="font-sans text-sm font-semibold text-neutral-900">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-neutral-200 pt-4 font-mono text-xs text-neutral-900">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Building2 className="h-3.5 w-3.5" />
                </span>
                {isId ? 'Untuk shelter mitra' : 'For partner shelters'}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
