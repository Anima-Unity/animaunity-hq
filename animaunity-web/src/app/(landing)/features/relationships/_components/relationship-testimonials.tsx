'use client';
/* eslint-disable @next/next/no-img-element -- Preserve native image refs, fallbacks, and existing rendering behavior. */

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, PawPrint } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import type { RelationshipTestimonialsDictionary } from './relationship-testimonials.dictionary';

type TestimonialId = keyof RelationshipTestimonialsDictionary['items'];

const TESTIMONIALS: {
  id: TestimonialId;
  image: string;
  badgeBg: string;
  badgeText: string;
  author: string;
  avatar: string;
}[] = [
  {
    id: 'milo',
    image: 'https://images.unsplash.com/photo-1555955924-a8c17aa846b2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    badgeBg: 'bg-pink-100',
    badgeText: 'text-pink-600',
    author: 'Sarah L.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
  },
  {
    id: 'rina',
    image: 'https://images.unsplash.com/photo-1599074758662-7e8fba7b3111?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-700',
    author: 'Rina S.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop',
  },
  {
    id: 'budi',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=600&auto=format&fit=crop',
    badgeBg: 'bg-purple-100',
    badgeText: 'text-purple-700',
    author: 'Budi H.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
  },
  {
    id: 'elena',
    badgeBg: 'bg-emerald-500/10 text-emerald-600',
    image: 'https://plus.unsplash.com/premium_photo-1707353402061-c31b6ba8562e?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    badgeText: 'text-pink-600',
    author: 'Elena M.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
  },
];

export function RelationshipTestimonials() {
  const { dictionary } = useLocale();
  const t = dictionary.relationshipTestimonials;
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 360; // Disesuaikan dengan lebar kartu + gap
      scrollRef.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-20 lg:py-32 select-none">
      
      {/* BACKGROUND DECORATIVE LEAVES (Simulated top/bottom floral edges) */}
      <div className="pointer-events-none absolute left-0 top-0 z-0 opacity-40 blur-[1px]">
        <svg width="250" height="150" viewBox="0 0 250 150" fill="none" className="text-emerald-200">
          <path d="M0 50 Q 80 20 150 0" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
          <path d="M0 80 Q 50 100 120 70" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="30" r="15" fill="#fef08a" opacity="0.6" />
        </svg>
      </div>
      <div className="pointer-events-none absolute right-0 bottom-0 z-0 opacity-40 blur-[1px]">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none" className="text-emerald-100">
          <path d="M200 150 Q 120 180 50 200" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
          <circle cx="160" cy="180" r="10" fill="#fef08a" opacity="0.5" />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          
          {/* ============ LEFT: HEADLINE & CONTEXT (col-span-4) ============ */}
          <div className="w-full lg:col-span-4 lg:pr-6">
            
            {/* Badge */}
            <div className="mb-5 inline-flex items-center gap-1.5 px-1">
              <PawPrint className="h-4 w-4 text-emerald-600" />
              <span className="text-[11px] font-black tracking-[0.2em] text-emerald-800 uppercase">
                {t.kicker}
              </span>
            </div>
            
            {/* Headline */}
            <h2 className="mb-6 font-handwriting text-[44px] font-black leading-[1.05] tracking-tight text-[#0f2e21] sm:text-5xl lg:text-[52px]">
              {t.titleLine1}<br/>
              <span className="relative inline-block text-emerald-700">
                {t.titleHighlight}
                {/* SVG Underline Pink */}
                <svg className="absolute -bottom-2 left-0 h-2.5 w-[95%] text-pink-500" viewBox="0 0 160 15" fill="none" preserveAspectRatio="none">
                  <path d="M2 5 C40 2, 120 8, 158 4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
              <span className="ml-2 inline-block text-[32px] text-pink-400 -rotate-12 lg:text-[40px]">♡</span>
            </h2>
            
            {/* Description */}
            <p className="mb-10 text-[15px] font-medium leading-relaxed text-neutral-600">
              {t.description}
            </p>

            {/* CTA Button */}
            <button className="group flex items-center gap-2 rounded-full bg-[#093828] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-950/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#06291d] hover:shadow-2xl active:translate-y-0 active:scale-[0.98]">
              {t.ctaAll}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* ============ RIGHT: CAROUSEL (col-span-8) ============ */}
          <div className="relative w-full lg:col-span-8">
            
            {/* Arrow Navigation (Kiri) */}
            <button 
              onClick={() => scroll('left')}
              className="absolute -left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-100 bg-white/95 text-emerald-700 shadow-[0_8px_20px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-emerald-50 hover:text-emerald-900 active:scale-95 sm:-left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Carousel Container */}
            <div 
              ref={scrollRef}
              className="flex w-full snap-x snap-mandatory gap-6 overflow-x-auto pb-8 pt-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-2 sm:px-4"
            >
              {TESTIMONIALS.map((item) => (
                <div key={item.id} className="w-[280px] shrink-0 snap-start sm:w-[320px]">
                  
                  {/* Card Container */}
                  <div className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-neutral-100 bg-white p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/10 active:scale-[0.98] sm:p-5">
                    
                    {/* Image & Overlapping Badge */}
                    <div className="relative mb-8 h-[180px] w-full shrink-0 sm:h-[200px]">
                      {/* Inner wrapper for image rounding */}
                      <div className="h-full w-full overflow-hidden rounded-[1.5rem]">
                        <img 
                          src={item.image} 
                          alt={t.storyAlt} 
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                        />
                      </div>
                      
                      {/* Overlapping Badge */}
                      <div className={`absolute -bottom-3 left-4 rounded-full px-4 py-1.5 shadow-sm transition-transform duration-300 group-hover:-translate-y-1 ${item.badgeBg}`}>
                        <span className={`text-[11px] font-black uppercase tracking-wider ${item.badgeText}`}>
                          {t.items[item.id].badge}
                        </span>
                      </div>
                    </div>
                    
                    {/* Content area */}
                    <div className="flex flex-1 flex-col justify-between px-1">
                      <p className="mb-6 text-[15px] font-bold leading-relaxed text-[#093828] transition-colors duration-300 group-hover:text-[#0f2e21]">
                        {t.items[item.id].quote}
                      </p>
                      
                      <div className="flex items-center gap-3">
                        <img 
                          src={item.avatar} 
                          alt={item.author} 
                          className="h-9 w-9 rounded-full object-cover ring-2 ring-neutral-50 transition-transform duration-300 group-hover:scale-110" 
                        />
                        <div>
                          <h4 className="text-[13px] font-black text-[#0f2e21]">{item.author}</h4>
                          <p className="text-[11px] font-medium text-neutral-500">{t.items[item.id].role}</p>
                        </div>
                      </div>
                    </div>
                    
                  </div>

                </div>
              ))}
            </div>

            {/* Arrow Navigation (Kanan) */}
            <button 
              onClick={() => scroll('right')}
              className="absolute -right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-100 bg-white/95 text-emerald-700 shadow-[0_8px_20px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-emerald-50 hover:text-emerald-900 active:scale-95 sm:-right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            
            {/* Pagination Dots (Visual Only) */}
            <div className="mt-2 flex justify-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-700"></div>
              <div className="h-1.5 w-1.5 rounded-full bg-neutral-200 transition-colors hover:bg-neutral-300 cursor-pointer"></div>
              <div className="h-1.5 w-1.5 rounded-full bg-neutral-200 transition-colors hover:bg-neutral-300 cursor-pointer"></div>
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
}
