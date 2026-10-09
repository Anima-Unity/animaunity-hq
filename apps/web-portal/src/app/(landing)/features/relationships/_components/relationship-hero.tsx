'use client';

import React from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Play, 
  Heart, 
  Home, 
  Users, 
  Link as LinkIcon, 
  Flower2 
} from 'lucide-react';

export function RelationshipHero() {
  const mascotGroupImage = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ec99649f-6fc4-4fa3-831e-6a9a6bb495ef.png";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#e1f3fe] via-[#e8f6ef] to-[#ffffff] pt-24 pb-20 select-none lg:pt-32 lg:pb-32">
      
      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/80 via-transparent to-transparent" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* ============ LEFT: HEADLINE (col-span-5) ============ */}
          <div className="relative z-20 space-y-6 text-left lg:col-span-5">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white/80 px-3.5 py-1 text-[10px] font-extrabold text-pink-700 shadow-sm backdrop-blur">
              <Flower2 className="h-3.5 w-3.5 text-pink-500" />
              <span className="uppercase tracking-wider">FEATURES • RELATIONSHIPS</span>
            </div>

            {/* Headline */}
            <div className="relative pt-2">
              <h1 className="font-handwriting text-5xl font-black leading-[1.05] tracking-tight text-[#0f2e21] sm:text-6xl lg:text-[68px]">
                Real Connections. <br />
                <span className="relative inline-block text-[#c026d3]">
                  Lasting Bonds.
                  <span className="absolute -right-10 -top-2 rotate-12 text-3xl font-normal text-pink-400 sm:text-4xl">
                    ♡
                  </span>
                  {/* SVG Hand-drawn Underline */}
                  <svg
                    className="absolute -bottom-2 left-0 h-2.5 w-[95%] text-pink-500"
                    viewBox="0 0 160 15"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path 
                      d="M2 5 C40 2, 120 8, 158 4" 
                      stroke="currentColor" 
                      strokeWidth="4" 
                      strokeLinecap="round" 
                    />
                    <path 
                      d="M10 11 C50 8, 110 13, 150 10" 
                      stroke="currentColor" 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                      opacity="0.8" 
                    />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="max-w-md pt-2 text-sm font-medium leading-relaxed text-neutral-600">
              The Relationship System helps animals find their forever homes, connects adopters with trusted shelters, and builds lifelong relationships between people and their pets — because every bond matters.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#explore"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#093828] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition-all hover:bg-[#06291d] active:scale-[0.98]"
              >
                <span>Explore Relationship Features</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-neutral-200 bg-white/90 px-4 py-3 text-sm font-bold text-neutral-800 shadow-sm backdrop-blur transition-all hover:bg-white active:scale-[0.98]"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                  <Play className="ml-0.5 h-3 w-3 fill-emerald-800" />
                </div>
                <span>Watch Video</span>
              </button>
            </div>

          </div>

          {/* ============ RIGHT: MASCOTS & PILLS (col-span-7) ============ */}
          <div className="relative flex items-center justify-center pb-4 pt-28 sm:pt-24 lg:col-span-7 lg:py-0">
            
            <div className="relative flex w-full max-w-[600px] items-center justify-center">
              
              {/* Floating Text Doodle */}
              <div className="absolute -left-2 -top-24 z-30 -rotate-6 select-none font-handwriting leading-tight text-[#0b3c29] sm:-top-20 sm:left-4 lg:-left-2 lg:-top-16">
                <span className="block whitespace-pre-line text-center text-xl font-bold sm:text-2xl">
                  Real Homes{'\n'}Real Hearts
                </span>
                <div className="mt-0.5 flex justify-center gap-2 text-lg text-pink-500">
                  <span>♡</span><span>♡</span>
                </div>
                
                {/* SVG Doodle Arrow */}
                <svg 
                  className="absolute -bottom-10 right-2 h-7 w-7 rotate-[25deg] text-emerald-800 sm:h-9 sm:w-9" 
                  viewBox="0 0 50 50" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5"
                >
                  <path d="M10 10 Q 25 35 40 45" strokeLinecap="round" />
                  <path d="M30 45 L40 45 L38 35" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* GAMBAR MASCOT GROUP */}
              <img
                src={mascotGroupImage}
                alt="Relationship Mascots"
                className="relative z-20 h-auto w-full object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
              />

              {/* 
                Stacked Interactive Pills - [PERBAIKAN OVERFLOW]
                1. Dibuat flex-col dengan items-end agar bersandar tepat di tepi kontainer
                2. Menggunakan margin-right (mr-*) untuk efek berundak alih-alih translate-x
                3. Transisi hover kini aman dan tidak memicu lompatan posisi 
              */}
              <div className="absolute right-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex lg:-right-4">
                
                {/* Adoption */}
                <div className="mr-9 flex w-[180px] cursor-default items-center gap-3 rounded-2xl bg-white/90 p-2 pr-4 shadow-xl ring-1 ring-white/50 backdrop-blur-md transition-transform hover:-translate-x-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-100">
                    <Heart className="h-5 w-5 fill-pink-500 text-pink-500" />
                  </div>
                  <span className="text-sm font-bold text-[#093828]">Adoption</span>
                </div>

                {/* Foster Care */}
                <div className="mr-6 flex w-[180px] cursor-default items-center gap-3 rounded-2xl bg-white/90 p-2 pr-4 shadow-xl ring-1 ring-white/50 backdrop-blur-md transition-transform hover:-translate-x-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
                    <Home className="h-5 w-5 text-emerald-600" />
                  </div>
                  <span className="text-sm font-bold text-[#093828]">Foster Care</span>
                </div>

                {/* Community */}
                <div className="mr-3 flex w-[180px] cursor-default items-center gap-3 rounded-2xl bg-white/90 p-2 pr-4 shadow-xl ring-1 ring-white/50 backdrop-blur-md transition-transform hover:-translate-x-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100">
                    <Users className="h-5 w-5 text-purple-600" />
                  </div>
                  <span className="text-sm font-bold text-[#093828]">Community</span>
                </div>

                {/* Lifelong Bond */}
                <div className="mr-0 flex w-[180px] cursor-default items-center gap-3 rounded-2xl bg-white/90 p-2 pr-4 shadow-xl ring-1 ring-white/50 backdrop-blur-md transition-transform hover:-translate-x-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100">
                    <LinkIcon className="h-5 w-5 text-orange-500" />
                  </div>
                  <span className="text-sm font-bold text-[#093828]">Lifelong Bond</span>
                </div>

              </div>
            </div>
            
          </div>

        </div>
      </div>

    </section>
  );
}
