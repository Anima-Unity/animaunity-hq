{{-- DASHBOARD SHELL SECTION --}}
<section id="shell" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>
                </span>
                Dashboard Shell
            </h3>
            <p class="text-sm text-gray-500 mt-1">Struktur layout responsif dengan Sidebar tetap dan Header lengket.</p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">layouts.app</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {{-- 1. VISUAL SIMULATOR (Interactive) --}}
        <div class="bg-gray-900 rounded-box border border-gray-800 shadow-2xl overflow-hidden flex flex-col h-[500px] relative">
            
            {{-- Toolbar --}}
            <div class="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700 shrink-0">
                <div class="flex gap-1.5">
                    <div class="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                    <div class="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                    <div class="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                </div>
                <div class="ml-4 text-[10px] text-gray-500 font-mono flex-1 text-center bg-black/20 rounded py-0.5">app.blade.php preview</div>
            </div>

            {{-- The Layout --}}
            <div class="flex flex-1 overflow-hidden bg-gray-100 text-gray-800 font-sans text-xs relative">
                
                {{-- SIDEBAR --}}
                <aside class="w-16 md:w-48 bg-white border-r border-gray-200 flex flex-col shrink-0 transition-all group/sidebar hover:bg-blue-50 cursor-help relative z-20">
                    <div class="h-12 border-b border-gray-100 flex items-center px-4 md:px-6">
                        <div class="w-6 h-6 bg-coral-500 rounded"></div>
                    </div>
                    <div class="p-4 space-y-3">
                        <div class="h-2 w-8 md:w-20 bg-gray-200 rounded"></div>
                        <div class="h-8 w-full bg-coral-50 border border-coral-100 rounded flex items-center px-2">
                            <div class="w-4 h-4 bg-coral-400 rounded"></div>
                        </div>
                        <div class="h-8 w-full border border-transparent rounded flex items-center px-2">
                            <div class="w-4 h-4 bg-gray-300 rounded"></div>
                        </div>
                    </div>
                    
                    {{-- Tooltip --}}
                    <div class="absolute left-full top-10 ml-2 bg-gray-800 text-white px-2 py-1 rounded shadow-lg opacity-0 group-hover/sidebar:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                        1. Sidebar (Fixed)
                    </div>
                </aside>

                {{-- CONTENT WRAPPER --}}
                <div class="flex-1 flex flex-col min-w-0 relative">
                    
                    {{-- HEADER --}}
                    <div class="h-12 bg-white border-b border-gray-200 sticky top-0 z-10 flex items-center px-6 justify-between group/header hover:bg-green-50 cursor-help">
                        <div class="w-32 h-6 bg-gray-100 rounded-full"></div>
                        <div class="w-6 h-6 bg-gray-200 rounded-full"></div>

                        {{-- Tooltip --}}
                        <div class="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-gray-800 text-white px-2 py-1 rounded shadow-lg opacity-0 group-hover/header:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            2. Sticky Header
                        </div>
                    </div>

                    {{-- MAIN SCROLLABLE --}}
                    <div class="flex-1 overflow-y-auto p-6 group/main hover:bg-purple-50 cursor-help relative">
                        <div class="max-w-3xl mx-auto space-y-4">
                            <div class="h-32 bg-white rounded border border-gray-200 shadow-sm"></div>
                            <div class="grid grid-cols-2 gap-4">
                                <div class="h-24 bg-white rounded border border-gray-200 shadow-sm"></div>
                                <div class="h-24 bg-white rounded border border-gray-200 shadow-sm"></div>
                            </div>
                            <div class="h-64 bg-white rounded border border-gray-200 shadow-sm"></div>
                            <div class="h-64 bg-white rounded border border-gray-200 shadow-sm"></div>
                        </div>

                        {{-- Tooltip --}}
                        <div class="absolute bottom-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded shadow-lg opacity-0 group-hover/main:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            3. Scrollable Area
                        </div>
                    </div>

                </div>

            </div>
        </div>

        {{-- 2. CODE & SPECS --}}
        <div class="flex flex-col gap-6">
            
            {{-- Code Block --}}
            <div class="bg-gray-900 rounded-box shadow-sm p-0 overflow-hidden border border-gray-800 flex-grow">
                <div class="flex justify-between items-center px-6 py-3 bg-[#181825] border-b border-gray-800">
                    <span class="text-coral-400 font-bold text-xs">HTML Structure</span>
                    <button onclick="copyCode('code-shell')" class="text-gray-500 hover:text-white transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                    </button>
                </div>
                <div class="p-6 overflow-x-auto">
                    <pre id="code-shell" class="font-mono text-xs leading-relaxed text-blue-100"><span class="text-gray-500">&lt;!-- Full Screen Wrapper --&gt;</span>
