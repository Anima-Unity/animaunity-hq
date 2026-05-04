{{-- FORM SECTIONS SECTION --}}
<section id="sections" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center shadow-md">
                    <span class="font-mono text-sm">1.</span>
                </span>
                Form Cards
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Container terstruktur untuk mengelompokkan input form yang kompleks.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.cards</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {{-- 1. NUMBERED STEP CARD --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-xl shadow-sm border border-gray-200">
                    {{-- Header --}}
                    <div class="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
                        <span class="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-900 text-white text-sm font-bold shadow-md shadow-gray-900/20">1</span>
                        <h3 class="font-bold text-gray-900 text-sm">Identity Info</h3>
                    </div>
                    {{-- Body --}}
                    <div class="p-5 space-y-3">
                        <div class="h-9 bg-gray-50 rounded border border-gray-200 w-full animate-pulse"></div>
                        <div class="h-20 bg-gray-50 rounded border border-gray-200 w-full animate-pulse"></div>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Numbered Step</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">bg-gray-900 badge</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Digunakan untuk wizard atau proses multi-langkah (misal: Registrasi Shelter). Badge nomor memberikan konteks urutan yang jelas.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-step-card')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. SETTINGS CARD (Toggle Header) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-xl shadow-sm border border-gray-200" x-data="{ enabled: true }">
                    {{-- Header with Toggle --}}
                    <div class="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
                        <div>
                            <h3 class="font-bold text-gray-900 text-sm">Notifications</h3>
                            <p class="text-[10px] text-gray-500">Email alerts</p>
                        </div>
                        {{-- Toggle Switch --}}
                        <button @click="enabled = !enabled" 
                            class="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none"
                            :class="enabled ? 'bg-coral-500' : 'bg-gray-200'">
                            <span class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
                                :class="enabled ? 'translate-x-5' : 'translate-x-0'"></span>
                        </button>
                    </div>
                    {{-- Body --}}
                    <div class="p-5 space-y-3" :class="enabled ? '' : 'opacity-50 pointer-events-none'">
                        <div class="flex items-center gap-2">
                            <div class="w-4 h-4 border border-gray-300 rounded bg-coral-500 border-coral-500 flex items-center justify-center"><svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg></div>
                            <span class="text-xs font-bold text-gray-700">Weekly Digest</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="w-4 h-4 border border-gray-300 rounded"></div>
                            <span class="text-xs text-gray-500">New Adoptions</span>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Settings Card</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">flex justify-between</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Header yang memuat kontrol (Toggle/Button) di sebelah kanan. Cocok untuk halaman preferensi pengguna.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-settings-card')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. INTERACTIVE FORM (Demo) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-xl shadow-sm border border-gray-200" x-data="{ name: 'Mochi' }">
                    <div class="px-5 py-4 border-b border-gray-100">
                        <h3 class="font-bold text-gray-900 text-sm">Live Preview</h3>
                    </div>
                    <div class="p-5 space-y-4">
                        <div>
                            <label class="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Pet Name</label>
                            <input type="text" x-model="name" class="w-full text-sm border-gray-200 rounded-md focus:border-coral-500 focus:ring-coral-500">
                        </div>
                        <div class="p-3 bg-gray-50 rounded border border-gray-100 flex gap-3 items-center">
                            <div class="w-8 h-8 rounded-full bg-gray-200 overflow-hidden shrink-0">
                                <img src="https://placecats.com/neo/100/100" class="w-full h-full object-cover">
                            </div>
                            <div>
                                <p class="text-xs font-bold text-gray-900">Previewing:</p>
                                <p class="text-xs text-coral-600 font-bold" x-text="name"></p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Interactive Form</h4>
                        <code class="text-xs text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded">x-model</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Contoh implementasi binding data real-time menggunakan Alpine.js. Ketik pada input di atas untuk melihat perubahan pada kartu preview.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-interactive-form')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-purple-600 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Logic
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- STEP CARD CODE --}}
        <textarea id="code-step-card">
<div class="bg-white rounded-xl shadow-sm border border-gray-200">
    <div class="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
        <span class="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-900 text-white text-sm font-bold shadow-md">1</span>
        <h3 class="font-bold text-gray-900 text-lg">Title</h3>
    </div>
    <div class="p-6 space-y-6">
        </div>
</div>
        </textarea>

        {{-- SETTINGS CARD CODE --}}
        <textarea id="code-settings-card">
<div class="bg-white rounded-xl shadow-sm border border-gray-200">
    <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <div>
            <h3 class="font-bold text-gray-900 text-lg">Settings</h3>
            <p class="text-sm text-gray-500">Description</p>
        </div>
        <button class="btn-secondary">Action</button>
    </div>
    <div class="p-6">
        </div>
</div>
        </textarea>

        {{-- INTERACTIVE FORM CODE --}}
        <textarea id="code-interactive-form">
<div x-data="{ name: '' }" class="space-y-4">
    <input type="text" x-model="name" class="input-field">
    <p>Preview: <span x-text="name"></span></p>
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
