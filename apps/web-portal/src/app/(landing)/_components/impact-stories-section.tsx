'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { formatNumber } from '@/lib/i18n/formatters';
import { ArrowUpRight, Shield, Building2 } from 'lucide-react';

export function ImpactStoriesSection() {
  const { dictionary, locale } = useLocale();
  const { regional } = dictionary;
  const story = regional.featuredStory;

  const isId = locale.startsWith('id');

  return (
    <section id="impact" className="py-24 bg-background border-t border-border/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 space-y-20">
        
        {/* IMPACT METRICS */}
        <div className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              {isId ? 'Kontinuitas Terukur' : 'Measurable Continuity'} • {regional.regionName}
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
              {isId ? 'Membangun Kepercayaan Melalui Angka Nyata.' : 'Building Trust Through Real Numbers.'}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isId 
                ? 'Ekosistem terpadu kami memastikan setiap identitas hewan dapat dilacak, dilindungi, dan didukung.'
                : 'Our unified ecosystem ensures every animal identity is traceable, protected, and supported.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-2xl bg-card border border-border/80 space-y-2">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">
                {formatNumber(12000, locale)}+
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">
                {isId ? 'Hewan Terhubung' : 'Animals Connected'}
              </div>
              <p className="text-xs text-muted-foreground pt-1">
                {isId 
                  ? 'Identitas digital aktif yang disediakan di selter dan wali rumah.'
                  : 'Active digital pet identities provisioned across shelters and home guardians.'}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/80 space-y-2">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">
                {formatNumber(regional.partnerCount, locale)}+
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">
                {isId ? 'Mitra Kesejahteraan' : 'Welfare Partners'} ({regional.regionName})
              </div>
              <p className="text-xs text-muted-foreground pt-1">
                {isId 
                  ? 'Selter terverifikasi, kelompok penyelamat, dan klinik hewan berlisensi.'
                  : 'Verified shelters, rescue groups, and licensed veterinary clinics.'}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/80 space-y-2">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">100%</div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">
                {isId ? 'Kontrak Ditandatangani' : 'Signed Contracts'}
              </div>
              <p className="text-xs text-muted-foreground pt-1">
                {isId 
                  ? 'Perjanjian adopsi digital tercatat dengan audit timestamp yang aman.'
                  : 'Digital adoption agreements recorded with immutable timestamp audit logs.'}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/80 space-y-2">
              <div className="text-4xl sm:text-5xl font-black text-foreground font-mono">
                {formatNumber(3400, locale)}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">
                {isId ? 'Anggota Komunitas' : 'Community Members'}
              </div>
              <p className="text-xs text-muted-foreground pt-1">
                {isId 
                  ? 'Wali, penyelamat, dan relawan yang aktif memverifikasi laporan lokal.'
                  : 'Guardians, rescuers, and volunteers actively verifying local animal reports.'}
              </p>
            </div>
          </div>
        </div>

        {/* STORIES SECTION */}
        <div className="pt-12 border-t border-border/60 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                {isId ? 'Kisah Nyata Terhubung' : 'Real Lives Connected'} • {regional.regionName}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                {isId ? 'Ekosistem Ini Ada untuk Kehidupan Nyata.' : 'This Ecosystem Exists for Real Stories.'}
              </h2>
            </div>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
            >
              <span>{isId ? 'Lihat Direktori Ekosistem' : 'View Ecosystem Directory'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Regional Featured Story */}
            <div className="rounded-3xl bg-card border border-border/80 overflow-hidden flex flex-col justify-between space-y-6">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src={story.imageUrl}
                  alt={story.quote}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-xs px-3 py-1 rounded-full text-[10px] font-mono text-muted-foreground uppercase border border-border/60">
                  STORY #{story.id} • {story.location}
                </div>
              </div>
              <div className="p-8 pt-0 space-y-4">
                <div className="text-xs font-mono text-primary font-bold">{story.badge}</div>
                <h3 className="text-xl font-bold text-foreground">{story.quote}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{story.body}</p>
                <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-foreground">
                  <span className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" /> {story.entity}
                  </span>
                  <span className="text-muted-foreground font-mono">{story.type}</span>
                </div>
              </div>
            </div>

            {/* Global Ecosystem Story */}
            <div className="rounded-3xl bg-card border border-border/80 overflow-hidden flex flex-col justify-between space-y-6">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=800&auto=format&fit=crop"
                  alt="Global Ecosystem Adoption"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-xs px-3 py-1 rounded-full text-[10px] font-mono text-muted-foreground uppercase border border-border/60">
                  {isId ? 'EKOSISTEM GLOBAL' : 'GLOBAL ECOSYSTEM'}
                </div>
              </div>
              <div className="p-8 pt-0 space-y-4">
                <div className="text-xs font-mono text-primary font-bold">
                  {isId ? 'ADOPSI TRANSPARAN' : 'TRANSPARENT ADOPTION'}
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {isId 
                    ? '"Transparansi medis yang lengkap memberikan ketenangan pikiran total bagi adopter selter kami."'
                    : '"Complete medical transparency gave our shelter adopters total peace of mind."'}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {isId
                    ? 'Selter terverifikasi menggunakan Anima Unity untuk mendigitalisasi rekam medis, menerbitkan perjanjian yang sah, dan menjaga kontinuitas identitas hewan.'
                    : 'Verified shelters use Anima Unity to digitize medical records, issue binding agreements, and maintain continuous animal identity.'}
                </p>
                <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-foreground">
                  <span className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" /> {isId ? 'Mitra Selter Global' : 'Global Shelter Partner'}
                  </span>
                  <span className="text-muted-foreground font-mono">
                    {isId ? 'Audit Standar Lolos' : 'Standard Audit Passed'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
