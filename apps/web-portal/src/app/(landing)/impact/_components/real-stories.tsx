'use client';

import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowRight as ArrowIcon,
  PawPrint,
} from 'lucide-react';

const stories = [
  {
    image:
      'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=600&q=80',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    quote:
      'Anima Unity made the adoption process so easy and transparent. Now Luna is part of our family!',
    name: 'Sarah L.',
    role: 'Adopter',
  },
  {
    image:
      'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=600&q=80',
    avatar:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=150&q=80',
    quote:
      'The platform helps us manage records, appointments, and connect with more pet owners in our community.',
    name: 'Dr. Andi Pratama',
    role: 'Veterinarian',
  },
  {
    image:
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=600&q=80',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    quote:
      'Volunteering with Anima Unity has given me a new perspective on how much we can do together.',
    name: 'Rina S.',
    role: 'Community Volunteer',
  },
];

export function RealStories() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#eaf8f5] via-[#f2faf7] to-[#e6f7f3] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 h-96 w-96 -translate-y-1/2 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-sky-200/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Grid System Proporsional: 1 Kolom Teks Kiri (3/12), 2 Tombol Panah, 3 Kolom Kartu (9/12) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          
          {/* ================= 1. KIRI: INTRO & CTA (3/12) ================= */}
          <div className="relative lg:col-span-3 flex flex-col items-start">
            {/* Badge Indicator */}
            <div 
              className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-xs shadow-2xs"
              style={{ color: 'var(--color-brand-dark, #064E3B)' }}
            >
              <PawPrint className="h-3.5 w-3.5 text-emerald-600 fill-emerald-600" />
              <span>REAL STORIES</span>
            </div>

            {/* Headline */}
            <h2 
              className="font-handwriting text-3xl sm:text-4xl lg:text-[40px] font-black leading-[1.1] tracking-tight"
              style={{ color: 'var(--color-brand-dark, #064E3B)' }}
            >
              Voices of
              <br />
              <span className="relative inline-block mt-1">
                Change
                <span 
                  className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full opacity-80 -rotate-1 pointer-events-none"
                  style={{ backgroundColor: 'var(--color-brand-mint, #34D399)' }}
                />
              </span>
              <span className="ml-1 text-rose-400 font-normal text-2xl sm:text-3xl">♡</span>
            </h2>

            {/* Subtitle */}
            <p 
              className="mt-3.5 text-xs sm:text-sm leading-relaxed font-medium"
              style={{ color: 'var(--color-neutral-600, #64748B)' }}
            >
              From adopters to volunteers, from shelters to partners — hear how
              Anima Unity is making a difference in real lives.
            </p>

            {/* CTA Button */}
            <div className="mt-5">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition-all duration-300 hover:shadow-md hover:scale-105 active:scale-95"
                style={{
                  backgroundImage:
                    'linear-gradient(to bottom, var(--color-brand-dark, #064E3B), #052317)',
                }}
              >
                <span>Share Your Story</span>
                <ArrowIcon className="h-3.5 w-3.5 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* ================= 2. KANAN: CAROUSEL WITH NAV ARROWS (9/12) ================= */}
          <div className="relative lg:col-span-9 flex items-center gap-3 sm:gap-4">
            
            {/* Nav Left Arrow */}
            <button
              type="button"
              aria-label="Previous story"
              className="hidden lg:grid shrink-0 h-10 w-10 place-items-center rounded-full border border-slate-200/90 bg-white/90 text-slate-600 shadow-2xs backdrop-blur-xs transition-all hover:bg-white hover:text-emerald-700 hover:shadow-xs active:scale-95"
            >
              <ArrowLeft className="h-4 w-4 stroke-[2.5]" />
            </button>

            {/* Cards Container Grid */}
            <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 w-full">
              {stories.map((story) => (
                <article
                  key={story.name}
                  className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/90 bg-white/95 p-3.5 sm:p-4 shadow-[0_10px_30px_rgba(6,78,59,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    {/* Top Image Banner (Rasio Lebih Rendah 24-28 / ~96px agar Proporsional) */}
                    <div className="relative h-24 sm:h-28 w-full overflow-hidden rounded-[18px] bg-slate-100">
                      <img
                        src={story.image}
                        alt={story.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Quote Text */}
                    <p 
                      className="mt-3.5 px-0.5 text-xs leading-relaxed font-medium min-h-[60px]"
                      style={{ color: 'var(--color-neutral-700, #334155)' }}
                    >
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </div>

                  {/* Footer Profile & Role */}
                  <div className="mt-3 flex items-center gap-2.5 px-0.5 pt-2 border-t border-slate-100/80">
                    <img
                      src={story.avatar}
                      alt={story.name}
                      className="h-7 w-7 rounded-full object-cover border border-emerald-200/80 shadow-2xs"
                    />
                    <div>
                      <div 
                        className="text-[11px] font-bold leading-tight"
                        style={{ color: 'var(--color-brand-dark, #064E3B)' }}
                      >
                        — {story.name}
                      </div>
                      <div className="text-[10px] font-semibold text-slate-400">
                        {story.role}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Nav Right Arrow */}
            <button
              type="button"
              aria-label="Next story"
              className="hidden lg:grid shrink-0 h-10 w-10 place-items-center rounded-full border border-slate-200/90 bg-white/90 text-slate-600 shadow-2xs backdrop-blur-xs transition-all hover:bg-white hover:text-emerald-700 hover:shadow-xs active:scale-95"
            >
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </button>

          </div>

        </div>

        {/* Mobile Navigation Controls */}
        <div className="flex lg:hidden justify-center gap-3 w-full mt-6">
          <button
            type="button"
            aria-label="Previous story"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-2xs"
          >
            <ArrowLeft className="h-4 w-4 stroke-[2.5]" />
          </button>
          <button
            type="button"
            aria-label="Next story"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-2xs"
          >
            <ArrowRight className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </section>
  );
}

export default RealStories;
