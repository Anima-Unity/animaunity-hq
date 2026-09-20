'use client';

import React, { useState } from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { QrCode, HeartHandshake, ShieldCheck, Users } from 'lucide-react';

type SubsystemKey = 'relationship' | 'integration' | 'community';

export function EcosystemSection() {
  const { dictionary } = useLocale();
  const eco = dictionary.ecosystem;
  const artifact = dictionary.hero.artifact;

  const [activeSubsystem, setActiveSubsystem] = useState<SubsystemKey | null>(null);

  const isEmphasized = (key: SubsystemKey) => {
    return activeSubsystem === null || activeSubsystem === key;
  };

  const isSoftened = (key: SubsystemKey) => {
    return activeSubsystem !== null && activeSubsystem !== key;
  };

  return (
    <section id="ecosystem" className="py-24 sm:py-36 bg-background border-t border-border/40 relative overflow-hidden select-none">
      
      {/* BACKGROUND AMBIENT CANVAS DEPTH */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:32px_32px] opacity-15 pointer-events-none z-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 space-y-20">
        
        {/* =========================================================================
            1. EDITORIAL SECTION HEADER
           ========================================================================= */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary font-extrabold">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span>{eco.eyebrow}</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tighter leading-tight">
            {eco.title}
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground font-light leading-relaxed font-sans">
            {eco.description}
          </p>
        </div>


        {/* =========================================================================
            2. SPATIAL SYSTEM CANVAS (DESKTOP)
           ========================================================================= */}
        <div className="hidden md:flex flex-col items-center space-y-12 relative">
          
          {/* PERSISTENT IDENTITY ANCHOR */}
          <div className="relative z-20 w-full max-w-xl">
            <div className="text-center font-mono text-[10px] text-primary font-bold uppercase tracking-widest pb-3">
              {eco.identity.label}
            </div>

            <div className="p-6 bg-background/95 backdrop-blur-md border-2 border-primary rounded-xl font-mono space-y-3 shadow-xs transition-all duration-300">
              <div className="flex items-center justify-between border-b border-border/60 pb-2">
                <div className="flex items-center gap-2 font-bold text-foreground text-xs">
                  <QrCode className="h-4 w-4 text-primary" />
                  <span>{artifact.tagLabel}</span>
                </div>
                <span className="text-[10px] text-primary font-bold">
                  {artifact.tagId}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-base font-black font-sans text-foreground block">
                    {artifact.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {artifact.species}
                  </span>
                </div>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full font-bold">
                  ● PERSISTENT ANCHOR
                </span>
              </div>
            </div>
          </div>

          {/* PARALLEL SVG CONDUCTOR THREADS (BUS TOPOLOGY) */}
          <div className="w-full max-w-5xl h-16 relative pointer-events-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              {/* Central Trunk Line from Identity Anchor */}
              <line x1="50%" y1="0%" x2="50%" y2="40%" stroke="currentColor" className="text-primary stroke-[2px]" />
              {/* Parallel System Bus Bar */}
              <line x1="18%" y1="40%" x2="82%" y2="40%" stroke="currentColor" className="text-primary/60 stroke-[1.5px]" />
              
              {/* Parallel Conductors to 3 Connected Subsystems */}
              <line x1="18%" y1="40%" x2="18%" y2="100%" stroke="currentColor" className={`transition-all duration-300 ${isEmphasized('relationship') ? 'text-primary stroke-[2px] opacity-100' : 'text-primary/30 stroke-[1px] opacity-40'}`} />
              <line x1="50%" y1="40%" x2="50%" y2="100%" stroke="currentColor" className={`transition-all duration-300 ${isEmphasized('integration') ? 'text-primary stroke-[2px] opacity-100' : 'text-primary/30 stroke-[1px] opacity-40'}`} />
              <line x1="82%" y1="40%" x2="82%" y2="100%" stroke="currentColor" className={`transition-all duration-300 ${isEmphasized('community') ? 'text-primary stroke-[2px] opacity-100' : 'text-primary/30 stroke-[1px] opacity-40'}`} />
            </svg>
          </div>

          {/* THREE PARALLEL CONNECTED SUBSYSTEMS */}
          <div className="grid grid-cols-3 gap-8 w-full max-w-5xl items-start">
            
            {/* SUBSYSTEM 01: RELATIONSHIP */}
            <div
              tabIndex={0}
              role="region"
              aria-label={eco.relationship.title}
              onMouseEnter={() => setActiveSubsystem('relationship')}
              onMouseLeave={() => setActiveSubsystem(null)}
              onFocus={() => setActiveSubsystem('relationship')}
              onBlur={() => setActiveSubsystem(null)}
              className={`space-y-3 font-mono transition-all duration-300 focus-visible:outline-2 focus-visible:outline-primary p-4 border-t-2 cursor-pointer ${
                isEmphasized('relationship')
                  ? 'border-primary opacity-100 scale-[1.01]'
                  : 'border-border/40 opacity-60'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-xs text-foreground">
                <HeartHandshake className="h-4 w-4 text-primary shrink-0" />
                <span>{eco.relationship.label}</span>
              </div>
              <h3 className="text-sm font-bold text-foreground font-sans">{eco.relationship.title}</h3>
              <p className="text-xs text-muted-foreground font-sans leading-relaxed">{eco.relationship.description}</p>
              <div className="pt-2 text-[10px] text-primary font-bold border-t border-border/20">
                {eco.relationship.connectorLabel}
              </div>
            </div>

            {/* SUBSYSTEM 02: INTEGRATION */}
            <div
              tabIndex={0}
              role="region"
              aria-label={eco.integration.title}
              onMouseEnter={() => setActiveSubsystem('integration')}
              onMouseLeave={() => setActiveSubsystem(null)}
              onFocus={() => setActiveSubsystem('integration')}
              onBlur={() => setActiveSubsystem(null)}
              className={`space-y-3 font-mono transition-all duration-300 focus-visible:outline-2 focus-visible:outline-primary p-4 border-t-2 cursor-pointer ${
                isEmphasized('integration')
                  ? 'border-primary opacity-100 scale-[1.01]'
                  : 'border-border/40 opacity-60'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-xs text-foreground">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                <span>{eco.integration.label}</span>
              </div>
              <h3 className="text-sm font-bold text-foreground font-sans">{eco.integration.title}</h3>
              <p className="text-xs text-muted-foreground font-sans leading-relaxed">{eco.integration.description}</p>
              <div className="pt-2 text-[10px] text-primary font-bold border-t border-border/20">
                {eco.integration.connectorLabel}
              </div>
            </div>

            {/* SUBSYSTEM 03: COMMUNITY */}
            <div
              tabIndex={0}
              role="region"
              aria-label={eco.community.title}
              onMouseEnter={() => setActiveSubsystem('community')}
              onMouseLeave={() => setActiveSubsystem(null)}
              onFocus={() => setActiveSubsystem('community')}
              onBlur={() => setActiveSubsystem(null)}
              className={`space-y-3 font-mono transition-all duration-300 focus-visible:outline-2 focus-visible:outline-primary p-4 border-t-2 cursor-pointer ${
                isEmphasized('community')
                  ? 'border-primary opacity-100 scale-[1.01]'
                  : 'border-border/40 opacity-60'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-xs text-foreground">
                <Users className="h-4 w-4 text-primary shrink-0" />
                <span>{eco.community.label}</span>
              </div>
              <h3 className="text-sm font-bold text-foreground font-sans">{eco.community.title}</h3>
              <p className="text-xs text-muted-foreground font-sans leading-relaxed">{eco.community.description}</p>
              <div className="pt-2 text-[10px] text-primary font-bold border-t border-border/20">
                {eco.community.connectorLabel}
              </div>
            </div>

          </div>

          {/* SYSTEM BOUNDARY: AMBIENT CONTINUITY ENVELOPE */}
          <div className="w-full max-w-5xl pt-8 border-t border-primary/30 flex flex-col items-center text-center font-mono space-y-2">
            <span className="text-[10px] text-primary font-bold tracking-widest uppercase">
              {eco.continuity.label}
            </span>
            <p className="text-xs sm:text-sm text-muted-foreground font-sans max-w-2xl leading-relaxed">
              {eco.continuity.statement}
            </p>
          </div>

        </div>


        {/* =========================================================================
            3. PARALLEL SYSTEM DIAGRAM (MOBILE INTENTIONAL FLOW)
           ========================================================================= */}
        <div className="md:hidden flex flex-col space-y-8 relative pl-6 border-l-2 border-primary/40">
          
          {/* Identity Anchor Mobile */}
          <div className="space-y-2 font-mono">
            <span className="text-[10px] text-primary font-bold uppercase block">{eco.identity.label}</span>
            <div className="p-4 bg-background border border-primary font-mono text-xs space-y-2">
              <div className="flex items-center justify-between border-b border-border/60 pb-1">
                <span className="font-bold text-foreground">{artifact.tagLabel}</span>
                <span className="text-primary font-bold">{artifact.tagId}</span>
              </div>
              <div className="text-sm font-bold font-sans text-foreground">{artifact.name}</div>
              <div className="text-[10px] text-muted-foreground">{artifact.species}</div>
            </div>
          </div>

          {/* Subsystem 01: Relationship */}
          <div className="space-y-1 font-mono pt-2">
            <span className="text-xs font-bold text-foreground block">{eco.relationship.label}</span>
            <h3 className="text-sm font-bold font-sans text-foreground">{eco.relationship.title}</h3>
            <p className="text-xs text-muted-foreground font-sans">{eco.relationship.description}</p>
            <div className="text-[10px] text-primary font-bold pt-1">{eco.relationship.connectorLabel}</div>
          </div>

          {/* Subsystem 02: Integration */}
          <div className="space-y-1 font-mono pt-2">
            <span className="text-xs font-bold text-foreground block">{eco.integration.label}</span>
            <h3 className="text-sm font-bold font-sans text-foreground">{eco.integration.title}</h3>
            <p className="text-xs text-muted-foreground font-sans">{eco.integration.description}</p>
            <div className="text-[10px] text-primary font-bold pt-1">{eco.integration.connectorLabel}</div>
          </div>

          {/* Subsystem 03: Community */}
          <div className="space-y-1 font-mono pt-2">
            <span className="text-xs font-bold text-foreground block">{eco.community.label}</span>
            <h3 className="text-sm font-bold font-sans text-foreground">{eco.community.title}</h3>
            <p className="text-xs text-muted-foreground font-sans">{eco.community.description}</p>
            <div className="text-[10px] text-primary font-bold pt-1">{eco.community.connectorLabel}</div>
          </div>

          {/* Continuity System Property Mobile */}
          <div className="space-y-1 font-mono pt-6 border-t border-primary/40">
            <span className="text-[10px] text-primary font-bold block uppercase">{eco.continuity.label}</span>
            <p className="text-xs text-muted-foreground font-sans leading-relaxed">{eco.continuity.statement}</p>
          </div>

        </div>

      </div>
    </section>
  );
}
