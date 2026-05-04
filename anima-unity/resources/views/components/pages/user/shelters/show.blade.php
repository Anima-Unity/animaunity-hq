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

        /* Animasi stiker mengambang */
        @keyframes float-rotate {
            0%, 100% { transform: translateY(0) rotate(-2deg); }
            50% { transform: translateY(-5px) rotate(2deg); }
        }
        .animate-float-rotate { animation: float-rotate 4s ease-in-out infinite; }
    </style>

    {{-- PERBAIKAN: Tambahkan pt-20 (mobile) dan pt-24 (desktop) agar tidak ketutupan navbar global --}}
    <div class="min-h-screen bg-[#FFF8F0] font-sans selection:bg-[#EF476F] selection:text-white pt-20 lg:pt-24">
        
        {{-- ===================== 1. TOP NAVIGATION (LOKAL) ===================== --}}
        {{-- PERBAIKAN: Hilangkan 'sticky top-0' ganti jadi 'relative' --}}
        <div class="relative bg-[#FFD166] border-b-[6px] border-[#1A1A2E]">
            <div class="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div class="flex items-center justify-between h-20">
                    <a href="{{ route('shelters.index') }}" 
                       class="inline-flex items-center gap-2 px-4 py-2 bg-white border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] text-xs font-black text-[#1A1A2E] uppercase tracking-widest hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:bg-[#F0F9FF] transition-all rounded-xl">
                        <span class="text-lg">⬅️</span> Back
                    </a>
                    <div class="px-4 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0px_#118AB2] rotate-1 hidden sm:block">
                        <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-[0.2em]">Shelter Profile 🏢</span>
                    </div>
                </div>
            </div>
            {{-- Dot Grid Pattern Background for Nav --}}
            <div class="absolute inset-0 opacity-[0.1] pointer-events-none z-0" style="background-image: radial-gradient(#1A1A2E 2px, transparent 2px); background-size: 20px 20px;"></div>
        </div>

        <div class="max-w-7xl mx-auto px-6 lg:px-8 py-12">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                
                {{-- ===================== 2. LEFT SIDEBAR: SHELTER INFO ===================== --}}
                <div class="lg:col-span-4">
                    {{-- top-32 sudah aman karena navbar global + padding sudah lewat --}}
                    <div class="lg:sticky lg:top-32 space-y-8">
                        
                        {{-- Profile Card (Sticker Style) --}}
                        <div class="bg-white border-[4px] border-[#1A1A2E] rounded-[2rem] p-8 shadow-[12px_12px_0px_#1A1A2E] relative text-center lg:text-left">
                            
                            {{-- Decorative Tape --}}
                            <div class="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-[#EF476F] border-[3px] border-[#1A1A2E] rotate-2 z-10 hidden lg:block"></div>

                            <div class="inline-block relative mb-8">
                                <div class="w-32 h-32 bg-[#FFD166] border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#1A1A2E] text-[#1A1A2E] rounded-2xl flex items-center justify-center text-6xl font-black uppercase mx-auto animate-float-rotate relative z-0 bg-cover bg-center">
                                    {{ substr($shelter->name, 0, 1) }}
                                </div>
                                {{-- Verified Badge --}}
                                <div class="absolute -bottom-4 -right-4 bg-[#06D6A0] px-3 py-1.5 border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0px_#1A1A2E] rotate-6 z-10 flex items-center gap-1">
                                    <span class="text-sm">✅</span>
                                    <span class="text-[9px] font-black uppercase tracking-wider">Verified</span>
                                </div>
                            </div>

                            <h1 class="text-3xl font-black text-[#1A1A2E] leading-none mb-4 uppercase tracking-tighter">
                                {{ $shelter->name }}
                            </h1>
                            
                            <p class="text-sm font-bold text-gray-600 leading-relaxed uppercase mb-8 border-b-[4px] border-dashed border-[#1A1A2E]/20 pb-6">
                                {{ $shelter->description }}
                            </p>

                            {{-- Quick Actions (Solid Buttons) --}}
                            <div class="space-y-4">
                                <a href="https://wa.me/{{ preg_replace('/^0/', '62', preg_replace('/[^0-9]/', '', $shelter->phone_number)) }}" target="_blank"
                                   class="flex items-center justify-center w-full py-4 bg-[#06D6A0] text-[#1A1A2E] border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none rounded-2xl font-black text-sm uppercase tracking-widest transition-all">
                                    <span class="text-xl mr-2">💬</span> Chat WhatsApp
                                </a>
                                
                                <div class="grid grid-cols-2 gap-4">
                                    <a href="mailto:{{ $shelter->email }}" 
                                       class="flex items-center justify-center py-4 bg-white border-[4px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:bg-[#F0F9FF] hover:translate-x-1 hover:translate-y-1 hover:shadow-none text-[#1A1A2E] rounded-2xl font-black text-xs uppercase tracking-widest transition-all">
                                        <span class="text-lg mr-2">✉️</span> Email
                                    </a>
                                    @if($shelter->website)
                                    <a href="{{ $shelter->website }}" target="_blank"
                                       class="flex items-center justify-center py-4 bg-white border-[4px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:bg-[#FFF5F4] hover:translate-x-1 hover:translate-y-1 hover:shadow-none text-[#1A1A2E] rounded-2xl font-black text-xs uppercase tracking-widest transition-all">
                                        <span class="text-lg mr-2">🌐</span> Website
                                    </a>
                                    @endif
                                </div>
                            </div>
                        </div>

                        {{-- Location Details --}}
                        <div class="bg-[#F9FAFB] border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#118AB2] rounded-[1.5rem] p-6 -rotate-1">
                            <h4 class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-[0.2em] mb-4 bg-[#FFD166] inline-block px-2 py-1 border-[2px] border-[#1A1A2E]">📍 Shelter Location</h4>
                            <p class="text-sm font-bold text-[#1A1A2E] leading-relaxed uppercase">
                                {{ $shelter->address }}
                            </p>
                        </div>
                    </div>
                </div>

                {{-- ===================== 3. RIGHT CONTENT: PETS GALLERY ===================== --}}
                <div class="lg:col-span-8">
                    
                    {{-- Section Header --}}
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
                        <h2 class="text-3xl font-black text-[#1A1A2E] uppercase tracking-tighter flex items-center gap-4">
                            Available Pets
                            <span class="px-4 py-2 bg-[#EF476F] border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] text-white rounded-xl text-lg font-black rotate-3">
                                {{ $pets->total() }}
                            </span>
                        </h2>
                        
                        {{-- Simple Filter (Pill Stickers) --}}
                        <div class="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                            <button class="px-5 py-2 bg-[#1A1A2E] border-[3px] border-[#1A1A2E] rounded-xl text-xs font-black uppercase text-[#FFD166] tracking-widest shrink-0 shadow-[4px_4px_0px_#EF476F]">All</button>
                            <button class="px-5 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl text-xs font-black uppercase text-[#1A1A2E] tracking-widest shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all shrink-0">Cats 🐱</button>
                            <button class="px-5 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl text-xs font-black uppercase text-[#1A1A2E] tracking-widest shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all shrink-0">Dogs 🐶</button>
                        </div>
                    </div>

                    {{-- Grid Gallery --}}
                    @if($pets->count() > 0)
                        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                            @foreach($pets as $pet)
                                <a href="{{ route('pets.show.public', $pet) }}" class="group block outline-none">
                                    <div class="bg-white rounded-[2rem] border-[4px] border-[#1A1A2E] overflow-hidden shadow-[8px_8px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#1A1A2E] focus:translate-x-1 focus:translate-y-1 focus:shadow-[4px_4px_0px_#1A1A2E] transition-all duration-300 flex flex-col h-full relative">
                                        
                                        {{-- Image Box --}}
                                        <div class="aspect-[4/5] relative bg-[#FFF8F0] border-b-[4px] border-[#1A1A2E]">
                                            @if($pet->photo_path)
                                                <img src="{{ asset('storage/' . $pet->photo_path) }}" 
                                                     alt="{{ $pet->name }}" 
                                                     class="w-full h-full object-cover grayscale-[0.1] contrast-[1.1] group-hover:grayscale-0 transition-all duration-500">
                                            @else
                                                <div class="w-full h-full flex items-center justify-center text-[#1A1A2E] bg-[#FFD166]/20">
                                                    <span class="text-6xl opacity-30">🐾</span>
                                                </div>
                                            @endif

                                            {{-- Badges Overlay --}}
                                            <div class="absolute top-4 left-4 flex flex-col gap-2">
                                                <span class="inline-block px-3 py-1.5 bg-white border-[3px] border-[#1A1A2E] rounded-lg text-[10px] font-black uppercase tracking-widest shadow-[4px_4px_0px_#1A1A2E] -rotate-3 text-[#1A1A2E]">
                                                    {{ $pet->species === 'Cat' ? '🐱 Cat' : ($pet->species === 'Dog' ? '🐶 Dog' : $pet->species) }}
                                                </span>
                                            </div>

                                            {{-- Gender Icon Sticker --}}
                                            <div class="absolute top-4 right-4">
                                                <div class="w-10 h-10 rounded-xl bg-white border-[3px] border-[#1A1A2E] flex items-center justify-center shadow-[4px_4px_0px_#1A1A2E] rotate-6 text-lg">
                                                    @if($pet->gender == 'Male')
                                                        <span title="Male">♂️</span>
                                                    @elseif($pet->gender == 'Female')
                                                        <span title="Female">♀️</span>
                                                    @else
                                                        <span title="Unknown">❓</span>
                                                    @endif
                                                </div>
                                            </div>
                                        </div>

                                        {{-- Info Body --}}
                                        <div class="p-6 flex-1 flex flex-col">
                                            <h3 class="text-2xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-1 line-clamp-1 group-hover:text-[#EF476F] transition-colors">{{ $pet->name }}</h3>
                                            <p class="text-[10px] font-black text-[#118AB2] uppercase tracking-[0.2em] mb-4">{{ $pet->breed ?? 'The Great Mix' }}</p>
                                            
                                            <div class="mt-auto pt-4 border-t-[4px] border-dashed border-[#1A1A2E]/20 flex justify-between items-center">
                                                <span class="text-[10px] font-black uppercase text-gray-500 bg-gray-100 px-2 py-1 rounded-md border-[2px] border-[#1A1A2E]">
                                                    ⏳ {{ $pet->date_of_birth ? $pet->date_of_birth->diffForHumans(null, true) : 'Age Unknown' }}
                                                </span>
                                                <span class="text-[10px] font-black text-white bg-[#1A1A2E] px-4 py-2 rounded-xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#06D6A0] uppercase tracking-widest group-hover:bg-[#EF476F] transition-colors">
                                                    Adopt 🏠
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            @endforeach
                        </div>

                        {{-- Pagination --}}
                        <div class="mt-16 p-4 bg-white border-[4px] border-[#1A1A2E] rounded-2xl shadow-[8px_8px_0px_#1A1A2E]">
                            {{ $pets->links() }}
                        </div>
                    @else
                        {{-- Empty State (Sticker Style) --}}
                        <div class="py-24 bg-white border-[6px] border-[#1A1A2E] border-dashed rounded-[3rem] text-center shadow-[12px_12px_0px_#FFD166]">
                            <div class="w-24 h-24 bg-[#FFF5F4] border-[4px] border-[#1A1A2E] rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-[6px_6px_0px_#1A1A2E] rotate-6 animate-float-rotate">
                                <span class="text-5xl">💤</span>
                            </div>
                            <h3 class="text-3xl font-black text-[#1A1A2E] uppercase tracking-tighter">No Pets Yet!</h3>
                            <p class="text-sm font-bold text-gray-500 max-w-sm mx-auto mt-4 uppercase tracking-widest leading-relaxed">
                                Shelter ini belum menambahkan hewan peliharaan yang siap diadopsi. Coba cek lagi nanti.
                            </p>
                        </div>
                    @endif

                </div>
            </div>
        </div>
    </div>
</x-guest-layout>
