<x-app-layout>
    {{-- SUB-HEADER (Neo-Brutalism Sticky) --}}
    <x-slot name="header">
        <div class="fixed top-20 left-0 right-0 z-40 bg-white border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_5px_0px_#FFD166] transition-all">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4">
                        {{-- Icon Box --}}
                        <div class="w-12 h-12 rounded-2xl bg-[#EF476F] border-[3px] border-[#1A1A2E] shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center text-2xl rotate-[-2deg]">
                            🐾
                        </div>
                        <div>
                            <h2 class="font-black text-xl sm:text-2xl text-[#1A1A2E] uppercase tracking-tighter leading-none">
                                Tambah Pasukan
                            </h2>
                            <p class="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
                                Daftarin Anabul Buat Adopsi
                            </p>
                        </div>
                    </div>
                    
                    <a href="{{ route('home') }}" class="hidden sm:flex items-center justify-center px-4 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] text-[10px] font-black uppercase tracking-widest hover:bg-[#FFD166] active:translate-y-1 active:shadow-none transition-all">
                        ✖ Batal
                    </a>
                </div>
            </div>
        </div>
    </x-slot>

    {{-- MAIN CONTAINER --}}
    <div class="relative min-h-[100svh] font-sans overflow-x-hidden pt-44 lg:pt-52 pb-24" style="background-color: #FFF8F0;">
        
        {{-- DECORATIVE BACKGROUND --}}
        <div class="fixed inset-0 pointer-events-none select-none z-0 opacity-[0.08]" 
             style="background-image: radial-gradient(#1A1A2E 1.5px, transparent 1.5px); background-size: 30px 30px;">
        </div>

        <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            
            <form method="POST" action="{{ route('shelter-pets.store') }}" enctype="multipart/form-data">
                @csrf

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    
                    {{-- LEFT COLUMN: Visual & Hardware --}}
                    <div class="lg:col-span-4 space-y-10 lg:sticky lg:top-48">
                        
                        {{-- Photo Upload (Polaroid Card) --}}
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-6 shadow-[10px_10px_0px_#118AB2] relative overflow-visible rotate-[-1deg]">
                            
                            {{-- Tape Label --}}
                            <div class="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#118AB2] border-[3px] border-[#1A1A2E] rotate-[2deg] z-20 shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
                                <span class="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none">PAS FOTO</span>
                            </div>

                            <div class="relative mt-4 mx-auto w-full aspect-square max-w-[280px]">
                                <label for="photo" class="relative block w-full h-full rounded-[2rem] border-[4px] border-dashed border-[#1A1A2E] bg-[#FFF8F0] hover:bg-white transition-all cursor-pointer overflow-hidden group shadow-inner">
                                    
                                    <input id="photo" name="photo" type="file" class="hidden" accept="image/*" onchange="previewImage(this)">
                                    
                                    {{-- Placeholder --}}
                                    <div id="photo-placeholder" class="absolute inset-0 flex flex-col items-center justify-center transition-all group-hover:scale-110">
                                        <span class="text-6xl mb-3">📸</span>
                                        <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest">Klik Buat Upload</p>
                                        <p class="text-[8px] font-bold text-gray-400 mt-1 uppercase">Maks 2MB (JPG/PNG)</p>
                                    </div>

                                    {{-- Image Preview --}}
                                    <img id="photo-preview" class="absolute inset-0 w-full h-full object-cover hidden" />
                                    
                                    {{-- Change Overlay --}}
                                    <div id="photo-overlay" class="absolute inset-0 bg-[#1A1A2E]/60 hidden items-center justify-center group-hover:flex transition-all">
                                        <span class="px-4 py-2 bg-[#EF476F] border-[2px] border-[#1A1A2E] rounded-xl text-white text-[10px] font-black uppercase tracking-widest shadow-[3px_3px_0_#1A1A2E]">
                                            Ganti Foto
                                        </span>
                                    </div>
                                </label>
                            </div>
                            <x-ui.input-error class="mt-4 text-center" :messages="$errors->get('photo')" />
                        </div>

                        {{-- Microchip ID (Hardware Sticker) --}}
                        <div class="bg-white border-[4px] border-[#1A1A2E] rounded-2xl p-6 shadow-[6px_6px_0_#1A1A2E] relative rotate-[1deg]">
                            <div class="flex items-center gap-3 mb-4 border-b-2 border-dashed border-gray-200 pb-2">
                                <span class="text-xl">🏷️</span>
                                <label for="microchip_id" class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Microchip ID</label>
                            </div>
                            <input type="text" id="microchip_id" name="microchip_id" value="{{ old('microchip_id') }}"
                                   class="block w-full border-0 border-b-[4px] border-[#1A1A2E] focus:border-[#EF476F] focus:ring-0 px-0 py-2 bg-transparent font-mono font-black text-lg text-[#1A1A2E] placeholder-gray-300 transition-all uppercase"
                                   placeholder="XXXX-XXXX-XXXX">
                            <x-ui.input-error class="mt-2" :messages="$errors->get('microchip_id')" />
                        </div>

                    </div>

                    {{-- RIGHT COLUMN: Bio Data --}}
                    <div class="lg:col-span-8 space-y-10">
                        
                        {{-- Card 1: Primary Identity --}}
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[3rem] p-8 sm:p-10 shadow-[12px_12px_0px_#EF476F] relative overflow-visible">
                            
                            {{-- Tape Label --}}
                            <div class="absolute -top-5 left-10 px-6 py-2 bg-[#EF476F] border-[3px] border-[#1A1A2E] rotate-[-2deg] z-20 shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
                                <span class="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none">DATA UTAMA</span>
                            </div>

                            <div class="space-y-8 pt-4">
                                {{-- Name (Large Input) --}}
                                <div class="group">
                                    <label for="name" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-3">Nama Panggilan *</label>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-4 flex items-center text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">🏷️</div>
                                        <input type="text" id="name" name="name" value="{{ old('name') }}" required autofocus
                                               class="block w-full pl-14 pr-4 py-5 bg-[#FFF8F0] border-[4px] border-[#1A1A2E] rounded-2xl text-xl font-black text-[#1A1A2E] placeholder-gray-300 focus:bg-white focus:border-[#1A1A2E] focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#EF476F] transition-all uppercase"
                                               placeholder="SIAPA NAMA SI GEMOY?">
                                    </div>
                                    <x-ui.input-error class="mt-2" :messages="$errors->get('name')" />
                                </div>

                                {{-- Species & Breed Grid --}}
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    <div class="group">
                                        <label for="species" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2">Spesies *</label>
                                        <div class="relative">
                                            <div class="absolute inset-y-0 left-4 flex items-center text-xl pointer-events-none">🐾</div>
                                            <input type="text" id="species" name="species" value="{{ old('species') }}" required
                                                class="block w-full pl-12 pr-4 py-4 bg-white border-[3px] border-[#1A1A2E] rounded-xl font-bold text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#118AB2] transition-all"
                                                placeholder="Kucing, Anjing...">
                                        </div>
                                        <x-ui.input-error class="mt-2" :messages="$errors->get('species')" />
                                    </div>
                                    <div class="group">
                                        <label for="breed" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2">Ras / Breed</label>
                                        <div class="relative">
                                            <div class="absolute inset-y-0 left-4 flex items-center text-xl pointer-events-none">🧬</div>
                                            <input type="text" id="breed" name="breed" value="{{ old('breed') }}"
                                                   class="block w-full pl-12 pr-4 py-4 bg-white border-[3px] border-[#1A1A2E] rounded-xl font-bold text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#FFD166] transition-all"
                                                   placeholder="Persia, Domestik...">
                                        </div>
                                        <x-ui.input-error class="mt-2" :messages="$errors->get('breed')" />
                                    </div>
                                </div>

                                {{-- Gender Selection (Tactile Buttons) --}}
                                <div>
                                    <label class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-4">Jenis Kelamin *</label>
                                    <div class="grid grid-cols-3 gap-4">
                                        
                                        {{-- Male --}}
                                        <label class="cursor-pointer group relative">
                                            <input type="radio" name="gender" value="male" class="peer sr-only" {{ old('gender') == 'male' ? 'checked' : '' }} required>
                                            <div class="p-4 rounded-2xl border-[3px] border-[#1A1A2E] bg-white flex flex-col items-center justify-center gap-2 transition-all 
                                                        group-active:translate-y-1 
                                                        peer-checked:bg-[#118AB2] peer-checked:text-white peer-checked:shadow-[4px_4px_0_#1A1A2E]">
                                                <span class="text-3xl">👦</span>
                                                <span class="text-[10px] font-black uppercase tracking-widest">Jantan</span>
                                            </div>
                                        </label>

                                        {{-- Female --}}
                                        <label class="cursor-pointer group relative">
                                            <input type="radio" name="gender" value="female" class="peer sr-only" {{ old('gender') == 'female' ? 'checked' : '' }}>
                                            <div class="p-4 rounded-2xl border-[3px] border-[#1A1A2E] bg-white flex flex-col items-center justify-center gap-2 transition-all 
                                                        group-active:translate-y-1 
                                                        peer-checked:bg-[#EF476F] peer-checked:text-white peer-checked:shadow-[4px_4px_0_#1A1A2E]">
                                                <span class="text-3xl">👧</span>
                                                <span class="text-[10px] font-black uppercase tracking-widest">Betina</span>
                                            </div>
                                        </label>

                                        {{-- Unknown --}}
                                        <label class="cursor-pointer group relative">
                                            <input type="radio" name="gender" value="unknown" class="peer sr-only" {{ old('gender') == 'unknown' ? 'checked' : '' }}>
                                            <div class="p-4 rounded-2xl border-[3px] border-[#1A1A2E] bg-white flex flex-col items-center justify-center gap-2 transition-all 
                                                        group-active:translate-y-1 
                                                        peer-checked:bg-gray-800 peer-checked:text-white peer-checked:shadow-[4px_4px_0_#1A1A2E]">
                                                <span class="text-3xl">❓</span>
                                                <span class="text-[10px] font-black uppercase tracking-widest">Misteri</span>
                                            </div>
                                        </label>
                                    </div>
                                    <x-ui.input-error class="mt-4 text-center" :messages="$errors->get('gender')" />
                                </div>

                            </div>
                        </div>

                        {{-- Card 2: Physical Details --}}
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[3rem] p-8 sm:p-10 shadow-[12px_12px_0px_#06D6A0] relative overflow-visible">
                            
                            {{-- Tape Label --}}
                            <div class="absolute -top-5 right-10 px-6 py-2 bg-[#06D6A0] border-[3px] border-[#1A1A2E] rotate-[3deg] z-20 shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
                                <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-[0.2em] leading-none">DETAIL FISIK</span>
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8 pt-4">
                                <div>
                                    <label for="color" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2">Warna / Pola</label>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-4 flex items-center text-xl pointer-events-none">🎨</div>
                                        <input type="text" id="color" name="color" value="{{ old('color') }}"
                                               class="block w-full pl-12 pr-4 py-4 bg-white border-[3px] border-[#1A1A2E] rounded-xl font-bold text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#EF476F] transition-all"
                                               placeholder="Hitam, Belang...">
                                    </div>
                                </div>
                                <div>
                                    <label for="date_of_birth" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2">Estimasi Lahir</label>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-4 flex items-center text-xl pointer-events-none">🎂</div>
                                        <input type="date" id="date_of_birth" name="date_of_birth" value="{{ old('date_of_birth') }}"
                                               class="block w-full pl-12 pr-4 py-4 bg-white border-[3px] border-[#1A1A2E] rounded-xl font-bold text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#FFD166] transition-all uppercase">
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label for="distinctive_features" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-3">Ciri Khas & Catatan Medis</label>
                                <textarea id="distinctive_features" name="distinctive_features" rows="4"
                                          class="block w-full rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-[#FFF8F0] px-6 py-5 focus:bg-white focus:border-[#1A1A2E] focus:ring-0 focus:shadow-[6px_6px_0_#118AB2] transition-all resize-none text-sm font-bold text-[#1A1A2E] leading-relaxed"
                                          placeholder="Contoh: Ekor bengkok, telinga sobek dikit, udah vaksin rabies..."></textarea>
                            </div>
                        </div>

                        {{-- ACTIONS --}}
                        <div class="flex flex-col sm:flex-row items-center gap-6 pt-6">
                            <button type="submit" 
                                    class="w-full sm:w-auto px-10 py-5 bg-[#06D6A0] text-[#1A1A2E] border-[5px] border-[#1A1A2E] rounded-[2rem] font-black text-lg uppercase tracking-[0.2em] shadow-[10px_10px_0px_#1A1A2E] active:translate-y-2 active:translate-x-2 active:shadow-none transition-all flex items-center justify-center gap-3">
                                <span>💾</span> SIMPAN DATA
                            </button>
                            
                            <a href="{{ route('home') }}" class="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-[#EF476F] transition-colors border-b-2 border-transparent hover:border-[#EF476F] pb-1">
                                Batalkan Proses
                            </a>
                        </div>

                    </div>
                </div>
            </form>

        </div>
    </div>

    {{-- Script Image Preview (Tetap Original Fungsionalitas) --}}
    <script>
        function previewImage(input) {
            const file = input.files[0];
            const preview = document.getElementById('photo-preview');
            const placeholder = document.getElementById('photo-placeholder');
            const overlay = document.getElementById('photo-overlay');

            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    preview.src = e.target.result;
                    preview.classList.remove('hidden');
                    placeholder.classList.add('hidden');
                }
                reader.readAsDataURL(file);
            }
        }
    </script>
</x-app-layout>
