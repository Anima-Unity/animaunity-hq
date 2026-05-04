<x-guest-layout>
    {{-- Custom Styles for Animations --}}
    <style>
        @keyframes wiggle {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
        }
        .animate-wiggle { animation: wiggle 3s ease-in-out infinite; }
        
        @keyframes ticker {
            0% { background-position: 0 0; }
            100% { background-position: 40px 0; }
        }
        .progress-stripes {
            background-image: linear-gradient(45deg, rgba(255, 255, 255, 0.2) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.2) 50%, rgba(255, 255, 255, 0.2) 75%, transparent 75%, transparent);
            background-size: 40px 40px;
            animation: ticker 2s linear infinite;
        }
    </style>

    {{-- Kontainer Utama dengan Padding Anti-Navbar --}}
    <div class="min-h-screen bg-[#FFF8F0] pt-24 lg:pt-28 pb-20 font-sans overflow-x-hidden selection:bg-[#EF476F] selection:text-white">
        
        {{-- ===================== 1. HERO HEADER ===================== --}}
        <div class="relative px-6 lg:px-8 text-center mb-16 z-10">
            {{-- Dot Grid Background Taktil --}}
            <div class="absolute inset-0 opacity-[0.1] pointer-events-none" style="background-image: radial-gradient(#1A1A2E 2px, transparent 2px); background-size: 30px 30px;"></div>

            <div class="relative max-w-4xl mx-auto">
                {{-- Floating Emojis --}}
                <div class="absolute -top-6 left-0 text-5xl animate-wiggle hidden md:block">💖</div>
                <div class="absolute top-10 right-0 text-6xl animate-wiggle hidden md:block" style="animation-delay: 1s;">🐕</div>

                {{-- Sticker Badge --}}
                <span class="inline-block py-2 px-4 rounded-xl bg-[#06D6A0] border-[3px] border-[#1A1A2E] text-[#1A1A2E] text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-[4px_4px_0px_#1A1A2E] -rotate-2">
                    🐾 PawHelp Fundraising
                </span>
                
                <h1 class="text-5xl md:text-7xl font-black text-[#1A1A2E] tracking-tighter uppercase leading-[0.9] mb-8">
                    One Donation,<br>
                    <span class="text-[#EF476F] bg-white px-4 border-[5px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] inline-block rotate-1 mt-3">A Million Hopes.</span>
                </h1>
                
                <p class="text-sm font-black text-[#1A1A2E] uppercase tracking-widest leading-relaxed max-w-2xl mx-auto border-b-[4px] border-dashed border-[#1A1A2E]/20 pb-6">
                    Salurkan bantuanmu secara transparan untuk pengobatan, pakan, dan shelter bagi hewan-hewan yang membutuhkan.
                </p>
            </div>
        </div>

        {{-- ===================== 2. CAMPAIGN GRID ===================== --}}
        <div class="max-w-7xl mx-auto px-6 lg:px-8 relative z-20">
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                @forelse ($campaigns as $campaign)
                    @php
                        // Percentage Logic
                        $percentage = $campaign->target_amount > 0 ? ($campaign->current_amount / $campaign->target_amount) * 100 : 0;
                        $percentage = min($percentage, 100);
                        
                        // Days Remaining
                        $daysLeft = $campaign->end_date ? \Carbon\Carbon::now()->diffInDays($campaign->end_date, false) : null;
                    @endphp

                    <a href="{{ route('campaigns.show', $campaign->slug ?? $campaign->id) }}" class="group block h-full outline-none">
                        <div class="flex flex-col h-full bg-white rounded-[2rem] border-[4px] border-[#1A1A2E] shadow-[10px_10px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#1A1A2E] focus:translate-x-1 focus:translate-y-1 focus:shadow-[4px_4px_0px_#1A1A2E] transition-all duration-300 overflow-hidden">
                            
                            {{-- Image Section --}}
                            <div class="relative h-60 bg-[#FFD166] border-b-[4px] border-[#1A1A2E] overflow-hidden" style="background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px);">
                                @if($campaign->featured_image_path)
                                    <img src="{{ asset('storage/' . $campaign->featured_image_path) }}" 
                                         alt="{{ $campaign->title }}" 
                                         class="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500">
                                @else
                                    <div class="w-full h-full flex items-center justify-center text-[#1A1A2E]">
                                        <span class="text-6xl bg-white p-4 rounded-2xl border-[4px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] rotate-6">❤️</span>
                                    </div>
                                @endif

                                {{-- Overlay Badge (Sticker Style) --}}
                                <div class="absolute top-4 left-4 z-10">
                                    @if($percentage >= 100)
                                        <span class="px-4 py-1.5 rounded-xl bg-[#06D6A0] border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] text-[#1A1A2E] text-[10px] font-black uppercase tracking-widest rotate-3 inline-block">
                                            🎉 Achieved
                                        </span>
                                    @elseif($daysLeft !== null && $daysLeft <= 5 && $daysLeft >= 0)
                                        <span class="px-4 py-1.5 rounded-xl bg-[#EF476F] border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] text-white text-[10px] font-black uppercase tracking-widest -rotate-2 inline-block animate-pulse">
                                            🚨 {{ $daysLeft }} Days Left
                                        </span>
                                    @else
                                        <span class="px-4 py-1.5 rounded-xl bg-white border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] text-[#1A1A2E] text-[10px] font-black uppercase tracking-widest rotate-2 inline-block">
                                            ⏳ Ongoing
                                        </span>
                                    @endif
                                </div>
                            </div>

                            {{-- Body Section --}}
                            <div class="p-6 sm:p-8 flex-1 flex flex-col">
                                <h3 class="text-2xl font-black text-[#1A1A2E] mb-3 group-hover:text-[#EF476F] transition-colors line-clamp-2 uppercase tracking-tighter leading-tight">
                                    {{ $campaign->title }}
                                </h3>
                                <p class="text-[#1A1A2E] font-bold text-xs line-clamp-2 mb-8 leading-relaxed opacity-80">
                                    {{ Str::limit($campaign->description, 100) }}
                                </p>

                                {{-- Progress Bar Brutalist --}}
                                <div class="mt-auto">
                                    <div class="flex justify-between text-[10px] font-black text-[#1A1A2E] mb-2 uppercase tracking-widest">
                                        <span>Target Reached</span>
                                        <span class="bg-[#118AB2] text-white px-2 py-0.5 rounded border-[2px] border-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E]">{{ number_format($percentage, 0) }}%</span>
                                    </div>
                                    
                                    <div class="w-full bg-[#F9FAFB] rounded-xl h-6 mb-6 border-[3px] border-[#1A1A2E] shadow-inner overflow-hidden p-0.5">
                                        <div class="bg-[#EF476F] h-full rounded-lg transition-all duration-1000 ease-out relative group-hover:bg-[#D83A5A] progress-stripes border-r-[3px] border-[#1A1A2E]" 
                                             style="width: {{ $percentage }}%">
                                        </div>
                                    </div>

                                    <div class="flex justify-between items-end bg-[#F0F9FF] p-4 rounded-xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E]">
                                        <div>
                                            <p class="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Funds Raised</p>
                                            <p class="text-lg font-black text-[#06D6A0] tracking-tighter" style="-webkit-text-stroke: 1px #1A1A2E;">
                                                Rp {{ number_format($campaign->current_amount, 0, ',', '.') }}
                                            </p>
                                        </div>
                                        <div class="text-right">
                                            <p class="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Goal</p>
                                            <p class="text-sm font-black text-[#1A1A2E]">
                                                Rp {{ number_format($campaign->target_amount, 0, ',', '.') }}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {{-- Footer Action --}}
                            <div class="px-6 py-4 bg-[#FFD166] border-t-[4px] border-[#1A1A2E] flex justify-center items-center group-hover:bg-[#EF476F] transition-colors">
                                <span class="text-sm font-black text-[#1A1A2E] group-hover:text-white uppercase tracking-widest flex items-center gap-2">
                                    Donate Now <span class="text-xl group-hover:translate-x-1 transition-transform">💰</span>
                                </span>
                            </div>
                        </div>
                    </a>
                @empty
                    {{-- EMPTY STATE (Poster Style) --}}
                    <div class="col-span-full py-24 text-center bg-white border-[6px] border-dashed border-[#1A1A2E] rounded-[3rem] shadow-[12px_12px_0px_#118AB2] rotate-1">
                        <div class="w-24 h-24 bg-[#FFF5F4] border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#EF476F] rounded-3xl flex items-center justify-center mx-auto mb-6 -rotate-6 animate-wiggle">
                            <span class="text-5xl">🪹</span>
                        </div>
                        <h3 class="text-3xl font-black text-[#1A1A2E] mb-2 uppercase tracking-tighter">No Active Campaigns</h3>
                        <p class="text-[10px] font-black text-gray-500 uppercase tracking-widest max-w-sm mx-auto leading-relaxed">
                            Saat ini belum ada kampanye galang dana yang sedang berjalan. Terima kasih atas antusiasmemu untuk membantu!
                        </p>
                    </div>
                @endforelse
            </div>

            {{-- PAGINATION --}}
            @if($campaigns->hasPages())
                <div class="mt-16 p-4 bg-white border-[4px] border-[#1A1A2E] rounded-2xl shadow-[8px_8px_0px_#1A1A2E]">
                    {{ $campaigns->links() }}
                </div>
            @endif

        </div>
    </div>
</x-guest-layout>
