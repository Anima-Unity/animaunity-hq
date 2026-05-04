<div class="min-h-screen bg-gray-50/50 pb-20">
    
    {{-- HEADER (Consistent Glassmorphism) --}}
    <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    {{-- Icon: Merge/Group --}}
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
                </div>
                <div>
                    <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                        Elements: <span class="text-coral-600">Input Groups</span>
                    </h1>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">Merged inputs, addons, and integrated actions.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {{-- 1. ADD-ONS & CONTEXT (Visual Cards) --}}
        <section id="addons">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-coral-500 shadow-sm ring-2 ring-white"></span>
                        Contextual Add-ons
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Elemen statis (teks/icon) yang menyatu dengan input untuk memberikan konteks data.
                    </p>
                </div>
                <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">rounded-l-none / rounded-r-none</code>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {{-- CARD 1: Currency (Donation) --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    {{-- Preview Area --}}
                    <div class="h-48 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 16px 16px;"></div>
                        
                        <div class="w-full max-w-sm">
                            <label class="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Donation Amount</label>
                            <div class="flex rounded-xl shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-coral-500 bg-white overflow-hidden transition-all">
                                <span class="flex select-none items-center pl-4 pr-3 text-gray-500 bg-gray-50 border-r border-gray-100 font-bold text-sm">Rp</span>
                                <input type="number" class="block flex-1 border-0 bg-transparent py-3 pl-3 text-gray-900 placeholder:text-gray-300 focus:ring-0 sm:text-lg font-bold" placeholder="50.000">
                                <span class="flex select-none items-center pr-4 pl-3 text-gray-400 text-xs font-medium">IDR</span>
                            </div>
                        </div>
                    </div>
                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">Currency Input</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Digunakan pada halaman <strong>PawHelp (Donasi)</strong>. Menggunakan <code>flex container</code> dengan border/ring pada parent div agar focus state membungkus seluruh grup.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-currency')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

                {{-- CARD 2: URL / Profile --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    {{-- Preview Area --}}
                    <div class="h-48 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 16px 16px;"></div>
                        
                        <div class="w-full max-w-sm">
                            <label class="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Custom Profile URL</label>
                            <div class="flex rounded-xl shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-coral-500 bg-white overflow-hidden transition-all">
                                <span class="flex select-none items-center pl-4 pr-1 text-gray-400 bg-gray-50 border-r border-gray-100 text-sm">animaunity.id/</span>
                                <input type="text" class="block flex-1 border-0 bg-transparent py-3 pl-3 text-gray-900 placeholder:text-gray-300 focus:ring-0 sm:text-sm font-medium" placeholder="username">
                            </div>
                        </div>
                    </div>
                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">URL Slug</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Untuk pengaturan profil shelter atau user. Add-on teks memberikan konteks domain yang jelas.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-url')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {{-- 2. INTEGRATED ACTIONS (Merged Buttons) --}}
        <section id="actions">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-blue-500 shadow-sm ring-2 ring-white"></span>
                        Action Groups
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Penggabungan Input + Button menjadi satu komponen utuh (Seamless).
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {{-- CARD 3: Search Bar --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    {{-- Preview Area --}}
                    <div class="h-48 bg-white border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000); background-size: 20px 20px; background-position: 0 0, 10px 10px;"></div>
                        
                        <div class="relative flex rounded-xl shadow-lg w-full max-w-sm transform group-hover:-translate-y-1 transition-transform duration-300">
                            <div class="relative flex-grow focus-within:z-10">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                                </div>
                                <input type="text" class="block w-full rounded-l-xl border-gray-300 pl-10 py-3.5 text-sm focus:border-coral-500 focus:ring-coral-500 shadow-sm" placeholder="Find animals nearby...">
                            </div>
                            <button type="button" class="relative -ml-px inline-flex items-center gap-x-1.5 rounded-r-xl px-6 py-2 text-sm font-bold text-white bg-coral-500 hover:bg-coral-600 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2 transition-colors shadow-sm">
                                Search
                            </button>
                        </div>
                    </div>
                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">Merged Search</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Gunakan <code>-ml-px</code> pada tombol agar border menyatu sempurna dengan input tanpa garis ganda.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-search')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

                {{-- CARD 4: Copy Link / Newsletter --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    {{-- Preview Area --}}
                    <div class="h-48 bg-white border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000); background-size: 20px 20px; background-position: 0 0, 10px 10px;"></div>
                        
                        <div class="flex rounded-xl shadow-lg w-full max-w-sm transform group-hover:-translate-y-1 transition-transform duration-300">
                            <input type="text" value="https://anima.id/share/8823" readonly class="block w-full rounded-l-xl border-gray-300 py-3.5 px-4 text-sm text-gray-500 bg-gray-50 focus:border-coral-500 focus:ring-coral-500">
                            <button type="button" class="relative -ml-px inline-flex items-center gap-x-1.5 rounded-r-xl px-5 py-2 text-sm font-bold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-coral-500 transition-colors">
                                <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>
                                Copy
                            </button>
                        </div>
                    </div>
                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">Read-Only & Action</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Pola untuk "Share Profile" atau "Referral Code". Input menggunakan <code>bg-gray-50</code> untuk menandakan read-only.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-copy')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {{-- 3. FLOATING LABELS (Modern) --}}
        <section id="floating">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-pink-500 shadow-sm ring-2 ring-white"></span>
                        Floating Labels
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Gaya interaksi modern untuk form login atau registrasi yang padat.
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {{-- CARD 5: Floating Input --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    {{-- Preview Area --}}
                    <div class="h-48 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 16px 16px;"></div>
                        
                        <div class="w-full max-w-sm">
                            <div class="relative">
                                <input type="text" id="floating_demo" class="block px-4 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-white rounded-xl border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-coral-500 peer shadow-sm" placeholder=" " />
                                <label for="floating_demo" class="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 peer-focus:text-coral-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 bg-white px-1">
                                    Full Name
                                </label>
                            </div>
                        </div>
                    </div>
                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">Floating Interaction</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Menggunakan <code>peer</code> class pada input untuk men-trigger transisi label. Label harus ditempatkan <strong>setelah</strong> input dalam HTML.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-floating')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        <textarea id="code-currency">
<div class="flex rounded-xl shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-coral-500 overflow-hidden">
    <span class="flex select-none items-center pl-4 pr-2 text-gray-500 bg-gray-50 border-r border-gray-200 font-bold text-sm">Rp</span>
    <input type="number" class="block flex-1 border-0 bg-transparent py-3 pl-2 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm font-bold" placeholder="0">
    <span class="flex select-none items-center pr-4 pl-2 text-gray-400 text-xs font-medium">IDR</span>
</div>
        </textarea>

        <textarea id="code-url">
<div class="flex rounded-xl shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-coral-500 overflow-hidden">
    <span class="flex select-none items-center pl-4 pr-1 text-gray-500 bg-gray-50 border-r border-gray-200 text-sm">animaunity.id/</span>
    <input type="text" class="block flex-1 border-0 bg-transparent py-3 pl-2 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm font-medium">
</div>
        </textarea>

        <textarea id="code-search">
<div class="flex rounded-xl shadow-sm">
    <div class="relative flex-grow focus-within:z-10">
        <input type="text" class="block w-full rounded-l-xl border-gray-300 pl-4 py-3 text-sm focus:border-coral-500 focus:ring-coral-500" placeholder="Search...">
    </div>
    <button type="button" class="relative -ml-px inline-flex items-center rounded-r-xl px-6 py-2 text-sm font-bold text-white bg-coral-500 hover:bg-coral-600">
        Search
    </button>
</div>
        </textarea>

        <textarea id="code-copy">
<div class="flex rounded-xl shadow-sm">
    <input type="text" value="Link" readonly class="block w-full rounded-l-xl border-gray-300 py-3 px-4 text-sm bg-gray-50">
    <button type="button" class="relative -ml-px inline-flex items-center rounded-r-xl px-5 py-2 text-sm font-bold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50">
        Copy
    </button>
</div>
        </textarea>

        <textarea id="code-floating">
<div class="relative">
    <input type="text" id="fi" class="block px-4 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-white rounded-xl border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-coral-500 peer" placeholder=" " />
    <label for="fi" class="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 peer-focus:text-coral-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 bg-white px-1">
        Label
    </label>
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
                    <p class="text-xs text-gray-500 font-mono mt-1.5">Class structure copied.</p>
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
