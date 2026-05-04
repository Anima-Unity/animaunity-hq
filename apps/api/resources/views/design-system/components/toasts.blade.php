{{-- TOASTS SECTION --}}
<section id="toasts" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                </span>
                Toasts & Notifications
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Feedback sementara yang muncul mengambang (floating) untuk merespon aksi user.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.toast</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {{-- 1. STANDARD SUCCESS (Border Accent) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative h-64 overflow-hidden">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- LIVE COMPONENT --}}
                <div x-data="{ show: true }" class="relative w-full h-full flex items-center justify-center">
                    
                    {{-- Replay Button --}}
                    <button @click="show = false; setTimeout(() => show = true, 300)" class="absolute top-0 right-0 text-xs font-bold text-coral-600 bg-white border border-gray-200 px-2 py-1 rounded hover:bg-coral-50 transition-colors z-10">
                        Replay
                    </button>

                    {{-- The Toast --}}
                    <div x-show="show" 
                         x-transition:enter="transition ease-out duration-300"
                         x-transition:enter-start="opacity-0 translate-y-4"
                         x-transition:enter-end="opacity-100 translate-y-0"
                         x-transition:leave="transition ease-in duration-200"
                         x-transition:leave-start="opacity-100 translate-y-0"
                         x-transition:leave-end="opacity-0 translate-y-4"
                         class="absolute bottom-4 right-4 bg-white border-l-4 border-coral-500 shadow-xl rounded-r-lg p-4 flex items-center gap-3 pr-8 min-w-[300px]">
                        
                        <div class="w-8 h-8 rounded-full bg-coral-50 text-coral-500 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-gray-900 text-sm">Success!</h4>
                            <p class="text-xs text-gray-500">Changes saved successfully.</p>
                        </div>
                        <button @click="show = false" class="absolute top-2 right-2 text-gray-300 hover:text-gray-500">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Standard Success</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">border-l-4</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Gaya klasik Anima. Menggunakan border kiri tebal (4px) berwarna Coral untuk indikasi status, dengan bayangan `shadow-xl` agar terlihat melayang.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-toast-standard')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. DARK ACTION (Undo) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative h-64 overflow-hidden">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- LIVE COMPONENT --}}
                <div x-data="{ show: true }" class="relative w-full h-full flex items-center justify-center">
                    
                     <button @click="show = false; setTimeout(() => show = true, 300)" class="absolute top-0 right-0 text-xs font-bold text-coral-600 bg-white border border-gray-200 px-2 py-1 rounded hover:bg-coral-50 transition-colors z-10">
                        Replay
                    </button>

                    {{-- The Toast --}}
                    <div x-show="show" 
                         x-transition:enter="transition ease-out duration-300"
                         x-transition:enter-start="opacity-0 translate-y-4"
                         x-transition:enter-end="opacity-100 translate-y-0"
                         class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-900 text-white shadow-2xl rounded-lg py-3 px-4 flex items-center justify-between gap-6 min-w-[280px]">
                        
                        <div class="flex items-center gap-3">
                             <div class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                             <span class="text-sm font-medium">Item deleted</span>
                        </div>
                        
                        <button class="text-sm font-bold text-coral-400 hover:text-coral-300 hover:underline transition-colors">
                            Undo
                        </button>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Dark Action</h4>
                        <code class="text-xs text-gray-100 font-bold bg-gray-800 px-1.5 py-0.5 rounded">bg-gray-900</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Kontras tinggi untuk aksi destruktif atau sistem message. Cocok diletakkan di tengah bawah (Bottom Center) dengan tombol aksi "Undo".
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-toast-dark')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. RICH CONTENT (Stacked) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative h-64 overflow-hidden">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- LIVE COMPONENT --}}
                <div x-data="{ show: true }" class="relative w-full h-full flex items-center justify-center">
                    
                     <button @click="show = false; setTimeout(() => show = true, 300)" class="absolute top-0 right-0 text-xs font-bold text-coral-600 bg-white border border-gray-200 px-2 py-1 rounded hover:bg-coral-50 transition-colors z-10">
                        Replay
                    </button>

                    {{-- The Toast --}}
                    <div x-show="show" 
                         x-transition:enter="transition ease-out duration-300"
                         x-transition:enter-start="opacity-0 translate-x-4"
                         x-transition:enter-end="opacity-100 translate-x-0"
                         class="absolute top-4 right-4 bg-white border border-gray-100 shadow-xl rounded-xl p-4 flex gap-4 max-w-sm">
                        
                        <div class="w-10 h-10 rounded-full bg-pastel-blue-50 text-pastel-blue-500 flex items-center justify-center shrink-0 border border-pastel-blue-100">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        </div>
                        
                        <div class="flex-1">
                            <h4 class="font-bold text-gray-900 text-sm mb-1">Update Available</h4>
                            <p class="text-xs text-gray-500 leading-relaxed mb-3">A new version of Anima Unity is available. Update now to get the latest features.</p>
                            <div class="flex gap-3">
                                <button class="text-xs font-bold text-coral-600 hover:text-coral-700">Update Now</button>
                                <button @click="show = false" class="text-xs font-bold text-gray-400 hover:text-gray-600">Dismiss</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Rich Content</h4>
                        <code class="text-xs text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded">flex-start</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Untuk notifikasi kompleks yang membutuhkan judul, deskripsi panjang, dan multi-aksi. Biasanya muncul di Top Right.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-toast-rich')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 4. GLASS PILL (Mobile Friendly) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gradient-to-br from-pastel-pink-100 to-pastel-blue-100 border-b border-gray-100 p-6 flex items-center justify-center relative h-64 overflow-hidden">
                
                {{-- LIVE COMPONENT --}}
                <div x-data="{ show: true }" class="relative w-full h-full flex items-center justify-center">
                    
                     <button @click="show = false; setTimeout(() => show = true, 300)" class="absolute top-0 right-0 text-xs font-bold text-coral-600 bg-white/80 border border-white px-2 py-1 rounded hover:bg-white transition-colors z-10">
                        Replay
                    </button>

                    {{-- The Toast --}}
                    <div x-show="show" 
                         x-transition:enter="transition ease-out duration-300"
                         x-transition:enter-start="opacity-0 scale-90"
                         x-transition:enter-end="opacity-100 scale-100"
                         class="absolute top-6 left-1/2 -translate-x-1/2 bg-white/70 backdrop-blur-md border border-white/40 shadow-lg rounded-full px-4 py-2 flex items-center gap-2">
                        
                        <span class="w-2 h-2 rounded-full bg-coral-500 animate-pulse"></span>
                        <span class="text-xs font-bold text-gray-800">Connection Restored</span>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Glass Pill</h4>
                        <code class="text-xs text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded">backdrop-blur</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Notifikasi minimalis berbentuk kapsul dengan efek kaca. Sangat cocok untuk status koneksi atau auto-save pada mobile.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-toast-glass')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        
        {{-- STANDARD CODE --}}
        <textarea id="code-toast-standard">
