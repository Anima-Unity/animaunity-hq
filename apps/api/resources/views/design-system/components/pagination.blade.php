{{-- PAGINATION SECTION --}}
<section id="pagination" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
                </span>
                Pagination
            </h3>
            <p class="text-sm text-gray-500 mt-1">Navigasi untuk memecah dataset besar menjadi halaman-halaman kecil.</p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.pagination</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {{-- 1. STANDARD NUMBERED (Interactive) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="h-64 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- COMPONENT --}}
                <div x-data="{ page: 1, total: 5 }" class="flex flex-col items-center gap-4">
                    
                    {{-- Active Page Indicator --}}
                    <div class="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                        Page <span x-text="page" class="text-coral-600"></span> of <span x-text="total"></span>
                    </div>

                    <nav class="isolate inline-flex -space-x-px rounded-md shadow-sm bg-white" aria-label="Pagination">
                        {{-- Prev --}}
                        <button @click="if(page > 1) page--" 
                            :disabled="page === 1"
                            class="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed">
                            <span class="sr-only">Previous</span>
                            <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clip-rule="evenodd" /></svg>
                        </button>
                        
                        {{-- Pages --}}
                        <template x-for="i in total">
                            <button @click="page = i" 
                                class="relative inline-flex items-center px-4 py-2 text-sm font-semibold focus:z-20 focus:outline-offset-0"
                                :class="page === i 
                                    ? 'z-10 bg-coral-600 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600' 
                                    : 'text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50'">
                                <span x-text="i"></span>
                            </button>
                        </template>

                        {{-- Next --}}
                        <button @click="if(page < total) page++" 
                            :disabled="page === total"
                            class="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed">
                            <span class="sr-only">Next</span>
                            <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clip-rule="evenodd" /></svg>
                        </button>
                    </nav>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Standard Numbered</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">-space-x-px</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Gaya paling umum untuk tabel data desktop. Gunakan <code>-space-x-px</code> agar border antar tombol menyatu rapi tanpa ketebalan ganda.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-standard')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. SIMPLE / MOBILE --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="h-64 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- COMPONENT --}}
                <div class="w-full max-w-[280px]">
                    <div class="flex items-center justify-between">
                        <button class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 shadow-sm transition-colors">
                            Previous
                        </button>
                        <span class="text-sm text-gray-700">
                            Page <span class="font-bold">2</span> of <span class="font-bold">10</span>
                        </span>
                        <button class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 shadow-sm transition-colors">
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Simple / Mobile</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">justify-between</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Solusi untuk layar sempit (mobile) di mana deretan angka akan memenuhi layar. Hanya menampilkan kontrol Navigasi dan indikator halaman.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-simple')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. LOAD MORE (Interactive) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="h-64 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                
                {{-- COMPONENT --}}
                <div x-data="{ loading: false }" class="w-full max-w-[240px] text-center">
                    <div class="mb-4 grid grid-cols-3 gap-2 opacity-50">
                        <div class="h-8 bg-gray-200 rounded"></div>
                        <div class="h-8 bg-gray-200 rounded"></div>
                        <div class="h-8 bg-gray-200 rounded"></div>
                    </div>
                    
                    <button @click="loading = true; setTimeout(() => loading = false, 2000)" 
                        :disabled="loading"
                        class="w-full py-2.5 bg-white border border-gray-300 rounded-full text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-coral-600 hover:border-coral-200 transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                        
                        <span x-show="!loading">Load More</span>
                        
                        {{-- Spinner --}}
                        <svg x-show="loading" class="animate-spin h-4 w-4 text-coral-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" style="display: none;">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span x-show="loading">Loading...</span>
                    </button>
                    
                    <p class="text-[10px] text-gray-400 mt-2">Showing 3 of 12 items</p>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Load More Button</h4>
                        <code class="text-xs text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded">Ajax / API</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Alternatif modern untuk feed sosial atau galeri. Klik tombol di atas untuk simulasi loading state. Lebih ramah UX daripada pagination klasik.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-load-more')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-purple-600 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center justify-center gap-2">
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
        <textarea id="code-standard">
<nav class="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
    <a href="#" class="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
        <span class="sr-only">Previous</span>
        </a>
    
    <a href="#" aria-current="page" class="relative z-10 inline-flex items-center bg-coral-600 px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600">1</a>
    
    <a href="#" class="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">2</a>
    
    <a href="#" class="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
        <span class="sr-only">Next</span>
        </a>
</nav>
        </textarea>

        {{-- SIMPLE CODE --}}
        <textarea id="code-simple">
<div class="flex items-center justify-between">
    <a href="#" class="btn-secondary">Previous</a>
    <span class="text-sm text-gray-700">
        Page <span class="font-bold">2</span> of <span class="font-bold">10</span>
    </span>
    <a href="#" class="btn-secondary">Next</a>
</div>
        </textarea>

        {{-- LOAD MORE CODE --}}
        <textarea id="code-load-more">
<div class="text-center">
    <button class="w-full py-2.5 bg-white border border-gray-300 rounded-full text-sm font-bold hover:bg-gray-50">
        Load More
    </button>
    <p class="text-xs text-gray-400 mt-2">Showing 10 of 50</p>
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
