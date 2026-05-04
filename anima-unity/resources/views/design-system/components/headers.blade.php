{{-- PAGE HEADERS & HERO SECTION --}}
<section id="headers" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <span class="font-serif font-black text-xs">H1</span>
                </span>
                Headers & Hero
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Komponen tipografi skala besar untuk judul halaman, modul, dan bagian konten.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">typography.headers</code>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {{-- 1. MODULE HERO (FULL WIDTH) --}}
        <div class="lg:col-span-2 bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-8 md:p-12 relative overflow-hidden">
                <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- COMPONENT --}}
                <div class="relative max-w-2xl mx-auto text-center space-y-6">
                    {{-- Badge --}}
                    <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 shadow-sm">
                        <span class="w-2 h-2 rounded-full bg-coral-500 animate-pulse"></span>
                        <span class="text-[10px] font-bold uppercase tracking-wider text-gray-600">Shelter Onboarding</span>
                    </div>

                    {{-- H1 --}}
                    <h1 class="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        Help Them Find a <br>
                        <span class="relative inline-block text-coral-600">
                            Forever Home
                            <svg class="absolute w-full h-3 -bottom-1 left-0 text-coral-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 15 100 5" stroke="currentColor" stroke-width="4" fill="none" /></svg>
                        </span>
                    </h1>

                    {{-- Lead --}}
                    <p class="text-lg text-gray-600 leading-relaxed md:px-10">
                        Kelola data hewan, verifikasi adopter, dan pantau status adopsi dalam satu dashboard yang terintegrasi.
                    </p>

                    {{-- Actions --}}
                    <div class="flex justify-center gap-4 pt-2">
                        <button class="px-6 py-2.5 bg-gray-900 text-white font-bold rounded-field shadow-lg shadow-gray-900/20 hover:bg-gray-800 transition-all transform hover:-translate-y-0.5">Get Started</button>
                        <button class="px-6 py-2.5 bg-white text-gray-700 font-bold rounded-field border border-gray-200 hover:bg-gray-50 transition-all">Documentation</button>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h4 class="font-bold text-gray-900 text-lg">Module Hero</h4>
                    <p class="text-xs text-gray-500 mt-1">Digunakan untuk Landing Page atau Welcome Screen aplikasi.</p>
                </div>
                <div class="flex gap-2">
                     <code class="text-[10px] text-gray-500 font-bold bg-gray-100 px-2 py-1 rounded">text-4xl/5xl</code>
                     <code class="text-[10px] text-gray-500 font-bold bg-gray-100 px-2 py-1 rounded">font-extrabold</code>
                     <button onclick="copyCode('code-hero-text')" class="text-xs font-bold text-coral-600 hover:underline px-2 py-1">Copy Code</button>
                </div>
            </div>
        </div>

        {{-- 2. SECTION HEADER (DASHBOARD STYLE) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-8 flex items-center justify-center relative min-h-[200px]">
                
                {{-- COMPONENT (Interactive) --}}
                <div x-data="{ editing: false, title: 'Shelter Settings' }" class="w-full bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    
                    <div class="flex items-center justify-between">
                        <div class="w-full mr-4">
                            <template x-if="!editing">
                                <div>
                                    <h2 class="text-xl font-bold text-gray-900 tracking-tight" x-text="title"></h2>
                                    <p class="text-xs text-gray-500 mt-1">Manage public profile & contact info.</p>
                                </div>
                            </template>
                            <template x-if="editing">
                                <div>
                                    <input x-model="title" type="text" class="w-full text-xl font-bold text-gray-900 border-b-2 border-coral-500 focus:outline-none p-0 bg-transparent placeholder-gray-300" placeholder="Enter title...">
                                    <p class="text-xs text-coral-500 mt-1 font-medium">Editing title...</p>
                                </div>
                            </template>
                        </div>

                        {{-- Actions --}}
                        <div class="flex shrink-0">
                            <template x-if="!editing">
                                <button @click="editing = true" class="text-sm font-bold text-gray-600 hover:text-coral-600 bg-gray-50 hover:bg-coral-50 px-4 py-2 rounded-field transition-colors border border-gray-200 hover:border-coral-200">
                                    Edit
                                </button>
                            </template>
                            <template x-if="editing">
                                <div class="flex gap-2">
                                    <button @click="editing = false" class="text-xs font-bold text-gray-500 hover:text-gray-700 px-3 py-2">Cancel</button>
                                    <button @click="editing = false" class="text-xs font-bold text-white bg-coral-600 hover:bg-coral-700 px-4 py-2 rounded-field shadow-sm transition-colors">Save</button>
                                </div>
                            </template>
                        </div>
                    </div>

                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Section Header</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">justify-between</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Header standar untuk dashboard. Judul di kiri, aksi di kanan. Klik tombol <strong>Edit</strong> di atas untuk melihat state perubahan.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-section-header')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. CARD / WIDGET HEADER --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-8 flex items-center justify-center relative min-h-[200px]">
                
                {{-- COMPONENT --}}
                <div class="w-full max-w-sm bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                        <h3 class="font-bold text-sm text-gray-900 flex items-center gap-2">
                            <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                            Statistics
                        </h3>
                        <button class="text-gray-400 hover:text-gray-600">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"/></svg>
                        </button>
                    </div>
                    <div class="p-4">
                        <div class="h-20 bg-gray-50 rounded border border-dashed border-gray-200 flex items-center justify-center text-xs text-gray-400">Content Body</div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Card Header</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">border-b</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Header ringkas untuk widget atau kartu. Menggunakan background <code>bg-gray-50/50</code> halus untuk membedakan dari konten.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-card-header')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- HERO CODE --}}
        <textarea id="code-hero-text">
<div class="text-center space-y-6 max-w-2xl mx-auto">
    <h1 class="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
        Title Here <br>
        <span class="text-coral-600 relative inline-block">
            Highlighted
            <svg class="absolute w-full h-3 -bottom-1 left-0 text-coral-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 15 100 5" stroke="currentColor" stroke-width="4" fill="none" /></svg>
        </span>
    </h1>
    <p class="text-lg text-gray-600 leading-relaxed">Lead paragraph text...</p>
</div>
        </textarea>

        {{-- SECTION HEADER CODE --}}
        <textarea id="code-section-header">
<div class="flex items-center justify-between">
    <div>
        <h2 class="text-xl font-bold text-gray-900 tracking-tight">Section Title</h2>
        <p class="text-xs text-gray-500 mt-1">Subtitle or description.</p>
    </div>
    <div class="flex gap-2">
        <button class="btn-secondary">Cancel</button>
        <button class="btn-primary">Save</button>
    </div>
</div>
        </textarea>

        {{-- CARD HEADER CODE --}}
        <textarea id="code-card-header">
<div class="rounded-xl border border-gray-200 overflow-hidden">
    <div class="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
        <h3 class="font-bold text-sm text-gray-900">Card Title</h3>
        <button class="text-gray-400">...</button>
    </div>
    <div class="p-4">
        </div>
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
