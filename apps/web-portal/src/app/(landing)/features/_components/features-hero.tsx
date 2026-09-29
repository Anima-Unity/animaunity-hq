'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Play, Shield, Heart, Activity, Cpu } from 'lucide-react';

export function FeaturesHero() {
  const lunaHeroImage =
    'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/1251e1b7-e981-47d7-a692-d3cb959b471c.png';

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#dff2fb] via-[#e7f7ef] to-[#f4faf6] pt-28 pb-20 lg:pt-32 lg:pb-28 select-none">
      
      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/90 via-transparent to-transparent" />

      {/* INNER CONTAINER (Membatasi lebar konten di tengah) */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          
          {/* ================= 1. KIRI: TEKS & CTA (6 KOLOM) ================= */}
          <div className="space-y-5 lg:col-span-6">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-[11px] font-bold text-emerald-900 shadow-2xs backdrop-blur">
              <span className="text-emerald-700">🐾</span>
              <span className="uppercase tracking-wider">FEATURES OVERVIEW</span>
            </div>

            {/* Title Utama dengan Handwriting Style & Heart Doodle */}
            <div className="relative">
              <h1 className="font-handwriting text-5xl sm:text-6xl lg:text-[68px] font-black leading-[0.98] text-[#0d3827] tracking-tight">
                Explore All <br />
                <span className="relative inline-block text-[#0a2e20]">
                  Features
                  {/* Heart Doodle Pink */}
                  <span className="absolute -right-9 top-1 rotate-12 font-handwriting text-3xl font-normal text-rose-400 sm:text-4xl">
                    ♡
                  </span>
                </span>
              </h1>
            </div>

            {/* Subtitle / Deskripsi */}
            <p className="max-w-md text-xs sm:text-sm font-medium leading-relaxed text-neutral-600">
              Everything you need for a safer, healthier, and happier life for animals. Discover how Anima Unity connects people, pets, and communities — all in one ecosystem.
            </p>

            {/* Buttons CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="#identity"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#083827] px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-950/20 transition-all hover:bg-[#05291c] active:scale-[0.98]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200/80 bg-white/90 px-5 py-3.5 text-xs sm:text-sm font-bold text-neutral-800 shadow-2xs backdrop-blur transition-all hover:bg-white active:scale-[0.98]"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                  <Play className="ml-0.5 h-2.5 w-2.5 fill-emerald-800" />
                </div>
                <span>Watch Video</span>
              </button>
            </div>
          </div>

          {/* ================= 2. TENGAH: MASKOT LUNA & DOODLE (4 KOLOM) ================= */}
          <div className="relative flex items-center justify-center lg:col-span-4 pt-4 lg:pt-0">
            
            {/* Doodle Text "Small steps create big changes ♡" */}
            <div className="absolute -top-4 left-2 z-20 font-handwriting text-xs sm:text-sm font-bold text-[#083827] -rotate-6 select-none max-w-[130px] leading-tight text-center">
              <span>Small steps create big changes</span>
              <span className="block text-rose-400 font-normal text-base mt-0.5">♡</span>
              <svg
                className="mt-0.5 ml-auto h-5 w-6 text-[#083827] rotate-12"
                viewBox="0 0 50 45"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 5 Q 25 12 35 30" strokeLinecap="round" />
                <path d="M26 27 L36 33 L33 23" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Gambar Maskot 3D */}
            <div className="relative w-56 sm:w-64 lg:w-full max-w-[260px]">
              <img
                src={lunaHeroImage}
                alt="Luna 3D Character"
                className="h-auto w-full object-contain drop-shadow-xl transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>

          {/* ================= 3. KANAN: FLOATING BADGE NAVIGASI (2 KOLOM) ================= */}
          <div className="hidden lg:flex lg:col-span-2 flex-col gap-3 justify-center items-end pr-2 select-none">
            <div className="w-full max-w-[170px] flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-emerald-100 shadow-xs text-[#083827] font-extrabold text-xs tracking-wider transition-all hover:translate-x-[-4px]">
              <div className="p-1.5 rounded-xl bg-teal-50 text-teal-600">
                <Shield className="h-4 w-4" />
              </div>
              <span>IDENTITY</span>
            </div>

            <div className="w-full max-w-[170px] flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-amber-100 shadow-xs text-amber-900 font-extrabold text-xs tracking-wider transition-all hover:translate-x-[-4px]">
              <div className="p-1.5 rounded-xl bg-amber-50 text-amber-600">
                <Heart className="h-4 w-4" />
              </div>
              <span className="text-[11px]">RELATIONSHIPS</span>
            </div>

            <div className="w-full max-w-[170px] flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-rose-100 shadow-xs text-rose-900 font-extrabold text-xs tracking-wider transition-all hover:translate-x-[-4px]">
              <div className="p-1.5 rounded-xl bg-rose-50 text-rose-600">
                <Activity className="h-4 w-4" />
              </div>
              <span>HEALTH</span>
            </div>

            <div className="w-full max-w-[170px] flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-cyan-100 shadow-xs text-cyan-900 font-extrabold text-xs tracking-wider transition-all hover:translate-x-[-4px]">
              <div className="p-1.5 rounded-xl bg-cyan-50 text-cyan-600">
                <Cpu className="h-4 w-4" />
              </div>
              <span>INTEGRATION</span>
            </div>
          </div>

        </div>
      </div>

      {/* TRANSISI BOTTOM WAVE LENGKUNG KE BAGIAN KONTEN DI BAWAHNYA */}
      <div className="absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-none">
        <svg
          className="relative block h-8 w-full text-slate-50 sm:h-12 lg:h-16"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>

    </section>
  );
}
