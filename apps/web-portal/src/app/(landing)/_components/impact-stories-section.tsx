'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { formatNumber } from '@/lib/i18n/formatters';
import { ArrowUpRight, Shield, Building2, Activity } from 'lucide-react';

export function ImpactStoriesSection() {
  const { dictionary, locale } = useLocale();
  const { regional } = dictionary;
  const story = regional.featuredStory;

  const isId = locale.startsWith('id');

  return (
    <section id="impact" className="py-28 bg-background border-t border-border/40 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 space-y-24">
        
        {/* IMPACT METRICS TELEMETRY */}
        <div className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold flex items-center gap-2">
              <Activity className="h-4 w-4 animate-pulse" />
              <span>{isId ? 'Kontinuitas Terukur' : 'Measurable Continuity'} • {regional.regionName}</span>
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tighter">
              {isId ? 'Membangun Kepercayaan Melalui Angka Nyata.' : 'Building Trust Through Real Numbers.'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-3xl bg-card border border-border/80 space-y-2 relative overflow-hidden">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">
                {formatNumber(12000, locale)}+
              </div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                {isId ? 'Hewan Terhubung' : 'Animals Connected'}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-card border border-border/80 space-y-2 relative overflow-hidden">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">
                {formatNumber(regional.partnerCount, locale)}+
              </div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                {isId ? 'Mitra Kesejahteraan' : 'Welfare Partners'} ({regional.regionName})
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-card border border-border/80 space-y-2 relative overflow-hidden">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">100%</div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                {isId ? 'Kontrak Ditandatangani' : 'Signed Contracts'}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-card border border-border/80 space-y-2 relative overflow-hidden">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">
                {formatNumber(3400, locale)}
              </div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                {isId ? 'Anggota Komunitas' : 'Community Members'}
              </div>
            </div>
          </div>
        </div>

        {/* FEATURED EDITORIAL STORIES */}
        <div className="pt-12 border-t border-border/60 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">
                {isId ? 'Kisah Nyata Terhubung' : 'Real Lives Connected'} • {regional.regionName}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight">
                {isId ? 'Ekosistem Ini Ada untuk Kehidupan Nyata.' : 'This Ecosystem Exists for Real Stories.'}
              </h2>
            </div>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-primary hover:underline"
            >
              <span>{isId ? 'Lihat Direktori Ekosistem' : 'View Ecosystem Directory'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-card border border-border/80 overflow-hidden flex flex-col justify-between space-y-6 p-8">
              <div className="space-y-4 font-mono">
                <span className="text-xs text-primary font-bold">{story.badge}</span>
                <h3 className="text-2xl font-bold text-foreground font-sans">{story.quote}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans">{story.body}</p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-mono text-foreground">
                <span className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" /> {story.entity}
                </span>
                <span className="text-muted-foreground">{story.type}</span>
              </div>
            </div>

            <div className="rounded-3xl bg-card border border-border/80 overflow-hidden flex flex-col justify-between space-y-6 p-8">
              <div className="space-y-4 font-mono">
                <span className="text-xs text-primary font-bold">{isId ? 'EKOSISTEM GLOBAL' : 'GLOBAL ECOSYSTEM'}</span>
                <h3 className="text-2xl font-bold text-foreground font-sans">
                  {isId 
                    ? '"Transparansi medis yang lengkap memberikan ketenangan pikiran total bagi adopter selter kami."'
                    : '"Complete medical transparency gave our shelter adopters total peace of mind."'}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans">
                  {isId
                    ? 'Selter terverifikasi menggunakan Anima Unity untuk mendigitalisasi rekam medis, menerbitkan perjanjian yang sah, dan menjaga kontinuitas identitas hewan.'
                    : 'Verified shelters use Anima Unity to digitize medical records, issue binding agreements, and maintain continuous animal identity.'}
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-mono text-foreground">
                <span className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-primary" /> {isId ? 'Mitra Selter Global' : 'Global Shelter Partner'}
                </span>
                <span className="text-muted-foreground">{isId ? 'Audit Lolos' : 'Audit Passed'}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
