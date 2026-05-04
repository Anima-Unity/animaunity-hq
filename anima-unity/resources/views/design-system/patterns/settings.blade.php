{{-- SETTINGS PATTERNS SECTION --}}
<section id="settings" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </span>
                Settings Patterns
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Pola layout konfigurasi dengan navigasi sidebar dan kartu form terstruktur.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">layouts.settings</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {{-- 1. SETTINGS LAYOUT (FULL WIDTH) --}}
        <div class="lg:col-span-2 bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 md:p-8 flex justify-center">
                
                {{-- COMPONENT --}}
                <div class="w-full max-w-4xl bg-white rounded-xl shadow-sm border border-gray-200 flex overflow-hidden min-h-[400px]">
                    {{-- Sidebar --}}
                    <div class="w-48 border-r border-gray-100 p-4 hidden sm:block">
                        <div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-2">Account</div>
                        <nav class="space-y-1">
                            <a href="#" class="block px-3 py-2 rounded-lg bg-coral-50 text-coral-700 font-bold text-sm">Profile</a>
                            <a href="#" class="block px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 text-sm font-medium">Security</a>
                            <a href="#" class="block px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 text-sm font-medium">Notifications</a>
                        </nav>
                    </div>

                    {{-- Content --}}
                    <div class="flex-1 p-6 bg-gray-50/30">
                        {{-- Card 1 --}}
                        <div class="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
                            <div class="px-6 py-4 border-b border-gray-100">
                                <h3 class="font-bold text-gray-900 text-sm">Personal Information</h3>
                                <p class="text-xs text-gray-500">Update your account details.</p>
                            </div>
                            <div class="p-6 space-y-4">
                                <div class="flex items-center gap-4">
                                    <div class="w-12 h-12 rounded-full bg-gray-200"></div>
                                    <button class="text-xs font-bold border px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-50">Change</button>
                                </div>
                                <div class="space-y-1">
                                    <label class="text-xs font-bold text-gray-700">Full Name</label>
                                    <input type="text" value="Dr. Fauzi" class="w-full text-sm border-gray-200 rounded-lg bg-gray-50">
                                </div>
                            </div>
                            <div class="px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-end">
                                <button class="bg-gray-900 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-gray-800">Save</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Layout Structure</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">flex-row</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Pola umum halaman pengaturan: Sidebar navigasi di kiri (sticky pada desktop) dan konten formulir di kanan. Gunakan grid atau flexbox untuk layout responsif.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-settings-layout')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. CARD ANATOMY --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                
                {{-- COMPONENT --}}
                <div class="w-full max-w-sm bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-100">
                    <div class="p-4">
                        <div class="h-4 w-1/3 bg-gray-800 rounded mb-2"></div>
                        <div class="h-3 w-2/3 bg-gray-200 rounded"></div>
                    </div>
                    <div class="p-4 space-y-3">
                        <div class="h-8 w-full bg-gray-100 rounded border border-gray-200"></div>
                        <div class="h-8 w-full bg-gray-100 rounded border border-gray-200"></div>
                    </div>
                    <div class="p-3 bg-gray-50 flex justify-end">
                        <div class="h-8 w-16 bg-gray-800 rounded"></div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Card Anatomy</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">divide-y</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Kartu form standar terdiri dari 3 bagian: Header (Judul & Deskripsi), Body (Input Fields), dan Footer (Action Buttons).
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-settings-card')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. DANGER ZONE --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                
                {{-- COMPONENT --}}
                <div class="w-full max-w-sm bg-white rounded-xl shadow-sm border border-red-100 overflow-hidden">
                    <div class="p-6">
                        <h3 class="font-bold text-gray-900 text-sm mb-1">Delete Account</h3>
                        <p class="text-xs text-gray-500 leading-relaxed mb-4">
                            Permanently remove your account and all of its contents from the platform. This action is not reversible.
                        </p>
                        <button class="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-sm w-full sm:w-auto transition-colors">
                            Delete Account
                        </button>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Danger Zone</h4>
                        <code class="text-xs text-red-600 font-bold bg-red-50 px-1.5 py-0.5 rounded">border-red-100</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Gunakan border merah halus atau background merah sangat muda untuk menandakan area berbahaya. Tombol aksi harus berwarna merah solid.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-danger-zone')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- Layout Code --}}
        <textarea id="code-settings-layout">
<div class="flex flex-col md:flex-row gap-6">
    <aside class="w-full md:w-64 shrink-0">
        <nav class="space-y-1">
            <a href="#" class="block px-3 py-2 rounded-lg bg-coral-50 text-coral-700 font-bold">Profile</a>
            <a href="#" class="block px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50">Security</a>
        </nav>
    </aside>
    <div class="flex-1 space-y-6">
        </div>
</div>
        </textarea>

        {{-- Card Code --}}
        <textarea id="code-settings-card">
<div class="bg-white rounded-xl shadow-sm border border-gray-200">
    <div class="px-6 py-4 border-b border-gray-100">
        <h3 class="font-bold text-gray-900">Title</h3>
        <p class="text-sm text-gray-500">Description...</p>
    </div>
    <div class="p-6 space-y-4">
        </div>
    <div class="px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-end">
        <button class="btn-primary">Save</button>
    </div>
</div>
        </textarea>

        {{-- Danger Code --}}
        <textarea id="code-danger-zone">
<div class="bg-white rounded-xl shadow-sm border border-red-100">
    <div class="p-6">
        <h3 class="font-bold text-gray-900">Delete Account</h3>
        <p class="text-sm text-gray-500 mb-4">Warning text...</p>
        <button class="bg-red-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-red-700">Delete</button>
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
