'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import {
  QrCode,
  HeartHandshake,
  ShieldCheck,
  Users,
  ArrowUpRight,
  CheckCircle2,
  Check,
  FileText,
  AlertCircle,
  RefreshCw,
  Sparkles,
  Activity,
  Radio,
  FileCode,
  MapPin,
  PawPrint,
} from 'lucide-react';
import { Reveal, type NodeId } from './landing-ui';

/* ───────────────────────── Konstanta & util ───────────────────────── */

const CHAPTER_IDS = ['problem', 'ecosystem', 'identity', 'relationships', 'integration'] as const;
type ChapterId = (typeof CHAPTER_IDS)[number];
// const TOTAL_CHAPTERS = 11; // total bab di seluruh halaman, bukan hanya section ini
const TOTAL_CHAPTERS = 11;

const pad = (n: number) => String(n).padStart(2, '0');

/** Ring fokus keyboard yang seragam untuk semua elemen interaktif */
const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

/** Orbit ekosistem — bahasa visual yang sama dengan hero: hub di tengah, node mengorbit. */
const ORBIT = { w: 600, h: 260 } as const;
const ORBIT_SLOTS = [
  { x: 18, y: 25 },
  { x: 82, y: 25 },
  { x: 82, y: 75 },
  { x: 18, y: 75 },
] as const;

function orbitPath(slot: { x: number; y: number }) {
  const sx = ORBIT.w / 2;
  const sy = ORBIT.h / 2;
  const ex = (slot.x * ORBIT.w) / 100;
  const ey = (slot.y * ORBIT.h) / 100;
  const mx = (sx + ex) / 2;
  return `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`;
}

/* ───────────────────────── Komponen kecil ───────────────────────── */

/** Baris tag bab — pola yang sama dengan tag "ANIMAL WELFARE • DIGITAL ECOSYSTEM" di hero. */
function Eyebrow({ pill, index, chapterLabel }: { pill: string; index: number; chapterLabel: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
      <span className="rounded-md bg-primary/10 px-2.5 py-1 text-primary shadow-2xs">{pill}</span>
      <span aria-hidden className="font-normal text-primary/40">
        •
      </span>
      <span className="font-mono font-semibold text-neutral-600">
        {chapterLabel} {pad(index)} / {pad(TOTAL_CHAPTERS)}
      </span>
    </div>
  );
}

function ChapterTitle({
  id,
  children,
  size = 'lg',
}: {
  id: string;
  children: React.ReactNode;
  size?: 'lg' | 'md';
}) {
  return (
    <h2
      id={id}
      className={`font-heading font-extrabold leading-[1.05] tracking-tight text-neutral-900 ${
        size === 'lg' ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl sm:text-4xl lg:text-5xl'
      }`}
    >
      {children}
    </h2>
  );
}

/** Benang cerita antar bab (menggantikan "benang narasi" lama). */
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

/** Rantai yang terputus — kontras dengan orbit yang tersambung di bab berikutnya. */
function FragmentedGlyph({ active }: { active: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 200 20" className="h-5 w-full max-w-[200px] overflow-visible" fill="none">
      <g
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 4"
        className={`transition-colors duration-300 ${active ? 'text-primary/70' : 'text-neutral-300'}`}
      >
        <line x1="20" y1="10" x2="42" y2="10" />
        <line x1="64" y1="10" x2="88" y2="10" />
        <line x1="112" y1="10" x2="138" y2="10" />
        <line x1="160" y1="10" x2="180" y2="10" />
      </g>
      <g
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className={`transition-colors duration-300 ${active ? 'text-primary' : 'text-neutral-400'}`}
      >
        <path d="M49 6l8 8M57 6l-8 8" />
        <path d="M145 6l8 8M153 6l-8 8" />
      </g>
      <circle cx="8" cy="10" r="4" className="fill-primary" />
      <circle cx="100" cy="10" r="4" className="fill-white stroke-neutral-400" strokeWidth="1.5" />
      <circle cx="192" cy="10" r="4" className="fill-white stroke-neutral-400" strokeWidth="1.5" />
    </svg>
  );
}

