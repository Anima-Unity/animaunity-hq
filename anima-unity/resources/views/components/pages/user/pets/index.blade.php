<x-app-layout>
    {{-- 3D Isometric Stack Style --}}
    <style>
        .perspective-container { perspective: 2000px; transform-style: preserve-3d; }
        .iso-card { 
            transform-style: preserve-3d; 
            will-change: transform; 
            transition: transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 600ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        /* Efek Sticker Outline */
        .sticker-border { outline: 4px solid white; outline-offset: -4px; }
        .card-dimmer { transition: opacity 600ms cubic-bezier(0.2, 0.8, 0.2, 1); }
        
        /* Animasi mengambang untuk elemen dekoratif */
        @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(5deg); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
    </style>

    {{-- HEADER SECTION --}}
    <x-slot name="header">
        <div class="relative py-4">
            {{-- Breadcrumb Gaya Kolase --}}
            <nav class="inline-flex items-center gap-3 px-6 py-2 bg-white border-[4px] border-[#1A1A2E] rounded-full shadow-[6px_6px_0px_#118AB2] -rotate-1">
                <a href="{{ route('home') }}" class="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-[#EF476F]">Home</a>
                <span class="text-[#1A1A2E] font-black">/</span>
                <span class="text-xs font-black uppercase tracking-widest text-[#EF476F]">My Squad</span>
            </nav>
        </div>
    </x-slot>

    {{-- MAIN CONTENT --}}
    <div class="relative min-h-screen py-8 font-sans overflow-hidden" style="background-color: #FFF8F0;">
        
        {{-- ===================== TACTILE DECORATION LAYER ===================== --}}
        <div class="absolute inset-0 pointer-events-none select-none z-0">
            {{-- Dot Grid --}}
            <div class="absolute inset-0 opacity-[0.12]" style="background-image: radial-gradient(#1A1A2E 1.5px, transparent 1.5px); background-size: 32px 32px;"></div>
            
            {{-- Matisse-Style Cutouts --}}
            <div class="absolute top-[10%] right-[10%] text-[#FFD166] opacity-30 animate-float">
                <svg width="120" height="120" viewBox="0 0 100 100"><path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="currentColor"/></svg>
            </div>
            <div class="absolute bottom-[20%] left-[5%] text-[#06D6A0] opacity-20 animate-float animation-delay-2000">
                <svg width="80" height="80" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="currentColor"/></svg>
            </div>
        </div>

        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 z-10">
            
            {{-- 1. BENTO DASHBOARD (Deeper Shadows & Tape Elements) --}}
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                {{-- Welcome Card with Tape Effect --}}
                <div class="md:col-span-2 relative bg-white border-[6px] border-[#1A1A2E] rounded-[2.5rem] p-8 shadow-[12px_12px_0px_#FFD166]">
                    {{-- Blue Tape Sticker --}}
                    <div class="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-10 bg-[#118AB2]/90 border-2 border-[#1A1A2E] shadow-sm rotate-1 flex items-center justify-center">
                        <span class="text-[9px] font-black text-white uppercase tracking-[0.3em]">Status: Active</span>
                    </div>

                    <div class="relative z-10">
                        <h3 class="text-5xl font-black text-gray-900 leading-none tracking-tighter uppercase">
                            Squad <br/> <span class="text-[#EF476F]">Pet HQ.</span>
                        </h3>
                        <p class="mt-4 text-sm font-black text-gray-400 uppercase tracking-widest leading-relaxed">
                            Memonitor <span class="text-gray-900 border-b-4 border-dashed border-[#06D6A0]">{{ $pets->count() }} nyawa lucu</span> yang butuh perhatianmu.
                        </p>
                    </div>
                </div>

                {{-- Quick Stats with "Post-it" Look --}}
                <div class="relative bg-[#FFD166] border-[6px] border-[#1A1A2E] rounded-[2.5rem] p-8 shadow-[12px_12px_0px_#1A1A2E] flex flex-col justify-between -rotate-1">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between border-b-4 border-[#1A1A2E] pb-4">
                            <span class="text-4xl">🐕</span>
                            <div class="text-right">
                                <span class="block text-4xl font-black text-gray-900">{{ $pets->count() }}</span>
                                <span class="text-[10px] font-black uppercase tracking-widest opacity-60">Total Pets</span>
                            </div>
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="text-4xl">💊</span>
                            <div class="text-right">
                                <span class="block text-4xl font-black text-gray-900">{{ $pets->sum(fn($pet) => $pet->medicalRecords?->count() ?? 0) }}</span>
                                <span class="text-[10px] font-black uppercase tracking-widest opacity-60">Records</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {{-- 2. 3D ISOMETRIC STACK (Styled as Stickers) --}}
            @if($pets->isNotEmpty())
                <div x-data="petStackLogic()" x-init="init()" class="relative py-12">
                    
                    {{-- Nav Dots as Circular Stickers --}}
                    <div class="hidden lg:flex justify-center items-center gap-6 mb-16">
                        @foreach($pets as $index => $pet)
                            <button @click="setActive({{ $index }})" 
                                    class="w-6 h-6 border-[3px] border-[#1A1A2E] transition-all duration-300 rounded-full"
                                    :class="activeCard === {{ $index }} ? 'bg-[#EF476F] scale-125 shadow-[4px_4px_0px_#1A1A2E]' : 'bg-white shadow-[2px_2px_0px_#1A1A2E] hover:scale-110'"></button>
                        @endforeach
                    </div>

                    <div class="relative flex items-center justify-center gap-12">
                        
                        {{-- Controls (Physical Buttons) --}}
                        <button @click="prev()" class="hidden lg:flex items-center justify-center w-20 h-20 bg-white rounded-3xl border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#1A1A2E] hover:bg-[#FFD166] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all z-50 group">
                            <svg class="w-8 h-8 transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="M15 19l-7-7 7-7"/></svg>
                        </button>

                        {{-- STACK --}}
                        <div class="flex-1 w-full max-w-[480px]">
                            <div class="perspective-container relative w-full h-[650px] mx-auto"
                                 @touchstart.passive="handleTouchStart" @touchend.passive="handleTouchEnd">
                                
                                @foreach($pets as $index => $pet)
                                    <div x-show="isCardVisible({{ $index }})" @click="setActive({{ $index }})"
                                        class="iso-card absolute inset-0 rounded-[3rem] border-[6px] border-[#1A1A2E] bg-white overflow-hidden sticker-border"
                                        :class="getStackClasses({{ $index }})" :style="getStackStyle({{ $index }})">
                                        
                                        {{-- Dimmer --}}
                                        <div class="card-dimmer absolute inset-0 bg-[#1A1A2E] pointer-events-none z-10" :style="'opacity: ' + getDimmerOpacity({{ $index }})"></div>

                                        <div class="relative h-full flex flex-col">
                                            {{-- Photo --}}
                                            <div class="relative h-72 bg-[#FFF8F0] border-b-[6px] border-[#1A1A2E] overflow-hidden">
                                                @if($pet->photo_url)
                                                    <img src="{{ $pet->photo_url }}" class="card-image object-cover w-full h-full grayscale-[0.2] contrast-[1.1]">
                                                @else
                                                    <div class="w-full h-full flex items-center justify-center text-8xl opacity-10">🐾</div>
                                                @endif
                                                
                                                {{-- Sticker Tags --}}
                                                <div class="absolute top-6 right-6">
                                                    <div class="bg-white border-[3px] border-[#1A1A2E] px-3 py-1 rounded-lg rotate-12 shadow-[4px_4px_0px_#1A1A2E] font-black uppercase text-xs">
                                                        {{ $pet->species }}
                                                    </div>
                                                </div>
                                            </div>

                                            {{-- Info --}}
                                            <div class="p-8 flex-1 flex flex-col">
                                                <div class="flex justify-between items-start mb-6">
                                                    <div class="space-y-1">
                                                        <h4 class="text-4xl font-black text-[#1A1A2E] uppercase tracking-tighter leading-none">{{ $pet->name }}</h4>
                                                        <p class="text-[11px] font-black text-[#118AB2] uppercase tracking-[0.2em]">{{ $pet->breed ?? 'The Great Mix' }}</p>
                                                    </div>
                                                    <span class="text-3xl">{{ $pet->gender === 'male' ? '♂️' : '♀️' }}</span>
                                                </div>

                                                <div class="grid grid-cols-2 gap-4 mb-8">
                                                    <div class="p-4 rounded-2xl border-[3px] border-[#1A1A2E] bg-[#F0F9FF] shadow-[4px_4px_0px_#118AB2]">
                                                        <p class="text-[9px] font-black uppercase opacity-40">Age</p>
                                                        <p class="text-lg font-black">{{ $pet->date_of_birth ? $pet->date_of_birth->diffForHumans(null, true) : '?' }}</p>
                                                    </div>
                                                    <div class="p-4 rounded-2xl border-[3px] border-[#1A1A2E] bg-[#FFF5F4] shadow-[4px_4px_0px_#EF476F]">
                                                        <p class="text-[9px] font-black uppercase opacity-40">Weight</p>
                                                        <p class="text-lg font-black">{{ $pet->weight ?? '0' }}<span class="text-xs">kg</span></p>
                                                    </div>
                                                </div>

                                                {{-- Action - Big Physical Button --}}
                                                <div class="mt-auto flex flex-col gap-4">
                                                    <a href="{{ route('pets.records.index', $pet->id) }}" 
                                                       class="w-full py-4 bg-[#1A1A2E] text-white text-center rounded-2xl font-black uppercase tracking-[0.2em] text-xs border-[3px] border-[#1A1A2E] shadow-[6px_6px_0px_#06D6A0] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                                                        🩺 View Medical Logs
                                                    </a>
                                                    
                                                    <div class="grid grid-cols-3 gap-3">
                                                        <a href="{{ route('pets.edit', $pet->id) }}" class="py-3 flex justify-center bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0px_#FFD166] active:shadow-none transition-all">📝</a>
                                                        <a href="{{ route('pets.idcard.show', $pet->id) }}" target="_blank" class="py-3 flex justify-center bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0px_#118AB2] active:shadow-none transition-all">🪪</a>
                                                        <button @click.stop="$dispatch('open-confirm-modal', { actionUrl: '{{ route('pets.destroy', $pet->id) }}', actionMethod: 'DELETE', title: 'Hapus?', content: 'Yakin mau hapus si {{ $pet->name }}?', confirmText: 'Hapus', confirmColor: 'red' })"
                                                                class="py-3 flex justify-center bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0px_#EF476F] active:shadow-none transition-all">🗑️</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                @endforeach
                            </div>
                        </div>

                        <button @click="next()" class="hidden lg:flex items-center justify-center w-20 h-20 bg-white rounded-3xl border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#1A1A2E] hover:bg-[#06D6A0] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all z-50 group">
                            <svg class="w-8 h-8 transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="M9 5l7 7-7 7"/></svg>
                        </button>
                    </div>
                </div>

                {{-- ADD SQUAD STICKER --}}
                <div class="mt-16 flex justify-center pb-20">
                    <a href="{{ route('pets.create') }}" class="group relative px-12 py-8 bg-white border-[5px] border-dashed border-gray-300 rounded-[3rem] hover:bg-[#FFF5F4] hover:border-[#EF476F] transition-all text-center">
                        <div class="w-20 h-20 bg-[#FFD166] border-[4px] border-[#1A1A2E] rounded-[2rem] flex items-center justify-center shadow-[6px_6px_0px_#1A1A2E] mx-auto mb-6 group-hover:rotate-12 transition-transform">
                            <span class="text-4xl">✨</span>
                        </div>
                        <h4 class="text-2xl font-black uppercase tracking-tighter">Add to Squad</h4>
                        <p class="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mt-2">Scale up your family</p>
                    </a>
                </div>
            @else
                {{-- EMPTY STATE GAYA POSTER --}}
                <div class="flex flex-col items-center justify-center py-24 text-center">
                    <div class="relative w-40 h-40 bg-white border-[6px] border-[#1A1A2E] rounded-[3rem] flex items-center justify-center shadow-[15px_15px_0px_#FFD166] mb-12 animate-bounce">
                        <span class="text-7xl">🏡</span>
                        <div class="absolute -top-4 -right-4 w-12 h-12 bg-[#EF476F] border-[3px] border-[#1A1A2E] rounded-full flex items-center justify-center text-white font-black text-xl">?</div>
                    </div>
                    <h3 class="text-5xl font-black uppercase tracking-tighter mb-4">No Squad detected!</h3>
                    <p class="text-lg font-bold text-gray-500 max-w-xs uppercase tracking-tight mb-10">
                        Markas ini masih kosong. Ayo ajak squad lo gabung!
                    </p>
                    <a href="{{ route('pets.create') }}" class="px-12 py-6 bg-[#1A1A2E] text-white font-black uppercase tracking-[0.2em] text-sm rounded-[2rem] shadow-[8px_8px_0px_#EF476F] hover:-translate-y-1 active:translate-y-0 transition-all">
                        Rekrut Member Baru 🚀
                    </a>
                </div>
            @endif
        </div>
    </div>

    {{-- Alpine Logic (Unchanged Fuctionality) --}}
    <script>
        function petStackLogic() {
            return {
                totalPets: {{ $pets->count() }},
                activeCard: 0,
                isMobile: window.innerWidth < 1024,
                autoRotationInterval: null,
                isTransitioning: false,
                
                init() { this.startAutoRotation(); this.checkMobile(); },
                checkMobile() { this.isMobile = window.innerWidth < 1024; },
                setActive(index) {
                    if (this.isTransitioning) return;
                    this.activeCard = index;
                    this.stopAutoRotation();
                    this.isTransitioning = true;
                    setTimeout(() => { this.isTransitioning = false; this.startAutoRotation(); }, 600);
                },
                next() {
                    if (this.isTransitioning) return;
                    this.activeCard = (this.activeCard + 1) % this.totalPets;
                    this.stopAutoRotation();
                    this.isTransitioning = true;
                    setTimeout(() => { this.isTransitioning = false; this.startAutoRotation(); }, 600);
                },
                prev() {
                    if (this.isTransitioning) return;
                    this.activeCard = (this.activeCard - 1 + this.totalPets) % this.totalPets;
                    this.stopAutoRotation();
                    this.isTransitioning = true;
                    setTimeout(() => { this.isTransitioning = false; this.startAutoRotation(); }, 600);
                },
                handleTouchStart(e) { this.touchStartX = e.changedTouches[0].screenX; this.stopAutoRotation(); },
                handleTouchEnd(e) {
                    this.touchEndX = e.changedTouches[0].screenX;
                    if (Math.abs(this.touchStartX - this.touchEndX) > 50) {
                        (this.touchStartX - this.touchEndX > 0) ? this.next() : this.prev();
                    }
                },
                startAutoRotation() {
                    if (this.autoRotationInterval) clearInterval(this.autoRotationInterval);
                    this.autoRotationInterval = setInterval(() => { if (!this.isTransitioning) this.next(); }, 5000);
                },
                stopAutoRotation() { if (this.autoRotationInterval) { clearInterval(this.autoRotationInterval); this.autoRotationInterval = null; } },
                isCardVisible(index) {
                    let relativeIndex = (index - this.activeCard + this.totalPets) % this.totalPets;
                    return relativeIndex < 3 || relativeIndex === this.totalPets - 1;
                },
                getStackClasses(index) {
                    let relativeIndex = (index - this.activeCard + this.totalPets) % this.totalPets;
                    if (relativeIndex === 0) return 'z-40';
                    if (relativeIndex === 1) return 'z-30 pointer-events-none';
                    if (relativeIndex === 2) return 'z-20 pointer-events-none';
                    return 'z-10 opacity-0 pointer-events-none';
                },
                getDimmerOpacity(index) {
                    let relativeIndex = (index - this.activeCard + this.totalPets) % this.totalPets;
                    return relativeIndex === 0 ? 0 : (relativeIndex === 1 ? 0.2 : 0.4);
                },
                getStackStyle(index) {
                    let relativeIndex = (index - this.activeCard + this.totalPets) % this.totalPets;
                    const xOffset = this.isMobile ? 15 : 40;
                    const yOffset = this.isMobile ? 30 : 0;
                    const scaleStep = this.isMobile ? 0.08 : 0.12;
                    const depthZ = this.isMobile ? -80 : -120;
                    if (relativeIndex === 0) return 'transform: translate3d(0, 0, 0) scale(1) rotate(0deg); transition: transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1);';
                    else if (relativeIndex === 1) return `transform: translate3d(${xOffset}px, ${yOffset}px, ${depthZ}px) scale(${1 - scaleStep}) rotate(2deg); transition: transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1);`;
                    else if (relativeIndex === 2) return `transform: translate3d(${xOffset * 2}px, ${yOffset * 2}px, ${depthZ * 2}px) scale(${1 - (scaleStep * 2)}) rotate(4deg); transition: transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1);`;
                    return 'transform: translate3d(100px, 0px, -300px) scale(0.8); transition: none;';
                }
            }
        }
    </script>
</x-app-layout>
