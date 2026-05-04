{{-- PROFILE PAGES SECTION --}}
<section id="profiles" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                </span>
                Profile Layouts
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Pola halaman profil user dan shelter dengan header overlap yang khas.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">layouts.profile</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {{-- 1. HEADER ANATOMY (FULL WIDTH) --}}
        <div class="lg:col-span-2 bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 md:p-8">
                
                {{-- COMPONENT --}}
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    
                    {{-- Cover Image --}}
                    <div class="h-32 bg-gradient-to-r from-pastel-blue-100 to-pastel-pink-100 relative">
                        <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 12px 12px;"></div>
                        <button class="absolute top-4 right-4 bg-white/50 hover:bg-white p-1.5 rounded-full transition-colors text-gray-600">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                        </button>
                    </div>

                    {{-- Info Bar --}}
                    <div class="px-6 pb-6">
                        <div class="flex flex-col sm:flex-row items-end -mt-10 mb-4 gap-4">
                            {{-- Avatar --}}
                            <div class="relative">
                                <div class="w-20 h-20 rounded-full bg-white p-1 shadow-md ring-1 ring-gray-100">
                                    <img src="https://placecats.com/g/200/200" class="w-full h-full rounded-full object-cover">
                                </div>
                                <span class="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
                            </div>
                            
                            {{-- Text --}}
                            <div class="flex-1 text-center sm:text-left">
                                <h2 class="text-xl font-bold text-gray-900">Dr. Akhmad Fauzi</h2>
                                <p class="text-xs text-gray-500">Veterinarian & Shelter Owner</p>
                            </div>

                            {{-- Actions --}}
                            <div class="flex gap-2 w-full sm:w-auto">
                                <button class="flex-1 sm:flex-none px-4 py-2 bg-white border border-gray-200 text-gray-700 font-bold text-xs rounded-full hover:bg-gray-50">Message</button>
                                <button class="flex-1 sm:flex-none px-4 py-2 bg-coral-500 text-white font-bold text-xs rounded-full hover:bg-coral-600 shadow-lg shadow-coral-500/20">Follow</button>
                            </div>
                        </div>

                        {{-- Stats Row --}}
                        <div class="pt-4 border-t border-gray-50 flex gap-8">
                            <div>
                                <span class="block text-lg font-bold text-gray-900">124</span>
                                <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Animals</span>
                            </div>
                            <div>
                                <span class="block text-lg font-bold text-gray-900">1.2k</span>
                                <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Adoptions</span>
                            </div>
                            <div>
                                <span class="block text-lg font-bold text-gray-900">4.9</span>
                                <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Rating</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Header Anatomy</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">-mt-10 (Negative Margin)</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Teknik "Avatar Overlap" dicapai dengan memberikan margin negatif atas (<code>-mt-10</code>) pada container avatar, sehingga "menembus" batas cover image.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-profile-header')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. SIDEBAR INFO CARD --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-4">
                    <div>
                        <h4 class="font-bold text-gray-900 text-sm mb-2">About</h4>
                        <p class="text-xs text-gray-500 leading-relaxed">
                            Dedicated veterinarian with 10+ years of experience specializing in feline care.
                        </p>
                    </div>
                    
                    <div class="space-y-2">
                        <div class="flex items-center gap-2 text-xs text-gray-600">
                            <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                            Jakarta, Indonesia
                        </div>
                        <div class="flex items-center gap-2 text-xs text-gray-600">
                            <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                            <span class="text-coral-600">anima.id/fauzi</span>
                        </div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Sidebar / Info</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">col-span-1</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Panel informasi statis (Bio, Lokasi, Link) yang biasanya diletakkan di kolom kiri (Sidebar) pada layout grid profil.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-profile-sidebar')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. BADGES & SKILLS --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                
                {{-- COMPONENT --}}
                <div class="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                    <h4 class="font-bold text-gray-900 text-sm mb-3">Specializations</h4>
                    <div class="flex flex-wrap gap-2">
                        <span class="px-2.5 py-1 rounded-full bg-pastel-blue-50 text-pastel-blue-600 text-[10px] font-bold border border-pastel-blue-100">Surgery</span>
                        <span class="px-2.5 py-1 rounded-full bg-pastel-pink-50 text-pastel-pink-600 text-[10px] font-bold border border-pastel-pink-100">Feline Care</span>
                        <span class="px-2.5 py-1 rounded-full bg-pastel-orange-50 text-pastel-orange-600 text-[10px] font-bold border border-pastel-orange-100">Emergency</span>
                        <span class="px-2.5 py-1 rounded-full bg-gray-50 text-gray-600 text-[10px] font-bold border border-gray-200">+3 More</span>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Skill Tags</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">flex-wrap</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Kumpulan badge/tag untuk menampilkan keahlian atau kategori. Gunakan border tipis agar terlihat rapi dan warna pastel untuk pembeda.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-profile-tags')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- HEADER CODE --}}
        <textarea id="code-profile-header">
<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
    <div class="h-32 bg-gray-200 relative"></div>
    <div class="px-6 pb-6">
        <div class="flex items-end -mt-10 mb-4 gap-4">
            <div class="w-20 h-20 rounded-full bg-white p-1 shadow-md">
                <img src="..." class="w-full h-full rounded-full object-cover">
            </div>
            <div class="flex-1 mb-1">
                <h2 class="text-xl font-bold">Name</h2>
                <p class="text-xs text-gray-500">Role</p>
            </div>
        </div>
        </div>
</div>
        </textarea>

        {{-- SIDEBAR CODE --}}
        <textarea id="code-profile-sidebar">
<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
    <h4 class="font-bold mb-2">About</h4>
    <p class="text-sm text-gray-600">Bio description...</p>
    <div class="mt-4 space-y-2">
        <div class="flex items-center gap-2 text-sm text-gray-500">
            Location
        </div>
    </div>
</div>
        </textarea>

        {{-- TAGS CODE --}}
        <textarea id="code-profile-tags">
<div class="flex flex-wrap gap-2">
    <span class="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold">Tag 1</span>
    <span class="px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-bold">Tag 2</span>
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
