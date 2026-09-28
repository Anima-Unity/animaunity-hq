'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Play,
  QrCode,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';

export function HeroSection() {
  const { locale } = useLocale();
  const isId = locale.startsWith('id');

  const luna3DImage = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/e6f912a8-7e51-4c47-9325-03235686d9e2.png";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#dff2fb] via-[#e8f6ef] to-[#e1f3fe] pt-24 pb-32 select-none lg:pt-32 lg:pb-36">
      
      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/80 via-transparent to-transparent" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          
          {/* ============ LEFT: HEADLINE (col-span-4) ============ */}
          <div className="space-y-4 text-left lg:col-span-4">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1 text-[10px] font-extrabold text-emerald-800 shadow-sm backdrop-blur">
              <span className="text-emerald-600">✦</span>
              <span className="uppercase tracking-wider">
                {isId ? 'Masa Depan Yang Lebih Aman & Bijak' : 'A SAFER, KINDER TOMORROW'}
              </span>
            </div>

            {/* Headline */}
            <div className="relative pt-2">
              {/* Crown di atas "Animal" */}
              <svg
                className="absolute left-[42%] -top-3 hidden h-7 w-9 -rotate-6 text-emerald-600 lg:block"
                viewBox="0 0 50 35"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 30 L10 10 L25 22 L40 10 L45 30 Z" />
                <circle cx="10" cy="8" r="2.5" fill="currentColor" />
                <circle cx="25" cy="20" r="2.5" fill="currentColor" />
                <circle cx="40" cy="8" r="2.5" fill="currentColor" />
              </svg>

              <h1 className="font-handwriting text-4xl sm:text-5xl lg:text-[52px] font-black leading-[1.02] tracking-tight text-[#0f2e21]">
                Every Animal <br />
                Carries <br />
                <span className="relative inline-block text-[#0b3c29]">
                  A Story
                  <span className="absolute -right-8 top-1 rotate-12 text-2xl sm:text-3xl font-normal text-emerald-700">
                    ♡
                  </span>
                  <svg
                    className="absolute -bottom-2 left-0 h-2.5 w-full text-emerald-500"
                    viewBox="0 0 160 15"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path d="M2 5 C40 2, 120 8, 158 4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <path d="M10 11 C50 8, 110 13, 150 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="max-w-sm pt-1 text-xs sm:text-sm font-medium leading-relaxed text-neutral-700">
              {isId
                ? 'Anima Unity menjaga cerita tersebut tetap terhubung—mulai dari identitas digital, riwayat perawatan, hingga komunitas yang peduli di sekitar mereka.'
                : 'Anima Unity helps keep that story connected—from identity and the people who care, to care history and the community around them.'}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="#ecosystem"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl bg-[#093828] px-4.5 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition-all hover:bg-[#06291d] active:scale-[0.98]"
              >
                <span>{isId ? 'Jelajahi Ekosistem' : 'Explore the Ecosystem'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl border border-neutral-200 bg-white/90 px-3.5 py-3 text-xs sm:text-sm font-bold text-neutral-800 shadow-sm backdrop-blur transition-all hover:bg-white active:scale-[0.98]"
              >
                <div className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                  <Play className="ml-0.5 h-2.5 w-2.5 fill-emerald-800" />
                </div>
                <span>{isId ? 'Cara Kerja' : 'See How It Works'}</span>
              </button>
            </div>

            {/* Avatars */}
            <div className="flex items-center gap-2.5 pt-1">
              <div className="flex -space-x-2 overflow-hidden">
                <img className="inline-block h-7 w-7 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="User 1" />
                <img className="inline-block h-7 w-7 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" alt="User 2" />
                <img className="inline-block h-7 w-7 rounded-full object-cover ring-2 ring-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" alt="User 3" />
              </div>
              <div className="text-[11px]">
                <span className="flex items-center gap-1 font-bold text-neutral-900">
                  1,200+ Animals Helped <span className="font-normal text-emerald-700">♡</span>
                </span>
                <span className="text-neutral-600">Join a growing community of care</span>
              </div>
            </div>

          </div>

          {/* ============ CENTER: MASCOT & "MEET LUNA" (col-span-3) ============ */}
          <div className="relative flex items-center justify-center lg:col-span-3 py-4 lg:py-0">
            <div className="relative w-56 sm:w-64 lg:w-full max-w-[240px] flex items-center justify-center">
              
              {/* "MEET LUNA ♡" */}
              <div className="absolute -top-10 left-0 sm:left-2 lg:-top-12 lg:-left-2 z-30 font-handwriting leading-tight text-emerald-950 select-none">
                <span className="block text-base sm:text-lg">Meet</span>
                <span className="block text-lg sm:text-xl font-bold">Luna ♡</span>
                <p className="max-w-[100px] font-sans text-[9px] sm:text-[10px] font-medium text-neutral-600 leading-tight">
                  Identity brings us together.
                </p>
                <svg className="absolute -bottom-6 left-10 h-6 w-7 text-emerald-800 rotate-6" viewBox="0 0 50 45" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 5 Q 25 12 35 30" strokeLinecap="round" />
                  <path d="M26 27 L36 33 L33 23" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* GAMBAR MASCOT */}
              <img
                src={luna3DImage}
                alt="Luna 3D Pet Character"
                className="w-full h-auto object-contain drop-shadow-2xl transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>

          {/* ============ RIGHT: ID CARD & LABELS (col-span-5) ============ */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center pt-6 pb-8 lg:py-6">
            
            <div className="relative w-full max-w-[280px] sm:max-w-[300px]">

              {/* DESKTOP 2 LABELS (IDENTITY & INTEGRATION DI KIRI KARTU) */}
              <div className="hidden lg:block">
                
                {/* 1. IDENTITY (Kiri Atas Kartu) */}
                <div className="absolute top-4 -left-36 font-handwriting select-none text-left z-30">
                  <div className="text-lg font-bold text-[#0b3c29]">• Identity</div>
                  <p className="font-sans text-[9px] text-neutral-500 font-medium -mt-1 ml-3">Secure digital pass</p>
                  <svg className="absolute top-2 right-[-32px] h-10 w-14 text-emerald-700" viewBox="0 0 60 50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 5 Q 35 15 50 35" />
                    <path d="M40 28 L52 36 L43 25" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* 2. INTEGRATION (Kiri Bawah Kartu) */}
                <div className="absolute bottom-6 -left-36 font-handwriting select-none text-left z-30">
                  <div className="text-lg font-bold text-[#0b3c29]">• Integration</div>
                  <div className="font-sans text-[9px] text-neutral-600 font-medium -mt-0.5 ml-3 space-y-0.5">
                    <p>• Health records</p>
                    <p>• Relationships</p>
                    <p>• Community support</p>
                  </div>
                  <svg className="absolute top-2 right-[-32px] h-12 w-14 text-emerald-700" viewBox="0 0 60 50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 45 Q 35 25 50 15" />
                    <path d="M42 22 L51 12 L50 24" strokeLinejoin="round" />
                  </svg>
                </div>

              </div>

              {/* REPLICATED PHYSICAL ID CARD DESIGN */}
              <div className="w-full rounded-2xl border-2 border-emerald-900/15 bg-white p-3 text-xs shadow-2xl relative overflow-hidden z-20">
                
                {/* Header Kartu: Logo & Mahkota */}
                <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-2">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-950 text-[10px] tracking-tight">
                    <span className="h-3.5 w-3.5 rounded-full bg-emerald-800 text-white flex items-center justify-center text-[8px]">🐾</span>
                    Anima Unity®
                  </div>
                  {/* Mahkota Doodle */}
                  <svg className="h-3.5 w-4 text-emerald-700" viewBox="0 0 50 35" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 30 L10 10 L25 22 L40 10 L45 30 Z" />
                  </svg>
                </div>

                {/* Foto Profil & Nama Luna (♀) */}
                <div className="flex items-center gap-2.5 mb-2.5">
                  <img src={luna3DImage} className="h-10 w-10 rounded-xl object-cover border border-emerald-200 bg-emerald-50 shrink-0" alt="Luna" />
                  <div>
                    <h4 className="font-extrabold text-neutral-900 text-xs sm:text-sm flex items-center gap-1">
                      Luna <span className="text-rose-500 font-normal">♀</span>
                    </h4>
                    <p className="text-[10px] text-neutral-500 font-medium">Domestic Short Hair</p>
                  </div>
                </div>

                {/* Bagian Bawah Kartu: QR Code & Detail ID */}
                <div className="flex items-center gap-2.5 bg-emerald-50/50 p-2 rounded-xl border border-emerald-100/60 mb-2">
                  {/* QR Code Box */}
                  <div className="bg-white p-1 rounded-lg border border-emerald-200 shadow-2xs shrink-0">
                    <QrCode className="h-8 w-8 text-emerald-900" />
                  </div>
                  {/* Detail Grid */}
                  <div className="grid grid-cols-2 gap-x-1.5 gap-y-0.5 text-[9px] w-full">
                    <div>
                      <span className="text-neutral-400 block font-medium">ID</span>
                      <span className="font-mono font-bold text-neutral-800">AU-00012345</span>
                    </div>
                    <div>
                      <span className="text-neutral-400 block font-medium">Born</span>
                      <span className="font-bold text-neutral-800">2023-04-12</span>
                    </div>
                    <div className="col-span-2 pt-0.5 border-t border-emerald-100/60 flex justify-between">
                      <div>
                        <span className="text-neutral-400 inline mr-1">Breed:</span>
                        <span className="font-semibold text-neutral-800">Domestic Short Hair</span>
                      </div>
                      <div>
                        <span className="text-neutral-400 inline mr-1">Gender:</span>
                        <span className="font-semibold text-rose-500">Female</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Tagline Kartu */}
                <div className="text-center pt-0.5">
                  <span className="font-handwriting text-emerald-800 text-[11px] font-bold tracking-wide">
                    Scan to connect a life ♡
                  </span>
                </div>

              </div>

              {/* MOBILE RESPONSIVE LABELS LIST */}
              <div className="grid grid-cols-2 gap-3 pt-4 lg:hidden font-handwriting text-emerald-950 text-center">
                <div className="bg-white/85 backdrop-blur-sm p-2.5 rounded-xl shadow-xs border border-emerald-100">
                  <span className="font-bold text-[#0b3c29] text-base">• Identity</span>
                </div>
                <div className="bg-white/85 backdrop-blur-sm p-2.5 rounded-xl shadow-xs border border-emerald-100">
                  <span className="font-bold text-[#0b3c29] text-base">• Integration</span>
                  <p className="font-sans text-[9px] text-neutral-600">Health, Rel, Comm</p>
                </div>
              </div>

            </div>

            {/* BETTER TOGETHER (DIBAWAH KARTU DALAM ALUR DOKUMEN NORMAL, DIJAMIN TIDAK TERTIMPA) */}
            <div className="w-full max-w-[280px] sm:max-w-[300px] mt-4 text-right font-handwriting text-2xl sm:text-3xl font-bold leading-tight text-[#0b3c29] select-none">
              Better <br />
              Together ♡
              <div className="mt-0.5 flex justify-end gap-1">
                <span className="text-[10px] text-emerald-700">♡</span>
                <span className="text-[10px] text-emerald-700">♡</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* BOTTOM WAVE */}
      <div className="absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-none">
        <svg className="relative block h-10 w-full text-white sm:h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

    </section>
  );
}
