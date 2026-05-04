<div class="space-y-6 animate-fade-in-up">
    @forelse ($reports as $report)
        @php
            // Konfigurasi Status (Disamakan dengan halaman Show)
            $statusConfig = [
                'new' => [
                    'label' => 'Menunggu Respon', 
                    'emoji' => '📥',
                    'theme' => 'pastel-blue', // Menggunakan class theme config
                ],
                'processing' => [
                    'label' => 'Tim Bergerak', 
                    'emoji' => '🏃',
                    'theme' => 'pastel-orange',
                ],
                'completed' => [
                    'label' => 'Selesai', 
                    'emoji' => '✅',
                    'theme' => 'pastel-lime',
                ],
            ];
            $status = $statusConfig[$report->status] ?? $statusConfig['new'];
            $theme = $status['theme'];
        @endphp

        {{-- CARD LAPORAN --}}
        <a href="{{ route('my-reports.show', $report->id) }}" 
           class="group relative block bg-white rounded-box border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-{{ $theme }}-500/10 hover:border-{{ $theme }}-200 overflow-hidden transition-all duration-300 transform hover:-translate-y-1">
            
            <div class="flex flex-col sm:flex-row h-full">
                
                {{-- 1. Bagian Foto (Thumbnail) --}}
                <div class="sm:w-56 h-48 sm:h-auto relative bg-gray-100 flex-shrink-0 overflow-hidden">
                    @if($report->photo_path)
                        <img src="{{ asset('storage/' . $report->photo_path) }}" 
                             alt="Foto Laporan" 
                             class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                        
                        {{-- Overlay Gradient (Supaya teks badge terbaca di mobile) --}}
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent sm:hidden opacity-80"></div>
                    @else
                        {{-- Placeholder --}}
                        <div class="w-full h-full flex flex-col items-center justify-center text-gray-300 bg-gray-50/50">
                            <span class="text-4xl opacity-50 mb-2 grayscale">📷</span>
                            <span class="text-[10px] font-bold uppercase tracking-wider text-gray-400">No Image</span>
                        </div>
                    @endif
                    
                    {{-- Badge Status (Mobile Only - Floating Top Left) --}}
                    <div class="absolute top-3 left-3 sm:hidden z-10">
                        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-white/95 backdrop-blur shadow-sm text-{{ $theme }}-700 uppercase tracking-wide border border-{{ $theme }}-100">
                            {{ $status['emoji'] }} {{ $status['label'] }}
                        </span>
                    </div>
                </div>

                {{-- 2. Bagian Konten Teks --}}
                <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between relative">
                    
                    {{-- Decorative Blur (Desktop Hover Effect) --}}
                    <div class="absolute top-0 right-0 w-32 h-32 bg-{{ $theme }}-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                    <div class="relative z-10">
                        {{-- Header: Meta Data --}}
                        <div class="flex justify-between items-start mb-3">
                            <div class="flex flex-wrap items-center gap-2">
                                {{-- ID Badge --}}
                                <span class="px-2 py-0.5 rounded-md bg-gray-100 border border-gray-200 text-[10px] font-mono font-bold text-gray-500 group-hover:bg-coral-50 group-hover:text-coral-600 group-hover:border-coral-100 transition-colors">
                                    #{{ strtoupper(substr($report->id, -8)) }}
                                </span>
                                {{-- Date --}}
                                <span class="text-xs font-bold text-gray-400 flex items-center gap-1">
                                    <span>📅</span> {{ $report->created_at->diffForHumans() }}
                                </span>
                            </div>

                            {{-- Badge Status (Desktop Only) --}}
                            <span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-{{ $theme }}-50 text-{{ $theme }}-700 border border-{{ $theme }}-100 shadow-sm group-hover:bg-{{ $theme }}-100 transition-colors">
                                <span class="text-sm">{{ $status['emoji'] }}</span>
                                {{ $status['label'] }}
                            </span>
                        </div>

                        {{-- Judul / Lokasi --}}
                        <h4 class="text-lg font-black text-gray-900 mb-2 group-hover:text-coral-600 transition-colors line-clamp-1 flex items-center gap-2">
                            <span class="text-coral-500 text-base">📍</span>
                            {{ $report->location_address }}
                        </h4>
                        
                        {{-- Deskripsi Singkat --}}
                        <p class="text-sm text-gray-500 line-clamp-2 leading-relaxed font-medium">
                            {{ $report->description }}
                        </p>
                    </div>

                    {{-- Footer Card --}}
                    <div class="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between relative z-10">
                        <div class="flex items-center gap-1 text-xs font-bold text-gray-400 group-hover:text-coral-600 transition-colors">
                            Lihat Detail
                            <svg class="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </div>
                        
                        @if($report->latitude)
                             <div class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-50 text-gray-300 group-hover:bg-coral-50 group-hover:text-coral-500 transition-all" title="Lokasi Peta Tersedia">
                                🗺️
                             </div>
                        @endif
                    </div>
                </div>
            </div>
        </a>

    @empty
        {{-- EMPTY STATE --}}
        <div class="relative overflow-hidden bg-white rounded-box border-2 border-dashed border-gray-200 p-10 text-center group hover:border-coral-200 transition-colors">
            <div class="relative z-10">
                <div class="w-16 h-16 bg-gray-50 rounded-2xl border border-gray-100 mx-auto flex items-center justify-center text-3xl shadow-sm mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    📭
                </div>
                <h3 class="text-lg font-black text-gray-900">Belum Ada Laporan</h3>
                <p class="text-gray-500 text-sm mt-2 max-w-xs mx-auto">
                    Anda belum membuat laporan apapun. Ubah filter atau buat laporan baru sekarang.
                </p>
            </div>
        </div>
    @endforelse
</div>

{{-- Pagination Links --}}
@if($reports->hasPages())
    <div class="mt-8 flex justify-center">
        {{ $reports->links() }} 
    </div>
@endif
