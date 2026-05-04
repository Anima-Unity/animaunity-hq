{{-- 
  REDESIGNED HERO SECTION
  Design System: Bold flat illustration, organic shapes, playful folk-art palette
  Inspired by: Matisse-cutout + Scandinavian folk + vibrant block colors
  Fungsionalitas: TIDAK BERUBAH
--}}

<section 
    id="home" 
    x-data="{ show: false }" 
    x-init="setTimeout(() => show = true, 50)"
    class="relative z-10 pt-32 sm:pt-28 lg:pt-40 pb-20 lg:pb-44 px-4 sm:px-6 lg:px-8 overflow-hidden font-sans"
    style="content-visibility: auto; background-color: #FFF8F0;"
>

    {{-- ===================== DECORATIVE BACKGROUND ===================== --}}
    <div class="absolute inset-0 pointer-events-none select-none">

        {{-- Dot grid pattern — inspired by Image 1 (spotted cat bg) --}}
        <div class="absolute inset-0" style="background-image: radial-gradient(circle, #FF6F61 1.2px, transparent 1.2px); background-size: 28px 28px; opacity: 0.07;"></div>

        {{-- Bold organic blob — top right, warm yellow (Image 5 feel) --}}
        <div class="absolute top-[-80px] right-[-60px] w-[420px] h-[420px] rounded-full opacity-20 animate-drift-slow"
             style="background: #FFD166; clip-path: ellipse(55% 60% at 55% 45%);"></div>

        {{-- Teal blob — bottom left (Image 5 teal dog palette) --}}
        <div class="absolute bottom-[-60px] left-[-40px] w-[380px] h-[380px] opacity-15 animate-drift-slow animation-delay-2000"
             style="background: #118AB2; border-radius: 60% 40% 70% 30% / 50% 60% 40% 50%;"></div>

        {{-- Coral blob — mid left --}}
        <div class="absolute top-[35%] left-[-80px] w-[260px] h-[320px] opacity-20"
             style="background: #EF476F; border-radius: 40% 60% 50% 70% / 60% 40% 70% 30%;"></div>

        {{-- Small decorative shapes — inspired by Image 1 & Image 6 (cactus colors) --}}

        {{-- Star shape top-left --}}
        <div class="absolute top-[18%] left-[12%] animate-blob opacity-60" style="color: #FFD166;">
            <svg class="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
            </svg>
        </div>

        {{-- Star shape bottom-right --}}
        <div class="absolute bottom-[20%] right-[10%] animate-blob animation-delay-2000 opacity-50" style="color: #EF476F;">
            <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
            </svg>
        </div>

        {{-- Circle dot accent — top center --}}
        <div class="absolute top-[8%] left-[48%] w-5 h-5 rounded-full opacity-50" style="background:#06D6A0;"></div>
        <div class="absolute top-[14%] left-[52%] w-3 h-3 rounded-full opacity-40" style="background:#FFD166;"></div>

        {{-- Leaf shapes — inspired by Image 5 botanical elements --}}
        <svg class="absolute bottom-[10%] right-[22%] w-16 h-16 opacity-25 rotate-[30deg]" viewBox="0 0 40 60" fill="#118AB2">
            <ellipse cx="20" cy="30" rx="12" ry="28"/>
        </svg>
        <svg class="absolute top-[25%] right-[6%] w-10 h-10 opacity-20 -rotate-[20deg]" viewBox="0 0 40 60" fill="#EF476F">
            <ellipse cx="20" cy="30" rx="10" ry="24"/>
        </svg>

        {{-- Outlined circle — geometric accent (Image 2 & 3 Bauhaus feel) --}}
        <div class="absolute bottom-[30%] right-[5%] w-28 h-28 rounded-full border-[3px] border-dashed opacity-25 animate-[spin_25s_linear_infinite]"
             style="border-color: #FFD166;"></div>
        <div class="absolute top-[12%] left-[42%] w-16 h-16 rounded-full border-[2.5px] opacity-20"
             style="border-color: #EF476F;"></div>
    </div>
    {{-- ================================================================= --}}


    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">

        {{-- ===================== IMAGE CARD (Left) ===================== --}}
        <div 
            x-show="show"
            x-transition:enter="transition duration-1000 ease-out"
            x-transition:enter-start="opacity-0 -translate-x-12"
            x-transition:enter-end="opacity-100 translate-x-0"
            class="relative order-2 lg:order-1 perspective-2000 group/hero"
        >
            {{-- Bold yellow block — folk-art layered shape (Image 1 style) --}}
            <div class="absolute -top-6 -left-6 w-28 h-28 rounded-[2rem] -rotate-[14deg] opacity-70 transition-transform duration-500 group-hover/hero:rotate-[-4deg]"
                 style="background: #FFD166;"></div>

            {{-- Teal polka pattern block --}}
            <div class="absolute -bottom-8 -right-4 w-36 h-36 rounded-full border-[4px] border-dashed opacity-50 animate-[spin_20s_linear_infinite]"
                 style="border-color: #118AB2;"></div>

            {{-- Coral dot cluster —decorative --}}
            <div class="absolute top-[40%] -right-8 flex flex-col gap-2 opacity-60">
                <div class="w-3 h-3 rounded-full" style="background:#EF476F;"></div>
                <div class="w-3 h-3 rounded-full" style="background:#FFD166;"></div>
                <div class="w-3 h-3 rounded-full" style="background:#06D6A0;"></div>
            </div>

            {{-- Main image container --}}
            <div class="relative transform transition-transform duration-700 ease-out preserve-3d group-hover/hero:rotate-y-6 group-hover/hero:rotate-x-2 will-change-transform">
                
                {{-- Offset shadow layer — bold flat design (no soft shadows) --}}
                <div class="absolute -inset-0 rounded-[2.5rem] translate-x-4 translate-y-4 -z-10"
                     style="background: #EF476F;"></div>
                
                {{-- Image frame — thick white border, rounded folk card --}}
                <div class="relative rounded-[2.5rem] overflow-hidden border-[5px] border-white"
                     style="box-shadow: 0 8px 0 #EF476F;">

                    <img class="w-full h-[500px] lg:h-[640px] object-cover scale-105 group-hover/hero:scale-110 transition-transform duration-700 will-change-transform"
                         src="{{ asset('images/cover.png') }}"
                         fetchpriority="high"
                         loading="eager"
                         alt="Anima Unity Hero">

                    {{-- Bottom vignette --}}
                    <div class="absolute inset-0 bg-gradient-to-t from-gray-900/50 via-transparent to-transparent pointer-events-none"></div>

                    {{-- Live Mission Badge — folk-art pill style --}}
                    <div class="absolute top-5 left-5 flex items-center gap-2 px-4 py-2 rounded-full border-[2.5px] border-white/60 backdrop-blur-sm"
                         style="background: rgba(255,255,255,0.92);">
                        <span class="relative flex h-2.5 w-2.5">
                            <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style="background:#EF476F;"></span>
                            <span class="relative inline-flex rounded-full h-2.5 w-2.5" style="background:#EF476F;"></span>
                        </span>
                        <span class="text-[10px] font-black tracking-widest uppercase" style="color:#EF476F;">Live Mission</span>
                    </div>
                </div>
            </div>

            {{-- Floating social proof card — bold folk card style --}}
            <div class="absolute -bottom-8 -left-4 lg:-left-12 p-4 rounded-[1.5rem] border-[3px] border-white hover:scale-105 transition-transform duration-300"
                 style="background:#FFF8F0; box-shadow: 4px 4px 0px #FFD166;">
                <div class="flex items-center gap-4">
                    <div class="flex -space-x-3">
                        <img class="w-11 h-11 rounded-full border-[2.5px] border-white object-cover" src="https://i.pravatar.cc/100?img=1" alt="user">
                        <img class="w-11 h-11 rounded-full border-[2.5px] border-white object-cover" src="https://i.pravatar.cc/100?img=5" alt="user">
                        <div class="w-11 h-11 rounded-full border-[2.5px] border-white flex items-center justify-center text-white text-xs font-black"
                             style="background:#EF476F;">+1K</div>
                    </div>
                    <div>
                        <div class="flex items-center gap-1" style="color:#FFD166;">
                            <svg class="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                            </svg>
                            <span class="text-gray-900 font-black text-base">4.9</span>
                        </div>
                        <p class="text-[10px] text-gray-400 font-black tracking-widest uppercase">Global Trusted</p>
                    </div>
                </div>
            </div>
        </div>
        {{-- ============================================================= --}}


        {{-- ===================== TEXT CONTENT (Right) =================== --}}
        <div 
            x-show="show"
            x-transition:enter="transition duration-1000 delay-300 ease-out"
            x-transition:enter-start="opacity-0 translate-y-12"
            x-transition:enter-end="opacity-100 translate-y-0"
            class="text-center lg:text-left space-y-10 order-1 lg:order-2 relative"
        >
            
            {{-- Status badge — folk pill with bold outline --}}
            <div class="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border-[2.5px] font-black text-[10px] tracking-[0.2em] uppercase"
                 style="background:#FFF8F0; border-color:#EF476F; color:#EF476F;">
                <span class="relative flex h-2.5 w-2.5">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style="background:#EF476F;"></span>
                    <span class="relative inline-flex rounded-full h-2.5 w-2.5" style="background:#EF476F;"></span>
                </span>
                #1 Animal Rescue Ecosystem
            </div>

            {{-- Headline — bold black, large expressive type --}}
            <h1 class="text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tight leading-[0.95]">
                Not Just a <br/>Platform, It's a
                {{-- Accent word with bold underline stroke (folk illustration style) --}}
                <span class="relative inline-block pb-2" style="color: #EF476F;">
                    Lifeline.
                    {{-- Bold wavy underline — matches illustration brush stroke --}}
                    <svg class="absolute -bottom-2 left-0 w-full h-4" viewBox="0 0 100 10" preserveAspectRatio="none">
                        <path d="M0 8 C 20 1, 50 15, 80 5 L 100 8" stroke="#FFD166" stroke-width="5" stroke-linecap="round" fill="none"/>
                    </svg>
                </span>
            </h1>

            {{-- Body copy --}}
            <p class="text-lg md:text-xl text-gray-500 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                Don't let them fight alone. 
                <span class="text-gray-900 font-black underline decoration-[3px]" style="text-decoration-color:#06D6A0;">Anima Unity</span> 
                connects your report to a network of rescuers and doctors in seconds.
            </p>

            {{-- CTA Buttons — bold flat folk style with hard shadow --}}
            <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 pt-4">

                {{-- Primary CTA — solid dark with coral hover --}}
                <a href="{{ route('report.create') }}" 
                   class="group relative w-full sm:w-auto px-10 py-5 rounded-2xl font-black overflow-hidden transition-all duration-300 hover:-translate-y-1"
                   style="background:#1A1A2E; color:#fff; box-shadow: 4px 4px 0px #EF476F;">
                    <div class="absolute inset-0 rounded-2xl translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"
                         style="background:#EF476F;"></div>
                    <span class="relative flex items-center justify-center gap-3 tracking-widest text-sm uppercase">
                        Report Emergency
                        <svg class="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                        </svg>
                    </span>
                </a>

                {{-- Secondary CTA — outlined folk button --}}
                <a href="#about" 
                   class="w-full sm:w-auto px-10 py-5 rounded-2xl font-black border-[2.5px] transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-3 tracking-widest text-sm uppercase"
                   style="background:#FFF8F0; border-color:#1A1A2E; color:#1A1A2E; box-shadow: 4px 4px 0px #FFD166;">
                    How it Works
                </a>
            </div>

            {{-- Stats — 3 columns with bold folk-art dividers --}}
            <div class="grid grid-cols-3 gap-6 pt-10" style="border-top: 3px dashed #E5E7EB;">
                <div class="space-y-2 text-center lg:text-left">
                    <div class="text-3xl lg:text-4xl font-black" style="color:#1A1A2E;">1.2K+</div>
                    <div class="text-[10px] font-black tracking-widest uppercase" style="color:#9CA3AF;">Rescue Alerts</div>
                    {{-- Color accent dot --}}
                    <div class="w-8 h-1.5 rounded-full mx-auto lg:mx-0" style="background:#FFD166;"></div>
                </div>
                <div class="space-y-2 text-center lg:text-left">
                    <div class="text-3xl lg:text-4xl font-black" style="color:#EF476F;">98%</div>
                    <div class="text-[10px] font-black tracking-widest uppercase" style="color:#9CA3AF;">Lives Saved</div>
                    <div class="w-8 h-1.5 rounded-full mx-auto lg:mx-0" style="background:#EF476F;"></div>
                </div>
                <div class="space-y-2 text-center lg:text-left">
                    <div class="text-3xl lg:text-4xl font-black" style="color:#118AB2;">24/7</div>
                    <div class="text-[10px] font-black tracking-widest uppercase" style="color:#9CA3AF;">Ready Ops</div>
                    <div class="w-8 h-1.5 rounded-full mx-auto lg:mx-0" style="background:#118AB2;"></div>
                </div>
            </div>

        </div>
        {{-- ============================================================= --}}

    </div>
</section>
