'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { ArrowDown, ArrowUpRight, HeartHandshake, Network, QrCode, Users } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

type NodeKey = 'relationships' | 'integration' | 'community';

interface Theme {
  text: string;
  dot: string;
  soft: string;
  border: string;
  glow: string;
}

/* Warna aksen per pilar. Ganti di sini kalau token brand sudah ada. */
const NODE_THEME: Record<'identity' | NodeKey, Theme> = {
  identity: {
    text: 'text-amber-500',
    dot: 'bg-amber-500',
    soft: 'bg-amber-500/10',
    border: 'border-amber-500/60',
    glow: 'shadow-amber-500/25',
  },
  integration: {
    text: 'text-sky-500',
    dot: 'bg-sky-500',
    soft: 'bg-sky-500/10',
    border: 'border-sky-500/60',
    glow: 'shadow-sky-500/25',
  },
  relationships: {
    text: 'text-rose-500',
    dot: 'bg-rose-500',
    soft: 'bg-rose-500/10',
    border: 'border-rose-500/60',
    glow: 'shadow-rose-500/25',
  },
  community: {
    text: 'text-violet-500',
    dot: 'bg-violet-500',
    soft: 'bg-violet-500/10',
    border: 'border-violet-500/60',
    glow: 'shadow-violet-500/25',
  },
};

/* Koordinat mengikuti viewBox SVG 600x560 supaya garis & kartu selalu presisi. */
const NODE_LAYOUT: Record<NodeKey, { num: string; icon: LucideIcon; pos: string; path: string }> = {
  integration: {
    num: '02',
    icon: Network,
    pos: 'left-[84%] top-[12.5%]',
    path: 'M300 270 C 380 260, 470 180, 505 70',
  },
  relationships: {
    num: '03',
    icon: HeartHandshake,
    pos: 'left-[16%] top-[87.5%]',
    path: 'M300 270 C 220 280, 130 380, 95 490',
  },
  community: {
    num: '04',
    icon: Users,
    pos: 'left-[84%] top-[87.5%]',
    path: 'M300 270 C 340 380, 440 440, 505 490',
  },
};

const NODE_ORDER: NodeKey[] = ['integration', 'relationships', 'community'];

const REVEAL =
  'animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-backwards motion-reduce:animate-none';
const delay = (ms: number): React.CSSProperties => ({ animationDelay: `${ms}ms` });

interface DesktopNodeProps {
  node: NodeKey;
  label: string;
  description: string;
  dominant: boolean;
  softened: boolean;
  index: number;
  onActivate: () => void;
  onDeactivate: () => void;
}

function DesktopNode({
  node,
  label,
  description,
  dominant,
  softened,
  index,
  onActivate,
  onDeactivate,
}: DesktopNodeProps) {
  const { num, icon: Icon, pos } = NODE_LAYOUT[node];
  const t = NODE_THEME[node];

  return (
    <div
      tabIndex={0}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      style={delay(400 + index * 150)}
      className={`absolute ${pos} z-20 w-[32%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl border p-3 font-mono outline-none backdrop-blur-md transition-all duration-500 animate-in fade-in zoom-in-95 fill-mode-backwards motion-reduce:animate-none focus-visible:ring-2 focus-visible:ring-ring ${
        dominant
          ? `${t.border} ${t.glow} scale-[1.05] bg-background shadow-xl`
          : softened
          ? 'border-border/40 bg-background/60 opacity-40'
          : 'border-border/60 bg-background/80 shadow-sm'
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${t.soft} ${t.text}`}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <span className="text-[10px] font-bold uppercase leading-tight tracking-wider text-foreground">
          {num} // {label}
        </span>
      </div>
      <p className="mt-2 font-sans text-[11px] leading-snug text-muted-foreground">{description}</p>
      <span
        className={`mt-3 block h-0.5 rounded-full transition-all duration-500 ${t.dot} ${
          dominant ? 'w-full' : 'w-6'
        }`}
      />
    </div>
  );
}

