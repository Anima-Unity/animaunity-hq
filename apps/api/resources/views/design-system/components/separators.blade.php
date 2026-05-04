{{-- SEPARATORS SECTION --}}
<section id="separators" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/></svg>
                </span>
                Separators
            </h3>
            <p class="text-sm text-gray-500 mt-1">Garis pemisah struktural untuk mengelompokkan konten.</p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">utilities.borders</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {{-- 1. HORIZONTAL LINES --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-8 flex flex-col justify-center gap-8 relative min-h-[240px]">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- Solid --}}
                <div class="group/item cursor-pointer" onclick="copyCode('border-b border-gray-200')">
                    <div class="flex justify-between text-[10px] uppercase font-bold text-gray-400 mb-1 group-hover/item:text-coral-600 transition-colors">
                        <span>Standard</span>
                        <span class="opacity-0 group-hover/item:opacity-100 transition-opacity">Copy</span>
                    </div>
                    <div class="w-full border-b border-gray-200"></div>
                </div>

                {{-- Dashed --}}
                <div class="group/item cursor-pointer" onclick="copyCode('border-b-2 border-dashed border-gray-300')">
                    <div class="flex justify-between text-[10px] uppercase font-bold text-gray-400 mb-1 group-hover/item:text-coral-600 transition-colors">
                        <span>Dashed</span>
                        <span class="opacity-0 group-hover/item:opacity-100 transition-opacity">Copy</span>
                    </div>
                    <div class="w-full border-b-2 border-dashed border-gray-300"></div>
                </div>

                {{-- Gradient --}}
                <div class="group/item cursor-pointer" onclick="copyCode('h-1 bg-gradient-to-r from-coral-500 to-pastel-pink-500')">
                    <div class="flex justify-between text-[10px] uppercase font-bold text-gray-400 mb-1 group-hover/item:text-coral-600 transition-colors">
                        <span>Brand Gradient</span>
                        <span class="opacity-0 group-hover/item:opacity-100 transition-opacity">Copy</span>
                    </div>
                    <div class="w-full h-1 bg-gradient-to-r from-coral-500 to-pastel-pink-500 rounded-full"></div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Horizontal Lines</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">border-b</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Klik pada garis di atas untuk menyalin class-nya. Gunakan <code>border-gray-100</code> untuk pemisah halus dalam kartu, dan <code>border-gray-200</code> untuk pemisah section utama.
                </p>
                <div class="mt-auto">
                    </div>
            </div>
        </div>

        {{-- 2. LABELED DIVIDERS --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-8 flex flex-col justify-center gap-10 relative min-h-[240px]">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- Text Middle --}}
                <div class="relative flex items-center group/item cursor-pointer" onclick="copyCode('code-label-text')">
                    <div class="flex-grow border-t border-gray-300"></div>
                    <span class="flex-shrink-0 mx-4 text-gray-400 text-xs font-bold uppercase tracking-wider group-hover/item:text-coral-600 transition-colors">Or Continue With</span>
                    <div class="flex-grow border-t border-gray-300"></div>
                </div>

                {{-- Icon Middle --}}
                <div class="relative flex items-center group/item cursor-pointer" onclick="copyCode('code-label-icon')">
                    <div class="flex-grow border-t border-coral-200"></div>
                    <div class="flex-shrink-0 mx-4">
                        <div class="w-8 h-8 rounded-full bg-coral-50 text-coral-500 flex items-center justify-center ring-4 ring-gray-50 group-hover/item:scale-110 transition-transform">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"/></svg>
                        </div>
                    </div>
                    <div class="flex-grow border-t border-coral-200"></div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Labeled Dividers</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">flex items-center</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Menggunakan teknik Flexbox dengan <code>flex-grow</code> pada garis kiri dan kanan untuk menempatkan konten tepat di tengah.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-label-text')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        {{-- 3. VERTICAL DIVIDERS --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-8 flex flex-col justify-center gap-8 relative min-h-[240px] items-center">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- Toolbar --}}
                <div class="flex items-center gap-2 bg-white p-2 rounded-xl border border-gray-200 shadow-sm cursor-pointer group/item" onclick="copyCode('w-px h-6 bg-gray-200')">
                    <div class="w-6 h-6 bg-gray-100 rounded"></div>
                    <div class="w-6 h-6 bg-gray-100 rounded"></div>
                    
                    {{-- SEPARATOR --}}
                    <div class="w-px h-6 bg-gray-300 mx-1 group-hover/item:bg-coral-400 transition-colors"></div>
                    
                    <button class="text-[10px] font-bold text-gray-500 bg-gray-50 px-2 py-1 rounded">Save</button>
                </div>

                {{-- Stats --}}
                <div class="flex items-center gap-6 cursor-pointer group/item" onclick="copyCode('w-px h-8 bg-gray-200')">
                    <div class="text-center">
                        <span class="block text-xl font-bold text-gray-900">12</span>
                        <span class="text-[10px] text-gray-400">Active</span>
                    </div>
                    
                    {{-- SEPARATOR --}}
                    <div class="w-px h-8 bg-gray-200 group-hover/item:bg-coral-400 transition-colors"></div>
                    
                    <div class="text-center">
                        <span class="block text-xl font-bold text-gray-900">89</span>
                        <span class="text-[10px] text-gray-400">Done</span>
                    </div>
                </div>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Vertical Dividers</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">w-px h-*</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Gunakan <code>w-px</code> (lebar 1 pixel) dengan tinggi yang ditentukan (misal <code>h-6</code>). Pastikan kontainer menggunakan <code>flex items-center</code> agar sejajar vertikal.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('w-px h-6 bg-gray-200')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Class
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- Labeled Text Code --}}
        <textarea id="code-label-text">
