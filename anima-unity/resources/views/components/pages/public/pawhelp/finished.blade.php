<x-guest-layout>
    <div class="min-h-screen bg-[#FFF8F0] flex items-center justify-center px-4 sm:px-6 pt-28 pb-16 overflow-hidden relative selection:bg-[#EF476F] selection:text-white">

        {{-- Background decorative blobs --}}
        <div class="absolute top-0 left-0 w-72 h-72 bg-[#06D6A0] rounded-full opacity-10 -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none"></div>
        <div class="absolute bottom-0 right-0 w-96 h-96 bg-[#EF476F] rounded-full opacity-10 translate-x-1/2 translate-y-1/2 blur-3xl pointer-events-none"></div>
        <div class="absolute top-1/2 left-1/4 w-48 h-48 bg-[#FFD166] rounded-full opacity-20 blur-2xl pointer-events-none"></div>

        {{-- Floating paw prints --}}
        <div class="absolute top-32 right-6 sm:right-12 text-3xl sm:text-4xl opacity-10 rotate-12 select-none animate-bounce">🐾</div>
        <div class="absolute bottom-24 left-4 sm:left-10 text-2xl sm:text-3xl opacity-10 -rotate-12 select-none animate-bounce" style="animation-delay: 0.5s;">🐾</div>
        <div class="absolute top-1/3 right-1/4 text-xl sm:text-2xl opacity-10 rotate-45 select-none animate-bounce" style="animation-delay: 1s;">🐾</div>

        <div class="max-w-sm sm:max-w-lg w-full relative z-10">

            {{-- Main Card --}}
            <div id="main-card"
                 class="bg-white rounded-[1.5rem] sm:rounded-[2rem] border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] sm:shadow-[16px_16px_0px_#1A1A2E] p-6 sm:p-12 text-center opacity-0 translate-y-8 transition-all duration-700">

                {{-- Success Icon --}}
                <div class="relative inline-block mb-5 sm:mb-6">
                    <div id="icon-ring"
                         class="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-[#06D6A0] border-[4px] border-[#1A1A2E] flex items-center justify-center mx-auto shadow-[4px_4px_0px_#1A1A2E] sm:shadow-[6px_6px_0px_#1A1A2E] scale-0 transition-transform duration-500">
                        <svg class="w-10 h-10 sm:w-14 sm:h-14 text-[#1A1A2E]" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <span class="sparkle absolute -top-2 -right-2 text-xl sm:text-2xl opacity-0">✨</span>
                    <span class="sparkle absolute -bottom-1 -left-3 text-lg sm:text-xl opacity-0">⭐</span>
                    <span class="sparkle absolute top-0 -left-4 text-base sm:text-lg opacity-0">💛</span>
                </div>

                {{-- Heading --}}
                <div id="text-block" class="opacity-0 translate-y-4 transition-all duration-500">
                    <p class="text-[10px] sm:text-xs font-black text-[#EF476F] uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-2">
                        Mantap! 🐱
                    </p>
                    <h1 class="text-3xl sm:text-5xl font-black text-[#1A1A2E] uppercase tracking-tighter leading-none mb-3 sm:mb-4">
                        Donasi<br>Berhasil!
                    </h1>
                    <p class="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed max-w-xs mx-auto">
                        Pembayaran kamu sedang diproses. Cek email secara berkala ya. Setiap donasi berarti bagi mereka yang membutuhkan. 🐾
                    </p>
                </div>

                {{-- Divider --}}
                <div id="divider" class="my-5 sm:my-8 opacity-0 transition-opacity duration-500">
                    <div class="flex items-center gap-3">
                        <div class="flex-1 h-[3px] bg-[#1A1A2E] rounded"></div>
                        <span class="text-lg sm:text-xl">🐾</span>
                        <div class="flex-1 h-[3px] bg-[#1A1A2E] rounded"></div>
                    </div>
                </div>

                {{-- Info boxes --}}
                <div id="info-block" class="opacity-0 translate-y-4 transition-all duration-500 space-y-3 mb-6 sm:mb-8">
                    <div class="flex items-center gap-3 bg-[#FFF8F0] rounded-xl border-[3px] border-[#1A1A2E] px-3 sm:px-4 py-3 text-left">
                        <span class="text-xl sm:text-2xl">📧</span>
                        <div>
                            <p class="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</p>
                            <p class="text-xs sm:text-sm font-black text-[#1A1A2E]">Pembayaran sedang diverifikasi</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3 bg-[#FFF8F0] rounded-xl border-[3px] border-[#1A1A2E] px-3 sm:px-4 py-3 text-left">
                        <span class="text-xl sm:text-2xl">⏱️</span>
                        <div>
                            <p class="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest">Estimasi</p>
                            <p class="text-xs sm:text-sm font-black text-[#1A1A2E]">Cek email untuk konfirmasi</p>
                        </div>
                    </div>
                </div>

                {{-- CTA Buttons --}}
                <div id="btn-block" class="opacity-0 translate-y-4 transition-all duration-500 space-y-3">
                    <a href="{{ url('/') }}"
                       class="block w-full py-3 sm:py-4 bg-[#EF476F] text-white font-black uppercase tracking-widest text-xs sm:text-sm rounded-xl sm:rounded-2xl border-[4px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] sm:shadow-[6px_6px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                        Kembali ke Beranda
                    </a>
                </div>

            </div>

            {{-- Bottom note --}}
            <p id="bottom-note" class="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-4 sm:mt-6 opacity-0 transition-opacity duration-500">
                Anima Unity · Bersama untuk mereka 🐶🐱
            </p>

        </div>
    </div>

    <style>
        @keyframes sparkle-in {
            0%   { opacity: 0; transform: scale(0) rotate(-20deg); }
            100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        .sparkle-show {
            animation: sparkle-in 0.4s ease forwards;
        }
    </style>

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            setTimeout(() => {
                const card = document.getElementById('main-card');
                card.classList.remove('opacity-0', 'translate-y-8');
            }, 100);

            setTimeout(() => {
                const ring = document.getElementById('icon-ring');
                ring.classList.remove('scale-0');
                ring.style.transform = 'scale(1)';
            }, 400);

            setTimeout(() => {
                document.querySelectorAll('.sparkle').forEach(el => el.classList.add('sparkle-show'));
            }, 700);

            ['text-block', 'divider', 'info-block', 'btn-block', 'bottom-note'].forEach((id, i) => {
                setTimeout(() => {
                    const el = document.getElementById(id);
                    if (el) el.classList.remove('opacity-0', 'translate-y-4');
                }, 500 + (i * 150));
            });
        });
    </script>
</x-guest-layout>
