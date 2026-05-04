<section id="decorations" class="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-20 font-sans text-gray-900">

    <header class="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-8 gap-6">
        <div class="flex items-start gap-6">
            <div class="w-16 h-16 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-lg flex-shrink-0">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>
            </div>
            <div>
                <h1 class="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Visual Decorations</h1>
                <p class="text-lg text-gray-500 mt-2 max-w-2xl">
                    Koleksi pola latar belakang, gradien mesh, dan elemen artistik untuk memperkaya UI tanpa mengorbankan fungsionalitas dan kebersihan layout.
                </p>
            </div>
        </div>
        <div class="flex gap-2">
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">utilities.patterns</span>
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">v1.2</span>
        </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-12 border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div class="lg:col-span-7 relative bg-white flex items-center justify-center overflow-hidden min-h-[400px]">
            <div class="absolute inset-0 w-full h-full bg-white">
                <div class="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
                <div class="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
                <div class="absolute -bottom-8 left-20 w-72 h-72 bg-coral-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000"></div>
            </div>

            <div class="relative z-10 p-8 bg-white/30 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl max-w-sm text-center">
                <h2 class="text-3xl font-extrabold text-gray-900 mb-2">Ambient Mesh</h2>
                <p class="text-gray-700 font-medium">Warm, Organic, & Fluid.</p>
                <div class="mt-6 flex gap-2 justify-center">
                    <span class="px-3 py-1 bg-white/50 rounded-full text-xs font-bold text-gray-800">blur-2xl</span>
                    <span class="px-3 py-1 bg-white/50 rounded-full text-xs font-bold text-gray-800">mix-blend-multiply</span>
                </div>
            </div>
            
            <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light pointer-events-none"></div>
        </div>

        <div class="lg:col-span-5 bg-white p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col justify-between">
            <div class="space-y-8">
                <div>
                    <h3 class="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                        <span class="w-2 h-2 rounded-full bg-coral-500"></span>
                        Concept & Rationale
                    </h3>
                    <p class="text-sm text-gray-600 leading-relaxed">
                        Elemen "Organic Blob" merepresentasikan sisi <em>"Heartbeat"</em> dari brand Anima. Bentuk yang cair dan warna hangat menciptakan kesan ramah dan dinamis, kontras dengan struktur grid layout yang teknikal.
                    </p>
                </div>
                
                <div>
                    <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Composition Layers</h3>
                    <ul class="space-y-3">
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">1. Base Layer</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">bg-white</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">2. Shape Layer</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">mix-blend-multiply + blur-2xl</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">3. Texture (Optional)</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">Noise SVG / Glass</span>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div class="mt-8">
                <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Implementation</h3>
                <button onclick="copyCode('code-blob')" class="w-full group relative flex items-center justify-between bg-gray-900 text-white px-4 py-3 rounded-lg text-xs font-mono hover:bg-gray-800 transition-all active:scale-[0.98]">
                    <span class="truncate mr-4">Copy HTML Structure</span>
                    <span class="opacity-50 group-hover:opacity-100 font-sans font-bold">COPY</span>
                </button>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-40 relative bg-gray-50 flex items-center justify-center border-b border-gray-100 overflow-hidden">
                <div class="absolute inset-0 opacity-[0.5]" style="background-image: radial-gradient(#94a3b8 1px, transparent 1px); background-size: 20px 20px;"></div>
                <div class="relative bg-white px-3 py-1 rounded shadow-sm border border-gray-200 z-10 text-[10px] font-mono text-gray-500">
                    20px Grid
                </div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Micro Dots</h4>
                <p class="text-xs text-gray-500 mb-3">Technical background.</p>
                <button onclick="copyCode('code-dots')" class="text-[10px] font-bold text-coral-600 hover:underline flex items-center gap-1">
                    Copy CSS <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                </button>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-40 relative bg-white flex items-center justify-center border-b border-gray-100 overflow-hidden">
                <div class="absolute inset-0" style="background-image: linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px); background-size: 40px 40px;"></div>
                <div class="relative bg-white px-3 py-1 rounded shadow-sm border border-gray-200 z-10 text-[10px] font-mono text-gray-500">
                    40px Grid
                </div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Square Grid</h4>
                <p class="text-xs text-gray-500 mb-3">Dashboard layout feel.</p>
                <button onclick="copyCode('code-grid')" class="text-[10px] font-bold text-coral-600 hover:underline flex items-center gap-1">
                    Copy CSS <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                </button>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-gradient-to-br from-coral-100 to-white flex flex-col">
            <div class="h-40 relative flex items-center justify-center p-4">
                 <div class="relative bg-white/40 backdrop-blur-md border border-white/50 shadow-lg rounded-xl p-4 w-full max-w-[140px] text-center">
                    <div class="w-8 h-8 bg-white/50 rounded-full mx-auto mb-2 shadow-sm"></div>
                    <div class="h-2 bg-white/50 rounded w-3/4 mx-auto"></div>
                </div>
            </div>
            <div class="p-5 bg-white border-t border-gray-100">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Glass Effect</h4>
                <p class="text-xs text-gray-500 mb-3">Backdrop blur overlay.</p>
                <button onclick="copyCode('code-glass')" class="text-[10px] font-bold text-coral-600 hover:underline flex items-center gap-1">
                    Copy Utility <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                </button>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-40 relative flex items-center justify-center p-4 bg-gray-50 overflow-hidden">
                <div class="absolute top-0 right-0 overflow-hidden h-20 w-20 pointer-events-none">
                    <div class="absolute transform rotate-45 bg-coral-500 text-white text-[9px] font-bold py-1 right-[-35px] top-[26px] w-[150px] text-center shadow-sm z-10">
                        NEW
                    </div>
                </div>
                <div class="w-16 h-16 bg-white border border-gray-200 rounded-lg shadow-sm"></div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Corner Ribbon</h4>
                <p class="text-xs text-gray-500 mb-3">Status indicator.</p>
                <button onclick="copyCode('code-ribbon')" class="text-[10px] font-bold text-coral-600 hover:underline flex items-center gap-1">
                    Copy HTML <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                </button>
            </div>
        </div>
    </div>

    <div class="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
                <thead class="bg-gray-50 text-gray-900 font-bold border-b border-gray-200">
                    <tr>
                        <th class="p-5 w-1/4">Decoration Type</th>
                        <th class="p-5 w-1/4">CSS Property</th>
                        <th class="p-5 w-1/4">Value / Class</th>
                        <th class="p-5">Usage Note</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 bg-white">
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Gradient Text</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">bg-clip-text</code></td>
                        <td class="p-5 text-gray-500 text-xs font-mono">text-transparent bg-gradient-to-r</td>
                        <td class="p-5 text-gray-600">Gunakan pada H1/H2 untuk emphasis brand.</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Glassmorphism</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">backdrop-filter</code></td>
                        <td class="p-5 text-gray-500 text-xs font-mono">backdrop-blur-md bg-white/60</td>
                        <td class="p-5 text-gray-600">Perlu browser support check (fallback solid color).</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Pattern Blend</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">mix-blend-mode</code></td>
                        <td class="p-5 text-gray-500 text-xs font-mono">multiply / overlay</td>
                        <td class="p-5 text-gray-600">Agar pattern menyatu dengan background color.</td>
                    </tr>
                </tbody>
            </table>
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
                    <span>Gunakan <strong>mix-blend-multiply</strong> pada blob warna agar tumpang tindih warna terlihat natural (seperti cat air).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Pastikan teks di atas pattern/gradient memiliki <strong>kontras tinggi</strong> atau gunakan shadow/backdrop-blur.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Gunakan <strong>pointer-events-none</strong> pada elemen dekoratif absolute agar tidak menghalangi klik user.</span>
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
                    <span>Jangan gunakan <strong>backdrop-blur</strong> secara berlebihan (heavy GPU usage), terutama di mobile.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Hindari menaruh teks panjang di atas background pattern yang "ramai" (dots/grid).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Jangan gunakan warna murni (pure red/blue) untuk dekorasi, gunakan varian pastel/soft.</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg relative overflow-hidden">
                <div class="absolute inset-0 bg-blue-500 opacity-100"></div>
                <div class="absolute inset-0 bg-red-500 opacity-50"></div>
                <span class="relative z-10 text-white font-bold bg-black/50 px-2">Muddy Color</span>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Wrong Blend Mode
            </div>
        </div>
        
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg relative overflow-hidden">
                 <div class="absolute inset-0" style="background-image: radial-gradient(black 2px, transparent 2px); background-size: 10px 10px;"></div>
                 <p class="relative z-10 text-xs text-gray-800 text-center font-bold">Can you read this text?</p>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Busy Background
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg relative">
                 <div class="w-full h-full backdrop-blur-3xl bg-white/10"></div>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Invisible Glass
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg p-2">
                 <h1 class="text-lg font-bold bg-clip-text text-transparent bg-gray-200">Invisible Text</h1>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Low Contrast
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-1 gap-8">
        <div class="bg-gray-900 text-white rounded-2xl p-8 shadow-xl border border-gray-800 relative group">
            <div class="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
                <div class="flex items-center gap-3">
                    <span class="text-2xl">⚙️</span>
                    <div>
                        <h3 class="font-bold text-lg">Animation Config</h3>
                        <p class="text-xs text-gray-400">Required for Organic Blob Animation</p>
                    </div>
                </div>
                <button onclick="copyCode('config-blob')" class="text-xs bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded text-gray-300 transition-colors">Copy Config</button>
            </div>
            
            <pre id="config-blob" class="font-mono text-xs text-gray-300 leading-relaxed overflow-x-auto p-4 bg-gray-950 rounded-lg border border-gray-800 selection:bg-coral-500/30">