<span class="text-purple-400">&lt;div</span> <span class="text-blue-400">class</span>=<span class="text-green-300">"flex h-screen overflow-hidden bg-gray-50"</span><span class="text-purple-400">&gt;</span>

    <span class="text-gray-500">&lt;!-- 1. Sidebar --&gt;</span>
    <span class="text-purple-400">&lt;aside</span> <span class="text-blue-400">class</span>=<span class="text-green-300">"w-64 flex-shrink-0 hidden md:flex flex-col border-r bg-white"</span><span class="text-purple-400">&gt;</span>
        ...
    <span class="text-purple-400">&lt;/aside&gt;</span>

    <span class="text-gray-500">&lt;!-- 2. Content Column --&gt;</span>
    <span class="text-purple-400">&lt;div</span> <span class="text-blue-400">class</span>=<span class="text-green-300">"flex-1 flex flex-col min-w-0"</span><span class="text-purple-400">&gt;</span>
        
        <span class="text-gray-500">&lt;!-- 2A. Header --&gt;</span>
        <span class="text-purple-400">&lt;header</span> <span class="text-blue-400">class</span>=<span class="text-green-300">"sticky top-0 z-10 bg-white border-b h-16"</span><span class="text-purple-400">&gt;</span>
            ...
        <span class="text-purple-400">&lt;/header&gt;</span>

        <span class="text-gray-500">&lt;!-- 2B. Main --&gt;</span>
        <span class="text-purple-400">&lt;main</span> <span class="text-blue-400">class</span>=<span class="text-green-300">"flex-1 overflow-y-auto p-6"</span><span class="text-purple-400">&gt;</span>
            {{ '$slot' }}
        <span class="text-purple-400">&lt;/main&gt;</span>

    <span class="text-purple-400">&lt;/div&gt;</span>

<span class="text-purple-400">&lt;/div&gt;</span></pre>
                </div>
            </div>

            {{-- Documentation Card --}}
            <div class="bg-white p-6 rounded-box border border-gray-200 shadow-sm">
                <h4 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <svg class="w-5 h-5 text-coral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    Flexbox Strategy
                </h4>
                <ul class="space-y-3 text-xs text-gray-600">
                    <li class="flex gap-2">
                        <span class="font-bold text-gray-900 min-w-[80px]">h-screen:</span>
                        <span>Membatasi tinggi aplikasi agar sesuai viewport browser (tidak ada body scroll).</span>
                    </li>
                    <li class="flex gap-2">
                        <span class="font-bold text-gray-900 min-w-[80px]">flex-1:</span>
                        <span>Membuat kolom konten mengisi sisa ruang setelah sidebar.</span>
                    </li>
                    <li class="flex gap-2">
                        <span class="font-bold text-gray-900 min-w-[80px]">overflow-y:</span>
                        <span>Diterapkan pada <code>main</code> agar scrollbar hanya muncul di area konten, bukan di seluruh halaman.</span>
                    </li>
                </ul>
            </div>

        </div>

    </div>

</section>

{{-- REUSED TOAST SCRIPT --}}
<script>
    function copyCode(elementId) {
        const text = document.getElementById(elementId).value || document.getElementById(elementId).innerText;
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
