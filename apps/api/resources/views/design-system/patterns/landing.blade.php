{{-- LANDING PAGE PATTERNS SECTION --}}
<section id="landing" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </span>
                Landing Page Patterns
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Komponen pemasaran untuk halaman publik (Marketing Site).
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">layouts.marketing</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {{-- 1. HERO SECTION (FULL WIDTH PREVIEW) --}}
        <div class="lg:col-span-2 bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="relative bg-white overflow-hidden">
                {{-- Background Blob --}}
                <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none opacity-30">
                    <div class="absolute top-10 left-10 w-72 h-72 bg-pastel-blue-100 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
                    <div class="absolute top-10 right-10 w-72 h-72 bg-pastel-pink-100 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
                </div>

                <div class="relative px-6 py-16 sm:px-12 sm:py-24 text-center">
                    <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-coral-600 text-[10px] font-bold uppercase tracking-wider mb-6 shadow-sm">
                        <span class="w-2 h-2 rounded-full bg-coral-500 animate-pulse"></span>
                        New Platform V2.0
                    </span>
                    
                    <h1 class="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
                        Manage your shelter <br class="hidden md:block" />
                        with <span class="text-coral-600 relative whitespace-nowrap">
                            Confidence.
                            <svg class="absolute w-full h-3 -bottom-1 left-0 text-coral-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" stroke-width="3" fill="none" /></svg>
                        </span>
                    </h1>
                    
                    <p class="text-lg text-gray-500 leading-relaxed mb-8 max-w-2xl mx-auto">
                        The all-in-one platform for animal welfare. Track medical records, manage adoptions, and verify applicants in one secure place.
                    </p>
                    
                    <div class="flex justify-center gap-4">
                        <button class="px-6 py-3 bg-coral-500 hover:bg-coral-600 text-white font-bold rounded-field shadow-xl shadow-coral-500/20 transition-transform hover:-translate-y-0.5">
                            Get Started
                        </button>
                        <button class="px-6 py-3 bg-white border border-gray-200 text-gray-700 font-bold rounded-field hover:bg-gray-50 transition-colors">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 border-t border-gray-100 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Hero Header</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">text-center</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Elemen terpenting. Gunakan tipografi besar (<code>text-5xl+</code>), whitespace yang luas (<code>py-24</code>), dan CTA yang kontras.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-hero')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. FEATURE GRID --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-8 flex items-center justify-center relative min-h-[300px]">
                
                {{-- COMPONENT --}}
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                    {{-- Feature 1 --}}
                    <div class="bg-white p-6 rounded-xl shadow-sm ring-1 ring-gray-900/5 hover:-translate-y-1 transition-transform cursor-default">
                        <div class="w-10 h-10 rounded-lg bg-pastel-blue-50 text-pastel-blue-600 flex items-center justify-center mb-4">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        </div>
                        <h4 class="font-bold text-gray-900 mb-2 text-sm">Verified Adopters</h4>
                        <p class="text-xs text-gray-500 leading-relaxed">Automated background checks to ensure safe homes for every pet.</p>
                    </div>

                    {{-- Feature 2 --}}
                    <div class="bg-white p-6 rounded-xl shadow-sm ring-1 ring-gray-900/5 hover:-translate-y-1 transition-transform cursor-default">
                        <div class="w-10 h-10 rounded-lg bg-pastel-lime-50 text-pastel-lime-600 flex items-center justify-center mb-4">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>
                        </div>
                        <h4 class="font-bold text-gray-900 mb-2 text-sm">Medical Records</h4>
                        <p class="text-xs text-gray-500 leading-relaxed">Keep detailed history of vaccinations and treatments securely.</p>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Feature Grid</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">grid-cols-3</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Menampilkan poin-poin fitur dalam format grid kartu. Gunakan ikon berwarna pastel untuk visual yang ramah.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-features')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. SOCIAL PROOF (Trust) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-8 flex items-center justify-center relative min-h-[300px]">
                
                {{-- COMPONENT --}}
                <div class="text-center">
                    <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Trusted by 500+ Shelters</p>
                    
                    {{-- Avatars --}}
                    <div class="flex justify-center -space-x-3 mb-4">
                        <img class="w-10 h-10 rounded-full border-2 border-white" src="https://placecats.com/neo/100/100">
                        <img class="w-10 h-10 rounded-full border-2 border-white" src="https://placecats.com/poppy/100/100">
                        <img class="w-10 h-10 rounded-full border-2 border-white" src="https://placecats.com/millie/100/100">
                        <div class="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500">+400</div>
                    </div>

                    {{-- Rating --}}
                    <div class="inline-flex items-center gap-1 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
                        <span class="text-yellow-400 text-sm">★★★★★</span>
                        <span class="text-xs font-bold text-gray-700">4.9/5 Rating</span>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Social Proof</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">-space-x</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Elemen kepercayaan yang wajib ada di bawah Hero. Gunakan avatar bertumpuk (<code>-space-x</code>) untuk menunjukkan komunitas yang aktif.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-proof')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- Hero Code --}}
        <textarea id="code-hero">
<div class="relative bg-white pt-20 pb-32 text-center">
    <div class="max-w-4xl mx-auto px-6">
        <span class="badge mb-6">New Version</span>
        <h1 class="text-5xl font-extrabold mb-6">Title Here</h1>
        <p class="text-xl text-gray-500 mb-10">Lead text...</p>
        <div class="flex justify-center gap-4">
            <button class="btn-primary">Get Started</button>
            <button class="btn-secondary">Learn More</button>
        </div>
    </div>
</div>
        </textarea>

        {{-- Features Code --}}
        <textarea id="code-features">
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div class="p-6 bg-white rounded-xl shadow-sm hover:-translate-y-1 transition-transform">
        <div class="icon-bg mb-4">...</div>
        <h3 class="font-bold text-lg mb-2">Feature</h3>
        <p class="text-gray-500">Description...</p>
    </div>
</div>
        </textarea>

        {{-- Proof Code --}}
        <textarea id="code-proof">
<div class="text-center">
    <p class="uppercase text-gray-400 text-xs font-bold mb-4">Trusted By</p>
    <div class="flex justify-center -space-x-2">
        <img class="w-10 h-10 rounded-full border-2 border-white" src="...">
        <img class="w-10 h-10 rounded-full border-2 border-white" src="...">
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
