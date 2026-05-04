<x-guest-layout>
    {{-- Decorative Dot Grid Background --}}
    <div class="fixed inset-0 pointer-events-none select-none z-0 opacity-[0.08]" 
         style="background-image: radial-gradient(#1A1A2E 1.5px, transparent 1.5px); background-size: 30px 30px; background-color: #FFF8F0;">
    </div>

    {{-- STICKY NAVBAR HEADER --}}
    <div class="sticky top-0 z-40 bg-[#FFD166] border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_5px_0px_#1A1A2E] transition-all">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 bg-white border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-2xl shadow-[3px_3px_0_#1A1A2E] rotate-[5deg]">
                        ⚖️
                    </div>
                    <div>
                        <h2 class="font-black text-xl sm:text-2xl text-[#1A1A2E] uppercase tracking-tighter leading-none">
                            Terms & Conditions
                        </h2>
                        <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mt-1">
                            Aturan Main & Kesepakatan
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

    <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 z-10">
        
        {{-- HERO SECTION --}}
        <div class="flex flex-col md:flex-row items-center justify-between mb-16 gap-10">
            <div class="flex-1 text-center md:text-left relative">
                
                {{-- Badge --}}
                <div class="inline-flex items-center gap-2 px-4 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl text-[#1A1A2E] text-[10px] font-black uppercase tracking-widest mb-6 shadow-[4px_4px_0_#06D6A0] rotate-[-2deg]">
                    <span>🚦</span> Legal Stuff
                </div>
                
                <h1 class="text-5xl lg:text-7xl font-black text-[#1A1A2E] uppercase tracking-tighter leading-none mb-6 relative z-10">
                    Aturan <br>
                    <span class="inline-block bg-[#EF476F] text-white px-4 border-[4px] border-[#1A1A2E] mt-2 rotate-[2deg] shadow-[6px_6px_0_#1A1A2E]">Mainnya.</span>
                </h1>
                
                <div class="inline-block bg-[#118AB2] border-[3px] border-[#1A1A2E] px-4 py-1.5 rounded-lg shadow-[3px_3px_0_#1A1A2E] rotate-[1deg] mb-6">
                    <p class="text-[10px] text-white font-black uppercase tracking-widest">
                        Berlaku Sejak: <span class="text-[#FFD166]">1 Nov 2025</span>
                    </p>
                </div>
                
                <p class="text-[#1A1A2E] font-bold text-base sm:text-lg leading-relaxed max-w-lg mx-auto md:mx-0">
                    Biar Anima Unity tetep jadi tempat yang asik buat manusia dan anabul, kita punya aturan dasar. Bahasa hukum kita buang, ini versi gampangnya.
                </p>
            </div>

            {{-- Illustration (Brutalist Stack) --}}
            <div class="relative w-48 h-48 hidden md:block">
                <div class="absolute inset-0 bg-[#06D6A0] border-[4px] border-[#1A1A2E] rounded-3xl rotate-[15deg] shadow-[8px_8px_0_#1A1A2E]"></div>
                <div class="absolute inset-0 bg-[#EF476F] border-[4px] border-[#1A1A2E] rounded-3xl rotate-[5deg] shadow-[8px_8px_0_#1A1A2E]"></div>
                <div class="absolute inset-0 bg-white border-[4px] border-[#1A1A2E] rounded-3xl rotate-[-5deg] shadow-[8px_8px_0_#1A1A2E] flex flex-col items-center justify-center hover:rotate-0 transition-transform">
                    <span class="text-6xl">📜</span>
                    <span class="text-[12px] font-black uppercase mt-2">Rules</span>
                </div>
            </div>
        </div>

        {{-- CONTENT WRAPPER (The Big Document) --}}
        <div class="bg-white border-[6px] border-[#1A1A2E] rounded-[3rem] p-6 sm:p-12 lg:p-16 shadow-[15px_15px_0_#118AB2] relative">
            
            {{-- Tape Decoration --}}
            <div class="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#EF476F] border-[3px] border-[#1A1A2E] rotate-[-2deg] z-20 shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
                <span class="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none">SYARAT & KETENTUAN</span>
            </div>

            <div class="space-y-16 pt-4">
                
                {{-- Section 1 --}}
                <div class="group border-b-[4px] border-dashed border-[#1A1A2E] pb-10">
                    <div class="flex flex-col sm:flex-row items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-[#FFFBEB] border-[4px] border-[#1A1A2E] rounded-2xl flex items-center justify-center text-3xl shadow-[4px_4px_0_#FFD166] group-hover:rotate-[10deg] transition-transform">
                            👍
                        </div>
                        <div class="flex-1">
                            <h2 class="text-2xl lg:text-3xl font-black text-[#1A1A2E] uppercase tracking-tight mb-4 group-hover:text-[#FFD166] transition-colors">
                                1. Paham & Setuju
                            </h2>
                            <p class="text-[#1A1A2E] font-bold text-sm lg:text-base leading-relaxed bg-[#FFF8F0] p-5 rounded-2xl border-[3px] border-[#1A1A2E]">
                                Dengan login dan pake ekosistem Anima Unity, berarti lo udah toss sama kita dan setuju ngikutin aturan ini. Kalo lo gak setuju, ya... mungkin mending tutup app-nya aja.
                            </p>
                        </div>
                    </div>
                </div>

                {{-- Section 2 --}}
                <div class="group border-b-[4px] border-dashed border-[#1A1A2E] pb-10">
                    <div class="flex flex-col sm:flex-row items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-[#FFF5F4] border-[4px] border-[#1A1A2E] rounded-2xl flex items-center justify-center text-3xl shadow-[4px_4px_0_#EF476F] group-hover:-rotate-[10deg] transition-transform">
                            🚫
                        </div>
                        <div class="flex-1">
                            <h2 class="text-2xl lg:text-3xl font-black text-[#1A1A2E] uppercase tracking-tight mb-4 group-hover:text-[#EF476F] transition-colors">
                                2. Zona Terlarang ("No-Go")
                            </h2>
                            <p class="text-[#1A1A2E] font-bold text-sm lg:text-base leading-relaxed mb-6">
                                Kita asik kok, tapi kita batesin orang rese. Jangan pernah pake Anima Unity buat hal-hal ini:
                            </p>
                            
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div class="bg-white border-[3px] border-[#1A1A2E] p-4 rounded-xl shadow-[4px_4px_0_#E5E7EB] hover:translate-y-1 hover:shadow-none transition-all">
                                    <div class="font-black text-[#EF476F] uppercase text-[11px] mb-1 flex items-center gap-1"><span>🤬</span> Toxic</div>
                                    <p class="text-xs font-bold text-gray-500">Hate speech, ancaman, atau pelecehan.</p>
                                </div>
                                <div class="bg-white border-[3px] border-[#1A1A2E] p-4 rounded-xl shadow-[4px_4px_0_#E5E7EB] hover:translate-y-1 hover:shadow-none transition-all">
                                    <div class="font-black text-[#EF476F] uppercase text-[11px] mb-1 flex items-center gap-1"><span>🕵️</span> Creepy</div>
                                    <p class="text-xs font-bold text-gray-500">Doxxing / sebar info pribadi orang lain.</p>
                                </div>
                                <div class="bg-white border-[3px] border-[#1A1A2E] p-4 rounded-xl shadow-[4px_4px_0_#E5E7EB] hover:translate-y-1 hover:shadow-none transition-all">
                                    <div class="font-black text-[#EF476F] uppercase text-[11px] mb-1 flex items-center gap-1"><span>🤖</span> Spam</div>
                                    <p class="text-xs font-bold text-gray-500">Nyebar link scam, bot, atau malware.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {{-- Section 3 --}}
                <div class="group border-b-[4px] border-dashed border-[#1A1A2E] pb-10">
                    <div class="flex flex-col sm:flex-row items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-[#F0F9FF] border-[4px] border-[#1A1A2E] rounded-2xl flex items-center justify-center text-3xl shadow-[4px_4px_0_#118AB2] group-hover:rotate-[10deg] transition-transform">
                            💬
                        </div>
                        <div class="flex-1">
                            <h2 class="text-2xl lg:text-3xl font-black text-[#1A1A2E] uppercase tracking-tight mb-4 group-hover:text-[#118AB2] transition-colors">
                                3. Vibes Komunitas
                            </h2>
                            <p class="text-[#1A1A2E] font-bold text-sm lg:text-base leading-relaxed">
                                Apa yang lo ketik, itu tanggung jawab lo. Kita dukung *free speech*, tapi kita punya hak (meski bukan kewajiban) buat ngehapus konten yang ngerusak *vibe* positif atau langgar aturan.
                            </p>
                        </div>
                    </div>
                </div>

                {{-- Section 4 --}}
                <div class="group border-b-[4px] border-dashed border-[#1A1A2E] pb-10">
                    <div class="flex flex-col sm:flex-row items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-[#F0FFF4] border-[4px] border-[#1A1A2E] rounded-2xl flex items-center justify-center text-3xl shadow-[4px_4px_0_#06D6A0] group-hover:-rotate-[10deg] transition-transform">
                            🏡
                        </div>
                        <div class="flex-1">
                            <h2 class="text-2xl lg:text-3xl font-black text-[#1A1A2E] uppercase tracking-tight mb-4 group-hover:text-[#06D6A0] transition-colors">
                                4. Realita Adopsi
                            </h2>
                            <p class="text-[#1A1A2E] font-bold text-sm lg:text-base leading-relaxed">
                                Kita ini *matchmaker*, bukan *guardian*. <strong>Shelter punya keputusan mutlak.</strong> Mereka bebas nolak atau nerima aplikasi adopsi lo berdasarkan proses *vetting* mereka sendiri. Kita gak akan ikut campur.
                            </p>
                        </div>
                    </div>
                </div>

                {{-- Section 5 --}}
                <div class="group pb-4">
                    <div class="flex flex-col sm:flex-row items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-gray-100 border-[4px] border-[#1A1A2E] rounded-2xl flex items-center justify-center text-3xl shadow-[4px_4px_0_#1A1A2E] group-hover:rotate-[10deg] transition-transform">
                            🚪
                        </div>
                        <div class="flex-1">
                            <h2 class="text-2xl lg:text-3xl font-black text-[#1A1A2E] uppercase tracking-tight mb-4 group-hover:text-gray-600 transition-colors">
                                5. Banned & Kick
                            </h2>
                            <p class="text-[#1A1A2E] font-bold text-sm lg:text-base leading-relaxed">
                                Amit-amit sih, tapi kita bisa nge-*suspend* atau ngehapus akun yang melanggar aturan ini tanpa peringatan. Main cantik aja, dan kita bakal baik-baik aja.
                            </p>
                        </div>
                    </div>
                </div>

            </div>

            {{-- Signature / Agreement Box (Brutal Banner) --}}
            <div class="mt-16 bg-[#FFD166] border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-8 text-[#1A1A2E] relative overflow-hidden group shadow-[10px_10px_0_#1A1A2E] rotate-[-1deg]">
                
                {{-- Decorative Shapes --}}
                <div class="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-full group-hover:scale-150 transition-transform duration-700 opacity-30 blur-xl"></div>

                <div class="flex flex-col md:flex-row items-center gap-6 relative z-10">
                    <div class="w-16 h-16 bg-white border-[4px] border-[#1A1A2E] rounded-full flex items-center justify-center text-3xl shadow-[4px_4px_0_#1A1A2E] shrink-0 rotate-[10deg]">
                        ✍️
                    </div>
                    <div class="text-center md:text-left">
                        <h3 class="text-xl sm:text-2xl font-black uppercase tracking-tighter mb-1">Cuma Modal Numpang Lewat Sini...</h3>
                        <p class="text-[#1A1A2E] font-black text-[11px] uppercase tracking-widest">
                            Berarti lo udah setuju sama semua aturan di atas. Pastiin lo udah baca ya (seenggaknya yang dicetak tebel)!
                        </p>
                    </div>
                </div>
            </div>

            {{-- Contact Legal --}}
            <div class="mt-12 text-center">
                <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Bingung soal aturan hukumnya?</p>
                <a href="#" class="inline-flex items-center gap-3 px-6 py-4 bg-[#1A1A2E] text-white border-[3px] border-[#1A1A2E] rounded-xl text-[11px] font-black uppercase tracking-[0.2em] shadow-[4px_4px_0_#06D6A0] hover:bg-[#118AB2] active:translate-y-1 active:shadow-none transition-all">
                    <span>✉️</span> Tanya Tim Legal
                </a>
            </div>

        </div>

        {{-- Footer Link --}}
        <div class="mt-12 text-center">
            <a href="/" class="inline-flex items-center gap-3 px-6 py-3 bg-white border-[3px] border-[#1A1A2E] rounded-xl text-[#1A1A2E] font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0_#1A1A2E] hover:bg-[#EF476F] hover:text-white active:translate-y-1 active:shadow-none transition-all">
                <span>🔙</span> Balik ke Beranda
            </a>
        </div>

    </div>
</x-guest-layout>
