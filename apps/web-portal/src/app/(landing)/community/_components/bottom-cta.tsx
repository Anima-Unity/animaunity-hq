import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function BottomCTA() {
  const mascotBackUrl = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/a783081e-02a6-4506-b186-207ab1f69bf9.png";
  const avatarDewi = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop";

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#e1f3fe] to-[#cbeafc] pt-24 pb-16 lg:pt-32 lg:pb-24">
      
      {/* Top Wave Separator */}
      <div className="absolute top-0 left-0 right-0 z-10 w-full overflow-hidden leading-none rotate-180">
        <svg className="relative block h-10 w-full text-white sm:h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Decorative Background Elements */}
      <div className="pointer-events-none absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />

      <div className="container relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-3 lg:gap-6">
          
          {/* ============ LEFT: TESTIMONIAL CARD ============ */}
          <div className="rounded-[2rem] bg-white/95 p-8 shadow-xl shadow-emerald-900/5 backdrop-blur-sm border border-white/40 lg:mb-8">
            <span className="block font-serif text-5xl font-black leading-none text-[#093828] opacity-80">
              “
            </span>
            <p className="mt-2 text-[15px] font-medium leading-relaxed text-neutral-600">
              "This community gave me the support and knowledge I needed to give my rescue a better life."
            </p>
            <div className="mt-8 flex items-center gap-3">
              <img 
                src={avatarDewi} 
                alt="Dewi Lestari" 
                className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <div>
                <h4 className="text-sm font-bold text-[#093828]">Dewi Lestari</h4>
                <p className="text-[11px] font-semibold text-neutral-400">Pet Parent</p>
              </div>
            </div>
          </div>

          {/* ============ CENTER: MASCOT & FLOATING TEXT ============ */}
          <div className="relative flex h-full min-h-[280px] flex-col items-center justify-end">
            
            {/* Inner Wrapper: Mengunci posisi teks agar selalu relatif terhadap ukuran maskot */}
            <div className="relative flex w-full max-w-[320px] flex-col items-center justify-end">
              
              {/* Floating Text */}
              <div className="absolute -top-12 right-2 sm:-top-8 sm:-right-2 lg:-top-16 lg:right-2 z-30 -rotate-6 select-none text-center font-handwriting">
                <span className="block text-xl font-bold leading-[1.1] text-[#0f2e21] sm:text-2xl">
                  More<br/>Kindness<br/>Together
                </span>
                <span className="absolute -right-6 top-5 rotate-12 text-2xl text-pink-500 sm:-right-8 sm:top-6 sm:text-3xl">
                  ♡
                </span>
              </div>

              {/* Mascot Image */}
              <img 
                src={mascotBackUrl} 
                alt="Mascots looking at horizon" 
                className="relative z-20 w-full object-contain drop-shadow-2xl transition-transform duration-500 hover:-translate-y-1 hover:scale-105"
              />
            </div>
            
          </div>


          {/* ============ RIGHT: CTA CARD ============ */}
          <div className="rounded-[2rem] bg-white/95 p-8 shadow-xl shadow-emerald-900/5 backdrop-blur-sm border border-white/40 lg:mb-8">
            <h3 className="font-handwriting text-4xl font-black leading-[1.1] text-[#0f2e21]">
              Be Part of<br/>Our Community
            </h3>
            <p className="mt-3 text-sm font-medium leading-relaxed text-neutral-500">
              Because every animal deserves a community that cares.
            </p>
            <div className="mt-8">
              <Link
                href="#join"
                className="inline-flex items-center gap-2 rounded-full bg-[#093828] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/20 transition-all hover:bg-[#06291d] active:scale-95"
              >
                Join Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
