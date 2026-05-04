{{-- EXPANDABLE / ACCORDION SECTION --}}
<section id="expandable" class="space-y-8 scroll-mt-24 pb-24">
    
    {{-- HEADER (Tetap Sama) --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 13l-7 7-7-7m14-8l-7 7-7-7"/></svg>
                </span>
                Expandable Variations
            </h3>
            <p class="text-sm text-gray-500 mt-1">Koleksi komponen Accordion dari gaya klasik hingga modern dan interaktif.</p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.accordion</code>
    </div>

    {{-- --- ROW 1: EXISTING VARIANTS (1-3) --- --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {{-- [CODE LAMA ANDA UNTUK VARIAN 1, 2, DAN 3 DISINI - SAYA TIDAK MENGUBAHNYA] --}}
        {{-- Agar tidak terlalu panjang di layar, saya representasikan dengan placeholder ini. --}}
        {{-- Pastikan kode asli Varian 1 (Clean/FAQ), Varian 2 (Boxed/Card), dan Varian 3 (Exclusive) tetap ada di sini --}}
        
        {{-- 1. CLEAN / FAQ STYLE --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 relative min-h-[240px]">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-2">
                    <div x-data="{ expanded: false }" class="border-b border-gray-100 last:border-0">
                        <button @click="expanded = !expanded" class="w-full py-3 flex items-center justify-between text-left group/btn">
                            <span class="text-sm font-bold text-gray-900 group-hover/btn:text-coral-600 transition-colors">How do I verify?</span>
                            <span class="ml-2 text-gray-400 transition-transform duration-200" :class="{'rotate-180 text-coral-500': expanded}">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                            </span>
                        </button>
                        <div x-show="expanded" style="display: none;" class="pb-3 text-xs text-gray-500 leading-relaxed">
                            Upload documents in Settings > Verification. We review in 24h.
                        </div>
                    </div>
                    <div x-data="{ expanded: false }" class="border-b border-gray-100 last:border-0">
                        <button @click="expanded = !expanded" class="w-full py-3 flex items-center justify-between text-left group/btn">
                            <span class="text-sm font-bold text-gray-900 group-hover/btn:text-coral-600 transition-colors">Is it free?</span>
                            <span class="ml-2 text-gray-400 transition-transform duration-200" :class="{'rotate-180 text-coral-500': expanded}">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                            </span>
                        </button>
                        <div x-show="expanded" style="display: none;" class="pb-3 text-xs text-gray-500 leading-relaxed">
                            Yes, core features are free for non-profits.
                        </div>
                    </div>
                </div>
            </div>
            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Clean / FAQ</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">border-b</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">Gaya minimalis dengan garis pemisah. Cocok untuk halaman FAQ.</p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-faq')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">Top Copy Component</button>
                </div>
            </div>
        </div>

        {{-- 2. BOXED / CARD STYLE --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
             {{-- Preview Area --}}
             <div class="bg-gray-50 border-b border-gray-100 p-6 relative min-h-[240px] flex items-center justify-center">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                {{-- COMPONENT --}}
                <div class="w-full space-y-3">
                    <div x-data="{ expanded: true }" class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                        <button @click="expanded = !expanded" class="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors">
                            <div class="flex items-center gap-3">
                                <div class="w-8 h-8 rounded-lg bg-pastel-blue-50 text-pastel-blue-600 flex items-center justify-center shrink-0">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                </div>
                                <span class="font-bold text-gray-900 text-sm">Adoption Rules</span>
                            </div>
                            <span class="text-gray-400 transition-transform duration-200" :class="{'rotate-180': expanded}">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                            </span>
                        </button>
                        <div x-show="expanded" class="bg-gray-50/50 px-4 py-3 border-t border-gray-100 text-xs text-gray-600">
                            <ul class="list-disc list-inside space-y-1"><li>Age > 21 years</li><li>Home visit required</li></ul>
                        </div>
                    </div>
                </div>
            </div>
             {{-- Specs --}}
             <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Boxed / Card</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">bg-gray-50</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">Memisahkan konten menjadi unit-unit terpisah dengan background berbeda.</p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-boxed')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">Top Copy Component</button>
                </div>
            </div>
        </div>

        {{-- 3. EXCLUSIVE ACCORDION --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            {{-- Preview Area --}}
            <div class="bg-gray-900 border-b border-gray-800 p-6 relative min-h-[240px] flex items-center justify-center">
                {{-- COMPONENT --}}
                <div class="w-full max-w-[240px]" x-data="{ active: 1 }">
                    <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Filter Group</p>
                    <div class="space-y-1">
                        <div class="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                            <button @click="active === 1 ? active = null : active = 1" class="w-full px-4 py-2 flex justify-between items-center text-gray-200 text-xs font-bold hover:bg-gray-700">
                                <span>Category</span>
                                <svg class="w-3 h-3 transition-transform" :class="{'rotate-180 text-coral-400': active === 1}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                            </button>
                            <div x-show="active === 1" class="px-4 pb-3 pt-1 text-gray-400 text-[10px] space-y-1">
                                <div class="flex items-center gap-2"><div class="w-2 h-2 rounded-full border border-gray-500"></div> Cats</div>
                            </div>
                        </div>
                        <div class="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                             <button @click="active === 2 ? active = null : active = 2" class="w-full px-4 py-2 flex justify-between items-center text-gray-200 text-xs font-bold hover:bg-gray-700">
                                <span>Location</span>
                                <svg class="w-3 h-3 transition-transform" :class="{'rotate-180 text-coral-400': active === 2}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                            </button>
                            <div x-show="active === 2" style="display: none;" class="px-4 pb-3 pt-1 text-gray-400 text-[10px] space-y-1">
                                <div class="flex items-center gap-2"><div class="w-2 h-2 rounded-full border border-gray-500"></div> JKT</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Exclusive Accordion</h4>
                        <code class="text-xs text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded">active === id</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">Hanya satu item yang terbuka pada satu waktu.</p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-exclusive')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-purple-600 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center justify-center gap-2">Top Copy Component</button>
                </div>
            </div>
        </div>
    </div>


    {{-- --- NEW VARIANTS START HERE --- --}}
    <div class="mt-12 mb-6">
        <h4 class="text-md font-bold text-gray-700 uppercase tracking-wider border-b border-gray-100 pb-2">New Modern & Interactive Variants</h4>
    </div>
    
    {{-- --- ROW 2: NEW VARIANTS (4-6) --- --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {{-- 4. FLOATING / ELEVATED STYLE --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 relative min-h-[240px] flex items-center justify-center">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                {{-- COMPONENT --}}
                <div class="w-full space-y-4 px-2">
                    <div x-data="{ expanded: false }" class="bg-white rounded-2xl transition-all duration-300" :class="expanded ? 'shadow-lg scale-[1.02] border-transparent' : 'shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200'">
                        <button @click="expanded = !expanded" class="w-full px-5 py-4 flex items-center justify-between text-left">
                            <span class="font-bold text-gray-900" :class="expanded ? 'text-coral-600' : ''">Modern Floating Item</span>
                            <span class="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 transition-all duration-300" :class="{'rotate-90 bg-coral-50 text-coral-500': expanded}">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                            </span>
                        </button>
                        <div x-show="expanded" x-collapse style="display: none;">
                            <div class="px-5 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-50">
                                Menggunakan efek bayangan (shadow) dan skala untuk memberikan kesan "terangkat" saat aktif. Sangat modern dan *eye-catching*.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Floating / Elevated</h4>
                        <code class="text-xs text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded">shadow-lg + scale</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Item yang aktif akan terangkat dengan bayangan lebih dalam dan sedikit pembesaran skala. Memberikan fokus visual yang kuat.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-floating')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

        {{-- 5. HIGHLIGHT BORDER LEFT --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 relative min-h-[240px] flex items-center justify-center">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-lg border border-gray-200 overflow-hidden">
                    <div x-data="{ expanded: true }" class="relative border-b border-gray-100 last:border-0">
                        {{-- Highlight Bar --}}
                        <span class="absolute left-0 inset-y-0 w-[4px] bg-coral-500 transition-all duration-300 z-10" :class="expanded ? 'opacity-100' : 'opacity-0'"></span>
                        
                        <button @click="expanded = !expanded" class="w-full px-5 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors relative z-0" :class="expanded ? 'bg-coral-50/30' : ''">
                            <span class="font-bold text-gray-900 text-sm transition-all" :class="expanded ? 'translate-x-2 text-coral-700' : ''">Important Steps</span>
                             <svg class="w-5 h-5 text-gray-400 transition-transform duration-300" :class="{'rotate-180 text-coral-500': expanded}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <div x-show="expanded" x-collapse>
                            <div class="px-5 pb-4 pt-2 text-sm text-gray-600 pl-7 bg-coral-50/30">
                                Indikator visual garis tebal di sebelah kiri sangat efektif untuk menunjukkan konteks bagian yang sedang dibaca pengguna.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Highlight Left Border</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">absolute border-l</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Menambahkan garis aksen tebal di kiri saat aktif. Sangat berguna untuk navigasi langkah-demi-langkah atau instruksi penting.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-highlight')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

        {{-- 6. MINIMALIST PLUS / MINUS --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-white border-b border-gray-100 p-6 relative min-h-[240px] flex items-center justify-center">
                {{-- COMPONENT --}}
                <div class="w-full space-y-4 px-2">
                    <div x-data="{ expanded: false }" class="group/min">
                        <button @click="expanded = !expanded" class="w-full py-2 flex items-center justify-between text-left">
                            <span class="text-lg font-medium text-gray-900 group-hover/min:text-coral-600 transition-colors">Simple Question?</span>
                            {{-- Animated Plus/Minus Icon --}}
                            <div class="relative w-6 h-6 flex items-center justify-center">
                                <span class="absolute w-4 h-0.5 bg-gray-400 group-hover/min:bg-coral-500 transition-all duration-300" :class="expanded ? 'rotate-180' : 'rotate-0'"></span>
                                <span class="absolute w-4 h-0.5 bg-gray-400 group-hover/min:bg-coral-500 transition-all duration-300" :class="expanded ? 'rotate-180 opacity-0' : 'rotate-90 opacity-100'"></span>
                            </div>
                        </button>
                        <div x-show="expanded" x-collapse style="display: none;">
                            <div class="pb-4 pt-2 text-base text-gray-500 leading-relaxed font-light">
                                Desain paling bersih. Ikon plus berubah menjadi minus dengan animasi rotasi yang halus. Tanpa border atau background tambahan.
                            </div>
                        </div>
                    </div>
                     <div x-data="{ expanded: false }" class="group/min border-t border-gray-100 pt-4">
                        <button @click="expanded = !expanded" class="w-full py-2 flex items-center justify-between text-left">
                            <span class="text-lg font-medium text-gray-900 group-hover/min:text-coral-600 transition-colors">Another One?</span>
                             <div class="relative w-6 h-6 flex items-center justify-center">
                                <span class="absolute w-4 h-0.5 bg-gray-400 group-hover/min:bg-coral-500 transition-all duration-300" :class="expanded ? 'rotate-180' : 'rotate-0'"></span>
                                <span class="absolute w-4 h-0.5 bg-gray-400 group-hover/min:bg-coral-500 transition-all duration-300" :class="expanded ? 'rotate-180 opacity-0' : 'rotate-90 opacity-100'"></span>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Minimalist Plus/Minus</h4>
                        <code class="text-xs text-gray-600 font-bold bg-gray-100 px-1.5 py-0.5 rounded">animated icon spans</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Gaya ultra-bersih menggunakan dua elemen span untuk membuat animasi ikon plus menjadi minus. User-friendly dan klasik.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-minimalist')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-gray-900 hover:border-gray-300 hover:bg-gray-100 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

    </div>

    {{-- --- ROW 3: NEW VARIANTS (7-9) --- --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">

        {{-- 7. AVATAR / USER-CENTRIC --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 relative min-h-[240px] flex items-center justify-center">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div x-data="{ expanded: false }">
                        <button @click="expanded = !expanded" class="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors">
                            <div class="flex items-center gap-4">
                                <img src="https://i.pravatar.cc/150?img=32" alt="Avatar" class="w-10 h-10 rounded-full border-2 border-white shadow-sm">
                                <div>
                                    <p class="font-bold text-gray-900 text-sm">Sarah & 'Luna'</p>
                                    <p class="text-xs text-gray-500">Foster Parent - Active</p>
                                </div>
                            </div>
                            <span class="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-transform duration-300" :class="{'rotate-180 bg-coral-100 text-coral-500': expanded}">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                            </span>
                        </button>
                        <div x-show="expanded" x-collapse style="display: none;">
                            <div class="bg-gray-50 px-4 py-3 border-t border-gray-100 flex gap-4">
                                <div class="flex-1 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
                                    <p class="text-xs text-gray-400 uppercase font-bold">Kontak</p>
                                    <p class="text-sm text-gray-700">+62 812 3456 7890</p>
                                </div>
                                <div class="flex-1 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
                                    <p class="text-xs text-gray-400 uppercase font-bold">Lokasi</p>
                                    <p class="text-sm text-gray-700">Jakarta Selatan</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Avatar / User-Centric</h4>
                        <code class="text-xs text-teal-600 font-bold bg-teal-50 px-1.5 py-0.5 rounded">flex + avatar</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Ideal untuk daftar yang melibatkan orang atau hewan peliharaan. Menambahkan sentuhan personal dan emosional.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-avatar')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-teal-600 hover:border-teal-200 hover:bg-teal-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

         {{-- 8. NESTED / MULTI-LEVEL --}}
         <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 relative min-h-[240px] flex items-center justify-center">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-xl border border-gray-200 overflow-hidden" x-data="{ parentOpen: true }">
                    {{-- Parent --}}
                    <button @click="parentOpen = !parentOpen" class="w-full px-4 py-3 flex items-center justify-between text-left bg-gray-50 hover:bg-gray-100 transition-colors border-b border-gray-200">
                        <span class="font-bold text-gray-900 text-sm flex items-center gap-2">
                             <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>
                            Pet Categories
                        </span>
                        <svg class="w-4 h-4 text-gray-400 transition-transform duration-200" :class="{'rotate-180': parentOpen}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    {{-- Children --}}
                    <div x-show="parentOpen" x-collapse class="bg-white">
                        {{-- Child 1 --}}
                        <div x-data="{ childOpen: false }" class="border-b border-gray-100 last:border-0">
                            <button @click="childOpen = !childOpen" class="w-full pl-8 pr-4 py-2.5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors">
                                <span class="text-sm font-medium text-gray-700">Dogs</span>
                                <svg class="w-3.5 h-3.5 text-gray-400 transition-transform duration-200" :class="{'rotate-180': childOpen}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                            </button>
                            <div x-show="childOpen" x-collapse style="display: none;" class="pl-12 pr-4 py-2 text-xs text-gray-500 bg-gray-50/50 shadow-inner">
                                <ul class="list-disc list-inside"><li>Puppies (< 1yr)</li><li>Adults</li></ul>
                            </div>
                        </div>
                        {{-- Child 2 --}}
                         <div class="pl-8 pr-4 py-2.5 flex items-center justify-between text-left text-gray-400 cursor-not-allowed">
                            <span class="text-sm font-medium">Cats (Empty)</span>
                        </div>
                    </div>
                </div>
            </div>
            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Nested / Multi-Level</h4>
                        <code class="text-xs text-indigo-600 font-bold bg-indigo-50 px-1.5 py-0.5 rounded">x-data inside x-data</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Accordion di dalam accordion untuk struktur data hirarkis. Menggunakan padding kiri (indentasi) untuk menunjukkan level.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-nested')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

        {{-- 9. BADGE & STATUS HEADER --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 relative min-h-[240px] flex items-center justify-center">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                {{-- COMPONENT --}}
                 <div class="w-full space-y-3">
                    <div x-data="{ expanded: false }" class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                        <button @click="expanded = !expanded" class="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors">
                            <div class="flex items-center gap-3">
                                <span class="font-bold text-gray-900 text-sm">System Update</span>
                                <span class="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-coral-100 text-coral-600 rounded-full">New</span>
                            </div>
                            <svg class="w-4 h-4 text-gray-400 transition-transform duration-300" :class="{'rotate-180': expanded}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <div x-show="expanded" x-collapse style="display: none;">
                             <div class="px-4 py-3 border-t border-gray-100 text-sm text-gray-600 bg-coral-50/20">
                                <p>Platform updated to v2.1. Check release notes.</p>
                             </div>
                        </div>
                    </div>
                    <div x-data="{ expanded: false }" class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                        <button @click="expanded = !expanded" class="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors">
                            <div class="flex items-center gap-3">
                                <span class="font-bold text-gray-900 text-sm">Application #402</span>
                                <span class="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-yellow-100 text-yellow-700 rounded-full flex items-center gap-1">
                                    <span class="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>
                                    Pending
                                </span>
                            </div>
                             <svg class="w-4 h-4 text-gray-400 transition-transform duration-300" :class="{'rotate-180': expanded}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                    </div>
                </div>
            </div>
            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Badge & Status</h4>
                        <code class="text-xs text-yellow-600 font-bold bg-yellow-50 px-1.5 py-0.5 rounded">flex gap-3 + badge</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Header yang diperkaya dengan lencana (badge) atau indikator status. Sangat berguna untuk dashboard atau notifikasi.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-badge')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-yellow-600 hover:border-yellow-200 hover:bg-yellow-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>
    </div>


    {{-- --- ROW 4: NEW VARIANTS (10) --- --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {{-- 10. SUBTLE GLASSMORTHIC --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            {{-- Background dibuat agak gelap/berwarna untuk menonjolkan efek glass --}}
            <div class="bg-gradient-to-br from-pastel-blue-50 to-pastel-purple-50 border-b border-gray-100 p-6 relative min-h-[240px] flex items-center justify-center">
                {{-- COMPONENT --}}
                <div class="w-full space-y-3">
                    <div x-data="{ expanded: false }" class="rounded-2xl overflow-hidden transition-all duration-300" :class="expanded ? 'shadow-sm ring-1 ring-white/50' : ''">
                        {{-- Glass Effect Layer --}}
                        <button @click="expanded = !expanded" class="w-full px-5 py-4 flex items-center justify-between text-left relative overflow-hidden group/glass transition-all duration-300" :class="expanded ? 'bg-white/80 backdrop-blur-md' : 'bg-white/40 hover:bg-white/60 backdrop-blur-sm'">
                            <span class="font-bold text-gray-900 relative z-10">Glassmorphic Panel</span>
                             <span class="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 relative z-10 transition-all duration-300" :class="{'rotate-180 bg-white/50 shadow-sm': expanded}">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                            </span>
                        </button>
                        <div x-show="expanded" x-collapse style="display: none;">
                             <div class="px-5 py-4 text-sm text-gray-700 bg-white/40 backdrop-blur-md border-t border-white/20 leading-relaxed">
                                Menggunakan `backdrop-blur` dan background semi-transparan untuk menciptakan efek kaca yang modern dan halus di atas latar belakang berwarna.
                             </div>
                        </div>
                    </div>
                </div>
            </div>
            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Subtle Glassmorphic</h4>
                        <code class="text-xs text-cyan-600 font-bold bg-cyan-50 px-1.5 py-0.5 rounded">backdrop-blur-md</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Efek modern yang tembus pandang dan buram. Membutuhkan latar belakang yang tidak solid agar efeknya terlihat.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-glass')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-cyan-600 hover:border-cyan-200 hover:bg-cyan-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>
        
        {{-- Placeholder untuk keseimbangan grid jika diperlukan di masa depan --}}
        <div class="lg:col-span-2 hidden lg:block"></div>
    </div>


    {{-- HIDDEN CODE STORAGE (UPDATED WITH ALL 10 VARIANTS) --}}
    <div style="display: none;">
        {{-- 1. FAQ Code (LAMA) --}}
        <textarea id="code-faq">
<div x-data="{ expanded: false }" class="border-b border-gray-100">
    <button @click="expanded = !expanded" class="w-full py-3 flex justify-between items-center text-left group">
        <span class="font-bold text-gray-900 group-hover:text-coral-600 transition-colors">Question?</span>
        <svg class="w-4 h-4 text-gray-400 transition-transform" :class="{'rotate-180 text-coral-500': expanded}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    </button>
    <div x-show="expanded" x-collapse>
        <div class="pb-3 text-sm text-gray-600">Answer...</div>
    </div>
</div>
        </textarea>

        {{-- 2. Boxed Code (LAMA) --}}
        <textarea id="code-boxed">
<div x-data="{ expanded: false }" class="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
    <button @click="expanded = !expanded" class="w-full px-4 py-3 flex justify-between items-center hover:bg-gray-50 transition-colors">
        <div class="flex items-center gap-3">
            {{-- Optional Icon Wrapper --}}
            <div class="w-8 h-8 rounded-lg bg-pastel-blue-50 text-pastel-blue-600 flex items-center justify-center shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <span class="font-bold text-sm">Title</span>
        </div>
        <svg class="w-4 h-4 text-gray-400 transition-transform" :class="{'rotate-180': expanded}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    </button>
    <div x-show="expanded" x-collapse class="bg-gray-50 px-4 py-3 border-t border-gray-100 text-sm">
        Content...
    </div>
</div>
        </textarea>

        {{-- 3. Exclusive Code (LAMA) --}}
        <textarea id="code-exclusive">
<div x-data="{ active: null }" class="space-y-2">
    {{-- Item 1 --}}
    <div class="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
        <button @click="active === 1 ? active = null : active = 1" class="w-full px-4 py-2 flex justify-between items-center text-gray-200 hover:bg-gray-700 transition-colors">
            <span class="text-sm font-bold">Item 1</span>
            <svg class="w-4 h-4 transition-transform" :class="{'rotate-180 text-coral-400': active === 1}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div x-show="active === 1" x-collapse>
            <div class="px-4 pb-3 pt-1 text-gray-400 text-sm">Content 1...</div>
        </div>
    </div>
    {{-- Item 2 --}}
     <div class="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
        <button @click="active === 2 ? active = null : active = 2" class="w-full px-4 py-2 flex justify-between items-center text-gray-200 hover:bg-gray-700 transition-colors">
            <span class="text-sm font-bold">Item 2</span>
            <svg class="w-4 h-4 transition-transform" :class="{'rotate-180 text-coral-400': active === 2}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div x-show="active === 2" x-collapse>
            <div class="px-4 pb-3 pt-1 text-gray-400 text-sm">Content 2...</div>
        </div>
    </div>
</div>
        </textarea>

        {{-- 4. Floating Code (BARU) --}}
        <textarea id="code-floating">
<div x-data="{ expanded: false }" class="bg-white rounded-2xl transition-all duration-300" :class="expanded ? 'shadow-lg scale-[1.02] border-transparent' : 'shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200'">
    <button @click="expanded = !expanded" class="w-full px-5 py-4 flex items-center justify-between text-left">
        <span class="font-bold text-gray-900" :class="expanded ? 'text-coral-600' : ''">Floating Title</span>
        <span class="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 transition-all duration-300" :class="{'rotate-90 bg-coral-50 text-coral-500': expanded}">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </span>
    </button>
    <div x-show="expanded" x-collapse>
        <div class="px-5 pb-5 pt-1 text-sm text-gray-600 border-t border-gray-50">
            Content goes here...
        </div>
    </div>
</div>
        </textarea>

        {{-- 5. Highlight Code (BARU) --}}
        <textarea id="code-highlight">
<div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
    <div x-data="{ expanded: false }" class="relative border-b border-gray-100 last:border-0">
        {{-- Accent Bar --}}
        <span class="absolute left-0 inset-y-0 w-[4px] bg-coral-500 transition-all duration-300 z-10" :class="expanded ? 'opacity-100' : 'opacity-0'"></span>
        
        <button @click="expanded = !expanded" class="w-full px-5 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors relative z-0" :class="expanded ? 'bg-coral-50/30' : ''">
            <span class="font-bold text-gray-900 text-sm transition-all" :class="expanded ? 'translate-x-2 text-coral-700' : ''">Highlight Title</span>
                <svg class="w-5 h-5 text-gray-400 transition-transform duration-300" :class="{'rotate-180 text-coral-500': expanded}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div x-show="expanded" x-collapse>
            <div class="px-5 pb-4 pt-2 text-sm text-gray-600 pl-7 bg-coral-50/30">
                Content with padding-left to match title offset...
            </div>
        </div>
    </div>
</div>
        </textarea>

        {{-- 6. Minimalist Code (BARU) --}}
        <textarea id="code-minimalist">
<div x-data="{ expanded: false }" class="group border-b border-gray-100">
    <button @click="expanded = !expanded" class="w-full py-3 flex items-center justify-between text-left">
        <span class="text-lg font-medium text-gray-900 group-hover:text-coral-600 transition-colors">Minimalist Title</span>
        {{-- Animated Plus/Minus Icon --}}
        <div class="relative w-6 h-6 flex items-center justify-center">
            {{-- Horizontal line (always visible, rotates) --}}
            <span class="absolute w-4 h-0.5 bg-gray-400 group-hover:bg-coral-500 transition-all duration-300" :class="expanded ? 'rotate-180' : 'rotate-0'"></span>
            {{-- Vertical line (fades out and rotates) --}}
            <span class="absolute w-4 h-0.5 bg-gray-400 group-hover:bg-coral-500 transition-all duration-300" :class="expanded ? 'rotate-180 opacity-0' : 'rotate-90 opacity-100'"></span>
        </div>
    </button>
    <div x-show="expanded" x-collapse>
        <div class="pb-4 pt-2 text-base text-gray-500 font-light">
            Clean content...
        </div>
    </div>
</div>
        </textarea>

        {{-- 7. Avatar Code (BARU) --}}
        <textarea id="code-avatar">
<div x-data="{ expanded: false }" class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
    <button @click="expanded = !expanded" class="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors">
        <div class="flex items-center gap-4">
            <img src="path/to/avatar.jpg" alt="Avatar" class="w-10 h-10 rounded-full border-2 border-white shadow-sm">
            <div>
                <p class="font-bold text-gray-900 text-sm">User Name</p>
                <p class="text-xs text-gray-500">Subtitle / Role</p>
            </div>
        </div>
        <span class="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-transform duration-300" :class="{'rotate-180 bg-coral-100 text-coral-500': expanded}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
        </span>
    </button>
    <div x-show="expanded" x-collapse>
        <div class="bg-gray-50 px-4 py-3 border-t border-gray-100">
            Details content...
        </div>
    </div>
</div>
        </textarea>

        {{-- 8. Nested Code (BARU) --}}
        <textarea id="code-nested">
<div class="bg-white rounded-xl border border-gray-200 overflow-hidden" x-data="{ parentOpen: false }">
    {{-- Parent Level --}}
    <button @click="parentOpen = !parentOpen" class="w-full px-4 py-3 flex items-center justify-between text-left bg-gray-50 hover:bg-gray-100 transition-colors border-b border-gray-200">
        <span class="font-bold text-gray-900 text-sm">Parent Category</span>
        <svg class="w-4 h-4 text-gray-400 transition-transform duration-200" :class="{'rotate-180': parentOpen}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    </button>
    
    {{-- Children Container --}}
    <div x-show="parentOpen" x-collapse class="bg-white">
        {{-- Child Level (Accordion inside Accordion) --}}
        <div x-data="{ childOpen: false }" class="border-b border-gray-100 last:border-0">
            <button @click="childOpen = !childOpen" class="w-full pl-8 pr-4 py-2.5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors">
                <span class="text-sm font-medium text-gray-700">Child Item</span>
                <svg class="w-3.5 h-3.5 text-gray-400 transition-transform duration-200" :class="{'rotate-180': childOpen}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div x-show="childOpen" x-collapse class="pl-12 pr-4 py-2 text-xs text-gray-500 bg-gray-50/50 shadow-inner">
                Final content level...
            </div>
        </div>
    </div>
</div>
        </textarea>

        {{-- 9. Badge Code (BARU) --}}
        <textarea id="code-badge">
<div x-data="{ expanded: false }" class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
    <button @click="expanded = !expanded" class="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors">
        <div class="flex items-center gap-3">
            <span class="font-bold text-gray-900 text-sm">Title with Badge</span>
            {{-- Badge Example --}}
            <span class="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-coral-100 text-coral-600 rounded-full">New</span>
        </div>
            <svg class="w-4 h-4 text-gray-400 transition-transform duration-300" :class="{'rotate-180': expanded}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    </button>
    <div x-show="expanded" x-collapse>
            <div class="px-4 py-3 border-t border-gray-100 text-sm text-gray-600">
            Content...
            </div>
    </div>
</div>
        </textarea>

        {{-- 10. Glassmorphic Code (BARU) --}}
        <textarea id="code-glass">
{{-- Note: Parent container needs a background color/image for effect to work --}}
<div x-data="{ expanded: false }" class="rounded-2xl overflow-hidden transition-all duration-300" :class="expanded ? 'shadow-sm ring-1 ring-white/50' : ''">
    <button @click="expanded = !expanded" class="w-full px-5 py-4 flex items-center justify-between text-left relative overflow-hidden transition-all duration-300" :class="expanded ? 'bg-white/80 backdrop-blur-md' : 'bg-white/40 hover:bg-white/60 backdrop-blur-sm'">
        <span class="font-bold text-gray-900 relative z-10">Glass Title</span>
            <span class="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 relative z-10 transition-all duration-300" :class="{'rotate-180 bg-white/50 shadow-sm': expanded}">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
        </span>
    </button>
    <div x-show="expanded" x-collapse>
            <div class="px-5 py-4 text-sm text-gray-700 bg-white/40 backdrop-blur-md border-t border-white/20">
            Glass content...
            </div>
    </div>
</div>
        </textarea>
    </div>

</section>

{{-- SCRIPT COPY LAMA (TETAP DIPERLUKAN) --}}
{{-- Pastikan script copyCode yang lama ada di bawah section ini --}}
