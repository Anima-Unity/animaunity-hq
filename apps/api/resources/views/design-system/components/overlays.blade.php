{{-- OVERLAYS SECTION --}}
<section id="overlays" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                </span>
                Overlays
            </h3>
            <p class="text-sm text-gray-500 mt-1">Modal, Drawer, dan Empty States untuk mengelola fokus pengguna.</p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.overlays</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {{-- 1. MODAL DIALOG (INTERACTIVE) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area (Contained) --}}
            <div class="h-80 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6 overflow-hidden">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- ALPINE COMPONENT --}}
                <div x-data="{ open: false }" class="relative w-full h-full flex items-center justify-center">
                    
                    {{-- Trigger Button --}}
                    <button @click="open = true" class="px-5 py-2.5 bg-red-50 text-red-600 font-bold rounded-field hover:bg-red-100 border border-red-100 transition-colors shadow-sm">
                        Delete Item
                    </button>

                    {{-- Backdrop --}}
                    <div x-show="open" 
                         x-transition:enter="transition ease-out duration-300"
                         x-transition:enter-start="opacity-0"
                         x-transition:enter-end="opacity-100"
                         x-transition:leave="transition ease-in duration-200"
                         x-transition:leave-start="opacity-100"
                         x-transition:leave-end="opacity-0"
                         class="absolute inset-0 bg-gray-900/40 backdrop-blur-sm z-10 flex items-center justify-center">
                        
                        {{-- Modal Panel --}}
                        <div x-show="open" @click.away="open = false"
                             x-transition:enter="transition ease-out duration-300"
                             x-transition:enter-start="opacity-0 scale-95 translate-y-4"
                             x-transition:enter-end="opacity-100 scale-100 translate-y-0"
                             x-transition:leave="transition ease-in duration-200"
                             x-transition:leave-start="opacity-100 scale-100 translate-y-0"
                             x-transition:leave-end="opacity-0 scale-95 translate-y-4"
                             class="bg-white rounded-2xl shadow-2xl p-6 max-w-[280px] w-full text-center m-4 ring-1 ring-gray-900/5">
                            
                            <div class="w-10 h-10 rounded-full bg-red-50 text-red-500 mx-auto flex items-center justify-center mb-3">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </div>
                            
                            <h3 class="font-bold text-gray-900 text-sm mb-1">Confirm Deletion</h3>
                            <p class="text-xs text-gray-500 mb-5 leading-relaxed">Are you sure you want to remove this item? This action is permanent.</p>
                            
                            <div class="flex gap-2">
                                <button @click="open = false" class="flex-1 py-2 bg-white border border-gray-200 text-gray-700 font-bold rounded-lg text-xs hover:bg-gray-50">Cancel</button>
                                <button @click="open = false" class="flex-1 py-2 bg-red-600 text-white font-bold rounded-lg text-xs hover:bg-red-700 shadow-md shadow-red-500/20">Delete</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Modal Dialog</h4>
                        <code class="text-xs text-red-600 font-bold bg-red-50 px-1.5 py-0.5 rounded">fixed z-50</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Gunakan backdrop blur untuk fokus. Animasi masuk menggunakan <code>scale-95</code> ke <code>scale-100</code>. Klik tombol di atas untuk demo.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-modal')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. SLIDE-OVER / DRAWER --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="h-80 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative overflow-hidden">
                {{-- Background Content --}}
                <div class="absolute inset-0 p-6 grid grid-cols-2 gap-4 opacity-30 pointer-events-none">
                    <div class="h-32 bg-gray-200 rounded-xl"></div>
                    <div class="h-32 bg-gray-200 rounded-xl"></div>
                    <div class="h-32 bg-gray-200 rounded-xl"></div>
                    <div class="h-32 bg-gray-200 rounded-xl"></div>
                </div>
                
                {{-- ALPINE COMPONENT --}}
                <div x-data="{ open: false }" class="relative w-full h-full">
                    
                    {{-- Trigger --}}
                    <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <button @click="open = true" class="px-5 py-2.5 bg-gray-900 text-white font-bold rounded-field hover:bg-gray-800 shadow-lg shadow-gray-900/20 pointer-events-auto transition-transform active:scale-95">
                            Open Drawer
                        </button>
                    </div>

                    {{-- Backdrop --}}
                    <div x-show="open" 
                         x-transition:enter="transition-opacity ease-linear duration-300"
                         x-transition:enter-start="opacity-0"
                         x-transition:enter-end="opacity-100"
                         x-transition:leave="transition-opacity ease-linear duration-300"
                         x-transition:leave-start="opacity-100"
                         x-transition:leave-end="opacity-0"
                         class="absolute inset-0 bg-gray-900/20 backdrop-blur-[1px] z-10">
                        
                         {{-- Drawer Panel --}}
                        <div class="absolute inset-0 overflow-hidden">
                            <div class="fixed inset-y-0 right-0 max-w-full flex pl-10"> <div x-show="open" @click.away="open = false"
                                     x-transition:enter="transform transition ease-in-out duration-300 sm:duration-500"
                                     x-transition:enter-start="translate-x-full"
                                     x-transition:enter-end="translate-x-0"
                                     x-transition:leave="transform transition ease-in-out duration-300 sm:duration-500"
                                     x-transition:leave-start="translate-x-0"
                                     x-transition:leave-end="translate-x-full"
                                     class="w-screen max-w-[200px] h-full absolute right-0 bg-white shadow-2xl flex flex-col border-l border-gray-100">
                                    
                                    {{-- Drawer Header --}}
                                    <div class="px-4 py-3 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                                        <h2 class="text-sm font-bold text-gray-900">Filters</h2>
                                        <button @click="open = false" class="text-gray-400 hover:text-gray-500">
                                            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                        </button>
                                    </div>
                                    
                                    {{-- Content --}}
                                    <div class="flex-1 p-4 space-y-4">
                                        <div class="space-y-2">
                                            <div class="h-2 w-12 bg-gray-200 rounded"></div>
                                            <div class="h-8 w-full bg-gray-100 rounded-lg border border-gray-200"></div>
                                        </div>
                                        <div class="space-y-2">
                                            <div class="h-2 w-12 bg-gray-200 rounded"></div>
                                            <div class="h-8 w-full bg-gray-100 rounded-lg border border-gray-200"></div>
                                        </div>
                                    </div>

                                    {{-- Footer --}}
                                    <div class="p-4 border-t border-gray-100">
                                        <button @click="open = false" class="w-full py-2 bg-gray-900 text-white font-bold rounded-lg text-xs">Apply</button>
                                    </div>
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
                        <h4 class="font-bold text-gray-900 text-lg">Slide-over</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">translate-x</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Panel geser dari kanan untuk filter atau detail view. Gunakan animasi <code>translate-x</code> agar mulus.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-drawer')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. EMPTY STATE --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="h-80 bg-white border-b border-gray-100 flex items-center justify-center relative p-6">
                
                {{-- COMPONENT --}}
                <div class="text-center w-full max-w-xs p-6 rounded-2xl border-2 border-dashed border-gray-200 hover:border-pastel-blue-300 hover:bg-pastel-blue-50/30 transition-all cursor-pointer group/empty">
                    <div class="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-400 group-hover/empty:text-pastel-blue-500 group-hover/empty:scale-110 transition-all duration-300">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    </div>
                    <h3 class="text-sm font-bold text-gray-900 mb-1">No Data Found</h3>
                    <p class="text-xs text-gray-500 mb-4 leading-relaxed">You haven't added any items yet. Start by creating a new one.</p>
                    <button class="px-4 py-2 bg-white border border-gray-200 text-gray-700 font-bold rounded-lg text-xs hover:bg-gray-50 shadow-sm">
                        Create New
                    </button>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Empty State</h4>
                        <code class="text-xs text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded">border-dashed</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Gunakan border putus-putus dan CTA (Call to Action) yang jelas saat tidak ada data. Ini mengubah "dead end" menjadi kesempatan interaksi.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-empty')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- MODAL CODE --}}
        <textarea id="code-modal">
