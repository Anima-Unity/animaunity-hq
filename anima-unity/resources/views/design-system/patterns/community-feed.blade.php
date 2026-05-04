{{-- COMMUNITY FEED SECTION --}}
<section id="feed" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"/></svg>
                </span>
                Community Feed
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Pola UI untuk interaksi sosial: Postingan, Media, dan Komentar.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.feed</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {{-- 1. POST ANATOMY (FULL WIDTH) --}}
        <div class="lg:col-span-2 bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 md:p-8 flex justify-center">
                
                {{-- COMPONENT --}}
                <div class="w-full max-w-lg bg-white rounded-xl shadow-sm ring-1 ring-gray-900/5">
                    {{-- Header --}}
                    <div class="p-4 flex justify-between items-start">
                        <div class="flex items-center gap-3">
                            <img src="https://placecats.com/millie/200/200" class="w-10 h-10 rounded-full object-cover bg-gray-100">
                            <div>
                                <h4 class="font-bold text-gray-900 text-sm">Sarah Jenkins</h4>
                                <p class="text-xs text-gray-500">2 hours ago • Jakarta</p>
                            </div>
                        </div>
                        <button class="text-gray-400 hover:text-gray-600">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"/></svg>
                        </button>
                    </div>

                    {{-- Body --}}
                    <div class="px-4 pb-2">
                        <p class="text-sm text-gray-800 leading-relaxed">
                            Just found this adorable stray kitten near Tebet Park! 🐱 She seems very friendly but hungry. Does anyone recognize her?
                        </p>
                        <div class="mt-2 flex gap-2">
                            <span class="text-coral-600 text-xs font-bold hover:underline cursor-pointer">#StrayCat</span>
                            <span class="text-coral-600 text-xs font-bold hover:underline cursor-pointer">#JakartaRescue</span>
                        </div>
                    </div>

                    {{-- Media --}}
                    <div class="mt-2">
                        <img src="https://placecats.com/neo/600/350" class="w-full h-64 object-cover">
                    </div>

                    {{-- Footer Actions --}}
                    <div class="px-4 py-3 border-t border-gray-50 flex items-center justify-between">
                        <div class="flex gap-6">
                            <button class="flex items-center gap-2 text-gray-500 hover:text-coral-600 transition-colors group">
                                <svg class="w-5 h-5 group-hover:fill-current" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                                <span class="text-xs font-bold">24</span>
                            </button>
                            <button class="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                                <span class="text-xs font-bold">8</span>
                            </button>
                        </div>
                        <button class="text-gray-400 hover:text-gray-600">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
                        </button>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Post Card</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">shadow-sm ring-1</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Kartu postingan standar dengan header pengguna, konten teks/media, dan footer aksi. Gunakan <code>ring-1 ring-gray-900/5</code> untuk outline halus pengganti border biasa.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-post-card')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 2. MEDIA GRID --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                
                {{-- COMPONENT --}}
                <div class="w-full max-w-sm bg-white rounded-xl shadow-sm p-4">
                    <p class="text-xs font-bold text-gray-500 mb-2">New Arrivals</p>
                    <div class="grid grid-cols-2 gap-1 rounded-lg overflow-hidden h-40">
                        <img src="https://placecats.com/g/300/300" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500">
                        <div class="grid grid-rows-2 gap-1 h-full">
                            <img src="https://placecats.com/g/200/200" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500">
                            <div class="relative h-full">
                                <img src="https://placecats.com/g/201/201" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500">
                                <div class="absolute inset-0 bg-gray-900/50 flex items-center justify-center text-white font-bold text-lg hover:bg-gray-900/40 transition-colors cursor-pointer">
                                    +3
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Media Grid</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">grid-cols-2</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Layout grid untuk galeri foto. Gunakan overlay angka (+3) pada item terakhir jika jumlah foto lebih banyak dari slot grid.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-media-grid')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. COMMENT THREADS --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative min-h-[240px]">
                
                {{-- COMPONENT --}}
                <div class="w-full max-w-sm space-y-4">
                    {{-- Comment 1 --}}
                    <div class="flex gap-3">
                        <div class="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0"></div>
                        <div class="flex-1">
                            <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm ring-1 ring-gray-900/5">
                                <span class="block text-xs font-bold text-gray-900">User A</span>
                                <p class="text-xs text-gray-600">Can I foster?</p>
                            </div>
                            <div class="flex gap-3 mt-1 ml-2 text-[10px] text-gray-400 font-bold">
                                <span>1h</span> <button>Like</button> <button>Reply</button>
                            </div>
                            
                            {{-- Nested Reply --}}
                            <div class="flex gap-3 mt-3">
                                <div class="w-6 h-6 rounded-full bg-coral-100 flex-shrink-0"></div>
                                <div class="flex-1">
                                    <div class="bg-coral-50 p-3 rounded-2xl rounded-tl-none ring-1 ring-coral-100">
                                        <span class="block text-xs font-bold text-coral-800">Admin</span>
                                        <p class="text-xs text-gray-700">Sure! DM sent.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Comment Thread</h4>
                        <code class="text-xs text-purple-600 font-bold bg-purple-50 px-1.5 py-0.5 rounded">nested flex</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Struktur komentar bertingkat. Gunakan padding dan ukuran avatar yang lebih kecil untuk balasan (reply) guna menunjukkan hierarki.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-comments')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-purple-600 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- Post Card Code --}}
        <textarea id="code-post-card">
<div class="bg-white rounded-xl shadow-sm ring-1 ring-gray-900/5">
    <div class="p-4 flex gap-3">
        <img src="..." class="w-10 h-10 rounded-full">
        <div>
            <h4 class="font-bold text-sm">Name</h4>
            <p class="text-xs text-gray-500">Time</p>
        </div>
    </div>
    <div class="px-4 pb-2">
        <p class="text-sm">Content...</p>
    </div>
    <div class="px-4 py-3 border-t border-gray-50">
        </div>
</div>
        </textarea>

        {{-- Media Grid Code --}}
        <textarea id="code-media-grid">
<div class="grid grid-cols-2 gap-1 h-64 rounded-xl overflow-hidden">
    <div class="relative h-full">
        <img src="..." class="object-cover w-full h-full">
    </div>
    <div class="grid grid-rows-2 gap-1 h-full">
        <img src="..." class="object-cover w-full h-full">
        <div class="relative h-full">
            <img src="..." class="object-cover w-full h-full">
            <div class="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold">+3</div>
        </div>
    </div>
</div>
        </textarea>

        {{-- Comments Code --}}
        <textarea id="code-comments">
<div class="flex gap-3">
    <div class="w-8 h-8 rounded-full bg-gray-200"></div>
    <div class="flex-1">
        <div class="bg-gray-100 p-3 rounded-2xl rounded-tl-none">
            <span class="font-bold text-xs">Name</span>
            <p class="text-sm">Comment</p>
        </div>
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
