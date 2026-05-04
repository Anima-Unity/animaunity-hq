<x-app-layout>
    {{-- 
        ANIMA UNITY ADMIN DASHBOARD
        Design System: Lifeline Light — Warm White, Coral/Teal Accents, Rounded Cards
    --}}
    <div x-data="{
        activeTab: 'users',
        timeframe: 'weekly',
        analytics: {
            users: {
                label: 'Total Pengguna',
                value: '{{ number_format($quick_stats['total_users'] ?? 0) }}',
                growth: '+12%',
                growthUp: true,
                trend: 'M0,100 L100,80 L200,90 L300,50 L400,60 L500,20 L600,30 L700,10 L800,40',
                icon: '👥',
                color: '#FF6B6B',
                colorLight: '#FFF0F0',
                stroke: '#FF6B6B',
                desc: 'Pertumbuhan pengguna baru minggu ini.'
            },
            pets: {
                label: 'Hewan Terdaftar',
                value: '{{ number_format($quick_stats['total_pets'] ?? 0) }}',
                growth: '+5.4%',
                growthUp: true,
                trend: 'M0,100 L100,60 L200,80 L300,40 L400,50 L500,30 L600,10 L700,20 L800,5',
                icon: '🐾',
                color: '#2EC4B6',
                colorLight: '#F0FFFE',
                stroke: '#2EC4B6',
                desc: 'Hewan baru yang masuk ke sistem.'
            },
            campaigns: {
                label: 'Donasi Aktif',
                value: '{{ number_format($quick_stats['active_campaigns'] ?? 0) }}',
                growth: 'Stable',
                growthUp: true,
                trend: 'M0,100 L100,90 L200,90 L300,70 L400,70 L500,40 L600,20 L700,30 L800,10',
                icon: '💝',
                color: '#F4A261',
                colorLight: '#FFF8F0',
                stroke: '#F4A261',
                desc: 'Kampanye penggalangan dana yang berjalan.'
            },
            reports: {
                label: 'Laporan Masuk',
                value: '{{ number_format($quick_stats['pending_reports'] ?? 0) }}',
                growth: '-2.4%',
                growthUp: false,
                trend: 'M0,100 L100,80 L200,60 L300,70 L400,40 L500,20 L600,10 L700,5 L800,0',
                icon: '🚨',
                color: '#6C63FF',
                colorLight: '#F5F4FF',
                stroke: '#6C63FF',
                desc: 'Laporan kasus yang membutuhkan tindakan.'
            }
        }
    }" class="min-h-screen font-sans" style="background: #FAF9F7;">

        {{-- Subtle dot texture --}}
        <div class="fixed inset-0 pointer-events-none z-0" 
             style="background-image: radial-gradient(circle, #e8e4df 1px, transparent 1px); background-size: 28px 28px; opacity: 0.5;"></div>

        {{-- HEADER --}}
        <x-slot name="header">
            <div class="relative z-40 sticky top-0" 
                 style="background: rgba(255,255,255,0.85); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(0,0,0,0.06); box-shadow: 0 1px 20px rgba(0,0,0,0.04);">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex items-center justify-between h-16">
                        
                        {{-- Left --}}
                        <div class="flex items-center gap-4">
                            <div class="flex items-center gap-2">
                                <div class="w-8 h-8 rounded-xl flex items-center justify-center text-base shadow-sm" 
                                     style="background: linear-gradient(135deg, #FF6B6B, #F4A261);">
                                    🦁
                                </div>
                                <div>
                                    <div class="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
                                        <span>Admin</span>
                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M3 4l2 2 2-2" stroke="#9CA3AF" stroke-width="1.5" stroke-linecap="round"/></svg>
                                        <span class="text-gray-700 font-semibold">Dashboard</span>
                                    </div>
                                    <h1 class="text-lg font-bold tracking-tight" style="color: #1A1A2E;">Command Center</h1>
                                </div>
                            </div>
                        </div>

                        {{-- Right --}}
                        <div class="flex items-center gap-3">
                            <div class="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-gray-500 bg-gray-100">
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1" y="2" width="10" height="9" rx="1.5" stroke="#9CA3AF" stroke-width="1.2"/><path d="M1 5h10" stroke="#9CA3AF" stroke-width="1.2"/><path d="M4 1v2M8 1v2" stroke="#9CA3AF" stroke-width="1.2" stroke-linecap="round"/></svg>
                                {{ now()->format('d M Y') }}
                            </div>
                            <button class="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-gray-100" style="border: 1px solid #E8E4DF;">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2a5.5 5.5 0 015.5 5.5c0 2.5.6 4 1.5 5H2c.9-1 1.5-2.5 1.5-5A5.5 5.5 0 019 2z" stroke="#374151" stroke-width="1.4"/><path d="M7.5 14.5a1.5 1.5 0 003 0" stroke="#374151" stroke-width="1.4" stroke-linecap="round"/></svg>
                                <span class="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center" style="background: #FF6B6B;">3</span>
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </x-slot>

        {{-- MAIN CONTENT --}}
        <div class="relative z-10 py-8">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

                {{-- 
                    WELCOME HERO BANNER
                --}}
                <div class="relative overflow-hidden rounded-3xl p-8"
                     style="background: linear-gradient(135deg, #fff5f5 0%, #fff8f0 50%, #f0fffE 100%); border: 1px solid rgba(255,107,107,0.12); box-shadow: 0 4px 32px rgba(255,107,107,0.08);">
                    <div class="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <div class="flex items-center gap-2 mb-2">
                                <span class="text-2xl">✨</span>
                                <h2 class="text-2xl sm:text-3xl font-bold" style="color: #1A1A2E;">
                                    Selamat datang, <span style="color: #FF6B6B;">Admin!</span>
                                </h2>
                            </div>
                            <p class="text-gray-500 text-sm font-medium">Setiap tindakan yang kamu ambil, menciptakan kehidupan yang lebih baik untuk hewan.</p>
                        </div>
                        <div class="flex items-center gap-3">
                            <div class="text-center px-5 py-3 rounded-2xl" style="background: white; border: 1px solid rgba(255,107,107,0.15); box-shadow: 0 2px 12px rgba(255,107,107,0.08);">
                                <div class="text-2xl font-bold" style="color: #FF6B6B;">🔥 23</div>
                                <div class="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mt-0.5">Day Streak</div>
                            </div>
                            <div class="text-center px-5 py-3 rounded-2xl" style="background: white; border: 1px solid rgba(46,196,182,0.15); box-shadow: 0 2px 12px rgba(46,196,182,0.08);">
                                <div class="text-2xl font-bold" style="color: #2EC4B6;">💚 {{ number_format($quick_stats['total_users'] ?? 0) }}</div>
                                <div class="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mt-0.5">User Aktif</div>
                            </div>
                        </div>
                    </div>
                    {{-- Decorative animal emoji --}}
                    <div class="absolute right-6 bottom-0 text-7xl opacity-10 select-none pointer-events-none" style="line-height:1;">🐕</div>
                </div>

                {{-- 
                    ROW 1: ANALYTICS CHART + LIVE LOG
                --}}
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {{-- ANALYTICS CHART (8 cols) --}}
                    <div class="lg:col-span-8 rounded-3xl overflow-hidden" 
                         style="background: white; border: 1px solid #F0EDE8; box-shadow: 0 4px 24px rgba(0,0,0,0.05);">
                        
                        {{-- Tabs --}}
                        <div class="flex items-center gap-2 px-6 pt-6 pb-0 flex-wrap">
                            <template x-for="(item, key) in analytics" :key="key">
                                <button @click="activeTab = key"
                                        class="px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                                        :style="activeTab === key 
                                            ? 'background: ' + item.colorLight + '; color: ' + item.color + '; box-shadow: 0 2px 8px rgba(0,0,0,0.06);'
                                            : 'background: transparent; color: #9CA3AF;'">
                                    <span x-text="item.icon + ' ' + item.label"></span>
                                </button>
                            </template>
                        </div>

                        {{-- Stats Display --}}
                        <div class="px-6 pt-6 pb-4">
                            <div class="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                                <div>
                                    <div class="flex items-end gap-3 mb-1">
                                        <span class="text-6xl font-bold tracking-tighter" 
                                              :style="'color: ' + analytics[activeTab].color"
                                              x-text="analytics[activeTab].value"
                                              x-transition:enter="transition duration-200"
                                              x-transition:enter-start="opacity-0 -translate-y-2"
                                              x-transition:enter-end="opacity-100 translate-y-0">
                                        </span>
                                        <span class="mb-3 px-2.5 py-1 rounded-lg text-xs font-semibold"
                                              :style="analytics[activeTab].growthUp 
                                                ? 'background: #F0FFF9; color: #059669;' 
                                                : 'background: #FFF5F5; color: #DC2626;'"
                                              x-text="(analytics[activeTab].growthUp ? '↑ ' : '↓ ') + analytics[activeTab].growth">
                                        </span>
                                    </div>
                                    <p class="text-sm text-gray-400 font-medium" x-text="analytics[activeTab].desc"></p>
                                </div>
                                
                                {{-- Timeframe toggle --}}
                                <div class="flex items-center gap-1 p-1 rounded-xl" style="background: #F5F3F0;">
                                    <button @click="timeframe = 'weekly'" 
                                            :class="timeframe === 'weekly' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-400'"
                                            class="px-4 py-1.5 rounded-lg text-xs font-semibold transition-all">Mingguan</button>
                                    <button @click="timeframe = 'monthly'" 
                                            :class="timeframe === 'monthly' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-400'"
                                            class="px-4 py-1.5 rounded-lg text-xs font-semibold transition-all">Bulanan</button>
                                </div>
                            </div>
                        </div>

                        {{-- SVG Chart --}}
                        <div class="w-full h-40 relative overflow-hidden">
                            <svg class="w-full h-full" viewBox="0 0 800 100" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" :stop-color="analytics[activeTab].stroke" stop-opacity="0.15"/>
                                        <stop offset="100%" :stop-color="analytics[activeTab].stroke" stop-opacity="0"/>
                                    </linearGradient>
                                </defs>
                                <path :d="analytics[activeTab].trend + ' V100 H0 Z'" 
                                      fill="url(#chartGrad)"
                                      class="transition-all duration-500"/>
                                <path :d="analytics[activeTab].trend"
                                      fill="none"
                                      :stroke="analytics[activeTab].stroke"
                                      stroke-width="3"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                      class="transition-all duration-500"/>
                            </svg>
                        </div>
                    </div>

                    {{-- LIVE LOG (4 cols) --}}
                    <div class="lg:col-span-4 rounded-3xl flex flex-col"
                         style="background: white; border: 1px solid #F0EDE8; box-shadow: 0 4px 24px rgba(0,0,0,0.05);">
                        
                        <div class="flex items-center justify-between px-6 pt-6 pb-4" style="border-bottom: 1px solid #F5F3F0;">
                            <div class="flex items-center gap-2">
                                <span class="text-base">⚡</span>
                                <h3 class="text-sm font-bold text-gray-800">Aktivitas Live</h3>
                            </div>
                            <span class="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold" 
                                  style="background: #F0FFF9; color: #059669;">
                                <span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block"></span>
                                LIVE
                            </span>
                        </div>

                        <div class="flex-1 overflow-y-auto px-6 py-4 space-y-4 custom-scrollbar" style="max-height: 280px;">
                            @forelse($activities ?? [] as $activity)
                                <div class="flex gap-3 items-start group">
                                    <div class="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-sm mt-0.5" 
                                         style="background: #F5F3F0;">
                                        📋
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <p class="text-xs font-semibold text-gray-700 leading-snug line-clamp-2">{{ $activity->description }}</p>
                                        <div class="flex items-center gap-2 mt-1">
                                            @if($activity->causer)
                                                <span class="text-[10px] font-medium text-gray-400 truncate">{{ $activity->causer->name }}</span>
                                                <span class="text-gray-200">·</span>
                                            @endif
                                            <span class="text-[10px] text-gray-400">{{ $activity->created_at->diffForHumans(null, true) }}</span>
                                        </div>
                                    </div>
                                </div>
                            @empty
                                <div class="text-center py-10">
                                    <div class="text-4xl mb-3 opacity-30">💤</div>
                                    <p class="text-xs font-medium text-gray-400">Belum ada aktivitas.</p>
                                </div>
                            @endforelse
                        </div>
                        
                        <div class="px-6 pb-6 pt-3" style="border-top: 1px solid #F5F3F0;">
                            <a href="#" class="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-xs font-semibold transition-all hover:opacity-80"
                               style="background: #F5F3F0; color: #6B7280;">
                                Lihat Semua Log
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6h7M7 4l2.5 2L7 8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </a>
                        </div>
                    </div>

                </div>

                {{-- 
                    ROW 2: STAT CARDS (4 cols each)
                --}}
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                    {{-- Card: Users --}}
                    <a href="{{ route('admin.users.index') }}"
                       class="group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1"
                       style="background: white; border: 1px solid #F0EDE8; box-shadow: 0 4px 16px rgba(0,0,0,0.04);">
                        <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,107,107,0.06) 0%,transparent 60%);pointer-events:none;"></div>
                        <div class="relative z-10">
                            <div class="w-11 h-11 rounded-2xl flex items-center justify-center text-xl mb-4 transition-transform duration-300 group-hover:scale-110"
                                 style="background: #FFF0F0;">
                                👥
                            </div>
                            <div class="text-3xl font-bold mb-1" style="color: #1A1A2E;">{{ $quick_stats['total_users'] ?? 0 }}</div>
                            <div class="text-xs font-semibold text-gray-400 mb-3">Registered Users</div>
                            <div class="text-[11px] text-gray-500 leading-relaxed">Kelola profil, akses & verifikasi.</div>
                        </div>
                        <div class="absolute bottom-4 right-4 w-8 h-8 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0"
                             style="background: #FF6B6B; color: white;">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4.5l3 2.5-3 2.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </div>
                    </a>

                    {{-- Card: Pets --}}
                    <a href="{{ route('admin.shelters.index') }}"
                       class="group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1"
                       style="background: white; border: 1px solid #F0EDE8; box-shadow: 0 4px 16px rgba(0,0,0,0.04);">
                        <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(46,196,182,0.06) 0%,transparent 60%);pointer-events:none;"></div>
                        <div class="relative z-10">
                            <div class="w-11 h-11 rounded-2xl flex items-center justify-center text-xl mb-4 transition-transform duration-300 group-hover:scale-110"
                                 style="background: #F0FFFE;">
                                🐾
                            </div>
                            <div class="text-3xl font-bold mb-1" style="color: #1A1A2E;">{{ $quick_stats['adoptable_pets'] ?? 0 }}</div>
                            <div class="text-xs font-semibold text-gray-400 mb-3">Available Pets</div>
                            <div class="text-[11px] text-gray-500 leading-relaxed">Monitor status hewan & adopsi.</div>
                        </div>
                        <div class="absolute bottom-4 right-4 w-8 h-8 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0"
                             style="background: #2EC4B6; color: white;">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4.5l3 2.5-3 2.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </div>
                    </a>

                    {{-- Card: Campaigns --}}
                    <a href="{{ route('admin.campaigns.index') }}"
                       class="group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1"
                       style="background: white; border: 1px solid #F0EDE8; box-shadow: 0 4px 16px rgba(0,0,0,0.04);">
                        <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(244,162,97,0.06) 0%,transparent 60%);pointer-events:none;"></div>
                        <div class="relative z-10">
                            <div class="w-11 h-11 rounded-2xl flex items-center justify-center text-xl mb-4 transition-transform duration-300 group-hover:scale-110"
                                 style="background: #FFF8F0;">
                                💝
                            </div>
                            <div class="text-3xl font-bold mb-1" style="color: #1A1A2E;">{{ $quick_stats['active_campaigns'] ?? 0 }}</div>
                            <div class="text-xs font-semibold text-gray-400 mb-3">Donation Camps.</div>
                            <div class="text-[11px] text-gray-500 leading-relaxed">Pantau donasi & penggalangan dana.</div>
                        </div>
                        <div class="absolute bottom-4 right-4 w-8 h-8 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0"
                             style="background: #F4A261; color: white;">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4.5l3 2.5-3 2.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </div>
                    </a>

                    {{-- Card: Reports --}}
                    <a href="{{ route('admin.reports.index') }}"
                       class="group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1"
                       style="background: white; border: 1px solid #F0EDE8; box-shadow: 0 4px 16px rgba(0,0,0,0.04);">
                        <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(108,99,255,0.06) 0%,transparent 60%);pointer-events:none;"></div>
                        <div class="relative z-10">
                            <div class="flex items-center gap-2 mb-4">
                                <div class="w-11 h-11 rounded-2xl flex items-center justify-center text-xl transition-transform duration-300 group-hover:scale-110"
                                     style="background: #F5F4FF;">
                                    🚨
                                </div>
                                @if(($quick_stats['pending_reports'] ?? 0) > 0)
                                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold animate-pulse"
                                          style="background: #FFF0F0; color: #FF6B6B;">Perlu Aksi</span>
                                @endif
                            </div>
                            <div class="text-3xl font-bold mb-1" style="color: #1A1A2E;">{{ $quick_stats['pending_reports'] ?? 0 }}</div>
                            <div class="text-xs font-semibold text-gray-400 mb-3">Pending Reports</div>
                            <div class="text-[11px] text-gray-500 leading-relaxed">Tinjau laporan darurat masuk.</div>
                        </div>
                        <div class="absolute bottom-4 right-4 w-8 h-8 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0"
                             style="background: #6C63FF; color: white;">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4.5l3 2.5-3 2.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </div>
                    </a>

                </div>

                {{-- 
                    ROW 3: MENU + ADOPTION + VET
                --}}
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {{-- MENU UTAMA (4 cols) --}}
                    <div class="lg:col-span-4 rounded-3xl p-6"
                         style="background: white; border: 1px solid #F0EDE8; box-shadow: 0 4px 24px rgba(0,0,0,0.05);">
                        <div class="flex items-center gap-2 mb-5">
                            <div class="w-9 h-9 rounded-xl flex items-center justify-center text-base" style="background: #FFF8F0;">🗂️</div>
                            <h3 class="text-sm font-bold text-gray-800">Menu Utama</h3>
                        </div>
                        
                        <div class="space-y-2">
                            <a href="{{ route('admin.doctors.index') }}" 
                               class="flex items-center justify-between p-3.5 rounded-2xl group transition-all hover:shadow-sm"
                               style="border: 1px solid #F5F3F0;">
                                <div class="flex items-center gap-3">
                                    <div class="w-9 h-9 rounded-xl flex items-center justify-center text-base transition-transform group-hover:scale-110"
                                         style="background: #F0FFFE;">
                                        👨‍⚕️
                                    </div>
                                    <div>
                                        <div class="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">Veterinarians</div>
                                        <div class="text-[10px] text-gray-400">Kelola dokter hewan</div>
                                    </div>
                                </div>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all"><path d="M6 12l4-4-4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </a>

                            <a href="{{ route('admin.articles.index') }}" 
                               class="flex items-center justify-between p-3.5 rounded-2xl group transition-all hover:shadow-sm"
                               style="border: 1px solid #F5F3F0;">
                                <div class="flex items-center gap-3">
                                    <div class="w-9 h-9 rounded-xl flex items-center justify-center text-base transition-transform group-hover:scale-110"
                                         style="background: #FFF0F0;">
                                        📚
                                    </div>
                                    <div>
                                        <div class="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">Articles</div>
                                        <div class="text-[10px] text-gray-400">Konten & edukasi</div>
                                    </div>
                                </div>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all"><path d="M6 12l4-4-4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </a>

                            <a href="{{ route('community.index') }}" 
                               class="flex items-center justify-between p-3.5 rounded-2xl group transition-all hover:shadow-sm"
                               style="border: 1px solid #F5F3F0;">
                                <div class="flex items-center gap-3">
                                    <div class="w-9 h-9 rounded-xl flex items-center justify-center text-base transition-transform group-hover:scale-110"
                                         style="background: #F5F4FF;">
                                        💬
                                    </div>
                                    <div>
                                        <div class="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">Community</div>
                                        <div class="text-[10px] text-gray-400">Forum & diskusi</div>
                                    </div>
                                </div>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all"><path d="M6 12l4-4-4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </a>
                        </div>
                    </div>

                    {{-- ADOPTION PROGRESS (4 cols) --}}
                    <div class="lg:col-span-4 rounded-3xl p-6"
                         style="background: white; border: 1px solid #F0EDE8; box-shadow: 0 4px 24px rgba(0,0,0,0.05);">
                        <div class="flex items-center justify-between mb-5">
                            <div class="flex items-center gap-2">
                                <div class="w-9 h-9 rounded-xl flex items-center justify-center text-base" style="background: #FFF0F0;">🏡</div>
                                <h3 class="text-sm font-bold text-gray-800">Adopsi</h3>
                            </div>
                            <span class="text-xl font-bold" style="color: #FF6B6B;">{{ $adoption['adopted_pets'] ?? 0 }}</span>
                        </div>
                        
                        <div class="space-y-5">
                            <div>
                                <div class="flex justify-between items-center mb-2">
                                    <span class="text-xs font-semibold text-gray-600">Berhasil Diadopsi</span>
                                    <span class="text-xs font-bold" style="color: #FF6B6B;">
                                        {{ number_format((($adoption['adopted_pets'] ?? 0) / max(($quick_stats['total_pets'] ?? 1), 1)) * 100, 0) }}%
                                    </span>
                                </div>
                                <div class="w-full h-3 rounded-full overflow-hidden" style="background: #FFF0F0;">
                                    <div class="h-full rounded-full transition-all duration-1000"
                                         style="width: {{ (($adoption['adopted_pets'] ?? 0) / max(($quick_stats['total_pets'] ?? 1), 1)) * 100 }}%; background: linear-gradient(90deg, #FF6B6B, #F4A261);">
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div class="flex justify-between items-center mb-2">
                                    <span class="text-xs font-semibold text-gray-600">Sedang Diproses</span>
                                    <span class="text-xs font-bold" style="color: #F4A261;">{{ $adoption['pending_adoptions'] ?? 0 }} Kasus</span>
                                </div>
                                <div class="w-full h-3 rounded-full overflow-hidden" style="background: #FFF8F0;">
                                    <div class="h-full rounded-full transition-all duration-1000"
                                         style="width: {{ (($adoption['pending_adoptions'] ?? 0) / max(($quick_stats['total_pets'] ?? 1), 1)) * 100 }}%; background: linear-gradient(90deg, #F4A261, #FFD166);">
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- Summary boxes --}}
                        <div class="grid grid-cols-2 gap-3 mt-6">
                            <div class="text-center p-3 rounded-2xl" style="background: #FFF0F0;">
                                <div class="text-lg font-bold" style="color: #FF6B6B;">{{ $adoption['adopted_pets'] ?? 0 }}</div>
                                <div class="text-[10px] font-medium text-gray-400 mt-0.5">Sukses</div>
                            </div>
                            <div class="text-center p-3 rounded-2xl" style="background: #FFF8F0;">
                                <div class="text-lg font-bold" style="color: #F4A261;">{{ $adoption['pending_adoptions'] ?? 0 }}</div>
                                <div class="text-[10px] font-medium text-gray-400 mt-0.5">Pending</div>
                            </div>
                        </div>
                    </div>

                    {{-- VET APPOINTMENTS (4 cols) --}}
                    <div class="lg:col-span-4 rounded-3xl p-6"
                         style="background: white; border: 1px solid #F0EDE8; box-shadow: 0 4px 24px rgba(0,0,0,0.05);">
                        <div class="flex items-center justify-between mb-5">
                            <div class="flex items-center gap-2">
                                <div class="w-9 h-9 rounded-xl flex items-center justify-center text-base" style="background: #F0FFFE;">💉</div>
                                <h3 class="text-sm font-bold text-gray-800">Jadwal Vet</h3>
                            </div>
                            <span class="px-3 py-1 rounded-full text-xs font-semibold" style="background: #F0FFFE; color: #2EC4B6;">
                                Hari ini: {{ $appointment['today'] ?? 0 }}
                            </span>
                        </div>

                        <div class="grid grid-cols-2 gap-3 mb-4">
                            <div class="p-4 rounded-2xl text-center transition-all hover:shadow-sm" style="background: #F5F4FF;">
                                <div class="text-3xl font-bold mb-1" style="color: #6C63FF;">{{ $appointment['upcoming'] ?? 0 }}</div>
                                <div class="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Mendatang</div>
                            </div>
                            <div class="p-4 rounded-2xl text-center transition-all hover:shadow-sm" style="background: #F0FFFE;">
                                <div class="text-3xl font-bold mb-1" style="color: #2EC4B6;">{{ $appointment['completed'] ?? 0 }}</div>
                                <div class="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Selesai</div>
                            </div>
                        </div>

                        {{-- Mini progress --}}
                        <div class="p-4 rounded-2xl" style="background: #FAF9F7;">
                            <div class="flex justify-between text-xs font-medium text-gray-500 mb-2">
                                <span>Completion Rate</span>
                                <span class="font-semibold" style="color: #2EC4B6;">
                                    {{ number_format((($appointment['completed'] ?? 0) / max((($appointment['upcoming'] ?? 0) + ($appointment['completed'] ?? 0)), 1)) * 100, 0) }}%
                                </span>
                            </div>
                            <div class="w-full h-2 rounded-full overflow-hidden" style="background: #E5E7EB;">
                                <div class="h-full rounded-full" 
                                     style="width: {{ (($appointment['completed'] ?? 0) / max((($appointment['upcoming'] ?? 0) + ($appointment['completed'] ?? 0)), 1)) * 100 }}%; background: linear-gradient(90deg, #2EC4B6, #06D6A0);">
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>

        <style>
            .custom-scrollbar::-webkit-scrollbar { width: 4px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
            .custom-scrollbar::-webkit-scrollbar-thumb { background: #E5E7EB; border-radius: 99px; }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #D1D5DB; }

            @keyframes fadeSlideUp {
                from { opacity: 0; transform: translateY(12px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .lg\:col-span-8, .lg\:col-span-4, .lg\:col-span-3, .lg\:col-span-12 {
                animation: fadeSlideUp 0.4s ease both;
            }
        </style>

    </div>
</x-app-layout>
