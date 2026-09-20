'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { ArrowUpRight, QrCode } from 'lucide-react';

export function HeroSection() {
  const { dictionary } = useLocale();
  const { hero } = dictionary;

  const [activeHoverNode, setActiveHoverNode] = useState<'relationships' | 'integration' | 'community' | null>(null);

  const isNodeDominant = (node: 'relationships' | 'integration' | 'community') => activeHoverNode === node;
  const isNodeSoftened = (node: 'relationships' | 'integration' | 'community') => activeHoverNode !== null && activeHoverNode !== node;

  return (
    <section className="relative pt-28 pb-20 md:pt-40 md:pb-36 bg-background border-b border-border/40 overflow-hidden select-none">
      
      {/* OVERSIZED EDITORIAL BACKGROUND WATERMARK */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[18vw] font-black text-foreground/[0.015] tracking-tighter pointer-events-none whitespace-nowrap font-mono z-0">
        ANIMA OS
      </div>

      {/* AMBIENT CANVAS DEPTH LIGHTING */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:36px_36px] opacity-20 pointer-events-none z-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 space-y-12 sm:space-y-0">
        
        {/* ASYMMETRIC CANVAS LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: EDITORIAL ANCHOR STATEMENT */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 z-10">
            
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary font-extrabold">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>{hero.pill}</span>
            </div>

            <h1 className="text-4xl sm:text-7xl lg:text-8xl font-black text-foreground tracking-tighter leading-[0.95] sm:leading-[0.92]">
              {hero.titleLead}{' '}
              <span className="text-primary relative inline-block">
                {hero.titleHighlight}
              </span>{' '}
              {hero.titleEnd}
            </h1>

            <p className="text-sm sm:text-xl text-muted-foreground font-light leading-relaxed max-w-xl font-sans">
              {hero.description}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Link
                href="/register"
                className="px-8 py-4 rounded-full bg-primary text-primary-foreground text-xs font-mono uppercase tracking-widest font-extrabold shadow-lg hover:bg-primary/90 hover:scale-[1.02] active:scale-98 transition-all text-center flex items-center justify-center gap-2"
              >
                <span>{hero.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <a
                href="#ecosystem"
                className="px-8 py-4 rounded-full border border-border/80 text-foreground hover:border-primary/50 text-xs font-mono uppercase tracking-widest font-bold transition-all text-center"
              >
                {hero.ctaSecondary}
              </a>
            </div>

          </div>

          {/* RIGHT CANVAS: SPATIAL SYSTEM INSTALLATION (DESKTOP VERSION) */}
          <div className="hidden sm:flex lg:col-span-6 relative min-h-[520px] items-center justify-center">
            
            {/* SVG CONNECTOR LINES (DESKTOP ONLY) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
              <line
                x1="45%" y1="48%" x2="78%" y2="20%"
                stroke="currentColor"
                className={`transition-all duration-500 ${
                  isNodeDominant('integration')
                    ? 'text-primary stroke-[2.5px] opacity-100'
                    : isNodeSoftened('integration')
                    ? 'text-border opacity-20 stroke-[1px]'
                    : 'text-primary/40 stroke-[1.5px] opacity-60'
                }`}
                strokeDasharray={isNodeDominant('integration') ? 'none' : '4 4'}
              />
              <line
                x1="45%" y1="48%" x2="20%" y2="80%"
                stroke="currentColor"
                className={`transition-all duration-500 ${
                  isNodeDominant('relationships')
                    ? 'text-primary stroke-[2.5px] opacity-100'
                    : isNodeSoftened('relationships')
                    ? 'text-border opacity-20 stroke-[1px]'
                    : 'text-primary/40 stroke-[1.5px] opacity-60'
                }`}
                strokeDasharray={isNodeDominant('relationships') ? 'none' : '4 4'}
              />
              <line
                x1="45%" y1="48%" x2="78%" y2="80%"
                stroke="currentColor"
                className={`transition-all duration-500 ${
                  isNodeDominant('community')
                    ? 'text-primary stroke-[2.5px] opacity-100'
                    : isNodeSoftened('community')
                    ? 'text-border opacity-20 stroke-[1px]'
                    : 'text-primary/40 stroke-[1.5px] opacity-60'
                }`}
                strokeDasharray={isNodeDominant('community') ? 'none' : '4 4'}
              />
            </svg>

            {/* IDENTITY PROTAGONIST ARTIFACT (DESKTOP) */}
            <div className="absolute top-[38%] left-[35%] -translate-y-1/2 z-20 transition-all duration-500 hover:scale-[1.02]">
              <div className="flex items-center gap-2 font-mono text-[10px] text-primary font-bold pb-2 tracking-wider uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                <span>● 01 // {hero.pillars.identity}</span>
              </div>

              <div className="relative pl-6 pt-3">
                <div className="absolute top-0 left-0 h-6 w-6 rounded-full border-2 border-primary/60 bg-background flex items-center justify-center font-mono text-[8px] text-primary font-bold shadow-xs">
                  AU
                </div>
                <div className="absolute top-6 left-2.5 h-28 w-1 bg-linear-to-b from-primary/60 via-border to-transparent rounded-full" />

                <div className="bg-background/95 backdrop-blur-md p-6 border-l-2 border-primary space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between gap-6 border-b border-border/60 pb-2">
                    <div className="flex items-center gap-2 text-foreground font-bold">
                      <QrCode className="h-4 w-4 text-primary" />
                      <span>{hero.artifact.tagLabel}</span>
                    </div>
                    <span className="text-[10px] text-primary font-bold">
                      {hero.artifact.tagId}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-black text-foreground font-sans uppercase tracking-tight">
                      {hero.artifact.name}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {hero.artifact.species}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border/40 flex items-center justify-between text-[10px]">
                    <span className="text-muted-foreground">{hero.artifact.guardianLabel}:</span>
                    <span className="font-bold text-foreground">{hero.artifact.guardianName}</span>
                  </div>

                  <div className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest pt-0.5">
                    ● {hero.artifact.verifiedState} CONTINUITY
                  </div>
                </div>
              </div>
            </div>

            {/* NODES (DESKTOP) */}
            <div 
              onMouseEnter={() => setActiveHoverNode('integration')}
              onMouseLeave={() => setActiveHoverNode(null)}
              className="absolute top-8 right-4 z-20 space-y-1 font-mono transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="uppercase tracking-wider">● 02 // {hero.pillars.integration}</span>
              </div>
              <p className="text-[10px] text-muted-foreground pl-4 max-w-[180px] font-sans">
                {hero.nodeDescriptions.integration}
              </p>
            </div>

            <div 
              onMouseEnter={() => setActiveHoverNode('relationships')}
              onMouseLeave={() => setActiveHoverNode(null)}
              className="absolute bottom-8 left-4 z-20 space-y-1 font-mono transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="uppercase tracking-wider">● 03 // {hero.pillars.relationships}</span>
              </div>
              <p className="text-[10px] text-muted-foreground pl-4 max-w-[180px] font-sans">
                {hero.nodeDescriptions.relationships}
              </p>
            </div>

            <div 
              onMouseEnter={() => setActiveHoverNode('community')}
              onMouseLeave={() => setActiveHoverNode(null)}
              className="absolute bottom-8 right-4 z-20 space-y-1 font-mono transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="uppercase tracking-wider">● 04 // {hero.pillars.community}</span>
              </div>
              <p className="text-[10px] text-muted-foreground pl-4 max-w-[180px] font-sans">
                {hero.nodeDescriptions.community}
              </p>
            </div>

          </div>

          {/* MOBILE INTENTIONAL VERTICAL INSTALLATION (MOBILE ONLY) */}
          <div className="sm:hidden lg:col-span-6 flex flex-col space-y-8 pt-4 relative">
            
            {/* Vertical Flow Vector Line */}
            <div className="absolute left-[27px] top-8 bottom-8 w-px bg-dashed border-l border-primary/40 z-0" />

            {/* 1. Identity Artifact */}
            <div className="relative z-10 pl-12">
              <div className="flex items-center gap-2 font-mono text-[10px] text-primary font-bold pb-1 tracking-wider uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                <span>● 01 // {hero.pillars.identity}</span>
              </div>
              <div className="bg-background border-l-2 border-primary p-4 space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-border/60 pb-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-foreground">
                    <QrCode className="h-3.5 w-3.5 text-primary" />
                    <span>{hero.artifact.tagLabel}</span>
                  </div>
                  <span className="text-[9px] text-primary font-bold">{hero.artifact.tagId}</span>
                </div>
                <div>
                  <div className="text-sm font-black text-foreground font-sans uppercase">{hero.artifact.name}</div>
                  <div className="text-[10px] text-muted-foreground">{hero.artifact.species}</div>
                </div>
                <div className="text-[9px] text-emerald-500 font-bold uppercase pt-1">
                  ● {hero.artifact.verifiedState} CONTINUITY
                </div>
              </div>
            </div>

            {/* 2. Integration Node */}
            <div className="relative z-10 pl-12 space-y-0.5 font-mono">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="uppercase tracking-wider">● 02 // {hero.pillars.integration}</span>
              </div>
              <p className="text-[10px] text-muted-foreground pl-4 font-sans">{hero.nodeDescriptions.integration}</p>
            </div>

            {/* 3. Relationship Node */}
            <div className="relative z-10 pl-12 space-y-0.5 font-mono">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="uppercase tracking-wider">● 03 // {hero.pillars.relationships}</span>
              </div>
              <p className="text-[10px] text-muted-foreground pl-4 font-sans">{hero.nodeDescriptions.relationships}</p>
            </div>

            {/* 4. Community Node */}
            <div className="relative z-10 pl-12 space-y-0.5 font-mono">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="uppercase tracking-wider">● 04 // {hero.pillars.community}</span>
              </div>
              <p className="text-[10px] text-muted-foreground pl-4 font-sans">{hero.nodeDescriptions.community}</p>
            </div>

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
