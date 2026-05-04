{{-- 
  REDESIGNED CONTACT / CTA SECTION
  Design System: Bold flat illustration, organic shapes, playful folk-art palette
  Palette: #EF476F (coral), #FFD166 (yellow), #118AB2 (teal), #06D6A0 (mint), #1A1A2E (dark)
  Background: #FFF8F0 (warm cream) → card: #1A1A2E dark
  Fungsionalitas: TIDAK BERUBAH
--}}

<section 
    id="contact" 
    x-data="{ shown: false }"
    x-intersect.threshold.20="shown = true"
    class="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    style="content-visibility: auto; contain-intrinsic-size: 600px; background-color: #FFF8F0;"
>

    {{-- ===================== DECORATIVE BACKGROUND ===================== --}}
    <div class="absolute inset-0 pointer-events-none overflow-hidden">

        {{-- Dot grid --}}
        <div class="absolute inset-0"
             style="background-image: radial-gradient(circle, #EF476F 1.2px, transparent 1.2px); background-size: 28px 28px; opacity: 0.06;"></div>

        {{-- Yellow blob top left --}}
        <div class="absolute -top-20 -left-20 w-80 h-80 opacity-20"
             style="background: #FFD166; border-radius: 55% 45% 40% 60% / 50% 60% 40% 50%;"></div>

        {{-- Teal blob bottom right --}}
        <div class="absolute -bottom-24 -right-16 w-96 h-96 opacity-15"
             style="background: #118AB2; border-radius: 40% 60% 60% 40% / 55% 40% 60% 45%;"></div>

        {{-- Star accents --}}
        <div class="absolute top-[12%] right-[8%] animate-blob opacity-50" style="color:#FFD166;">
            <svg class="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
            </svg>
        </div>
        <div class="absolute bottom-[15%] left-[5%] animate-blob animation-delay-2000 opacity-40" style="color:#06D6A0;">
            <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
            </svg>
        </div>

        {{-- Dashed spinning circle --}}
        <div class="absolute top-[5%] left-[40%] w-20 h-20 rounded-full border-[2.5px] border-dashed opacity-30 animate-[spin_20s_linear_infinite]"
             style="border-color:#EF476F;"></div>

        {{-- Leaf shapes --}}
        <svg class="absolute top-[20%] left-[2%] w-12 h-12 opacity-20 rotate-[35deg]" viewBox="0 0 40 60" fill="#EF476F">
            <ellipse cx="20" cy="30" rx="11" ry="26"/>
        </svg>
        <svg class="absolute bottom-[10%] right-[4%] w-10 h-10 opacity-20 -rotate-[25deg]" viewBox="0 0 40 60" fill="#FFD166">
            <ellipse cx="20" cy="30" rx="10" ry="23"/>
        </svg>

        {{-- Small dot accents --}}
        <div class="absolute top-[45%] left-[4%] w-4 h-4 rounded-full opacity-40" style="background:#06D6A0;"></div>
        <div class="absolute top-[50%] left-[7%] w-3 h-3 rounded-full opacity-30" style="background:#FFD166;"></div>
    </div>
    {{-- ================================================================= --}}


    <div class="max-w-6xl mx-auto relative z-10">

        {{-- ===================== MAIN CTA CARD ========================= --}}
        <div 
            x-show="shown"
            x-transition:enter="transition duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1)"
            x-transition:enter-start="opacity-0 scale-95 translate-y-10"
            x-transition:enter-end="opacity-100 scale-100 translate-y-0"
            class="relative group transform-gpu will-change-transform"
        >

            {{-- Hard folk offset shadow — yellow --}}
            <div class="absolute inset-0 rounded-[2.5rem] translate-x-4 translate-y-4 -z-10"
                 style="background: #FFD166;"></div>

            {{-- Coral thin offset (layered depth) --}}
            <div class="absolute inset-0 rounded-[2.5rem] translate-x-2 translate-y-2 -z-10"
                 style="background: #EF476F;"></div>

            {{-- Card — dark background (high contrast folk poster) --}}
            <div class="relative rounded-[2.5rem] overflow-hidden border-[4px] border-white"
                 style="background: #1A1A2E; transform: translateZ(0);">

                {{-- Internal dot pattern — white dots on dark (Image 5 dog style) --}}
                <div class="absolute inset-0 pointer-events-none"
                     style="background-image: radial-gradient(circle, rgba(255,255,255,0.06) 1.5px, transparent 1.5px); background-size: 24px 24px;"></div>

                {{-- Blob accent top right — coral --}}
                <div class="absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-20"
                     style="background: #EF476F;"></div>

                {{-- Blob accent bottom left — teal --}}
                <div class="absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-15"
                     style="background: #118AB2;"></div>

                {{-- Wavy bottom shape — folk illustration fill --}}
                <div class="absolute bottom-0 left-0 w-full pointer-events-none opacity-10">
                    <svg viewBox="0 0 1200 120" class="w-full h-28" preserveAspectRatio="none">
                        <path d="M0,0 C300,80 600,80 900,40 C1100,10 1150,20 1200,60 L1200,120 L0,120 Z" fill="#FFD166"/>
                    </svg>
                </div>

                {{-- Content --}}
                <div class="relative px-6 py-12 sm:px-12 lg:px-16 sm:py-16 lg:py-20">
                    <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                        {{-- LEFT: Text Content --}}
                        <div class="text-center lg:text-left space-y-6">

                            {{-- Badge --}}
                            <div class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-[2.5px] font-black text-xs tracking-[0.2em] uppercase"
                                 style="border-color: rgba(255,255,255,0.3); color:#FFD166; background: rgba(255,255,255,0.08);">
                                <svg class="w-4 h-4 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
                                </svg>
                                Get Started
                            </div>

                            {{-- Headline --}}
                            <h2 class="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
                                Ready to Make
                                <span class="block mt-2 relative inline-block">
                                    <span style="color:#FFD166;">a Difference?</span>
                                    {{-- Underline accent --}}
                                    <svg class="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 200 12" preserveAspectRatio="none">
                                        <path d="M0,7 Q50,0 100,7 T200,7" fill="none" stroke="#EF476F" stroke-width="4"/>
                                    </svg>
                                </span>
                            </h2>

                            {{-- Description --}}
                            <p class="text-lg sm:text-xl leading-relaxed max-w-xl lg:max-w-none font-medium"
                               style="color: rgba(255,255,255,0.80);">
                                Every report, every bit of help, means so much. Join Anima Unity and be part of the animal rescue solution.
                            </p>

                            {{-- Mini Stats (desktop) --}}
                            <div class="hidden lg:flex items-center gap-6 pt-4">

                                {{-- Stat 1 --}}
                                <div class="flex items-center gap-3">
                                    <div class="w-11 h-11 rounded-xl flex items-center justify-center border-[2px] flex-shrink-0"
                                         style="background: rgba(255,209,102,0.15); border-color: rgba(255,209,102,0.4);">
                                        <svg class="w-5 h-5" style="color:#FFD166;" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                                        </svg>
                                    </div>
                                    <div class="text-left">
                                        <div class="text-2xl font-black text-white leading-none">50+</div>
                                        <div class="text-xs font-black tracking-widest uppercase" style="color:rgba(255,255,255,0.55);">Active Users</div>
                                    </div>
                                </div>

                                {{-- Divider dot --}}
                                <div class="w-1.5 h-1.5 rounded-full opacity-40" style="background:#FFD166;"></div>

                                {{-- Stat 2 --}}
                                <div class="flex items-center gap-3">
                                    <div class="w-11 h-11 rounded-xl flex items-center justify-center border-[2px] flex-shrink-0"
                                         style="background: rgba(6,214,160,0.15); border-color: rgba(6,214,160,0.4);">
                                        <svg class="w-5 h-5" style="color:#06D6A0;" fill="currentColor" viewBox="0 0 20 20">
                                            <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                                        </svg>
                                    </div>
                                    <div class="text-left">
                                        <div class="text-2xl font-black text-white leading-none">100+</div>
                                        <div class="text-xs font-black tracking-widest uppercase" style="color:rgba(255,255,255,0.55);">Animals Helped</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- RIGHT: CTA Buttons --}}
                        <div class="space-y-5">

                            {{-- Primary — Register Now --}}
                            <a href="{{ route('register') }}" class="group relative block transform-gpu will-change-transform">
                                <div class="relative flex items-center justify-between rounded-2xl px-7 py-5 transition-all duration-300 group-hover:-translate-y-1 border-[3px] border-white"
                                     style="background:#FFF8F0; box-shadow: 4px 4px 0px #FFD166;">
                                    <div class="flex items-center gap-4">
                                        {{-- Icon --}}
                                        <div class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                                             style="background:#EF476F; box-shadow: 2px 2px 0px #1A1A2E;">
                                            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
                                            </svg>
                                        </div>
                                        <div class="text-left">
                                            <div class="text-lg font-black text-gray-900">Register Now</div>
                                            <div class="text-sm text-gray-500 font-medium">Free &amp; easy</div>
                                        </div>
                                    </div>
                                    <svg class="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" style="color:#EF476F;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                                    </svg>
                                </div>
                            </a>

                            {{-- Secondary — Report a Finding --}}
                            <a href="{{ route('report.create') }}" class="group relative block transform-gpu will-change-transform">
                                <div class="relative flex items-center justify-between rounded-2xl px-7 py-5 transition-all duration-300 group-hover:-translate-y-1 border-[2.5px]"
                                     style="background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.25); box-shadow: 4px 4px 0px rgba(255,209,102,0.3);">
                                    <div class="flex items-center gap-4">
                                        <div class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                                             style="background:#118AB2; box-shadow: 2px 2px 0px rgba(255,255,255,0.2);">
                                            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/>
                                            </svg>
                                        </div>
                                        <div class="text-left">
                                            <div class="text-lg font-black text-white">Report a Finding</div>
                                            <div class="text-sm font-medium" style="color:rgba(255,255,255,0.65);">Without account</div>
                                        </div>
                                    </div>
                                    <svg class="w-6 h-6 text-white group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                                    </svg>
                                </div>
                            </a>

                            {{-- Trust Indicators --}}
                            <div class="flex items-center justify-center gap-8 pt-3">
                                <div class="flex items-center gap-2">
                                    <svg class="w-5 h-5" style="color:#FFD166;" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                    </svg>
                                    <span class="text-sm font-black tracking-wide" style="color:rgba(255,255,255,0.80);">4.9/5 Rating</span>
                                </div>
                                <div class="w-1 h-1 rounded-full opacity-40" style="background:#fff;"></div>
                                <div class="flex items-center gap-2">
                                    <svg class="w-5 h-5" style="color:#06D6A0;" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                                    </svg>
                                    <span class="text-sm font-black tracking-wide" style="color:rgba(255,255,255,0.80);">100% Secure</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
        {{-- ============================================================= --}}


        {{-- ===================== BOTTOM HELPER TEXT ==================== --}}
        <div 
            x-show="shown"
            x-transition:enter="transition duration-700 delay-300 ease-out"
            x-transition:enter-start="opacity-0 translate-y-4"
            x-transition:enter-end="opacity-100 translate-y-0"
            class="text-center mt-10"
        >
            <p class="text-gray-500 text-sm font-medium">
                Have questions?
                <a href="{{ route('faq') }}" 
                   class="font-black underline decoration-2 transition-colors"
                   style="color:#EF476F; text-decoration-color:#FFD166;">
                    Check the FAQ
                </a>
                or
                <a href="mailto:support@animaunity.com" 
                   class="font-black underline decoration-2 transition-colors"
                   style="color:#EF476F; text-decoration-color:#FFD166;">
                    contact us
                </a>
            </p>
        </div>
        {{-- ============================================================= --}}

    </div>
</section>
