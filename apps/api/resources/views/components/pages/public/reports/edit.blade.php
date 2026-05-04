<x-app-layout>
    @php
        // Config Warna Status (Konsisten dengan Dashboard)
        $statusStyles = [
            'Baru' => [
                'bg' => 'bg-blue-50', 'text' => 'text-blue-700', 'border' => 'border-blue-100',
                'icon' => '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
            ],
            'Diproses' => [
                'bg' => 'bg-amber-50', 'text' => 'text-amber-700', 'border' => 'border-amber-100',
                'icon' => '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
            ],
            'Selesai' => [
                'bg' => 'bg-emerald-50', 'text' => 'text-emerald-700', 'border' => 'border-emerald-100',
                'icon' => '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>'
            ],
        ];
        $current = $statusStyles[$report->status] ?? $statusStyles['Baru'];
    @endphp

    {{-- 
        HEADER SECTION (Sticky & Glassmorphism)
    --}}
    <x-slot name="header">
        <div class="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 transition-all duration-300">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div class="flex items-center gap-4 w-full sm:w-auto">
                        {{-- Back Button --}}
                        <a href="{{ route('reports.index') }}" 
                           class="group flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-gray-200 text-gray-400 hover:border-[#FF6F61] hover:text-[#FF6F61] hover:shadow-md transition-all duration-200">
                            <svg class="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                        </a>
                        
                        <div>
                            <div class="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                <span>Laporan #{{ $report->id }}</span>
                                <span>•</span>
                                <span>{{ $report->created_at->diffForHumans() }}</span>
                            </div>
                            <h1 class="text-xl font-extrabold text-gray-900 leading-tight">Tinjauan Kasus</h1>
                        </div>
                    </div>

                    {{-- Status Badge --}}
                    <div class="flex items-center gap-3">
                        <span class="hidden sm:block text-xs font-bold text-gray-400 uppercase">Status Saat Ini:</span>
                        <span class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border shadow-sm {{ $current['bg'] }} {{ $current['text'] }} {{ $current['border'] }}">
                            <span class="relative flex h-2.5 w-2.5">
                              @if($report->status != 'Selesai')
                                <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current"></span>
                              @endif
                              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-current"></span>
                            </span>
                            {{ $report->status }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50 min-h-screen pb-24">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {{-- LEFT COLUMN: Visual & Details --}}
                <div class="lg:col-span-2 space-y-8">
                    
                    {{-- 1. IMAGE GALLERY (Full Cover / Crop) --}}
                    <div class="bg-white rounded-[2rem] shadow-sm border border-gray-200 overflow-hidden relative group">
                        <div class="absolute top-4 left-4 z-10 bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-2">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                            Bukti Foto
                        </div>

                        {{-- Container dengan Aspect Ratio --}}
                        <div class="relative w-full h-96 sm:h-[500px] bg-gray-100 group cursor-zoom-in">
                            @if($report->photo_path)
                                {{-- Object Cover memastikan gambar penuh tanpa gepeng --}}
                                <img src="{{ asset('storage/' . $report->photo_path) }}" 
                                     alt="Bukti Laporan" 
                                     class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                     onclick="window.open(this.src, '_blank')">
                                
                                {{-- Hover Overlay --}}
                                <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                                    <span class="bg-white/90 backdrop-blur text-gray-800 px-4 py-2 rounded-full text-sm font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all">
                                        Klik untuk Memperbesar
                                    </span>
                                </div>
                            @else
                                <div class="w-full h-full flex flex-col items-center justify-center text-gray-400">
                                    <svg class="w-20 h-20 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                    <span class="text-sm font-medium mt-2">Tidak ada foto dilampirkan</span>
                                </div>
                            @endif
                        </div>
                    </div>

                    {{-- 2. INFO CARDS GRID --}}
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {{-- Pelapor --}}
                        <div class="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-200 flex items-start gap-4 relative overflow-hidden">
                            <div class="absolute top-0 right-0 w-20 h-20 bg-orange-50 rounded-full -mr-10 -mt-10 z-0"></div>
                            
                            <div class="relative z-10 w-12 h-12 rounded-2xl bg-[#FFF5F4] text-[#FF6F61] flex items-center justify-center text-xl font-black shadow-sm">
                                {{ substr($report->reporter_name, 0, 1) }}
                            </div>
                            <div class="relative z-10">
                                <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Pelapor</p>
                                <h3 class="text-lg font-bold text-gray-900">{{ $report->reporter_name }}</h3>
                                <p class="text-sm text-gray-500 font-mono mt-1">{{ $report->reporter_contact }}</p>
                            </div>
                        </div>

                        {{-- Lokasi --}}
                        <div class="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-200 flex flex-col relative overflow-hidden group hover:border-[#FF6F61] transition-colors">
                            <div class="flex justify-between items-start mb-3">
                                <div>
                                    <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Lokasi</p>
                                    <h3 class="text-lg font-bold text-gray-900 line-clamp-2">{{ $report->location_address }}</h3>
                                </div>
                                <div class="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:text-[#FF6F61] group-hover:bg-[#FFF5F4] transition-colors">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                </div>
                            </div>
                            
                            @if ($report->latitude && $report->longitude)
                                <a href="https://www.google.com/maps/search/?api=1&query={{ $report->latitude }},{{ $report->longitude }}" target="_blank" class="mt-auto w-full py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wide rounded-xl text-center transition-colors flex items-center justify-center gap-2">
                                    Buka Google Maps
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                                </a>
                            @endif
                        </div>
                    </div>

                    {{-- 3. Description --}}
                    <div class="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-200">
                        <div class="flex items-center gap-3 mb-4 border-b border-gray-100 pb-4">
                            <div class="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"/></svg>
                            </div>
                            <h3 class="font-bold text-gray-900 text-lg">Kronologi & Keterangan</h3>
                        </div>
                        <div class="prose prose-stone max-w-none text-gray-600 leading-loose whitespace-pre-line">
                            {{ $report->description }}
                        </div>
                    </div>

                </div>

                {{-- RIGHT COLUMN: Sticky Action Panel --}}
                <div class="lg:col-span-1 space-y-6">
                    
                    {{-- Management Card --}}
                    <div class="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden sticky top-28">
                        
                        {{-- Header Card --}}
                        <div class="px-8 py-6 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
                            <h3 class="font-extrabold text-gray-900 text-lg">Tindakan</h3>
                            <div class="animate-pulse w-2 h-2 bg-green-500 rounded-full"></div>
                        </div>

                        <div class="p-8">
                            <form method="POST" 
                                  action="{{ route('reports.update', $report->id) }}" 
                                  x-data="{ 
                                      isHandled: {{ $report->handled_by_user_id ? 'true' : 'false' }},
                                      submitForm() {
                                          if (!this.isHandled) {
                                              alert('⚠️ PERHATIAN:\n\nAnda wajib menugaskan diri Anda sebagai handler sebelum menyimpan perubahan status.');
                                              return;
                                          }
                                          this.$el.submit();
                                      }
                                  }"
                                  @submit.prevent="submitForm">
                                @csrf
                                @method('PUT')

                                {{-- 
                                    1. STATUS DROPDOWN (Custom Alpine)
                                --}}
                                <div class="mb-6"
                                     x-data="{
                                        open: false,
                                        selected: '{{ $report->status }}',
                                        options: {
                                            'Baru': { label: 'Baru Masuk', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: 'M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z' },
                                            'Diproses': { label: 'Sedang Diproses', bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
                                            'Selesai': { label: 'Selesai', bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' }
                                        }
                                     }"
                                     @click.away="open = false">
                                    
                                    <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Update Status</label>
                                    <input type="hidden" name="status" :value="selected">

                                    {{-- Button Trigger --}}
                                    <button type="button" @click="open = !open"
                                            class="w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all duration-200"
                                            :class="options[selected].bg + ' ' + options[selected].border">
                                        <div class="flex items-center gap-3">
                                            <div class="p-1.5 bg-white/60 rounded-lg" :class="options[selected].text">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="options[selected].icon"/></svg>
                                            </div>
                                            <span class="font-bold text-gray-900" x-text="options[selected].label"></span>
                                        </div>
                                        <svg class="w-5 h-5 text-gray-400 transform transition-transform" :class="open ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                                    </button>

                                    {{-- Dropdown Menu --}}
                                    <div x-show="open" 
                                         x-transition:enter="transition ease-out duration-100"
                                         x-transition:enter-start="transform opacity-0 scale-95"
                                         x-transition:enter-end="transform opacity-100 scale-100"
                                         class="absolute z-20 w-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden py-1">
                                        
                                        <template x-for="(opt, key) in options" :key="key">
                                            <button type="button" @click="selected = key; open = false"
                                                    class="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left group">
                                                <div class="w-2 h-2 rounded-full" :class="key === selected ? 'bg-green-500' : 'bg-gray-300'"></div>
                                                <span class="text-sm font-medium text-gray-700" x-text="opt.label"></span>
                                            </button>
                                        </template>
                                    </div>
                                </div>

                                {{-- 
                                    2. HANDLER TOGGLE (Card Style)
                                --}}
                                <div class="mb-8">
                                    <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Penugasan</label>
                                    <div class="relative">
                                        <input type="checkbox" id="handler_toggle" name="handle_report" value="1" x-model="isHandled" class="peer sr-only">
                                        <label for="handler_toggle" 
                                               class="flex items-center p-4 bg-white border-2 border-gray-200 rounded-2xl cursor-pointer transition-all peer-checked:border-[#FF6F61] peer-checked:bg-[#FFF5F4] peer-checked:shadow-md hover:bg-gray-50">
                                            
                                            <div class="flex-1">
                                                <div class="flex items-center gap-2 mb-1">
                                                    <span class="font-bold text-gray-900" :class="isHandled ? 'text-[#FF6F61]' : ''">Tangani Laporan</span>
                                                    <span x-show="isHandled" class="px-2 py-0.5 rounded bg-[#FF6F61] text-white text-[10px] font-bold uppercase">Aktif</span>
                                                </div>
                                                <p class="text-xs text-gray-500 leading-snug">
                                                    @if($report->handled_by_user_id && $report->handler)
                                                        Handler: <strong>{{ $report->handler->name }}</strong>
                                                    @else
                                                        Tugaskan diri Anda sebagai handler.
                                                    @endif
                                                </p>
                                            </div>
                                            
                                            {{-- Checkbox Visual --}}
                                            <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors"
                                                 :class="isHandled ? 'border-[#FF6F61] bg-[#FF6F61]' : 'border-gray-300 bg-white'">
                                                <svg x-show="isHandled" class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                {{-- Submit Button --}}
                                <button type="submit" 
                                        :class="{ 'opacity-50 cursor-not-allowed': !isHandled, 'hover:bg-[#E85A4F] hover:-translate-y-1 hover:shadow-xl': isHandled }"
                                        class="w-full py-4 bg-[#FF6F61] text-white font-black rounded-2xl shadow-lg shadow-orange-500/20 transition-all duration-300 flex items-center justify-center gap-2">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/></svg>
                                    Simpan Perubahan
                                </button>
                            </form>
                        </div>
                    </div>

                    {{-- 
                        DANGER ZONE (Delete with Global Modal) 
                    --}}
                    <div class="bg-white rounded-3xl p-6 shadow-sm border border-red-100 text-center">
                        <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-50 text-red-500 mb-3">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </div>
                        <h4 class="font-bold text-gray-900">Hapus Laporan</h4>
                        <p class="text-xs text-gray-500 mb-4 mt-1">Tindakan ini tidak dapat dibatalkan.</p>
                        
                        <button type="button" 
                                x-data
                                @click="$dispatch('open-confirm-modal', { 
                                    actionUrl: '{{ route('reports.destroy', $report->id) }}', 
                                    actionMethod: 'DELETE', 
                                    title: 'Hapus Laporan Permanen?', 
                                    content: 'Data ini akan hilang selamanya dari sistem. Apakah Anda yakin?', 
                                    confirmText: 'Ya, Hapus', 
                                    confirmColor: 'red' 
                                })"
                                class="w-full py-2.5 px-4 border border-red-200 text-red-600 font-bold rounded-xl hover:bg-red-50 transition-colors text-sm">
                            Hapus Permanen
                        </button>
                    </div>

                </div>
            </div>
        </div>
    </div>
</x-app-layout>
