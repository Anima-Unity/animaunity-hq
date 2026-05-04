<div class="relative pb-24">
    {{-- Inline Styles for local animations --}}
    <style>
        @keyframes pop {
            0% { transform: scale(0.95); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        .animate-pop { animation: pop 0.5s ease-out forwards; }
        
        @keyframes wiggle {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
        }
        .animate-wiggle { animation: wiggle 3s ease-in-out infinite; }
    </style>

    {{-- ===================== 1. HERO SECTION ===================== --}}
    <div class="relative bg-[#FFD166] border-b-[6px] border-[#1A1A2E] overflow-hidden">
        {{-- Dot Grid Pattern --}}
        <div class="absolute inset-0 opacity-[0.15]" style="background-image: radial-gradient(#1A1A2E 2px, transparent 2px); background-size: 30px 30px;"></div>
        
        <div class="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 text-center z-10">
            
            {{-- Floating Emojis --}}
            <div class="absolute top-10 left-10 text-4xl animate-wiggle hidden md:block">🩺</div>
            <div class="absolute bottom-10 right-10 text-5xl animate-wiggle hidden md:block" style="animation-delay: 1s;">🐈</div>

            {{-- Sticker Badge --}}
            <div class="inline-flex items-center gap-2 bg-[#06D6A0] border-[3px] border-[#1A1A2E] text-[#1A1A2E] px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest mb-8 shadow-[4px_4px_0px_#1A1A2E] rotate-2">
                <span>🌟 Professional Medical Team</span>
            </div>

            {{-- Main Title --}}
            <h1 class="text-4xl md:text-6xl font-black text-[#1A1A2E] mb-6 tracking-tighter uppercase leading-[0.9]">
                Find Trusted & Verified <br>
                <span class="text-[#EF476F] bg-white px-2 border-[4px] border-[#1A1A2E] inline-block -rotate-1 shadow-[6px_6px_0px_#1A1A2E] mt-2">Veterinarians.</span>
            </h1>
            <p class="text-sm font-bold text-[#1A1A2E] max-w-2xl mx-auto leading-relaxed uppercase tracking-widest border-b-[4px] border-dashed border-[#1A1A2E]/20 pb-6">
                Kami menghubungkanmu dengan dokter hewan berpengalaman untuk memastikan kesehatan peliharaanmu selalu terjaga. 🐾
            </p>

            {{-- Stats Bar (Sticker Cards) --}}
            <div class="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div class="bg-white p-6 rounded-2xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#EF476F] hover:-translate-y-1 hover:shadow-[10px_10px_0px_#EF476F] transition-all rotate-1 group">
                    <div class="text-4xl font-black text-[#1A1A2E]">{{ $doctors->total() }}+</div>
                    <div class="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-2 group-hover:text-[#EF476F] transition-colors">Expert Doctors 👨‍⚕️</div>
                </div>
                <div class="bg-[#118AB2] p-6 rounded-2xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] hover:-translate-y-1 hover:shadow-[10px_10px_0px_#1A1A2E] transition-all -rotate-1 group">
                    <div class="text-4xl font-black text-white">24/7</div>
                    <div class="text-[10px] font-black text-white/80 uppercase tracking-widest mt-2 group-hover:text-white transition-colors">Available Service ⏰</div>
                </div>
                <div class="bg-white p-6 rounded-2xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#06D6A0] hover:-translate-y-1 hover:shadow-[10px_10px_0px_#06D6A0] transition-all rotate-2 group">
                    <div class="text-4xl font-black text-[#1A1A2E]">100%</div>
                    <div class="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-2 group-hover:text-[#06D6A0] transition-colors">Verified ✅</div>
                </div>
            </div>
        </div>
    </div>

    {{-- ===================== 2. MAIN CONTENT ===================== --}}
    <div class="py-16">
        <div class="max-w-7xl mx-auto px-6 lg:px-8">
            
            {{-- Filter/Search Section (Solid Dashboard Style) --}}
            <div class="mb-12 bg-white rounded-[1.5rem] border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] p-4 sm:p-6">
                <div class="flex flex-col md:flex-row gap-4 items-center justify-between">
                    {{-- Search Input --}}
                    <div class="flex items-center gap-3 w-full md:w-auto bg-[#F9FAFB] px-4 py-3 rounded-xl border-[3px] border-[#1A1A2E] focus-within:bg-[#F0F9FF] focus-within:-translate-y-1 focus-within:shadow-[4px_4px_0px_#1A1A2E] transition-all">
                        <span class="text-xl">🔍</span>
                        <input type="text" placeholder="CARI NAMA DOKTER..." 
                            class="w-full md:w-80 border-none focus:ring-0 text-[#1A1A2E] font-black placeholder-gray-400 text-xs uppercase tracking-widest bg-transparent p-0"
                        >
                    </div>
                    
                    {{-- Sort Select --}}
                    <div class="flex items-center gap-3 w-full md:w-auto justify-end">
                        <span class="text-[10px] text-[#1A1A2E] font-black uppercase tracking-widest whitespace-nowrap bg-[#FFD166] px-2 py-1 border-[2px] border-[#1A1A2E] rotate-2">Sort by:</span>
                        <select class="text-xs uppercase font-black tracking-widest border-[3px] border-[#1A1A2E] rounded-xl focus:ring-0 focus:border-[#1A1A2E] bg-white text-[#1A1A2E] cursor-pointer shadow-[4px_4px_0px_#1A1A2E] py-3 px-4 hover:-translate-y-1 transition-transform">
                            <option>Most Popular</option>
                            <option>Name A-Z</option>
                            <option>Specialization</option>
                        </select>
                    </div>
                </div>
            </div>

            {{-- ===================== 3. DOCTORS GRID ===================== --}}
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                @forelse ($doctors as $doctor)
                    @php
                        $userName = $doctor->user?->name ?? 'Doctor';
                        $userPhoto = $doctor->user?->profile_photo_url ?? 'https://ui-avatars.com/api/?name=Dr&background=EF476F&color=fff';
                    @endphp

                    <div class="group bg-white rounded-[2rem] shadow-[8px_8px_0px_#1A1A2E] border-[4px] border-[#1A1A2E] overflow-hidden hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#1A1A2E] transition-all duration-300 flex flex-col h-full relative outline-none">
                        
                        {{-- Card Header Pattern --}}
                        <div class="h-28 bg-[#118AB2] border-b-[4px] border-[#1A1A2E] relative" style="background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px);">
                            <div class="absolute top-4 right-4">
                                <span class="inline-flex items-center gap-1 bg-[#06D6A0] text-[#1A1A2E] text-[9px] font-black px-3 py-1.5 rounded-xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] uppercase tracking-widest rotate-3 group-hover:rotate-6 transition-transform">
                                    ✅ Verified
                                </span>
                            </div>
                        </div>

                        {{-- Content Body --}}
                        <div class="px-6 relative flex-1 flex flex-col">
                            {{-- Avatar Sticker --}}
                            <div class="-mt-14 mb-4 relative inline-block self-start">
                                <div class="relative bg-white rounded-2xl p-1 border-[4px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] group-hover:scale-105 transition-transform z-10">
                                    <img class="w-24 h-24 rounded-xl object-cover bg-gray-100" 
                                         src="{{ $userPhoto }}" 
                                         alt="{{ $userName }}">
                                </div>
                                {{-- Online Dot --}}
                                <span class="absolute bottom-1 right-1 block h-6 w-6 rounded-full bg-[#06D6A0] border-[3px] border-[#1A1A2E] z-20" title="Available"></span>
                            </div>

                            {{-- Text Info --}}
                            <div class="mb-4">
                                <h2 class="text-2xl font-black text-[#1A1A2E] group-hover:text-[#EF476F] transition-colors truncate uppercase tracking-tighter">
                                    {{ $userName }}
                                </h2>
                                <p class="text-[10px] font-black text-[#118AB2] mb-3 uppercase tracking-[0.2em]">
                                    {{ $doctor->specialization ?? 'General Veterinarian' }}
                                </p>
                                
                                @if($doctor->bio)
                                    <p class="text-sm font-bold text-gray-600 leading-relaxed line-clamp-2 mb-4">
                                        {{ $doctor->bio }}
                                    </p>
                                @endif
                            </div>

                            {{-- Info Pills --}}
                            <div class="flex flex-wrap gap-2 mb-6 mt-auto">
                                <span class="inline-flex items-center px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest bg-[#F0F9FF] text-[#1A1A2E] border-[2px] border-[#1A1A2E] shadow-[2px_2px_0px_#118AB2] -rotate-1">
                                    🗓️ Available Today
                                </span>
                                <span class="inline-flex items-center px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest bg-gray-100 text-[#1A1A2E] border-[2px] border-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] rotate-1">
                                    🏥 Partner Clinic
                                </span>
                            </div>
                        </div>

                        {{-- Action Footer --}}
                        <div class="px-6 pb-6 pt-4 border-t-[4px] border-dashed border-[#1A1A2E]/20">
                            <a href="{{ route('vet.show', $doctor) }}" 
                               class="flex items-center justify-center w-full bg-[#FFD166] border-[4px] border-[#1A1A2E] text-[#1A1A2E] font-black text-sm uppercase tracking-widest py-3 rounded-xl transition-all duration-200 shadow-[6px_6px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none hover:bg-[#EF476F] hover:text-white group/btn">
                                View Profile <span class="ml-2 group-hover/btn:translate-x-1 transition-transform">👀</span>
                            </a>
                        </div>
                    </div>
                @empty
                    {{-- Empty State (Poster Style) --}}
                    <div class="col-span-full">
                        <div class="bg-white rounded-[3rem] shadow-[12px_12px_0px_#1A1A2E] border-[6px] border-[#1A1A2E] border-dashed p-16 text-center rotate-1">
                            <div class="w-24 h-24 bg-[#FFF5F4] rounded-3xl border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#EF476F] flex items-center justify-center mx-auto mb-6 text-[#1A1A2E] -rotate-6 animate-wiggle">
                                <span class="text-5xl">🥼</span>
                            </div>
                            <h3 class="text-3xl font-black text-[#1A1A2E] mb-2 uppercase tracking-tighter">No Doctors Yet!</h3>
                            <p class="text-sm font-bold text-gray-500 max-w-md mx-auto uppercase tracking-widest">
                                Saat ini belum ada data dokter yang tersedia untuk ditampilkan.
                            </p>
                        </div>
                    </div>
                @endforelse
            </div>
            
            {{-- Pagination --}}
            @if($doctors->hasPages())
                <div class="mt-16 bg-white p-4 rounded-2xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E]">
                    {{ $doctors->links() }}
                </div>
            @endif

            {{-- ===================== 4. BOTTOM CTA (Guest Only) ===================== --}}
            @guest
            <div class="mt-20 bg-[#EF476F] border-[6px] border-[#1A1A2E] rounded-[3rem] shadow-[15px_15px_0px_#1A1A2E] overflow-hidden relative rotate-1 hover:rotate-0 transition-transform">
                
                {{-- Pattern Overlay --}}
                <div class="absolute inset-0 opacity-20 pointer-events-none" style="background-image: radial-gradient(#1A1A2E 3px, transparent 3px); background-size: 24px 24px;"></div>
                
                {{-- Tape Decoration --}}
                <div class="absolute -top-4 -left-4 w-32 h-10 bg-[#FFD166] border-[3px] border-[#1A1A2E] -rotate-12 z-10 hidden sm:block"></div>
                <div class="absolute -bottom-4 -right-4 w-32 h-10 bg-[#06D6A0] border-[3px] border-[#1A1A2E] -rotate-12 z-10 hidden sm:block"></div>

                <div class="relative px-8 py-16 text-center z-10">
                    <div class="text-6xl mb-6 animate-pop">🚨</div>
                    <h2 class="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter" style="-webkit-text-stroke: 2px #1A1A2E;">
                        Need Emergency <br class="hidden sm:block"> Consultation?
                    </h2>
                    <p class="text-white text-sm font-black uppercase tracking-widest mb-10 max-w-2xl mx-auto border-b-[4px] border-dashed border-[#1A1A2E]/30 pb-6">
                        Tim medis kami siap membantu 24/7. Jangan ragu untuk menghubungi kami jika peliharaanmu butuh pertolongan darurat.
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="#" class="inline-flex items-center justify-center bg-white text-[#1A1A2E] border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] font-black text-lg uppercase tracking-widest px-10 py-5 rounded-2xl hover:translate-x-1 hover:translate-y-1 hover:shadow-none hover:bg-[#FFD166] transition-all">
                            <span class="mr-3 text-2xl">📞</span> Contact Hotline
                        </a>
                    </div>
                </div>
            </div>
            @endguest

        </div>
    </div>
</div>
