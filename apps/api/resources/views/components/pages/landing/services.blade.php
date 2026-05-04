{{-- 
  REDESIGNED SERVICES SECTION
  Design System: Bold flat illustration, organic shapes, playful folk-art palette
  Palette: #EF476F (coral), #FFD166 (yellow), #118AB2 (teal), #06D6A0 (mint), #1A1A2E (dark)
  Background: #FFF8F0 (warm cream)
  Fungsionalitas: TIDAK BERUBAH
--}}

<section 
    id="services" 
    x-data="servicesLogic()" 
    x-init="initStack()"
    @resize.window.debounce.250ms="checkMobile()"
    class="relative py-24 lg:py-36 px-4 overflow-hidden"
    style="content-visibility: auto; contain-intrinsic-size: 800px; background-color: #FFF8F0;"
>

    {{-- ===================== DECORATIVE BACKGROUND ===================== --}}
    <div class="absolute inset-0 pointer-events-none select-none overflow-hidden">

        {{-- Dot grid --}}
        <div class="absolute inset-0" style="background-image: radial-gradient(circle, #EF476F 1.2px, transparent 1.2px); background-size: 28px 28px; opacity: 0.06;"></div>

        {{-- Teal organic blob — top left --}}
        <div class="absolute -top-16 -left-16 w-72 h-96 opacity-15"
             style="background: #118AB2; border-radius: 40% 60% 55% 45% / 50% 40% 60% 50%;"></div>

        {{-- Yellow blob — bottom right --}}
        <div class="absolute -bottom-20 -right-20 w-80 h-80 opacity-20"
             style="background: #FFD166; border-radius: 60% 40% 40% 60% / 55% 60% 40% 45%;"></div>

        {{-- Mint dot — mid --}}
        <div class="absolute top-[45%] left-[5%] w-6 h-6 rounded-full opacity-50" style="background:#06D6A0;"></div>
        <div class="absolute top-[50%] left-[8%] w-4 h-4 rounded-full opacity-40" style="background:#FFD166;"></div>

        {{-- Star accent top right --}}
        <div class="absolute top-16 right-[14%] animate-blob opacity-55" style="color: #FFD166;">
            <svg class="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
            </svg>
        </div>

        {{-- Star accent mid left --}}
        <div class="absolute top-[55%] left-[3%] animate-blob animation-delay-2000 opacity-40" style="color: #EF476F;">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
            </svg>
        </div>

        {{-- Dashed circle bottom right --}}
        <div class="absolute bottom-0 -right-20 w-72 h-72 rounded-full border-[3px] border-dashed translate-y-1/2 opacity-40 animate-[spin_25s_linear_infinite]"
             style="border-color: #06D6A0;"></div>

        {{-- Leaf shapes --}}
        <svg class="absolute top-[20%] left-[1%] w-14 h-14 opacity-20 rotate-[45deg]" viewBox="0 0 40 60" fill="#118AB2">
            <ellipse cx="20" cy="30" rx="11" ry="26"/>
        </svg>
        <svg class="absolute bottom-[15%] right-[3%] w-10 h-10 opacity-20 -rotate-[30deg]" viewBox="0 0 40 60" fill="#EF476F">
            <ellipse cx="20" cy="30" rx="10" ry="23"/>
        </svg>
    </div>
    {{-- ================================================================= --}}


    <div class="relative max-w-6xl mx-auto h-full">

        {{-- ===================== SECTION HEADER ========================= --}}
        <div class="relative z-20 text-center max-w-3xl mx-auto mb-16 lg:mb-28 space-y-6">

            {{-- Badge --}}
            <div class="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border-[2.5px] font-black text-xs tracking-[0.2em] uppercase"
                 style="background:#FFF8F0; border-color:#118AB2; color:#118AB2;">
                <span class="relative flex h-2.5 w-2.5">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style="background:#118AB2;"></span>
                    <span class="relative inline-flex rounded-full h-2.5 w-2.5" style="background:#118AB2;"></span>
                </span>
                Integrated Ecosystem
            </div>

            {{-- Headline --}}
            <h2 class="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 tracking-tight leading-[1.05]">
                Technology with a <br/>
                <span class="relative inline-block pb-4" style="color: #EF476F;">
                    Heartbeat
                    <svg class="absolute -bottom-1 left-0 w-full h-4" viewBox="0 0 100 10" preserveAspectRatio="none">
                        <path d="M0 5 C 20 0, 50 10, 80 5 L 100 5" stroke="#FFD166" stroke-width="5" stroke-linecap="round" fill="none"/>
                    </svg>
                </span>
            </h2>

            {{-- Subtext --}}
            <p class="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-medium">
                We're building a digital bridge that connects 
                <span class="text-gray-900 font-black underline decoration-[3px]" style="text-decoration-color:#06D6A0;">human empathy</span> 
                with the urgent needs of animals.
            </p>
        </div>
        {{-- ============================================================= --}}


        <div class="relative z-10">

            {{-- ===================== DOT NAV (desktop) ================== --}}
            <div class="hidden lg:flex justify-center items-center gap-4 mb-20">
                <template x-for="(service, index) in services" :key="index">
                    <button @click="setActive(index)"
                            class="group relative h-3 transition-all duration-500 ease-out rounded-full"
                            :class="activeCard === index ? 'w-16' : 'w-3 hover:opacity-70'"
                            :style="activeCard === index 
                                ? `background: ${service.colorHex};` 
                                : 'background: #D1D5DB;'">
                        <span x-show="activeCard === index"
                              class="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-black tracking-widest whitespace-nowrap uppercase"
                              style="color:#6B7280;"
                              x-text="service.title"></span>
                    </button>
                </template>
            </div>
            {{-- ============================================================= --}}


            {{-- ===================== CARD STACK ========================= --}}
            <div class="relative flex items-center justify-center gap-4 lg:gap-16">

                {{-- Prev Button --}}
                <button @click="prev()"
                        class="hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl border-[2.5px] font-black transition-all duration-300 hover:-translate-y-1 z-20"
                        style="background:#FFF8F0; border-color:#1A1A2E; color:#1A1A2E; box-shadow: 3px 3px 0px #FFD166;">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"/>
                    </svg>
                </button>

                {{-- Card Stack Container --}}
                <div class="flex-1 w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[520px]">
                    <div 
                        class="relative w-full h-[680px] lg:h-[780px] mx-auto perspective-2000"
                        style="transform-style: preserve-3d;"
                        @touchstart.passive="handleTouchStart"
                        @touchmove.passive="handleTouchMove"
                        @touchend.passive="handleTouchEnd"
                    >
                        <template x-for="(service, index) in services" :key="index">
                            <div 
                                x-show="isCardVisible(index)"
                                @click="setActive(index)"
                                class="absolute inset-0 overflow-hidden cursor-pointer"
                                :class="getStackClasses(index)"
                                :style="getStackStyle(index) + '; border-radius: 2.5rem; background: #FFF8F0; border: 3px solid #fff;'"
                                style="backface-visibility: hidden; will-change: transform; box-shadow: 6px 6px 0px rgba(0,0,0,0.12);"
                            >
                                {{-- Card corner blob --}}
                                <div class="absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-15"
                                     :style="`background: ${service.colorHex};`"></div>

                                {{-- Dot pattern inside card --}}
                                <div class="absolute inset-0 rounded-[2.5rem]"
                                     style="background-image: radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px); background-size: 20px 20px;"></div>

                                {{-- Dimmer overlay --}}
                                <div class="absolute inset-0 rounded-[2.5rem] bg-black pointer-events-none transition-opacity duration-500"
                                     :style="`opacity: ${getDimmerOpacity(index)}`"></div>

                                {{-- "Soon" ribbon --}}
                                <template x-if="service.isSoon">
                                    <div class="absolute top-8 -right-12 py-1.5 px-12 rotate-45 z-30 shadow-lg"
                                         style="background:#1A1A2E;">
                                        <span class="text-[10px] font-black tracking-[0.2em] text-white uppercase">Soon</span>
                                    </div>
                                </template>

                                {{-- Card Content --}}
                                <div class="relative h-full p-8 sm:p-10 lg:p-12 flex flex-col z-10">

                                    {{-- Card Header --}}
                                    <div class="flex items-start justify-between mb-8">
                                        <div class="space-y-3">
                                            {{-- Subtitle chip --}}
                                            <div class="inline-block px-3 py-1 rounded-full border-[2px] text-[10px] font-black tracking-widest uppercase"
                                                 :style="`border-color: ${service.colorHex}; color: ${service.colorHex}; background: #FFF8F0;`"
                                                 x-text="service.subtitle"></div>
                                            {{-- Title --}}
                                            <h3 class="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight"
                                                x-text="service.title"></h3>
                                        </div>
                                        {{-- Emoji --}}
                                        <div class="text-5xl lg:text-7xl filter drop-shadow-md" x-text="service.emoji"></div>
                                    </div>

                                    {{-- Description --}}
                                    <p class="text-gray-500 text-base leading-relaxed mb-8 font-medium" x-text="service.description"></p>

                                    {{-- Steps list --}}
                                    <div class="flex-grow rounded-[1.5rem] p-6 mb-8 overflow-y-auto border-[2px]"
                                         style="background: rgba(255,255,255,0.7); border-color: rgba(0,0,0,0.06);">
                                        <div class="space-y-6">
                                            <template x-for="(step, i) in service.steps" :key="i">
                                                <div class="relative flex items-start gap-5 group/step">
                                                    {{-- Connector line --}}
                                                    <div class="absolute left-[13px] top-8 bottom-[-28px] w-[2px] last:hidden"
                                                         style="background: rgba(0,0,0,0.08);"></div>
                                                    {{-- Step number dot --}}
                                                    <div class="relative z-10 flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white shadow-md"
                                                         :style="`background: ${service.colorHex};`">
                                                        <span x-text="i + 1"></span>
                                                    </div>
                                                    <div>
                                                        <h4 class="text-sm font-black text-gray-800" x-text="step.head"></h4>
                                                        <p class="text-xs text-gray-400 mt-1 font-medium" x-text="step.sub"></p>
                                                    </div>
                                                </div>
                                            </template>
                                        </div>
                                    </div>

                                    {{-- CTA Button — folk hard shadow style --}}
                                    <div class="mt-auto">
                                        <a :href="service.isSoon ? '#' : service.link"
                                           class="relative w-full group/btn overflow-hidden rounded-2xl p-5 flex items-center justify-between transition-all duration-300"
                                           :class="service.isSoon ? 'cursor-not-allowed' : 'hover:-translate-y-1'"
                                           :style="service.isSoon 
                                               ? 'background:#E5E7EB; box-shadow: none;' 
                                               : `background: ${service.colorHex}; box-shadow: 4px 4px 0px #1A1A2E;`">

                                            <div class="relative z-10 font-black tracking-widest text-sm uppercase"
                                                 :style="service.isSoon ? 'color:#9CA3AF;' : 'color:#fff;'"
                                                 x-text="service.cta"></div>

                                            <div class="relative z-10 w-10 h-10 rounded-xl flex items-center justify-center"
                                                 style="background: rgba(255,255,255,0.25);">
                                                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                                                </svg>
                                            </div>
                                        </a>
                                    </div>

                                </div>
                            </div>
                        </template>
                    </div>

                    {{-- Swipe hint --}}
                    <div class="mt-12 flex flex-col items-center gap-3">
                        <div class="flex items-center gap-2 animate-bounce" style="color:#EF476F;">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"/>
                            </svg>
                        </div>
                    </div>
                </div>

                {{-- Next Button --}}
                <button @click="next()"
                        class="hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl border-[2.5px] font-black transition-all duration-300 hover:-translate-y-1 z-20"
                        style="background:#FFF8F0; border-color:#1A1A2E; color:#1A1A2E; box-shadow: 3px 3px 0px #FFD166;">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/>
                    </svg>
                </button>

            </div>
            {{-- ============================================================= --}}

        </div>
    </div>
