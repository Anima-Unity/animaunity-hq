<x-app-layout>
    {{-- Config untuk Visual Radio Button (Dikonversi ke Emoji & Warna Neo-Brutalism) --}}
    @php
        $typeConfig = [
            'Vaksinasi' => ['emoji' => '💉', 'color' => '#118AB2', 'bg' => '#F0F9FF'],
            'Operasi' => ['emoji' => '🩺', 'color' => '#EF476F', 'bg' => '#FFF5F4'],
            'Checkup' => ['emoji' => '🌡️', 'color' => '#06D6A0', 'bg' => '#F0FFF4'],
            'Obat' => ['emoji' => '💊', 'color' => '#FFD166', 'bg' => '#FFFBEB'],
            'Lainnya' => ['emoji' => '📝', 'color' => '#1A1A2E', 'bg' => '#F3F4F6'],
        ];
        
        function getTypeConfig($type, $config) {
            foreach ($config as $key => $val) {
                if (stripos($type, $key) !== false) return $val;
            }
            return ['emoji' => '📝', 'color' => '#1A1A2E', 'bg' => '#FFF8F0'];
        }
    @endphp

    {{-- HEADER (Sticker Sticky) --}}
    <x-slot name="header">
        <div class="fixed top-20 left-0 right-0 z-40 bg-white border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_5px_0px_#FFD166] transition-all">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4 sm:gap-5">
                        {{-- Avatar Pasien (Sticker Box) --}}
                        <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#EF476F] border-[3px] border-[#1A1A2E] shadow-[3px_3px_0_#1A1A2E] flex items-center justify-center overflow-hidden rotate-[-2deg]">
                            @if($pet->photo_path)
                                <img src="{{ asset('storage/' . $pet->photo_path) }}" class="w-full h-full object-cover">
                            @else
                                <span class="text-white text-2xl font-black">{{ substr($pet->name, 0, 1) }}</span>
                            @endif
                        </div>
                        
                        <div>
                            <h2 class="font-black text-xl sm:text-2xl text-[#1A1A2E] uppercase tracking-tighter leading-none">
                                Edit Record
                            </h2>
                            <p class="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
                                Pasien: <span class="text-[#EF476F] border-b-2 border-[#EF476F]">{{ $pet->name }}</span>
                            </p>
                        </div>
                    </div>
                    
                    {{-- Back Button (Physical Action) --}}
                    <a href="{{ route('pets.records.index', $pet->id) }}" 
                       class="hidden sm:flex items-center justify-center px-4 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] text-[10px] font-black uppercase tracking-widest hover:bg-[#FFD166] active:translate-y-1 active:shadow-none transition-all">
                        🔙 Batal
                    </a>
                </div>
            </div>
        </div>
    </x-slot>

    {{-- MAIN CONTAINER --}}
    <div class="relative min-h-[100svh] font-sans overflow-x-hidden pt-44 lg:pt-52 pb-24" style="background-color: #FFF8F0;">
        
        {{-- DECORATIVE BACKGROUND --}}
        <div class="fixed inset-0 pointer-events-none select-none z-0">
            <div class="absolute inset-0 opacity-[0.08]" style="background-image: radial-gradient(#1A1A2E 1.2px, transparent 1.2px); background-size: 30px 30px;"></div>
        </div>

        <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            
            <form method="POST" action="{{ route('records.update', $record->id) }}" enctype="multipart/form-data">
                @csrf
                @method('PUT')

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    
                    {{-- LEFT COLUMN: Logistics --}}
                    <div class="lg:col-span-1 space-y-10">
                        
                        {{-- Card 1: Waktu & Pelaksana --}}
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-6 sm:p-8 shadow-[10px_10px_0px_#118AB2] relative">
                            <div class="absolute -top-4 left-6 px-3 py-1 bg-[#118AB2] border-2 border-[#1A1A2E] rotate-[-2deg] shadow-sm">
                                <span class="text-[9px] font-black text-white uppercase tracking-widest">LOGISTIK</span>
                            </div>

                            <div class="space-y-6 pt-2">
                                <div>
                                    <label for="record_date" class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Tanggal *</label>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-4 flex items-center text-xl pointer-events-none">📅</div>
                                        <input type="date" id="record_date" name="record_date" value="{{ old('record_date', $record->record_date->format('Y-m-d')) }}" required
                                               class="block w-full pl-12 pr-4 py-4 bg-[#F0F9FF] border-[3px] border-[#1A1A2E] rounded-2xl text-sm font-black text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#118AB2] transition-all uppercase tracking-widest">
                                    </div>
                                    <x-ui.input-error class="mt-2" :messages="$errors->get('record_date')" />
                                </div>

                                <div>
                                    <label for="vet_name" class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Dokter / Klinik</label>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-4 flex items-center text-xl pointer-events-none">👨‍⚕️</div>
                                        <input type="text" id="vet_name" name="vet_name" value="{{ old('vet_name', $record->vet_name) }}"
                                               class="block w-full pl-12 pr-4 py-4 bg-white border-[3px] border-[#1A1A2E] rounded-2xl text-sm font-black text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#FFD166] transition-all uppercase"
                                               placeholder="Klinik Dr. Hewan">
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- Card 2: Lampiran --}}
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-6 sm:p-8 shadow-[10px_10px_0px_#FFD166] relative">
                            <div class="absolute -top-4 right-6 px-3 py-1 bg-[#FFD166] border-2 border-[#1A1A2E] rotate-[2deg] shadow-sm">
                                <span class="text-[9px] font-black text-[#1A1A2E] uppercase tracking-widest">BERKAS</span>
                            </div>

                            <div class="pt-2">
                                {{-- Current File Preview (Post-it style) --}}
                                @if ($record->attachment_path)
                                    <div class="mb-6 p-4 bg-[#FFF8F0] border-[3px] border-[#1A1A2E] rounded-2xl shadow-[4px_4px_0_#1A1A2E] flex items-center gap-4 rotate-[-1deg] group">
                                        <div class="text-3xl">📎</div>
                                        <div class="flex-1 min-w-0">
                                            <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest truncate">File Tersimpan</p>
                                            <a href="{{ asset('storage/' . $record->attachment_path) }}" target="_blank" class="text-[9px] font-black text-[#EF476F] uppercase tracking-widest hover:border-b-2 hover:border-[#EF476F] truncate block mt-1">
                                                Lihat File
                                            </a>
                                        </div>
                                    </div>
                                @else
                                    <div class="mb-6 p-4 bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl text-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                        ❌ Tidak ada lampiran
                                    </div>
                                @endif

                                {{-- Upload New --}}
                                <label class="block w-full cursor-pointer group">
                                    <span class="sr-only">Pilih File Baru</span>
                                    <input type="file" id="attachment" name="attachment" 
                                           class="block w-full text-xs text-gray-500
                                                  file:mr-4 file:py-3 file:px-6
                                                  file:rounded-xl file:border-[3px] file:border-[#1A1A2E]
                                                  file:text-[10px] file:font-black file:uppercase file:tracking-widest
                                                  file:bg-white file:text-[#1A1A2E]
                                                  file:shadow-[4px_4px_0_#1A1A2E]
                                                  hover:file:translate-y-1 hover:file:shadow-none hover:file:bg-[#118AB2] hover:file:text-white
                                                  transition-all cursor-pointer"/>
                                </label>
                                <p class="text-[9px] font-black text-gray-400 mt-4 uppercase tracking-widest text-center">Note: File baru akan numpuk file lama.</p>
                                <x-ui.input-error class="mt-2" :messages="$errors->get('attachment')" />
                            </div>
                        </div>

                    </div>

                    {{-- RIGHT COLUMN: Clinical Details --}}
                    <div class="lg:col-span-2">
                        
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[3rem] p-8 sm:p-10 shadow-[12px_12px_0px_#EF476F] h-full flex flex-col relative">
                            
                            <div class="absolute -top-5 left-1/2 -translate-x-1/2 min-w-[140px] h-11 bg-[#EF476F] border-[3px] border-[#1A1A2E] rotate-1 z-20 shadow-[4px_4px_0px_#1A1A2E] flex items-center justify-center">
                                <span class="text-[10px] font-black text-white uppercase tracking-[0.3em]">KLINIS</span>
                            </div>

                            {{-- Type Selector (Bento Grid) --}}
                            <div class="mb-8 pt-4">
                                <label class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-4">Jenis Tindakan *</label>
                                <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    @foreach ($recordTypes as $typeOption)
                                        @php
                                            $style = getTypeConfig($typeOption, $typeConfig);
                                            $color = $style['color'];
                                            $bg = $style['bg'];
                                            $emoji = $style['emoji'];
                                        @endphp
                                        <label class="cursor-pointer group relative">
                                            <input type="radio" name="type" value="{{ $typeOption }}" class="peer sr-only" {{ old('type', $record->type) == $typeOption ? 'checked' : '' }}>
                                            
                                            {{-- Box Shadow Logic: Berubah warna saat dicheck --}}
                                            <div class="p-4 rounded-2xl border-[3px] border-[#1A1A2E] bg-white flex flex-col items-center justify-center gap-2 transition-all 
                                                        group-active:translate-y-1
                                                        peer-checked:bg-[{{ $bg }}] peer-checked:shadow-[4px_4px_0_{{ $color }}]">
                                                <span class="text-3xl">{{ $emoji }}</span>
                                                <span class="text-[10px] font-black uppercase tracking-widest text-[#1A1A2E]">{{ $typeOption }}</span>
                                            </div>
                                        </label>
                                    @endforeach
                                </div>
                                <x-ui.input-error class="mt-4 text-center" :messages="$errors->get('type')" />
                            </div>

                            {{-- Notes --}}
                            <div class="flex-1 mb-8">
                                <label for="notes" class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-3">Catatan Dokter / Kondisi Pasien</label>
                                <textarea id="notes" name="notes" rows="6"
                                          class="block w-full rounded-[2rem] border-[4px] border-[#1A1A2E] bg-[#FFF8F0] px-6 py-5 focus:bg-white focus:border-[#1A1A2E] focus:ring-0 focus:shadow-[6px_6px_0_#06D6A0] transition-all h-full min-h-[200px] text-base font-bold text-[#1A1A2E] resize-none"
                                          placeholder="Resep, gejala, atau jadwal kontrol selanjutnya...">{{ old('notes', $record->notes) }}</textarea>
                                <x-ui.input-error class="mt-2" :messages="$errors->get('notes')" />
                            </div>

                            {{-- Footer Actions (Mobile & Desktop) --}}
                            <div class="pt-6 border-t-[4px] border-dashed border-gray-100 flex flex-col-reverse sm:flex-row items-center justify-between gap-6">
                                
                                {{-- Delete Button --}}
                                <button type="button" onclick="if(confirm('Data hilang selamanya lho! Yakin?')) document.getElementById('delete-form').submit();"
                                        class="w-full sm:w-auto px-6 py-4 bg-white border-[3px] border-[#EF476F] text-[#EF476F] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#EF476F] hover:text-white hover:shadow-[4px_4px_0_#1A1A2E] transition-all flex items-center justify-center gap-2">
                                    <span>🗑️</span> Hapus
                                </button>

                                {{-- Save Button --}}
                                <button type="submit" 
                                        class="w-full sm:w-auto px-10 py-4 bg-[#06D6A0] text-white border-[4px] border-[#1A1A2E] rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-[6px_6px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center gap-2">
                                    <span>💾</span> Update Data
                                </button>
                            </div>

                        </div>
                    </div>

                </div>
            </form>

            {{-- Hidden Delete Form --}}
            <form id="delete-form" action="{{ route('records.destroy', $record->id) }}" method="POST" class="hidden">
                @csrf
                @method('DELETE')
            </form>

        </div>
    </div>
</x-app-layout>
