'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Shield, Building2 } from 'lucide-react';

export function ImpactStoriesSection() {
  return (
    <section id="impact" className="py-24 bg-background border-t border-border/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 space-y-20">
        
        {/* IMPACT METRICS */}
        <div className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              Measurable Continuity
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
              Building Trust Through Real Numbers.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Our unified ecosystem ensures every animal identity is traceable, protected, and supported.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-2xl bg-card border border-border/80 space-y-2">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">12K+</div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">Animals Connected</div>
              <p className="text-xs text-muted-foreground pt-1">
                Active digital pet identities provisioned across shelters and home guardians.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/80 space-y-2">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">180+</div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">Welfare Partners</div>
              <p className="text-xs text-muted-foreground pt-1">
                Verified shelters, rescue groups, and licensed veterinary clinics.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/80 space-y-2">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">100%</div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">Signed Contracts</div>
              <p className="text-xs text-muted-foreground pt-1">
                Digital adoption agreements recorded with immutable timestamp audit logs.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/80 space-y-2">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">3.4K</div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">Community Members</div>
              <p className="text-xs text-muted-foreground pt-1">
                Guardians, rescuers, and volunteers actively verifying local animal reports.
              </p>
            </div>
          </div>
        </div>

        {/* STORIES WITH IMAGE INJECTION */}
        <div className="pt-12 border-t border-border/60 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                Real Lives Connected
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                This Ecosystem Exists for Real Stories.
              </h2>
            </div>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
            >
              <span>View Ecosystem Directory</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Story Card 1 */}
            <div className="rounded-3xl bg-card border border-border/80 overflow-hidden flex flex-col justify-between space-y-6">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=800&auto=format&fit=crop"
                  alt="Milo domestic cat"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-xs px-3 py-1 rounded-full text-[10px] font-mono text-muted-foreground uppercase border border-border/60">
                  STORY #081 • JAKARTA
                </div>
              </div>
              <div className="p-8 pt-0 space-y-4">
                <div className="text-xs font-mono text-primary font-bold">REUNIFIED IN 3 HOURS</div>
                <h3 className="text-xl font-bold text-foreground">
                  "Milo lost his tag, but his QR profile stayed linked to his clinic records."
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  When Milo slipped out during a storm, a community rescuer scanned his Anima Unity physical tag. The system immediately alerted his guardian while routing emergency medical allergies to the nearest clinic.
                </p>
                <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-foreground">
                  <span className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" /> Guardian: Budi S.
                  </span>
                  <span className="text-muted-foreground font-mono">Domestic Cat</span>
                </div>
              </div>
            </div>

            {/* Story Card 2 */}
            <div className="rounded-3xl bg-card border border-border/80 overflow-hidden flex flex-col justify-between space-y-6">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=800&auto=format&fit=crop"
                  alt="Shelter dog adoption"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-xs px-3 py-1 rounded-full text-[10px] font-mono text-muted-foreground uppercase border border-border/60">
                  STORY #142 • BANDUNG
                </div>
              </div>
              <div className="p-8 pt-0 space-y-4">
                <div className="text-xs font-mono text-primary font-bold">TRANSPARENT ADOPTION</div>
                <h3 className="text-xl font-bold text-foreground">
                  "Complete medical transparency gave our shelter adopters total peace of mind."
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Bandung Animal Rescue used Anima Unity to digitize 45 medical records. Adopters signed legally binding contracts online and received the full lifetime health record instantly.
                </p>
                <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-foreground">
                  <span className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" /> Shelter Partner
                  </span>
                  <span className="text-muted-foreground font-mono">45 Adoptions Signed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
