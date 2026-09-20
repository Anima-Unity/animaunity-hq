'use client';

import React, { useState } from 'react';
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
  Clock,
  Radio,
  FileCode,
  MapPin
} from 'lucide-react';

export function FeaturesSection() {
  const { dictionary } = useLocale();
  const { problem, features } = dictionary;
  
  // Interactive State for Signature Moment
  const [activeNode, setActiveNode] = useState<'identity' | 'relationships' | 'integration' | 'community'>('identity');
  const [hoveredProblem, setHoveredProblem] = useState<number | null>(null);

  const pillarsIcons = [QrCode, HeartHandshake, ShieldCheck, Users];
  const problemIcons = [FileText, AlertCircle, RefreshCw];

  const translatedPillars = features.pillarsData.map((p, idx) => ({
    ...p,
    icon: pillarsIcons[idx] || QrCode,
  }));

  const activePillarData = translatedPillars.find((p) => p.id === activeNode) || translatedPillars[0];

  return (
    <div className="space-y-40 py-24 bg-background border-t border-border/40 overflow-hidden relative">

      {/* BACKGROUND DEPTHTEXTURE GRID */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      {/* 1. EDITORIAL STATEMENT & SYSTEM FAULTS (Structural Challenge) */}
      <section id="problem" className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Asymmetrical Oversized Header */}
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

        {/* Spatial Fault Layers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {problem.cards.map((card, idx) => {
            const Icon = problemIcons[idx] || FileText;
            const isHovered = hoveredProblem === idx;
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredProblem(idx)}
                onMouseLeave={() => setHoveredProblem(null)}
                className={`p-8 rounded-3xl border transition-all duration-300 relative bg-card/60 backdrop-blur-md ${
                  isHovered
                    ? 'border-destructive shadow-2xl shadow-destructive/10 -translate-y-2'
                    : 'border-border/80 shadow-sm'
                }`}
              >
                {/* Visual Metadata Overlay */}
                <div className="flex items-center justify-between mb-8 border-b border-border/60 pb-3">
                  <span className="text-[10px] font-mono text-destructive font-bold uppercase tracking-widest">
                    SYSTEM FAULT // 0{idx + 1}
                  </span>
                  <div className="h-2 w-2 rounded-full bg-destructive animate-ping" />
                </div>

                <div className="h-12 w-12 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mb-6">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">{card.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {card.desc}
                </p>

                {/* Spatial Connection Tag */}
                <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                  <span>IMPACT: UNCONNECTED</span>
                  <span className="text-destructive font-bold">CRITICAL</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>


      {/* 2. SIGNATURE MOMENT — SPATIAL ECOSYSTEM ASSEMBLY CANVAS */}
      <section id="ecosystem" className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="p-8 sm:p-14 lg:p-20 rounded-3xl bg-card border border-border/80 shadow-2xl relative overflow-hidden">
          
          {/* Header & Concept Callout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 border-b border-border/60 pb-10">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left: Node Navigation Bar */}
            <div className="lg:col-span-5 space-y-3">
              {translatedPillars.map((p) => {
                const isActive = activeNode === p.id;
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    onClick={() => setActiveNode(p.id)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between group relative ${
                      isActive
                        ? 'border-primary bg-primary text-primary-foreground shadow-xl shadow-primary/20 scale-[1.02] z-10'
                        : 'border-border/80 bg-background/80 hover:bg-card text-foreground'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted text-muted-foreground group-hover:text-foreground'
                      }`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className={`text-[10px] font-mono uppercase tracking-widest block font-bold ${
                          isActive ? 'text-primary-foreground/80' : 'text-muted-foreground'
                        }`}>
                          {p.title}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold leading-snug">{p.headline}</h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isActive && <Radio className="h-4 w-4 text-primary-foreground animate-pulse" />}
                      <ArrowUpRight className={`h-4 w-4 transition-transform ${
                        isActive ? 'rotate-45 text-primary-foreground' : 'text-muted-foreground opacity-0 group-hover:opacity-100'
                      }`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Live Interactive Ecosystem Product Canvas */}
            <div className="lg:col-span-7 bg-background p-8 sm:p-12 rounded-3xl border border-border/80 shadow-inner flex flex-col justify-between space-y-8 relative">
              
              {/* Canvas Header */}
              <div className="flex items-center justify-between border-b border-border/60 pb-4">
                <div className="flex items-center gap-3">
                  <Activity className="h-4 w-4 text-primary animate-pulse" />
                  <span className="text-xs font-mono uppercase tracking-widest text-foreground font-bold">
                    SYSTEM RESOLVER // NODE: <span className="text-primary">{activeNode.toUpperCase()}</span>
                  </span>
                </div>
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold">
                  ● ACTIVE CONNECTION
                </span>
              </div>

              {/* Dynamic Headline & Description */}
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-4xl font-black text-foreground leading-snug tracking-tight">
                  {activePillarData.headline}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {activePillarData.description}
                </p>
              </div>

              {/* Real UI Fragment / Live Identity Card Simulation */}
              <div className="p-6 rounded-2xl bg-card border border-border/80 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-muted-foreground">LIVE ENTITY DATA:</span>
                  <span className="text-primary font-bold">#AU-PASSPORT-2026</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activePillarData.metrics.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-background border border-border/60 text-xs font-bold text-foreground flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* 3. PERSISTENT VISUAL OBJECT & EDITORIAL STORYTELLING */}
      <section id="identity" className="container mx-auto px-4 sm:px-6 lg:px-12 space-y-32 relative z-10">

        {/* Identity Section: Physical Tag to Digital Passport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-black">
              {features.identityDeepDive.pill}
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tighter leading-none">
              {features.identityDeepDive.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {features.identityDeepDive.desc}
            </p>

            <div className="space-y-3 pt-2 font-medium text-sm text-foreground">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/60">
                <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0">✓</div>
                <span>{features.identityDeepDive.bullet1}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/60">
                <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0">✓</div>
                <span>{features.identityDeepDive.bullet2}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/60">
                <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0">✓</div>
                <span>{features.identityDeepDive.bullet3}</span>
              </div>
            </div>
          </div>

          {/* REAL PRODUCT UI OBJECT: Luna's Pet Passport */}
          <div className="lg:col-span-6 bg-card p-8 sm:p-10 rounded-3xl border border-border/80 shadow-2xl relative space-y-6">
            <div className="flex items-center justify-between border-b border-border/60 pb-4">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <span className="text-xs font-mono uppercase text-foreground font-bold">DIGITAL PASSPORT</span>
              </div>
              <span className="text-[10px] font-mono bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-bold">
                VERIFIED ECOSYSTEM ID
              </span>
            </div>

            {/* Passport UI Header */}
            <div className="flex items-center gap-5 p-4 rounded-2xl bg-background border border-border/80">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-black text-2xl border border-primary/20 shrink-0">
                🐱
              </div>
              <div>
                <h4 className="text-xl font-black text-foreground">Luna • Domestic Shorthair</h4>
                <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground pt-1">
                  <span>ID: #AU-2026-9081</span>
                  <span>•</span>
                  <span className="text-emerald-500 font-bold">Vax: Up-to-Date</span>
                </div>
              </div>
            </div>

            {/* Connected Guardian & Clinic Logs */}
            <div className="grid grid-cols-2 gap-4 font-mono text-xs">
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

        </div>

        {/* Relationships Section: Lifelong Continuity */}
        <div id="relationships" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-10">
          
          <div className="lg:col-span-6 order-2 lg:order-1 bg-card p-8 sm:p-10 rounded-3xl border border-border/80 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-border/60 pb-4 font-mono text-xs">
              <span className="font-bold text-foreground">GUARDIANSHIP CONTINUITY THREAD</span>
              <span className="text-emerald-500 font-bold">● BINDING</span>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-background border border-border/80 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-muted-foreground uppercase block">01 / Shelter Rescue Intake</span>
                  <span className="font-bold text-foreground">Jakarta Animal Rescue Center</span>
                </div>
                <span className="text-[10px] px-2 py-1 rounded bg-muted text-muted-foreground font-bold">Completed</span>
              </div>

              <div className="p-4 rounded-2xl bg-background border border-primary/40 flex items-center justify-between shadow-xs">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-primary font-bold uppercase block">02 / Digital Adoption Contract</span>
                  <span className="font-bold text-foreground">Signed by Adopter & Shelter Manager</span>
                </div>
                <span className="text-[10px] px-2 py-1 rounded bg-primary text-primary-foreground font-bold">Verified</span>
              </div>

              <div className="p-4 rounded-2xl bg-background border border-border/80 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-muted-foreground uppercase block">03 / Continuous Guardianship</span>
                  <span className="font-bold text-foreground">Lifelong Medical & Welfare Tracking</span>
                </div>
                <span className="text-[10px] px-2 py-1 rounded bg-emerald-500/10 text-emerald-500 font-bold">Active</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-black">
              {features.relationshipsDeepDive.pill}
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tighter leading-none">
              {features.relationshipsDeepDive.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {features.relationshipsDeepDive.desc}
            </p>
          </div>

        </div>

      </section>


      {/* 4. INTEGRATION & COMMUNITY OVERVIEW */}
      <section id="integration" className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="p-10 sm:p-12 rounded-3xl bg-card border border-border/80 space-y-6 shadow-xl hover:border-primary/40 transition-all duration-300">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-bold uppercase">
              <FileCode className="h-3.5 w-3.5" />
              <span>{features.integrationOverview.pill}</span>
            </div>
            <h3 className="text-3xl font-black text-foreground">{features.integrationOverview.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {features.integrationOverview.desc}
            </p>
            <a href="/register" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:underline pt-2">
              <span>{features.integrationOverview.linkText}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div id="community" className="p-10 sm:p-12 rounded-3xl bg-card border border-border/80 space-y-6 shadow-xl hover:border-primary/40 transition-all duration-300">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-bold uppercase">
              <MapPin className="h-3.5 w-3.5" />
              <span>{features.communityOverview.pill}</span>
            </div>
            <h3 className="text-3xl font-black text-foreground">{features.communityOverview.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {features.communityOverview.desc}
            </p>
            <a href="/register" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:underline pt-2">
              <span>{features.communityOverview.linkText}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
