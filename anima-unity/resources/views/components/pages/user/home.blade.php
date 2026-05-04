<x-app-layout>
    {{-- MAIN WRAPPER --}}
    <div class="relative min-h-[100svh] font-sans bg-[#F8FAFC]">
        
        {{-- ===================== HEADER SECTION ===================== --}}
        {{-- Keluar dari x-slot supaya bisa full-width menabrak ujung layar --}}
        <div class="relative w-full bg-[#FFD166] border-b-[4px] border-[#1A1A2E] py-8 sm:py-12 overflow-hidden z-30">
            {{-- Modern Geometric Accent --}}
            <div class="absolute right-0 top-0 w-full sm:w-1/2 h-full opacity-20 pointer-events-none" 
                 style="background-image: radial-gradient(circle at 10px 10px, #1A1A2E 2px, transparent 0); background-size: 20px 20px;">
            </div>
            
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                
                {{-- Kiri: Teks & Badge --}}
                <div class="relative w-full md:w-auto">
                    <h2 class="font-black text-5xl lg:text-6xl text-[#1A1A2E] tracking-tighter flex items-center gap-3 mb-4">
                        <span class="animate-wave origin-bottom-right inline-block">👋</span>
                        Hey, {{ explode(' ', Auth::user()->name)[0] }}!
                    </h2>
                    <span class="inline-block bg-white text-[#1A1A2E] font-bold text-sm px-5 py-2.5 border-[3px] border-[#1A1A2E] rounded-full shadow-[3px_3px_0_#1A1A2E]">
                        Thanks for being their voice.
                    </span>
                </div>
                
                {{-- Kanan: Action Button (Responsive di Mobile) --}}
                <div class="mt-4 md:mt-0 relative group inline-block w-full md:w-auto">
                    {{-- Layer shadow --}}
                    <div class="absolute inset-0 bg-[#1A1A2E] rounded-2xl translate-x-1.5 translate-y-1.5 border-[3px] border-[#1A1A2E]"></div>
                    {{-- Tombol Utama --}}
                    <a href="{{ route('report.create') }}" 
                       class="relative w-full flex items-center justify-center px-6 sm:px-8 py-4 bg-[#EF476F] text-white border-[3px] border-[#1A1A2E] rounded-2xl font-black uppercase tracking-widest text-sm transform group-hover:-translate-y-1 group-hover:-translate-x-1 group-active:translate-y-1 group-active:translate-x-1 transition-all duration-200">
                        <span class="text-2xl mr-3 bg-white text-[#EF476F] w-8 h-8 flex items-center justify-center rounded-full border-[2px] border-[#1A1A2E] group-hover:rotate-90 transition-transform duration-300">+</span> 
                        CREATE REPORT
                    </a>
                </div>

            </div>
        </div>

        {{-- ===================== MODERN BACKGROUND GRID ===================== --}}
        <div class="absolute inset-0 pointer-events-none select-none z-0 mt-32">
            <div class="absolute inset-0 opacity-[0.03]" style="background-image: linear-gradient(#1A1A2E 1px, transparent 1px), linear-gradient(90deg, #1A1A2E 1px, transparent 1px); background-size: 40px 40px;"></div>
        </div>

        {{-- ===================== MAIN CONTENT ===================== --}}
        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 z-10">
            
            {{-- 1. IMPACT SUMMARY (Layered Offset Cards) --}}
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
                
                {{-- Card 1: Total --}}
                <div class="relative group">
                    <div class="absolute inset-0 bg-[#FFD166] rounded-[2rem] translate-x-2 translate-y-2 border-[3px] border-[#1A1A2E] transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3"></div>
                    <div class="relative h-full bg-white border-[3px] border-[#1A1A2E] rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1 group-hover:-translate-x-1">
                        <div class="flex justify-between items-start mb-6">
                            <span class="inline-block bg-white text-[#1A1A2E] text-[11px] font-black uppercase tracking-widest px-4 py-2 rounded-full border-[2px] border-[#1A1A2E]">
                                Summary
                            </span>
                            <div class="w-12 h-12 bg-[#FFD166] rounded-full border-[3px] border-[#1A1A2E] flex items-center justify-center text-2xl shadow-[2px_2px_0_#1A1A2E] group-hover:rotate-12 transition-transform">🐾</div>
                        </div>
                        <div>
                            <span class="block text-6xl lg:text-7xl font-black text-[#1A1A2E] tracking-tighter">{{ $counts['total'] ?? 0 }}</span>
                            <span class="text-sm font-bold text-gray-500 mt-1 block">Total Alerts Registered</span>
                        </div>
                    </div>
                </div>

                {{-- Card 2: Processing --}}
                <div class="relative group">
                    <div class="absolute inset-0 bg-[#118AB2] rounded-[2rem] translate-x-2 translate-y-2 border-[3px] border-[#1A1A2E] transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3"></div>
                    <div class="relative h-full bg-white border-[3px] border-[#1A1A2E] rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1 group-hover:-translate-x-1">
                        <div class="flex justify-between items-start mb-6">
                            <span class="inline-block bg-white text-[#1A1A2E] text-[11px] font-black uppercase tracking-widest px-4 py-2 rounded-full border-[2px] border-[#1A1A2E]">
                                Active
                            </span>
                            <div class="w-12 h-12 bg-[#118AB2] rounded-full border-[3px] border-[#1A1A2E] flex items-center justify-center text-2xl shadow-[2px_2px_0_#1A1A2E] group-hover:rotate-12 transition-transform">🏃</div>
                        </div>
                        <div>
                            <span class="block text-6xl lg:text-7xl font-black text-[#1A1A2E] tracking-tighter">{{ $counts['processing'] ?? 0 }}</span>
                            <span class="text-sm font-bold text-gray-500 mt-1 block">Cases in Progress</span>
                        </div>
                    </div>
                </div>

                {{-- Card 3: Completed --}}
                <div class="relative group">
                    <div class="absolute inset-0 bg-[#06D6A0] rounded-[2rem] translate-x-2 translate-y-2 border-[3px] border-[#1A1A2E] transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3"></div>
                    <div class="relative h-full bg-white border-[3px] border-[#1A1A2E] rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1 group-hover:-translate-x-1">
                        <div class="flex justify-between items-start mb-6">
                            <span class="inline-block bg-white text-[#1A1A2E] text-[11px] font-black uppercase tracking-widest px-4 py-2 rounded-full border-[2px] border-[#1A1A2E]">
                                Impact
                            </span>
                            <div class="w-12 h-12 bg-[#06D6A0] rounded-full border-[3px] border-[#1A1A2E] flex items-center justify-center text-2xl shadow-[2px_2px_0_#1A1A2E] group-hover:rotate-12 transition-transform">✨</div>
                        </div>
                        <div>
                            <span class="block text-6xl lg:text-7xl font-black text-[#1A1A2E] tracking-tighter">{{ $counts['completed'] ?? 0 }}</span>
                            <span class="text-sm font-bold text-gray-500 mt-1 block">Lives Successfully Helped</span>
                        </div>
                    </div>
                </div>

            </div>

            {{-- 2. REPORT HISTORY & FILTER --}}
            <div x-data="{
                currentStatus: '{{ request('status', '') }}',

                async filterReports(status) {
                    if (this.currentStatus === status) return;
                    this.currentStatus = status;

                    const url = new URL(window.location.href);
                    if (status) {
                        url.searchParams.set('status', status);
                    } else {
                        url.searchParams.delete('status');
                    }
                    url.searchParams.delete('page');
                    window.history.pushState({}, '', url);

                    try {
                        const container = document.getElementById('reports-container');
                        container.style.opacity = '0.3';
                        container.style.transform = 'scale(0.98)';
                        container.style.transition = 'all 0.2s ease';

                        const response = await fetch(url, {
                            headers: { 'X-Requested-With': 'XMLHttpRequest' }
                        });
                        if (!response.ok) throw new Error('Network error');
                        const html = await response.text();

                        setTimeout(() => {
                            container.innerHTML = html;
                            container.style.opacity = '1';
                            container.style.transform = 'scale(1)';
                        }, 200);

                    } catch (error) {
                        console.error('Filter failed:', error);
                        document.getElementById('reports-container').style.opacity = '1';
                        document.getElementById('reports-container').style.transform = 'scale(1)';
                    }
                }
            }">

                {{-- Filter Header --}}
                <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                    <div>
                        <h3 class="text-3xl font-black text-[#1A1A2E] tracking-tight mb-2">Report History</h3>
                        <p class="text-sm font-bold text-gray-500">Track and manage your rescue missions</p>
                    </div>

                    {{-- Modern Segmented Control Filter (Bisa discroll di HP) --}}
                    <div class="w-full lg:w-auto overflow-x-auto hide-scrollbar pb-2 -mb-2">
                        <div class="inline-flex bg-white border-[3px] border-[#1A1A2E] rounded-2xl p-1.5 shadow-[4px_4px_0_#1A1A2E]">
                            
                            @php $btnBase = "px-4 py-2.5 text-[11px] font-black uppercase tracking-widest rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-2 whitespace-nowrap"; @endphp

                            <button @click="filterReports('')"
                                class="{{ $btnBase }}"
                                :class="currentStatus === '' ? 'bg-[#1A1A2E] text-white shadow-sm' : 'bg-transparent text-gray-500 hover:text-[#1A1A2E] hover:bg-gray-100'">
                                <span>📂</span> <span class="hidden sm:inline">All</span>
                            </button>

                            <button @click="filterReports('new')"
                                class="{{ $btnBase }}"
                                :class="currentStatus === 'new' ? 'bg-[#118AB2] text-white shadow-sm' : 'bg-transparent text-gray-500 hover:text-[#118AB2] hover:bg-[#F0F9FF]'">
                                <span>📥</span> <span class="hidden sm:inline">New</span>
                            </button>

                            <button @click="filterReports('processing')"
                                class="{{ $btnBase }}"
                                :class="currentStatus === 'processing' ? 'bg-[#FFD166] text-[#1A1A2E] shadow-sm' : 'bg-transparent text-gray-500 hover:text-[#D97706] hover:bg-[#FFFBEB]'">
                                <span>🏃</span> <span class="hidden sm:inline">Process</span>
                            </button>

                            <button @click="filterReports('completed')"
                                class="{{ $btnBase }}"
                                :class="currentStatus === 'completed' ? 'bg-[#06D6A0] text-[#1A1A2E] shadow-sm' : 'bg-transparent text-gray-500 hover:text-[#059669] hover:bg-[#ECFDF5]'">
                                <span>✅</span> <span class="hidden sm:inline">Done</span>
                            </button>

                        </div>
                    </div>
                </div>

                {{-- 3. Report List Container --}}
                <div id="reports-container" class="min-h-[400px]">
                    @include('components.pages.user.my-reports.partials.list', ['reports' => $reports])
                </div>

            </div>
        </div>
    </div>

    <style>
        /* Animasi tangan lambai */
        @keyframes wave {
            0%, 100% { transform: rotate(0deg); }
            20% { transform: rotate(20deg); }
            40% { transform: rotate(-15deg); }
            60% { transform: rotate(15deg); }
            80% { transform: rotate(-10deg); }
        }
        .animate-wave { animation: wave 2.5s infinite; transform-origin: 70% 70%; }

        /* Sembunyikan scrollbar di menu filter HP */
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</x-app-layout>
