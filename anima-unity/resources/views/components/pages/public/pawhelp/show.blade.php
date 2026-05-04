<x-guest-layout>
    {{-- Custom Styles for Animations & Brutalist Elements --}}
    <style>
        @keyframes ticker {
            0% { background-position: 0 0; }
            100% { background-position: 40px 0; }
        }
        .progress-stripes {
            background-image: linear-gradient(45deg, rgba(255, 255, 255, 0.25) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.25) 50%, rgba(255, 255, 255, 0.25) 75%, transparent 75%, transparent);
            background-size: 40px 40px;
            animation: ticker 2s linear infinite;
        }

        /* Toggle Switch CSS (Original Functionality, Brutalist Style) */
        .toggle-checkbox:checked { right: 0; border-color: #1A1A2E; }
        .toggle-checkbox:checked + .toggle-label { background-color: #06D6A0; }
        .toggle-checkbox { right: 0; z-index: 1; border-color: #1A1A2E; transition: all 0.3s; top: -2px; }
        .toggle-label { width: 40px; background-color: #e5e7eb; transition: background-color 0.3s; }
        
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #1A1A2E; border-radius: 10px; }

        /* =============================================
           ALERT FADE-IN / FADE-OUT ANIMATION
           Menggunakan opacity transition biasa (bukan keyframes)
           agar tidak terpengaruh overflow-hidden dari parent.
        ============================================= */
        #donation-success-alert {
            opacity: 0;
            max-height: 200px;
            transition: opacity 0.4s ease, max-height 0.4s ease;
        }
    </style>

    {{-- KOTAK UTAMA (Padding Anti-Navbar pt-24 lg:pt-28) --}}
    <div class="min-h-screen bg-[#FFF8F0] pt-24 lg:pt-28 pb-16 font-sans overflow-x-hidden selection:bg-[#EF476F] selection:text-white">

        {{-- 1. TOP NAVIGATION (LOKAL) --}}
        <div class="max-w-7xl mx-auto px-6 lg:px-8 mb-8">
            <div class="flex flex-wrap items-center justify-between gap-4">
                <a href="{{ route('campaigns.index') }}" 
                   class="inline-flex items-center gap-2 px-5 py-2.5 bg-white border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:bg-[#F0F9FF] transition-all rounded-xl -rotate-1 hover:rotate-0">
                    <span class="text-base">⬅️</span> Daftar Penggalangan
                </a>
                
                <div class="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#06D6A0] border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0px_#1A1A2E] rotate-1">
                    <span class="text-base">🛡️</span>
                    <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest">Donasi Aman & Transparan</span>
                </div>
            </div>
        </div>

        {{-- 2. MAIN CONTENT --}}
        <div class="max-w-7xl mx-auto px-6 lg:px-8">
            
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                
                {{-- ===================== LEFT COLUMN: Story & Content ===================== --}}
                <div class="lg:col-span-7 xl:col-span-8 space-y-10">
                    
                    {{-- Hero Image --}}
                    <div class="rounded-[2rem] overflow-hidden shadow-[12px_12px_0px_#1A1A2E] border-[4px] border-[#1A1A2E] relative group rotate-1 hover:rotate-0 transition-transform bg-[#FFD166]">
                        @if($campaign->featured_image_path)
                            <img src="{{ asset('storage/' . $campaign->featured_image_path) }}" 
                                 alt="{{ $campaign->title }}" 
                                 class="w-full aspect-video object-cover grayscale-[0.1] contrast-[1.1] group-hover:grayscale-0 transition-all duration-700">
                        @else
                            <div class="w-full aspect-video flex items-center justify-center text-[#1A1A2E]" style="background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px);">
                                <span class="text-6xl bg-white p-6 rounded-3xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] -rotate-6">📸</span>
                            </div>
                        @endif
                        
                        {{-- Category/Tag Badge --}}
                        <div class="absolute top-4 left-4 z-10">
                            <span class="px-4 py-2 bg-white border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#EF476F] rounded-xl text-[10px] font-black uppercase tracking-widest text-[#1A1A2E] -rotate-3 inline-block">
                                ❤️ Fundraising
                            </span>
                        </div>
                    </div>

                    {{-- Title & Organizer --}}
                    <div>
                        <h1 class="text-3xl sm:text-5xl font-black text-[#1A1A2E] leading-tight mb-6 uppercase tracking-tighter">
                            {{ $campaign->title }}
                        </h1>
                        
                        <div class="flex flex-wrap items-center gap-4 sm:gap-6 pb-8 border-b-[4px] border-dashed border-[#1A1A2E]/20">
                            <div class="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#118AB2] -rotate-1">
                                <div class="w-10 h-10 rounded-xl bg-[#FFD166] text-[#1A1A2E] flex items-center justify-center font-black text-lg border-[3px] border-[#1A1A2E]">
                                    {{ substr($campaign->user->name, 0, 1) }}
                                </div>
                                <div>
                                    <p class="text-[9px] text-gray-500 uppercase font-black tracking-widest leading-none mb-1">Organizer</p>
                                    <p class="text-sm font-black text-[#1A1A2E] uppercase">{{ $campaign->user->name }}</p>
                                </div>
                            </div>
                            
                            <div class="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#EF476F] rotate-1">
                                <div class="w-10 h-10 rounded-xl bg-[#F0F9FF] text-[#1A1A2E] flex items-center justify-center font-black text-xl border-[3px] border-[#1A1A2E]">
                                    ⏳
                                </div>
                                <div>
                                    <p class="text-[9px] text-gray-500 uppercase font-black tracking-widest leading-none mb-1">Berakhir</p>
                                    <p class="text-sm font-black text-[#1A1A2E] uppercase">
                                        {{ $campaign->end_date ? $campaign->end_date->format('d M Y') : 'Selamanya' }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {{-- The Story --}}
                    <div class="bg-[#F9FAFB] p-6 sm:p-10 rounded-[2rem] border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E]">
                        <h3 class="text-2xl font-black text-[#1A1A2E] mb-6 uppercase tracking-tighter flex items-center gap-3 border-b-[4px] border-[#1A1A2E] pb-4 inline-flex">
                            <span class="text-3xl">📖</span> The Story
                        </h3>
                        <div class="prose prose-lg max-w-none text-[#1A1A2E] font-bold leading-relaxed">
                            {!! nl2br(e($campaign->description)) !!}
                        </div>
                    </div>

                    {{-- Share Section --}}
                    <div class="bg-[#FFF5F4] rounded-[2rem] p-6 sm:p-8 border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#EF476F] text-center -rotate-1">
                        <h3 class="font-black text-[#1A1A2E] text-xl uppercase tracking-tighter mb-6">Bantu Sebarkan Kebaikan 📢</h3>
                        <div class="flex flex-col sm:flex-row justify-center gap-4">
                            <button class="flex items-center justify-center py-4 px-6 bg-[#06D6A0] text-[#1A1A2E] rounded-xl font-black text-xs uppercase tracking-widest border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                                <span class="text-lg mr-2">💬</span> Share WhatsApp
                            </button>
                            <button class="flex items-center justify-center py-4 px-6 bg-[#118AB2] text-white rounded-xl font-black text-xs uppercase tracking-widest border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                                <span class="text-lg mr-2">🔗</span> Copy Link
                            </button>
                        </div>
                    </div>
                    
                    {{-- Donors List (Mobile Only) --}}
                    <div class="block lg:hidden bg-white p-6 rounded-[2rem] border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E]">
                        <h3 class="font-black text-[#1A1A2E] uppercase tracking-tighter mb-4 text-xl flex items-center justify-between">
                            <span>Donatur Terbaru 💖</span>
                            <span class="bg-[#1A1A2E] text-white text-[10px] px-3 py-1 rounded-lg border-[2px] border-[#1A1A2E]">{{ $campaign->donations->count() }}</span>
                        </h3>
                        
                        {{-- Looping Donasi Mobile --}}
                        <div class="space-y-3 max-h-80 overflow-y-auto custom-scrollbar pr-2">
                            @forelse ($campaign->donations as $donation)
                                <div class="flex items-center gap-4 p-3 bg-[#F9FAFB] border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0px_#1A1A2E]">
                                    <div class="w-10 h-10 rounded-xl bg-[#06D6A0] border-[2px] border-[#1A1A2E] flex items-center justify-center text-sm font-black text-[#1A1A2E] shrink-0">
                                        {{ Str::substr($donation->donor_name, 0, 1) }}
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <p class="text-xs font-black text-[#1A1A2E] uppercase truncate">
                                            {{ $donation->donor_name }}
                                        </p>
                                        <p class="text-[9px] font-bold text-gray-500 uppercase">
                                            {{ $donation->created_at->diffForHumans() }}
                                        </p>
                                    </div>
                                    <span class="text-xs font-black text-[#EF476F]">
                                        Rp {{ number_format($donation->amount, 0, ',', '.') }}
                                    </span>
                                </div>
                            @empty
                                <div class="text-center py-6 border-[3px] border-dashed border-[#1A1A2E]/20 rounded-xl bg-[#F0F9FF]">
                                    <span class="text-3xl block mb-2">🌱</span>
                                    <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest">Jadilah donatur pertama!</p>
                                </div>
                            @endforelse
                        </div>
                    </div>

                </div>

                {{-- ===================== RIGHT COLUMN: Donation Card (Sticky) ===================== --}}
                <div class="lg:col-span-5 xl:col-span-4 relative">
                    <div class="sticky top-32 space-y-6 z-20">
                        
                        {{-- Donation Widget --}}
                        <div class="bg-white rounded-[2rem] shadow-[12px_12px_0px_#1A1A2E] border-[4px] border-[#1A1A2E] overflow-hidden">
                            
                            {{-- Progress Header --}}
                            <div class="p-6 sm:p-8 bg-[#FFD166] border-b-[4px] border-[#1A1A2E]">
                                @php
                                    $percentage = ($campaign->target_amount > 0) ? ($campaign->current_amount / $campaign->target_amount) * 100 : 0;
                                    $percentage = min(100, $percentage);
                                @endphp
                                
                                <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-1">Terkumpul</p>
                                <p class="text-4xl font-black text-[#1A1A2E] tracking-tighter mb-2" style="-webkit-text-stroke: 1px #1A1A2E; color: white;">
                                    Rp {{ number_format($campaign->current_amount, 0, ',', '.') }}
                                </p>
                                <p class="text-[10px] font-bold text-[#1A1A2E] mb-6 uppercase">
                                    dari target <span class="font-black">Rp {{ number_format($campaign->target_amount, 0, ',', '.') }}</span>
                                </p>

                                {{-- Brutalist Progress Bar --}}
                                <div class="w-full bg-white rounded-xl h-6 mb-3 border-[3px] border-[#1A1A2E] overflow-hidden p-0.5 shadow-inner">
                                    <div class="bg-[#EF476F] h-full rounded-lg relative progress-stripes border-r-[3px] border-[#1A1A2E]" style="width: {{ $percentage }}%"></div>
                                </div>
                                <p class="text-xs font-black text-[#1A1A2E] text-right uppercase bg-white inline-block float-right px-2 py-1 border-[2px] border-[#1A1A2E] rounded-md">{{ round($percentage) }}% Tercapai</p>
                                <div class="clear-both"></div>
                            </div>

                            {{-- Form --}}
                            <div class="p-6 sm:p-8">
                                
                                {{-- Alert Sukses dengan animasi fade-in & fade-out --}}
                                @if (session('success'))
                                    <div id="donation-success-alert" class="mb-6 bg-[#06D6A0] border-[3px] border-[#1A1A2E] rounded-xl p-4 flex items-center gap-3 shadow-[4px_4px_0px_#1A1A2E]">
                                        <span class="text-2xl">🎉</span>
                                        <p class="text-xs font-black text-[#1A1A2E] uppercase tracking-widest">{{ session('success') }}</p>
                                    </div>
                                    <script>
                                        document.addEventListener("DOMContentLoaded", function () {
                                            const alert = document.getElementById('donation-success-alert');
                                            if (!alert) return;

                                            requestAnimationFrame(function () {
                                                requestAnimationFrame(function () {
                                                    alert.style.opacity = '1';
                                                });
                                            });

                                            setTimeout(function () {
                                                alert.style.opacity = '0';
                                                alert.style.maxHeight = '0';
                                                alert.style.marginBottom = '0';
                                                alert.style.overflow = 'hidden';
                                                setTimeout(function () { alert.remove(); }, 400);
                                            }, 2500);
                                        });
                                    </script>
                                @endif

                                {{-- ERROR VALIDASI GLOBAL (Biar user tahu ada data yang kurang/salah) --}}
                                @if ($errors->any())
                                    <div class="mb-6 bg-[#EF476F] border-[3px] border-[#1A1A2E] rounded-xl p-4 shadow-[4px_4px_0px_#1A1A2E]">
                                        <p class="text-xs font-black text-white uppercase tracking-widest mb-2">⚠️ Ada yang salah:</p>
                                        <ul class="text-white text-xs font-bold list-disc pl-5">
                                            @foreach ($errors->all() as $error)
                                                <li>{{ $error }}</li>
                                            @endforeach
                                        </ul>
                                    </div>
                                @endif

                                <form method="POST" action="{{ route('campaigns.donate', $campaign->slug ?? $campaign->id) }}" class="space-y-6">
                                    @csrf
                                    
                                    {{-- Nominal Input --}}
                                    <div>
                                        <label class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2 ml-1">Nominal Donasi</label>
                                        <div class="relative">
                                            <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                                <span class="text-[#1A1A2E] font-black text-lg">Rp</span>
                                            </div>
                                            <input type="number" name="amount" min="10000" step="1000" value="{{ old('amount') }}" required
                                                   class="block w-full pl-14 pr-4 py-4 text-xl font-black text-[#1A1A2E] bg-[#F9FAFB] rounded-2xl border-[3px] border-[#1A1A2E] focus:bg-white focus:border-[#1A1A2E] focus:ring-0 shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all placeholder-gray-300"
                                                   placeholder="0">
                                        </div>
                                        <p class="text-[9px] font-bold text-gray-500 mt-2 uppercase tracking-wide ml-1">Minimal Rp 10.000</p>
                                    </div>

                                    @guest
                                        {{-- Input Nama --}}
                                        <div>
                                            <label class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2 ml-1">Nama Anda</label>
                                            <input type="text" name="donor_name" value="{{ old('donor_name') }}"
                                                   class="block w-full px-5 py-4 bg-[#F9FAFB] rounded-2xl border-[3px] border-[#1A1A2E] focus:bg-white focus:border-[#1A1A2E] focus:ring-0 text-[#1A1A2E] font-black text-sm uppercase shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all placeholder-gray-300"
                                                   placeholder="NAMA (ATAU KOSONGKAN)">
                                        </div>

                                        {{-- Input Email (Wajib buat Midtrans Guest) --}}
                                        <div>
                                            <label class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2 ml-1 mt-4">Email Anda</label>
                                            <input type="email" name="donor_email" value="{{ old('donor_email') }}" required
                                                   class="block w-full px-5 py-4 bg-[#F9FAFB] rounded-2xl border-[3px] border-[#1A1A2E] focus:bg-white focus:border-[#1A1A2E] focus:ring-0 text-[#1A1A2E] font-black text-sm uppercase shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all placeholder-gray-300"
                                                   placeholder="EMAIL (UNTUK BUKTI BAYAR)">
                                        </div>
                                    @endguest

                                    {{-- NEW: Input Pesan/Doa (Bisa diisi oleh Guest maupun Auth) --}}
                                    <div>
                                        <label class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2 ml-1">Pesan atau Doa (Opsional)</label>
                                        <textarea name="message" rows="3"
                                                  class="block w-full px-5 py-4 bg-[#F9FAFB] rounded-2xl border-[3px] border-[#1A1A2E] focus:bg-white focus:border-[#1A1A2E] focus:ring-0 text-[#1A1A2E] font-black text-sm uppercase shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all placeholder-gray-300 custom-scrollbar resize-none"
                                                  placeholder="TULIS PESAN ATAU DOA UNTUK ANABUL DI SINI...">{{ old('message') }}</textarea>
                                    </div>

                                    {{-- Brutalist Toggle (Original Functionality Maintained) --}}
                                    <div class="flex items-center justify-between bg-[#F0F9FF] p-4 rounded-xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E]">
                                        <label for="is_anonymous" class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest cursor-pointer select-none">
                                            Sembunyikan Nama (Anonim) 🕵️‍♂️
                                        </label>
                                        <div class="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                                            <input type="checkbox" name="is_anonymous" id="is_anonymous" value="1" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-[3px] border-[#1A1A2E] appearance-none cursor-pointer"/>
                                            <label for="is_anonymous" class="toggle-label block overflow-hidden h-5 rounded-full bg-gray-200 border-[3px] border-[#1A1A2E] cursor-pointer"></label>
                                        </div>
                                    </div>

                                    <button type="submit" class="w-full py-5 bg-[#EF476F] text-white font-black uppercase tracking-widest text-lg rounded-2xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none hover:bg-[#D83A5A] transition-all flex items-center justify-center gap-3 group">
                                        Lanjut Pembayaran
                                        <span class="text-2xl group-hover:translate-x-1 transition-transform">💳</span>
                                    </button>
                                    
                                    <p class="text-center text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center justify-center gap-1">
                                        <span>🛡️</span> Pembayaran Aman & Terverifikasi
                                    </p>
                                </form>
                            </div>
                        </div>

                        {{-- Donors List (Desktop) --}}
                        <div class="bg-white rounded-[2rem] shadow-[8px_8px_0px_#118AB2] border-[4px] border-[#1A1A2E] p-6 hidden lg:block -rotate-1">
                            <h3 class="font-black text-[#1A1A2E] uppercase tracking-tighter mb-4 flex items-center justify-between">
                                <span class="text-lg">Donatur Terbaru 💖</span>
                                <span class="bg-[#1A1A2E] text-white text-[10px] px-3 py-1 rounded-lg border-[2px] border-[#1A1A2E]">{{ $campaign->donations->count() }}</span>
                            </h3>
                            
                            {{-- Looping Donasi Desktop --}}
                            <div class="space-y-3 max-h-80 overflow-y-auto custom-scrollbar pr-2">
                                @forelse ($campaign->donations as $donation)
                                    <div class="flex items-center gap-4 p-3 bg-[#F9FAFB] border-[3px] border-[#1A1A2E] rounded-xl hover:translate-x-1 hover:translate-y-1 hover:shadow-none shadow-[4px_4px_0px_#1A1A2E] transition-all cursor-default">
                                        <div class="w-10 h-10 rounded-xl bg-[#06D6A0] border-[2px] border-[#1A1A2E] flex items-center justify-center text-sm font-black text-[#1A1A2E] shrink-0">
                                            {{ Str::substr($donation->donor_name, 0, 1) }}
                                        </div>
                                        <div class="flex-1 min-w-0">
                                            <p class="text-xs font-black text-[#1A1A2E] uppercase truncate">
                                                {{ $donation->donor_name }}
                                            </p>
                                            <p class="text-[9px] font-bold text-gray-500 uppercase">
                                                {{ $donation->created_at->diffForHumans() }}
                                            </p>
                                        </div>
                                        <span class="text-xs font-black text-[#EF476F]">
                                            Rp {{ number_format($donation->amount, 0, ',', '.') }}
                                        </span>
                                    </div>
                                @empty
                                    <div class="text-center py-6 border-[3px] border-dashed border-[#1A1A2E]/20 rounded-xl bg-[#F0F9FF]">
                                        <span class="text-3xl block mb-2">🌱</span>
                                        <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest">Jadilah donatur pertama!</p>
                                    </div>
                                @endforelse
                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    </div>
</x-guest-layout>
