<x-app-layout>
    {{-- Custom Styles for Brutalist Elements --}}
    <style>
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #1A1A2E; border-radius: 10px; }
        
        @keyframes wiggle {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
        }
        .animate-wiggle { animation: wiggle 3s ease-in-out infinite; }
    </style>

    <div class="min-h-screen bg-[#FFF8F0] pb-20 font-sans selection:bg-[#EF476F] selection:text-white">

        {{-- ==================================================================
             1. HEADER & HERO SECTION
             ================================================================== --}}
        <div class="relative bg-[#118AB2] pb-24 lg:pb-32 border-b-[6px] border-[#1A1A2E] overflow-hidden z-10" style="background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px);">
            
            {{-- Floating Emojis --}}
            <div class="absolute top-10 right-20 text-6xl animate-wiggle hidden md:block opacity-80">🩺</div>
            <div class="absolute bottom-10 left-20 text-5xl animate-wiggle hidden md:block opacity-80" style="animation-delay: 1s;">🗓️</div>

            {{-- Navbar Content --}}
            <div class="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 pt-10">
                <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    
                    {{-- Profile Info --}}
                    <div class="flex items-center gap-6 w-full md:w-auto">
                        {{-- Avatar Sticker --}}
                        <div class="relative">
                            <div class="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-white border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#1A1A2E] p-2 rotate-2 hover:rotate-0 transition-transform">
                                <div class="w-full h-full rounded-xl bg-[#FFF5F4] flex items-center justify-center text-4xl border-[2px] border-dashed border-[#1A1A2E]/30">
                                    👨‍⚕️
                                </div>
                            </div>
                            <div class="absolute -bottom-2 -right-2 bg-[#06D6A0] border-[3px] border-[#1A1A2E] px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] rotate-6">
                                Aktif
                            </div>
                        </div>
                        
                        <div class="text-white">
                            <p class="inline-block bg-[#1A1A2E] text-[#FFD166] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md border-[2px] border-[#1A1A2E] shadow-[2px_2px_0px_#FFD166] mb-3 -rotate-1">
                                Dashboard Dokter
                            </p>
                            <h1 class="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-3" style="-webkit-text-stroke: 1px #1A1A2E;">
                                Dr. {{ Auth::user()->name }}
                            </h1>
                            <div class="flex flex-wrap items-center gap-3 text-[#1A1A2E] text-xs font-black uppercase tracking-widest">
                                <span class="bg-white px-3 py-1.5 rounded-lg border-[3px] border-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] rotate-1">
                                    {{ $doctorProfile->specialization ?? 'Dokter Umum' }}
                                </span>
                                <span class="bg-[#06D6A0] px-3 py-1.5 rounded-lg border-[3px] border-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] -rotate-1">
                                    ✅ Terverifikasi
                                </span>
                            </div>
                        </div>
                    </div>

                    {{-- Quick Actions --}}
                    <div class="flex gap-3">
                        <a href="#" class="bg-white text-[#1A1A2E] border-[4px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all">
                            Edit Profil ✏️
                        </a>
                    </div>
                </div>
            </div>
        </div>

        {{-- ==================================================================
             2. ALERTS & CONTENT
             ================================================================== --}}
        <div class="max-w-7xl mx-auto px-6 lg:px-8 -mt-12 relative z-30">

            {{-- Content Grid --}}
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
                
                {{-- LEFT COLUMN: Schedule List --}}
                <div class="lg:col-span-2 space-y-8">
                    
                    {{-- Header Section (Sticker Card) --}}
                    <div class="bg-white rounded-[2rem] p-6 sm:p-8 border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 -rotate-1">
                        <div>
                            <h3 class="text-2xl font-black text-[#1A1A2E] uppercase tracking-tighter flex items-center gap-3">
                                <span class="text-3xl">🗓️</span> Jadwal Praktik
                            </h3>
                            <p class="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-2 border-t-[3px] border-dashed border-[#1A1A2E]/20 pt-2 inline-block">
                                Kelola ketersediaan waktu konsultasi Anda.
                            </p>
                        </div>
                        <div class="text-center px-6 py-3 bg-[#FFD166] rounded-xl border-[4px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] rotate-3 shrink-0">
                            <span class="block text-3xl font-black text-[#1A1A2E] leading-none mb-1">{{ $schedules->count() }}</span>
                            <span class="text-[9px] font-black text-[#1A1A2E] uppercase tracking-widest">Slot Aktif</span>
                        </div>
                    </div>

                    {{-- List --}}
                    <div class="space-y-4">
                        @forelse ($schedules as $schedule)
                            <div class="group bg-white rounded-2xl p-4 border-[4px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300 flex items-center justify-between">
                                
                                <div class="flex items-center gap-4">
                                    {{-- Icon Hari --}}
                                    <div class="w-14 h-14 bg-[#F9FAFB] border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-2xl group-hover:bg-[#06D6A0] transition-colors -rotate-3 group-hover:rotate-0">
                                        ⏰
                                    </div>
                                    
                                    {{-- Detail Jadwal --}}
                                    <div>
                                        @php
                                            $days = [
                                                'Monday' => 'Senin', 'Tuesday' => 'Selasa', 'Wednesday' => 'Rabu', 
                                                'Thursday' => 'Kamis', 'Friday' => 'Jumat', 'Saturday' => 'Sabtu', 'Sunday' => 'Minggu'
                                            ];
                                            $displayDay = $days[$schedule->day_of_week] ?? $schedule->day_of_week;
                                        @endphp
                                        
                                        <h4 class="text-lg font-black text-[#1A1A2E] uppercase tracking-tighter">{{ $displayDay }}</h4>
                                        <div class="flex items-center gap-2 text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mt-1">
                                            <span class="bg-[#F0F9FF] border-[2px] border-[#1A1A2E] px-2 py-1 rounded-md">
                                                {{ date('H:i', strtotime($schedule->start_time)) }}
                                            </span>
                                            <span>➡️</span>
                                            <span class="bg-[#FFF5F4] border-[2px] border-[#1A1A2E] px-2 py-1 rounded-md">
                                                {{ date('H:i', strtotime($schedule->end_time)) }}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {{-- Action Button (Delete dengan Global Modal) --}}
                                <button type="button" 
                                        x-data
                                        @click="$dispatch('open-confirm-modal', { 
                                            actionUrl: '{{ route('doctor.schedules.destroy', $schedule->id) }}', 
                                            actionMethod: 'DELETE', 
                                            title: 'Hapus Jadwal {{ $displayDay }}?', 
                                            content: 'Anda yakin ingin menghapus jam praktik {{ date('H:i', strtotime($schedule->start_time)) }} - {{ date('H:i', strtotime($schedule->end_time)) }}? Pasien tidak bisa booking di jam ini lagi.', 
                                            confirmText: 'Ya, Hapus', 
                                            confirmColor: 'red' 
                                        })"
                                        class="w-12 h-12 flex items-center justify-center bg-white border-[3px] border-[#1A1A2E] rounded-xl text-xl shadow-[4px_4px_0px_#1A1A2E] hover:bg-[#EF476F] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all group-hover:bg-[#FFF5F4]" 
                                        title="Hapus Jadwal">
                                    🗑️
                                </button>
                            </div>
                        @empty
                            {{-- Empty State (Poster) --}}
                            <div class="bg-white rounded-[2rem] border-[6px] border-dashed border-[#1A1A2E] p-12 text-center rotate-1 shadow-[12px_12px_0px_#FFD166]">
                                <div class="w-24 h-24 bg-[#FFF5F4] border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#EF476F] rounded-3xl flex items-center justify-center mx-auto mb-6 text-5xl -rotate-6 animate-wiggle">
                                    📭
                                </div>
                                <h3 class="text-2xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-2">Jadwal Masih Kosong!</h3>
                                <p class="text-[10px] font-black text-gray-500 uppercase tracking-widest max-w-sm mx-auto leading-relaxed border-t-[3px] border-dashed border-[#1A1A2E]/20 pt-4">
                                    Tambahkan hari dan jam praktik Anda di sebelah kanan agar pasien dapat mulai melihat ketersediaan Anda.
                                </p>
                            </div>
                        @endforelse
                    </div>

                </div>

                {{-- RIGHT COLUMN: Add Form (Sticky) --}}
                <div class="lg:col-span-1 relative z-40">
                    <div class="bg-[#FFD166] rounded-[2rem] shadow-[12px_12px_0px_#1A1A2E] border-[4px] border-[#1A1A2E] p-6 sm:p-8 sticky top-32 rotate-1">
                        
                        <div class="flex items-center gap-4 mb-8 border-b-[4px] border-[#1A1A2E] pb-4">
                            <div class="w-14 h-14 rounded-xl bg-white border-[4px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] flex items-center justify-center text-2xl -rotate-6">
                                ➕
                            </div>
                            <h4 class="font-black text-2xl text-[#1A1A2E] uppercase tracking-tighter leading-none">Tambah<br>Jadwal</h4>
                        </div>
                        
                        <form method="POST" action="{{ route('doctor.schedules.store') }}" class="space-y-6">
                            @csrf
                            
                            {{-- Hari Select (Custom Animated Dropdown - Brutalist) --}}
                            <div class="space-y-2" 
                                 x-data="{ 
                                    open: false,
                                    selected: '{{ old('day_of_week', 'Monday') }}',
                                    options: [
                                        { value: 'Monday', label: 'Senin' },
                                        { value: 'Tuesday', label: 'Selasa' },
                                        { value: 'Wednesday', label: 'Rabu' },
                                        { value: 'Thursday', label: 'Kamis' },
                                        { value: 'Friday', label: 'Jumat' },
                                        { value: 'Saturday', label: 'Sabtu' },
                                        { value: 'Sunday', label: 'Minggu' }
                                    ],
                                    get selectedLabel() {
                                        return this.options.find(o => o.value === this.selected)?.label || 'Pilih Hari';
                                    },
                                    select(value) {
                                        this.selected = value;
                                        this.open = false;
                                    }
                                 }"
                                 @click.away="open = false">
                                
                                <label class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest ml-1">Hari Praktik</label>
                                
                                <div class="relative">
                                    <input type="hidden" name="day_of_week" :value="selected">

                                    {{-- Trigger Button --}}
                                    <button type="button" 
                                            @click="open = !open"
                                            class="relative w-full pl-5 pr-10 py-4 text-left border-[3px] border-[#1A1A2E] rounded-xl cursor-pointer focus:outline-none transition-all duration-200 uppercase font-black text-sm tracking-wide"
                                            :class="open ? 'bg-white shadow-none translate-x-1 translate-y-1' : 'bg-[#F9FAFB] shadow-[4px_4px_0px_#1A1A2E] hover:bg-white'">
                                        
                                        <span class="block truncate text-[#1A1A2E]" x-text="selectedLabel"></span>
                                        
                                        <span class="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                                            <span class="text-lg transition-transform duration-300" :class="{'rotate-180': open}">👇</span>
                                        </span>
                                    </button>

                                    {{-- Dropdown Menu --}}
                                    <div x-show="open"
                                         x-transition:enter="transition ease-out duration-200"
                                         x-transition:enter-start="opacity-0 translate-y-2 scale-95"
                                         x-transition:enter-end="opacity-100 translate-y-0 scale-100"
                                         x-transition:leave="transition ease-in duration-150"
                                         x-transition:leave-start="opacity-100 translate-y-0 scale-100"
                                         x-transition:leave-end="opacity-0 translate-y-2 scale-95"
                                         class="absolute z-50 mt-3 w-full bg-white border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] rounded-xl py-2 overflow-hidden origin-top"
                                         style="display: none;">
                                        
                                        <ul class="max-h-60 overflow-auto custom-scrollbar">
                                            <template x-for="option in options" :key="option.value">
                                                <li @click="select(option.value)"
                                                    class="cursor-pointer select-none relative py-3 pl-5 pr-9 text-sm transition-colors duration-150 border-b-[2px] border-dashed border-gray-100 last:border-none uppercase font-black tracking-wide"
                                                    :class="selected === option.value ? 'bg-[#1A1A2E] text-[#FFD166]' : 'text-[#1A1A2E] hover:bg-[#F0F9FF]'">
                                                    
                                                    <span class="block truncate" x-text="option.label"></span>

                                                    <span x-show="selected === option.value"
                                                          class="absolute inset-y-0 right-0 flex items-center pr-4 text-xl">
                                                        ✅
                                                    </span>
                                                </li>
                                            </template>
                                        </ul>
                                    </div>
                                </div>
                                <x-ui.input-error :messages="$errors->get('day_of_week')" class="mt-1" />
                            </div>

                            {{-- Time Grid --}}
                            <div class="grid grid-cols-2 gap-4">
                                <div class="space-y-2">
                                    <label for="start_time" class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest ml-1">Mulai</label>
                                    <input type="time" id="start_time" name="start_time" value="{{ old('start_time') }}" required
                                        class="block w-full px-4 py-4 border-[3px] border-[#1A1A2E] bg-[#F9FAFB] rounded-xl text-sm font-black text-[#1A1A2E] focus:bg-white focus:ring-0 shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase tracking-widest">
                                    <x-ui.input-error :messages="$errors->get('start_time')" class="mt-1" />
                                </div>
                                <div class="space-y-2">
                                    <label for="end_time" class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest ml-1">Selesai</label>
                                    <input type="time" id="end_time" name="end_time" value="{{ old('end_time') }}" required
                                        class="block w-full px-4 py-4 border-[3px] border-[#1A1A2E] bg-[#F9FAFB] rounded-xl text-sm font-black text-[#1A1A2E] focus:bg-white focus:ring-0 shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase tracking-widest">
                                    <x-ui.input-error :messages="$errors->get('end_time')" class="mt-1" />
                                </div>
                            </div>
                            
                            {{-- Submit Button --}}
                            <button type="submit" 
                                class="w-full flex justify-center items-center gap-3 bg-[#06D6A0] text-[#1A1A2E] font-black uppercase tracking-widest text-sm py-5 rounded-xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all mt-8 group">
                                <span class="text-2xl group-hover:rotate-12 transition-transform">💾</span>
                                Simpan Jadwal
                            </button>
                        </form>
                    </div>
                </div>
                
            </div>
        </div>
    </div>
</x-app-layout>
