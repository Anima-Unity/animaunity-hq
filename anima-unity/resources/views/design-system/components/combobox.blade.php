{{-- COMBOBOX SECTION --}}
<section id="combobox" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </span>
                Combobox / Autocomplete
            </h3>
            <p class="text-sm text-gray-500 mt-1">Input dengan kemampuan pencarian dan seleksi data dinamis.</p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">forms.combobox</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {{-- 1. THE TRIGGER (Input Field) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="h-64 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- COMPONENT --}}
                <div class="w-full max-w-[240px]">
                    <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Select Breed</label>
                    <div class="relative group/input">
                        {{-- Search Icon --}}
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg class="w-5 h-5 text-gray-400 group-focus-within/input:text-coral-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                        </div>
                        
                        {{-- Input --}}
                        <input type="text" placeholder="Search..." class="w-full pl-10 pr-10 py-2.5 bg-white border border-gray-200 rounded-field focus:border-coral-500 focus:ring-1 focus:ring-coral-500 transition-all shadow-sm text-sm font-medium placeholder-gray-400 outline-none">
                        
                        {{-- Chevron --}}
                        <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">The Trigger</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">input-group</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Kombinasi input text standar dengan icon pencarian (kiri) dan chevron (kanan). Gunakan <code>rounded-field</code> untuk sudut yang halus.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-trigger')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Input Class
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. THE OPTIONS (Dropdown) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="h-64 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- COMPONENT --}}
                <div class="w-full max-w-[240px] relative">
                    {{-- Dummy Input to anchor the menu --}}
                    <div class="h-10 w-full border border-coral-500 ring-1 ring-coral-500 rounded-field bg-white mb-2 shadow-sm flex items-center px-4 text-sm font-bold text-gray-900">
                        Persian Cat
                    </div>

                    {{-- The Menu --}}
                    <div class="absolute top-full left-0 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-10">
                        <ul class="py-1 text-sm">
                            <li class="px-4 py-2 hover:bg-gray-50 cursor-pointer text-gray-700">Bengal</li>
                            {{-- Selected State --}}
                            <li class="px-4 py-2 bg-coral-50 text-coral-700 cursor-pointer flex justify-between items-center font-bold">
                                Persian
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                            </li>
                            <li class="px-4 py-2 hover:bg-gray-50 cursor-pointer text-gray-700">Siamese</li>
                            <li class="px-4 py-2 hover:bg-gray-50 cursor-pointer text-gray-700">Sphynx</li>
                        </ul>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Options Panel</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">absolute z-50</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Panel opsi melayang (floating). Gunakan background <code>bg-coral-50</code> dan teks <code>text-coral-700</code> untuk menandai item yang sedang aktif/dipilih.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-options')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Menu Structure
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. INTERACTIVE DEMO (Alpine Logic) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="h-64 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                
                {{-- LIVE COMPONENT --}}
                <div class="w-full max-w-[240px]" 
                     x-data="{ 
                        query: '', 
                        open: false, 
                        selected: null, 
                        items: ['Laravel', 'Vue.js', 'React', 'Tailwind', 'Alpine.js', 'Livewire'],
                        get filtered() {
                            return this.query === '' 
                                ? this.items 
                                : this.items.filter(i => i.toLowerCase().includes(this.query.toLowerCase()))
                        }
                     }">
                    
                    <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Live Filter</label>
                    <div class="relative">
                        <input type="text" 
                               x-model="query"
                               @focus="open = true"
                               @click.away="open = false"
                               placeholder="Pick a Framework..." 
                               class="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-field focus:border-coral-500 focus:ring-1 focus:ring-coral-500 transition-all shadow-sm text-sm font-medium outline-none">
                        
                        {{-- Status Icon --}}
                        <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <svg x-show="!open" class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                            <svg x-show="open" class="w-4 h-4 text-coral-500 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        </div>

                        {{-- Dropdown --}}
                        <div x-show="open" x-transition class="absolute top-full left-0 w-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-20 max-h-40 overflow-y-auto">
                            <ul class="py-1 text-sm">
                                <template x-for="item in filtered" :key="item">
                                    <li @click="selected = item; query = item; open = false" 
                                        class="px-4 py-2 hover:bg-gray-50 cursor-pointer text-gray-700 hover:text-coral-600 transition-colors"
                                        :class="{'bg-coral-50 font-bold text-coral-700': selected === item}">
                                        <span x-text="item"></span>
                                    </li>
                                </template>
                                <li x-show="filtered.length === 0" class="px-4 py-2 text-gray-400 italic">No results.</li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Logic (Alpine.js)</h4>
                        <code class="text-xs text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded">x-model</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Implementasi logika pencarian sederhana (Fuzzy Search) menggunakan <code>filter()</code> dan <code>includes()</code>. Klik input di atas untuk mencoba.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-logic')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-purple-600 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Logic Snippet
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- Trigger Code --}}
        <textarea id="code-trigger">
<div class="relative group">
    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        </div>
    <input type="text" class="w-full pl-10 pr-10 py-2.5 bg-white border border-gray-200 rounded-field focus:border-coral-500 focus:ring-1 focus:ring-coral-500 transition-all shadow-sm">
    <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
        </div>
</div>
        </textarea>

        {{-- Options Code --}}
        <textarea id="code-options">
<div class="absolute top-full w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
    <ul class="py-1">
        <li class="px-4 py-2 hover:bg-gray-50 cursor-pointer">Item 1</li>
        <li class="px-4 py-2 bg-coral-50 text-coral-700 font-bold cursor-pointer">Selected Item</li>
    </ul>
</div>
        </textarea>

        {{-- Logic Code --}}
        <textarea id="code-logic">
<div x-data="{ query: '', open: false, items: ['A','B'] }">
    <input x-model="query" @focus="open=true" @click.away="open=false">
    <div x-show="open">
        <template x-for="item in items.filter(i => i.toLowerCase().includes(query.toLowerCase()))">
            <li x-text="item" @click="query=item; open=false"></li>
        </template>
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
