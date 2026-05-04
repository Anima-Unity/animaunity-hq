<x-app-layout>
    {{-- SUB-HEADER (Neo-Brutalism Sticky) --}}
    <x-slot name="header">
        <div class="fixed top-20 left-0 right-0 z-40 bg-white border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_5px_0px_#FFD166] transition-all">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4">
                        {{-- Back Button --}}
                        <a href="{{ route('pets.index') }}" 
                           class="flex items-center justify-center w-12 h-12 rounded-2xl bg-white border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:bg-[#FFD166] active:translate-y-1 active:shadow-none transition-all">
                            <span class="text-xl leading-none">🔙</span>
                        </a>
                        
                        <div>
                            <h2 class="font-black text-xl sm:text-2xl text-[#1A1A2E] uppercase tracking-tighter leading-none">
                                Edit: <span class="text-[#EF476F]">{{ $pet->name }}</span>
                            </h2>
                            <p class="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Update Data Pasukan</p>
                        </div>
                    </div>

                    {{-- Save Button (Di Pindah ke Atas biar gampang akses) --}}
                    <button type="submit" form="edit-pet-form" 
                            class="hidden sm:flex items-center gap-2 px-6 py-3 bg-[#06D6A0] text-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] text-[10px] font-black uppercase tracking-widest hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                        <span>💾</span> Simpan
                    </button>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="relative min-h-[100svh] font-sans overflow-x-hidden pt-44 lg:pt-52 pb-24" style="background-color: #FFF8F0;">
        
        {{-- DECORATIVE BACKGROUND --}}
        <div class="fixed inset-0 pointer-events-none select-none z-0">
            <div class="absolute inset-0 opacity-[0.08]" style="background-image: radial-gradient(#1A1A2E 1.2px, transparent 1.2px); background-size: 30px 30px;"></div>
        </div>

        <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            
            <form id="edit-pet-form" method="POST" action="{{ route('pets.update', $pet->id) }}" enctype="multipart/form-data">
                @csrf
                @method('PUT')

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    
                    {{-- LEFT COLUMN: PHOTO & NAME (Polaroid Card) --}}
                    <div class="lg:col-span-4 lg:sticky lg:top-48 space-y-8">
                        
                        <div class="relative bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-6 shadow-[10px_10px_0px_#118AB2] text-center overflow-visible rotate-[-1deg]">
                            {{-- Tape Decoration --}}
                            <div class="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-[#FFD166] border-2 border-[#1A1A2E] rotate-2 z-20 shadow-sm pointer-events-none flex items-center justify-center">
                                <span class="text-[9px] font-black uppercase">PHOTO</span>
                            </div>
                            
                            {{-- Photo Upload Area --}}
                            <div class="relative mt-4 mx-auto w-full aspect-square max-w-[240px]">
                                <label for="photo" class="relative block w-full h-full rounded-[2rem] border-[4px] border-dashed border-[#1A1A2E] bg-[#FFF8F0] hover:bg-white transition-all cursor-pointer overflow-hidden group">
                                    
                                    <input id="photo" name="photo" type="file" class="hidden" accept="image/*" onchange="previewFile(this)">
                                    
                                    {{-- Preview Image --}}
                                    <img id="image-preview" 
                                         src="{{ $pet->photo_path ? asset('storage/' . $pet->photo_path) : '' }}" 
                                         class="absolute inset-0 w-full h-full object-cover {{ $pet->photo_path ? '' : 'hidden' }}" />
                                    
                                    {{-- Placeholder --}}
                                    <div id="upload-placeholder" class="absolute inset-0 flex flex-col items-center justify-center transition-all group-hover:scale-110 {{ $pet->photo_path ? 'hidden' : '' }}">
                                        <span class="text-5xl mb-2">📸</span>
                                        <span class="text-[10px] font-black uppercase tracking-widest text-[#1A1A2E]">Ganti Foto</span>
                                    </div>

                                    {{-- Hover Overlay (Edit State) --}}
                                    <div class="absolute inset-0 bg-[#1A1A2E]/60 hidden z-20 items-center justify-center group-hover:flex transition-all">
                                        <span class="px-4 py-2 bg-[#EF476F] border-2 border-[#1A1A2E] rounded-xl text-white text-[10px] font-black uppercase tracking-widest shadow-[2px_2px_0_#1A1A2E]">
                                            Ubah
                                        </span>
                                    </div>
                                </label>
                            </div>
                            <x-ui.input-error class="mt-4 text-center" :messages="$errors->get('photo')" />

                            {{-- Name Input --}}
                            <div class="mt-8 border-t-4 border-dashed border-gray-200 pt-6">
                                <label for="name" class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-3">Nama Panggilan *</label>
                                <input id="name" name="name" type="text" value="{{ old('name', $pet->name) }}" required
                                       class="block w-full px-4 py-4 bg-[#FFF8F0] border-[4px] border-[#1A1A2E] rounded-2xl text-xl font-black text-[#1A1A2E] text-center uppercase focus:ring-0 focus:shadow-[4px_4px_0_#EF476F] transition-all">
                                <x-ui.input-error class="mt-2 text-center" :messages="$errors->get('name')" />
                            </div>
                        </div>
                    </div>

                    {{-- RIGHT COLUMN: DETAILS FORM --}}
                    <div class="lg:col-span-8 space-y-10">
                        
                        {{-- Card 1: Identity --}}
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[3rem] p-8 sm:p-10 shadow-[12px_12px_0px_#EF476F]">
                            <div class="flex items-center gap-4 mb-8 border-b-[4px] border-dashed border-gray-100 pb-6">
                                <div class="w-14 h-14 bg-[#118AB2] border-[3px] border-[#1A1A2E] rounded-2xl flex items-center justify-center text-2xl shadow-[4px_4px_0_#1A1A2E]">🧬</div>
                                <h3 class="text-2xl font-black text-[#1A1A2E] uppercase tracking-tighter">Identitas</h3>
                            </div>

                            <div class="space-y-8">
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    {{-- Species --}}
                                    <div>
                                        <label for="species" class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Spesies *</label>
                                        <div class="relative">
                                            <div class="absolute inset-y-0 left-4 flex items-center text-xl pointer-events-none">🐾</div>
                                            <input id="species" name="species" type="text" value="{{ old('species', $pet->species) }}" required
                                                class="block w-full pl-12 pr-4 py-4 bg-[#F0F9FF] border-[3px] border-[#1A1A2E] rounded-2xl text-sm font-black text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#118AB2] transition-all">
                                        </div>
                                        <x-ui.input-error class="mt-2" :messages="$errors->get('species')" />
                                    </div>

                                    {{-- Breed --}}
                                    <div>
                                        <label for="breed" class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Ras / Breed</label>
                                        <input id="breed" name="breed" type="text" value="{{ old('breed', $pet->breed) }}"
                                            class="block w-full px-4 py-4 bg-white border-[3px] border-[#1A1A2E] rounded-2xl text-sm font-black text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#FFD166] transition-all placeholder-gray-300">
                                        <x-ui.input-error class="mt-2" :messages="$errors->get('breed')" />
                                    </div>
                                </div>

                                {{-- Gender (Tactile Buttons) --}}
                                <div>
                                    <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Jenis Kelamin *</label>
                                    <div class="grid grid-cols-2 gap-4">
                                        <label class="cursor-pointer group relative">
                                            <input type="radio" name="gender" value="male" class="peer sr-only" {{ old('gender', $pet->gender) == 'male' ? 'checked' : '' }}>
                                            <div class="px-4 py-4 rounded-2xl border-[3px] border-[#1A1A2E] bg-white flex items-center justify-center gap-3 transition-all peer-checked:bg-[#118AB2] peer-checked:text-white peer-checked:shadow-[4px_4px_0_#1A1A2E] group-active:translate-y-1">
                                                <span class="text-2xl">👦</span>
                                                <span class="font-black text-xs uppercase tracking-widest">Jantan</span>
                                            </div>
                                        </label>

                                        <label class="cursor-pointer group relative">
                                            <input type="radio" name="gender" value="female" class="peer sr-only" {{ old('gender', $pet->gender) == 'female' ? 'checked' : '' }}>
                                            <div class="px-4 py-4 rounded-2xl border-[3px] border-[#1A1A2E] bg-white flex items-center justify-center gap-3 transition-all peer-checked:bg-[#EF476F] peer-checked:text-white peer-checked:shadow-[4px_4px_0_#1A1A2E] group-active:translate-y-1">
                                                <span class="text-2xl">👧</span>
                                                <span class="font-black text-xs uppercase tracking-widest">Betina</span>
                                            </div>
                                        </label>
                                    </div>
                                    <x-ui.input-error class="mt-2" :messages="$errors->get('gender')" />
                                </div>
                            </div>
                        </div>

                        {{-- Card 2: Physical Details --}}
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[3rem] p-8 sm:p-10 shadow-[12px_12px_0px_#06D6A0]">
                            <div class="flex items-center gap-4 mb-8 border-b-[4px] border-dashed border-gray-100 pb-6">
                                <div class="w-14 h-14 bg-[#FFD166] border-[3px] border-[#1A1A2E] rounded-2xl flex items-center justify-center text-2xl shadow-[4px_4px_0_#1A1A2E]">📏</div>
                                <h3 class="text-2xl font-black text-[#1A1A2E] uppercase tracking-tighter">Fisik & Tanda</h3>
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                                <div>
                                    <label for="date_of_birth" class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Tanggal Lahir</label>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-4 flex items-center text-xl pointer-events-none">🎂</div>
                                        <input id="date_of_birth" name="date_of_birth" type="date" value="{{ old('date_of_birth', $pet->date_of_birth ? $pet->date_of_birth->format('Y-m-d') : '') }}"
                                            class="block w-full pl-12 pr-4 py-4 bg-white border-[3px] border-[#1A1A2E] rounded-2xl text-sm font-black text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#FFD166] transition-all">
                                    </div>
                                </div>

                                <div>
                                    <label for="color" class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Warna Bulu</label>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-4 flex items-center text-xl pointer-events-none">🎨</div>
                                        <input id="color" name="color" type="text" value="{{ old('color', $pet->color) }}"
                                            class="block w-full pl-12 pr-4 py-4 bg-white border-[3px] border-[#1A1A2E] rounded-2xl text-sm font-black text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#EF476F] transition-all">
                                    </div>
                                </div>
                            </div>

                            <div class="mb-8">
                                <label for="distinctive_features" class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Ciri Khas / Tanda Unik</label>
                                <textarea id="distinctive_features" name="distinctive_features" rows="3"
                                    class="block w-full px-5 py-4 bg-[#FFF8F0] border-[3px] border-[#1A1A2E] rounded-2xl text-sm font-bold text-[#1A1A2E] focus:ring-0 focus:shadow-[4px_4px_0_#118AB2] resize-none transition-all">{{ old('distinctive_features', $pet->distinctive_features) }}</textarea>
                            </div>

                            {{-- Microchip (Locked State) --}}
                            <div>
                                <label for="microchip_id" class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                                    Microchip ID <span class="text-[#EF476F] ml-1">(LOCKED)</span>
                                </label>
                                <div class="relative">
                                    <input id="microchip_id" name="microchip_id" type="text" value="{{ $pet->microchip_id }}"
                                           class="block w-full pl-5 pr-12 py-4 border-[3px] border-[#1A1A2E] bg-gray-200 rounded-2xl text-gray-500 font-mono font-black uppercase cursor-not-allowed focus:ring-0 focus:border-[#1A1A2E]" readonly>
                                    <div class="absolute inset-y-0 right-4 flex items-center text-xl pointer-events-none opacity-50">🔒</div>
                                </div>
                                <p class="text-[9px] font-black text-gray-400 mt-2 uppercase tracking-widest">ID tidak bisa diubah demi keamanan data.</p>
                            </div>

                        </div>

                        {{-- Action Buttons Footer (Mobile Friendly) --}}
                        <div class="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-6">
                            
                            {{-- Delete Form & Trigger --}}
                            <button type="button" onclick="if(confirm('Yakin mau hapus data {{ $pet->name }}?')) document.getElementById('delete-pet-form').submit()"
                                    class="w-full sm:w-auto px-6 py-4 bg-[#FFF5F4] text-[#EF476F] border-[3px] border-[#EF476F] rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#EF476F] hover:text-white hover:shadow-[4px_4px_0_#1A1A2E] transition-all">
                                🗑️ Hapus Data
                            </button>

                            {{-- Save Button (Mobile Utama) --}}
                            <button type="submit" class="w-full sm:w-auto px-10 py-4 bg-[#06D6A0] text-white border-[4px] border-[#1A1A2E] rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-[6px_6px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center gap-2">
                                <span>💾</span> Simpan Perubahan
                            </button>
                        </div>

                    </div>
                </div>
            </form>

            {{-- Hidden Delete Form --}}
            <form id="delete-pet-form" action="{{ route('pets.destroy', $pet->id) }}" method="POST" class="hidden">
                @csrf
                @method('DELETE')
            </form>

        </div>
    </div>

    {{-- Script Image Preview (Tetap Original) --}}
    <script>
        function previewFile(input) {
            const file = input.files[0];
            const preview = document.getElementById('image-preview');
            const placeholder = document.getElementById('upload-placeholder');
            
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    preview.src = e.target.result;
                    preview.classList.remove('hidden');
                    if(placeholder) placeholder.classList.add('hidden');
                }
                reader.readAsDataURL(file);
            }
        }
    </script>
</x-app-layout>
