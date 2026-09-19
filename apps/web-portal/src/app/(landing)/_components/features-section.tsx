'use client';

import React, { useState } from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { QrCode, HeartHandshake, ShieldCheck, Users, ArrowUpRight, CheckCircle2, FileText, AlertCircle, RefreshCw } from 'lucide-react';

export function FeaturesSection() {
  const { dictionary } = useLocale();
  const { problem, features } = dictionary;
  const [activePillar, setActivePillar] = useState<'identity' | 'relationships' | 'integration' | 'community'>('identity');

  const pillarsIcons = [QrCode, HeartHandshake, ShieldCheck, Users];
  const problemIcons = [FileText, AlertCircle, RefreshCw];

  const translatedPillars = features.pillarsData.map((p, idx) => ({
    ...p,
    icon: pillarsIcons[idx] || QrCode,
  }));

  return (
    <div className="space-y-32 py-24 bg-background border-t border-border/60">

      {/* SECTION 02: THE FRAGMENTATION PROBLEM */}
      <section id="problem" className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
            {problem.pill}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
            {problem.title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {problem.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {problem.cards.map((card, idx) => {
            const Icon = problemIcons[idx] || FileText;
            return (
              <div key={idx} className="p-8 rounded-2xl bg-card border border-border/80 space-y-4">
                <div className="h-10 w-10 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{card.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 03: THE INTERACTIVE ECOSYSTEM */}
      <section id="ecosystem" className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="p-8 sm:p-12 lg:p-16 rounded-3xl bg-card border border-border/80 shadow-xl">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              {features.architecturePill}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              {features.architectureTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {features.architectureDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              {translatedPillars.map((p) => {
                const isActive = activePillar === p.id;
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    onClick={() => setActivePillar(p.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all flex items-start gap-4 ${
                      isActive
                        ? 'border-primary bg-primary/5 shadow-xs'
                        : 'border-border/60 bg-background/50 hover:bg-accent/40'
                    }`}
                  >
                    <div
                      className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-mono text-muted-foreground uppercase">{p.title}</span>
                      <h3 className="text-sm font-bold text-foreground">{p.headline}</h3>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-background p-8 sm:p-10 rounded-2xl border border-border/80 space-y-6">
              {(() => {
                const active = translatedPillars.find((p) => p.id === activePillar)!;
                const Icon = active.icon;
                return (
                  <>
                    <div className="flex items-center justify-between border-b border-border/60 pb-4">
                      <span className="text-xs font-mono uppercase text-primary font-bold">
                        Pillar Focus / {active.id}
                      </span>
                      <Icon className="h-6 w-6 text-primary" />
                    </div>

                    <h3 className="text-2xl font-bold text-foreground leading-snug">
                      {active.headline}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {active.description}
                    </p>

                    <div className="pt-4 border-t border-border/60 space-y-2">
                      <span className="text-[11px] font-mono uppercase text-muted-foreground block">
                        Core Capabilities
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                        {active.metrics.map((m, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-lg bg-card border border-border/60 text-xs font-semibold text-foreground flex items-center gap-2"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                            <span>{m}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: DETAILED PILLAR BREAKDOWNS */}
      <section id="identity" className="container mx-auto px-4 sm:px-6 lg:px-12 space-y-24">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase text-primary font-semibold">{features.identityDeepDive.pill}</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
              {features.identityDeepDive.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {features.identityDeepDive.desc}
            </p>
            <ul className="space-y-3 pt-2 text-sm text-foreground">
              <li className="flex items-center gap-3">
                <div className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">✓</div>
                <span>{features.identityDeepDive.bullet1}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">✓</div>
                <span>{features.identityDeepDive.bullet2}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">✓</div>
                <span>{features.identityDeepDive.bullet3}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-card p-8 rounded-3xl border border-border/80 shadow-md">
            <div className="font-mono text-xs text-muted-foreground uppercase pb-4 border-b border-border/60 flex justify-between">
              <span>System Diagram</span>
              <span className="text-primary font-bold">{features.identityDeepDive.diagramLabel}</span>
            </div>
            <div className="py-8 space-y-4 text-center font-mono">
              <div className="p-4 rounded-xl bg-background border border-border text-xs text-foreground font-bold">
                PHYSICAL PET TAG (QR)
              </div>
              <div className="text-primary font-bold">↓ SCAN</div>
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 text-xs text-primary font-bold">
                ANIMA UNITY IDENTITY RESOLVER
              </div>
              <div className="text-primary font-bold">↓ VERIFY</div>
              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="p-3 rounded-lg bg-background border border-border/80 text-[11px]">
                  <strong>Medical Record</strong><br />
                  Vaccines, SIP Vet Sync
                </div>
                <div className="p-3 rounded-lg bg-background border border-border/80 text-[11px]">
                  <strong>Guardian Contact</strong><br />
                  Encrypted SOS Alert
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="relationships" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-12">
          <div className="lg:col-span-6 order-2 lg:order-1 bg-card p-8 rounded-3xl border border-border/80 shadow-md space-y-4">
            <div className="font-mono text-xs text-muted-foreground uppercase pb-2 border-b border-border/60">
              Guardianship & Adoption Continuity
            </div>
            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-xl bg-background border border-border flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold block text-foreground">Shelter Intake</span>
                  <span className="text-[10px] font-mono text-muted-foreground">Jakarta Animal Welfare Rescue</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground">Completed</span>
              </div>
              <div className="p-4 rounded-xl bg-background border border-border flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold block text-foreground">Digital Adoption Contract</span>
                  <span className="text-[10px] font-mono text-muted-foreground">Signed by Adopter & Shelter</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">Binding</span>
              </div>
              <div className="p-4 rounded-xl bg-background border border-border flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold block text-foreground">Ongoing Guardianship</span>
                  <span className="text-[10px] font-mono text-muted-foreground">Lifetime Welfare Verification</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold">Active</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <span className="text-xs font-mono uppercase text-primary font-semibold">{features.relationshipsDeepDive.pill}</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
              {features.relationshipsDeepDive.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {features.relationshipsDeepDive.desc}
            </p>
          </div>
        </div>

      </section>

      {/* SECTION 06: INTEGRATION & COMMUNITY OVERVIEW */}
      <section id="integration" className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="p-10 rounded-3xl bg-card border border-border/80 space-y-6">
            <span className="text-xs font-mono uppercase text-primary font-semibold">{features.integrationOverview.pill}</span>
            <h3 className="text-2xl font-bold text-foreground">{features.integrationOverview.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {features.integrationOverview.desc}
            </p>
            <a href="/register" className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline pt-2">
              <span>{features.integrationOverview.linkText}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div id="community" className="p-10 rounded-3xl bg-card border border-border/80 space-y-6">
            <span className="text-xs font-mono uppercase text-primary font-semibold">{features.communityOverview.pill}</span>
            <h3 className="text-2xl font-bold text-foreground">{features.communityOverview.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {features.communityOverview.desc}
            </p>
            <a href="/register" className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline pt-2">
              <span>{features.communityOverview.linkText}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
