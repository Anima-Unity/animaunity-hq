{{-- DATA TABLES SECTION --}}
<section id="tables" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                    <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                </span>
                Data Tables
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Komponen penyajian data tabular dengan fitur sorting, filtering, dan seleksi.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.table</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {{-- 1. STANDARD TABLE (FULL WIDTH) --}}
        <div class="lg:col-span-2 bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 md:p-8">
                
                {{-- COMPONENT --}}
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    {{-- Toolbar --}}
                    <div class="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <h3 class="font-bold text-gray-900">Recent Animals</h3>
                        <div class="flex gap-2 w-full sm:w-auto">
                            <input type="text" placeholder="Search..." class="w-full sm:w-48 pl-3 pr-3 py-1.5 text-sm border-gray-200 rounded-md focus:border-coral-500 focus:ring-coral-500">
                            <button class="px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-md hover:bg-gray-800">Filter</button>
                        </div>
                    </div>

                    {{-- Table --}}
                    <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-gray-50/50 text-gray-400 text-[10px] font-bold uppercase tracking-wider border-b border-gray-100">
                                    <th class="px-6 py-3">Animal</th>
                                    <th class="px-6 py-3">Category</th>
                                    <th class="px-6 py-3">Status</th>
                                    <th class="px-6 py-3 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-50 text-sm">
                                {{-- Row 1 --}}
                                <tr class="group hover:bg-coral-50/20 transition-colors">
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <img src="https://placecats.com/neo/100/100" class="w-10 h-10 rounded-lg object-cover ring-1 ring-gray-900/5 group-hover:scale-105 transition-transform">
                                            <div>
                                                <p class="font-bold text-gray-900">Mochi</p>
                                                <p class="text-[10px] text-gray-500">Persian</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-gray-600">Cat</td>
                                    <td class="px-6 py-4">
                                        <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-pastel-lime-50 text-pastel-lime-700 ring-1 ring-pastel-lime-500/20">
                                            <span class="w-1.5 h-1.5 rounded-full bg-pastel-lime-500"></span> Ready
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 text-right">
                                        <button class="text-gray-400 hover:text-coral-600 font-bold text-xs transition-colors">Edit</button>
                                    </td>
                                </tr>
                                {{-- Row 2 --}}
                                <tr class="group hover:bg-coral-50/20 transition-colors">
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-[8px] font-bold text-gray-400">NO IMG</div>
                                            <div>
                                                <p class="font-bold text-gray-900">Bruno</p>
                                                <p class="text-[10px] text-gray-500">Beagle</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-gray-600">Dog</td>
                                    <td class="px-6 py-4">
                                        <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-pastel-yellow-50 text-pastel-yellow-700 ring-1 ring-pastel-yellow-500/20">
                                            <span class="w-1.5 h-1.5 rounded-full bg-pastel-yellow-500"></span> Check-up
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 text-right">
                                        <button class="text-gray-400 hover:text-coral-600 font-bold text-xs transition-colors">Edit</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    {{-- Pagination Footer --}}
                    <div class="px-6 py-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
                        <span class="text-[10px] text-gray-500">Showing 1-2 of 45</span>
                        <div class="flex gap-2">
                            <button class="w-6 h-6 flex items-center justify-center rounded bg-white border border-gray-200 text-gray-400 hover:text-gray-600"><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg></button>
                            <button class="w-6 h-6 flex items-center justify-center rounded bg-white border border-gray-200 text-gray-400 hover:text-gray-600"><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg></button>
                        </div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Standard Table</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">w-full border-collapse</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Tabel standar untuk menampilkan data entitas. Gunakan <code>overflow-x-auto</code> pada container agar responsif di mobile. Header menggunakan font kecil dan uppercase untuk hierarki visual yang jelas.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-standard-table')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Structure
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. SELECTION LOGIC (Interactive) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden" 
                     x-data="{ 
                        selected: [], 
                        all: false,
                        items: [1, 2, 3],
                        toggleAll() {
                            this.all = !this.all;
                            this.selected = this.all ? [...this.items] : [];
                        },
                        toggleOne(id) {
                            if (this.selected.includes(id)) {
                                this.selected = this.selected.filter(i => i !== id);
                                this.all = false;
                            } else {
                                this.selected.push(id);
                                if(this.selected.length === this.items.length) this.all = true;
                            }
                        }
                     }">
                    
                    {{-- Bulk Actions Bar (Conditional) --}}
                    <div x-show="selected.length > 0" x-transition class="bg-coral-50 px-4 py-2 border-b border-coral-100 flex justify-between items-center text-xs">
                        <span class="font-bold text-coral-700" x-text="selected.length + ' selected'"></span>
                        <button class="text-coral-600 hover:text-coral-800 font-bold">Delete All</button>
                    </div>

                    <table class="w-full text-left">
                        <thead>
                            <tr class="bg-gray-50 border-b border-gray-100 text-xs text-gray-500">
                                <th class="p-3 w-10">
                                    <input type="checkbox" @click="toggleAll()" :checked="all" class="rounded border-gray-300 text-coral-600 focus:ring-coral-500">
                                </th>
                                <th class="p-3">Item Name</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-50 text-sm">
                            <template x-for="id in items" :key="id">
                                <tr :class="selected.includes(id) ? 'bg-coral-50/20' : ''">
                                    <td class="p-3">
                                        <input type="checkbox" @click="toggleOne(id)" :checked="selected.includes(id)" class="rounded border-gray-300 text-coral-600 focus:ring-coral-500">
                                    </td>
                                    <td class="p-3 text-gray-700 font-medium">Row Data <span x-text="id"></span></td>
                                </tr>
                            </template>
                        </tbody>
                    </table>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Selection Logic</h4>
                        <code class="text-xs text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded">Alpine x-model</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Demo interaktif untuk "Select All". Bar aksi massal (Bulk Actions) muncul otomatis saat ada item yang dipilih. Klik checkbox di atas untuk mencoba.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-selection-table')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-purple-600 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Logic
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. DENSE / STRIPED (Compact) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden text-xs">
                    <div class="px-4 py-2 border-b border-gray-100 bg-gray-50 font-bold text-gray-700">Audit Logs</div>
                    <table class="w-full text-left">
                        <tbody class="divide-y divide-gray-100">
                            @for($i=1; $i<=4; $i++)
                            <tr class="{{ $i % 2 == 0 ? 'bg-gray-50/50' : '' }}">
                                <td class="px-4 py-2 font-mono text-gray-500">10:4{{ $i }} AM</td>
                                <td class="px-4 py-2 text-gray-900">User logged in</td>
                                <td class="px-4 py-2 text-right text-gray-400">ID: {{ 100+$i }}</td>
                            </tr>
                            @endfor
                        </tbody>
                    </table>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Dense / Striped</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">py-2 text-xs</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Varian padat (dense) untuk log sistem atau data sekunder. Menggunakan striping (belang-belang) untuk mempermudah pembacaan baris yang rapat.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-dense-table')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Structure
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- Standard Table Code --}}
        <textarea id="code-standard-table">
