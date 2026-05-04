<x-app-layout>
    {{-- HEADER (Sticky + Neo-Brutalism) --}}
    <x-slot name="header">
        <div class="sticky top-0 z-40 bg-white border-b-[4px] border-[#1A1A2E] shadow-[0_4px_0_#FFD166] transition-all">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div class="flex items-center justify-between gap-4">
                    <div class="flex items-center gap-3">
                        {{-- Back Button --}}
                        <a href="{{ route('pets.index') }}" class="w-10 h-10 flex items-center justify-center rounded-xl bg-white border-[3px] border-[#1A1A2E] shadow-[3px_3px_0_#E5E7EB] text-[#1A1A2E] hover:bg-[#FFD166] active:translate-x-1 active:translate-y-1 transition-all">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                        </a>
                        <div>
                            <h2 class="font-black text-xl lg:text-2xl text-gray-900 tracking-tighter uppercase flex items-center gap-2">
                                <span>🐾</span> New Pet Profile
                            </h2>
                        </div>
                    </div>
                    
                    {{-- TOMBOL SAVE (Tetap terhubung ke form ID 'create-pet-form') --}}
                    <button type="submit" form="create-pet-form" 
                       class="inline-flex items-center justify-center px-6 py-3 bg-[#1A1A2E] text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl border-[3px] border-[#1A1A2E] shadow-[5px_5px_0_#06D6A0] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:scale-95 transition-all gap-2">
                        <span>💾</span> Save Pet
                    </button>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="relative py-10 min-h-screen font-sans overflow-hidden" style="background-color: #FFF8F0;">
        
        {{-- DECORATIVE BACKGROUND (DNA Hero) --}}
        <div class="absolute inset-0 pointer-events-none select-none z-0">
            <div class="absolute inset-0 opacity-[0.1]" style="background-image: radial-gradient(#1A1A2E 1.2px, transparent 1.2px); background-size: 28px 28px;"></div>
            <div class="absolute top-[10%] right-[5%] text-[#EF476F] opacity-20 rotate-12 animate-pulse">
                <svg width="100" height="100" viewBox="0 0 100 100"><path d="M50 0 L100 50 L50 100 L0 50 Z" fill="currentColor"/></svg>
            </div>
        </div>

        <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            
            <form id="create-pet-form" method="POST" action="{{ route('pets.store') }}" enctype="multipart/form-data">
                @csrf

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    
                    {{-- LEFT COLUMN: PHOTO & NAME --}}
                    <div class="lg:col-span-4 lg:sticky lg:top-32 space-y-8">
                        
                        {{-- Polaroid Photo Upload (Area Klik Full) --}}
                        <div class="relative bg-white border-[5px] border-[#1A1A2E] p-4 shadow-[10px_10px_0px_#118AB2] rotate-[-2deg]">
                            {{-- Tape Sticker Effect --}}
                            <div class="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#118AB2]/90 border-2 border-[#1A1A2E] rotate-2 z-30 pointer-events-none flex items-center justify-center whitespace-nowrap">
    <span class="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none">ADD SQUAD</span>
