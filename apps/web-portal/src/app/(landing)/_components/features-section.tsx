'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import {
  QrCode,
  HeartHandshake,
  ShieldCheck,
  Users,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  AlertCircle,
  RefreshCw,
  Sparkles,
  Activity,
  Shield,
  Radio,
  FileCode,
  MapPin,
} from 'lucide-react';

type NodeId = 'identity' | 'relationships' | 'integration' | 'community';

interface Theme {
  text: string;
  dot: string;
  soft: string;
  border: string;
  glow: string;
  wash: string;
}

/* Aksen pilar, sama dengan hero. Ganti di sini kalau token brand sudah ada. */
const THEME: Record<NodeId, Theme> = {
  identity: {
    text: 'text-amber-500',
    dot: 'bg-amber-500',
    soft: 'bg-amber-500/10',
    border: 'border-amber-500/60',
    glow: 'shadow-amber-500/20',
    wash: 'bg-amber-400/10',
  },
  relationships: {
    text: 'text-rose-500',
    dot: 'bg-rose-500',
    soft: 'bg-rose-500/10',
    border: 'border-rose-500/60',
    glow: 'shadow-rose-500/20',
    wash: 'bg-rose-400/10',
  },
  integration: {
    text: 'text-sky-500',
    dot: 'bg-sky-500',
    soft: 'bg-sky-500/10',
    border: 'border-sky-500/60',
    glow: 'shadow-sky-500/20',
    wash: 'bg-sky-400/10',
  },
  community: {
    text: 'text-violet-500',
    dot: 'bg-violet-500',
    soft: 'bg-violet-500/10',
    border: 'border-violet-500/60',
    glow: 'shadow-violet-500/20',
    wash: 'bg-violet-400/10',
  },
};

/* Scroll reveal: muncul sekali saat masuk viewport. Murni visual. */
function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        shown
          ? 'translate-y-0 opacity-100'
          : 'translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      } ${className}`}
    >
      {children}
    </div>
  );
}

const THREAD = [
  { label: '01 / Shelter Rescue Intake', title: 'Jakarta Animal Rescue Center', badge: 'Completed', tone: 'done' },
  { label: '02 / Digital Adoption Contract', title: 'Signed by Adopter & Shelter Manager', badge: 'Verified', tone: 'current' },
  { label: '03 / Continuous Guardianship', title: 'Lifelong Medical & Welfare Tracking', badge: 'Active', tone: 'live' },
] as const;