</section>

<style>
    .perspective-2000 { 
        perspective: 2000px;
        transform: translateZ(0); 
    }
</style>

<script>
    function servicesLogic() {
        return {
            activeCard: 0,
            isMobile: window.innerWidth < 1024,
            autoRotationInterval: null,
            touchStartX: 0,
            touchEndX: 0,
            isTransitioning: false,
            
            services: [
                {
                    title: 'Rescue Signal',
                    subtitle: 'Emergency Response',
                    description: 'Instant emergency reporting that connects you straight to the nearest rescue team in seconds. AI-verified for speed.',
                    emoji: '🚨',
                    steps: [
                        { head: 'Instant Geo-Tagging', sub: 'Precise GPS location sent automatically.' },
                        { head: 'AI Triage System', sub: 'Smart algorithm evaluates urgency based on photos.' },
                        { head: 'Smart Dispatch', sub: 'Nearest team gets notified with case briefing.' }
                    ],
                    link: '#',
                    cta: 'Report Emergency',
                    bgClass: 'bg-coral-500',
                    colorHex: '#EF476F',
                    isSoon: false
                },
                {
                    title: 'Transparent Fund',
                    subtitle: 'Impact Donation',
                    description: 'Donations you can actually track. See exactly where your money goes — from surgeries to recovery.',
                    emoji: '💎',
                    steps: [
                        { head: 'Choose Your Impact', sub: 'Pick a specific case: surgery, food, or shelter.' },
                        { head: 'Secure Payment', sub: 'QRIS and bank-level encryption.' },
                        { head: 'Track Every Rupiah', sub: 'Real-time progress photos and receipts.' }
                    ],
                    link: '#',
                    cta: 'Start Donating',
                    bgClass: 'bg-pastel-blue-500',
                    colorHex: '#118AB2',
                    isSoon: false
                },
                {
                    title: 'Digital Clinic',
                    subtitle: 'Telemedicine Vet',
                    description: 'Pro vet consultations without leaving home. HD video calls and digital prescriptions.',
                    emoji: '🩺',
                    steps: [
                        { head: 'Smart Vet Matching', sub: 'AI matches symptoms to specialists.' },
                        { head: 'HD Consultation', sub: 'Video sessions with medical records.' },
                        { head: 'Digital RX', sub: 'Prescription sent to partner pharmacies.' }
                    ],
                    link: '#',
                    cta: 'Book Now',
                    bgClass: 'bg-pastel-pink-500',
                    colorHex: '#06D6A0',
                    isSoon: false
                }
            ],
            
            initStack() {
                this.startAutoRotation();
                this.checkMobile();
            },
            
            checkMobile() {
                this.isMobile = window.innerWidth < 1024;
            },
            
            setActive(index) {
                if (this.isTransitioning) return;
                this.activeCard = index;
                this.stopAutoRotation();
                this.isTransitioning = true;
                setTimeout(() => { this.isTransitioning = false; }, 600);
            },
            
            next() {
                if (this.isTransitioning) return;
                this.activeCard = (this.activeCard + 1) % this.services.length;
                this.isTransitioning = true;
                setTimeout(() => { this.isTransitioning = false; }, 600);
            },
            
            prev() {
                if (this.isTransitioning) return;
                this.activeCard = (this.activeCard - 1 + this.services.length) % this.services.length;
                this.isTransitioning = true;
                setTimeout(() => { this.isTransitioning = false; }, 600);
            },

            handleTouchStart(e) { this.touchStartX = e.changedTouches[0].screenX; this.stopAutoRotation(); },
            handleTouchMove(e) { }, 
            handleTouchEnd(e) {
                this.touchEndX = e.changedTouches[0].screenX;
                if (Math.abs(this.touchStartX - this.touchEndX) > 50) {
                    (this.touchStartX - this.touchEndX > 0) ? this.next() : this.prev();
                }
                setTimeout(() => { this.startAutoRotation(); }, 1000);
            },
            
            startAutoRotation() {
                if (this.autoRotationInterval) clearInterval(this.autoRotationInterval);
                this.autoRotationInterval = setInterval(() => {
                    if (!this.isTransitioning) this.next();
                }, 8000);
            },
            
            stopAutoRotation() {
                if (this.autoRotationInterval) { clearInterval(this.autoRotationInterval); this.autoRotationInterval = null; }
            },

            isCardVisible(index) {
                let relativeIndex = (index - this.activeCard + this.services.length) % this.services.length;
                return relativeIndex < 3 || relativeIndex === this.services.length - 1;
            },
            
            getStackClasses(index) {
                let relativeIndex = (index - this.activeCard + this.services.length) % this.services.length;
                if (relativeIndex === 0) return 'z-30';
                if (relativeIndex === 1) return 'z-20 pointer-events-none select-none';
                if (relativeIndex === 2) return 'z-10 pointer-events-none select-none';
                return 'z-0 opacity-0 pointer-events-none';
            },
            
            getDimmerOpacity(index) {
                let relativeIndex = (index - this.activeCard + this.services.length) % this.services.length;
                return relativeIndex === 0 ? 0 : relativeIndex === 1 ? 0.05 : 0.1;
            },
            
            getStackStyle(index) {
                let relativeIndex = (index - this.activeCard + this.services.length) % this.services.length;
                const xOffset = this.isMobile ? 20 : 60;
                const yOffset = this.isMobile ? 35 : 0; 
                const scaleStep = this.isMobile ? 0.06 : 0.08;
                const rotation = 3;
                const depthZ = this.isMobile ? -80 : -100;

                if (relativeIndex === 0) {
                    return 'transform: translate3d(0, 0, 0) scale(1) rotate(0deg); transition: transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1);';
                } else if (relativeIndex === 1) {
                    return `transform: translate3d(${xOffset}px, ${yOffset}px, ${depthZ}px) scale(${1 - scaleStep}) rotate(${rotation}deg); transition: transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1);`;
                } else if (relativeIndex === 2) {
                    return `transform: translate3d(${xOffset * 2}px, ${yOffset * 2}px, ${depthZ * 2}px) scale(${1 - (scaleStep * 2)}) rotate(${rotation * 2}deg); transition: transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1);`;
                } else {
                    return 'transform: translate3d(100px, 0px, -300px) scale(0.8); transition: none;';
                }
            }
        }
    }
</script>
