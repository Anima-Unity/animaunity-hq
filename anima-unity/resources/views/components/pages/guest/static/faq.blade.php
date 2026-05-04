<x-guest-layout>
    {{-- Custom CSS untuk Neo-Brutalism Hover Effects --}}
    <style>
        * {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }

        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }

        .brutal-card {
            transition: all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        
        .brutal-card:hover {
            transform: translate(-4px, -4px);
            box-shadow: 8px 8px 0px #1A1A2E;
        }

        .brutal-card:active {
            transform: translate(2px, 2px);
            box-shadow: 0px 0px 0px #1A1A2E;
        }

        .sticky-wrapper {
            position: sticky;
            top: 6rem;
            contain: layout style paint;
        }
    </style>

    {{-- Decorative Background (Dot Grid) --}}
    <div class="fixed inset-0 pointer-events-none select-none z-0 opacity-[0.08]" 
         style="background-image: radial-gradient(#1A1A2E 1.5px, transparent 1.5px); background-size: 30px 30px; background-color: #FFF8F0;">
    </div>

    {{-- STICKY NAVBAR HEADER --}}
    <div class="sticky top-0 z-40 bg-[#FFD166] border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_5px_0px_#1A1A2E] transition-all">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 bg-white border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-2xl shadow-[3px_3px_0_#1A1A2E] rotate-[5deg]">
                        ❓
                    </div>
                    <div>
                        <h2 class="font-black text-xl sm:text-2xl text-[#1A1A2E] uppercase tracking-tighter leading-none">
                            Support Center
                        </h2>
                        <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mt-1">
                            Bantuan & Info Lengkap
                        </p>
                    </div>
                </div>
                
                {{-- Back Button --}}
                <a href="{{ route('home') }}" class="hidden sm:flex items-center justify-center px-4 py-2 bg-[#EF476F] text-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] text-[10px] font-black uppercase tracking-widest hover:bg-[#D81159] active:translate-y-1 active:shadow-none transition-all">
                    ✖ Tutup
                </a>
            </div>
        </div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 z-10">
        
        <div class="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {{-- LEFT COLUMN: Hero & Contact Cards --}}
            <div class="lg:col-span-5">
                <div class="sticky-wrapper space-y-10">
                    
                    {{-- Hero Text (FIX LABEL OVERFLOW DI SINI) --}}
                    <div class="relative bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-6 sm:p-8 shadow-[12px_12px_0px_#06D6A0] rotate-[-1deg] mt-4 sm:mt-0">
                        
                        {{-- FIX: Tape Decoration dipindah ke tengah pakai left-1/2 --}}
                        <div class="absolute -top-5 left-1/2 -translate-x-1/2 px-5 py-2 bg-[#06D6A0] border-[3px] border-[#1A1A2E] rotate-[3deg] z-20 shadow-[3px_3px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
                            <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-[0.2em] leading-none">HELPDESK</span>
                        </div>

                        <h1 class="text-3xl sm:text-5xl font-black text-[#1A1A2E] uppercase tracking-tighter leading-tight mb-4 pt-4 sm:pt-0">
                            Punya <br>
                            <span class="inline-block bg-[#EF476F] text-white px-3 mt-1 border-[4px] border-[#1A1A2E] rotate-[2deg] shadow-[4px_4px_0_#1A1A2E]">Pertanyaan?</span> 🧠
                        </h1>
                        <p class="text-[#1A1A2E] font-bold text-sm sm:text-base leading-relaxed">
                            Semua jawaban yang lo butuhin soal ekosistem Anima Unity ada di sini. Kalo masih bingung, kontak kita aja!
                        </p>
                    </div>

                    {{-- Contact Action Cards (Bento Brutalism) --}}
                    <div class="grid gap-6 px-2">
                        
                        <a href="#" class="brutal-card block bg-[#F0F9FF] border-[4px] border-[#1A1A2E] rounded-3xl p-6 shadow-[6px_6px_0px_#118AB2] group relative overflow-hidden">
                            <div class="absolute -right-4 -bottom-4 text-7xl opacity-20 group-hover:scale-110 transition-transform">💬</div>
                            <div class="flex items-center gap-5 relative z-10">
                                <div class="w-14 h-14 bg-white border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-2xl shadow-[3px_3px_0_#1A1A2E] group-hover:rotate-[10deg] transition-transform">👋</div>
                                <div>
                                    <h3 class="text-xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-1">Ngobrol Langsung</h3>
                                    <p class="text-[10px] font-black text-[#118AB2] uppercase tracking-widest">Bukan bot, asli manusia.</p>
                                </div>
                            </div>
                        </a>

                        <a href="#" class="brutal-card block bg-[#FFFBEB] border-[4px] border-[#1A1A2E] rounded-3xl p-6 shadow-[6px_6px_0px_#FFD166] group relative overflow-hidden ml-0 sm:ml-4">
                            <div class="absolute -right-4 -bottom-4 text-7xl opacity-20 group-hover:scale-110 transition-transform">🐾</div>
                            <div class="flex items-center gap-5 relative z-10">
                                <div class="w-14 h-14 bg-white border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-2xl shadow-[3px_3px_0_#1A1A2E] group-hover:rotate-[-10deg] transition-transform">🦁</div>
                                <div>
                                    <h3 class="text-xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-1">Join Komunitas</h3>
                                    <p class="text-[10px] font-black text-[#B45309] uppercase tracking-widest">Forum, tips & meme lucu.</p>
                                </div>
                            </div>
                        </a>

                        <a href="#" class="brutal-card block bg-[#FFF5F4] border-[4px] border-[#1A1A2E] rounded-3xl p-6 shadow-[6px_6px_0px_#EF476F] group relative overflow-hidden">
                            <div class="absolute -right-4 -bottom-4 text-7xl opacity-20 group-hover:scale-110 transition-transform">🤝</div>
                            <div class="flex items-center gap-5 relative z-10">
                                <div class="w-14 h-14 bg-white border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-2xl shadow-[3px_3px_0_#1A1A2E] group-hover:rotate-[10deg] transition-transform">🏥</div>
                                <div>
                                    <h3 class="text-xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-1">Partnership</h3>
                                    <p class="text-[10px] font-black text-[#EF476F] uppercase tracking-widest">Shelter & Vet, ayo kolab!</p>
                                </div>
                            </div>
                        </a>

                    </div>
                </div>
            </div>

            {{-- RIGHT COLUMN: FAQ Accordion --}}
            <div class="lg:col-span-7 mt-12 lg:mt-0">
                
                {{-- Container FAQ --}}
                <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] sm:rounded-[3rem] p-6 sm:p-10 shadow-[10px_10px_0_#118AB2] sm:shadow-[15px_15px_0_#118AB2] relative rotate-[0.5deg]" x-data="{ active: 1 }">
                    
                    {{-- Pin Marker --}}
                    <div class="absolute -top-6 -left-6 w-16 h-16 bg-[#118AB2] border-[4px] border-[#1A1A2E] rounded-full flex items-center justify-center text-3xl shadow-[4px_4px_0_#1A1A2E] z-10 hidden sm:flex">
                        📌
                    </div>

                    <h2 class="text-2xl sm:text-3xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-8 border-b-[5px] border-dashed border-[#1A1A2E] pb-6 pl-0 sm:pl-10">
                        Frequently Asked Questions
                    </h2>
                    
                    {{-- FAQ Items --}}
                    <div class="space-y-6">
                        
                        {{-- Item 1 --}}
                        <div class="border-[4px] border-[#1A1A2E] rounded-2xl overflow-hidden shadow-[4px_4px_0_#1A1A2E] transition-all bg-white" :class="active === 1 ? 'shadow-none translate-x-1 translate-y-1 bg-[#F0F9FF]' : ''">
                            <button @click="active === 1 ? active = null : active = 1" class="w-full px-5 sm:px-6 py-5 flex items-center justify-between text-left group outline-none">
                                <span class="text-base sm:text-lg font-black text-[#1A1A2E] uppercase tracking-tight group-hover:text-[#118AB2] transition-colors pr-4">
                                    Sebenarnya Anima Unity itu apa sih?
                                </span>
                                <span class="text-2xl flex-shrink-0 transition-transform duration-300" :class="active === 1 ? 'rotate-180' : 'opacity-50 grayscale'">
                                    👇
                                </span>
                            </button>
                            <div x-show="active === 1" x-collapse style="display: none;">
                                <div class="px-5 sm:px-6 pb-6 pt-2 border-t-[3px] border-dashed border-[#1A1A2E]">
                                    <p class="text-[#1A1A2E] font-bold text-sm leading-relaxed">
                                        Anggep aja kita ini <strong>jembatan digital utama</strong> buat pecinta hewan! 🌉 Kita nyambungin Adopter, Shelter terverifikasi, dan Pro (kayak Dokter Hewan & Behaviorist) di satu aplikasi yang asik.
                                    </p>
                                    <div class="mt-4 p-4 bg-[#FFD166] border-[3px] border-[#1A1A2E] rounded-xl text-xs font-black text-[#1A1A2E] uppercase tracking-widest shadow-[3px_3px_0_#1A1A2E] rotate-[-1deg]">
                                        TL;DR: Kita bikin proses nyari rumah buat hewan lebih aman, gampang, dan terorganisir.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- Item 2 --}}
                        <div class="border-[4px] border-[#1A1A2E] rounded-2xl overflow-hidden shadow-[4px_4px_0_#1A1A2E] transition-all bg-white" :class="active === 2 ? 'shadow-none translate-x-1 translate-y-1 bg-[#FFF5F4]' : ''">
                            <button @click="active === 2 ? active = null : active = 2" class="w-full px-5 sm:px-6 py-5 flex items-center justify-between text-left group outline-none">
                                <span class="text-base sm:text-lg font-black text-[#1A1A2E] uppercase tracking-tight group-hover:text-[#EF476F] transition-colors pr-4">
                                    Gimana caranya adopsi anabul?
                                </span>
                                <span class="text-2xl flex-shrink-0 transition-transform duration-300" :class="active === 2 ? 'rotate-180' : 'opacity-50 grayscale'">
                                    👇
                                </span>
                            </button>
                            <div x-show="active === 2" x-collapse style="display: none;">
                                <div class="px-5 sm:px-6 pb-6 pt-2 border-t-[3px] border-dashed border-[#1A1A2E]">
                                    <p class="text-[#1A1A2E] font-bold text-sm leading-relaxed mb-4">Gak ada bisnis gelap di sini! Kita prioritasin <strong>Adopsi Bertanggung Jawab</strong>. Gini alurnya:</p>
                                    <ul class="space-y-4">
                                        <li class="flex items-start gap-3">
                                            <span class="w-8 h-8 rounded-lg bg-white border-[2px] border-[#1A1A2E] flex items-center justify-center text-lg shadow-[2px_2px_0_#1A1A2E] shrink-0">🔎</span>
                                            <span class="text-[#1A1A2E] font-bold text-sm mt-1"><strong>Cari & Filter:</strong> Temuin jodoh anabul lo berdasarkan lokasi atau kepribadian.</span>
                                        </li>
                                        <li class="flex items-start gap-3">
                                            <span class="w-8 h-8 rounded-lg bg-white border-[2px] border-[#1A1A2E] flex items-center justify-center text-lg shadow-[2px_2px_0_#1A1A2E] shrink-0">📝</span>
                                            <span class="text-[#1A1A2E] font-bold text-sm mt-1"><strong>Apply:</strong> Isi profil lo (tenang, data lo aman).</span>
                                        </li>
                                        <li class="flex items-start gap-3">
                                            <span class="w-8 h-8 rounded-lg bg-white border-[2px] border-[#1A1A2E] flex items-center justify-center text-lg shadow-[2px_2px_0_#1A1A2E] shrink-0">🏡</span>
                                            <span class="text-[#1A1A2E] font-bold text-sm mt-1"><strong>Meet & Greet:</strong> Pihak shelter bakal ngobrol sama lo buat mastiin kecocokan.</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {{-- Item 3 --}}
                        <div class="border-[4px] border-[#1A1A2E] rounded-2xl overflow-hidden shadow-[4px_4px_0_#1A1A2E] transition-all bg-white" :class="active === 3 ? 'shadow-none translate-x-1 translate-y-1 bg-[#F0FFF4]' : ''">
                            <button @click="active === 3 ? active = null : active = 3" class="w-full px-5 sm:px-6 py-5 flex items-center justify-between text-left group outline-none">
                                <span class="text-base sm:text-lg font-black text-[#1A1A2E] uppercase tracking-tight group-hover:text-[#06D6A0] transition-colors pr-4">
                                    Siapa aja yang bisa posting di Komunitas?
                                </span>
                                <span class="text-2xl flex-shrink-0 transition-transform duration-300" :class="active === 3 ? 'rotate-180' : 'opacity-50 grayscale'">
                                    👇
                                </span>
                            </button>
                            <div x-show="active === 3" x-collapse style="display: none;">
                                <div class="px-5 sm:px-6 pb-6 pt-2 border-t-[3px] border-dashed border-[#1A1A2E]">
                                    <p class="text-[#1A1A2E] font-bold text-sm leading-relaxed mb-4">
                                        Semua orang yang punya akun terverifikasi! 🎉 Mau share meme kucing lucu atau nanya saran training, monggo masuk.
                                    </p>
                                    <div class="flex flex-wrap items-center gap-3">
                                        <span class="px-3 py-1.5 bg-[#06D6A0] text-white border-[2px] border-[#1A1A2E] rounded-lg text-[10px] font-black uppercase tracking-widest shadow-[2px_2px_0_#1A1A2E]">Pet Owner</span>
                                        <span class="px-3 py-1.5 bg-[#118AB2] text-white border-[2px] border-[#1A1A2E] rounded-lg text-[10px] font-black uppercase tracking-widest shadow-[2px_2px_0_#1A1A2E]">Experts</span>
                                        <span class="px-3 py-1.5 bg-[#EF476F] text-white border-[2px] border-[#1A1A2E] rounded-lg text-[10px] font-black uppercase tracking-widest shadow-[2px_2px_0_#1A1A2E]">Shelters</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- Item 4 --}}
                        <div class="border-[4px] border-[#1A1A2E] rounded-2xl overflow-hidden shadow-[4px_4px_0_#1A1A2E] transition-all bg-white" :class="active === 4 ? 'shadow-none translate-x-1 translate-y-1 bg-[#FFFBEB]' : ''">
                            <button @click="active === 4 ? active = null : active = 4" class="w-full px-5 sm:px-6 py-5 flex items-center justify-between text-left group outline-none">
                                <span class="text-base sm:text-lg font-black text-[#1A1A2E] uppercase tracking-tight group-hover:text-[#B45309] transition-colors pr-4">
                                    Fitur Tanya Dokter (Telemedicine) itu gratis?
                                </span>
                                <span class="text-2xl flex-shrink-0 transition-transform duration-300" :class="active === 4 ? 'rotate-180' : 'opacity-50 grayscale'">
                                    👇
                                </span>
                            </button>
                            <div x-show="active === 4" x-collapse style="display: none;">
                                <div class="px-5 sm:px-6 pb-6 pt-2 border-t-[3px] border-dashed border-[#1A1A2E]">
                                    <p class="text-[#1A1A2E] font-bold text-sm leading-relaxed mb-3">
                                        Segera hadir! 🚀 Kalo fitur cek gejala dasar (symptom checkers) mungkin gratis, tapi <strong>konsultasi 1-on-1 sama Dokter Hewan asli bakal berbayar</strong> (tapi tetep terjangkau kok!).
                                    </p>
                                    <p class="p-3 bg-white border-[2px] border-dashed border-[#1A1A2E] rounded-xl text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                        *Cocok buat nanya tips diet atau perilaku. Kalo darurat/kritis, tetep WAJIB bawa ke klinik terdekat! 🚑
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
                
                {{-- Footer Text (Sticker) --}}
                <div class="mt-12 text-center lg:text-left pl-0 lg:pl-6 px-4">
                    <p class="text-[10px] sm:text-[11px] font-black text-[#1A1A2E] uppercase tracking-widest bg-white border-[3px] border-[#1A1A2E] px-4 sm:px-6 py-4 rounded-2xl inline-block shadow-[4px_4px_0_#FFD166] rotate-[-1deg]">
                        Masih pusing? <a href="#" class="text-[#EF476F] hover:text-[#1A1A2E] underline decoration-[3px] underline-offset-4 transition-colors">Kirim pesan ke kita! 💌</a>
                    </p>
                </div>
            </div>

        </div>
    </div>
</x-guest-layout>