theme: {
  extend: {
    animation: {
      blob: <span class="text-green-400">"blob 7s infinite"</span>,
    },
    keyframes: {
      blob: {
        <span class="text-blue-300">"0%"</span>: {
          transform: "translate(0px, 0px) scale(1)",
        },
        <span class="text-blue-300">"33%"</span>: {
          transform: "translate(30px, -50px) scale(1.1)",
        },
        <span class="text-blue-300">"66%"</span>: {
          transform: "translate(-20px, 20px) scale(0.9)",
        },
        <span class="text-blue-300">"100%"</span>: {
          transform: "translate(0px, 0px) scale(1)",
        },
      },
    },
  },
}</pre>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm md:col-span-2">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Purely Decorative</h4>
            <p class="text-sm text-gray-600 mb-3 leading-relaxed">
                Elemen dekoratif seperti blob dan pattern tidak boleh diakses oleh screen reader. Gunakan atribut <code>aria-hidden="true"</code> pada container dekorasi.
            </p>
        </div>
        
        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Reduced Motion</h4>
            <p class="text-sm text-gray-600 mb-3 leading-relaxed">
                Blob animation harus berhenti atau fade-out jika user mengaktifkan "Reduced Motion".
            </p>
            <code class="text-[10px] bg-gray-100 px-2 py-1 rounded">motion-reduce:animate-none</code>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Dot Pattern</h4>
            <p class="text-xs text-gray-500 mb-4">CSS Background</p>
            <button onclick="copyCode('code-dots')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy CSS</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Blob HTML</h4>
            <p class="text-xs text-gray-500 mb-4">Div Structure</p>
            <button onclick="copyCode('code-blob')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Ribbon</h4>
            <p class="text-xs text-gray-500 mb-4">HTML Structure</p>
            <button onclick="copyCode('code-ribbon')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-l-coral-500 shadow-sm">
        <div>
            <h3 class="font-bold text-gray-900 text-lg">Need Asset Help?</h3>
            <p class="text-gray-600 text-sm mt-1">Looking for SVG icons or specific illustration assets?</p>
        </div>
        <div class="flex gap-4 w-full md:w-auto">
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-colors">Asset Library</button>
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-coral-500 text-white rounded-lg text-sm font-bold hover:bg-coral-600 shadow-sm shadow-coral-200 transition-colors">Contact Design Team</button>
        </div>
    </div>

    <div style="display: none;">
        <textarea id="code-dots">background-image: radial-gradient(#94a3b8 1px, transparent 1px); background-size: 20px 20px;</textarea>
        
        <textarea id="code-grid">background-image: linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px); background-size: 40px 40px;</textarea>
        
        <textarea id="code-blob">
<div class="relative w-full h-80 overflow-hidden bg-white">
    <div class="absolute top-0 left-0 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
    <div class="absolute top-0 right-0 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
    <div class="absolute -bottom-8 left-20 w-64 h-64 bg-coral-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000"></div>
</div>
        </textarea>

        <textarea id="code-glass">bg-white/60 backdrop-blur-md border border-white/40 shadow-xl</textarea>

        <textarea id="code-gradient-text">text-transparent bg-clip-text bg-gradient-to-r from-coral-500 to-pink-600</textarea>

        <textarea id="code-ribbon">
<div class="absolute top-0 right-0 overflow-hidden h-24 w-24 pointer-events-none">
    <div class="absolute transform rotate-45 bg-coral-500 text-white text-[10px] font-bold py-1 right-[-35px] top-[32px] w-[170px] text-center shadow-sm">
        NEW
    </div>
</div>
        </textarea>
    </div>

    <script>
        function copyCode(elementId) {
            const copyText = document.getElementById(elementId);
            if (!copyText) return;

            const textToCopy = copyText.tagName === 'PRE' ? copyText.innerText : copyText.value;

            navigator.clipboard.writeText(textToCopy).then(function() {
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