<div class="rounded-xl shadow-sm border border-gray-200 overflow-hidden">
    <div class="p-4 border-b border-gray-100 flex justify-between">
        <h3>Title</h3>
        </div>
    
    <div class="overflow-x-auto">
        <table class="w-full text-left">
            <thead>
                <tr class="bg-gray-50 text-gray-500 uppercase text-xs">
                    <th class="px-6 py-3">Header</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
                <tr class="hover:bg-coral-50/20">
                    <td class="px-6 py-4">Data</td>
                </tr>
            </tbody>
        </table>
    </div>
</div>
        </textarea>

        {{-- Selection Code --}}
        <textarea id="code-selection-table">
<div x-data="{ selected: [], all: false }">
    <div x-show="selected.length > 0" class="bg-coral-50 p-2">
        <span x-text="selected.length + ' selected'"></span>
    </div>

    <table>
        <thead>
            <tr>
                <th><input type="checkbox" @click="toggleAll()"></th>
            </tr>
        </thead>
        <tbody>
            <tr :class="selected.includes(id) ? 'bg-coral-50' : ''">
                <td><input type="checkbox" @click="toggleOne(id)"></td>
            </tr>
        </tbody>
    </table>
</div>
        </textarea>

        {{-- Dense Code --}}
        <textarea id="code-dense-table">
<table class="w-full text-xs">
    <tbody class="divide-y divide-gray-100">
        <tr class="even:bg-gray-50">
            <td class="px-4 py-2">Compact Data</td>
        </tr>
    </tbody>
</table>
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
