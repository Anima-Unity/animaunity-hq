<x-app-layout>
    {{-- SUB-HEADER (Neo-Brutalism Sticky) --}}
    <x-slot name="header">
        <div class="fixed top-20 left-0 right-0 z-40 bg-white border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_5px_0px_#FFD166] transition-all">
            <div class="max-w-4xl mx-auto px-6 lg:px-10">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-2xl bg-[#06D6A0] border-[3px] border-[#1A1A2E] shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center text-2xl rotate-[-2deg]">
                            🥼
                        </div>
                        <div>
                            <h2 class="font-black text-xl sm:text-2xl text-[#1A1A2E] uppercase tracking-tighter leading-none">
                                Vet Registration
                            </h2>
                            <p class="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
                                Join The Medical Squad
                            </p>
                        </div>
                    </div>
                    <a href="{{ route('home') }}" class="hidden sm:flex items-center justify-center px-4 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] text-[10px] font-black uppercase tracking-widest hover:bg-[#EF476F] hover:text-white active:translate-y-1 active:shadow-none transition-all">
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

        <div class="relative max-w-4xl mx-auto px-6 lg:px-10 z-10">
            
            {{-- Error Alert (Sticker Style) --}}
            @if ($errors->any())
                <div class="mb-10 bg-[#FFF5F4] border-[4px] border-[#1A1A2E] rounded-[2rem] p-6 flex items-start gap-4 shadow-[8px_8px_0_#EF476F] rotate-[-1deg]">
                    <div class="text-4xl animate-bounce">🚨</div>
                    <div>
                        <h3 class="text-sm font-black text-[#EF476F] uppercase tracking-widest border-b-[3px] border-[#EF476F] inline-block mb-2">Oops! Ada yang salah:</h3>
                        <ul class="mt-2 list-disc list-inside text-xs font-bold text-[#1A1A2E]">
                            @foreach ($errors->all() as $error)
                                <li>{{ $error }}</li>
                            @endforeach
                        </ul>
                    </div>
                </div>
            @endif

            <form method="POST" action="{{ route('doctor.register.store') }}" class="space-y-10">
                @csrf
                
                {{-- MAIN FORM CARD (The Dossier) --}}
                <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[3rem] p-8 sm:p-10 shadow-[15px_15px_0px_#118AB2] relative rotate-[0.5deg]">
                    
                    {{-- TAPE LABEL --}}
                    <div class="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#118AB2] border-[3px] border-[#1A1A2E] rotate-[-2deg] z-20 shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
                        <span class="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none">QUALIFICATION</span>
                    </div>

                    {{-- Form Header --}}
                    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-10 border-b-[5px] border-dashed border-[#1A1A2E] pb-8 pt-4">
                        <div class="w-16 h-16 bg-[#EF476F] border-[4px] border-[#1A1A2E] rounded-full flex items-center justify-center text-3xl shadow-[4px_4px_0_#1A1A2E] shrink-0 rotate-[10deg]">
                            🩺
                        </div>
                        <div>
                            <h3 class="text-2xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-2">Data Kualifikasi Medis</h3>
                            <p class="text-[11px] font-black text-gray-400 uppercase tracking-widest leading-relaxed">
                                Isi data di bawah dengan bener. SIP (Surat Izin Praktik) wajib diisi buat verifikasi keaslian praktik lo.
                            </p>
                        </div>
                    </div>

                    <div class="space-y-8">

                        {{-- License Number --}}
                        <div class="group">
                            <label for="license_number" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-3">No. Surat Izin Praktik (SIP) *</label>
                            <div class="relative">
                                <div class="absolute inset-y-0 left-4 flex items-center text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">🪪</div>
                                <input id="license_number" name="license_number" type="text" value="{{ old('license_number') }}" required autofocus
                                    class="block w-full pl-14 pr-4 py-4 rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-[#F0F9FF] text-[#1A1A2E] text-base font-black uppercase tracking-wider focus:bg-white focus:border-[#1A1A2E] focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#118AB2] transition-all placeholder-gray-400" 
                                    placeholder="CTH: 503/001/VPL-DH/2026">
                            </div>
                            <x-ui.input-error :messages="$errors->get('license_number')" class="mt-2" />
                        </div>

                        {{-- Specialization --}}
                        <div class="group">
                            <label for="specialization" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-3">Spesialisasi *</label>
                            <div class="relative">
                                <div class="absolute inset-y-0 left-4 flex items-center text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">🔬</div>
                                <input id="specialization" name="specialization" type="text" value="{{ old('specialization') }}" required
                                    class="block w-full pl-14 pr-4 py-4 rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-white text-[#1A1A2E] text-base font-black uppercase focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#06D6A0] transition-all placeholder-gray-300" 
                                    placeholder="CTH: Dokter Umum, Bedah Minor, Eksotik">
                            </div>
                            <x-ui.input-error :messages="$errors->get('specialization')" class="mt-2" />
                        </div>

                        {{-- Bio / Experience --}}
                        <div class="group">
                            <label for="bio" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-3">Bio Singkat / Pengalaman *</label>
                            <div class="relative">
                                <div class="absolute top-4 left-4 text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">✍️</div>
                                <textarea id="bio" name="bio" rows="4" required
                                    class="block w-full pl-14 pr-4 py-5 rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-white text-[#1A1A2E] text-sm font-bold focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#EF476F] transition-all resize-none placeholder-gray-300 leading-relaxed"
                                    placeholder="Ceritain latar belakang pendidikan lo, lama pengalaman, dan fokus praktik lo... (Min. 50 Karakter)">{{ old('bio') }}</textarea>
                            </div>
                            <x-ui.input-error :messages="$errors->get('bio')" class="mt-2" />
                        </div>

                        {{-- Practice Address --}}
                        <div class="group">
                            <label for="practice_address" class="block text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest mb-3">
                                Alamat Praktik / Klinik <span class="text-[#EF476F] ml-1">(Opsional)</span>
                            </label>
                            <div class="relative">
                                <div class="absolute inset-y-0 left-4 flex items-center text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">🏥</div>
                                <input id="practice_address" name="practice_address" type="text" value="{{ old('practice_address') }}"
                                    class="block w-full pl-14 pr-4 py-4 rounded-[1.5rem] border-[4px] border-[#1A1A2E] bg-white text-[#1A1A2E] text-base font-black focus:ring-0 focus:-translate-y-1 focus:shadow-[6px_6px_0_#FFD166] transition-all placeholder-gray-300" 
                                    placeholder="Nama Klinik, Jalan, Kota">
                            </div>
                            <x-ui.input-error :messages="$errors->get('practice_address')" class="mt-2" />
                        </div>
                    </div>

                    {{-- Footer Action (Giant Tactile Button) --}}
                    <div class="mt-10 pt-8 border-t-[5px] border-dashed border-[#1A1A2E]">
                        <button type="submit" class="w-full py-6 sm:py-8 bg-[#EF476F] text-white border-[6px] border-[#1A1A2E] rounded-[2.5rem] font-black text-xl sm:text-2xl uppercase tracking-[0.2em] shadow-[10px_10px_0px_#1A1A2E] active:translate-y-2 active:translate-x-2 active:shadow-[0px_0px_0px_#1A1A2E] transition-all flex items-center justify-center gap-4 hover:bg-[#D81159]">
                            <span>🚀</span> DAFTAR SEKARANG
                        </button>
                    </div>
                </div>
            </form>

            {{-- Info Box (Post-it Style) --}}
            <div class="mt-12 bg-[#FFD166] border-[4px] border-[#1A1A2E] rounded-[2rem] p-6 sm:p-8 flex items-start gap-4 shadow-[8px_8px_0_#1A1A2E] rotate-[1deg]">
                <div class="text-4xl animate-pulse">💡</div>
                <div>
                    <h3 class="text-sm font-black text-[#1A1A2E] uppercase tracking-widest border-b-[3px] border-[#1A1A2E] inline-block mb-2">Proses Verifikasi</h3>
                    <p class="text-[11px] sm:text-xs font-black text-[#1A1A2E] uppercase tracking-widest leading-relaxed">
                        Tim kita bakal review data SIP lo dalam 1x24 jam. Notifikasi status bakal dikirim lewat dashboard dan email. Stay tuned!
                    </p>
                </div>
            </div>

        </div>
    </div>
</x-app-layout>
