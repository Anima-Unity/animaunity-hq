{{-- LAYOUT STRUCTURE SECTION --}}
<section id="layouts" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                    <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>
                </span>
                Layout Patterns
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Pola struktur halaman berbasis Grid System 12-kolom.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">layouts.grid</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {{-- 1. SPLIT SCREEN (5/7 or 4/8) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 relative min-h-[240px]">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- WIREFRAME --}}
                <div class="h-40 w-full bg-white rounded-xl shadow-sm border border-gray-200 p-2 grid grid-cols-12 gap-2">
                    {{-- Sidebar --}}
                    <div class="col-span-4 bg-coral-50 rounded-lg border border-coral-100 flex items-center justify-center relative overflow-hidden">
                        <span class="text-[10px] font-bold text-coral-600">1/3</span>
                        <div class="absolute inset-x-0 top-0 h-1 bg-coral-200"></div>
                    </div>
                    {{-- Main --}}
                    <div class="col-span-8 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
                        <span class="text-[10px] font-bold text-gray-400">2/3</span>
                    </div>
                </div>
                <div class="mt-4 text-center">
                    <span class="text-[10px] font-mono text-gray-400 bg-white border px-2 py-1 rounded">grid-cols-1 lg:grid-cols-12</span>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Split Screen</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">col-span-4</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Membagi layar menjadi area info (kiri) dan area kerja (kanan). Ideal untuk form panjang atau halaman detail profil.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-split-layout')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Classes
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. CENTERED SINGLE COLUMN --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 relative min-h-[240px]">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- WIREFRAME --}}
                <div class="h-40 w-full relative flex justify-center">
                    <div class="w-2/3 h-full bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center relative">
                        <div class="w-12 h-2 bg-gray-200 rounded mb-2"></div>
                        <div class="w-20 h-2 bg-gray-100 rounded"></div>
                        {{-- Markers --}}
                        <div class="absolute left-0 top-1/2 -translate-x-full pr-2 text-[10px] text-gray-400 font-mono">auto</div>
                        <div class="absolute right-0 top-1/2 translate-x-full pl-2 text-[10px] text-gray-400 font-mono">auto</div>
                    </div>
                </div>
                <div class="mt-4 text-center">
                    <span class="text-[10px] font-mono text-gray-400 bg-white border px-2 py-1 rounded">max-w-3xl mx-auto</span>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Centered Content</h4>
                        <code class="text-xs text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded">mx-auto</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Layout paling sederhana untuk fokus membaca. Gunakan <code>max-w-3xl</code> atau <code>max-w-5xl</code> agar baris teks tidak terlalu panjang.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-centered-layout')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Classes
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. DASHBOARD BENTO GRID --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 relative min-h-[240px]">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- WIREFRAME --}}
                <div class="h-40 w-full grid grid-cols-3 gap-2">
                    <div class="col-span-2 row-span-2 bg-white rounded-lg border border-gray-200 shadow-sm"></div>
                    <div class="bg-white rounded-lg border border-gray-200 shadow-sm"></div>
                    <div class="bg-white rounded-lg border border-gray-200 shadow-sm"></div>
                </div>
                <div class="mt-4 text-center">
                    <span class="text-[10px] font-mono text-gray-400 bg-white border px-2 py-1 rounded">grid-cols-1 md:grid-cols-3</span>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Bento / Dashboard</h4>
                        <code class="text-xs text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded">gap-6</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Grid responsif untuk widget dashboard. Menggunakan sistem 3 kolom pada desktop yang turun menjadi 1 kolom di mobile.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-bento-layout')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-purple-600 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Classes
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- SPLIT CODE --}}
        <textarea id="code-split-layout">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
    <div class="lg:col-span-4 space-y-6">
        <div class="sticky top-24">
            </div>
    </div>
    <div class="lg:col-span-8">
        </div>
</div>
        </textarea>

        {{-- CENTERED CODE --}}
        <textarea id="code-centered-layout">
<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    </div>
        </textarea>

        {{-- BENTO CODE --}}
        <textarea id="code-bento-layout">
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <div class="lg:col-span-2 lg:row-span-2 bg-white rounded-xl shadow-sm"></div>
    
    <div class="bg-white rounded-xl shadow-sm"></div>
    <div class="bg-white rounded-xl shadow-sm"></div>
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