/** Navigasi bab (scroll-spy) — hanya tampil di layar lebar saat section ini berada di layar. */
function ChapterRail({
  chapters,
  active,
  visible,
  label,
}: {
  chapters: { id: ChapterId; label: string }[];
  active: ChapterId;
  visible: boolean;
  label: string;
}) {
  const activeIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === active),
  );
  const progress = chapters.length > 1 ? activeIdx / (chapters.length - 1) : 0;

  return (
    <nav
      aria-label={label}
      className={`fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 transition-[opacity,visibility] duration-300 motion-reduce:transition-none xl:block ${
        visible ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div className="relative">
        <span aria-hidden className="absolute bottom-[10px] right-[5.5px] top-[10px] w-px bg-neutral-200" />
        <span
          aria-hidden
          className="absolute right-[5.5px] top-[10px] w-px bg-primary transition-[height] duration-500 motion-reduce:transition-none"
          style={{ height: `calc((100% - 20px) * ${progress})` }}
        />
        <ol className="relative flex flex-col gap-3">
          {chapters.map((c, i) => {
            const isActive = c.id === active;
            const reached = i < activeIdx;
            return (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative flex items-center justify-end py-1 ${FOCUS_RING}`}
                >
                  <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md border border-neutral-200 bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-900 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                    <span className="text-primary">{pad(i + 1)}</span> {c.label}
                  </span>
                  <span className="flex h-3 w-3 items-center justify-center">
                    <span
                      className={`rounded-full transition-all duration-300 motion-reduce:transition-none ${
                        isActive
                          ? 'h-3 w-3 bg-primary'
                          : reached
                          ? 'h-2 w-2 bg-primary/60'
                          : 'h-2 w-2 bg-neutral-300 group-hover:bg-primary/60'
                      }`}
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

/* ───────────────────────── Section utama ───────────────────────── */

export function FeaturesSection() {
  const { dictionary, locale } = useLocale();
  const { problem, features } = dictionary;
  const isId = locale.startsWith('id');
  const chapterWord = isId ? 'Bab' : 'Chapter';

  // Interactive State for Signature Moment
  const [activeNode, setActiveNode] = useState<NodeId>('identity');
  const [hoveredProblem, setHoveredProblem] = useState<number | null>(null);

  // Navigasi cerita (scroll-spy)
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState<ChapterId>('problem');
  const [railVisible, setRailVisible] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;

    // Rail tampil hanya saat section ini melewati tengah layar.
    const visibility = new IntersectionObserver(([entry]) => setRailVisible(entry.isIntersecting), {
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    });
    visibility.observe(root);

    // Bab yang melewati garis tengah layar = bab aktif.
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveChapter(entry.target.id as ChapterId);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );
    CHAPTER_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    return () => {
      visibility.disconnect();
      spy.disconnect();
    };
  }, []);

  const pillarsIcons = [QrCode, HeartHandshake, ShieldCheck, Users];
  const problemIcons = [FileText, AlertCircle, RefreshCw];

  const translatedPillars = features.pillarsData.map((p, idx) => ({
    ...p,
    icon: pillarsIcons[idx] || QrCode,
  }));

  const activePillarData = translatedPillars.find((p) => p.id === activeNode) || translatedPillars[0];
  const activeIndex = Math.max(
    0,
    translatedPillars.findIndex((p) => p.id === activeNode),
  );
  const pillarCount = translatedPillars.length;

  const overviewCards = [
    { id: undefined, icon: FileCode, data: features.integrationOverview },
    { id: 'community', icon: MapPin, data: features.communityOverview },
  ];

  const chapters: { id: ChapterId; label: string }[] = [
    { id: 'problem', label: problem.pill },
    { id: 'ecosystem', label: features.architecturePill },
    { id: 'identity', label: features.identityDeepDive.pill },
    { id: 'relationships', label: features.relationshipsDeepDive.pill },
    { id: 'integration', label: features.integrationOverview.pill },
  ];

  /* Contoh alur */
  const thread = [
    {
      label: isId ? '01 · Penyelamatan & pendataan' : '01 · Rescue & intake',
      title: isId ? 'Shelter mitra (contoh)' : 'Partner shelter (sample)',
      badge: isId ? 'Selesai' : 'Completed',
      tone: 'done',
    },
    {
      label: isId ? '02 · Perjanjian adopsi digital' : '02 · Digital adoption agreement',
      title: isId ? 'Ditandatangani adopter dan pengelola shelter' : 'Signed by adopter and shelter manager',
      badge: isId ? 'Ditandatangani' : 'Signed',
      tone: 'current',
    },
    {
      label: isId ? '03 · Perawatan berkelanjutan' : '03 · Ongoing care',
      title: isId ? 'Pantauan kesehatan dan kesejahteraan' : 'Health and welfare tracking',
      badge: isId ? 'Berjalan' : 'Ongoing',
      tone: 'live',
    },
  ] as const;

  /* Keyboard nav untuk tablist pilar (panah, Home, End) */
  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const last = pillarCount - 1;
    let next = activeIndex;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = activeIndex === last ? 0 : activeIndex + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = activeIndex === 0 ? last : activeIndex - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;

    e.preventDefault();
    const target = translatedPillars[next];
    setActiveNode(target.id);
    document.getElementById(`pillar-tab-${target.id}`)?.focus();
  };

  return (
    <div
      ref={rootRef}
      className="relative overflow-hidden border-t border-neutral-300/60 bg-white py-20 sm:py-24"
    >
      {/* GRID STRUKTUR */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      />

      <ChapterRail
        chapters={chapters}
        active={activeChapter}
        visible={railVisible}
        label={isId ? 'Navigasi bab' : 'Chapter navigation'}
      />

      {/* 01 · TANTANGAN */}
      <section
        id="problem"
        aria-labelledby="problem-title"
        className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12"
      >
        <Reveal>
          <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:mb-16 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <Eyebrow pill={problem.pill} index={1} chapterLabel={chapterWord} />
              <ChapterTitle id="problem-title">{problem.title}</ChapterTitle>
            </div>
            <div className="lg:col-span-4">
              <p className="border-l-2 border-primary pl-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {problem.description}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
          {problem.cards.map((card, idx) => {
            const Icon = problemIcons[idx] || FileText;
            const isHovered = hoveredProblem === idx;
            return (
              <Reveal key={idx} delay={idx * 120} className="h-full">
                <article
                  onMouseEnter={() => setHoveredProblem(idx)}
                  onMouseLeave={() => setHoveredProblem(null)}
                  className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white p-7 transition-all duration-300 motion-reduce:transition-none sm:p-8 ${
                    isHovered
                      ? '-translate-y-1 border-primary shadow-xl shadow-primary/10 motion-reduce:translate-y-0'
                      : 'border-neutral-300/80 shadow-xs'
                  }`}
                >
                  <div className="mb-7 flex items-center justify-between border-b border-neutral-200 pb-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                      {isId ? 'Tantangan' : 'Challenge'} 0{idx + 1}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full bg-primary ${isHovered ? 'animate-pulse' : ''} motion-reduce:animate-none`}
                    />
                  </div>

                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mb-3 font-heading text-xl font-bold text-neutral-900">{card.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-neutral-600">{card.desc}</p>

                  <div className="mb-7 mt-6">
                    <FragmentedGlyph active={isHovered} />
                  </div>

                  <div className="-mx-7 -mb-7 mt-auto flex items-center justify-between border-t border-neutral-200 bg-primary/5 px-7 py-4 font-mono text-[10px] text-neutral-600 sm:-mx-8 sm:-mb-8 sm:px-8">
                    <span>{isId ? 'Kondisi saat ini' : 'Today'}</span>
                    <span className="font-bold text-primary">{isId ? 'Terpisah-pisah' : 'Fragmented'}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <StoryThread />

      {/* 02 · EKOSISTEM: SIGNATURE MOMENT */}
      <section
        id="ecosystem"
        aria-labelledby="ecosystem-title"
        className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12"
      >
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-neutral-300/80 bg-gradient-to-b from-primary/5 via-white to-white p-5 shadow-xs sm:p-10 lg:p-14">
            {/* Header */}
            <div className="mb-10 grid grid-cols-1 items-end gap-6 border-b border-neutral-200 pb-8 lg:grid-cols-12 lg:gap-8">
              <div className="space-y-5 lg:col-span-7">
                <Eyebrow pill={features.architecturePill} index={2} chapterLabel={chapterWord} />
                <ChapterTitle id="ecosystem-title">{features.architectureTitle}</ChapterTitle>
              </div>
              <div className="lg:col-span-5">
                <p className="font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {features.architectureDesc}
                </p>
              </div>
            </div>

            {/* Orbit: hub di tengah, jalur mengalir ke pilar aktif (pengontrol utama = tablist di bawah) */}
            <div aria-hidden className="relative mx-auto mb-10 aspect-[600/260] w-full max-w-[720px]">
              <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[92%] -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-dashed border-primary/30 [animation-duration:80s] motion-reduce:animate-none" />

              <svg
                viewBox={`0 0 ${ORBIT.w} ${ORBIT.h}`}
                preserveAspectRatio="xMidYMid meet"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full"
              >
                {translatedPillars.map((p, i) => {
                  const d = orbitPath(ORBIT_SLOTS[i % ORBIT_SLOTS.length]);
                  const on = p.id === activeNode;
                  return (
                    <g key={p.id} className="text-primary">
                      <path
                        d={d}
                        fill="none"
                        stroke="currentColor"
                        strokeDasharray={on ? undefined : '4 6'}
                        style={{ strokeWidth: on ? 2.5 : 1.5, opacity: on ? 1 : 0.45 }}
                      />
                      <circle r={on ? 5 : 3} fill="currentColor" opacity={on ? 1 : 0.6} className="motion-reduce:hidden">
                        <animateMotion dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" path={d} />
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* Hub */}
              <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-white/95 text-primary shadow-lg backdrop-blur-xs">
                  <PawPrint className="h-6 w-6" />
                </div>
                <span className="absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-600 sm:block">
                  Anima Unity
                </span>
              </div>

              {/* Node pilar */}
              {translatedPillars.map((p, i) => {
                const slot = ORBIT_SLOTS[i % ORBIT_SLOTS.length];
                const Icon = p.icon;
                const on = p.id === activeNode;
                return (
                  <button
                    key={p.id}
                    type="button"
                    tabIndex={-1}
                    onClick={() => setActiveNode(p.id)}
                    style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
                    className={`absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-2xl border bg-white/95 p-1.5 shadow-md backdrop-blur-xs transition-all duration-300 motion-reduce:transition-none sm:p-2.5 ${
                      on ? 'scale-105 border-primary shadow-lg' : 'border-neutral-200 hover:border-primary/40'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors motion-reduce:transition-none ${
                        on ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="hidden text-left sm:block">
                      <span className="block font-mono text-[9px] font-bold text-neutral-600">{pad(i + 1)}</span>
                      <span className="block max-w-[6.5rem] truncate font-heading text-[11px] font-bold text-neutral-900">
                        {p.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Explorer: tablist pilar + panel detail */}
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
              {/* Kiri: pilar */}
              <div
                role="tablist"
                aria-orientation="vertical"
                aria-label={features.architecturePill}
                onKeyDown={handleTabKeyDown}
                className="flex flex-col gap-3 lg:col-span-5"
              >
                {translatedPillars.map((p, i) => {
                  const isActive = activeNode === p.id;
                  const Icon = p.icon;
                  return (
                    <button
                      key={p.id}
                      id={`pillar-tab-${p.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="ecosystem-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveNode(p.id)}
                      className={`group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 motion-reduce:transition-none sm:p-5 ${FOCUS_RING} ${
                        isActive
                          ? 'border-primary bg-primary/5 shadow-xs'
                          : 'border-neutral-300 bg-white hover:border-primary/40'
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`absolute inset-y-0 left-0 w-1 bg-primary transition-opacity duration-300 motion-reduce:transition-none ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                      <span className="flex items-center gap-4">
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors motion-reduce:transition-none ${
                            isActive
                              ? 'bg-primary text-white'
                              : 'bg-neutral-100 text-neutral-600 group-hover:text-neutral-900'
                          }`}
                        >
                          <Icon className="h-6 w-6" />
                        </span>
                        <span>
                          <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-600">
                            {pad(i + 1)} · {p.title}
                          </span>
                          <span className="block font-heading text-sm font-bold leading-snug text-neutral-900 sm:text-base">
                            {p.headline}
                          </span>
                        </span>
                      </span>

                      <span className="flex items-center gap-2">
                        {isActive && (
                          <Radio className="h-4 w-4 animate-pulse text-primary motion-reduce:animate-none" />
                        )}
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform motion-reduce:transition-none ${
                            isActive
                              ? 'rotate-45 text-primary'
                              : 'text-neutral-600 opacity-0 group-hover:opacity-100'
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Kanan: panel detail — anatomi kartu sama dengan Pet ID di hero */}
              <div
                id="ecosystem-panel"
                role="tabpanel"
                tabIndex={0}
                aria-labelledby={`pillar-tab-${activePillarData.id}`}
                className={`relative flex flex-col overflow-hidden rounded-3xl border border-neutral-300/80 bg-white/95 p-5 shadow-xl shadow-primary/5 backdrop-blur-md sm:p-8 lg:col-span-7 ${FOCUS_RING}`}
              >
                {/* Header panel */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Activity className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-900">
                      {isId ? 'Pilar aktif' : 'Active pillar'}:{' '}
                      <span className="text-primary">{activePillarData.title}</span>
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {isId ? 'Terhubung' : 'Connected'}
                  </span>
                </div>

                {/* Headline & deskripsi — ditumpuk dalam satu sel grid agar tinggi panel tidak melompat */}
                <div className="grid">
                  {translatedPillars.map((p) => {
                    const on = p.id === activeNode;
                    return (
                      <div
                        key={p.id}
                        aria-hidden={!on}
                        className={`col-start-1 row-start-1 space-y-4 transition-all duration-500 motion-reduce:transition-none ${
                          on ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
                        }`}
                      >
                        <h3 className="font-heading text-2xl font-bold leading-snug text-neutral-900 sm:text-3xl">
                          {p.headline}
                        </h3>
                        <p className="font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                          {p.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Contoh data */}
                <div className="mt-auto pt-6">
                  <div className="rounded-2xl border border-neutral-200 bg-neutral-100/50 p-4 sm:p-5">
                    <div className="mb-3 flex items-center justify-between font-mono text-xs">
                      <span className="text-neutral-600">{isId ? 'Contoh data' : 'Sample data'}</span>
                      <span className="flex items-center gap-2">
                        <span aria-hidden className="flex gap-1">
                          {translatedPillars.map((p, i) => (
                            <span
                              key={p.id}
                              className={`h-1 w-4 rounded-full transition-colors duration-300 motion-reduce:transition-none ${
                                i <= activeIndex ? 'bg-primary' : 'bg-neutral-300'
                              }`}
                            />
                          ))}
                        </span>
                        <span className="font-bold text-primary">
                          {pad(activeIndex + 1)} / {pad(pillarCount)}
                        </span>
                      </span>
                    </div>
                    <ul key={`metrics-${activeNode}`} className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {activePillarData.metrics.map((m, idx) => (
                        <li
                          key={idx}
                          style={{ animationDelay: `${idx * 90}ms` }}
                          className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white p-3 text-xs font-bold text-neutral-900 animate-in fade-in zoom-in-95 fill-mode-backwards duration-500 motion-reduce:animate-none"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <StoryThread />

      {/* 03 · IDENTITAS */}
      <section
        id="identity"
        aria-labelledby="identity-title"
        className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-6">
            <Eyebrow pill={features.identityDeepDive.pill} index={3} chapterLabel={chapterWord} />
            <ChapterTitle id="identity-title" size="md">
              {features.identityDeepDive.title}
            </ChapterTitle>
            <p className="font-sans text-base leading-relaxed text-neutral-600">
              {features.identityDeepDive.desc}
            </p>

            <ul className="space-y-3 pt-2 text-sm font-medium text-neutral-900">
              {[
                features.identityDeepDive.bullet1,
                features.identityDeepDive.bullet2,
                features.identityDeepDive.bullet3,
              ].map((bullet, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 rounded-xl border border-neutral-300 bg-white p-3 transition-colors duration-300 hover:border-primary motion-reduce:transition-none"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Passport — kelanjutan kartu Digital Pet ID di hero */}
          <Reveal delay={150} className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-3xl border border-neutral-300/80 bg-white/95 p-5 shadow-xl shadow-primary/5 transition-colors duration-300 hover:border-primary/50 motion-reduce:transition-none sm:p-6">
              {/* Header */}
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-neutral-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-heading text-xs font-black uppercase tracking-wider text-neutral-900">
                    {isId ? 'Paspor digital' : 'Digital passport'}
                  </span>
                </div>
                <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
                  {isId ? 'Contoh tampilan' : 'Sample view'}
                </span>
              </div>

              {/* Identitas hewan */}
              <div className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-neutral-100/50 p-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                  <PawPrint className="h-8 w-8" />
                </div>
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-xl font-bold text-neutral-900">
                      Luna · {isId ? 'Kucing domestik' : 'Domestic shorthair'}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/60 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      <ShieldCheck className="h-3 w-3" />
                      {isId ? 'Terverifikasi' : 'Verified'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 font-mono text-xs text-neutral-600">
                    <span>ID: AU-CONTOH</span>
                    <span aria-hidden>·</span>
                    <span className="font-bold text-primary">
                      {isId ? 'Vaksin: lengkap' : 'Vaccines: up to date'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Detail */}
              <dl className="mt-4 grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-2">
                <div className="space-y-1 rounded-xl border border-neutral-200 bg-neutral-100/50 p-4">
                  <dt className="text-[10px] uppercase text-neutral-600">
                    {isId ? 'Wali terhubung' : 'Linked guardian'}
                  </dt>
                  <dd className="font-bold text-neutral-900">Budi Santoso</dd>
                  <dd className="text-[10px] text-primary">
                    {isId ? 'Kontak darurat tersimpan' : 'Emergency contact saved'}
                  </dd>
                </div>
                <div className="space-y-1 rounded-xl border border-neutral-200 bg-neutral-100/50 p-4">
                  <dt className="text-[10px] uppercase text-neutral-600">
                    {isId ? 'Kunjungan klinik terakhir' : 'Last clinic visit'}
                  </dt>
                  <dd className="font-bold text-neutral-900">
                    {isId ? 'Klinik hewan mitra' : 'Partner vet clinic'}
                  </dd>
                  <dd className="text-[10px] text-primary">
                    {isId ? 'Riwayat medis tercatat' : 'Medical history recorded'}
                  </dd>
                </div>
              </dl>

              {/* Footer strip — sama seperti kartu di hero; garis pindai muncul saat hover */}
              <div className="-mx-5 -mb-5 mt-5 flex items-center justify-between gap-3 border-t border-neutral-200 bg-primary/5 px-5 py-3 sm:-mx-6 sm:-mb-6 sm:px-6">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-primary">
                    Anima Unity Ecosystem
                  </span>
                  <span className="block text-[11px] font-medium text-neutral-600">
                    {isId ? 'Pindai untuk melihat rekam kesehatan' : 'Scan to view health records'}
                  </span>
                </div>
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-primary/20 bg-white text-primary">
                  <QrCode className="h-5 w-5" />
                  <svg
                    aria-hidden
                    viewBox="0 0 40 40"
                    className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
                  >
                    <rect x="6" y="6" width="28" height="1.5" rx="0.75" className="fill-primary">
                      <animate attributeName="y" values="6;32;6" dur="2.4s" repeatCount="indefinite" />
                    </rect>
                  </svg>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <StoryThread />

      {/* 04 · PERWALIAN */}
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
                      {/* Garis penghubung ke langkah berikutnya: solid = sudah ditempuh, putus-putus = belum */}
                      {!isLast && (
                        <span
                          aria-hidden
                          className={`absolute -left-7 top-1/2 h-[calc(100%+1rem)] ${
                            done ? 'w-px bg-primary' : 'border-l border-dashed border-neutral-300'
                          }`}
                        />
                      )}

                      {/* Node */}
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
            <Eyebrow pill={features.relationshipsDeepDive.pill} index={4} chapterLabel={chapterWord} />
            <ChapterTitle id="relationships-title" size="md">
              {features.relationshipsDeepDive.title}
            </ChapterTitle>
            <p className="font-sans text-base leading-relaxed text-neutral-600">
              {features.relationshipsDeepDive.desc}
            </p>
          </Reveal>
        </div>
      </section>

      <StoryThread />

      {/* 05 · INTEGRASI & KOMUNITAS */}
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
    </div>
  );
}
