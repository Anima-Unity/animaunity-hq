{{-- CAROUSEL SYSTEM SECTION --}}
<section id="carousel" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-500">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                </span>
                Carousel System
            </h3>
            <p class="text-sm text-gray-500 mt-1">Sistem slider interaktif modular. Coba interaksi langsung pada kartu di bawah ini.</p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.carousel</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {{-- 1. HERO SLIDER VARIANT (LIVE DEMO) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Interactive Preview Area --}}
            <div class="h-56 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                {{-- Background Grid --}}
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- LIVE COMPONENT --}}
                <div x-data="{ active: 0, total: 3, next(){this.active=(this.active+1)%this.total}, prev(){this.active=(this.active-1+this.total)%this.total} }" 
                     class="w-full aspect-[4/3] max-w-[240px] bg-gray-900 rounded-lg shadow-lg relative overflow-hidden group/slider">
                    
                    {{-- Slides --}}
                    <div class="absolute inset-0 flex transition-transform duration-500 ease-out" :style="'transform: translateX(-' + (active * 100) + '%)'">
                        <div class="min-w-full h-full relative">
                            <img src="https://placecats.com/neo/300/200" class="w-full h-full object-cover">
                            <div class="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-black/60 to-transparent"><p class="text-[10px] text-white font-bold">Slide 1: Neo</p></div>
                        </div>
                        <div class="min-w-full h-full relative">
                            <img src="https://placecats.com/poppy/300/200" class="w-full h-full object-cover">
                            <div class="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-black/60 to-transparent"><p class="text-[10px] text-white font-bold">Slide 2: Poppy</p></div>
                        </div>
                        <div class="min-w-full h-full relative">
                            <img src="https://placecats.com/millie/300/200" class="w-full h-full object-cover">
                            <div class="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-black/60 to-transparent"><p class="text-[10px] text-white font-bold">Slide 3: Millie</p></div>
                        </div>
                    </div>

                    {{-- Controls --}}
                    <button @click="prev()" class="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white text-white hover:text-gray-900 p-1 rounded-full transition-colors backdrop-blur-sm">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                    </button>
                    <button @click="next()" class="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white text-white hover:text-gray-900 p-1 rounded-full transition-colors backdrop-blur-sm">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                    </button>
                    
                    {{-- Dots --}}
                    <div class="absolute bottom-2 right-2 flex gap-1">
                        <template x-for="i in total">
                            <div class="h-1 rounded-full transition-all" :class="active === i-1 ? 'w-3 bg-coral-500' : 'w-1 bg-white/50'"></div>
                        </template>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Hero / Media</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">.slider-media</code>
                    </div>
                    <div class="text-right">
                        <p class="text-sm font-bold text-gray-900">4:3</p>
                        <p class="text-xs text-gray-400">Fixed Ratio</p>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Slider gambar klasik dengan navigasi panah. Coba klik panah di atas untuk melihat transisi slide gambar kucing.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-hero')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. CONTENT SLIDER VARIANT (LIVE DEMO) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Interactive Preview Area --}}
            <div class="h-56 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- LIVE COMPONENT --}}
                <div x-data="{ active: 0 }" class="w-full max-w-[240px] bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col items-center justify-center min-h-[160px]">
                    
                    {{-- Grid Stack for Content --}}
                    <div class="grid grid-cols-1 w-full mb-4">
                        {{-- Content 1 --}}
                        <div class="col-start-1 row-start-1 text-center transition-all duration-300"
                             x-show="active === 0"
                             x-transition:enter="opacity-0 scale-95"
                             x-transition:enter-end="opacity-100 scale-100">
                            <div class="w-8 h-8 rounded-full bg-coral-100 mx-auto mb-2 flex items-center justify-center text-coral-500">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path></svg>
                            </div>
                            <p class="text-xs text-gray-600 font-medium">"Community features are awesome!"</p>
                            <p class="text-[10px] text-gray-400 mt-1">- Dr. Fauzi</p>
                        </div>

                        {{-- Content 2 --}}
                        <div class="col-start-1 row-start-1 text-center transition-all duration-300"
                             x-show="active === 1"
                             style="display: none;"
                             x-transition:enter="opacity-0 scale-95"
                             x-transition:enter-end="opacity-100 scale-100">
                            <div class="w-8 h-8 rounded-full bg-blue-100 mx-auto mb-2 flex items-center justify-center text-blue-500">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path></svg>
                            </div>
                            <p class="text-xs text-gray-600 font-medium">"Found my new pet quickly."</p>
                            <p class="text-[10px] text-gray-400 mt-1">- Sarah J.</p>
                        </div>
                    </div>

                    {{-- Controls --}}
                    <div class="flex gap-2">
                        <button @click="active = 0" class="h-1.5 rounded-full transition-all duration-300" :class="active === 0 ? 'w-4 bg-coral-500' : 'w-1.5 bg-gray-200'"></button>
                        <button @click="active = 1" class="h-1.5 rounded-full transition-all duration-300" :class="active === 1 ? 'w-4 bg-coral-500' : 'w-1.5 bg-gray-200'"></button>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Content / Text</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">.slider-content</code>
                    </div>
                    <div class="text-right">
                        <p class="text-sm font-bold text-gray-900">Auto</p>
                        <p class="text-xs text-gray-400">Height</p>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Contoh slider untuk testimoni. Klik dot di bawah kartu untuk melihat efek transisi fade-in/out pada teks.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-content')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. LOGIC VISUALIZER (INTERACTIVE STATE) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Interactive Preview Area --}}
            <div class="h-56 bg-gray-900 border-b border-gray-800 flex items-center justify-center relative p-6">
                
                {{-- LIVE LOGIC --}}
                <div x-data="{ active: 0, total: 5, next() { this.active = (this.active + 1) % this.total } }" class="w-full max-w-[240px]">
                    <div class="font-mono text-xs text-blue-300 bg-black/50 p-4 rounded-lg border border-white/10 mb-4 shadow-inner">
                        <div class="flex justify-between text-gray-500 mb-2 border-b border-white/5 pb-1">
                            <span>STATE VIEWER</span>
                            <span class="text-green-400">● Live</span>
                        </div>
                        <span class="text-purple-400">x-data</span>="{ <br>
                        &nbsp;&nbsp;active: <span class="text-orange-400 font-bold bg-white/10 px-1 rounded transition-all" x-text="active">0</span>,<br>
                        &nbsp;&nbsp;total: <span class="text-green-300" x-text="total">5</span><br>
                        }"
                    </div>

                    <button @click="next()" class="w-full py-2 bg-gray-800 hover:bg-gray-700 text-white text-xs font-bold rounded border border-gray-700 shadow flex items-center justify-center gap-2 active:scale-95 transition-all">
                        <svg class="w-3 h-3 text-coral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        Click to Update State
                    </button>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Alpine Logic</h4>
                        <code class="text-xs text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded">State Machine</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Visualisasi bagaimana variabel <code>active</code> berubah saat event dipicu. Klik tombol hitam di atas untuk melihat angka "active" berubah real-time.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-logic')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-purple-600 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Logic Snippet
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE (PRESERVED) --}}
    <div style="display: none;">
        {{-- Hero Code --}}
        <textarea id="code-hero">
