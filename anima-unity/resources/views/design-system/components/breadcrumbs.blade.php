<div class="min-h-screen bg-gray-50/50 pb-20">
    
    {{-- HEADER --}}
    <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    {{-- Icon: Dots Horizontal / Path --}}
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"/></svg>
                </div>
                <div>
                    <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                        Components: <span class="text-coral-600">Breadcrumbs</span>
                    </h1>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">Navigation paths and hierarchy indicators.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {{-- 1. STANDARD STYLES --}}
        <section id="standard">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-coral-500 shadow-sm ring-2 ring-white"></span>
                        Standard Paths
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Navigasi linear standar menggunakan separator Chevron atau Slash.
                    </p>
                </div>
                <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">aria-label="Breadcrumb"</code>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {{-- CARD 1: Chevron Style --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all">
                    <div class="h-32 bg-white border-b border-gray-100 flex items-center justify-center p-8">
                        
                        <nav class="flex" aria-label="Breadcrumb">
                            <ol class="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                                <li class="inline-flex items-center">
                                    <a href="#" class="inline-flex items-center text-sm font-medium text-gray-500 hover:text-coral-600 transition-colors">
                                        <svg class="w-3 h-3 mr-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20"><path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z"/></svg>
                                        Home
                                    </a>
                                </li>
                                <li>
                                    <div class="flex items-center">
                                        <svg class="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/></svg>
                                        <a href="#" class="ml-1 text-sm font-medium text-gray-500 hover:text-coral-600 transition-colors">Pets</a>
                                    </div>
                                </li>
                                <li aria-current="page">
                                    <div class="flex items-center">
                                        <svg class="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10"><path stroke="currentColor" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/></svg>
                                        <span class="ml-1 text-sm font-bold text-coral-600 md:ml-2">Adoption</span>
                                    </div>
                                </li>
                            </ol>
                        </nav>

                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Chevron Separator</h4>
                        <p class="text-xs text-gray-500 mb-4">Gaya paling umum dan jelas arahnya. Item terakhir (aktif) ditebalkan dengan warna primary.</p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-chevron')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

                {{-- CARD 2: Slash Style --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all">
                    <div class="h-32 bg-white border-b border-gray-100 flex items-center justify-center p-8">
                        
                        <nav class="flex" aria-label="Breadcrumb">
                            <ol class="inline-flex items-center space-x-1 md:space-x-2 text-sm">
                                <li class="inline-flex items-center">
                                    <a href="#" class="text-gray-500 hover:text-gray-900 font-medium transition-colors">Dashboard</a>
                                </li>
                                <li class="text-gray-300">/</li>
                                <li>
                                    <a href="#" class="text-gray-500 hover:text-gray-900 font-medium transition-colors">Settings</a>
                                </li>
                                <li class="text-gray-300">/</li>
                                <li aria-current="page">
                                    <span class="text-gray-900 font-bold bg-gray-100 px-2 py-0.5 rounded">Profile</span>
                                </li>
                            </ol>
                        </nav>

                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Slash Separator (Minimal)</h4>
                        <p class="text-xs text-gray-500 mb-4">Lebih minimalis, cocok untuk area admin/dashboard. Item aktif menggunakan background badge halus.</p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-slash')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {{-- 2. CONTAINED (Pill / Card) --}}
        <section id="contained">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-blue-500 shadow-sm ring-2 ring-white"></span>
                        Contained Styles
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Breadcrumbs yang dibungkus dalam container untuk memisahkan diri dari background yang ramai (misal: di atas foto).
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

                {{-- Pill Container --}}
                <div class="bg-gray-100 rounded-box border border-gray-200 shadow-inner p-8 flex items-center justify-center relative overflow-hidden">
                    {{-- Background Pattern --}}
                    <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 10px 10px;"></div>
                    
                    <nav class="flex px-5 py-2 text-gray-700 border border-gray-200 rounded-full bg-white shadow-sm z-10" aria-label="Breadcrumb">
                        <ol class="inline-flex items-center space-x-1 md:space-x-2 text-xs">
                            <li class="inline-flex items-center">
                                <a href="#" class="inline-flex items-center text-gray-500 hover:text-gray-900">
                                <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
                                </a>
                            </li>
                            <li>
                                <div class="flex items-center">
                                <svg class="w-3 h-3 text-gray-300 mx-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path></svg>
                                <a href="#" class="text-gray-500 hover:text-gray-900 font-medium">Projects</a>
                                </div>
                            </li>
                            <li aria-current="page">
                                <div class="flex items-center">
                                <svg class="w-3 h-3 text-gray-300 mx-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path></svg>
                                <span class="text-coral-600 font-bold">Anima</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                {{-- Code --}}
                <div class="flex flex-col justify-center">
                    <h4 class="font-bold text-gray-900 mb-2">Pill Container</h4>
                    <p class="text-xs text-gray-500 mb-4">
                        Bungkus <code>nav</code> dengan <code>rounded-full bg-white border shadow-sm</code>. Sangat bagus untuk floating header.
                    </p>
                    <button onclick="copyCode('code-pill')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Wrapper Code
                    </button>
                </div>

            </div>
        </section>

        {{-- 3. BACK BUTTON (Mobile / Detail) --}}
        <section id="back">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-pink-500 shadow-sm ring-2 ring-white"></span>
                        Back Link
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Alternatif breadcrumb untuk halaman detail (misal: Detail Hewan) atau tampilan mobile.
                    </p>
                </div>
            </div>

            <div class="bg-white rounded-box border border-gray-200 shadow-sm p-8 flex items-center justify-between">
                
                {{-- Example --}}
                <div>
                    <a href="#" class="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-coral-600 transition-all group">
                        <div class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-coral-100 group-hover:text-coral-600 transition-colors">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                        </div>
                        Back to Search Results
                    </a>
                </div>

                {{-- Description --}}
                <div class="text-right max-w-xs">
                    <p class="text-xs text-gray-500">
                        Gunakan pola ini saat hierarki linear tidak terlalu penting, dan fokus utamanya adalah "kembali ke konteks sebelumnya".
                    </p>
                </div>

            </div>
        </section>

        {{-- 4. TRUNCATION (Collapsed) --}}
        <section id="truncate">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-gray-400 shadow-sm ring-2 ring-white"></span>
                        Collapsed State
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Menangani path yang sangat panjang dengan ellipsis.
                    </p>
                </div>
            </div>

            <div class="bg-white rounded-box border border-gray-200 shadow-sm p-8">
                
                <nav class="flex" aria-label="Breadcrumb">
                    <ol class="inline-flex items-center space-x-1 md:space-x-2 text-sm">
                        <li class="inline-flex items-center">
                            <a href="#" class="text-gray-500 hover:text-gray-900 font-medium">Home</a>
                        </li>
                        <li class="text-gray-300">/</li>
                        <li class="inline-flex items-center">
                            <a href="#" class="text-gray-500 hover:text-gray-900 font-medium">Administration</a>
                        </li>
                        <li class="text-gray-300">/</li>
                        <li>
                            <span class="text-gray-400">...</span> {{-- Ellipsis --}}
                        </li>
                        <li class="text-gray-300">/</li>
                        <li class="inline-flex items-center">
                            <a href="#" class="text-gray-500 hover:text-gray-900 font-medium">Logs</a>
                        </li>
                        <li class="text-gray-300">/</li>
                        <li aria-current="page">
                            <span class="text-coral-600 font-bold">Error #4042</span>
                        </li>
                    </ol>
                </nav>

            </div>
        </section>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        <textarea id="code-chevron">
<nav class="flex" aria-label="Breadcrumb">
    <ol class="inline-flex items-center space-x-1 md:space-x-2">
        <li class="inline-flex items-center">
            <a href="#" class="text-sm font-medium text-gray-500 hover:text-coral-600">Home</a>
        </li>
        <li>
            <svg class="w-3 h-3 text-gray-400 mx-1" ...>/</svg>
            <span class="ml-1 text-sm font-bold text-coral-600 md:ml-2">Current</span>
        </li>
    </ol>
</nav>
        </textarea>

        <textarea id="code-slash">
<nav class="flex" aria-label="Breadcrumb">
    <ol class="inline-flex items-center space-x-1 md:space-x-2 text-sm">
        <li><a href="#" class="text-gray-500 hover:text-gray-900">Home</a></li>
        <li class="text-gray-300">/</li>
        <li><span class="text-gray-900 font-bold">Current</span></li>
    </ol>
</nav>
        </textarea>

        <textarea id="code-pill">
<nav class="flex px-5 py-2 text-gray-700 border border-gray-200 rounded-full bg-white shadow-sm" aria-label="Breadcrumb">
    </nav>
        </textarea>
    </div>

</div>

{{-- UNIFIED TOAST SCRIPT --}}
<script>
    function copyCode(elementId) {
        const copyText = document.getElementById(elementId);
        let textToCopy = copyText ? copyText.value : elementId;

        navigator.clipboard.writeText(textToCopy).then(function() {
            const existingToast = document.getElementById('toast-notification');
            if(existingToast) existingToast.remove();

            const toast = document.createElement('div');
            toast.id = 'toast-notification';
            toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-box shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-100 ring-1 ring-gray-900/5';
            toast.style.borderLeftColor = '#FF6F61'; 

            toast.innerHTML = `
                <div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white bg-coral-500">
                    <svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                </div>
                <div>
                    <p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Copied!</p>
                    <p class="text-xs text-gray-500 font-mono mt-1.5">HTML Structure copied.</p>
                </div>
            `;
            document.body.appendChild(toast);

            requestAnimationFrame(() => {
                toast.classList.remove('translate-y-20');
            });

            setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
                setTimeout(() => toast.remove(), 500);
            }, 2500);
        });
    }
</script>
