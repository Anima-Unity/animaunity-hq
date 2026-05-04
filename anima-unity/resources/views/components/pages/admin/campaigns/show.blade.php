<x-app-layout>
    {{-- Logic Helper --}}
    @php
        $percentage = $campaign->target_amount > 0 ? ($campaign->current_amount / $campaign->target_amount) * 100 : 0;
        $percentage = min($percentage, 100);
        $daysLeft = $campaign->end_date ? now()->diffInDays($campaign->end_date, false) : '∞';
        $isUrgent = $percentage < 50 && $daysLeft < 7 && $daysLeft > 0;
    @endphp

    <x-slot name="header">
        {{-- BACKGROUND PATTERN --}}
        <div class="relative bg-white border-b border-gray-100 pb-6 overflow-hidden">
            <div class="absolute inset-0 opacity-[0.03]" style="background-image: radial-gradient(#FF6F61 1px, transparent 1px); background-size: 10px 10px;"></div>
            
            <div class="relative z-10 flex flex-col gap-6">
                
                {{-- Breadcrumbs (Pill Container) --}}
                <div class="flex">
                    <nav class="flex px-4 py-2 text-gray-700 border border-gray-200 rounded-full bg-white/80 backdrop-blur-sm shadow-sm" aria-label="Breadcrumb">
                        <ol class="inline-flex items-center space-x-1 md:space-x-2 text-xs font-bold">
                            <li class="inline-flex items-center">
                                <a href="{{ route('admin.dashboard') }}" class="inline-flex items-center text-gray-400 hover:text-coral-600 transition-colors">
                                    🏠
                                </a>
                            </li>
                            <li>
                                <div class="flex items-center">
                                    <span class="text-gray-300 mx-1">/</span>
                                    <a href="{{ route('admin.campaigns.index') }}" class="text-gray-500 hover:text-coral-600 transition-colors">Campaigns</a>
                                </div>
                            </li>
                            <li aria-current="page">
                                <div class="flex items-center">
                                    <span class="text-gray-300 mx-1">/</span>
                                    <span class="text-coral-600 font-extrabold bg-coral-50 px-2 py-0.5 rounded-full line-clamp-1 max-w-[150px]">
                                        {{ $campaign->title }}
                                    </span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="flex items-center justify-between">
                    <div>
                        <h2 class="font-extrabold text-2xl text-gray-900 leading-tight tracking-tight">
                            Detail Kampanye
                        </h2>
                        <p class="text-sm text-gray-500 mt-1 font-medium">
                            Tinjauan lengkap data donasi dan informasi kampanye.
                        </p>
                    </div>
                    
                    {{-- Edit Action --}}
                    <a href="{{ route('admin.campaigns.edit', $campaign) }}" 
                       class="hidden sm:inline-flex items-center justify-center px-4 py-2 border border-gray-200 rounded-field font-bold text-xs text-gray-600 bg-white hover:bg-coral-50 hover:text-coral-600 hover:border-coral-200 transition-all shadow-sm gap-2">
                        <span>✏️</span>
                        Edit Data
                    </a>
                </div>
            </div>
        </div>
    </x-slot>

    {{-- Main Content --}}
    <div class="py-8 bg-gray-50 min-h-screen">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {{-- GRID LAYOUT: Left (Content) - Right (Stats/Donate) --}}
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {{-- LEFT COLUMN --}}
                <div class="lg:col-span-2 space-y-6">
                    
                    {{-- Hero Image & Title Card --}}
                    <div class="bg-white rounded-box shadow-sm border border-gray-100 overflow-hidden">
                        
                        {{-- Main Image Area --}}
                        <div class="relative w-full h-96 bg-gray-200 group">
                            @if($campaign->featured_image_path)
                                <img src="{{ asset('storage/' . $campaign->featured_image_path) }}" 
                                     alt="{{ $campaign->title }}" 
                                     class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                            @else
                                <div class="w-full h-full flex items-center justify-center bg-gray-100 text-gray-300">
                                    <span class="text-6xl grayscale opacity-50">🖼️</span>
                                </div>
                            @endif

                            {{-- Urgent Badge --}}
                            @if($isUrgent)
                                <div class="absolute top-4 right-4 bg-coral-600 text-white px-3 py-1.5 rounded-field text-xs font-bold shadow-lg tracking-wide uppercase animate-pulse">
                                    🔥 Mendesak
                                </div>
                            @endif
                            
                            {{-- Category Badge (Overlay) --}}
                            <div class="absolute bottom-4 left-4 flex gap-2">
                                <span class="bg-white/90 backdrop-blur text-gray-800 px-3 py-1 rounded-field text-xs font-bold shadow-sm uppercase flex items-center gap-1">
                                    🐾 Hewan
                                </span>
                                <span class="bg-white/90 backdrop-blur text-coral-600 px-3 py-1 rounded-field text-xs font-bold shadow-sm uppercase flex items-center gap-1">
                                    🏥 Medis
                                </span>
                            </div>
                        </div>

                        {{-- Header Info --}}
                        <div class="p-8">
                            <h1 class="text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
                                {{ $campaign->title }}
                            </h1>
                            
                            {{-- Organizer --}}
                            <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-box border border-gray-100">
                                <div class="w-10 h-10 rounded-full bg-pastel-blue-100 text-pastel-blue-600 flex items-center justify-center text-sm font-black ring-2 ring-white shadow-sm">
                                    {{ substr($campaign->user->name ?? 'A', 0, 1) }}
                                </div>
                                <div>
                                    <div class="text-xs font-bold text-gray-400 uppercase">Organizer</div>
                                    <div class="font-bold text-gray-900">{{ $campaign->user->name ?? 'Admin' }}</div>
                                </div>
                                <div class="ml-auto">
                                    <span class="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md text-[10px] font-bold uppercase flex items-center gap-1">
                                        ✅ Verified
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {{-- Tabs Navigation --}}
                    <div class="bg-white rounded-box shadow-sm border border-gray-100 p-2 flex gap-2 overflow-x-auto">
                        <button class="flex-1 py-2.5 px-4 rounded-field bg-coral-50 text-coral-600 font-bold text-sm text-center shadow-sm">
                            📖 Cerita
                        </button>
                        <button class="flex-1 py-2.5 px-4 rounded-field hover:bg-gray-50 text-gray-500 font-bold text-sm text-center transition-colors">
                            📢 Update (3)
                        </button>
                        <button class="flex-1 py-2.5 px-4 rounded-field hover:bg-gray-50 text-gray-500 font-bold text-sm text-center transition-colors">
                            💬 Doa (42)
                        </button>
                    </div>

                    {{-- Story Content --}}
                    <div class="bg-white rounded-box shadow-sm border border-gray-100 p-8">
                        <div class="prose prose-stone prose-lg max-w-none">
                            {{-- Quote Block --}}
                            <div class="bg-pastel-blue-50 border-l-4 border-pastel-blue-400 p-6 rounded-r-xl mb-8 italic text-gray-700 not-italic">
                                <p class="font-medium text-lg mb-2">"{{ Str::limit($campaign->description, 100) }}"</p>
                                <p class="text-xs font-bold uppercase text-pastel-blue-600">— Pesan Organizer</p>
                            </div>

                            <div class="text-gray-600 leading-relaxed whitespace-pre-line">
                                {{ $campaign->description }}
                            </div>

                            {{-- Rincian Dana --}}
                            <div class="mt-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
                                <h4 class="font-extrabold text-gray-900 mb-4 flex items-center gap-2">
                                    <span>🧾</span> Rincian Penggunaan Dana
                                </h4>
                                <ul class="space-y-3 text-sm">
                                    <li class="flex justify-between items-center pb-2 border-b border-gray-200 border-dashed">
                                        <span class="text-gray-600 font-medium">Biaya Medis & Operasi</span>
                                        <span class="font-bold text-gray-900">~ 70%</span>
                                    </li>
                                    <li class="flex justify-between items-center pb-2 border-b border-gray-200 border-dashed">
                                        <span class="text-gray-600 font-medium">Obat-obatan & Rawat Inap</span>
                                        <span class="font-bold text-gray-900">~ 20%</span>
                                    </li>
                                    <li class="flex justify-between items-center">
                                        <span class="text-gray-600 font-medium">Operasional & Administrasi</span>
                                        <span class="font-bold text-gray-900">~ 10%</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {{-- Recent Donations --}}
                    <div class="bg-white rounded-box shadow-sm border border-gray-100 p-8">
                        <h4 class="font-extrabold text-gray-900 mb-6 flex items-center gap-2 pb-4 border-b border-gray-100">
                            <span>💝</span> Donasi Terbaru
                        </h4>
                        <div class="space-y-6">
                            {{-- Item 1 --}}
                            <div class="flex items-center gap-4 group">
                                <div class="w-12 h-12 rounded-full bg-pastel-pink-50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                    🐱
                                </div>
                                <div class="flex-1">
                                    <div class="font-bold text-gray-900">Orang Baik (Anonymous)</div>
                                    <div class="text-xs text-gray-400 font-medium">2 jam yang lalu</div>
                                </div>
                                <div class="font-black text-coral-600">Rp 500.000</div>
                            </div>
                            {{-- Item 2 --}}
                            <div class="flex items-center gap-4 group">
                                <div class="w-12 h-12 rounded-full bg-pastel-lime-50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                    🐶
                                </div>
                                <div class="flex-1">
                                    <div class="font-bold text-gray-900">Budi Santoso</div>
                                    <div class="text-xs text-gray-500 italic">"Semoga cepat sembuh ya!"</div>
                                </div>
                                <div class="font-black text-coral-600">Rp 1.000.000</div>
                            </div>
                        </div>
                        <button class="w-full mt-8 py-3 text-sm text-gray-500 font-bold bg-gray-50 hover:bg-gray-100 rounded-field transition-colors">
                            Lihat Semua Donasi
                        </button>
                    </div>

                </div>

                {{-- RIGHT COLUMN (Sticky Sidebar) --}}
                <div class="lg:col-span-1 space-y-6">
                    
                    {{-- Progress Card --}}
                    <div class="bg-white overflow-hidden shadow-xl shadow-gray-200/50 rounded-box border border-gray-100 p-6 sticky top-28">
                        <h3 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Total Terkumpul</h3>
                        
                        <div class="mb-6">
                            <div class="text-3xl font-black text-gray-900 mb-1">
                                Rp {{ number_format($campaign->current_amount, 0, ',', '.') }}
                            </div>
                            <div class="text-xs font-bold text-gray-500">
                                dari target <span class="text-gray-900">Rp {{ number_format($campaign->target_amount, 0, ',', '.') }}</span>
                            </div>
                        </div>

                        {{-- Progress Bar --}}
                        <div class="mb-6">
                            <div class="flex justify-between text-xs font-bold mb-2">
                                <span class="text-coral-600">{{ number_format($percentage, 1) }}% Tercapai</span>
                                @if($daysLeft > 0)
                                    <span class="text-gray-400">{{ $daysLeft }} hari lagi</span>
                                @else
                                    <span class="text-red-500">Berakhir</span>
                                @endif
                            </div>
                            <div class="w-full bg-gray-100 rounded-full h-4 overflow-hidden shadow-inner">
                                <div class="bg-gradient-to-r from-coral-500 to-pastel-pink-500 h-4 rounded-full transition-all duration-1000 relative" style="width: {{ $percentage }}%">
                                    <div class="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                                </div>
                            </div>
                        </div>

                        {{-- Stats Grid --}}
                        <div class="grid grid-cols-2 gap-3 mb-6">
                            <div class="text-center p-3 bg-gray-50 rounded-xl border border-gray-100">
                                <div class="text-xl font-black text-gray-900">127</div>
                                <div class="text-[10px] font-bold text-gray-400 uppercase">Donatur</div>
                            </div>
                            <div class="text-center p-3 bg-gray-50 rounded-xl border border-gray-100">
                                <div class="text-xl font-black text-gray-900">2.4K</div>
                                <div class="text-[10px] font-bold text-gray-400 uppercase">Shares</div>
                            </div>
                        </div>

                        {{-- Action Button (Mockup for Admin View) --}}
                        <div class="space-y-3">
                            <button class="w-full bg-coral-600 hover:bg-coral-700 text-white py-4 rounded-field font-bold text-base shadow-lg shadow-coral-500/30 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2">
                                <span>💖</span> Donasi Sekarang
                            </button>
                            <button class="w-full bg-white border-2 border-gray-200 text-gray-600 py-3 rounded-field font-bold text-sm hover:border-coral-300 hover:text-coral-600 transition-all flex items-center justify-center gap-2">
                                <span>📤</span> Bagikan
                            </button>
                        </div>

                    </div>

                    {{-- Admin Quick Actions --}}
                    <div class="bg-gray-900 rounded-box p-6 text-white shadow-lg">
                        <div class="flex items-center gap-2 mb-4 text-coral-400">
                            <span class="text-lg">⚙️</span>
                            <h3 class="font-bold text-sm uppercase tracking-wide">Admin Actions</h3>
                        </div>
                        <div class="space-y-3">
                            <div class="flex justify-between items-center text-sm border-b border-gray-800 pb-2">
                                <span class="text-gray-400">Status</span>
                                @if($campaign->is_active)
                                    <span class="text-green-400 font-bold flex items-center gap-1">● Aktif</span>
                                @else
                                    <span class="text-red-400 font-bold flex items-center gap-1">● Non-Aktif</span>
                                @endif
                            </div>
                            <div class="flex justify-between items-center text-sm border-b border-gray-800 pb-2">
                                <span class="text-gray-400">Created</span>
                                <span class="font-bold">{{ $campaign->created_at->format('d M Y') }}</span>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    </div>

    {{-- Custom Keyframe for Shimmer --}}
    <style>
        @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
        }
    </style>
</x-app-layout>