export function FeaturesSection() {
  const { dictionary } = useLocale();
  const { problem, features } = dictionary;

  // Interactive State for Signature Moment
  const [activeNode, setActiveNode] = useState<NodeId>('identity');
  const [hoveredProblem, setHoveredProblem] = useState<number | null>(null);

  const pillarsIcons = [QrCode, HeartHandshake, ShieldCheck, Users];
  const problemIcons = [FileText, AlertCircle, RefreshCw];

  const translatedPillars = features.pillarsData.map((p, idx) => ({
    ...p,
    icon: pillarsIcons[idx] || QrCode,
  }));

  const activePillarData = translatedPillars.find((p) => p.id === activeNode) || translatedPillars[0];
  const activeIndex = Math.max(0, translatedPillars.findIndex((p) => p.id === activeNode));
  const progress = translatedPillars.length > 1 ? activeIndex / (translatedPillars.length - 1) : 0;
  const t = THEME[activeNode];

  const overviewCards = [
    { id: undefined, icon: FileCode, data: features.integrationOverview, theme: THEME.integration },
    { id: 'community', icon: MapPin, data: features.communityOverview, theme: THEME.community },
  ];

  return (
    <div className="space-y-40 py-24 bg-background border-t border-border/40 overflow-hidden relative">
      {/* BACKGROUND TEXTURE GRID (fade di tepi) */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      />

      {/* 1. PROBLEM: SYSTEM FAULTS */}
      <section id="problem" className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 scroll-mt-28">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-destructive/10 text-destructive text-[11px] font-mono uppercase tracking-widest font-extrabold border border-destructive/20">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{problem.pill}</span>
              </div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-foreground tracking-tighter leading-none">
                {problem.title}
              </h2>
            </div>
            <div className="lg:col-span-4 pt-4 lg:pt-12">
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed border-l-2 border-destructive/40 pl-4 font-mono">
                {problem.description}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {problem.cards.map((card, idx) => {
            const Icon = problemIcons[idx] || FileText;
            const isHovered = hoveredProblem === idx;
            return (
              <Reveal key={idx} delay={idx * 120} className="relative h-full">
                <div
                  onMouseEnter={() => setHoveredProblem(idx)}
                  onMouseLeave={() => setHoveredProblem(null)}
                  className={`relative h-full overflow-hidden p-8 rounded-3xl border transition-all duration-300 bg-card/60 backdrop-blur-md ${
                    isHovered
                      ? 'border-destructive shadow-2xl shadow-destructive/10 -translate-y-2'
                      : 'border-border/80 shadow-sm'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute -right-2 top-10 select-none text-8xl font-black leading-none transition-colors duration-300 ${
                      isHovered ? 'text-destructive/[0.10]' : 'text-destructive/[0.04]'
                    }`}
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative flex items-center justify-between mb-8 border-b border-border/60 pb-3">
                    <span className="text-[10px] font-mono text-destructive font-bold uppercase tracking-widest">
                      SYSTEM FAULT // 0{idx + 1}
                    </span>
                    <div className="h-2 w-2 rounded-full bg-destructive animate-ping motion-reduce:animate-none" />
                  </div>

                  <div
                    className={`relative h-12 w-12 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mb-6 transition-transform duration-300 ${
                      isHovered ? 'scale-110 -rotate-6' : ''
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="relative text-xl font-bold text-foreground mb-3">{card.title}</h3>
                  <p className="relative text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {card.desc}
                  </p>

                  <div className="relative pt-6 mt-6 border-t border-border/40 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                    <span>IMPACT: UNCONNECTED</span>
                    <span className="text-destructive font-bold">CRITICAL</span>
                  </div>
                </div>

                {/* Tautan putus antar kartu */}
                {idx < problem.cards.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute -right-4 top-1/2 z-10 hidden h-6 w-6 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-destructive/40 bg-background font-mono text-[11px] font-bold text-destructive md:flex"
                  >
                    ×
                  </span>
                )}
              </Reveal>
            );
          })}
        </div>

        {/* Benang narasi: fault -> ecosystem */}
        <div
          aria-hidden
          className="mx-auto mt-20 h-20 w-px bg-linear-to-b from-destructive/60 via-border to-primary/60"
        />
      </section>

      {/* 2. SIGNATURE MOMENT: ECOSYSTEM ASSEMBLY */}
      <section id="ecosystem" className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 scroll-mt-28">
        <Reveal>
          <div className="p-8 sm:p-14 lg:p-20 rounded-3xl bg-card border border-border/80 shadow-2xl relative overflow-hidden">
            {/* Wash warna mengikuti pilar aktif */}
            <div
              aria-hidden
              className={`pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full blur-3xl transition-colors duration-700 ${t.wash}`}
            />

            {/* Header */}
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 border-b border-border/60 pb-10">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono uppercase tracking-widest font-bold border border-primary/20">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{features.architecturePill}</span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tight leading-none">
                  {features.architectureTitle}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
                  {features.architectureDesc}
                </p>
              </div>
            </div>

            {/* Interactive Spatial Assembly */}
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              {/* Left: Node Navigation */}
              <div className="lg:col-span-5 space-y-3">
                {translatedPillars.map((p, i) => {
                  const isActive = activeNode === p.id;
                  const Icon = p.icon;
                  const pt = THEME[p.id];
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActiveNode(p.id)}
                      className={`group relative flex w-full items-center justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 sm:p-6 ${
                        isActive
                          ? `${pt.border} ${pt.glow} z-10 scale-[1.02] bg-background shadow-xl`
                          : 'border-border/80 bg-background/60 text-foreground hover:border-border hover:bg-background'
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`absolute inset-y-0 left-0 w-1 transition-opacity duration-300 ${pt.dot} ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            isActive
                              ? `${pt.soft} ${pt.text}`
                              : 'bg-muted text-muted-foreground group-hover:text-foreground'
                          }`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <span
                            className={`block font-mono text-[10px] font-bold uppercase tracking-widest ${
                              isActive ? pt.text : 'text-muted-foreground'
                            }`}
                          >
                            0{i + 1} // {p.title}
                          </span>
                          <h3 className="text-sm font-bold leading-snug text-foreground sm:text-base">
                            {p.headline}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {isActive && (
                          <Radio className={`h-4 w-4 animate-pulse motion-reduce:animate-none ${pt.text}`} />
                        )}
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform ${
                            isActive
                              ? `rotate-45 ${pt.text}`
                              : 'text-muted-foreground opacity-0 group-hover:opacity-100'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Live Ecosystem Canvas */}
              <div className="relative flex flex-col justify-between space-y-8 overflow-hidden rounded-3xl border border-border/80 bg-background p-8 shadow-inner sm:p-12 lg:col-span-7">
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full blur-3xl transition-colors duration-700 ${t.wash}`}
                />

                {/* Canvas Header */}
                <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-4">
                  <div className="flex items-center gap-3">
                    <Activity className={`h-4 w-4 animate-pulse motion-reduce:animate-none ${t.text}`} />
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
                      SYSTEM RESOLVER // NODE: <span className={t.text}>{activeNode.toUpperCase()}</span>
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    ACTIVE CONNECTION
                  </span>
                </div>

                {/* Stepper: posisi node di dalam ekosistem */}
                <div className="relative">
                  <div aria-hidden className="absolute left-4 right-4 top-1/2 h-px -translate-y-1/2 bg-border" />
                  <div
                    aria-hidden
                    className={`absolute left-4 top-1/2 h-px -translate-y-1/2 transition-all duration-700 ${t.dot}`}
                    style={{ width: `calc((100% - 2rem) * ${progress})` }}
                  />
                  <div className="relative flex justify-between">
                    {translatedPillars.map((p, i) => {
                      const Icon = p.icon;
                      const pt = THEME[p.id];
                      const reached = i <= activeIndex;
                      const current = p.id === activeNode;
                      return (
                        <button
                          key={p.id}
                          onClick={() => setActiveNode(p.id)}
                          aria-label={p.title}
                          aria-pressed={current}
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 bg-background transition-all duration-300 hover:scale-110 ${
                            reached ? `${pt.border} ${pt.text}` : 'border-border text-muted-foreground'
                          } ${current ? `scale-125 shadow-lg ${pt.glow}` : ''}`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dynamic Headline & Description */}
                <div
                  key={`copy-${activeNode}`}
                  className="relative space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500 motion-reduce:animate-none"
                >
                  <h3 className="text-2xl font-black leading-snug tracking-tight text-foreground sm:text-4xl">
                    {activePillarData.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activePillarData.description}
                  </p>
                </div>

                {/* Live Entity Data */}
                <div
                  key={`card-${activeNode}`}
                  className="relative space-y-4 rounded-2xl border border-border/80 bg-card p-6"
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-muted-foreground">LIVE ENTITY DATA:</span>
                    <span className={`font-bold ${t.text}`}>#AU-PASSPORT-2026</span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {activePillarData.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        style={{ animationDelay: `${idx * 90}ms` }}
                        className="flex items-center gap-2 rounded-xl border border-border/60 bg-background p-3 text-xs font-bold text-foreground animate-in fade-in zoom-in-95 fill-mode-backwards duration-500 motion-reduce:animate-none"
                      >
                        <CheckCircle2 className={`h-4 w-4 shrink-0 ${t.text}`} />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. IDENTITY + RELATIONSHIPS DEEP DIVES */}
      <section
        id="identity"
        className="container mx-auto px-4 sm:px-6 lg:px-12 space-y-32 relative z-10 scroll-mt-28"
      >
        {/* Identity: Physical Tag to Digital Passport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <span className={`text-xs font-mono uppercase tracking-widest font-black ${THEME.identity.text}`}>
              {features.identityDeepDive.pill}
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tighter leading-none">
              {features.identityDeepDive.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {features.identityDeepDive.desc}
            </p>

            <div className="space-y-3 pt-2 font-medium text-sm text-foreground">
              {[
                features.identityDeepDive.bullet1,
                features.identityDeepDive.bullet2,
                features.identityDeepDive.bullet3,
              ].map((bullet, i) => (
                <div
                  key={i}
                  className="group flex items-center gap-3 p-3 rounded-xl bg-card border border-border/60 transition-all duration-300 hover:border-amber-500/40 hover:translate-x-1"
                >
                  <div
                    className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${THEME.identity.soft} ${THEME.identity.text}`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </div>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Pet Passport */}
          <Reveal delay={150} className="lg:col-span-6">
            <div className="relative space-y-6 overflow-hidden rounded-3xl border border-border/80 bg-card p-8 shadow-2xl transition-transform duration-500 hover:[transform:perspective(1200px)_rotateY(-4deg)_rotateX(2deg)] motion-reduce:hover:transform-none sm:p-10">
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-amber-400 via-rose-400 to-violet-400"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-linear-to-tr from-transparent via-foreground/[0.03] to-transparent"
              />
              <QrCode
                aria-hidden
                className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 text-foreground/[0.04]"
              />

              <div className="relative flex items-center justify-between border-b border-border/60 pb-4">
                <div className="flex items-center gap-2">
                  <Shield className={`h-4 w-4 ${THEME.identity.text}`} />
                  <span className="text-xs font-mono uppercase text-foreground font-bold">DIGITAL PASSPORT</span>
                </div>
                <span className="text-[10px] font-mono bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-bold">
                  VERIFIED ECOSYSTEM ID
                </span>
              </div>

              <div className="relative flex items-center gap-5 p-4 rounded-2xl bg-background border border-border/80">
                <div
                  className={`h-16 w-16 rounded-2xl flex items-center justify-center font-black text-2xl border shrink-0 ${THEME.identity.soft} ${THEME.identity.border}`}
                >
                  🐱
                </div>
                <div>
                  <h4 className="text-xl font-black text-foreground">Luna • Domestic Shorthair</h4>
                  <div className="flex flex-wrap items-center gap-x-3 text-xs font-mono text-muted-foreground pt-1">
                    <span>ID: #AU-2026-9081</span>
                    <span>•</span>
                    <span className="text-emerald-500 font-bold">Vax: Up-to-Date</span>
                  </div>
                </div>
              </div>

              <div className="relative grid grid-cols-2 gap-4 font-mono text-xs">
                <div className="p-4 rounded-xl bg-background border border-border/60 space-y-1">
                  <span className="text-[10px] text-muted-foreground uppercase block">Linked Guardian</span>
                  <span className="font-bold text-foreground">Budi Santoso</span>
                  <span className="text-[9px] text-primary block">Encrypted SOS Active</span>
                </div>
                <div className="p-4 rounded-xl bg-background border border-border/60 space-y-1">
                  <span className="text-[10px] text-muted-foreground uppercase block">Last Clinic Visit</span>
                  <span className="font-bold text-foreground">Vet Clinic Jakarta</span>
                  <span className="text-[9px] text-emerald-500 block">SATUSEHAT Synced</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Relationships: Lifelong Continuity */}
        <div
          id="relationships"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-10 scroll-mt-28"
        >
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-card p-8 sm:p-10 rounded-3xl border border-border/80 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-border/60 pb-4 font-mono text-xs">
                <span className="font-bold text-foreground">GUARDIANSHIP CONTINUITY THREAD</span>
                <span className="flex items-center gap-1.5 text-emerald-500 font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" />
                  BINDING
                </span>
              </div>

              <div className="relative space-y-4 pl-8 font-mono text-xs">
                <div
                  aria-hidden
                  className="absolute bottom-6 left-3 top-6 w-px bg-linear-to-b from-border via-rose-500/60 to-emerald-500/60"
                />
                {THREAD.map((step, i) => {
                  const current = step.tone === 'current';
                  return (
                    <div
                      key={step.label}
                      className={`group relative flex items-center justify-between gap-3 rounded-2xl border bg-background p-4 transition-all duration-300 hover:translate-x-1 ${
                        current ? `${THEME.relationships.border} shadow-md ${THEME.relationships.glow}` : 'border-border/80'
                      }`}
                    >
                      <span
                        className={`absolute -left-8 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-background ${
                          current
                            ? THEME.relationships.border
                            : step.tone === 'live'
                            ? 'border-emerald-500/60'
                            : 'border-border'
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            current
                              ? THEME.relationships.dot
                              : step.tone === 'live'
                              ? 'bg-emerald-500 animate-pulse motion-reduce:animate-none'
                              : 'bg-muted-foreground/40'
                          }`}
                        />
                      </span>

                      <div className="space-y-0.5">
                        <span
                          className={`block text-[10px] uppercase ${
                            current ? `${THEME.relationships.text} font-bold` : 'text-muted-foreground'
                          }`}
                        >
                          {step.label}
                        </span>
                        <span className="font-bold text-foreground">{step.title}</span>
                      </div>
                      <span
                        className={`shrink-0 rounded px-2 py-1 text-[10px] font-bold ${
                          current
                            ? 'bg-primary text-primary-foreground'
                            : step.tone === 'live'
                            ? 'bg-emerald-500/10 text-emerald-500'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {step.badge}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <span className={`text-xs font-mono uppercase tracking-widest font-black ${THEME.relationships.text}`}>
              {features.relationshipsDeepDive.pill}
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tighter leading-none">
              {features.relationshipsDeepDive.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {features.relationshipsDeepDive.desc}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. INTEGRATION & COMMUNITY OVERVIEW */}
      <section
        id="integration"
        className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 scroll-mt-28"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {overviewCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.data.title} delay={i * 120} className="h-full">
                <div
                  id={card.id}
                  className={`group relative h-full space-y-6 overflow-hidden rounded-3xl border border-border/80 bg-card p-10 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-12 scroll-mt-28 hover:${card.theme.border}`}
                >
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-opacity duration-500 ${card.theme.wash} opacity-60 group-hover:opacity-100`}
                  />
                  <div
                    className={`relative inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-mono font-bold uppercase ${card.theme.soft} ${card.theme.text}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{card.data.pill}</span>
                  </div>
                  <h3 className="relative text-3xl font-black text-foreground">{card.data.title}</h3>
                  <p className="relative text-sm text-muted-foreground leading-relaxed">{card.data.desc}</p>
                  <a
                    href="/register"
                    className={`relative inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-wider hover:underline ${card.theme.text}`}
                  >
                    <span>{card.data.linkText}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
