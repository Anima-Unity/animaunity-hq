<div class="min-h-screen bg-gray-50/50 pb-20">
    
    {{-- HEADER --}}
    <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    {{-- Icon: View Boards/Wireframe --}}
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>
                </div>
                <div>
                    <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                        Elements: <span class="text-coral-600">Skeletons</span>
                    </h1>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">Loading placeholders to reduce cognitive load.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {{-- 1. ATOMIC SHAPES (Primitives) --}}
        <section id="primitives">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-coral-500 shadow-sm ring-2 ring-white"></span>
                        Atomic Shapes
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Bentuk dasar (Primitives) untuk membangun struktur loading yang kompleks.
                    </p>
                </div>
                <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">animate-pulse</code>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

                {{-- Circle (Avatar) --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-all">
                    <div class="h-40 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative">
                        {{-- The Skeleton --}}
                        <div class="w-16 h-16 bg-gray-200 rounded-full animate-pulse"></div>
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Circle (Avatar)</h4>
                        <p class="text-xs text-gray-500 mb-4">Untuk profil user atau ikon kategori.</p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-circle')" class="w-full py-2 border border-gray-200 rounded-lg text-[10px] font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 transition-all">Copy Class</button>
                        </div>
                    </div>
                </div>

                {{-- Rectangle (Thumbnail) --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-all">
                    <div class="h-40 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative">
                        {{-- The Skeleton --}}
                        <div class="w-32 h-20 bg-gray-200 rounded-xl animate-pulse"></div>
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Rectangle (Media)</h4>
                        <p class="text-xs text-gray-500 mb-4">Untuk gambar hewan, banner, atau card cover.</p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-rect')" class="w-full py-2 border border-gray-200 rounded-lg text-[10px] font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 transition-all">Copy Class</button>
                        </div>
                    </div>
                </div>

                {{-- Pill (Badge/Button) --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-all">
                    <div class="h-40 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative">
                        {{-- The Skeleton --}}
                        <div class="w-24 h-8 bg-gray-200 rounded-full animate-pulse"></div>
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Pill (Action)</h4>
                        <p class="text-xs text-gray-500 mb-4">Untuk tombol aksi, badge status, atau tag.</p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-pill')" class="w-full py-2 border border-gray-200 rounded-lg text-[10px] font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 transition-all">Copy Class</button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {{-- 2. TEXT SIMULATION (Typography) --}}
        <section id="typography">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-blue-500 shadow-sm ring-2 ring-white"></span>
                        Text Simulation
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Meniru alur paragraf dengan lebar baris yang bervariasi agar terlihat organik.
                    </p>
                </div>
            </div>

            <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col md:flex-row">
                
                {{-- Preview --}}
                <div class="w-full md:w-1/2 p-8 border-b md:border-b-0 md:border-r border-gray-100 flex items-center justify-center">
                    <div class="w-full max-w-sm space-y-4 animate-pulse">
                        {{-- Heading --}}
                        <div class="h-6 bg-gray-300 rounded w-3/4"></div>
                        
                        {{-- Body Paragraph --}}
                        <div class="space-y-2">
                            <div class="h-3 bg-gray-200 rounded w-full"></div>
                            <div class="h-3 bg-gray-200 rounded w-5/6"></div>
                            <div class="h-3 bg-gray-200 rounded w-4/6"></div>
                        </div>

                        {{-- Meta --}}
                        <div class="flex gap-2 pt-2">
                            <div class="h-3 bg-gray-200 rounded w-16"></div>
                            <div class="h-3 bg-gray-200 rounded w-12"></div>
                        </div>
                    </div>
                </div>

                {{-- Code / Specs --}}
                <div class="w-full md:w-1/2 p-8 flex flex-col justify-center">
                    <h4 class="font-bold text-gray-900 mb-4">Implementation Guide</h4>
                    <ul class="space-y-3 text-sm text-gray-600 mb-6">
                        <li class="flex items-center gap-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-coral-500"></span>
                            Gunakan <code>w-3/4</code>, <code>w-5/6</code>, dll untuk variasi lebar.
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-coral-500"></span>
                            Gunakan <code>bg-gray-300</code> untuk Heading (lebih gelap).
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-coral-500"></span>
                            Gunakan <code>bg-gray-200</code> untuk Body text (lebih terang).
                        </li>
                    </ul>
                    <button onclick="copyCode('code-text')" class="w-full py-3 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Pattern
                    </button>
                </div>

            </div>
        </section>

        {{-- 3. COMPLEX COMPONENT (Interactive Toggle) --}}
        <section id="complex">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-pink-500 shadow-sm ring-2 ring-white"></span>
                        Card Composition
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Contoh penerapan pada "Pet Card". Klik tombol untuk melihat transisi dari Skeleton ke Konten.
                    </p>
                </div>
            </div>

            {{-- Interactive Demo --}}
            <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden" x-data="{ loading: true }">
                
                {{-- Toolbar --}}
                <div class="bg-gray-50 border-b border-gray-100 p-4 flex justify-between items-center">
                    <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Live Preview</span>
                    <button @click="loading = !loading" class="px-4 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-bold text-gray-700 hover:text-coral-600 hover:border-coral-300 transition-colors shadow-sm flex items-center gap-2">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                        Toggle Loading: <span x-text="loading ? 'ON' : 'OFF'" class="w-6"></span>
                    </button>
                </div>

                <div class="p-8 flex justify-center bg-gray-50/50">
                    
                    {{-- THE CARD --}}
                    <div class="w-full max-w-xs bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        
                        {{-- SKELETON STATE --}}
                        <div x-show="loading" class="animate-pulse">
                            {{-- Image Placeholder --}}
                            <div class="h-48 bg-gray-200 w-full"></div>
                            
                            <div class="p-5 space-y-4">
                                {{-- Title & Meta --}}
                                <div class="space-y-2">
                                    <div class="h-6 bg-gray-200 rounded w-3/4"></div>
                                    <div class="h-3 bg-gray-100 rounded w-1/2"></div>
                                </div>
                                
                                {{-- Badges --}}
                                <div class="flex gap-2">
                                    <div class="h-5 bg-gray-100 rounded w-16"></div>
                                    <div class="h-5 bg-gray-100 rounded w-16"></div>
                                </div>

                                {{-- Button --}}
                                <div class="pt-2">
                                    <div class="h-10 bg-gray-200 rounded-full w-full"></div>
                                </div>
                            </div>
                        </div>

                        {{-- ACTUAL CONTENT STATE --}}
                        <div x-show="!loading" style="display: none;">
                            {{-- Image --}}
                            <div class="h-48 bg-orange-50 relative overflow-hidden group">
                                <img src="https://placecats.com/neo/400/400" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                                <div class="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[10px] font-bold text-gray-700 shadow-sm">
                                    1.2 km away
                                </div>
                            </div>
                            
                            <div class="p-5 space-y-4">
                                {{-- Title & Meta --}}
                                <div>
                                    <h3 class="text-lg font-bold text-gray-900 leading-tight">Oyen The Cat</h3>
                                    <p class="text-xs text-gray-500 mt-1">Male • 2 Years Old</p>
                                </div>
                                
                                {{-- Badges --}}
                                <div class="flex gap-2">
                                    <span class="px-2 py-0.5 bg-pastel-lime-50 text-pastel-lime-700 text-[10px] font-bold rounded border border-pastel-lime-100">Healthy</span>
                                    <span class="px-2 py-0.5 bg-pastel-blue-50 text-pastel-blue-700 text-[10px] font-bold rounded border border-pastel-blue-100">Vaccinated</span>
                                </div>

                                {{-- Button --}}
                                <div class="pt-2">
                                    <button class="w-full py-2.5 bg-coral-500 hover:bg-coral-600 text-white text-sm font-bold rounded-full shadow-lg shadow-coral-500/30 transition-all">
                                        Adopt Me
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {{-- Code Snippet for Card Skeleton --}}
                <div class="bg-gray-900 p-6 border-t border-gray-800">
                    <div class="flex justify-between items-center mb-2">
                        <span class="text-xs font-bold text-gray-500 uppercase tracking-wider">Skeleton Code</span>
                        <button onclick="copyCode('code-card')" class="text-xs text-coral-400 hover:text-white transition-colors">Copy</button>
                    </div>
                    <pre class="font-mono text-[10px] text-gray-400 leading-relaxed overflow-x-auto">
&lt;div class="animate-pulse"&gt;
  &lt;div class="h-48 bg-gray-200 w-full"&gt;&lt;/div&gt; {{-- Image --}}
  &lt;div class="p-5 space-y-4"&gt;
    &lt;div class="space-y-2"&gt;
      &lt;div class="h-6 bg-gray-200 rounded w-3/4"&gt;&lt;/div&gt; {{-- Title --}}
      &lt;div class="h-3 bg-gray-100 rounded w-1/2"&gt;&lt;/div&gt; {{-- Meta --}}
    &lt;/div&gt;
    &lt;div class="h-10 bg-gray-200 rounded-full w-full"&gt;&lt;/div&gt; {{-- Button --}}
  &lt;/div&gt;
&lt;/div&gt;</pre>
                </div>

            </div>
        </section>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        <textarea id="code-circle">w-16 h-16 bg-gray-200 rounded-full animate-pulse</textarea>
        <textarea id="code-rect">w-32 h-20 bg-gray-200 rounded-xl animate-pulse</textarea>
        <textarea id="code-pill">w-24 h-8 bg-gray-200 rounded-full animate-pulse</textarea>
        <textarea id="code-text">
<div class="space-y-2 animate-pulse">
    <div class="h-3 bg-gray-200 rounded w-full"></div>
    <div class="h-3 bg-gray-200 rounded w-5/6"></div>
    <div class="h-3 bg-gray-200 rounded w-4/6"></div>
</div>
        </textarea>
        <textarea id="code-card">
<div class="animate-pulse">
  <div class="h-48 bg-gray-200 w-full rounded-t-2xl"></div>
  <div class="p-5 space-y-4">
    <div class="h-6 bg-gray-200 rounded w-3/4"></div>
    <div class="h-10 bg-gray-200 rounded-full w-full"></div>
  </div>
</div>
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
                    <p class="text-xs text-gray-500 font-mono mt-1.5">Skeleton code copied.</p>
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
