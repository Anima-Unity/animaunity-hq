<x-guest-layout>
    {{-- Custom Styles for Animation & Neo-Brutalism --}}
    <style>
        .animate-fade-in-up {
            animation: fadeInUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        .delay-100 { animation-delay: 0.1s; opacity: 0; }
        .delay-200 { animation-delay: 0.2s; opacity: 0; }
        
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px) scale(0.95); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Zigzag ticket edge effect */
        .ticket-edge {
            background-image: radial-gradient(circle at 10px 0, transparent 10px, #1A1A2E 11px);
            background-size: 24px 10px;
            background-repeat: repeat-x;
            height: 10px;
            width: 100%;
        }
    </style>

    <div class="min-h-screen bg-[#FFF8F0] flex flex-col justify-center items-center p-6 pt-24 lg:pt-28 pb-12 font-sans overflow-x-hidden selection:bg-[#EF476F] selection:text-white">
        
        {{-- ===================== 1. SUCCESS ANIMATION HEADER ===================== --}}
        <div class="text-center mb-10 animate-fade-in-up relative z-10">
            <div class="inline-flex items-center justify-center w-24 h-24 bg-[#06D6A0] border-[4px] border-[#1A1A2E] rounded-3xl mb-6 shadow-[6px_6px_0px_#1A1A2E] -rotate-6 hover:rotate-0 transition-transform cursor-default">
                <span class="text-5xl">🎉</span>
            </div>
            <h1 class="text-4xl md:text-5xl font-black text-[#1A1A2E] tracking-tighter uppercase mb-3">
                Report <span class="text-[#EF476F]">Received!</span>
            </h1>
            <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-[0.2em] bg-[#FFD166] inline-block px-4 py-2 border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] rotate-2">
                Terima kasih atas kepedulianmu. 🐾
            </p>
        </div>

        {{-- ===================== 2. THE TICKET CARD ===================== --}}
        <div class="w-full max-w-sm bg-white rounded-[2rem] border-[4px] border-[#1A1A2E] shadow-[12px_12px_0px_#1A1A2E] relative overflow-hidden animate-fade-in-up delay-100 -rotate-1 hover:rotate-0 transition-transform">
            
            {{-- Ticket Header: Map/Photo --}}
            <div class="h-48 bg-[#118AB2] relative border-b-[4px] border-[#1A1A2E]" style="background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px);">
                @if($report->photo_path)
                    <img src="{{ asset('storage/' . $report->photo_path) }}" class="w-full h-full object-cover grayscale-[0.2] contrast-[1.1]">
                @else
                    <div class="w-full h-full flex items-center justify-center">
                        <span class="text-6xl bg-white p-4 rounded-3xl border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#1A1A2E] rotate-6">📸</span>
                    </div>
                @endif

                {{-- Status Badge Sticker --}}
                <div class="absolute bottom-4 left-4">
                    <span class="px-4 py-2 bg-[#EF476F] border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] rounded-xl text-white text-[10px] font-black uppercase tracking-widest -rotate-2 inline-block">
                        🚨 New Report
                    </span>
                </div>
            </div>

            {{-- Ticket Body --}}
            <div class="p-6 sm:p-8 relative bg-white">
                
                {{-- ID Section --}}
                <div class="text-center pb-6 border-b-[4px] border-dashed border-[#1A1A2E]/20 mb-6">
                    <p class="text-[9px] font-black text-[#1A1A2E] uppercase tracking-[0.3em] mb-2 bg-gray-100 inline-block px-3 py-1 rounded-lg border-[2px] border-[#1A1A2E]">Report ID</p>
                    <div class="flex items-center justify-center gap-3 group cursor-pointer" onclick="copyToClipboard('{{ $report->id }}')">
                        <span class="text-3xl font-black text-[#1A1A2E] tracking-tighter uppercase">
                            #{{ strtoupper(substr($report->id, -6)) }}
                        </span>
                        <button class="w-10 h-10 bg-white border-[3px] border-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] rounded-xl flex items-center justify-center text-lg hover:bg-[#FFD166] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all" title="Copy ID">
                            📋
                        </button>
                    </div>
                    <p id="copy-toast" class="text-[10px] text-[#06D6A0] font-black uppercase tracking-widest mt-2 hidden">✅ ID Copied Successfully!</p>
                </div>

                {{-- Details --}}
                <div class="space-y-4 mb-8">
                    <div class="flex justify-between items-center border-b-[2px] border-dashed border-gray-200 pb-2">
                        <span class="text-[10px] font-black text-gray-500 uppercase tracking-widest">Time ⏰</span>
                        <span class="text-xs font-black text-[#1A1A2E] text-right">{{ $report->created_at->format('d M Y, H:i') }}</span>
                    </div>
                    <div class="flex justify-between items-center border-b-[2px] border-dashed border-gray-200 pb-2">
                        <span class="text-[10px] font-black text-gray-500 uppercase tracking-widest">Reporter 👤</span>
                        <span class="text-xs font-black text-[#1A1A2E] text-right uppercase">{{ $report->reporter_name }}</span>
                    </div>
                    <div class="bg-[#F9FAFB] p-4 rounded-xl border-[3px] border-[#1A1A2E] shadow-inner">
                        <p class="text-[9px] text-[#1A1A2E] uppercase font-black tracking-widest mb-1">Location 📍</p>
                        <p class="text-xs font-bold text-[#1A1A2E] line-clamp-2 leading-relaxed uppercase">
                            {{ $report->location_address }}
                        </p>
                    </div>
                </div>

                {{-- Next Steps Box --}}
                <div class="bg-[#F0F9FF] p-5 rounded-2xl border-[4px] border-[#1A1A2E] shadow-[4px_4px_0px_#118AB2] rotate-1">
                    <h4 class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2 flex items-center gap-2">
                        <span class="text-lg">💡</span> What's Next?
                    </h4>
                    <p class="text-[10px] font-bold text-gray-600 leading-relaxed uppercase tracking-wide">
                        Tim kami akan segera memverifikasi. @guest Simpan <strong>Report ID</strong> di atas untuk mengecek status laporannya ya.@endguest @auth Pantau perkembangannya langsung di menu "My Reports". @endauth
                    </p>
                </div>
            </div>

            {{-- Ticket Footer --}}
            <div class="bg-[#1A1A2E] p-4 text-center border-t-[4px] border-[#1A1A2E]">
                <p class="text-[10px] text-[#FFD166] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                    <span>🦸‍♂️</span> You're an Animal Hero!
                </p>
            </div>
        </div>

        {{-- ===================== 3. ACTION BUTTONS ===================== --}}
        <div class="mt-8 space-y-4 w-full max-w-sm animate-fade-in-up delay-200 relative z-10">
            @auth
                <a href="{{ route('my-reports.show', $report->id) }}" 
                   class="w-full flex items-center justify-center gap-3 py-5 bg-[#EF476F] text-white font-black uppercase tracking-widest text-sm rounded-2xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                    <span>📡 Monitor Status</span>
                </a>
                <div class="text-center mt-6">
                    <a href="/" class="inline-block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest bg-white px-5 py-2 border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] rounded-xl hover:bg-[#FFD166] transition-colors">🏠 Back to Home</a>
                </div>
            @else
                <div class="grid grid-cols-2 gap-4">
                    <button onclick="window.location.href='{{ route('report.create') }}'"
                       class="w-full py-4 flex items-center justify-center gap-2 bg-white border-[4px] border-[#1A1A2E] text-[#1A1A2E] font-black uppercase tracking-widest text-[10px] rounded-2xl shadow-[6px_6px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:bg-gray-100 transition-all">
                        📝 Report Again
                    </button>
                    {{-- Share Button --}}
                    <a href="https://wa.me/?text=I%20just%20reported%20a%20stray%20animal.%20Help%20monitor%20on%20ShelterConnect!%20ID:%20{{ $report->id }}" target="_blank"
                       class="w-full py-4 bg-[#06D6A0] border-[4px] border-[#1A1A2E] text-[#1A1A2E] font-black uppercase tracking-widest text-[10px] rounded-2xl shadow-[6px_6px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none hover:bg-[#05b586] transition-all flex items-center justify-center gap-2">
                        💬 Share WA
                    </a>
                </div>
                <div class="text-center mt-8">
                    <a href="/" class="inline-block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest bg-white px-5 py-2 border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] rounded-xl hover:translate-x-1 hover:translate-y-1 hover:shadow-none hover:bg-[#FFD166] transition-all">🏠 Back to Home</a>
                </div>
            @endauth
        </div>
    </div>

    {{-- Script untuk tombol Copy ID --}}
    <script>
        function copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                const toast = document.getElementById('copy-toast');
                toast.classList.remove('hidden');
                toast.classList.add('animate-fade-in-up');
                setTimeout(() => {
                    toast.classList.add('hidden');
                    toast.classList.remove('animate-fade-in-up');
                }, 2500);
            });
        }
    </script>
</x-guest-layout>
