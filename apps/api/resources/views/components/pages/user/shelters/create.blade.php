<x-app-layout>
    {{-- SUB-HEADER (Neo-Brutalism Sticky) --}}
    <x-slot name="header">
        <div class="fixed top-20 left-0 right-0 z-40 bg-white border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_5px_0px_#FFD166] transition-all">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-2xl bg-[#06D6A0] border-[3px] border-[#1A1A2E] shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center text-2xl rotate-[-2deg]">
                            🏡
                        </div>
                        <div>
                            <h2 class="font-black text-xl sm:text-2xl text-[#1A1A2E] uppercase tracking-tighter leading-none">
                                Shelter Partner
                            </h2>
                            <p class="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
                                Join The Rescue Squad
                            </p>
                        </div>
                    </div>
                    <a href="{{ route('doctor.dashboard') }}" class="hidden sm:flex items-center justify-center px-4 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] text-[10px] font-black uppercase tracking-widest hover:bg-[#EF476F] hover:text-white active:translate-y-1 active:shadow-none transition-all">
                        Batal ✖
                    </a>
                </div>
            </div>
        </div>
    </x-slot>

    {{-- MAIN CONTAINER --}}
    <div class="relative min-h-[100svh] font-sans overflow-x-hidden pt-44 lg:pt-52 pb-24" style="background-color: #FFF8F0;">
        
        {{-- DECORATIVE BACKGROUND --}}
        <div class="fixed inset-0 pointer-events-none select-none z-0">
            <div class="absolute inset-0 opacity-[0.08]" style="background-image: radial-gradient(#1A1A2E 1.5px, transparent 1.5px); background-size: 30px 30px;"></div>
        </div>

        <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                
                {{-- LEFT COLUMN: Poster Banner (Bukan teks biasa, tapi Poster!) --}}
                <div class="lg:col-span-5 lg:sticky lg:top-48 space-y-6">
                    
                    {{-- Giant Poster Card --}}
                    <div class="bg-[#EF476F] border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-8 shadow-[12px_12px_0_#1A1A2E] rotate-[-2deg] relative overflow-hidden group">
                        {{-- Background Accent --}}
                        <div class="absolute -bottom-10 -right-10 text-9xl opacity-20 group-hover:scale-110 transition-transform">🐕</div>
                        
                        <div class="relative z-10">
                            <span class="inline-block px-4 py-1.5 bg-white border-[3px] border-[#1A1A2E] rounded-full text-[#1A1A2E] text-[10px] font-black uppercase tracking-[0.2em] shadow-[3px_3px_0_#1A1A2E] mb-6">
                                🌟 Open Registration
                            </span>
                            <h1 class="text-4xl sm:text-5xl font-black text-white leading-[1.1] uppercase tracking-tighter mb-4">
                                Bantu Mereka <br>
                                <span class="bg-[#FFD166] text-[#1A1A2E] px-2 leading-tight border-2 border-[#1A1A2E] rounded-xl inline-block mt-2 rotate-[2deg]">Cari Rumah.</span>
                            </h1>
                            <p class="text-white font-bold text-sm leading-relaxed mt-4">
                                Daftarkan shelter lo sekarang. Dapet akses ke ribuan adopter terverifikasi & fitur manajemen hewan yang asik banget.
                            </p>
                        </div>
                    </div>

                    {{-- Benefit Stickers --}}
                    <div class="grid grid-cols-2 gap-4 pl-4">
                        <div class="bg-white border-[4px] border-[#1A1A2E] rounded-3xl p-4 shadow-[6px_6px_0_#06D6A0] rotate-[2deg] hover:rotate-0 transition-all">
                            <div class="text-3xl mb-2">🌏</div>
                            <h4 class="font-black text-[#1A1A2E] text-xs uppercase">Jangkauan Luas</h4>
                        </div>
                        <div class="bg-white border-[4px] border-[#1A1A2E] rounded-3xl p-4 shadow-[6px_6px_0_#118AB2] rotate-[-1deg] hover:rotate-0 transition-all">
                            <div class="text-3xl mb-2">✔️</div>
                            <h4 class="font-black text-[#1A1A2E] text-xs uppercase">Trust Adopter</h4>
                        </div>
                        <div class="col-span-2 bg-[#FFD166] border-[4px] border-[#1A1A2E] rounded-3xl p-4 shadow-[6px_6px_0_#1A1A2E] flex items-center gap-4 hover:-translate-y-1 transition-all">
                            <div class="text-4xl">⚙️</div>
                            <h4 class="font-black text-[#1A1A2E] text-sm uppercase tracking-tight">Manajemen Satu Pintu</h4>
                        </div>
                    </div>

                </div>

                {{-- RIGHT COLUMN: The Dossier Form --}}
                <div class="lg:col-span-7">
                    
                    {{-- Error Alert --}}
                    @if ($errors->any())
                        <div class="mb-8 bg-[#1A1A2E] border-[4px] border-[#EF476F] rounded-[2rem] p-6 flex items-start gap-4 shadow-[8px_8px_0_#EF476F] rotate-[1deg]">
                            <div class="text-4xl animate-pulse">🚨</div>
                            <div>
                                <h3 class="text-sm font-black text-white uppercase tracking-widest mb-2">Waduh, Ada Error:</h3>
                                <ul class="list-disc list-inside text-xs font-bold text-[#FFD166]">
                                    @foreach ($errors->all() as $error)
                                        <li>{{ $error }}</li>
                                    @endforeach
                                </ul>
                            </div>
                        </div>
                    @endif

                    <form method="POST" action="{{ route('shelters.store') }}" class="space-y-12">
                        @csrf

                        {{-- Card 1: Identitas Shelter --}}
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[3rem] p-8 sm:p-10 shadow-[15px_15px_0px_#118AB2] relative">
                            {{-- Giant Number Pin --}}
                            <div class="absolute -top-6 -left-6 w-20 h-20 bg-[#118AB2] border-[5px] border-[#1A1A2E] rounded-full flex items-center justify-center text-4xl font-black text-white shadow-[6px_6px_0_#1A1A2E] rotate-[-10deg]">
                                1
                            </div>
                            
{{-- Tape --}}
<div class="absolute -top-4 right-10 px-4 py-2 bg-[#FFD166]/90 border-2 border-[#1A1A2E] rotate-6 z-20 shadow-sm flex items-center justify-center whitespace-nowrap">
    <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-[0.2em] leading-none">DATA UTAMA</span>
</div>


                            <div class="mb-8 pl-12 border-b-[5px] border-dashed border-[#1A1A2E] pb-6">
                                <h3 class="text-3xl font-black text-[#1A1A2E] uppercase tracking-tighter">Identitas</h3>
                            </div>

                            <div class="space-y-6">
                                {{-- Nama --}}
                                <div class="group">
                                    <label for="name" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2">Nama Shelter *</label>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-4 flex items-center text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">🏷️</div>
                                        <input id="name" name="name" type="text" value="{{ old('name') }}" required autofocus
                                            class="block w-full pl-14 pr-4 py-4 rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-[#FFF8F0] text-[#1A1A2E] text-base font-black uppercase focus:bg-white focus:border-[#1A1A2E] focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#EF476F] transition-all placeholder-gray-400" 
                                            placeholder="CARING CAT HOUSE">
                                    </div>
                                    <x-ui.input-error class="mt-2" :messages="$errors->get('name')" />
                                </div>

                                {{-- Deskripsi --}}
                                <div class="group">
                                    <label for="description" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2">Deskripsi Visi & Misi *</label>
                                    <textarea id="description" name="description" rows="4" required
                                        class="block w-full px-6 py-5 rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-[#FFF8F0] text-[#1A1A2E] text-sm font-bold focus:bg-white focus:border-[#1A1A2E] focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#118AB2] transition-all resize-none placeholder-gray-400 leading-relaxed"
                                        placeholder="Tuliskan cerita singkat tentang shelter ini..."></textarea>
                                    <x-ui.input-error class="mt-2" :messages="$errors->get('description')" />
                                </div>
                            </div>
                        </div>

                        {{-- Card 2: Kontak & Lokasi --}}
                        <div class="bg-[#F0F9FF] border-[5px] border-[#1A1A2E] rounded-[3rem] p-8 sm:p-10 shadow-[15px_15px_0px_#06D6A0] relative rotate-[0.5deg]">
                            {{-- Giant Number Pin --}}
                            <div class="absolute -top-6 -right-6 w-20 h-20 bg-[#06D6A0] border-[5px] border-[#1A1A2E] rounded-full flex items-center justify-center text-4xl font-black text-[#1A1A2E] shadow-[6px_6px_0_#1A1A2E] rotate-[10deg]">
                                2
                            </div>

                            <div class="mb-8 border-b-[5px] border-dashed border-[#1A1A2E] pb-6 pr-12">
                                <h3 class="text-3xl font-black text-[#1A1A2E] uppercase tracking-tighter">Kontak & Lokasi</h3>
                            </div>

                            <div class="space-y-6">
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {{-- Email --}}
                                    <div class="group">
                                        <label for="email" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2">Email *</label>
                                        <div class="relative">
                                            <div class="absolute inset-y-0 left-4 flex items-center text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">📧</div>
                                            <input id="email" name="email" type="email" value="{{ old('email') }}" required
                                                class="block w-full pl-14 pr-4 py-4 rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-white text-[#1A1A2E] text-base font-black uppercase focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#FFD166] transition-all placeholder-gray-400" 
                                                placeholder="email@shelter.com">
                                        </div>
                                        <x-ui.input-error class="mt-2" :messages="$errors->get('email')" />
                                    </div>

                                    {{-- Telepon --}}
                                    <div class="group">
                                        <label for="phone_number" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2">No WhatsApp *</label>
                                        <div class="relative">
                                            <div class="absolute inset-y-0 left-4 flex items-center text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">📞</div>
                                            <input id="phone_number" name="phone_number" type="text" value="{{ old('phone_number') }}" required
                                                class="block w-full pl-14 pr-4 py-4 rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-white text-[#1A1A2E] text-base font-black focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#EF476F] transition-all placeholder-gray-400" 
                                                placeholder="0812xxxxxxx">
                                        </div>
                                        <x-ui.input-error class="mt-2" :messages="$errors->get('phone_number')" />
                                    </div>
                                </div>

                                {{-- Alamat --}}
                                <div class="group">
                                    <label for="address" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2">Alamat Lengkap *</label>
                                    <div class="relative">
                                        <div class="absolute top-4 left-4 text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">📍</div>
                                        <textarea id="address" name="address" rows="3" required
                                            class="block w-full pl-14 pr-4 py-5 rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-white text-[#1A1A2E] text-sm font-bold focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#118AB2] transition-all resize-none placeholder-gray-400 leading-relaxed"
                                            placeholder="Jalan, Nomor, Kecamatan, Kota..."></textarea>
                                    </div>
                                    <x-ui.input-error class="mt-2" :messages="$errors->get('address')" />
                                </div>

                                {{-- Website --}}
                                <div class="group">
                                    <label for="website" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2">
                                        Web / Sosmed <span class="text-[#EF476F] ml-1">(Opsional)</span>
                                    </label>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-4 flex items-center text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">🌐</div>
                                        <input id="website" name="website" type="url" value="{{ old('website') }}"
                                            class="block w-full pl-14 pr-4 py-4 rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-white text-[#1A1A2E] text-base font-black focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#1A1A2E] transition-all placeholder-gray-400" 
                                            placeholder="https://instagram.com/myshelter">
                                    </div>
                                    <x-ui.input-error class="mt-2" :messages="$errors->get('website')" />
                                </div>
                            </div>
                        </div>

                        {{-- Submit Section (Giant Tactile Banner) --}}
                        <div class="pt-4">
                            <button type="submit" class="w-full py-6 sm:py-8 bg-[#EF476F] text-white border-[6px] border-[#1A1A2E] rounded-[2.5rem] font-black text-xl sm:text-2xl uppercase tracking-[0.2em] shadow-[12px_12px_0px_#1A1A2E] active:translate-y-2 active:translate-x-2 active:shadow-[0px_0px_0px_#1A1A2E] transition-all flex items-center justify-center gap-4 hover:bg-[#D81159]">
                                <span>🚀</span> KASIH AKSES SEKARANG
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    </div>
</x-app-layout>