<div x-data="{ active: 0, total: 3, next(){this.active=(this.active+1)%this.total}, prev(){this.active=(this.active-1+this.total)%this.total} }" 
     class="relative w-full rounded-2xl overflow-hidden shadow-lg group bg-gray-900 h-[400px] md:h-auto md:aspect-[4/3]">
    <div class="absolute inset-0 flex transition-transform duration-500 ease-out" :style="'transform: translateX(-' + (active * 100) + '%)'">
        <div class="min-w-full h-full relative"><img src="image1.jpg" class="w-full h-full object-cover"></div>
    </div>
    <button @click="prev()" class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 p-2 rounded-full">Prev</button>
    <button @click="next()" class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 p-2 rounded-full">Next</button>
</div>
        </textarea>

        {{-- Content Code --}}
        <textarea id="code-content">
<div x-data="{ active: 0 }" class="relative w-full">
    <div class="grid grid-cols-1">
        <div class="col-start-1 row-start-1 transition-opacity duration-500" x-show="active === 0" x-transition:enter="opacity-0" x-transition:enter-end="opacity-100">
            <p class="text-lg">Testimonial 1...</p>
        </div>
        <div class="col-start-1 row-start-1 transition-opacity duration-500" x-show="active === 1" x-cloak x-transition:enter="opacity-0" x-transition:enter-end="opacity-100">
            <p class="text-lg">Testimonial 2...</p>
        </div>
    </div>
    <div class="flex gap-2 mt-4"><button @click="active=0">1</button><button @click="active=1">2</button></div>
</div>
        </textarea>

        {{-- Logic Code --}}
        <textarea id="code-logic">
x-data="{ 
    active: 0, 
    total: 3,
    next() { this.active = (this.active + 1) % this.total },
    prev() { this.active = (this.active - 1 + this.total) % this.total }
}"
        </textarea>
    </div>

</section>
