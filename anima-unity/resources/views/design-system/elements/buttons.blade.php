<div class="min-h-screen bg-gray-50/50 pb-20">
    
    {{-- HEADER --}}
    <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    {{-- Icon: Cursor/Click --}}
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/></svg>
                </div>
                <div>
                    <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                        Elements: <span class="text-coral-600">Buttons</span>
                    </h1>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">Primary actions, secondary controls, and interactive states.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {{-- 1. BUTTON HIERARCHY --}}
        <section id="hierarchy">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-coral-500 shadow-sm ring-2 ring-white"></span>
                        Action Hierarchy
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Tingkatan visual tombol untuk memandu fokus pengguna.
                    </p>
                </div>
                <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">rounded-field</code>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                {{-- PRIMARY (GLOW) --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm flex flex-col group hover:shadow-md transition-all h-full">
                    <div class="h-40 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 10px 10px;"></div>
                        
                        <button class="w-full px-6 py-3 bg-coral-500 hover:bg-coral-600 text-white font-bold rounded-field shadow-lg shadow-coral-500/30 transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2">
                            <span>Primary Action</span>
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                        </button>
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Primary (Glow)</h4>
                        <p class="text-xs text-gray-500 mb-4">CTA utama. Menggunakan shadow berwarna (Glow) untuk penekanan maksimal.</p>
                        
                        <div class="mt-auto pt-4 border-t border-gray-50">
                            <button onclick="copyToClipboard('bg-coral-500 hover:bg-coral-600 text-white shadow-coral-500/30')" class="w-full text-left">
                                <code class="block text-[10px] text-gray-500 bg-gray-50 px-2 py-1.5 rounded font-mono border border-gray-100 hover:border-coral-200 hover:text-coral-600 transition-colors truncate">bg-coral-500 shadow-coral-500/30</code>
                            </button>
                        </div>
                    </div>
                </div>

                {{-- SECONDARY (SOFT) --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm flex flex-col group hover:shadow-md transition-all h-full">
                    <div class="h-40 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-6">
                        <button class="w-full px-6 py-3 bg-coral-50 text-coral-600 font-bold rounded-field hover:bg-coral-100 transition-colors active:scale-95 flex items-center justify-center">
                            Secondary Action
                        </button>
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Secondary (Soft)</h4>
                        <p class="text-xs text-gray-500 mb-4">Aksi alternatif yang tidak bersaing. Menggunakan tint background.</p>
                        
                        <div class="mt-auto pt-4 border-t border-gray-50">
                            <button onclick="copyToClipboard('bg-coral-50 text-coral-600 hover:bg-coral-100')" class="w-full text-left">
                                <code class="block text-[10px] text-gray-500 bg-gray-50 px-2 py-1.5 rounded font-mono border border-gray-100 hover:border-coral-200 hover:text-coral-600 transition-colors truncate">bg-coral-50 text-coral-600</code>
                            </button>
                        </div>
                    </div>
                </div>

                {{-- TERTIARY (OUTLINE) --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm flex flex-col group hover:shadow-md transition-all h-full">
                    <div class="h-40 bg-white border-b border-gray-100 flex items-center justify-center relative p-6">
                        <button class="w-full px-6 py-3 bg-white border-2 border-gray-200 text-gray-600 font-bold rounded-field hover:border-coral-200 hover:text-coral-600 transition-colors active:scale-95 flex items-center justify-center">
                            Outline Button
                        </button>
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Tertiary (Outline)</h4>
                        <p class="text-xs text-gray-500 mb-4">Untuk filter atau aksi netral. Border berubah warna saat hover.</p>
                        
                        <div class="mt-auto pt-4 border-t border-gray-50">
                            <button onclick="copyToClipboard('border-2 border-gray-200 text-gray-600 hover:border-coral-200')" class="w-full text-left">
                                <code class="block text-[10px] text-gray-500 bg-gray-50 px-2 py-1.5 rounded font-mono border border-gray-100 hover:border-coral-200 hover:text-coral-600 transition-colors truncate">border-2 border-gray-200</code>
                            </button>
                        </div>
                    </div>
                </div>

                {{-- GHOST (LINK) --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm flex flex-col group hover:shadow-md transition-all h-full">
                    <div class="h-40 bg-white border-b border-gray-100 flex items-center justify-center relative p-6">
                        <button class="w-full px-6 py-3 text-gray-400 font-bold hover:text-gray-900 transition-colors active:scale-95 flex items-center justify-center gap-2 hover:bg-gray-50 rounded-field">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                            Cancel
                        </button>
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Ghost / Link</h4>
                        <p class="text-xs text-gray-500 mb-4">Tombol pembatalan atau navigasi balik. Tanpa background/border.</p>
                        
                        <div class="mt-auto pt-4 border-t border-gray-50">
                            <button onclick="copyToClipboard('text-gray-400 hover:text-gray-900 hover:bg-gray-50')" class="w-full text-left">
                                <code class="block text-[10px] text-gray-500 bg-gray-50 px-2 py-1.5 rounded font-mono border border-gray-100 hover:border-coral-200 hover:text-coral-600 transition-colors truncate">text-gray-400 hover:text-gray-900</code>
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {{-- 2. SIZING GUIDE (Table View) --}}
        <section id="sizing">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-blue-500 shadow-sm ring-2 ring-white"></span>
                        Size Specifications
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Spesifikasi ukuran padding dan font untuk setiap varian tombol.
                    </p>
                </div>
            </div>

            <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                <th class="px-6 py-4 font-bold">Variant</th>
                                <th class="px-6 py-4 font-bold">Preview</th>
                                <th class="px-6 py-4 font-bold">Padding Class</th>
                                <th class="px-6 py-4 font-bold">Text Size</th>
                            </tr>
                        </thead>
                        <tbody class="text-sm divide-y divide-gray-100">
                            {{-- Large --}}
                            <tr class="hover:bg-gray-50/50 transition-colors">
                                <td class="px-6 py-6 font-bold text-gray-900">Large (lg)</td>
                                <td class="px-6 py-6">
                                    <button class="px-8 py-4 bg-coral-500 text-white font-bold rounded-field shadow-lg shadow-coral-500/20 text-lg hover:shadow-xl transition-shadow">
                                        Get Started
                                    </button>
                                </td>
                                <td class="px-6 py-6"><code class="bg-gray-100 px-2 py-1 rounded text-gray-600 text-xs border border-gray-200">px-8 py-4</code></td>
                                <td class="px-6 py-6"><code class="bg-gray-100 px-2 py-1 rounded text-gray-600 text-xs border border-gray-200">text-lg</code></td>
                            </tr>
                            {{-- Regular --}}
                            <tr class="hover:bg-gray-50/50 transition-colors">
                                <td class="px-6 py-6 font-bold text-gray-900">Regular (md)</td>
                                <td class="px-6 py-6">
                                    <button class="px-6 py-3 bg-coral-500 text-white font-bold rounded-field shadow-lg shadow-coral-500/20 text-base hover:shadow-xl transition-shadow">
                                        View Details
                                    </button>
                                </td>
                                <td class="px-6 py-6"><code class="bg-gray-100 px-2 py-1 rounded text-gray-600 text-xs border border-gray-200">px-6 py-3</code></td>
                                <td class="px-6 py-6"><code class="bg-gray-100 px-2 py-1 rounded text-gray-600 text-xs border border-gray-200">text-base</code></td>
                            </tr>
                            {{-- Small --}}
                            <tr class="hover:bg-gray-50/50 transition-colors">
                                <td class="px-6 py-6 font-bold text-gray-900">Small (sm)</td>
                                <td class="px-6 py-6">
                                    <button class="px-4 py-2 bg-coral-500 text-white font-bold rounded-field shadow-md shadow-coral-500/20 text-sm hover:shadow-lg transition-shadow">
                                        Edit
                                    </button>
                                </td>
                                <td class="px-6 py-6"><code class="bg-gray-100 px-2 py-1 rounded text-gray-600 text-xs border border-gray-200">px-4 py-2</code></td>
                                <td class="px-6 py-6"><code class="bg-gray-100 px-2 py-1 rounded text-gray-600 text-xs border border-gray-200">text-sm</code></td>
                            </tr>
                        </tbody>
                    </table>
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
            // Unified Toast Style
            toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-box shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-100 ring-1 ring-gray-900/5';
            toast.style.borderLeftColor = '#FF6F61'; // Coral Accent

            toast.innerHTML = `
                <div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white bg-coral-500">
                    <svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                </div>
                <div>
                    <p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Copied!</p>
                    <p class="text-xs text-gray-500 font-mono mt-1.5 truncate max-w-[200px]">Class copied to clipboard</p>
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