<div x-data="{ show: true }" x-show="show" x-transition 
     class="fixed bottom-4 right-4 bg-white border-l-4 border-coral-500 shadow-xl rounded-r-lg p-4 flex items-center gap-3 pr-8 min-w-[300px] z-50">
    <div class="w-8 h-8 rounded-full bg-coral-50 text-coral-500 flex items-center justify-center shrink-0">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
    </div>
    <div>
        <h4 class="font-bold text-gray-900 text-sm">Success!</h4>
        <p class="text-xs text-gray-500">Changes saved successfully.</p>
    </div>
    <button @click="show = false" class="absolute top-2 right-2 text-gray-300 hover:text-gray-500">✕</button>
</div>
        </textarea>

        {{-- DARK CODE --}}
        <textarea id="code-toast-dark">
<div x-data="{ show: true }" x-show="show" x-transition 
     class="fixed bottom-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white shadow-2xl rounded-lg py-3 px-4 flex items-center justify-between gap-6 min-w-[280px] z-50">
    <div class="flex items-center gap-3">
            <div class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span class="text-sm font-medium">Item deleted</span>
    </div>
    <button class="text-sm font-bold text-coral-400 hover:text-coral-300 hover:underline">Undo</button>
</div>
        </textarea>

        {{-- RICH CODE --}}
        <textarea id="code-toast-rich">
<div x-data="{ show: true }" x-show="show" x-transition 
     class="fixed top-4 right-4 bg-white border border-gray-100 shadow-xl rounded-xl p-4 flex gap-4 max-w-sm z-50">
    <div class="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
    </div>
    <div class="flex-1">
        <h4 class="font-bold text-gray-900 text-sm mb-1">Update Available</h4>
        <p class="text-xs text-gray-500 leading-relaxed mb-3">Description here...</p>
        <div class="flex gap-3">
            <button class="text-xs font-bold text-coral-600 hover:text-coral-700">Update Now</button>
            <button @click="show = false" class="text-xs font-bold text-gray-400 hover:text-gray-600">Dismiss</button>
        </div>
    </div>
</div>
        </textarea>

        {{-- GLASS CODE --}}
        <textarea id="code-toast-glass">
<div x-data="{ show: true }" x-show="show" x-transition 
     class="fixed top-6 left-1/2 -translate-x-1/2 bg-white/70 backdrop-blur-md border border-white/40 shadow-lg rounded-full px-4 py-2 flex items-center gap-2 z-50">
    <span class="w-2 h-2 rounded-full bg-coral-500 animate-pulse"></span>
    <span class="text-xs font-bold text-gray-800">Connection Restored</span>
</div>
        </textarea>

    </div>

</section>
