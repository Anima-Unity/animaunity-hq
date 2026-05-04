<x-guest-layout>
    {{-- Custom Styles for Neo-Brutalism --}}
    <style>
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #FFF8F0; }
        .custom-scrollbar::-webkit-scrollbar-thumb { 
            background-color: #1A1A2E; 
            border: 2px solid #FFF8F0;
            border-radius: 10px; 
        }
        
        /* Animasi mengambang untuk sticker */
        @keyframes wiggle {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
        }
        .animate-wiggle { animation: wiggle 3s ease-in-out infinite; }
    </style>

    <div class="min-h-screen bg-[#FFF8F0] font-sans overflow-x-hidden">
        
        {{-- ===================== 1. HERO SECTION & SEARCH ===================== --}}
        <div class="relative bg-[#FFD166] border-b-[6px] border-[#1A1A2E] overflow-hidden z-10">
            {{-- Dot Grid Pattern --}}
            <div class="absolute inset-0 opacity-[0.15]" style="background-image: radial-gradient(#1A1A2E 2px, transparent 2px); background-size: 30px 30px;"></div>
            
            <div class="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-24 text-center">
                
                {{-- Floating Badges/Stickers --}}
                <div class="absolute top-10 left-10 md:left-20 text-4xl animate-wiggle hidden sm:block">🐾</div>
                <div class="absolute bottom-20 right-10 md:right-20 text-5xl animate-wiggle hidden sm:block" style="animation-delay: 1s;">🏡</div>

                <span class="inline-flex items-center gap-2 py-2 px-5 bg-white border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] rounded-full text-[10px] font-black uppercase tracking-widest text-[#1A1A2E] mb-8 rotate-1">
                    🌟 Trusted Partners
                </span>
                
                <h1 class="text-5xl md:text-6xl font-black text-[#1A1A2E] tracking-tighter mb-6 uppercase leading-[0.9]">
                    Find the <span class="text-[#EF476F] bg-white px-2 border-[4px] border-[#1A1A2E] inline-block -rotate-2 shadow-[6px_6px_0px_#1A1A2E]">Best Shelter</span><br class="hidden md:block" />
                    For Your Companion.
                </h1>
                
                <p class="text-sm font-black text-[#1A1A2E] uppercase tracking-widest max-w-2xl mx-auto mb-10 leading-relaxed border-b-4 border-dashed border-[#1A1A2E]/20 pb-4">
                    Eksplorasi profil shelter yang telah diverifikasi. Transparan, aman, dan berdedikasi penuh untuk kesejahteraan hewan peliharaan.
                </p>

                {{-- Search Bar --}}
                <div class="max-w-2xl mx-auto relative group z-20">
                    <form action="{{ route('shelters.index') }}" method="GET" class="flex flex-col sm:flex-row items-center gap-3">
                        <div class="relative flex-1 w-full flex items-center bg-white rounded-2xl p-2 border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] focus-within:translate-x-1 focus-within:translate-y-1 focus-within:shadow-[4px_4px_0px_#1A1A2E] transition-all">
                            <div class="pl-3 text-2xl">🔍</div>
                            <input type="text" name="search" 
                                   class="w-full border-none focus:ring-0 text-[#1A1A2E] font-bold placeholder-gray-400 h-12 ml-2 bg-transparent uppercase text-sm tracking-wide"
                                   placeholder="CARI NAMA SHELTER ATAU KOTA..." 
                                   value="{{ request('search') }}">
                        </div>
                        <button type="submit" class="w-full sm:w-auto bg-[#EF476F] text-white font-black uppercase tracking-widest px-8 py-5 rounded-2xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:bg-[#D83A5A] transition-all shrink-0">
                            Search 🚀
                        </button>
                    </form>
                </div>
            </div>
        </div>

        {{-- ===================== 2. SHELTER LIST GRID ===================== --}}
        <div class="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-0">
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                @forelse ($shelters as $shelter)
                    <a href="{{ route('shelters.show', $shelter) }}" class="group block h-full outline-none">
                        <div class="relative h-full bg-white rounded-[2rem] border-[4px] border-[#1A1A2E] shadow-[10px_10px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#1A1A2E] focus:translate-x-1 focus:translate-y-1 focus:shadow-[4px_4px_0px_#1A1A2E] transition-all duration-300 flex flex-col overflow-hidden">
                            
                            {{-- Card Header: Cover (Diganti pattern solid color agar sesuai Brutalist) --}}
                            <div class="h-32 bg-[#118AB2] border-b-[4px] border-[#1A1A2E] relative" style="background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px);">
                                {{-- Verified Badge Sticker --}}
                                <div class="absolute top-4 right-4 bg-[#06D6A0] border-[3px] border-[#1A1A2E] py-1 px-3 rounded-xl shadow-[4px_4px_0px_#1A1A2E] flex items-center gap-1.5 rotate-3 group-hover:rotate-6 transition-transform">
                                    <span class="text-xs">✅</span>
                                    <span class="text-[9px] font-black text-[#1A1A2E] uppercase tracking-widest">Verified</span>
                                </div>
                            </div>

                            {{-- Avatar & Stats --}}
                            <div class="px-6 -mt-12 mb-4 flex justify-between items-end relative z-10">
                                <div class="w-24 h-24 rounded-2xl bg-white border-[4px] border-[#1A1A2E] p-1 shadow-[4px_4px_0px_#1A1A2E] group-hover:scale-105 transition-transform bg-cover bg-center">
                                    {{-- Placeholder Logo (Brutalist style) --}}
                                    <div class="w-full h-full rounded-xl bg-[#FFF8F0] border-[2px] border-dashed border-[#1A1A2E] text-[#1A1A2E] flex items-center justify-center text-4xl font-black uppercase">
                                        {{ substr($shelter->name, 0, 1) }}
                                    </div>
                                </div>
                                
                                {{-- Mini Pet Stats Sticker --}}
                                <div class="mb-2">
                                    <span class="inline-flex items-center gap-1 px-3 py-1.5 bg-[#F0F9FF] border-[3px] border-[#1A1A2E] rounded-xl text-[10px] font-black text-[#1A1A2E] uppercase shadow-[4px_4px_0px_#1A1A2E] -rotate-2">
                                        🐕 {{ $shelter->adoptable_pets_count ?? '0' }} Animals
                                    </span>
                                </div>
                            </div>

                            {{-- Card Body --}}
                            <div class="px-6 pb-6 flex-1 flex flex-col">
                                <h3 class="text-2xl font-black text-[#1A1A2E] mb-3 uppercase tracking-tighter line-clamp-1 decoration-[#EF476F] group-hover:underline decoration-4 underline-offset-4">
                                    {{ $shelter->name }}
                                </h3>
                                
                                <div class="flex items-start gap-2 mb-4 min-h-[40px] bg-[#F9FAFB] p-2 rounded-xl border-[2px] border-[#1A1A2E]">
                                    <span class="text-base shrink-0">📍</span>
                                    <p class="text-xs font-bold text-[#1A1A2E] line-clamp-2 leading-snug uppercase">{{ $shelter->address }}</p>
                                </div>

                                <p class="text-sm font-bold text-gray-600 line-clamp-3 mb-6 flex-1 leading-relaxed">
                                    {{ $shelter->description ?? 'Shelter ini berdedikasi penuh untuk menyelamatkan dan merawat hewan terlantar dengan cinta dan kasih sayang. Mari bantu mereka menemukan rumah baru.' }}
                                </p>

                                {{-- Footer Action --}}
                                <div class="pt-4 border-t-[3px] border-dashed border-[#1A1A2E]/20 flex items-center justify-between">
                                    <div class="flex items-center gap-3">
                                        <div class="p-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[2px_2px_0px_#1A1A2E] hover:bg-[#06D6A0] transition-colors cursor-help group/icon">
                                            <span class="text-sm">📞</span>
                                        </div>
                                        <div class="p-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[2px_2px_0px_#1A1A2E] hover:bg-[#FFD166] transition-colors cursor-help group/icon">
                                            <span class="text-sm">✉️</span>
                                        </div>
                                    </div>
                                    
                                    <span class="text-[10px] font-black text-white bg-[#1A1A2E] px-4 py-2 rounded-xl border-[3px] border-[#1A1A2E] uppercase tracking-widest flex items-center gap-2 group-hover:bg-[#118AB2] transition-colors shadow-[4px_4px_0px_#EF476F]">
                                        View Profile 👀
                                    </span>
                                </div>
                            </div>
                        </div>
                    </a>
                @empty
                    {{-- EMPTY STATE (Sticker Style) --}}
                    <div class="col-span-full py-20 flex flex-col items-center justify-center text-center">
                        <div class="w-32 h-32 bg-white border-[6px] border-[#1A1A2E] rounded-[3rem] shadow-[12px_12px_0px_#1A1A2E] flex items-center justify-center mb-8 rotate-3 animate-wiggle">
                            <span class="text-6xl">🏚️</span>
                        </div>
                        <h3 class="text-4xl font-black text-[#1A1A2E] uppercase tracking-tighter">No Shelters Found!</h3>
                        <p class="text-sm font-bold text-gray-500 mt-4 max-w-sm uppercase tracking-wide">
                            Kami belum menemukan shelter yang cocok dengan pencarianmu. Coba kata kunci lain.
                        </p>
                        <a href="{{ route('shelters.index') }}" class="mt-8 px-8 py-4 bg-white border-[4px] border-[#1A1A2E] rounded-2xl text-[#1A1A2E] font-black uppercase tracking-widest shadow-[6px_6px_0px_#118AB2] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                            🔄 Reset Search
                        </a>
                    </div>
                @endforelse
            </div>

            {{-- PAGINATION WRAPPER --}}
            @if ($shelters->hasPages())
                <div class="mt-20 p-4 bg-white border-[4px] border-[#1A1A2E] rounded-2xl shadow-[8px_8px_0px_#1A1A2E]">
                    {{ $shelters->withQueryString()->links() }}
                </div>
            @endif

        </div>
    </div>
</x-guest-layout>
