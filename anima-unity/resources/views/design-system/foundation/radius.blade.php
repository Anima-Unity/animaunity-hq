<section id="borders" class="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-20 font-sans text-gray-900">

    <header class="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-8 gap-6">
        <div class="flex items-start gap-6">
            <div class="w-16 h-16 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-lg flex-shrink-0">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>
            </div>
            <div>
                <h1 class="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Borders & Radius</h1>
                <p class="text-lg text-gray-500 mt-2 max-w-2xl">
                    Mendefinisikan batas dan kelembutan UI. Kami menggunakan sudut membulat (Rounded Corners) untuk menciptakan kesan bersahabat dan organik.
                </p>
            </div>
        </div>
        <div class="flex gap-2">
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">utilities.border</span>
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">v1.0</span>
        </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-12 border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div class="lg:col-span-7 bg-gray-50 p-8 md:p-16 flex flex-col items-center justify-center relative group min-h-[400px]">
            <div class="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 pointer-events-none"></div>
            
            <div x-data="{ radius: 'rounded-2xl', label: 'Friendly (Default)' }" class="relative z-10 w-full max-w-sm">
                
                <div class="flex justify-center mb-8 gap-2">
                    <button @click="radius = 'rounded-none'; label = 'Sharp (Brutalist)'" :class="radius === 'rounded-none' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'" class="px-4 py-2 text-xs font-bold rounded-lg border border-gray-200 shadow-sm transition-all">Sharp</button>
                    <button @click="radius = 'rounded-lg'; label = 'Subtle (Technical)'" :class="radius === 'rounded-lg' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'" class="px-4 py-2 text-xs font-bold rounded-lg border border-gray-200 shadow-sm transition-all">Subtle</button>
                    <button @click="radius = 'rounded-2xl'; label = 'Friendly (Default)'" :class="radius === 'rounded-2xl' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'" class="px-4 py-2 text-xs font-bold rounded-lg border border-gray-200 shadow-sm transition-all">Anima</button>
                </div>

                <div :class="radius" class="bg-white p-6 shadow-xl border border-gray-200 transition-all duration-500 ease-out overflow-hidden relative">
                    <div class="absolute top-0 left-0 w-full h-2 bg-coral-500"></div>
                    <div class="flex gap-4 items-center mb-6 pt-2">
                        <div :class="radius === 'rounded-none' ? 'rounded-none' : 'rounded-full'" class="w-12 h-12 bg-gray-100 transition-all duration-500 flex items-center justify-center text-xl">👤</div>
                        <div>
                            <h3 class="font-bold text-gray-900 text-lg">Rescue Profile</h3>
                            <p class="text-xs text-gray-500 transition-all duration-300" x-text="label"></p>
                        </div>
                    </div>
                    <div class="space-y-3">
                        <div :class="radius === 'rounded-none' ? 'rounded-none' : 'rounded-md'" class="h-8 bg-gray-50 border border-gray-100 w-full transition-all duration-500"></div>
                        <div :class="radius === 'rounded-none' ? 'rounded-none' : 'rounded-md'" class="h-24 bg-gray-50 border border-gray-100 w-full transition-all duration-500"></div>
                    </div>
                    <div class="mt-6 flex justify-end">
                        <button :class="radius === 'rounded-none' ? 'rounded-none' : 'rounded-lg'" class="px-6 py-2 bg-coral-500 text-white font-bold text-sm shadow-md transition-all duration-500">
                            View Details
                        </button>
                    </div>
                </div>

            </div>

             <div class="absolute bottom-6 left-6 text-[10px] font-mono text-gray-400">
                Border Radius affects brand perception.
            </div>
        </div>

        <div class="lg:col-span-5 bg-white p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col justify-between">
            <div class="space-y-8">
                <div>
                    <h3 class="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                        <span class="w-2 h-2 rounded-full bg-coral-500"></span>
                        Design Philosophy
                    </h3>
                    <p class="text-sm text-gray-600 leading-relaxed">
                        Anima Unity menggunakan <strong>Large Radius (1rem/16px)</strong> untuk container utama agar terasa lebih humanis. Namun, elemen internal yang padat informasi (seperti table atau code block) menggunakan radius yang lebih kecil untuk menjaga kerapian.
                    </p>
                </div>
                
                <div>
                    <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Key Values</h3>
                    <ul class="space-y-3">
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Container / Cards</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">rounded-2xl (16px)</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Buttons / Inputs</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">rounded-xl (12px)</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Inner Elements</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">rounded-lg (8px)</span>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div class="mt-8">
                <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Implementation</h3>
                <button onclick="copyCode('code-card')" class="w-full group relative flex items-center justify-between bg-gray-900 text-white px-4 py-3 rounded-lg text-xs font-mono hover:bg-gray-800 transition-all active:scale-[0.98]">
                    <span class="truncate mr-4">rounded-2xl border border-gray-200</span>
                    <span class="opacity-50 group-hover:opacity-100 font-sans font-bold">COPY</span>
                </button>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg transition-all duration-300 bg-white flex flex-col">
            <div class="h-32 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-6">
                <div class="w-20 h-20 bg-white border border-gray-200 rounded-2xl shadow-sm"></div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Large (Box)</h4>
                <p class="text-xs text-gray-500 mb-3">Cards & Modals.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">rounded-2xl</code>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg transition-all duration-300 bg-white flex flex-col">
            <div class="h-32 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-6">
                 <div class="w-32 h-10 bg-white border border-gray-200 rounded-xl shadow-sm flex items-center px-3">
                     <div class="w-4 h-4 bg-gray-200 rounded-full"></div>
                 </div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Medium (Interactive)</h4>
                <p class="text-xs text-gray-500 mb-3">Buttons & Inputs.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">rounded-xl</code>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg transition-all duration-300 bg-white flex flex-col">
            <div class="h-32 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-6">
                <div class="px-3 py-1 bg-coral-100 text-coral-600 text-xs font-bold rounded-lg">
                    Adoption
                </div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Small (Tags)</h4>
                <p class="text-xs text-gray-500 mb-3">Badges & Inner Elements.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">rounded-lg</code>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg transition-all duration-300 bg-white flex flex-col">
            <div class="h-32 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-6 gap-2">
                <div class="w-10 h-10 bg-gray-900 rounded-full"></div>
                <div class="w-20 h-8 border border-gray-300 rounded-full"></div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Full (Pill/Circle)</h4>
                <p class="text-xs text-gray-500 mb-3">Avatars & Status Pills.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">rounded-full</code>
            </div>
        </div>
    </div>

    <div class="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
                <thead class="bg-gray-50 text-gray-900 font-bold border-b border-gray-200">
                    <tr>
                        <th class="p-5 w-1/4">Element</th>
                        <th class="p-5 w-1/4">Radius Class</th>
                        <th class="p-5 w-1/4">Pixel Value</th>
                        <th class="p-5">Border Color</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 bg-white">
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Card Container</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">rounded-2xl</code></td>
                        <td class="p-5 text-gray-500">16px (1rem)</td>
                        <td class="p-5 text-gray-500">border-gray-200</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Form Input</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">rounded-xl</code></td>
                        <td class="p-5 text-gray-500">12px (0.75rem)</td>
                        <td class="p-5 text-gray-500">border-gray-300</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Inner Block</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">rounded-lg</code></td>
                        <td class="p-5 text-gray-500">8px (0.5rem)</td>
                        <td class="p-5 text-gray-500">border-gray-100</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="border border-gray-200 rounded-xl p-8 bg-white hover:shadow-md transition-all">
            <h4 class="font-bold text-gray-900 mb-6 text-lg">Dashed Border</h4>
            <div class="w-full h-32 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center bg-gray-50 text-gray-400 gap-2 cursor-pointer hover:border-coral-400 hover:text-coral-500 hover:bg-coral-50 transition-all group">
                <svg class="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
                <span class="text-xs font-bold">Upload Image</span>
            </div>
            <div class="mt-4 flex justify-between items-center">
                <p class="text-xs text-gray-500">Gunakan untuk dropzones atau placeholder.</p>
                <code class="text-[10px] bg-gray-100 px-2 py-1 rounded">border-dashed</code>
            </div>
        </div>

        <div class="border border-gray-200 rounded-xl p-8 bg-white hover:shadow-md transition-all">
            <h4 class="font-bold text-gray-900 mb-6 text-lg">Stack Dividers</h4>
            <div class="w-full border border-gray-200 rounded-xl overflow-hidden">
                <ul class="divide-y divide-gray-100">
                    <li class="p-3 hover:bg-gray-50 text-sm text-gray-600">Item One</li>
                    <li class="p-3 hover:bg-gray-50 text-sm text-gray-600">Item Two</li>
                    <li class="p-3 hover:bg-gray-50 text-sm text-gray-600">Item Three</li>
                </ul>
            </div>
            <div class="mt-4 flex justify-between items-center">
                <p class="text-xs text-gray-500">Gunakan <code>divide-y</code> daripada border manual pada list.</p>
                <code class="text-[10px] bg-gray-100 px-2 py-1 rounded">divide-y</code>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="border-2 border-green-100 bg-green-50/30 rounded-2xl p-8">
            <div class="flex items-center gap-4 mb-6 border-b border-green-200/60 pb-4">
                <div class="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-xl shadow-sm">✓</div>
                <h3 class="font-bold text-green-900 text-lg">DO THIS</h3>
            </div>
            <ul class="space-y-4">
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Gunakan <strong>Nested Radius Logic</strong>. Jika outer radius 16px dan padding 16px, inner radius harus 0px (atau kecil).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Gunakan <strong>Ring</strong> (<code>ring-2</code>) untuk focus states pada input agar aksesibilitas terjaga tanpa menggeser layout.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Konsisten menggunakan warna <code>border-gray-200</code> untuk border subtil.</span>
                </li>
            </ul>
        </div>

        <div class="border-2 border-red-100 bg-red-50/30 rounded-2xl p-8">
            <div class="flex items-center gap-4 mb-6 border-b border-red-200/60 pb-4">
                <div class="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-xl shadow-sm">✗</div>
                <h3 class="font-bold text-red-900 text-lg">AVOID THIS</h3>
            </div>
            <ul class="space-y-4">
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Jangan mencampur <strong>rounded-none</strong> dan <strong>rounded-2xl</strong> dalam satu grup komponen.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Hindari border tebal (>2px) untuk elemen UI standar (kecuali active states).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Jangan gunakan border hitam murni (#000), terlalu kontras.</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <button class="bg-gray-900 text-white px-4 py-2 rounded-none">Square Button</button>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Too Sharp
            </div>
        </div>
        
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg p-4">
                <div class="border-4 border-gray-900 w-full h-12 rounded"></div>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Too Thick (>2px)
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-2xl p-2">
                <div class="bg-white w-full h-full rounded-none shadow-sm"></div>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Bad Nesting
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <div class="border border-gray-100 w-full mx-4 h-12 rounded bg-white"></div>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Too Faint
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-gray-900 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
             <div class="absolute right-0 top-0 opacity-10">
                 <svg width="200" height="200" viewBox="0 0 100 100"><circle cx="100" cy="0" r="100" fill="white"/></svg>
             </div>

            <h3 class="flex items-center gap-3 font-bold text-lg mb-6">
                <span class="w-1.5 h-6 bg-coral-500 rounded-full"></span>
                The Nested Radius Formula
            </h3>
            <p class="text-gray-400 text-sm mb-6 leading-relaxed">
                Agar sudut terlihat sejajar sempurna (concentric), radius anak (inner) harus lebih kecil dari radius induk (outer) sebesar padding.
            </p>
            
            <div class="bg-gray-950 p-4 rounded-lg border border-gray-700 font-mono text-xs text-green-400 space-y-2">
                <p><span class="text-gray-500">// Formula</span></p>
                <p>Inner Radius = Outer Radius - Padding</p>
                <p class="mt-2"><span class="text-gray-500">// Example</span></p>
                <p>8px (Inner) = 16px (Outer) - 8px (Padding)</p>
            </div>
        </div>

        <div class="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm flex flex-col justify-center">
             <div class="w-full bg-coral-100 rounded-2xl p-4 relative">
                 <span class="absolute top-1 right-2 text-[10px] text-coral-600 font-bold">R-16px</span>
                 <div class="bg-white h-24 rounded-lg flex items-center justify-center relative shadow-sm">
                     <span class="absolute top-1 right-2 text-[10px] text-gray-400 font-bold">R-8px</span>
                     <span class="text-xs font-bold text-gray-500">Perfect Concentric Match</span>
                 </div>
             </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm md:col-span-2">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Focus Rings</h4>
            <p class="text-sm text-gray-600 mb-3 leading-relaxed">
                Jangan pernah menghapus outline focus default tanpa menggantinya. Gunakan `ring` utility Tailwind untuk custom focus indicator yang jelas.
            </p>
            <div class="flex gap-2">
                <input type="text" placeholder="Focus me (Default)" class="text-xs border border-gray-300 rounded px-2 py-1">
                <input type="text" placeholder="Focus me (Ring)" class="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent">
            </div>
        </div>
        
        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Contrast</h4>
            <p class="text-sm text-gray-600 mb-3 leading-relaxed">
                Border input harus memiliki rasio kontras 3:1 terhadap background. Gunakan `gray-300` minimal.
            </p>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">🌑</span>
            <h5 class="font-bold text-sm text-gray-900">Shadows</h5>
            <p class="text-xs text-gray-500 mt-2">Radius yang besar (XL) bekerja sangat baik dengan soft shadows.</p>
        </div>
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">📏</span>
            <h5 class="font-bold text-sm text-gray-900">Padding</h5>
            <p class="text-xs text-gray-500 mt-2">Semakin besar radius, semakin besar padding yang dibutuhkan agar konten tidak "terjepit".</p>
        </div>
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">✂️</span>
            <h5 class="font-bold text-sm text-gray-900">Overflow</h5>
            <p class="text-xs text-gray-500 mt-2">Selalu gunakan `overflow-hidden` pada container dengan radius jika ada gambar/child di dalamnya.</p>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Card Class</h4>
            <p class="text-xs text-gray-500 mb-4">rounded-2xl border</p>
            <button onclick="copyCode('code-card')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Input Class</h4>
            <p class="text-xs text-gray-500 mb-4">rounded-xl focus:ring</p>
            <button onclick="copyCode('code-input')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Dashed</h4>
            <p class="text-xs text-gray-500 mb-4">border-dashed</p>
            <button onclick="copyCode('code-dashed')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-l-coral-500 shadow-sm">
        <div>
            <h3 class="font-bold text-gray-900 text-lg">Need Structural Help?</h3>
            <p class="text-gray-600 text-sm mt-1">Confused about nested radius or border colors in dark mode?</p>
        </div>
        <div class="flex gap-4 w-full md:w-auto">
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-colors">Style Guide</button>
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-coral-500 text-white rounded-lg text-sm font-bold hover:bg-coral-600 shadow-sm shadow-coral-200 transition-colors">Contact Design Team</button>
        </div>
    </div>

    <div style="display: none;">
        <textarea id="code-card">
<div class="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
    </div>
        </textarea>

        <textarea id="code-input">
<input type="text" class="w-full rounded-xl border-gray-300 focus:border-coral-500 focus:ring-2 focus:ring-coral-500/20 transition-all">
        </textarea>

        <textarea id="code-dashed">
<div class="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 hover:border-coral-400 hover:bg-coral-50 transition-colors">
    </div>
        </textarea>
    </div>

    <script>
        function copyCode(elementId) {
            const copyText = document.getElementById(elementId);
            if (!copyText) return;

            navigator.clipboard.writeText(copyText.value).then(function() {
                const existingToast = document.getElementById('toast-notification');
                if(existingToast) existingToast.remove();

                const toast = document.createElement('div');
                toast.id = 'toast-notification';
                toast.className = 'fixed bottom-8 right-8 bg-gray-900 text-white px-5 py-4 rounded-xl shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border border-gray-700';
                toast.innerHTML = `
                    <div class="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white shrink-0">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <div>
                        <p class="font-bold text-sm">Snippet Copied!</p>
                        <p class="text-xs text-gray-400 mt-0.5">Ready to paste into your project.</p>
                    </div>
                `;
                document.body.appendChild(toast);
                requestAnimationFrame(() => toast.classList.remove('translate-y-20'));
                setTimeout(() => {
                    toast.classList.add('translate-y-20', 'opacity-0');
                    setTimeout(() => toast.remove(), 500);
                }, 2000);
            });
        }
    </script>

</section>
