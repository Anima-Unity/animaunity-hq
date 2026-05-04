<div class="min-h-screen bg-gray-50/50 pb-20">
    
    {{-- HEADER --}}
    <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    {{-- Icon: Collection --}}
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                </div>
                <div>
                    <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                        Components: <span class="text-coral-600">Cards</span>
                    </h1>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">Containers for groupings of related content.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {{-- 1. ENTITY CARDS (Pet & User) --}}
        <section id="entity">
            <div class="flex items-end justify-between border-b border-gray-200 pb-4 mb-8">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-coral-500 shadow-sm ring-2 ring-white"></span>
                        Entity Cards
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">Kartu utama untuk menampilkan objek data (Hewan, User, Shelter).</p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {{-- VARIANT 1: VERTICAL PET CARD --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    
                    {{-- Preview Area --}}
                    <div class="h-96 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 16px 16px;"></div>
                        
                        {{-- LIVE COMPONENT --}}
                        <div class="w-64 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:-translate-y-1 transition-transform duration-300 cursor-pointer group/card">
                            <div class="h-40 bg-orange-100 relative overflow-hidden">
                                <img src="https://placecats.com/neo/400/300" class="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-110">
                                <div class="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold text-gray-700 shadow-sm">1.2 km</div>
                            </div>
                            <div class="p-4">
                                <div class="flex justify-between items-start mb-2">
                                    <div>
                                        <h4 class="font-bold text-gray-900 leading-tight">Oyen</h4>
                                        <p class="text-xs text-gray-500">Domestic • 2 Years</p>
                                    </div>
                                    <div class="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                                    </div>
                                </div>
                                <div class="flex gap-1 mt-3">
                                    <span class="px-2 py-1 bg-pastel-lime-50 text-pastel-lime-700 text-[10px] font-bold rounded">Healthy</span>
                                    <span class="px-2 py-1 bg-pastel-blue-50 text-pastel-blue-700 text-[10px] font-bold rounded">Vaccinated</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <div class="flex justify-between items-start mb-3">
                            <div>
                                <h4 class="font-bold text-gray-900 text-lg">Vertical Listing</h4>
                                <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">rounded-2xl</code>
                            </div>
                        </div>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Standar grid card untuk halaman pencarian (Discover). Menggunakan rasio gambar 4:3 dan hover effect halus.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-pet-vertical')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

                {{-- VARIANT 2: HORIZONTAL LIST --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    
                    {{-- Preview Area --}}
                    <div class="h-96 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 16px 16px;"></div>
                        
                        {{-- LIVE COMPONENT --}}
                        <div class="w-full max-w-sm bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex cursor-pointer hover:border-coral-200 transition-colors h-32">
                            <div class="w-1/3 relative overflow-hidden bg-gray-200">
                                <img src="https://placecats.com/millie/300/400" class="w-full h-full object-cover">
                            </div>
                            <div class="w-2/3 p-4 flex flex-col justify-between">
                                <div>
                                    <div class="flex justify-between items-start">
                                        <h4 class="font-bold text-gray-900 text-sm">Mochilatte</h4>
                                        <span class="text-[10px] font-bold text-coral-600 bg-coral-50 px-2 py-0.5 rounded-full">Urgent</span>
                                    </div>
                                    <p class="text-[10px] text-gray-500 mt-1 line-clamp-2">Found near Bekasi Station. Needs medical attention.</p>
                                </div>
                                <div class="flex items-center gap-2 pt-2 border-t border-gray-50">
                                    <img src="https://placecats.com/g/50/50" class="w-5 h-5 rounded-full">
                                    <span class="text-[10px] text-gray-600 font-bold">SafeHouse BKS</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <div class="flex justify-between items-start mb-3">
                            <div>
                                <h4 class="font-bold text-gray-900 text-lg">Horizontal (List)</h4>
                                <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">flex-row</code>
                            </div>
                        </div>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Untuk tampilan mobile atau list view yang padat. Gambar di kiri (1/3), konten di kanan (2/3).
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-pet-horizontal')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {{-- 2. DASHBOARD & UTILITY --}}
        <section id="utility">
            <div class="flex items-end justify-between border-b border-gray-200 pb-4 mb-8">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-blue-500 shadow-sm ring-2 ring-white"></span>
                        Dashboard & Utility
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">Kartu untuk statistik, aksi, dan informasi.</p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {{-- VARIANT 3: METRIC CARD --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    {{-- Preview --}}
                    <div class="h-48 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 16px 16px;"></div>
                        
                        <div class="w-full max-w-[240px] bg-white rounded-2xl border border-gray-200 p-5 flex items-center justify-between shadow-sm">
                            <div>
                                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Rescued</p>
                                <h4 class="text-2xl font-extrabold text-gray-900 mt-1">1,240</h4>
                                <span class="text-[10px] text-emerald-600 font-bold flex items-center gap-1 mt-1">
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                                    +12%
                                </span>
                            </div>
                            <div class="w-10 h-10 rounded-full bg-coral-50 text-coral-600 flex items-center justify-center">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                            </div>
                        </div>
                    </div>
                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">Metric Stat</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Layout standar untuk dashboard. Icon diletakkan di kanan untuk keseimbangan visual.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-metric')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

                {{-- VARIANT 4: ACTION / UPLOAD --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    {{-- Preview --}}
                    <div class="h-48 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                        <div class="w-full max-w-[240px] bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:bg-coral-50 hover:border-coral-300 hover:text-coral-600 transition-all h-full">
                            <div class="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center mb-2">
                                <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                            </div>
                            <span class="text-xs font-bold text-gray-900">Add New Pet</span>
                        </div>
                    </div>
                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">Action / Empty State</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Gunakan border putus-putus (dashed) untuk area yang membutuhkan aksi user atau tempat kosong.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-action')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

                {{-- VARIANT 5: PROFILE CARD --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    {{-- Preview --}}
                    <div class="h-48 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                        <div class="w-full max-w-[240px] bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex flex-col items-center text-center relative">
                            <div class="w-14 h-14 rounded-full p-0.5 bg-gradient-to-br from-coral-400 to-pink-500 mb-2">
                                <img src="https://placecats.com/bella/200/200" class="w-full h-full rounded-full object-cover border-2 border-white">
                            </div>
                            <h4 class="font-bold text-gray-900 text-sm">Sarah Jenkins</h4>
                            <p class="text-[10px] text-gray-500 mb-3">Veterinarian • 120 Rescues</p>
                            <button class="text-[10px] font-bold text-coral-600 border border-coral-200 px-3 py-1 rounded-full hover:bg-coral-50 transition-colors">Follow</button>
                        </div>
                    </div>
                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">User Profile</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Centered layout untuk profil pengguna. Gradient border pada avatar menunjukkan status aktif atau premium.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-profile')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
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
        
        <textarea id="code-pet-vertical">
<div class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:-translate-y-1 transition-transform duration-300 cursor-pointer group">
    <div class="h-48 bg-gray-100 relative overflow-hidden">
        <img src="..." class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
        <div class="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold shadow-sm">Label</div>
    </div>
    <div class="p-4">
        <div class="flex justify-between items-start mb-2">
            <div>
                <h4 class="font-bold text-gray-900">Name</h4>
                <p class="text-xs text-gray-500">Subtitle</p>
            </div>
        </div>
        </div>
</div>
        </textarea>

        <textarea id="code-pet-horizontal">
<div class="flex bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:border-coral-200 transition-colors h-32">
    <div class="w-1/3 relative overflow-hidden bg-gray-200">
        <img src="..." class="w-full h-full object-cover">
    </div>
    <div class="w-2/3 p-4 flex flex-col justify-between">
        </div>
</div>
        </textarea>

        <textarea id="code-metric">
<div class="bg-white rounded-2xl border border-gray-200 p-6 flex items-center justify-between shadow-sm">
    <div>
        <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">Label</p>
        <h4 class="text-2xl font-extrabold text-gray-900 mt-1">Value</h4>
    </div>
    <div class="w-12 h-12 rounded-full bg-coral-50 text-coral-600 flex items-center justify-center">
        </div>
</div>
        </textarea>

        <textarea id="code-action">
<div class="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:bg-coral-50 hover:border-coral-300 hover:text-coral-600 transition-all">
    <div class="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-3">
        </div>
    <span class="text-sm font-bold">Action Label</span>
</div>
        </textarea>

        <textarea id="code-profile">
<div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col items-center text-center">
    <div class="w-16 h-16 rounded-full p-0.5 bg-gradient-to-br from-coral-400 to-pink-500 mb-3">
        <img src="..." class="w-full h-full rounded-full object-cover border-2 border-white">
    </div>
    <h4 class="font-bold text-gray-900">Name</h4>
    <p class="text-xs text-gray-500 mb-3">Bio</p>
    <button class="btn-secondary-sm">Action</button>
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
                    <p class="text-xs text-gray-500 font-mono mt-1.5">Card structure copied.</p>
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
