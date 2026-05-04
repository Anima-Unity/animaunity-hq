<x-app-layout>
    @php
        // 1. Visual Status Configuration (Neo-Brutalism Style)
        $statusConfig = [
            'pending' => [
                'bg' => 'bg-[#FFD166]', 'text' => 'text-[#1A1A2E]', 'border' => 'border-[#1A1A2E]',
                'emoji' => '⏳', 'badge' => 'VERIFIKASI PENDING',
                'desc' => 'Dokumen lagi dicek (Estimasi 1x24 Jam).'
            ],
            'approved' => [
                'bg' => 'bg-[#06D6A0]', 'text' => 'text-[#1A1A2E]', 'border' => 'border-[#1A1A2E]',
                'emoji' => '✅', 'badge' => 'SHELTER VERIFIED',
                'desc' => 'Akun aktif! Siap nerima adopsi.'
            ],
            'rejected' => [
                'bg' => 'bg-[#EF476F]', 'text' => 'text-white', 'border' => 'border-[#1A1A2E]',
                'emoji' => '❌', 'badge' => 'VERIFIKASI DITOLAK',
                'desc' => 'Cek email buat revisi data.'
            ]
        ];
        $status = $statusConfig[$shelter->status] ?? $statusConfig['pending'];

        // 2. Live Search Data (Mapping for JS)
        $searchablePets = $shelter->pets->map(function($pet) {
            return strtolower($pet->name . ' ' . ($pet->breed ?? '') . ' ' . $pet->species . ' ' . ($pet->color ?? ''));
        })->values();
    @endphp

    {{-- MAIN WRAPPER --}}
    <div class="min-h-[100svh] font-sans pb-24 relative overflow-x-hidden" style="background-color: #FFF8F0;">
        
        {{-- Decorative Dot Grid Background --}}
        <div class="fixed inset-0 pointer-events-none select-none z-0 opacity-[0.08]" 
             style="background-image: radial-gradient(#1A1A2E 1.5px, transparent 1.5px); background-size: 30px 30px;">
        </div>

        {{-- ==================================================================
             1. HERO BRANDING SECTION (The Big Brutalist Banner)
             ================================================================== --}}
        <div class="relative bg-[#EF476F] border-b-[6px] border-[#1A1A2E] pb-28 lg:pb-36 rounded-b-[3rem] sm:rounded-b-[4rem] shadow-[0_12px_0_#1A1A2E] z-10">
            
            {{-- Accent Floating Emojis --}}
            <div class="absolute top-10 right-10 text-6xl opacity-20 rotate-[15deg] hidden sm:block pointer-events-none">🐾</div>
            <div class="absolute bottom-20 left-10 text-6xl opacity-20 rotate-[-15deg] hidden sm:block pointer-events-none">🦴</div>

            <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
                
                {{-- Navbar --}}
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                    <a href="{{ route('home') }}" class="inline-flex items-center gap-3 px-4 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest hover:bg-[#FFD166] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all w-fit">
                        <span class="text-base">👈</span>
                        <span>Balik ke Home</span>
                    </a>
                    
                    <a href="{{ route('my-shelter.edit') }}" class="inline-flex items-center gap-3 px-5 py-2.5 bg-[#FFD166] border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest hover:bg-white active:translate-y-1 active:translate-x-1 active:shadow-none transition-all w-fit">
                        <span class="text-base">✍️</span>
                        Edit Profil
                    </a>
                </div>

                {{-- Profile Info --}}
                <div class="flex flex-col md:flex-row items-center md:items-start gap-8">
                    {{-- Avatar (Polariod Style) --}}
                    <div class="relative group shrink-0 mt-4 md:mt-0">
                        <div class="w-32 h-32 md:w-40 md:h-40 rounded-[2.5rem] bg-white border-[5px] border-[#1A1A2E] shadow-[8px_8px_0_#1A1A2E] flex items-center justify-center text-[#EF476F] text-6xl font-black transform rotate-[-4deg] group-hover:rotate-0 transition-transform duration-300">
                            {{ substr($shelter->name, 0, 1) }}
                        </div>
                        @if($shelter->status == 'approved')
                        <div class="absolute -bottom-4 -right-4 bg-[#06D6A0] border-[4px] border-[#1A1A2E] px-3 py-1.5 rounded-xl shadow-[4px_4px_0_#1A1A2E] rotate-[10deg] flex items-center gap-1" title="Verified">
                            <span class="text-xs">✅</span>
                            <span class="text-[9px] font-black text-[#1A1A2E] uppercase tracking-widest">Verified</span>
                        </div>
                        @endif
                    </div>
                    
                    {{-- Details --}}
                    <div class="text-center md:text-left mt-2">
                        <h1 class="text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter mb-4 drop-shadow-[4px_4px_0_#1A1A2E] leading-none">
                            {{ $shelter->name }}
                        </h1>
                        <p class="text-[#1A1A2E] font-black text-xs md:text-sm uppercase tracking-widest bg-[#FFD166] border-[3px] border-[#1A1A2E] px-4 py-2 rounded-xl inline-flex items-center justify-center md:justify-start gap-2 shadow-[4px_4px_0_#1A1A2E] rotate-[1deg]">
                            <span class="text-base">📍</span>
                            {{ Str::limit($shelter->address, 60) }}
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {{-- ==================================================================
             2. FLOATING CONTENT (Overlap Hero)
             ================================================================== --}}
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-20">
            
            {{-- STATS GRID (Tactile Blocks) --}}
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                
                {{-- Stat 1: Total Animals --}}
                <div class="bg-[#FFD166] border-[4px] border-[#1A1A2E] rounded-[2.5rem] p-6 shadow-[8px_8px_0_#1A1A2E] hover:-translate-y-1 hover:shadow-[12px_12px_0_#1A1A2E] transition-all relative overflow-hidden group">
                    <div class="absolute -right-4 -bottom-4 text-7xl opacity-30 group-hover:scale-110 transition-transform duration-500 rotate-[-15deg]">🐶</div>
                    <div class="relative z-10 flex flex-col justify-center h-full">
                        <span class="text-5xl font-black text-[#1A1A2E] tracking-tighter drop-shadow-[2px_2px_0_white]">{{ $shelter->pets->count() }}</span>
                        <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-[0.2em] mt-2 border-t-[3px] border-[#1A1A2E] pt-2 w-fit">Total Anabul</span>
                    </div>
                </div>

                {{-- Stat 2: Adopted --}}
                <div class="bg-[#118AB2] border-[4px] border-[#1A1A2E] rounded-[2.5rem] p-6 shadow-[8px_8px_0_#1A1A2E] hover:-translate-y-1 hover:shadow-[12px_12px_0_#1A1A2E] transition-all relative overflow-hidden group">
                    <div class="absolute -right-4 -bottom-4 text-7xl opacity-30 group-hover:scale-110 transition-transform duration-500 rotate-[15deg]">🏡</div>
                    <div class="relative z-10 flex flex-col justify-center h-full">
                        <span class="text-5xl font-black text-white tracking-tighter drop-shadow-[3px_3px_0_#1A1A2E]">0</span>
                        <span class="text-[10px] font-black text-[#FFD166] uppercase tracking-[0.2em] mt-2 border-t-[3px] border-[#1A1A2E] pt-2 w-fit">Sukses Adopsi</span>
                    </div>
                </div>

                {{-- Stat 3: Status --}}
                <div class="bg-white border-[4px] border-[#1A1A2E] rounded-[2.5rem] p-6 shadow-[8px_8px_0_#1A1A2E] relative group flex flex-col justify-center">
                    <div class="flex items-start gap-4">
                        <div class="w-14 h-14 rounded-2xl {{ $status['bg'] }} border-[3px] {{ $status['border'] }} flex items-center justify-center shrink-0 text-3xl shadow-[3px_3px_0_#1A1A2E] group-hover:rotate-[10deg] transition-transform">
                            {{ $status['emoji'] }}
                        </div>
                        <div>
                            <p class="text-[11px] font-black {{ $status['text'] }} uppercase tracking-widest leading-tight mb-1">{{ $status['badge'] }}</p>
                            <p class="text-[10px] font-bold text-gray-500 leading-relaxed uppercase">{{ $status['desc'] }}</p>
                        </div>
                    </div>
                </div>
            </div>

            {{-- ==================================================================
                 3. INVENTORY CONTENT (Live Search & Grid)
                 ================================================================== --}}
            @if ($shelter->status == 'approved')
                
                {{-- ALPINE WRAPPER: Search Logic --}}
                <div class="space-y-10" 
                     x-data="{ 
                        searchQuery: '', 
                        items: {{ $searchablePets }},
                        get hasResults() {
                            if (this.searchQuery === '') return true;
                            return this.items.some(item => item.includes(this.searchQuery.toLowerCase()));
                        }
                     }">
                    
                    {{-- Toolbar --}}
                    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white border-[5px] border-[#1A1A2E] p-6 sm:p-8 rounded-[2.5rem] shadow-[10px_10px_0_#118AB2] rotate-[0.5deg]">
                        
                        <div class="flex-1 w-full">
                            <h2 class="text-3xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-4">Inventaris Anabul</h2>
                            
                            {{-- Search Input (Tactile) --}}
                            <div class="relative group w-full max-w-md">
                                <div class="absolute inset-y-0 left-4 flex items-center text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">
                                    🔍
                                </div>
                                <input type="text" 
                                       x-model="searchQuery"
                                       placeholder="Cari nama, ras, atau warna..." 
                                       class="block w-full pl-14 pr-12 py-4 bg-[#F0F9FF] border-[4px] border-[#1A1A2E] rounded-2xl font-black text-[#1A1A2E] uppercase placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-0 focus:border-[#1A1A2E] shadow-[4px_4px_0_#1A1A2E] focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all">
                                
                                <button x-show="searchQuery.length > 0" 
                                        @click="searchQuery = ''"
                                        x-transition.opacity
                                        class="absolute inset-y-0 right-4 flex items-center text-2xl hover:scale-125 cursor-pointer transition-transform"
                                        style="display: none;">
                                    ✖️
                                </button>
                            </div>
                        </div>
                        
                        <a href="{{ route('shelter-pets.create') }}" 
                           class="shrink-0 inline-flex items-center justify-center gap-3 px-8 py-5 bg-[#06D6A0] text-[#1A1A2E] font-black uppercase tracking-[0.2em] rounded-2xl border-[4px] border-[#1A1A2E] shadow-[6px_6px_0_#1A1A2E] hover:bg-white active:translate-y-1 active:translate-x-1 active:shadow-none transition-all">
                            <span class="text-2xl">➕</span>
                            Tambah Anabul
                        </a>
                    </div>

                    {{-- Grid Container --}}
                    <div class="relative min-h-[300px]">
                        
                        {{-- STATE: Not Found (Client Side - Brutalist Poster) --}}
                        <div x-show="!hasResults && searchQuery !== ''" 
                             x-transition:enter="transition ease-out duration-300"
                             x-transition:enter-start="opacity-0 translate-y-4"
                             x-transition:enter-end="opacity-100 translate-y-0"
                             class="absolute inset-0 z-10 w-full"
                             style="display: none;">
                            
                            <div class="bg-[#FFFBEB] border-[5px] border-[#1A1A2E] rounded-[3rem] p-10 text-center shadow-[12px_12px_0_#FFD166] rotate-[-1deg] max-w-2xl mx-auto mt-10 relative">
                                <div class="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#1A1A2E] text-[#FFD166] font-black text-[10px] uppercase tracking-widest border-[3px] border-[#1A1A2E] rotate-[2deg]">WARNING</div>
                                <div class="text-7xl mb-4 animate-bounce">🙈</div>
                                <h3 class="text-3xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-2">Gak Ketemu!</h3>
                                <p class="text-[#1A1A2E] font-bold text-sm mb-6">
                                    Anabul dengan keyword "<span x-text="searchQuery" class="bg-[#FFD166] px-2 py-0.5 border-[2px] border-[#1A1A2E]"></span>" gak ada di inventaris lo.
                                </p>
                                <button @click="searchQuery = ''" class="px-6 py-3 bg-[#EF476F] text-white border-[3px] border-[#1A1A2E] font-black uppercase tracking-widest rounded-xl shadow-[4px_4px_0_#1A1A2E] hover:bg-[#D81159] active:translate-y-1 active:shadow-none transition-all">
                                    Reset Pencarian
                                </button>
                            </div>
                        </div>

                        {{-- STATE: Grid Items --}}
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            @forelse ($shelter->pets as $pet)
                                <div class="group bg-white rounded-[2.5rem] border-[5px] border-[#1A1A2E] shadow-[8px_8px_0_#1A1A2E] hover:-translate-y-2 hover:shadow-[12px_12px_0_#EF476F] transition-all duration-300 flex flex-col h-full relative"
                                     x-show="searchQuery === '' || '{{ strtolower($pet->name . ' ' . $pet->breed . ' ' . $pet->species . ' ' . $pet->color) }}'.includes(searchQuery.toLowerCase())"
                                     x-transition:enter="transition ease-out duration-300"
                                     x-transition:enter-start="opacity-0 transform scale-90"
                                     x-transition:enter-end="opacity-100 transform scale-100"
                                     x-transition:leave="transition ease-in duration-300"
                                     x-transition:leave-start="opacity-100 transform scale-100"
                                     x-transition:leave-end="opacity-0 transform scale-90 absolute">
                                    
                                    {{-- Image Area --}}
                                    <div class="relative h-56 w-full border-b-[5px] border-[#1A1A2E] bg-[#1A1A2E] overflow-hidden">
                                        @if($pet->photo_path)
                                            <img src="{{ asset('storage/' . $pet->photo_path) }}" 
                                                 class="w-full h-full object-cover filter grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-transform duration-500">
                                        @else
                                            <div class="w-full h-full flex flex-col items-center justify-center text-[#1A1A2E] bg-[#FFF8F0]">
                                                <span class="text-6xl opacity-50">📷</span>
                                                <span class="text-[10px] font-black uppercase tracking-widest mt-2 opacity-50">NO PHOTO</span>
                                            </div>
                                        @endif

                                        {{-- Gender Badge (Emoji) --}}
                                        <div class="absolute top-4 right-4">
                                            <div class="w-10 h-10 rounded-xl bg-white border-[3px] border-[#1A1A2E] flex items-center justify-center shadow-[3px_3px_0_#1A1A2E] text-lg rotate-[5deg]" title="{{ $pet->gender }}">
                                                @if(strtolower($pet->gender) == 'jantan' || strtolower($pet->gender) == 'male')
                                                    👦
                                                @else
                                                    👧
                                                @endif
                                            </div>
                                        </div>

                                        {{-- Floating Delete (Top Left) --}}
                                        <div class="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                             <button type="button" 
                                                    @click="$dispatch('open-confirm-modal', { 
                                                        actionUrl: '{{ route('shelter-pets.destroy', $pet) }}', 
                                                        actionMethod: 'DELETE', 
                                                        title: 'Hapus {{ $pet->name }}?', 
                                                        content: 'Data anabul ini bakal ilang selamanya dari shelter lo. Yakin?', 
                                                        confirmText: 'Hapus', 
                                                        confirmColor: 'red' 
                                                    })"
                                                    class="w-10 h-10 rounded-xl bg-[#EF476F] border-[3px] border-[#1A1A2E] flex items-center justify-center shadow-[3px_3px_0_#1A1A2E] hover:bg-[#D81159] active:translate-y-1 active:shadow-none transition-all" title="Hapus">
                                                <span class="text-white text-lg">🗑️</span>
                                            </button>
                                        </div>
                                    </div>

                                    {{-- Info Area --}}
                                    <div class="p-6 flex-1 flex flex-col relative bg-white rounded-b-[2rem]">
                                        
                                        {{-- Edit Button (Slide up) --}}
                                        <a href="{{ route('shelter-pets.edit', $pet) }}" class="absolute -top-7 right-6 w-14 h-14 rounded-2xl bg-[#FFD166] border-[3px] border-[#1A1A2E] shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white z-10" title="Edit">
                                            <span class="text-2xl">✍️</span>
                                        </a>

                                        <div class="mb-5 pr-8">
                                            <h3 class="text-2xl font-black text-[#1A1A2E] uppercase tracking-tighter leading-none mb-2">{{ $pet->name }}</h3>
                                            <p class="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{{ $pet->breed ?? $pet->species }}</p>
                                        </div>

                                        <div class="flex flex-wrap gap-2 mt-auto">
                                            <span class="px-3 py-1.5 bg-[#F0F9FF] text-[#118AB2] border-[2px] border-[#1A1A2E] rounded-md text-[9px] font-black uppercase tracking-widest shadow-[2px_2px_0_#1A1A2E]">{{ $pet->color ?? '-' }}</span>
                                            @if($pet->age)
                                                <span class="px-3 py-1.5 bg-[#FFF5F4] text-[#EF476F] border-[2px] border-[#1A1A2E] rounded-md text-[9px] font-black uppercase tracking-widest shadow-[2px_2px_0_#1A1A2E]">{{ $pet->age }} Thn</span>
                                            @endif
                                        </div>
                                    </div>
                                </div>
                            @empty
                                {{-- STATE: Database Empty (Server Side) --}}
