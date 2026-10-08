import React from 'react';
import { ArrowRight } from 'lucide-react';

export function RelationshipCta() {
  const mascotsBottomUrl = "https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=800&auto=format&fit=crop";

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#e1f3fe] to-[#cbeafc] pt-24 pb-0">
      
      {/* Wave Separator */}
      <div className="absolute top-0 left-0 right-0 z-10 w-full overflow-hidden leading-none rotate-180">
        <svg className="relative block h-10 w-full text-white sm:h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="container relative z-20 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:items-end">
          
          {/* Left: Mascots & Doodles */}
          <div className="relative w-full max-w-lg lg:w-1/2">
            <div className="absolute -top-12 left-0 z-30 -rotate-12 font-handwriting sm:-top-4 sm:left-10">
              <span className="block text-2xl font-bold leading-tight text-[#0f2e21]">
                Together<br/>We Build<br/>Better Tomorrows <span className="text-pink-500">♡</span>
              </span>
            </div>
            <img 
              src={mascotsBottomUrl} 
              alt="Anima Unity Mascots" 
              className="relative z-20 w-full object-contain drop-shadow-2xl mask-image:linear-gradient(to_bottom,white_80%,transparent_100%)]"
            />
          </div>

          {/* Right: CTA Text */}
          <div className="w-full pb-16 text-center lg:w-1/2 lg:pb-32 lg:text-left">
            <span className="mb-2 block text-[11px] font-black tracking-widest text-emerald-700">
              BE PART OF THE SOLUTION
            </span>
            <h2 className="mb-4 text-4xl font-black leading-[1.1] text-[#0f2e21] sm:text-5xl lg:text-[56px]">
              Stronger <span className="font-handwriting text-pink-500">Together <span className="inline-block text-pink-400">♡</span></span>
            </h2>
            <p className="mx-auto mb-8 max-w-md text-sm font-medium leading-relaxed text-neutral-600 lg:mx-0 lg:text-base">
              Join our community of compassion. Help more animals find their people, and be part of a brighter future.
            </p>
            <button className="inline-flex items-center gap-2 rounded-full bg-[#093828] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-emerald-950/20 transition-all hover:-translate-y-0.5 hover:bg-[#06291d] active:scale-95">
              Join Community <ArrowRight className="h-4 w-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