export function HeroSection() {
  const { dictionary } = useLocale();
  const { hero } = dictionary;

  const [activeHoverNode, setActiveHoverNode] = useState<NodeKey | null>(null);

  const isNodeDominant = (node: NodeKey) => activeHoverNode === node;
  const isNodeSoftened = (node: NodeKey) => activeHoverNode !== null && activeHoverNode !== node;

  const identity = NODE_THEME.identity;

  return (
    <section className="relative pt-28 pb-20 md:pt-40 md:pb-36 bg-background border-b border-border/40 overflow-hidden select-none">
      {/* OVERSIZED EDITORIAL WATERMARK */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[18vw] font-black text-foreground/[0.03] tracking-tighter pointer-events-none whitespace-nowrap font-mono z-0">
        ANIMA OS
      </div>

      {/* AMBIENT BACKGROUND: dot grid + soft color washes */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:36px_36px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 z-0 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-10 z-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 space-y-12 sm:space-y-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT: EDITORIAL ANCHOR */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8 z-10">
            <div
              style={delay(0)}
              className={`inline-flex items-center gap-2.5 rounded-full border border-border/60 bg-background/70 px-3.5 py-1.5 font-mono text-xs font-extrabold uppercase tracking-widest text-primary backdrop-blur ${REVEAL}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span>{hero.pill}</span>
            </div>

            <h1
              style={delay(120)}
              className={`text-4xl sm:text-6xl xl:text-7xl font-black text-foreground tracking-tighter leading-[0.95] sm:leading-[0.92] ${REVEAL}`}
            >
              {hero.titleLead}{' '}
              <span className="text-primary relative inline-block">
                {hero.titleHighlight}
                <span
                  aria-hidden
                  style={delay(700)}
                  className="absolute -bottom-1 left-0 h-[0.09em] w-full rounded-full bg-linear-to-r from-amber-400 via-rose-400 to-violet-400 animate-in fade-in slide-in-from-left-8 duration-1000 fill-mode-backwards motion-reduce:animate-none"
                />
              </span>{' '}
              {hero.titleEnd}
            </h1>

            <p
              style={delay(240)}
              className={`text-sm sm:text-xl text-muted-foreground font-light leading-relaxed max-w-xl font-sans ${REVEAL}`}
            >
              {hero.description}
            </p>

            <div
              style={delay(360)}
              className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 ${REVEAL}`}
            >
              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-mono text-xs font-extrabold uppercase tracking-widest text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
              >
                <span>{hero.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <a
                href="#ecosystem"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-border/80 bg-background/60 px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest text-foreground backdrop-blur transition-all hover:border-primary/50 hover:bg-secondary"
              >
                <span>{hero.ctaSecondary}</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* RIGHT: LIVING ECOSYSTEM CANVAS (DESKTOP) */}
          <div className="hidden sm:flex lg:col-span-7 items-center justify-center">
            <div className="relative aspect-[600/560] w-full max-w-[600px]">
              {/* Depth glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[48%] z-0 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/10 blur-3xl"
              />

              {/* Orbit rings */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[48%] z-0 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-dashed border-border/70 [animation-duration:80s] motion-reduce:animate-none"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-rose-500" />
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[48%] z-0 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-border/40 [animation-direction:reverse] [animation-duration:120s] motion-reduce:animate-none"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-sky-500" />
              </div>

              {/* Connector lines + signal packets */}
              <svg
                aria-hidden
                viewBox="0 0 600 560"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                {NODE_ORDER.map((node) => {
                  const dominant = isNodeDominant(node);
                  const softened = isNodeSoftened(node);
                  const t = NODE_THEME[node];
                  const pathId = `hero-path-${node}`;
                  return (
                    <g
                      key={node}
                      className={`${t.text} transition-opacity duration-500 ${
                        softened ? 'opacity-20' : 'opacity-100'
                      }`}
                    >
                      <path
                        id={pathId}
                        d={NODE_LAYOUT[node].path}
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeDasharray={dominant ? undefined : '4 6'}
                        vectorEffect="non-scaling-stroke"
                        style={{
                          strokeWidth: dominant ? 2.5 : 1.5,
                          opacity: dominant ? 1 : 0.55,
                          transition: 'stroke-width 500ms, opacity 500ms',
                        }}
                      />
                      <g className="motion-reduce:hidden">
                        <circle r={dominant ? 5 : 3.5} fill="currentColor">
                          <animateMotion dur="3.2s" repeatCount="indefinite">
                            <mpath href={`#${pathId}`} />
                          </animateMotion>
                        </circle>
                        <circle r={dominant ? 5 : 3.5} fill="currentColor">
                          <animateMotion dur="3.2s" begin="-1.6s" repeatCount="indefinite">
                            <mpath href={`#${pathId}`} />
                          </animateMotion>
                        </circle>
                      </g>
                    </g>
                  );
                })}
              </svg>

              {/* IDENTITY HUB */}
              <div
                style={delay(200)}
                className="absolute left-1/2 top-[48%] z-20 w-[44%] -translate-x-1/2 -translate-y-1/2 animate-in fade-in zoom-in-95 duration-700 fill-mode-backwards motion-reduce:animate-none"
              >
                <div
                  className={`mb-2 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider ${identity.text}`}
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span
                      className={`absolute inline-flex h-full w-full animate-ping rounded-full ${identity.dot}/70 motion-reduce:animate-none`}
                    />
                    <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${identity.dot}`} />
                  </span>
                  <span>01 // {hero.pillars.identity}</span>
                </div>

                <div
                  className={`relative space-y-3 rounded-2xl border bg-background/90 p-5 font-mono text-xs shadow-2xl backdrop-blur-md transition-transform duration-500 hover:scale-[1.02] ${identity.border} ${identity.glow}`}
                >
                  <div
                    className={`absolute -left-3 -top-3 flex h-7 w-7 items-center justify-center rounded-full border-2 bg-background text-[8px] font-bold ${identity.border} ${identity.text}`}
                  >
                    AU
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-2">
                    <div className="flex items-center gap-2 font-bold text-foreground">
                      <QrCode className={`h-4 w-4 ${identity.text}`} />
                      <span>{hero.artifact.tagLabel}</span>
                    </div>
                    <span className={`text-[10px] font-bold ${identity.text}`}>{hero.artifact.tagId}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="font-sans text-sm font-black uppercase tracking-tight text-foreground">
                      {hero.artifact.name}
                    </div>
                    <div className="text-[11px] text-muted-foreground">{hero.artifact.species}</div>
                  </div>

                  <div className="flex items-center justify-between border-t border-border/40 pt-2 text-[10px]">
                    <span className="text-muted-foreground">{hero.artifact.guardianLabel}:</span>
                    <span className="font-bold text-foreground">{hero.artifact.guardianName}</span>
                  </div>

                  <div className="flex items-center gap-1.5 pt-0.5 text-[9px] font-bold uppercase tracking-widest text-emerald-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{hero.artifact.verifiedState} CONTINUITY</span>
                  </div>
                </div>
              </div>

              {/* PILLAR NODES */}
              {NODE_ORDER.map((node, index) => (
                <DesktopNode
                  key={node}
                  node={node}
                  index={index}
                  label={hero.pillars[node]}
                  description={hero.nodeDescriptions[node]}
                  dominant={isNodeDominant(node)}
                  softened={isNodeSoftened(node)}
                  onActivate={() => setActiveHoverNode(node)}
                  onDeactivate={() => setActiveHoverNode(null)}
                />
              ))}
            </div>
          </div>

          {/* MOBILE: VERTICAL TIMELINE */}
          <div className="sm:hidden relative flex flex-col gap-7 pt-4">
            <div
              aria-hidden
              className="absolute bottom-4 left-4 top-4 w-px border-l border-dashed border-border"
            />

            {/* 1. Identity */}
            <div className="relative pl-12">
              <span
                className={`absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border bg-background ${identity.border} ${identity.text}`}
              >
                <QrCode className="h-4 w-4" />
              </span>
              <div
                className={`pb-2 font-mono text-[10px] font-bold uppercase tracking-wider ${identity.text}`}
              >
                01 // {hero.pillars.identity}
              </div>
              <div
                className={`space-y-2 rounded-xl border bg-background p-4 font-mono text-xs shadow-lg ${identity.border} ${identity.glow}`}
              >
                <div className="flex items-center justify-between border-b border-border/60 pb-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-foreground">
                    <QrCode className={`h-3.5 w-3.5 ${identity.text}`} />
                    <span>{hero.artifact.tagLabel}</span>
                  </div>
                  <span className={`text-[9px] font-bold ${identity.text}`}>{hero.artifact.tagId}</span>
                </div>
                <div>
                  <div className="font-sans text-sm font-black uppercase text-foreground">
                    {hero.artifact.name}
                  </div>
                  <div className="text-[10px] text-muted-foreground">{hero.artifact.species}</div>
                </div>
                <div className="flex items-center gap-1.5 pt-1 text-[9px] font-bold uppercase text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{hero.artifact.verifiedState} CONTINUITY</span>
                </div>
              </div>
            </div>

            {/* 2-4. Pillar nodes */}
            {NODE_ORDER.map((node) => {
              const { num, icon: Icon } = NODE_LAYOUT[node];
              const t = NODE_THEME[node];
              return (
                <div key={node} className="relative pl-12">
                  <span
                    className={`absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border bg-background ${t.border} ${t.text}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                    {num} // {hero.pillars[node]}
                  </div>
                  <p className="mt-1 font-sans text-[11px] leading-snug text-muted-foreground">
                    {hero.nodeDescriptions[node]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* TRANSITION THREAD */}
        <div className="pt-12 sm:pt-20 flex flex-col items-center justify-center text-muted-foreground font-mono text-[10px] space-y-2">
          <span className="uppercase tracking-widest font-bold">TOPOLOGY CONTINUITY</span>
          <div className="h-8 sm:h-10 w-px bg-linear-to-b from-primary to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
