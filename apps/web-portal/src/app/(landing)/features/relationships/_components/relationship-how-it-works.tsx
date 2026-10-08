import React from 'react';
import { 
  Heart, 
  Home, 
  CheckCircle2, 
  Calendar,
  ArrowRight,
  Info
} from 'lucide-react';

export function RelationshipHowItWorks() {
  const dogUrl = "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=400&auto=format&fit=crop";
  const polaroidUrl = "https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=400&auto=format&fit=crop";

  return (
    <section className="relative w-full bg-[#f8fafc] py-20 lg:py-32 overflow-hidden">
      
      {/* Wave Top */}
      <div className="absolute top-0 left-0 right-0 z-10 w-full overflow-hidden leading-none rotate-180">
        <svg className="relative block h-12 w-full text-white sm:h-20 lg:h-28" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor"></path>
        </svg>
      </div>

      <div className="container relative z-20 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          
          {/* Left Context */}
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-pink-100 bg-pink-50 px-3 py-1.5">
              <Heart className="h-4 w-4 text-pink-500" />
              <span className="text-[11px] font-black tracking-widest text-pink-500">
                HOW IT WORKS
              </span>
            </div>
            
            <h2 className="mb-6 text-4xl font-black leading-tight text-[#0f2e21] lg:text-5xl">
              How <span className="font-handwriting text-emerald-600">It Works <span className="inline-block text-pink-400">♡</span></span>
            </h2>
            
            <p className="mb-10 text-sm font-medium leading-relaxed text-neutral-600 lg:text-base">
              From finding a pet to building a lifelong bond, our relationship system makes every step simple, safe, and meaningful.
            </p>

            <div className="space-y-8 mb-10">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg font-black text-emerald-700">1</div>
                <div>
                  <h3 className="text-lg font-bold text-[#093828]">Find Your Match</h3>
                  <p className="mt-1 text-sm font-medium text-neutral-500">Browse pets, shelters, and adoption events.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg font-black text-emerald-700">2</div>
                <div>
                  <h3 className="text-lg font-bold text-[#093828]">Connect & Apply</h3>
                  <p className="mt-1 text-sm font-medium text-neutral-500">Start the adoption or foster process.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg font-black text-emerald-700">3</div>
                <div>
                  <h3 className="text-lg font-bold text-[#093828]">Build Your Bond</h3>
                  <p className="mt-1 text-sm font-medium text-neutral-500">Get support, resources, and care tips.</p>
                </div>
              </div>
            </div>

            <button className="group flex items-center gap-2 rounded-full bg-[#093828] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition-all hover:bg-[#06291d] active:scale-95">
              Explore Full Process
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right Visual Composition */}
          <div className="relative mx-auto w-full max-w-[550px] min-h-[500px]">
            
            {/* Main App Card Mockup */}
            <div className="absolute left-0 top-10 z-20 w-[300px] rounded-[2rem] border border-neutral-100 bg-white p-5 shadow-2xl">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="h-6 w-6 rounded bg-emerald-600"></div>
                  <span className="font-bold text-[#093828]">Anima Unity®</span>
                </div>
                <div className="h-1.5 w-8 rounded-full bg-neutral-200"></div>
              </div>
              
              <div className="flex gap-3 mb-4">
                <img src={dogUrl} alt="Luna" className="h-20 w-20 rounded-2xl object-cover" />
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="font-bold text-neutral-900">Luna</h4>
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  </div>
                  <p className="text-[10px] font-medium text-neutral-500">Domestic Short Hair</p>
                  <div className="mt-2 flex gap-1.5">
                    <span className="rounded-md bg-pink-50 px-2 py-0.5 text-[9px] font-bold text-pink-600">Female</span>
                    <span className="rounded-md bg-purple-50 px-2 py-0.5 text-[9px] font-bold text-purple-600">Sterilized</span>
                  </div>
                  <p className="mt-1.5 text-[9px] font-semibold text-neutral-400">ID: AU-9832-8812</p>
                </div>
              </div>

              <div className="mb-4 rounded-xl bg-neutral-50 p-3">
                <h5 className="mb-1 text-[11px] font-bold text-neutral-800">About Luna</h5>
                <p className="text-[10px] leading-relaxed text-neutral-500">Playful, gentle, and loves cuddles. She's looking for a family who can give her a forever home.</p>
              </div>

              <button className="w-full rounded-full bg-[#093828] py-2.5 text-[11px] font-bold text-white transition-colors hover:bg-[#06291d]">
                Start Adoption Process →
              </button>
            </div>

            {/* Floating Pills */}
            <div className="absolute left-[280px] top-[140px] z-30 flex flex-col gap-3">
              <div className="absolute -top-12 -left-4 -rotate-6 font-handwriting text-[#0f2e21] whitespace-nowrap">
                <span className="block text-lg font-bold">Small steps.<br/>Big love. <span className="text-pink-500">♡</span></span>
                <span className="absolute -bottom-4 right-8 text-emerald-600">↓</span>
              </div>
              
              <div className="flex items-center gap-2 rounded-full border border-pink-100 bg-white px-4 py-2 shadow-lg">
                <Heart className="h-4 w-4 text-pink-500" />
                <span className="text-[11px] font-bold text-pink-600">Adoption</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 shadow-lg">
                <Home className="h-4 w-4 text-emerald-600" />
                <span className="text-[11px] font-bold text-emerald-700">Foster Care</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-lg">
                <Calendar className="h-4 w-4 text-blue-500" />
                <span className="text-[11px] font-bold text-blue-600">Meet & Greet</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 shadow-lg">
                <Info className="h-4 w-4 text-purple-500" />
                <span className="text-[11px] font-bold text-purple-600">Support</span>
              </div>
            </div>

            {/* Polaroid Graphic */}
            <div className="absolute right-0 top-0 z-10 w-[240px] rotate-6 rounded-lg border-8 border-white bg-white p-2 shadow-2xl">
              <div className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-2 bg-yellow-200/60 backdrop-blur-sm"></div>
              <img src={polaroidUrl} alt="Happy adoption" className="aspect-[4/5] w-full object-cover" />
              <div className="absolute -right-12 bottom-4 -rotate-12 font-handwriting text-xl font-bold leading-tight text-[#0f2e21]">
                Good<br/>home.<br/>Happy<br/>life. <span className="text-pink-500">♡</span>
              </div>
            </div>

          </div>

        </div>
      </div>
      
      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-none">
        <svg className="relative block h-12 w-full text-white sm:h-20 lg:h-28" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor"></path>
        </svg>
      </div>

    </section>
  );
}
