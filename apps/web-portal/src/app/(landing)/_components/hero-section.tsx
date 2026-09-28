'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Play, QrCode, ShieldCheck, Heart, User, Activity, Users, Share2, ChevronRight } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

export function HeroSection() {
  const { dictionary } = useLocale();
  const { hero } = dictionary;

  const quickLinks = [
    { label: 'Identity', icon: User, active: true },
    { label: 'Health', icon: Activity, active: false },
    { label: 'Relationships', icon: Share2, active: false },
    { label: 'Community', icon: Users, active: false },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-white pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20 select-none">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* EYEBROW BADGE */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-100/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-800">
          <span className="text-emerald-600">➔</span> A SAFER, KINDER TOMORROW
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">

          {/* LEFT: COPYWRITING & ACTION */}
          <div className="flex flex-col items-start lg:col-span-6 space-y-6 z-20">
            <h1 className="font-handwriting text-5xl sm:text-6xl lg:text-7xl font-bold text-emerald-950 leading-[1.05] tracking-tight">
              Every Animal <br />
              <span className="text-emerald-800 relative inline-block">
                Carries A Story
              </span>
            </h1>

            <p className="font-sans text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg">
              {hero?.description ||
                'Anima Unity helps keep that story connected—from identity and the people who care, to care history and the community around them.'}
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-900 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition-all hover:bg-emerald-800 active:scale-[0.98]"
              >
                <span>Explore the Ecosystem</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3.5 text-sm font-bold text-neutral-700 shadow-xs transition-all hover:bg-neutral-50 active:scale-[0.98]"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                  <Play className="h-3 w-3 fill-emerald-800 ml-0.5" />
                </div>
                <span>See How It Works</span>
              </button>
            </div>

            {/* LIVE COMMUNITY SOCIAL PROOF */}
            <div className="pt-4 flex items-center gap-3">
              <div className="flex -space-x-2 overflow-hidden">
                <Image
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="User Avatar"
                  width={32}
                  height={32}
                  unoptimized
                />
                <Image
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80"
                  alt="User Avatar"
                  width={32}
                  height={32}
                  unoptimized
                />
                <Image
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80"
                  alt="User Avatar"
                  width={32}
                  height={32}
                  unoptimized
                />
              </div>
              <div className="text-xs text-neutral-600 font-medium">
                <span className="font-bold text-neutral-900 block">1,200+ Animals Helped</span>
                <span className="text-[11px] text-neutral-500">
                  Join a growing community of care
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: LUNA IDENTITY CARD & QUICK LINKS */}
          <div className="relative lg:col-span-6 flex items-center justify-center pt-6 lg:pt-0">
            
            {/* DECORATIVE HANDWRITTEN ACCENT */}
            <div className="absolute -top-10 left-12 hidden sm:block pointer-events-none z-10">
              <span className="font-handwriting text-3xl font-bold text-emerald-800 -rotate-6 block">
                Meet Luna ♡
              </span>
              <span className="font-handwriting text-sm text-emerald-700 pl-4 block">
                Identity brings us together.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 w-full max-w-xl items-center">
              
              {/* LUNA ID CARD */}
              <div className="sm:col-span-8 relative overflow-hidden rounded-3xl border border-emerald-100 bg-white/90 p-4 shadow-xl backdrop-blur-md">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-100">
                  <div className="flex items-center gap-2">
                    <h3 className="font-sans text-base font-bold text-neutral-900">Luna</h3>
                    <ShieldCheck className="h-4 w-4 text-emerald-600 fill-emerald-100" />
                  </div>
                  <span className="text-xs text-neutral-500 font-medium">Domestic Short Hair</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-emerald-50/50 p-2.5 rounded-2xl border border-emerald-100/60 mb-3">
                  <div>
                    <span className="block text-neutral-400 font-medium">Gender</span>
                    <span className="font-bold text-rose-500">Female</span>
                  </div>
                  <div>
                    <span className="block text-neutral-400 font-medium">Status</span>
                    <span className="font-bold text-emerald-700">Available</span>
                  </div>
                </div>

                <div className="text-xs mb-3">
                  <span className="text-neutral-400 font-medium">Microchip ID</span>
                  <span className="block font-mono font-bold text-neutral-800">A1-9832-8812</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
                  <span className="text-xs text-neutral-600 font-medium">
                    Scan to View Health Records
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    <QrCode className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* QUICK FEATURE LINKS */}
              <div className="sm:col-span-4 flex flex-col gap-2.5">
                {quickLinks.map((link, idx) => {
                  const Icon = link.icon;
                  return (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                        link.active
                          ? 'bg-white border-emerald-300 shadow-md text-emerald-950 font-bold'
                          : 'bg-white/80 border-neutral-200/80 hover:border-emerald-200 text-neutral-700 font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-xs">{link.label}</span>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                    </div>
                  );
                })}
              </div>

            </div>

            {/* BOTTOM RIGHT HANDWRITTEN ACCENT */}
            <div className="absolute -bottom-10 right-4 hidden sm:block pointer-events-none z-10">
              <span className="font-handwriting text-3xl font-bold text-emerald-800 rotate-3 block">
                Better Together ♡
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
