<x-app-layout>
    {{-- 
        Logic Mapping Icon & Warna untuk Tipe Medis 
        Agar tampilan Radio Button dinamis tapi tetap cantik
    --}}
    @php
        $typeConfig = [
            'Vaksinasi' => ['icon' => 'shield-check', 'color' => 'blue'],
            'Operasi' => ['icon' => 'scalpel', 'color' => 'rose'], // Scalpel icon replacement
            'Checkup' => ['icon' => 'heart', 'color' => 'emerald'],
            'Obat' => ['icon' => 'sparkles', 'color' => 'amber'],
            'Lainnya' => ['icon' => 'document', 'color' => 'gray'],
        ];
        
        // Fallback function
        function getTypeConfig($type, $config) {
            foreach ($config as $key => $val) {
                if (stripos($type, $key) !== false) return $val;
            }
            return ['icon' => 'clipboard', 'color' => 'gray'];
        }
    @endphp

    <x-slot name="header">
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
                {{-- Pet Context Avatar --}}
                <div class="h-12 w-12 rounded-xl bg-coral-50 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
                    @if($pet->photo_path)
                        <img src="{{ asset('storage/' . $pet->photo_path) }}" class="w-full h-full object-cover">
                    @else
                        <span class="text-coral-600 font-bold">{{ substr($pet->name, 0, 1) }}</span>
                    @endif
                </div>
                <div>
                    <h2 class="font-bold text-xl text-gray-900 leading-tight">
                        Catat Medis Baru
                    </h2>
                    <p class="text-xs text-gray-500 font-medium mt-0.5">Untuk Pasien: <span class="text-coral-600 font-bold">{{ $pet->name }}</span></p>
                </div>
            </div>
            <a href="{{ route('pets.records.index', $pet->id) }}" class="text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors">
                Batal
            </a>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50/50 min-h-screen">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <form method="POST" action="{{ route('pets.records.store', $pet->id) }}" enctype="multipart/form-data">
                @csrf

                <div class="space-y-6">
                    
                    {{-- CARD 1: LOGISTIK (Waktu & Dokter) --}}
                    <div class="bg-white rounded-2xl p-6 sm:p-8 shadow-sm ring-1 ring-gray-900/5">
                        <div class="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                            <div class="p-2 bg-gray-100 rounded-lg text-gray-500">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                            </div>
                            <h3 class="text-lg font-bold text-gray-900">Waktu & Pelaksana</h3>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {{-- Tanggal --}}
                            <div>
                                <label for="record_date" class="block text-sm font-bold text-gray-700 mb-2">Tanggal Tindakan <span class="text-coral-500">*</span></label>
                                <input type="date" id="record_date" name="record_date" value="{{ old('record_date', date('Y-m-d')) }}" required
                                       class="block w-full rounded-xl border-gray-200 px-4 py-3 focus:border-coral-500 focus:ring-coral-500 transition-all">
                                <x-ui.input-error class="mt-2" :messages="$errors->get('record_date')" />
                            </div>

                            {{-- Dokter --}}
                            <div>
                                <label for="vet_name" class="block text-sm font-bold text-gray-700 mb-2">Nama Dokter / Klinik</label>
                                <div class="relative">
                                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                                    </div>
                                    <input type="text" id="vet_name" name="vet_name" value="{{ old('vet_name') }}"
                                           class="block w-full pl-11 pr-4 py-3 rounded-xl border-gray-200 focus:border-coral-500 focus:ring-coral-500 transition-all"
                                           placeholder="Contoh: Drh. Budi">
                                </div>
                                <x-ui.input-error class="mt-2" :messages="$errors->get('vet_name')" />
                            </div>
                        </div>
                    </div>

                    {{-- CARD 2: DETAIL MEDIS (Jenis & Catatan) --}}
                    <div class="bg-white rounded-2xl p-6 sm:p-8 shadow-sm ring-1 ring-gray-900/5">
                        <div class="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                            <div class="p-2 bg-gray-100 rounded-lg text-gray-500">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                            </div>
                            <h3 class="text-lg font-bold text-gray-900">Detail Medis</h3>
                        </div>

                        {{-- Visual Radio Group for Type --}}
                        <div class="mb-6">
                            <label class="block text-sm font-bold text-gray-700 mb-3">Jenis Tindakan <span class="text-coral-500">*</span></label>
                            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                @foreach ($recordTypes as $typeOption)
                                    @php
                                        $style = getTypeConfig($typeOption, $typeConfig);
                                        $color = $style['color'];
                                    @endphp
                                    <label class="cursor-pointer relative">
                                        <input type="radio" name="type" value="{{ $typeOption }}" class="peer sr-only" {{ old('type') == $typeOption ? 'checked' : '' }} required>
                                        <div class="p-3 rounded-xl border border-gray-200 bg-gray-50 flex flex-col items-center justify-center gap-2 hover:bg-white hover:border-{{ $color }}-400 transition-all peer-checked:bg-{{ $color }}-50 peer-checked:border-{{ $color }}-500 peer-checked:text-{{ $color }}-700 h-full">
                                            {{-- Icon Logic (Simplified SVG) --}}
                                            @if($style['icon'] == 'shield-check')
                                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                                            @elseif($style['icon'] == 'heart')
                                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                                            @elseif($style['icon'] == 'scalpel')
                                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.829-2.829a6 6 0 010-8.485 6 6 0 018.485 0L12 12.728zM12 12.728l-2.829 2.829a6 6 0 01-8.485 0 6 6 0 010-8.485l5.657 5.657"/></svg>
                                            @else
                                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>
                                            @endif
                                            
                                            <span class="text-xs font-bold text-center">{{ $typeOption }}</span>
                                        </div>
                                    </label>
                                @endforeach
                            </div>
                            <x-ui.input-error class="mt-2" :messages="$errors->get('type')" />
                        </div>

                        {{-- Notes --}}
                        <div>
                            <label for="notes" class="block text-sm font-bold text-gray-700 mb-2">Catatan / Diagnosis / Resep</label>
                            <textarea id="notes" name="notes" rows="4"
                                      class="block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3 focus:bg-white focus:border-coral-500 focus:ring-coral-500 transition-all"
                                      placeholder="Tulis detail pemeriksaan, obat yang diberikan, atau instruksi perawatan...">{{ old('notes') }}</textarea>
                            <x-ui.input-error class="mt-2" :messages="$errors->get('notes')" />
                        </div>
                    </div>

                    {{-- CARD 3: LAMPIRAN --}}
                    <div class="bg-white rounded-2xl p-6 sm:p-8 shadow-sm ring-1 ring-gray-900/5">
                        <div class="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                            <div class="p-2 bg-gray-100 rounded-lg text-gray-500">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/></svg>
                            </div>
                            <h3 class="text-lg font-bold text-gray-900">Lampiran File</h3>
                        </div>

                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-2">Upload Dokumen (Opsional)</label>
                            <label for="attachment" 
                                   class="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-blue-50 hover:border-blue-400 transition-all group">
                                
                                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                                    <svg class="w-8 h-8 mb-2 text-gray-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
                                    <p class="text-sm text-gray-500 group-hover:text-blue-600 font-medium"><span class="font-bold">Klik untuk upload</span> hasil lab, rontgen, atau resep</p>
                                    <p class="text-xs text-gray-400 mt-1">PDF, JPG, PNG (Max 5MB)</p>
                                    <p id="file-name" class="text-xs text-emerald-600 font-bold mt-2 hidden"></p>
                                </div>
                                <input id="attachment" name="attachment" type="file" class="hidden" onchange="showFileName(this)" />
                            </label>
                            <x-ui.input-error class="mt-2" :messages="$errors->get('attachment')" />
                        </div>
                    </div>

                    {{-- ACTION BUTTONS --}}
                    <div class="flex justify-end pt-4">
                        <button type="submit" 
                                class="w-full sm:w-auto px-8 py-3.5 bg-coral-600 hover:bg-coral-700 text-white font-bold rounded-xl shadow-lg shadow-coral-500/20 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                            Simpan Catatan
                        </button>
                    </div>

                </div>
            </form>
        </div>
    </div>

    <script>
        function showFileName(input) {
            const fileNameDisplay = document.getElementById('file-name');
            if (input.files && input.files[0]) {
                fileNameDisplay.textContent = 'File terpilih: ' + input.files[0].name;
                fileNameDisplay.classList.remove('hidden');
            } else {
                fileNameDisplay.classList.add('hidden');
            }
        }
    </script>
</x-app-layout>