<div class="col-span-full py-24 bg-white border-[6px] border-[#1A1A2E] rounded-[3rem] shadow-[15px_15px_0_#FFD166] flex flex-col items-center justify-center text-center relative overflow-visible rotate-[1deg]">
    
    {{-- FIX: Tape (Sekarang pakai z-30 dan overflow-visible di parent) --}}
    <div class="absolute -top-6 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#EF476F] border-[3px] border-[#1A1A2E] rotate-[-2deg] z-30 shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
        <span class="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none">KOSONG MELOMPONG</span>
    </div>

    <div class="text-8xl mb-6 hover:rotate-[15deg] transition-transform cursor-pointer">🕸️</div>
    <h3 class="text-4xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-4">Shelter Masih Sepi</h3>
    <p class="text-[#1A1A2E] font-bold text-lg max-w-md mx-auto mb-8 px-6">
        Belum ada anabul yang didaftarin buat adopsi. Yuk mulai isi datanya sekarang!
    </p>
    <a href="{{ route('shelter-pets.create') }}" class="px-10 py-5 bg-[#06D6A0] text-[#1A1A2E] font-black text-sm uppercase tracking-[0.2em] border-[4px] border-[#1A1A2E] rounded-2xl hover:bg-white transition-all shadow-[8px_8px_0_#1A1A2E] active:translate-y-1 active:translate-x-1 active:shadow-none">
        ➕ Tambah Anabul
    </a>
</div>

                            @endforelse
                        </div>
                    </div>
                </div>
            @endif

        </div>
    </div>
</x-app-layout>
