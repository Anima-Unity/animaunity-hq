{{-- 
  REDESIGNED ABOUT SECTION
  Design System: Bold flat illustration, organic shapes, playful folk-art palette
  Palette: #EF476F (coral), #FFD166 (yellow), #118AB2 (teal), #06D6A0 (mint), #1A1A2E (dark)
  Background: #FFF8F0 (warm cream)
  Fungsionalitas: TIDAK BERUBAH
--}}

<section 
    id="about" 
    x-data="{ shown: false }"
    x-intersect.threshold.20="shown = true"
    class="relative py-24 lg:py-36 px-4 overflow-hidden"
    style="content-visibility: auto; contain-intrinsic-size: 800px; background-color: #FFF8F0;"
>

    {{-- ===================== DECORATIVE BACKGROUND ===================== --}}
    <div class="absolute inset-0 pointer-events-none select-none overflow-hidden">

        {{-- Dot grid --}}
        <div class="absolute inset-0"
             style="background-image: radial-gradient(circle, #118AB2 1.2px, transparent 1.2px); background-size: 28px 28px; opacity: 0.06;"></div>

        {{-- Coral blob — top right --}}
        <div class="absolute -top-24 -right-24 w-96 h-96 opacity-15"
             style="background: #EF476F; border-radius: 55% 45% 40% 60% / 45% 55% 65% 35%;"></div>

        {{-- Yellow blob — bottom left --}}
        <div class="absolute -bottom-20 -left-16 w-80 h-80 opacity-20"
             style="background: #FFD166; border-radius: 40% 60% 60% 40% / 60% 40% 55% 45%;"></div>

        {{-- Mint small dot accents --}}
        <div class="absolute top-[30%] right-[4%] w-5 h-5 rounded-full opacity-50" style="background:#06D6A0;"></div>
        <div class="absolute top-[35%] right-[7%] w-3 h-3 rounded-full opacity-40" style="background:#FFD166;"></div>
        <div class="absolute bottom-[25%] left-[4%] w-4 h-4 rounded-full opacity-40" style="background:#EF476F;"></div>

        {{-- Star accents --}}
        <div class="absolute top-16 right-[14%] animate-blob opacity-55" style="color:#FFD166;">
            <svg class="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
            </svg>
        </div>
        <div class="absolute bottom-[20%] left-[6%] animate-blob animation-delay-2000 opacity-40" style="color:#EF476F;">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
            </svg>
        </div>

        {{-- Dashed spinning circle — top right --}}
        <div class="absolute -top-16 -right-20 w-72 h-72 rounded-full border-[3px] border-dashed opacity-30 animate-[spin_28s_linear_infinite]"
             style="border-color: #FFD166;"></div>

        {{-- Leaf shapes --}}
        <svg class="absolute bottom-[12%] right-[5%] w-14 h-14 opacity-20 rotate-[25deg]" viewBox="0 0 40 60" fill="#118AB2">
            <ellipse cx="20" cy="30" rx="11" ry="26"/>
        </svg>
        <svg class="absolute top-[20%] left-[2%] w-10 h-10 opacity-20 -rotate-[20deg]" viewBox="0 0 40 60" fill="#06D6A0">
            <ellipse cx="20" cy="30" rx="10" ry="23"/>
        </svg>
    </div>
    {{-- ================================================================= --}}


    {{-- ===================== MAIN CARD — 3D BOOK WRAPPER =============== --}}
    <div 
        x-show="shown"
        x-transition:enter="transition duration-1000 ease-out"
        x-transition:enter-start="opacity-0 translate-y-12 scale-95"
        x-transition:enter-end="opacity-100 translate-y-0 scale-100"
        class="max-w-7xl mx-auto relative z-10 group/book preserve-3d"
    >
        {{-- Hard offset shadow — folk card style --}}
        <div class="absolute inset-0 -z-10 rounded-[2.5rem] translate-x-3 translate-y-3"
             style="background: #FFD166;"></div>

        <div class="grid grid-cols-1 lg:grid-cols-2 items-stretch rounded-[2.5rem] overflow-hidden border-[3px] border-white"
             style="box-shadow: 0 4px 0 rgba(0,0,0,0.06);">

            {{-- ===================== LEFT PAGE — CONTENT ================ --}}
            <div class="order-2 lg:order-1 p-8 lg:p-16 origin-right transition-transform duration-700 ease-out lg:group-hover/book:-rotate-y-1 will-change-transform"
                 style="background: #FFF8F0; border-right: 3px dashed rgba(0,0,0,0.08); transform: translateZ(0);">

                <div class="space-y-8 h-full flex flex-col justify-center">

                    {{-- Badge --}}
                    <div>
                        <div class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-[2.5px] font-black text-xs tracking-[0.2em] uppercase"
                             style="background:#FFF8F0; border-color:#06D6A0; color:#06D6A0;">
                            <span class="w-2.5 h-2.5 rounded-full animate-pulse" style="background:#06D6A0;"></span>
                            About Us
                        </div>
                    </div>

                    {{-- Title --}}
                    <div class="space-y-4">
                        <h2 class="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight">
                            Our Mission:<br/>
                            <span class="relative inline-block mt-2">
                                One
                                <span class="relative inline-block mx-3">
                                    {{-- "Hope" with folk solid color + underline --}}
                                    <span class="relative z-10 font-black" style="color:#EF476F;">
                                        Hope
                                    </span>
                                    <svg class="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 200 12" preserveAspectRatio="none">
                                        <path d="M0,7 Q50,0 100,7 T200,7" fill="none" stroke="#FFD166" stroke-width="4"/>
                                    </svg>
                                </span>
                                for Every Life
                            </span>
                        </h2>
                    </div>

                    {{-- Description --}}
                    <div class="space-y-4">
                        <p class="text-lg text-gray-600 leading-relaxed font-medium">
                            Anima Unity began with a quiet promise to the unheard. We realized that compassion needs a path to follow.
                        </p>
                        <p class="text-base text-gray-500 leading-relaxed font-medium">
                            We aren't just building a platform; we are weaving a safety net of kindness. Every interaction here is a potential rescue.
                        </p>
                    </div>

                    {{-- Features List --}}
                    <div class="space-y-3 pt-2">

                        {{-- Feature 1 — Immediate Action --}}
                        <div class="group/item flex items-start gap-4 p-4 rounded-2xl border-[2px] border-transparent hover:border-[#EF476F] transition-all duration-300"
                             style="background: rgba(239,71,111,0.06);">
                            {{-- Icon block — folk flat square --}}
                            <div class="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover/item:scale-110 group-hover/item:-rotate-6"
                                 style="background:#EF476F; box-shadow: 3px 3px 0px #1A1A2E;">
                                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                                </svg>
                            </div>
                            <div class="flex-1 pt-1">
                                <h4 class="text-lg font-black text-gray-900 mb-1">Immediate Action</h4>
                                <p class="text-gray-500 text-sm leading-relaxed font-medium">Emergency doesn't wait. We ensure your distress signal reaches heroes.</p>
                            </div>
                        </div>

                        {{-- Feature 2 — Journey of Trust --}}
                        <div class="group/item flex items-start gap-4 p-4 rounded-2xl border-[2px] border-transparent hover:border-[#118AB2] transition-all duration-300"
                             style="background: rgba(17,138,178,0.06);">
                            <div class="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover/item:scale-110 group-hover/item:-rotate-6"
                                 style="background:#118AB2; box-shadow: 3px 3px 0px #1A1A2E;">
                                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                </svg>
                            </div>
                            <div class="flex-1 pt-1">
                                <h4 class="text-lg font-black text-gray-900 mb-1">Journey of Trust</h4>
                                <p class="text-gray-500 text-sm leading-relaxed font-medium">We bring you along on the journey from the street to safety.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            {{-- =========================================================== --}}


            {{-- ===================== RIGHT PAGE — IMAGE ================= --}}
            <div class="order-1 lg:order-2 p-8 lg:p-16 relative origin-left transition-transform duration-700 ease-out lg:group-hover/book:rotate-y-1 will-change-transform"
                 style="background: #FFF8F0; transform: translateZ(0);">

                <div class="relative h-full flex flex-col justify-center">

                    {{-- Main Image Container --}}
                    <div class="relative group/image transform-gpu">

                        {{-- Hard offset block — folk illustration frame --}}
                        <div class="absolute inset-0 rounded-[2rem] rotate-[3deg] group-hover/image:rotate-[6deg] transition-transform duration-500"
                             style="background: #EF476F; opacity: 0.55;"></div>

                        {{-- Dot pattern offset block --}}
                        <div class="absolute inset-0 rounded-[2rem] -rotate-[2deg] opacity-30"
                             style="background-image: radial-gradient(circle, #1A1A2E 1.5px, transparent 1.5px); background-size: 14px 14px; background-color: #FFD166;"></div>

                        {{-- Image frame --}}
                        <div class="relative rounded-[2rem] overflow-hidden border-[4px] border-white transition-transform duration-500 will-change-transform"
                             style="box-shadow: 5px 5px 0px #1A1A2E;">

                            <div class="aspect-w-4 aspect-h-5 lg:aspect-w-1 lg:aspect-h-1 bg-gray-200">
                                <img src="{{ asset('images/about-image.png') }}"
                                     loading="lazy"
                                     onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=800&fit=crop';"
                                     alt="About Anima Unity"
                                     class="object-cover w-full h-full transform transition-transform duration-700 group-hover/image:scale-105">
                            </div>

                            {{-- Bottom vignette --}}
                            <div class="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent"></div>

                            {{-- Floating badge overlay — folk card style --}}
                            <div class="absolute bottom-5 left-5 right-5 p-4 rounded-2xl border-[2.5px] border-white"
                                 style="background: rgba(255,248,240,0.95); box-shadow: 3px 3px 0px #FFD166;">
                                <div class="flex items-center gap-3">
                                    <div class="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                                         style="background:#EF476F; box-shadow: 2px 2px 0px #1A1A2E;">
                                        <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"/>
                                        </svg>
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <p class="text-sm font-black text-gray-900">A Second Chance</p>
                                        <p class="text-xs text-gray-500 truncate font-medium">Where stories change for the better</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    {{-- Decorative accent dot cluster --}}
                    <div class="absolute -bottom-4 -left-4 flex flex-col gap-2 opacity-60 animate-pulse-slow">
                        <div class="flex gap-2">
                            <div class="w-3 h-3 rounded-full" style="background:#FFD166;"></div>
                            <div class="w-3 h-3 rounded-full" style="background:#EF476F;"></div>
                        </div>
                        <div class="flex gap-2">
                            <div class="w-3 h-3 rounded-full" style="background:#118AB2;"></div>
                            <div class="w-3 h-3 rounded-full" style="background:#06D6A0;"></div>
                        </div>
                    </div>

                </div>
            </div>
            {{-- =========================================================== --}}

        </div>
    </div>
    {{-- ================================================================= --}}

</section>

<style>
    .preserve-3d { transform-style: preserve-3d; }
    .perspective-2000 { perspective: 2000px; }
    .will-change-transform { will-change: transform; }

    @keyframes float-y {
        0%, 100% { transform: translate3d(0, 0, 0); }
        50% { transform: translate3d(0, -10px, 0); }
    }
    .animate-float-y { animation: float-y 6s ease-in-out infinite; }
    .animate-float-y-delayed { animation: float-y 5s ease-in-out 1s infinite; }
    .animate-pulse-slow { animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
</style>
