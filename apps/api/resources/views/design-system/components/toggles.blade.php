{{-- TOGGLES SECTION --}}
<section id="toggles" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
                </span>
                Toggles & Switches
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Komponen untuk mengaktifkan/menonaktifkan fitur atau memilih opsi biner.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">forms.toggles</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {{-- 1. STANDARD SWITCH (Interactive) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[200px]">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                <div x-data="{ on: true }" class="flex flex-col items-center gap-4">
                    <button @click="on = !on" class="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2" :class="on ? 'bg-coral-500' : 'bg-gray-200'">
                        <span class="sr-only">Toggle</span>
                        <span aria-hidden="true" class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out" :class="on ? 'translate-x-5' : 'translate-x-0'"></span>
                    </button>
                    <span class="text-xs font-mono text-gray-500" x-text="on ? 'State: On' : 'State: Off'"></span>
                </div>
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Standard Switch</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">translate-x</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">Switch standar yang meniru perilaku native OS.</p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-switch')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

        {{-- 2. TOGGLE GROUP (Segmented) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[200px]">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                <div x-data="{ view: 'list' }" class="bg-gray-200/50 p-1 rounded-lg inline-flex">
                    <button @click="view = 'list'" :class="view === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'" class="p-2 rounded-md transition-all">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>
                    </button>
                    <button @click="view = 'grid'" :class="view === 'grid' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'" class="p-2 rounded-md transition-all">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                    </button>
                </div>
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Icon Group</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">segmented-control</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">Toggle eksklusif untuk memilih satu dari beberapa opsi layout.</p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-group')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

        {{-- 3. WITH ICON (State Indicator) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[200px]">
                <button x-data="{ on: false }" @click="on = !on" class="relative inline-flex h-8 w-14 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none" :class="on ? 'bg-gray-900' : 'bg-yellow-400'">
                    <span aria-hidden="true" class="pointer-events-none h-7 w-7 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out flex items-center justify-center" :class="on ? 'translate-x-6' : 'translate-x-0'">
                        <svg x-show="!on" class="h-4 w-4 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                        <svg x-show="on" class="h-4 w-4 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                    </span>
                </button>
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Icon Toggle</h4>
                        <code class="text-xs text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded">svg-inside</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">Menyertakan ikon di dalam knob untuk memberikan konteks visual (Dark/Light).</p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-icon-toggle')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-purple-600 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

        {{-- 4. SELECTION CARD (Radio-like) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[200px]">
                
                {{-- COMPONENT --}}
                <div x-data="{ selected: true }" 
                     @click="selected = !selected"
                     class="w-full max-w-[200px] cursor-pointer rounded-xl border-2 p-4 transition-all duration-200 flex items-center gap-3 relative overflow-hidden"
                     :class="selected ? 'border-coral-500 bg-white ring-2 ring-coral-100' : 'border-gray-200 bg-white hover:border-gray-300'">
                     
                     <div class="flex-1">
                        <span class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">Plan</span>
                        <span class="block font-bold text-gray-900">Premium</span>
                     </div>
                     
                     <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors"
                          :class="selected ? 'border-coral-500 bg-coral-500 text-white' : 'border-gray-300 text-transparent'">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                     </div>
                </div>

            </div>
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Selection Card</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">radio-card</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Toggle berbasis kartu untuk opsi yang lebih kompleks seperti pemilihan paket harga atau fitur.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-card-toggle')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

        {{-- 5. BILLING SWITCH (Text Inside) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[200px]">
                
                {{-- COMPONENT --}}
                <div x-data="{ annual: false }" class="relative bg-gray-200 rounded-full p-1 flex w-48 h-10 cursor-pointer" @click="annual = !annual">
                    <div class="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-sm transition-all duration-300 ease-out"
                         :class="annual ? 'left-[calc(50%+2px)]' : 'left-1'"></div>
                    
                    <div class="relative z-10 w-1/2 flex items-center justify-center text-xs font-bold transition-colors duration-300"
                         :class="!annual ? 'text-gray-900' : 'text-gray-500'">
                        Monthly
                    </div>
                    <div class="relative z-10 w-1/2 flex items-center justify-center text-xs font-bold transition-colors duration-300"
                         :class="annual ? 'text-gray-900' : 'text-gray-500'">
                        Yearly
                    </div>
                </div>

            </div>
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Billing Switch</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">sliding-pill</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Switch lebar dengan teks label di dalamnya. Populer digunakan untuk toggle Monthly/Yearly pricing.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-billing-toggle')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

        {{-- 6. SLIM SWITCH (Minimalist) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[200px]">
                
                {{-- COMPONENT --}}
                <div x-data="{ on: true }" class="flex items-center gap-3 cursor-pointer" @click="on = !on">
                    <div class="relative w-10 h-1 rounded-full transition-colors duration-300"
                         :class="on ? 'bg-coral-200' : 'bg-gray-300'">
                        <div class="absolute -top-2 w-5 h-5 rounded-full shadow-sm border transition-all duration-300 ease-bounce"
                             :class="on ? 'left-full -ml-2.5 bg-coral-500 border-coral-600' : 'left-0 -ml-2.5 bg-white border-gray-300'">
                        </div>
                    </div>
                    <span class="text-xs font-bold text-gray-600 select-none">Notify Me</span>
                </div>

            </div>
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Slim Switch</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">material-style</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Gaya minimalis dengan track tipis (h-1). Knob "duduk" di atas track, memberikan kesan lebih ringan.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-slim-toggle')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">Copy Component</button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- SWITCH CODE --}}
        <textarea id="code-switch">
<button x-data="{ on: false }" @click="on = !on" 
    :class="on ? 'bg-coral-500' : 'bg-gray-200'"
    class="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out">
    <span :class="on ? 'translate-x-5' : 'translate-x-0'" 
        class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
</button>
        </textarea>

        {{-- GROUP CODE --}}
        <textarea id="code-group">
<div class="bg-gray-100 p-1 rounded-lg inline-flex">
    <button class="p-2 bg-white rounded-md shadow-sm">Icon 1</button>
    <button class="p-2 text-gray-500 hover:text-gray-900">Icon 2</button>
</div>
        </textarea>

        {{-- ICON TOGGLE CODE --}}
        <textarea id="code-icon-toggle">
<button x-data="{ on: false }" @click="on = !on" class="relative inline-flex h-8 w-14 ...">
    <span class="pointer-events-none h-7 w-7 ... flex items-center justify-center">
        <svg x-show="!on">...</svg>
        <svg x-show="on">...</svg>
    </span>
</button>
        </textarea>

        {{-- CARD TOGGLE CODE --}}
        <textarea id="code-card-toggle">
<div x-data="{ selected: true }" @click="selected = !selected"
     class="cursor-pointer border-2 p-4 rounded-xl flex items-center gap-3 transition-all"
     :class="selected ? 'border-coral-500 bg-white' : 'border-gray-200'">
     <div class="flex-1 font-bold">Label</div>
     <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center"
          :class="selected ? 'bg-coral-500 border-coral-500 text-white' : 'border-gray-300'">
        ✓
     </div>
</div>
        </textarea>

        {{-- BILLING TOGGLE CODE --}}
        <textarea id="code-billing-toggle">
<div x-data="{ annual: false }" class="relative bg-gray-200 rounded-full p-1 flex w-48 h-10" @click="annual = !annual">
    <div class="absolute w-[calc(50%-4px)] bg-white rounded-full shadow-sm transition-all"
         :class="annual ? 'left-[calc(50%+2px)]' : 'left-1'"></div>
    <div class="z-10 w-1/2 text-center text-xs font-bold pt-2">Monthly</div>
    <div class="z-10 w-1/2 text-center text-xs font-bold pt-2">Yearly</div>
</div>
        </textarea>

        {{-- SLIM TOGGLE CODE --}}
        <textarea id="code-slim-toggle">
<div x-data="{ on: true }" class="flex items-center gap-3 cursor-pointer" @click="on = !on">
    <div class="relative w-10 h-1 rounded-full transition-colors" :class="on ? 'bg-coral-200' : 'bg-gray-300'">
        <div class="absolute -top-2 w-5 h-5 rounded-full shadow-sm border transition-all"
             :class="on ? 'left-full -ml-2.5 bg-coral-500' : 'left-0 -ml-2.5 bg-white'"></div>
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