<div class="relative flex items-center py-4">
    <div class="flex-grow border-t border-gray-300"></div>
    <span class="flex-shrink-0 mx-4 text-gray-400 text-xs font-bold uppercase tracking-wider">Or continue with</span>
    <div class="flex-grow border-t border-gray-300"></div>
</div>
        </textarea>

        {{-- Labeled Icon Code --}}
        <textarea id="code-label-icon">
<div class="relative flex items-center py-4">
    <div class="flex-grow border-t border-coral-200"></div>
    <div class="flex-shrink-0 mx-4">
        <div class="w-8 h-8 rounded-full bg-coral-50 text-coral-500 flex items-center justify-center">
            </div>
    </div>
    <div class="flex-grow border-t border-coral-200"></div>
</div>
        </textarea>
    </div>

</section>

{{-- REUSED TOAST SCRIPT --}}
<script>
    function copyCode(text) {
        // If text is an ID of a textarea, get value. Else use text directly.
        const element = document.getElementById(text);
        const valueToCopy = element ? element.value : text;

        navigator.clipboard.writeText(valueToCopy).then(function() {
            const existingToast = document.getElementById('toast-notification');
            if(existingToast) existingToast.remove();

            const toast = document.createElement('div');
            toast.id = 'toast-notification';
            toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-box shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-200 ring-1 ring-gray-900/5';
            toast.style.borderLeftColor = '#FF6F61';

            toast.innerHTML = `
                <div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white bg-coral-500">
                    <svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                </div>
                <div>
                    <p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Copied!</p>
                    <p class="text-xs text-gray-500 font-mono mt-1.5 bg-gray-50 px-2 py-1 rounded border border-gray-100 select-all truncate max-w-[200px]">${valueToCopy}</p>
                </div>
            `;
            document.body.appendChild(toast);
            requestAnimationFrame(() => toast.classList.remove('translate-y-20'));
            setTimeout(() => { toast.classList.add('translate-y-20', 'opacity-0'); setTimeout(() => toast.remove(), 500); }, 2000);
        });
    }
</script>
