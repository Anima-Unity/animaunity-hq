'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, QrCode, Shield, HeartHandshake, Users } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Editorial Text Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/60 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              An Operating System for Animal Welfare
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.05]">
              Every Animal Deserves <br className="hidden sm:block" />
              a <span className="text-primary italic font-serif font-normal">Connected</span> Life.
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground font-normal max-w-xl leading-relaxed">
              Anima Unity connects animal identity, lifelong relationships, digital medical records, and community action into one living ecosystem.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-md transition-transform active:scale-95"
              >
                <span>Explore Ecosystem</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              
              <a
                href="#ecosystem"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-border text-xs font-semibold uppercase tracking-wider text-foreground hover:bg-card transition-colors"
              >
                How It Works
              </a>
            </div>

            {/* Pillar badges */}
            <div className="pt-8 border-t border-border/60 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-muted-foreground uppercase block">01 / Identity</span>
                <span className="font-medium text-foreground flex items-center gap-1">
                  <QrCode className="h-3.5 w-3.5 text-primary" /> Persistent Profile
                </span>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-muted-foreground uppercase block">02 / Relationships</span>
                <span className="font-medium text-foreground flex items-center gap-1">
                  <HeartHandshake className="h-3.5 w-3.5 text-primary" /> Guardianship
                </span>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-muted-foreground uppercase block">03 / Integration</span>
                <span className="font-medium text-foreground flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5 text-primary" /> Physical + Digital
                </span>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-muted-foreground uppercase block">04 / Community</span>
                <span className="font-medium text-foreground flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-primary" /> Collective Action
                </span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card Column with Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl border border-border/80 bg-card p-6 lg:p-8 shadow-2xl space-y-6 overflow-hidden">
              <div className="flex items-center justify-between border-b border-border/60 pb-4">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                    Digital Pet Tag Preview
                  </span>
                  <h3 className="text-base font-bold text-foreground">Luna • Domestic Shorthair</h3>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-primary/10 text-primary border border-primary/20">
                  VERIFIED
                </span>
              </div>

              {/* Central Visual Presentation with Image */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border/50 group">
                <img
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1000&auto=format&fit=crop"
                  alt="Luna Digital Profile"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent flex flex-col justify-between p-5">
                  <div className="flex justify-between items-start">
                    <div className="h-10 w-10 rounded-xl bg-background/90 backdrop-blur-md border border-border/80 flex items-center justify-center shadow-xs">
                      <QrCode className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-[11px] font-mono text-foreground bg-background/90 backdrop-blur-md px-2 py-0.5 rounded border border-border/40 font-semibold">
                      ID: #AU-2026-9081
                    </span>
                  </div>

                  <div className="space-y-1 text-left">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider block">
                      Continuity Active
                    </span>
                    <p className="text-xs text-foreground font-medium leading-relaxed">
                      Linked to Guardian: <strong className="text-foreground">Siti Nurhaliza</strong> • Shelter Intake & Medical History Recorded
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom System Status */}
              <div className="pt-2 flex items-center justify-between text-xs text-muted-foreground border-t border-border/60 font-mono">
                <span>Ecosystem Status: Connected</span>
                <span className="text-primary font-bold">100% Continuity</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
