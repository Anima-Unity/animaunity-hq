<x-guest-layout>
    {{-- Main Wrapper: Centering with safe padding for Fixed Header --}}
    <section 
        x-data="{ show: false }" 
        x-init="setTimeout(() => show = true, 50)"
        class="relative min-h-screen w-full flex items-center justify-center pt-28 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style="background-color: #FFF8F0;"
    >
        {{-- ===================== DECORATIVE BACKGROUND ===================== --}}
        <div class="absolute inset-0 pointer-events-none select-none">
            <div class="absolute inset-0" style="background-image: radial-gradient(circle, #FF6F61 1.2px, transparent 1.2px); background-size: 28px 28px; opacity: 0.07;"></div>
            
            {{-- Adaptive Blobs: Ukurannya mengecil di mobile --}}
            <div class="absolute top-[-5%] right-[-5%] w-64 h-64 lg:w-[450px] lg:h-[450px] opacity-10 animate-drift-slow"
                 style="background: #FFD166; border-radius: 40% 60% 70% 30% / 50% 60% 40% 50%;"></div>
            <div class="absolute bottom-[5%] left-[-5%] w-56 h-56 lg:w-[380px] lg:h-[380px] opacity-10 animate-drift-slow animation-delay-2000"
                 style="background: #118AB2; border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;"></div>
        </div>

        {{-- ===================== THE BENTO BOX (Responsive Card) ===================== --}}
        <div 
            x-show="show"
            x-transition:enter="transition duration-1000 ease-out"
            x-transition:enter-start="opacity-0 translate-y-8"
            x-transition:enter-end="opacity-100 translate-y-0"
            {{-- 
                 Mobile: max-w-md (narrow)
                 Desktop: lg:max-w-5xl (wide)
                 lg:min-h-[600px] biar tingginya stabil di layar gede
            --}}
            class="relative z-10 w-full max-w-md lg:max-w-5xl bg-white rounded-[2.5rem] border-[4px] lg:border-[6px] border-white flex flex-col lg:flex-row overflow-hidden"
            style="box-shadow: 0 12px 0 #FFD166, 0 20px 40px -12px rgba(0,0,0,0.15);"
        >
            
            {{-- LEFT SIDE: Visual Storytelling (Hidden on Mobile, Visible on LG) --}}
            <div class="hidden lg:flex lg:w-5/12 relative p-12 flex-col justify-between overflow-hidden"
                 style="background-color: #FFF8F0; border-right: 5px border-dashed #E5E7EB;">
                
                {{-- Decorative Star --}}
                <div class="absolute top-8 right-8 text-[#EF476F] opacity-30 animate-blob">
                    <svg class="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
                    </svg>
                </div>

                <div class="space-y-6">
                    <div class="inline-flex items-center gap-3 px-5 py-2 rounded-full border-[2.5px] border-white shadow-[0_4px_0_#FFD166]"
                         style="background: #FFF8F0;">
                        <span class="text-[10px] font-black tracking-[0.2em] uppercase text-gray-900">📬 Verification</span>
                    </div>

                    <h1 class="text-6xl font-black text-gray-900 leading-[0.95] tracking-tight">
                        Check <br/>
                        <span class="relative inline-block pb-2" style="color: #FFD166;">
                            Inbox.
                            <svg class="absolute -bottom-2 left-0 w-full h-4" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 8 C 20 1, 50 15, 80 5 L 100 8" stroke="#EF476F" stroke-width="5" stroke-linecap="round" fill="none"/>
                            </svg>
                        </span>
                    </h1>
                    <p class="text-lg font-bold text-gray-500 leading-tight max-w-xs">
                        Tinggal selangkah lagi buat gabung bareng rescuer lainnya! 🐾
                    </p>
                </div>

                <div class="relative group cursor-pointer">
                    <div class="p-6 rounded-[2rem] border-[4px] border-white shadow-[6px_6px_0px_#06D6A0] transition-transform group-hover:-rotate-2 duration-300"
                         style="background: #FFF8F0;">
                        <div class="flex items-center gap-4">
                            <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border-2 border-white bg-white shadow-[3px_3px_0_#FFD166]">📧</div>
                            <div>
                                <p class="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Status</p>
                                <p class="text-sm font-black text-gray-900">Pending Approval</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {{-- RIGHT SIDE: Form Content (Mobile Friendly) --}}
            <div class="w-full lg:w-7/12 p-8 sm:p-12 lg:p-16 bg-white flex flex-col justify-center">
                <div class="max-w-sm mx-auto w-full">
                    
                    {{-- Mobile Header Visual (Cuma muncul di HP) --}}
                    <div class="lg:hidden text-center mb-8">
                        <div class="inline-flex w-20 h-20 bg-[#FFF8F0] border-[4px] border-white rounded-[1.8rem] items-center justify-center text-4xl shadow-[6px_6px_0_#FFD166] mb-6">
                            📬
                        </div>
                        <h2 class="text-3xl font-black text-gray-900 uppercase tracking-tight">Cek Email!</h2>
                    </div>

                    {{-- Desktop Header (Cuma muncul di layar gede) --}}
                    <div class="hidden lg:block mb-10">
                        <h2 class="text-4xl font-black text-gray-900 uppercase tracking-tight">Verifikasi Akun</h2>
                        <div class="w-16 h-2 bg-[#FFD166] rounded-full mt-3"></div>
                    </div>

                    <p class="text-gray-500 font-bold text-center lg:text-left leading-relaxed mb-10">
                        {{ __('Terima kasih sudah daftar! Mohon verifikasi email kamu melalui link yang baru saja kami kirimkan.') }}
                    </p>

                    {{-- Success Alert gaya Folk --}}
                    @if (session('status') == 'verification-link-sent')
                        <div class="mb-8 p-4 rounded-2xl border-[3px] border-white text-[10px] font-black text-[#06D6A0] uppercase tracking-[0.15em] flex items-center gap-3 shadow-[4px_4px_0_#06D6A0] animate-bounce-slow"
                             style="background: #FFF8F0;">
                            <span class="text-lg">✨</span>
                            {{ __('Link baru sukses dikirim!') }}
                        </div>
                    @endif

                    <div class="space-y-5">
                        <form method="POST" action="{{ route('verification.send') }}">
                            @csrf
                            <button type="submit" 
                                    class="group relative w-full px-8 py-5 rounded-2xl font-black overflow-hidden transition-all duration-300 hover:-translate-y-1 active:scale-[0.98]"
                                    style="background:#1A1A2E; color:#fff; box-shadow: 6px 6px 0px #FFD166;">
                                <div class="absolute inset-0 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"
                                     style="background:#FFD166;"></div>
                                <span class="relative flex items-center justify-center gap-3 tracking-widest text-sm uppercase group-hover:text-gray-900">
                                    📨 Kirim Ulang Link
                                </span>
                            </button>
                        </form>

                        <form method="POST" action="{{ route('logout') }}" class="text-center">
                            @csrf
                            <button type="submit" 
                                    class="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-[#EF476F] transition-colors underline underline-offset-8 decoration-2 decoration-gray-100 hover:decoration-[#EF476F]">
                                {{ __('Bukan email kamu? Keluar') }}
                            </button>
                        </form>
                    </div>

                    {{-- Footer Info --}}
                    <div class="mt-12 pt-8 border-t-[3px] border-dashed border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <span class="text-[9px] font-black text-gray-300 uppercase tracking-widest">Anima Unity 2026</span>
                        <a href="#" class="text-[9px] font-black text-[#118AB2] uppercase tracking-widest hover:underline">Butuh Bantuan?</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <style>
        /* Tetap pakai animasi yang sama agar satu DNA */
        @keyframes drift-slow {
            0%, 100% { transform: translate(0, 0); }
            50% { transform: translate(15px, -15px); }
        }
        .animate-drift-slow { animation: drift-slow 12s ease-in-out infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
    </style>
</x-guest-layout>
