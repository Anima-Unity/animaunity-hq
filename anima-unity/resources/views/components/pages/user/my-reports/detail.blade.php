<x-app-layout>
    {{-- Logic Configuration (Fixed Tailwind Dynamic Classes) --}}
    @php
        $statusConfig = [
            'new' => [
                'theme_bg' => 'bg-[#118AB2]', 
                'light_bg' => 'bg-[#F0F9FF]',
                'text' => 'text-[#118AB2]',
                'emoji' => '📥',
                'title' => 'Laporan Diterima',
                'desc' => 'Tim verifikasi sedang mengecek detail.',
                'step' => 1
            ],
            'processing' => [
                'theme_bg' => 'bg-[#FFD166]',
                'light_bg' => 'bg-[#FFFBEB]',
                'text' => 'text-[#D97706]',
                'emoji' => '🏃',
                'title' => 'Sedang OTW',
                'desc' => 'Rescuer meluncur ke lokasi kejadian.',
                'step' => 2
            ],
            'completed' => [
                'theme_bg' => 'bg-[#06D6A0]',
                'light_bg' => 'bg-[#F0FFF4]',
                'text' => 'text-[#059669]',
                'emoji' => '✅',
                'title' => 'Misi Selesai',
                'desc' => 'Hewan sudah aman terkendali!',
                'step' => 3
            ],
        ];
        $current = $statusConfig[$report->status] ?? $statusConfig['new'];
        $currentStep = $current['step'];
    @endphp

    {{-- HEADER (Dossier Tab Style) --}}
    <x-slot name="header">
        <div class="fixed top-20 left-0 right-0 z-40 bg-white border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_4px_0px_#1A1A2E] transition-all">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {{-- Tab Kiri --}}
                    <div class="flex items-center gap-4">
                        <a href="{{ route('home') }}" 
                           class="flex items-center justify-center w-12 h-12 rounded-xl bg-[#FFF8F0] border-[3px] border-[#1A1A2E] shadow-[3px_3px_0_#1A1A2E] text-xl hover:bg-[#FFD166] active:translate-y-1 active:shadow-none transition-all shrink-0">
                            🔙
                        </a>
                        <div>
                            <div class="flex items-center gap-2 mb-1">
                                <span class="px-2 py-0.5 bg-[#1A1A2E] text-white text-[9px] font-black uppercase tracking-widest border-[2px] border-[#1A1A2E] rotate-[-2deg]">
                                    RESCUE LOG
                                </span>
                                <span class="text-[10px] font-black text-gray-500 uppercase tracking-widest font-mono">
                                    {{ $report->created_at->format('d/m/Y H:i') }}
                                </span>
                            </div>
                            <h2 class="font-black text-2xl sm:text-3xl text-[#1A1A2E] uppercase tracking-tighter leading-none">
                                Laporan Kasus
                            </h2>
                        </div>
                    </div>

                    {{-- ID Stamp Kanan --}}
                    <div x-data="{ copied: false }" 
                         class="inline-flex items-center cursor-pointer group shrink-0 transform sm:rotate-2"
                         @click="navigator.clipboard.writeText('{{ strtoupper(substr($report->id, -8)) }}'); copied = true; setTimeout(() => copied = false, 2000)">
                        
                        <div class="flex flex-col justify-center px-4 py-2 bg-white border-[3px] border-dashed border-[#1A1A2E] group-hover:bg-[#FFF8F0] transition-colors">
                            <span class="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-0.5 text-center">Nomor Berkas</span>
                            <span class="text-sm font-black font-mono text-[#1A1A2E] uppercase tracking-widest flex items-center gap-2">
                                #{{ strtoupper(substr($report->id, -8)) }}
                                <span x-show="!copied" class="text-lg">📋</span>
                                <span x-show="copied" style="display: none;" class="text-lg">✨</span>
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </x-slot>

    {{-- MAIN CONTENT --}}
    <div class="relative min-h-[100svh] font-sans overflow-x-hidden pt-44 sm:pt-40 pb-24 bg-[#FFF8F0]">
        
        {{-- Background Blueprint Paper --}}
        <div class="fixed inset-0 pointer-events-none select-none z-0 opacity-[0.05]" 
             style="background-image: linear-gradient(#1A1A2E 1px, transparent 1px), linear-gradient(90deg, #1A1A2E 1px, transparent 1px); background-size: 20px 20px;">
        </div>

        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {{-- LEFT COLUMN: THE DOSSIER (Formulir Medis) - Span 8 --}}
                <div class="lg:col-span-7 xl:col-span-8 bg-white border-[5px] border-[#1A1A2E] shadow-[12px_12px_0_#1A1A2E] p-6 sm:p-10 relative">
                    
                    {{-- Bindings Holes (Efek bolongan kertas) --}}
                    <div class="hidden sm:flex absolute top-0 bottom-0 -left-3 flex-col justify-between py-10">
                        <div class="w-5 h-5 bg-[#FFF8F0] border-[3px] border-[#1A1A2E] rounded-full shadow-inner"></div>
                        <div class="w-5 h-5 bg-[#FFF8F0] border-[3px] border-[#1A1A2E] rounded-full shadow-inner"></div>
                        <div class="w-5 h-5 bg-[#FFF8F0] border-[3px] border-[#1A1A2E] rounded-full shadow-inner"></div>
                    </div>

                    {{-- Form Header --}}
                    <div class="border-b-[4px] border-[#1A1A2E] pb-6 mb-8 flex justify-between items-start">
                        <div class="flex-1">
                            <h3 class="text-4xl font-black text-[#1A1A2E] uppercase tracking-tighter leading-none mb-3">Formulir Intake</h3>
                            
                            {{-- Blok Data Pelapor (Biar keliatan padat) --}}
                            <div class="grid grid-cols-2 gap-4 bg-[#F8FAFC] border-[2px] border-[#1A1A2E] p-3 max-w-md">
                                <div>
                                    <p class="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-0.5">Dilaporkan Oleh:</p>
                                    <p class="text-xs font-black text-[#1A1A2E] uppercase font-mono truncate">
                                        {{ $report->user->name ?? Auth::user()->name ?? 'WARGA (ANONIM)' }}
                                    </p>
                                </div>
                                <div>
                                    <p class="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-0.5">Waktu Lapor:</p>
                                    <p class="text-xs font-black text-[#1A1A2E] uppercase font-mono">
                                        {{ $report->created_at->format('H:i WIB') }}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="w-16 h-16 rounded-full border-[4px] border-[#EF476F] flex items-center justify-center rotate-12 opacity-80 shrink-0 ml-4">
                            <span class="text-[#EF476F] text-[10px] font-black uppercase tracking-widest text-center leading-tight">URGENT<br>CASE</span>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        
                        {{-- Field 1: Kronologi --}}
                        <div class="md:col-span-1 space-y-6">
                            
                            {{-- Lokasi Field --}}
                            <div>
                                <label class="block text-[10px] font-black text-white bg-[#1A1A2E] px-3 py-1 inline-block uppercase tracking-widest border-[2px] border-[#1A1A2E] mb-2">
                                    A. Lokasi Kejadian
                                </label>
                                <div class="bg-[#F8FAFC] border-[3px] border-dashed border-gray-300 p-4 min-h-[80px]">
                                    <p class="text-[#1A1A2E] font-bold text-sm uppercase leading-relaxed font-mono">
                                        {{ $report->location_address ?? '- DATA LOKASI TIDAK DITEMUKAN -' }}
                                    </p>
                                </div>
                                @if($report->latitude && $report->longitude)
                                    <a href="https://maps.google.com/?q={{ $report->latitude }},{{ $report->longitude }}" target="_blank"
                                       class="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-white text-[#1A1A2E] text-[10px] font-black uppercase tracking-widest border-[3px] border-[#1A1A2E] shadow-[3px_3px_0_#1A1A2E] active:translate-y-1 active:shadow-none transition-all">
                                        🗺️ Buka Koordinat
                                    </a>
                                @else
                                    <div class="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-400 text-[10px] font-black uppercase tracking-widest border-[3px] border-dashed border-gray-300">
                                        ❌ Koordinat GPS Kosong
                                    </div>
                                @endif
                            </div>

                            {{-- Deskripsi Field --}}
                            <div>
                                <label class="block text-[10px] font-black text-white bg-[#1A1A2E] px-3 py-1 inline-block uppercase tracking-widest border-[2px] border-[#1A1A2E] mb-2">
                                    B. Keterangan / Kronologi
                                </label>
                                <div class="bg-[#FFFBEB] border-[3px] border-[#1A1A2E] shadow-inner p-4 min-h-[150px] relative">
                                    {{-- Garis buku tulis --}}
                                    <div class="absolute inset-0 pointer-events-none opacity-20" style="background-image: repeating-linear-gradient(transparent, transparent 23px, #1A1A2E 23px, #1A1A2E 24px);"></div>
                                    <p class="text-[#1A1A2E] font-bold text-sm leading-[24px] whitespace-pre-line relative z-10 italic">
                                        "{{ $report->description ?? 'Tidak ada keterangan tambahan yang dilampirkan oleh pelapor.' }}"
                                    </p>
                                </div>
                            </div>
                        </div>

                        {{-- Field 2: Foto Bukti (Polaroid ditempel dengan Label Biru Terisi) --}}
                        <div class="md:col-span-1">
    <label class="block text-[10px] font-black text-white bg-[#1A1A2E] px-3 py-1 inline-block uppercase tracking-widest border-[2px] border-[#1A1A2E] mb-4">
        C. Lampiran Visual
    </label>
    
    <div x-data="{ open: false }" class="relative bg-white border-[4px] border-[#1A1A2E] p-3 pb-8 shadow-[8px_8px_0_#E5E7EB] rotate-2 transform hover:rotate-0 transition-transform {{ $report->photo_path ? 'cursor-zoom-in' : '' }}" @click="open = {{ $report->photo_path ? 'true' : 'false' }}">
        
        {{-- Label Biru (Tape) - Sekarang ada isinya --}}
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#118AB2] border-2 border-[#1A1A2E] rotate-[-4deg] z-20 shadow-sm flex items-center justify-center min-w-[100px]">
            <span class="text-[8px] font-black text-white uppercase tracking-tighter">
                {{ $report->photo_path ? 'IMG_EVIDENCE_'.strtoupper(substr($report->id, 0, 4)) : 'MISSING_DATA' }}
            </span>
        </div>
        
        <div class="aspect-square border-[3px] border-[#1A1A2E] overflow-hidden bg-[#FFF8F0] relative">
            @if($report->photo_path)
                <img src="{{ asset('storage/' . $report->photo_path) }}" class="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all">
            @else
                <div class="flex flex-col items-center justify-center h-full text-[#1A1A2E]/30 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#1A1A2E_10px,#1A1A2E_12px)] opacity-20">
                    <span class="text-5xl mb-2 bg-white rounded-full p-2">📷</span>
                    <span class="text-[10px] font-black uppercase tracking-widest bg-white px-2">KOSONG</span>
                </div>
            @endif
        </div>
        <p class="text-center mt-3 text-[10px] font-black font-mono text-gray-500 uppercase tracking-tighter">Fig. 1 - Bukti Fisik TKP</p>

        {{-- Lightbox Tetap Sama --}}
        @if($report->photo_path)
        <div x-show="open" style="display: none;" class="fixed inset-0 z-[60] flex items-center justify-center bg-[#1A1A2E]/95 p-4 sm:p-10 cursor-default" x-transition>
            <div class="relative w-full max-w-4xl" @click.away="open = false">
                <button @click.stop="open = false" class="absolute -top-16 right-0 sm:-right-4 px-4 py-2 bg-[#EF476F] border-[3px] border-[#1A1A2E] rounded-xl text-white font-black text-xs uppercase tracking-widest shadow-[4px_4px_0_#FFD166] hover:translate-y-1 hover:shadow-none transition-all cursor-pointer">
                    ✖ Tutup
                </button>
                <img src="{{ asset('storage/' . $report->photo_path) }}" class="w-full h-auto max-h-[85vh] object-contain border-[5px] border-white bg-white">
            </div>
        </div>
        @endif
    </div>