</div>

                            
                            <label class="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 text-center">Pet Identity Photo</label>
                            
                            <label for="photo" class="relative block mx-auto w-full aspect-square bg-[#FFF8F0] border-[3px] border-dashed border-gray-200 overflow-hidden group cursor-pointer transition-colors hover:border-[#EF476F]">
                                <input id="photo" name="photo" type="file" class="hidden" accept="image/*" onchange="previewFile(this)">
                                
                                {{-- Placeholder --}}
                                <div id="upload-placeholder" class="absolute inset-0 flex flex-col items-center justify-center z-20 group-hover:scale-110 transition-all">
                                    <span class="text-5xl block mb-2 grayscale group-hover:grayscale-0">📸</span>
                                    <span class="text-[9px] font-black uppercase tracking-widest text-gray-400">Click to Snap</span>
                                </div>

                                {{-- Image Preview --}}
                                <img id="image-preview" class="absolute inset-0 w-full h-full object-cover hidden z-10" />
                                
                                <div id="preview-overlay" class="absolute inset-0 bg-[#1A1A2E]/40 hidden z-30 items-center justify-center group-hover:flex">
                                    <span class="text-2xl">✏️</span>
                                </div>
                            </label>
                            <x-ui.input-error class="mt-2 text-center" :messages="$errors->get('photo')" />
                        </div>

                        {{-- Name Input Card --}}
                        <div class="bg-white rounded-[2rem] p-6 border-[4px] border-[#1A1A2E] shadow-[8px_8px_0_#FFD166]">
                            <label for="name" class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 text-center">
                                What's their name? <span class="text-[#EF476F]">*</span>
                            </label>
                            <div class="relative">
                                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-lg">🏷️</span>
                                <input id="name" name="name" type="text" value="{{ old('name') }}" required autofocus
                                       class="block w-full pl-12 pr-4 py-3.5 bg-[#FFF8F0] border-[3px] border-[#1A1A2E] rounded-2xl font-black text-gray-900 focus:shadow-[4px_4px_0_#EF476F] focus:ring-0 transition-all uppercase placeholder-gray-300" 
                                       placeholder="e.g. MILO">
                            </div>
                            <x-ui.input-error class="mt-2" :messages="$errors->get('name')" />
                        </div>
                    </div>

                    {{-- RIGHT COLUMN: DETAILS FORM --}}
                    <div class="lg:col-span-8 space-y-10">
                        
                        {{-- Card 1: Identity --}}
                        <div class="bg-white rounded-[2.5rem] p-8 border-[5px] border-[#1A1A2E] shadow-[12px_12px_0px_#EF476F]">
                            <div class="flex items-center gap-3 mb-8">
                                <span class="w-10 h-10 bg-[#EF476F] border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-white shadow-[3px_3px_0_#1A1A2E]">🆔</span>
                                <h3 class="text-2xl font-black text-gray-900 uppercase tracking-tighter">Identity</h3>
                            </div>

                            <div class="space-y-6">
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    <div class="space-y-2">
                                        <label for="species" class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Species *</label>
                                        <div class="relative">
                                            <span class="absolute left-4 top-1/2 -translate-y-1/2 text-lg">🐾</span>
                                            <input id="species" name="species" type="text" value="{{ old('species') }}" required
                                                class="block w-full pl-12 pr-4 py-3.5 bg-white border-[3px] border-[#1A1A2E] rounded-2xl font-black text-gray-900 focus:shadow-[4px_4px_0_#118AB2] focus:ring-0 transition-all" 
                                                placeholder="Cat, Dog...">
                                        </div>
                                        <x-ui.input-error :messages="$errors->get('species')" />
                                    </div>

                                    <div class="space-y-2">
                                        <label for="breed" class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Breed / Ras</label>
                                        <div class="relative">
                                            <span class="absolute left-4 top-1/2 -translate-y-1/2 text-lg">🧬</span>
                                            <input id="breed" name="breed" type="text" value="{{ old('breed') }}"
                                                class="block w-full pl-12 pr-4 py-3.5 bg-white border-[3px] border-[#1A1A2E] rounded-2xl font-black text-gray-900 focus:shadow-[4px_4px_0_#118AB2] focus:ring-0 transition-all" 
                                                placeholder="Persian, Mix...">
                                        </div>
                                    </div>
                                </div>

                                {{-- Gender Selection --}}
                                <div class="space-y-3">
                                    <label class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Boy or Girl? *</label>
                                    <div class="grid grid-cols-2 gap-4">
                                        <label class="cursor-pointer group">
                                            <input type="radio" name="gender" value="male" class="peer sr-only" {{ old('gender') == 'male' ? 'checked' : '' }} required>
                                            <div class="p-4 rounded-2xl border-[3px] border-[#1A1A2E] bg-white flex items-center justify-center gap-3 font-black transition-all peer-checked:bg-[#118AB2] peer-checked:text-white peer-checked:shadow-[4px_4px_0_#1A1A2E] group-hover:translate-y-[-2px]">
                                                <span class="text-xl">👦</span> Male
                                            </div>
                                        </label>

                                        <label class="cursor-pointer group">
                                            <input type="radio" name="gender" value="female" class="peer sr-only" {{ old('gender') == 'female' ? 'checked' : '' }}>
                                            <div class="p-4 rounded-2xl border-[3px] border-[#1A1A2E] bg-white flex items-center justify-center gap-3 font-black transition-all peer-checked:bg-[#EF476F] peer-checked:text-white peer-checked:shadow-[4px_4px_0_#1A1A2E] group-hover:translate-y-[-2px]">
                                                <span class="text-xl">👧</span> Female
                                            </div>
                                        </label>
                                    </div>
                                    <x-ui.input-error :messages="$errors->get('gender')" />
                                </div>
                            </div>
                        </div>

                        {{-- Card 2: Physical Details --}}
                        <div class="bg-white rounded-[2.5rem] p-8 border-[5px] border-[#1A1A2E] shadow-[12px_12px_0px_#FFD166]">
                             <div class="flex items-center gap-3 mb-8">
                                <span class="w-10 h-10 bg-[#FFD166] border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-gray-900 shadow-[3px_3px_0_#1A1A2E]">📏</span>
                                <h3 class="text-2xl font-black text-gray-900 uppercase tracking-tighter">Physical Details</h3>
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-6">
                                <div class="space-y-2">
                                    <label for="date_of_birth" class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Birthday</label>
                                    <div class="relative">
                                        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-lg">🎂</span>
                                        <input id="date_of_birth" name="date_of_birth" type="date" value="{{ old('date_of_birth') }}"
                                            class="block w-full pl-12 pr-4 py-3.5 bg-white border-[3px] border-[#1A1A2E] rounded-2xl font-black text-gray-900 focus:shadow-[4px_4px_0_#EF476F] focus:ring-0 transition-all">
                                    </div>
                                </div>

                                <div class="space-y-2">
                                    <label for="color" class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Color / Pattern</label>
                                    <div class="relative">
                                        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-lg">🎨</span>
                                        <input id="color" name="color" type="text" value="{{ old('color') }}"
                                            class="block w-full pl-12 pr-4 py-3.5 bg-white border-[3px] border-[#1A1A2E] rounded-2xl font-black text-gray-900 focus:shadow-[4px_4px_0_#EF476F] focus:ring-0 transition-all"
                                            placeholder="Tricolor...">
                                    </div>
                                </div>
                            </div>

                            <div class="space-y-2 mb-6">
                                <label for="distinctive_features" class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Distinctive Marks</label>
                                <textarea id="distinctive_features" name="distinctive_features" rows="3"
                                    class="block w-full px-5 py-4 bg-white border-[3px] border-[#1A1A2E] rounded-2xl font-bold text-gray-900 focus:shadow-[4px_4px_0_#06D6A0] focus:ring-0 transition-all resize-none"
                                    placeholder="Any spots, scars, or unique features?">{{ old('distinctive_features') }}</textarea>
                            </div>

                            <div class="space-y-2">
                                <label for="microchip_id" class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Microchip ID (Optional)</label>
                                <div class="relative">
                                    <span class="absolute left-4 top-1/2 -translate-y-1/2 text-lg">📟</span>
                                    <input id="microchip_id" name="microchip_id" type="text" value="{{ old('microchip_id') }}"
                                        class="block w-full pl-12 pr-4 py-3.5 bg-white border-[3px] border-[#1A1A2E] rounded-2xl font-black text-gray-900 focus:shadow-[4px_4px_0_#118AB2] focus:ring-0 transition-all font-mono uppercase tracking-widest" 
                                        placeholder="CHIP-XXXX">
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </form>
        </div>
    </div>

    {{-- Script for Image Preview (TETAP SAMA) --}}
    <script>
        function previewFile(input) {
            const file = input.files[0];
            const preview = document.getElementById('image-preview');
            const placeholder = document.getElementById('upload-placeholder');
            const overlay = document.getElementById('preview-overlay');

            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    preview.src = e.target.result;
                    preview.classList.remove('hidden');
                    placeholder.classList.add('hidden');
                    overlay.classList.remove('hidden');
                }
                reader.readAsDataURL(file);
            }
        }
    </script>
</x-app-layout>
