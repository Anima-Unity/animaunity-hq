<div class="min-h-screen bg-gray-50/50 pb-20">
    
    {{-- HEADER --}}
    <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    {{-- Icon: User/Profile --}}
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                </div>
                <div>
                    <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                        Elements: <span class="text-coral-600">Avatars</span>
                    </h1>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">Profile pictures, entity shapes, and grouping logic.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {{-- 1. SIZING SCALE --}}
        <section id="sizing">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-coral-500 shadow-sm ring-2 ring-white"></span>
                        Sizing Scale
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">Ukuran standar untuk menjaga konsistensi vertikal rhythm.</p>
                </div>
                <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">w-* h-*</code>
            </div>

            <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden">
                <div class="p-10 bg-gray-50/50 flex flex-wrap items-end justify-center gap-10 border-b border-gray-100">
                    
                    {{-- XS --}}
                    <div class="text-center space-y-3 group cursor-pointer" onclick="copyToClipboard('w-6 h-6')">
                        <img src="https://placecats.com/neo/100/100" class="w-6 h-6 rounded-full object-cover ring-2 ring-white shadow-sm mx-auto group-hover:scale-110 transition-transform">
                        <div class="space-y-0.5">
                            <div class="text-xs font-bold text-gray-900">XS</div>
                            <div class="text-[10px] font-mono text-gray-400">24px</div>
                        </div>
                    </div>

                    {{-- SM --}}
                    <div class="text-center space-y-3 group cursor-pointer" onclick="copyToClipboard('w-8 h-8')">
                        <img src="https://placecats.com/millie/100/100" class="w-8 h-8 rounded-full object-cover ring-2 ring-white shadow-sm mx-auto group-hover:scale-110 transition-transform">
                        <div class="space-y-0.5">
                            <div class="text-xs font-bold text-gray-900">SM</div>
                            <div class="text-[10px] font-mono text-gray-400">32px</div>
                        </div>
                    </div>

                    {{-- MD --}}
                    <div class="text-center space-y-3 group cursor-pointer" onclick="copyToClipboard('w-10 h-10')">
                        <img src="https://placecats.com/bella/200/200" class="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm mx-auto group-hover:scale-110 transition-transform">
                        <div class="space-y-0.5">
                            <div class="text-xs font-bold text-gray-900">MD</div>
                            <div class="text-[10px] font-mono text-gray-400">40px</div>
                        </div>
                    </div>

                    {{-- LG --}}
                    <div class="text-center space-y-3 group cursor-pointer" onclick="copyToClipboard('w-14 h-14')">
                        <img src="https://placecats.com/poppy/200/200" class="w-14 h-14 rounded-full object-cover ring-4 ring-white shadow-sm mx-auto group-hover:scale-110 transition-transform">
                        <div class="space-y-0.5">
                            <div class="text-xs font-bold text-gray-900">LG</div>
                            <div class="text-[10px] font-mono text-gray-400">56px</div>
                        </div>
                    </div>

                    {{-- XL --}}
                    <div class="text-center space-y-3 group cursor-pointer" onclick="copyToClipboard('w-20 h-20')">
                        <img src="https://placecats.com/louie/300/300" class="w-20 h-20 rounded-full object-cover ring-4 ring-white shadow-md mx-auto group-hover:scale-110 transition-transform">
                        <div class="space-y-0.5">
                            <div class="text-xs font-bold text-gray-900">XL</div>
                            <div class="text-[10px] font-mono text-gray-400">80px</div>
                        </div>
                    </div>

                </div>
                
                {{-- Usage Context --}}
                <div class="bg-white p-6 grid grid-cols-2 md:grid-cols-5 gap-4 text-center divide-x divide-gray-100">
                    <div class="px-2">
                        <span class="text-[10px] font-bold text-coral-600 uppercase tracking-wide block mb-1">Use Case</span>
                        <span class="text-xs text-gray-500">Inline Text</span>
                    </div>
                    <div class="px-2">
                        <span class="text-[10px] font-bold text-coral-600 uppercase tracking-wide block mb-1">Use Case</span>
                        <span class="text-xs text-gray-500">Table Row</span>
                    </div>
                    <div class="px-2">
                        <span class="text-[10px] font-bold text-coral-600 uppercase tracking-wide block mb-1">Use Case</span>
                        <span class="text-xs text-gray-500">Navbar / Card</span>
                    </div>
                    <div class="px-2">
                        <span class="text-[10px] font-bold text-coral-600 uppercase tracking-wide block mb-1">Use Case</span>
                        <span class="text-xs text-gray-500">Profile Header</span>
                    </div>
                    <div class="px-2">
                        <span class="text-[10px] font-bold text-coral-600 uppercase tracking-wide block mb-1">Use Case</span>
                        <span class="text-xs text-gray-500">Settings Page</span>
                    </div>
                </div>
            </div>
        </section>

        {{-- 2. SHAPE SEMANTICS (Human vs Entity) --}}
        <section id="shapes">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-lime-500 shadow-sm ring-2 ring-white"></span>
                        Shape Semantics
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">Pembedaan bentuk visual antara Manusia dan Hewan/Entitas.</p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {{-- HUMAN (Circle) --}}
                <div class="bg-white rounded-box border border-gray-200 p-8 flex items-start gap-6 group hover:border-coral-200 transition-colors">
                    <img src="https://placecats.com/300/300" class="w-16 h-16 rounded-full object-cover ring-2 ring-white shadow-sm shrink-0">
                    <div>
                        <div class="flex items-center gap-2 mb-1">
                            <h4 class="font-bold text-gray-900">Humans (Users)</h4>
                            <span class="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">Circle</span>
                        </div>
                        <p class="text-xs text-gray-500 mb-4 leading-relaxed">
                            Gunakan <code>rounded-full</code> untuk profil pengguna, admin, atau dokter. Bentuk organik merepresentasikan manusia.
                        </p>
                        <button onclick="copyToClipboard('rounded-full')" class="text-[10px] font-mono text-coral-600 bg-coral-50 border border-coral-100 px-2 py-1 rounded hover:bg-coral-100 transition-colors">
                            class="rounded-full"
                        </button>
                    </div>
                </div>

                {{-- ENTITY (Squircle) --}}
                <div class="bg-white rounded-box border border-gray-200 p-8 flex items-start gap-6 group hover:border-coral-200 transition-colors">
                    <img src="https://placecats.com/neo/300/300" class="w-16 h-16 rounded-2xl object-cover ring-1 ring-gray-900/5 shadow-sm shrink-0">
                    <div>
                        <div class="flex items-center gap-2 mb-1">
                            <h4 class="font-bold text-gray-900">Pets & Shelters</h4>
                            <span class="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">Squircle</span>
                        </div>
                        <p class="text-xs text-gray-500 mb-4 leading-relaxed">
                            Gunakan <code>rounded-2xl</code> (atau <code>rounded-xl</code> untuk size kecil) pada profil hewan. Memberikan area gambar lebih luas.
                        </p>
                        <button onclick="copyToClipboard('rounded-2xl')" class="text-[10px] font-mono text-coral-600 bg-coral-50 border border-coral-100 px-2 py-1 rounded hover:bg-coral-100 transition-colors">
                            class="rounded-2xl"
                        </button>
                    </div>
                </div>

            </div>
        </section>

        {{-- 3. FALLBACKS & TYPES --}}
        <section id="types">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-blue-500 shadow-sm ring-2 ring-white"></span>
                        Types & Fallbacks
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">Variasi tampilan ketika gambar profil tidak tersedia (null/error).</p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {{-- 1. Image Exists --}}
                <div class="bg-white rounded-box border border-gray-200 p-6 flex flex-col items-center gap-4 hover:shadow-md transition-shadow">
                    <img src="https://placecats.com/g/300/300" class="w-16 h-16 rounded-full object-cover ring-1 ring-gray-900/5">
                    <div class="text-center">
                        <h4 class="font-bold text-gray-900 text-sm">Image (Success)</h4>
                        <p class="text-[10px] text-gray-500 mt-1">Standard <code>img</code> tag.</p>
                    </div>
                </div>

                {{-- 2. Initials (Pastel) --}}
                <div class="bg-white rounded-box border border-gray-200 p-6 flex flex-col items-center gap-4 hover:shadow-md transition-shadow">
                    <div class="w-16 h-16 rounded-full bg-pastel-pink-50 text-pastel-pink-600 flex items-center justify-center text-xl font-bold ring-1 ring-pastel-pink-500/10 shadow-sm">
                        AF
                    </div>
                    <div class="text-center">
                        <h4 class="font-bold text-gray-900 text-sm">Initials (User)</h4>
                        <p class="text-[10px] text-gray-500 mt-1">Uses name initials & semantic colors.</p>
                    </div>
                </div>

                {{-- 3. Icon (Anonymous) --}}
                <div class="bg-white rounded-box border border-gray-200 p-6 flex flex-col items-center gap-4 hover:shadow-md transition-shadow">
                    <div class="w-16 h-16 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center ring-1 ring-gray-900/5 shadow-inner">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                    </div>
                    <div class="text-center">
                        <h4 class="font-bold text-gray-900 text-sm">Icon (Guest)</h4>
                        <p class="text-[10px] text-gray-500 mt-1">For anonymous or deleted users.</p>
                    </div>
                </div>

            </div>
        </section>

        {{-- 4. ADVANCED: GROUPS & STATUS --}}
        <section id="advanced">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-orange-500 shadow-sm ring-2 ring-white"></span>
                        Status & Grouping
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">Komponen kompleks untuk indikator status dan tumpukan avatar.</p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {{-- Status Indicators --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm p-8 space-y-6">
                    <h4 class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-4">Status Badges</h4>
                    
                    <div class="flex items-center gap-8 justify-center">
                        {{-- Online --}}
                        <div class="relative group cursor-pointer" title="Online">
                            <img src="https://placecats.com/millie/100/100" class="w-12 h-12 rounded-full object-cover shadow-sm">
                            <span class="absolute bottom-0 right-0 w-3.5 h-3.5 bg-pastel-lime-500 border-2 border-white rounded-full shadow-sm"></span>
                        </div>

                        {{-- Offline --}}
                        <div class="relative group cursor-pointer" title="Offline">
                            <img src="https://placecats.com/poppy/100/100" class="w-12 h-12 rounded-full object-cover grayscale opacity-80">
                            <span class="absolute bottom-0 right-0 w-3.5 h-3.5 bg-gray-400 border-2 border-white rounded-full shadow-sm"></span>
                        </div>

                        {{-- Notification --}}
                        <div class="relative group cursor-pointer" title="3 Notifications">
                            <div class="w-12 h-12 rounded-full bg-pastel-blue-50 text-pastel-blue-600 flex items-center justify-center border border-pastel-blue-100 shadow-sm">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                            </div>
                            <span class="absolute -top-1 -right-1 w-5 h-5 bg-coral-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-md">3</span>
                        </div>
                    </div>

                    <div class="mt-4 pt-4 border-t border-gray-50">
                        <code class="block text-[10px] text-gray-500 font-mono bg-gray-50 p-2 rounded border border-gray-100">
                            absolute bottom-0 right-0 w-3.5 h-3.5 border-2 border-white
                        </code>
                    </div>
                </div>

                {{-- Avatar Stack --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm p-8 space-y-6">
                    <h4 class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-4">Avatar Stack (Group)</h4>
                    
                    <div class="flex justify-center">
                        <div class="flex items-center -space-x-3 overflow-hidden py-2 px-4">
                            <img class="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover shadow-sm hover:z-10 hover:scale-110 transition-transform" src="https://placecats.com/neo/100/100" alt=""/>
                            <img class="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover shadow-sm hover:z-10 hover:scale-110 transition-transform" src="https://placecats.com/millie/100/100" alt=""/>
                            <img class="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover shadow-sm hover:z-10 hover:scale-110 transition-transform" src="https://placecats.com/poppy/100/100" alt=""/>
                            <div class="inline-flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-white bg-gray-100 text-xs font-bold text-gray-500 shadow-sm hover:bg-gray-200 transition-colors cursor-pointer">
                                +5
                            </div>
                        </div>
                    </div>

                    <p class="text-xs text-gray-500 leading-relaxed text-center">
                        Gunakan margin negatif (<code>-space-x-3</code>) dan ring putih tebal (<code>ring-2 ring-white</code>) untuk memisahkan antar avatar.
                    </p>
                </div>

            </div>
        </section>

    </div>
</div>

{{-- UNIFIED TOAST SCRIPT --}}
<script>
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(function() {
            const existingToast = document.getElementById('toast-notification');
            if(existingToast) existingToast.remove();

            const toast = document.createElement('div');
            toast.id = 'toast-notification';
            // Unified Style
            toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-box shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-100 ring-1 ring-gray-900/5';
            toast.style.borderLeftColor = '#FF6F61'; // Coral Accent

            toast.innerHTML = `
                <div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white bg-coral-500">
                    <svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                </div>
                <div>
                    <p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Copied!</p>
                    <p class="text-xs text-gray-500 font-mono mt-1.5 bg-gray-50 px-2 py-1 rounded border border-gray-100 select-all">${text}</p>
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