</div>


                    </div>
                </div>

                {{-- RIGHT COLUMN: TRACKING & STATUS - Span 4 --}}
                <div class="lg:col-span-5 xl:col-span-4 space-y-8">
                    
                    {{-- 1. Step-by-Step Status Tracker --}}
                    <div class="bg-white border-[5px] border-[#1A1A2E] shadow-[8px_8px_0_#118AB2] p-6 relative overflow-hidden">
                        <h3 class="text-xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-6 border-b-[3px] border-[#1A1A2E] pb-3 flex items-center justify-between">
                            <span>Status Laporan</span>
                            <span class="text-3xl">{{ $current['emoji'] }}</span>
                        </h3>

                        {{-- Vertical Timeline --}}
                        <div class="relative ml-4 space-y-8 before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[4px] before:bg-[#1A1A2E]">
                            
                            {{-- Step 1: Diterima --}}
                            <div class="relative flex items-start gap-4">
                                <div class="w-6 h-6 rounded-full border-[4px] border-[#1A1A2E] {{ $currentStep >= 1 ? 'bg-[#118AB2] shadow-[0_0_0_4px_#F0F9FF]' : 'bg-white' }} shrink-0 z-10 mt-1 transition-all"></div>
                                <div class="{{ $currentStep == 1 ? 'opacity-100' : 'opacity-50' }}">
                                    <h4 class="font-black text-sm uppercase tracking-tight text-[#1A1A2E]">1. Diterima</h4>
                                    <p class="text-[10px] font-bold text-gray-500">Sistem memverifikasi laporan lo.</p>
                                </div>
                            </div>

                            {{-- Step 2: Diproses --}}
                            <div class="relative flex items-start gap-4">
                                <div class="w-6 h-6 rounded-full border-[4px] border-[#1A1A2E] {{ $currentStep >= 2 ? 'bg-[#FFD166] shadow-[0_0_0_4px_#FFFBEB]' : 'bg-white' }} shrink-0 z-10 mt-1 transition-all"></div>
                                <div class="{{ $currentStep == 2 ? 'opacity-100' : 'opacity-50' }}">
                                    <h4 class="font-black text-sm uppercase tracking-tight text-[#1A1A2E]">2. Proses Eksekusi</h4>
                                    <p class="text-[10px] font-bold text-gray-500">Tim Rescue bergerak ke lokasi.</p>
                                </div>
                            </div>

                            {{-- Step 3: Selesai --}}
                            <div class="relative flex items-start gap-4">
                                <div class="w-6 h-6 rounded-full border-[4px] border-[#1A1A2E] {{ $currentStep >= 3 ? 'bg-[#06D6A0] shadow-[0_0_0_4px_#F0FFF4]' : 'bg-white' }} shrink-0 z-10 mt-1 transition-all"></div>
                                <div class="{{ $currentStep == 3 ? 'opacity-100' : 'opacity-50' }}">
                                    <h4 class="font-black text-sm uppercase tracking-tight text-[#1A1A2E]">3. Selesai</h4>
                                    <p class="text-[10px] font-bold text-gray-500">Kasus ditutup & hewan ditangani.</p>
                                </div>
                            </div>

                        </div>

                        {{-- Current Status Alert Box --}}
                        <div class="mt-8 {{ $current['light_bg'] }} border-[3px] border-[#1A1A2E] p-4 flex gap-3 shadow-[4px_4px_0_#1A1A2E] animate-pulse">
                            <span class="text-2xl mt-1">ℹ️</span>
                            <div>
                                <p class="text-[10px] font-black uppercase tracking-widest text-gray-600">Update Saat Ini:</p>
                                <p class="text-sm font-black text-[#1A1A2E]">{{ $current['desc'] }}</p>
                            </div>
                        </div>
                    </div>

                    {{-- 2. Rescuer Info Card --}}
                    <div class="bg-white border-[5px] border-[#1A1A2E] shadow-[8px_8px_0_#FFD166] p-6 relative">
                        <div class="absolute -top-4 right-4 px-3 py-1 bg-[#1A1A2E] text-white border-2 border-[#1A1A2E] rotate-[3deg]">
                            <span class="text-[9px] font-black uppercase tracking-widest">ASSIGNED TO</span>
                        </div>
                        
                        @if($report->handler)
                            <div class="flex items-center gap-4 mt-2">
                                <div class="w-16 h-16 bg-[#06D6A0] flex items-center justify-center text-white font-black text-3xl shadow-[4px_4px_0_#1A1A2E] border-[4px] border-[#1A1A2E] shrink-0">
                                    {{ substr($report->handler->name, 0, 1) }}
                                </div>
                                <div>
                                    <p class="font-black text-[#1A1A2E] text-lg uppercase tracking-tight">{{ $report->handler->name }}</p>
                                    <p class="text-[10px] font-black font-mono text-gray-500 uppercase mt-1">ID: RESC-{{ substr($report->handler->id, 0, 4) }}</p>
                                </div>
                            </div>
                        @else
                            <div class="bg-gray-100 border-[3px] border-dashed border-[#1A1A2E] p-6 text-center mt-2">
                                <div class="text-3xl opacity-50 mb-2">⏳</div>
                                <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest">Menunggu Assign Petugas</p>
                            </div>
                        @endif
                    </div>

                    {{-- 3. Emergency Action --}}
                    @if($currentStep < 3)
                    <div class="bg-[#EF476F] border-[5px] border-[#1A1A2E] p-6 shadow-[8px_8px_0_#1A1A2E] transform rotate-1">
                        <h4 class="font-black text-white text-xl uppercase tracking-tighter mb-2 flex items-center gap-2">
                            <span>🚨</span> Kondisi Darurat?
                        </h4>
                        <p class="text-[10px] font-bold text-white/90 mb-4 leading-tight">Jika hewan dalam kondisi kritis / nyawa terancam, segera hubungi hotline kami.</p>
                        
                        <a href="tel:112" class="w-full py-3 bg-white text-[#1A1A2E] border-[4px] border-[#1A1A2E] text-[11px] font-black uppercase tracking-[0.2em] shadow-[4px_4px_0_#1A1A2E] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 text-center block">
                            📞 Telepon Hotline
                        </a>
                    </div>
                    @endif

                </div>
            </div>
        </div>
    </div>
</x-app-layout>