<div x-data="{ open: false }" class="relative z-50">
    <div x-show="open" x-transition.opacity class="fixed inset-0 bg-gray-900/40 backdrop-blur-sm"></div>

    <div x-show="open" x-transition class="fixed inset-0 flex items-center justify-center p-4">
        <div @click.away="open = false" class="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full">
            <h3 class="font-bold text-lg">Title</h3>
            <p class="text-gray-500 mt-2">Content...</p>
            <div class="mt-4 flex gap-2">
                <button @click="open = false" class="btn-secondary">Cancel</button>
                <button class="btn-primary">Confirm</button>
            </div>
        </div>
    </div>
</div>
        </textarea>

        {{-- DRAWER CODE --}}
        <textarea id="code-drawer">
<div x-data="{ open: false }" class="relative z-50">
    <div x-show="open" x-transition.opacity class="fixed inset-0 bg-gray-900/20 backdrop-blur-sm"></div>

    <div class="fixed inset-0 overflow-hidden">
        <div class="absolute inset-y-0 right-0 pl-10 max-w-full flex">
            <div x-show="open" @click.away="open = false" 
                 x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                 x-transition:enter-start="translate-x-full"
                 x-transition:enter-end="translate-x-0"
                 class="w-screen max-w-md bg-white shadow-xl flex flex-col">
                 </div>
        </div>
    </div>
</div>
        </textarea>

        {{-- EMPTY STATE CODE --}}
        <textarea id="code-empty">
<div class="text-center p-8 border-2 border-dashed border-gray-200 rounded-2xl">
    <div class="w-12 h-12 bg-gray-50 rounded-full mx-auto mb-4 flex items-center justify-center">
        </div>
    <h3 class="font-bold text-gray-900">No Data</h3>
    <button class="btn-primary mt-4">Create New</button>
</div>
        </textarea>
    </div>

</section>

{{-- REUSED TOAST SCRIPT --}}
<script>
    function copyCode(elementId) {
        const text = document.getElementById(elementId).value;
        navigator.clipboard.writeText(text).then(function() {
            const toast = document.createElement('div');
            toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-xl shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-200 ring-1 ring-gray-900/5';
            toast.style.borderLeftColor = '#FF6F61';
            toast.innerHTML = `<div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white bg-coral-500"><svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg></div><div><p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Copied!</p><p class="text-xs text-gray-500 font-mono mt-1.5">Code snippet copied</p></div>`;
            document.body.appendChild(toast);
            requestAnimationFrame(() => toast.classList.remove('translate-y-20'));
            setTimeout(() => { toast.classList.add('translate-y-20', 'opacity-0'); setTimeout(() => toast.remove(), 500); }, 2000);
        });
    }
</script>
