import React from 'react';
import { 
  Heart, 
  Home, 
  Users, 
  Link as LinkIcon, 
  ArrowRight, 
  PlayCircle,
  Award
} from 'lucide-react';

export function RelationshipHero() {
  const mascotGroupUrl = "https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=800&auto=format&fit=crop";

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#e0f5fe] via-[#f0f9ff] to-white pt-28 pb-20 lg:pt-36 lg:pb-32">
      
      {/* Decorative Background Elements */}
      <div className="pointer-events-none absolute left-10 top-20 opacity-20">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      </div>
      <div className="pointer-events-none absolute right-20 top-40 opacity-20">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2"><circle cx="12" cy="12" r="10"/></svg>
      </div>

      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          
          {/* ============ LEFT: CONTENT ============ */}
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-pink-100 bg-pink-50 px-3 py-1.5 shadow-sm">
              <Award className="h-4 w-4 text-pink-500" />
              <span className="text-[11px] font-black tracking-widest text-pink-500">
                FEATURES • RELATIONSHIPS
              </span>
            </div>

            {/* Headline */}
            <h1 className="mb-6 text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-[72px]">
              <span className="block text-[#0f2e21]">Real Connections.</span>
              <span className="mt-2 block font-handwriting text-pink-500">
                Lasting Bonds. <span className="inline-block -rotate-12 scale-110 text-pink-400">♡</span>
              </span>
            </h1>

            {/* Description */}
            <p className="mb-10 text-base font-medium leading-relaxed text-neutral-600 sm:text-lg">
              The Relationship System helps animals find their forever homes, connects adopters with trusted shelters, and builds lifelong relationships between people and their pets — because every bond matters.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <button className="group flex items-center gap-2 rounded-full bg-[#093828] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition-all hover:-translate-y-0.5 hover:bg-[#06291d] active:scale-95">
                Explore Relationship Features
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="group flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-6 py-3.5 text-sm font-bold text-neutral-700 shadow-sm transition-all hover:border-emerald-200 hover:bg-emerald-50 active:scale-95">
                <PlayCircle className="h-5 w-5 text-emerald-600 transition-transform group-hover:scale-110" />
                Watch Video
              </button>
            </div>
          </div>

          {/* ============ RIGHT: VISUALS ============ */}
          <div className="relative mx-auto mt-10 w-full max-w-lg lg:mt-0 lg:max-w-none">
            
            {/* Floating Text Doodle */}
            <div className="absolute -top-10 left-10 z-30 -rotate-12 text-center font-handwriting lg:-top-6 lg:left-20">
              <span className="block text-2xl font-bold leading-tight text-[#0f2e21]">
                Real Homes<br/>Real Hearts
              </span>
              <div className="mt-1 flex justify-center gap-2 text-pink-500">
                <span>♡</span><span>♡</span>
              </div>
              <svg className="absolute -bottom-6 right-0 h-6 w-6 rotate-[120deg] text-neutral-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>

            {/* Main Image */}
            <div className="relative z-10 mx-auto aspect-square w-full max-w-[500px]">
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-emerald-100 to-transparent opacity-50 blur-2xl"></div>
              <img 
                src={mascotGroupUrl} 
                alt="Anima Unity Mascots" 
                className="relative z-10 h-full w-full rounded-[3rem] object-cover shadow-2xl ring-4 ring-white/50"
              />
            </div>

            {/* Floating Tags Stack */}
            <div className="absolute -right-4 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-3 sm:-right-8 lg:right-0">
              
              <div className="flex animate-[bounce_4s_infinite] items-center gap-3 rounded-2xl border border-white/40 bg-white/90 p-2.5 pr-5 shadow-xl backdrop-blur-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-100">
                  <Heart className="h-5 w-5 fill-pink-500 text-pink-500" />
                </div>
                <span className="text-sm font-bold text-[#093828]">Adoption</span>
              </div>

              <div className="flex animate-[bounce_4s_infinite_200ms] items-center gap-3 rounded-2xl border border-white/40 bg-white/90 p-2.5 pr-5 shadow-xl backdrop-blur-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
                  <Home className="h-5 w-5 text-emerald-600" />
                </div>
                <span className="text-sm font-bold text-[#093828]">Foster Care</span>
              </div>

              <div className="flex animate-[bounce_4s_infinite_400ms] items-center gap-3 rounded-2xl border border-white/40 bg-white/90 p-2.5 pr-5 shadow-xl backdrop-blur-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <span className="text-sm font-bold text-[#093828]">Community</span>
              </div>

              <div className="flex animate-[bounce_4s_infinite_600ms] items-center gap-3 rounded-2xl border border-white/40 bg-white/90 p-2.5 pr-5 shadow-xl backdrop-blur-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100">
                  <LinkIcon className="h-5 w-5 text-orange-600" />
                </div>
                <span className="text-sm font-bold text-[#093828]">Lifelong Bond</span>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Bottom Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0 z-20 w-full overflow-hidden leading-none">
        <svg className="relative block h-12 w-full text-white sm:h-20 lg:h-28" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor"></path>
        </svg>
      </div>

    </section>
  );
}
