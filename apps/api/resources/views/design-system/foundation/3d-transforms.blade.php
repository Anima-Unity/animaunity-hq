<section id="3d-transforms" class="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-20 font-sans text-gray-900">

    <header class="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-8 gap-6">
        <div class="flex items-start gap-6">
            <div class="w-16 h-16 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-lg flex-shrink-0">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
            </div>
            <div>
                <h1 class="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">3D Transforms & Depth</h1>
                <p class="text-lg text-gray-500 mt-2 max-w-2xl">
                    Manipulasi elemen visual pada ruang 3 dimensi menggunakan Perspective, Rotation, dan Z-Index Translation untuk menciptakan kedalaman yang imersif.
                </p>
            </div>
        </div>
        <div class="flex gap-2">
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">utilities.transform</span>
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">v1.0</span>
        </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-12 border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div class="lg:col-span-7 bg-gray-50 p-8 md:p-16 flex flex-col items-center justify-center relative group min-h-[400px] overflow-hidden">
            <div class="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 pointer-events-none"></div>
            
            <div class="relative w-48 h-48 [perspective:1000px] group/iso cursor-pointer z-10">
                <div class="relative w-full h-full transition-all duration-700 ease-out [transform-style:preserve-3d] [transform:rotateX(60deg)_rotateZ(-45deg)] group-hover/iso:[transform:rotateX(55deg)_rotateZ(-40deg)]">
                    <div class="absolute inset-0 bg-gray-800 rounded-2xl shadow-xl border border-gray-700 transition-all duration-500 group-hover/iso:shadow-2xl"></div>
                    <div class="absolute inset-0 bg-coral-500/90 rounded-2xl shadow-lg border border-coral-400 transition-all duration-500 [transform:translateZ(30px)] group-hover/iso:[transform:translateZ(60px)]"></div>
                    <div class="absolute inset-0 bg-white rounded-2xl shadow-xl border border-gray-100 flex items-center justify-center transition-all duration-500 [transform:translateZ(60px)] group-hover/iso:[transform:translateZ(120px)]">
                        <span class="font-bold text-gray-900 text-xl -rotate-45 transform">Hover Me</span>
                    </div>
                </div>
            </div>

            <div class="absolute bottom-10 right-10 text-[10px] font-mono text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                translateZ: 120px
            </div>
        </div>

        <div class="lg:col-span-5 bg-white p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col justify-between">
            <div class="space-y-8">
                <div>
                    <h3 class="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                        <span class="w-2 h-2 rounded-full bg-coral-500"></span>
                        Concept & Rationale
                    </h3>
                    <p class="text-sm text-gray-600 leading-relaxed">
                        3D Transforms digunakan untuk memberikan feedback taktil dan hierarki visual. Kami menggunakan pendekatan <strong>CSS-first</strong> (tanpa WebGL berat) untuk performa maksimal dan transisi yang halus pada GPU.
                    </p>
                </div>
                
                <div>
                    <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Core Properties</h3>
                    <ul class="space-y-3">
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Parent Perspective</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">1000px - 1500px</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Transform Style</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">preserve-3d</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Backface Visibility</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">hidden</span>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div class="mt-8">
                <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Implementation</h3>
                <button onclick="copyCode('code-iso')" class="w-full group relative flex items-center justify-between bg-gray-900 text-white px-4 py-3 rounded-lg text-xs font-mono hover:bg-gray-800 transition-all active:scale-[0.98]">
                    <span class="truncate mr-4">transform: rotateX(60deg) rotateZ(-45deg)</span>
                    <span class="opacity-50 group-hover:opacity-100 font-sans font-bold">COPY</span>
                </button>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-48 bg-gray-50 flex items-center justify-center border-b border-gray-100 relative p-4">
                 <div class="group/card w-24 h-32 [perspective:1000px]">
                    <div class="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover/card:[transform:rotateY(180deg)]">
                        <div class="absolute inset-0 bg-white border border-gray-200 shadow-sm rounded-lg flex items-center justify-center [backface-visibility:hidden]">Front</div>
                        <div class="absolute inset-0 bg-coral-500 text-white rounded-lg flex items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden]">Back</div>
                    </div>
                </div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Flip Card</h4>
                <p class="text-xs text-gray-500 mb-3">Reveal info on hover.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">rotate-y-180</code>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-48 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-4">
                <div class="relative group/btn cursor-pointer">
                    <div class="relative z-10 bg-gray-900 text-white text-xs font-bold py-2 px-6 rounded-lg transition-transform duration-100 active:translate-y-[4px]">Click Me</div>
                    <div class="absolute inset-0 bg-gray-600 rounded-lg translate-y-[4px] z-0"></div>
                </div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Chunky Button</h4>
                <p class="text-xs text-gray-500 mb-3">Physical press feel.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">active:translate-y</code>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-48 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-4">
                <div class="relative w-20 h-28 [perspective:1000px] group/book">
                    <div class="absolute inset-0 bg-white border border-gray-200 rounded-r shadow-sm"></div>
                    <div class="absolute inset-0 bg-coral-500 rounded-r origin-left transition-all duration-500 group-hover/book:[transform:rotateY(-140deg)]"></div>
                </div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Hinge / Door</h4>
                <p class="text-xs text-gray-500 mb-3">Opens from left edge.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">origin-left</code>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-48 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-4 overflow-hidden">
                <div class="w-32 h-20 bg-white border border-gray-200 rounded shadow-md transition-all duration-500 [transform:perspective(500px)_rotateX(20deg)] group-hover:[transform:perspective(500px)_rotateX(0deg)]"></div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Recessed Tilt</h4>
                <p class="text-xs text-gray-500 mb-3">For browser mockups.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">rotate-x-20</code>
            </div>
        </div>
    </div>

    <div class="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
                <thead class="bg-gray-50 text-gray-900 font-bold border-b border-gray-200">
                    <tr>
                        <th class="p-5 w-1/4">Feature / Property</th>
                        <th class="p-5 w-1/4">CSS / Tailwind</th>
                        <th class="p-5 w-1/4">Value</th>
                        <th class="p-5">Usage Note</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 bg-white">
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Scene Depth</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">perspective-[n]</code></td>
                        <td class="p-5 text-gray-500">1000px (Standard)</td>
                        <td class="p-5 text-gray-600">Semakin kecil nilai, semakin ekstrim distorsinya.</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">3D Context</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">transform-style</code></td>
                        <td class="p-5 text-gray-500">preserve-3d</td>
                        <td class="p-5 text-gray-600">Wajib ada pada parent jika child memiliki rotasi 3D.</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Double Sided</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">backface-visibility</code></td>
                        <td class="p-5 text-gray-500">hidden</td>
                        <td class="p-5 text-gray-600">Gunakan untuk menyembunyikan sisi belakang elemen saat diputar.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-8 bg-white border border-gray-200 rounded-xl relative overflow-hidden group">
            <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 block">Light Mode Depth</span>
            <div class="flex gap-4 items-end h-24">
                <div class="w-16 h-16 bg-white border border-gray-200 rounded shadow-sm"></div>
                <div class="w-16 h-16 bg-white border border-gray-200 rounded shadow-md -translate-y-2"></div>
                <div class="w-16 h-16 bg-white border border-gray-200 rounded shadow-xl -translate-y-4"></div>
            </div>
            <p class="text-sm text-gray-600 mt-4">Pada light mode, kedalaman (Z-axis) direpresentasikan dengan <strong>intensitas drop-shadow</strong>.</p>
        </div>
        
        <div class="p-8 bg-gray-900 border border-gray-800 rounded-xl relative overflow-hidden group">
            <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 block">Dark Mode Depth</span>
            <div class="flex gap-4 items-end h-24">
                <div class="w-16 h-16 bg-gray-800 rounded border border-gray-700"></div>
                <div class="w-16 h-16 bg-gray-800 rounded border-t border-gray-600 -translate-y-2 bg-gradient-to-b from-gray-700 to-gray-800"></div>
                <div class="w-16 h-16 bg-gray-800 rounded border-t border-gray-500 -translate-y-4 bg-gradient-to-b from-gray-600 to-gray-800"></div>
            </div>
            <p class="text-sm text-gray-400 mt-4">Pada dark mode, kedalaman dimanipulasi menggunakan <strong>top-highlight (border)</strong> dan <strong>gradient</strong>.</p>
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
                    <span>Gunakan <strong>Hardware Acceleration</strong> (translateZ, rotate3d) agar animasi smooth di 60fps.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Batasi durasi animasi flip/rotate antara <strong>300ms - 600ms</strong> agar tidak terasa lambat.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Hormati user setting <strong>prefers-reduced-motion</strong> dengan menonaktifkan transform berat.</span>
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
                    <span>Hindari merotasi elemen berisi teks panjang (sulit dibaca saat miring/terdistorsi).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Jangan lupa menambahkan <strong>z-index</strong> yang sesuai saat elemen "melayang" ke atas.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Hindari nesting 3D transform terlalu dalam (browser rendering cost tinggi).</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg overflow-hidden">
                <p class="text-xs text-center p-2 [transform:rotateX(70deg)]">Can you read this text easily?</p>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Illegible Text
            </div>
        </div>
        
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <div class="w-10 h-10 bg-red-200 [transform:rotate(10deg)]">
                     <div class="w-10 h-10 bg-red-400 [transform:rotate(10deg)]"></div>
                </div>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Unnecessary Nesting
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <div class="w-16 h-16 bg-gray-300 [transform:rotateY(45deg)]"></div>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Flat (No Perspective)
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <div class="w-16 h-16 bg-gray-300 animate-spin"></div>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Dizzying Motion
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-gray-900 text-white rounded-2xl p-8 shadow-xl">
            <h3 class="flex items-center gap-3 font-bold text-lg mb-6">
                <span class="w-1.5 h-6 bg-coral-500 rounded-full"></span>
                The Stacking Context
            </h3>
            <p class="text-gray-400 text-sm mb-4">
                Menggunakan <code>translateZ</code> atau <code>transform</code> akan membuat Stacking Context baru. Ini berarti elemen tersebut mungkin muncul di atas elemen lain meskipun z-indexnya lebih kecil secara global.
            </p>
            <div class="bg-gray-950 rounded-lg p-5 font-mono text-xs leading-relaxed text-blue-400 border border-gray-800 shadow-inner">
                /* Forces Hardware Acceleration */<br>
                .element {<br>
                &nbsp;&nbsp;transform: translateZ(0);<br>
                &nbsp;&nbsp;backface-visibility: hidden;<br>
                }
            </div>
        </div>

        <div class="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <h3 class="flex items-center gap-3 font-bold text-lg text-gray-900 mb-6">
                <span class="w-1.5 h-6 bg-coral-500 rounded-full"></span>
                Perspective Origin
            </h3>
            <p class="text-sm text-gray-600 mb-4">
                Titik hilang (vanishing point) secara default ada di tengah (center). Anda bisa mengubahnya untuk melihat objek dari sisi berbeda.
            </p>
            <div class="grid grid-cols-3 gap-2 text-xs text-center font-mono text-gray-500">
                <div class="p-2 bg-gray-100 rounded">left top</div>
                <div class="p-2 bg-gray-100 rounded">center</div>
                <div class="p-2 bg-gray-100 rounded">right bottom</div>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm md:col-span-2">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Reduced Motion Support</h4>
            <p class="text-sm text-gray-600 mb-3 leading-relaxed">
                Beberapa pengguna mengalami pusing (vestibular disorders) dengan animasi paralaks atau 3D yang intens. Selalu sediakan fallback.
            </p>
            <div class="bg-gray-50 border border-gray-200 p-3 rounded text-xs font-mono text-gray-600">
                @media (prefers-reduced-motion: reduce) {<br>
                &nbsp;&nbsp;.card { transform: none !important; }<br>
                }
            </div>
        </div>
        
        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Focus States</h4>
            <p class="text-sm text-gray-600 mb-3 leading-relaxed">
                Pastikan elemen yang diputar (seperti Flip Card) tetap bisa diakses keyboard (Tab). Jika sisi belakang berisi link, pastikan link tersebut tidak focusable saat sisi belakang tersembunyi.
            </p>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="border border-gray-200 rounded-xl p-8 bg-gray-50 hover:bg-white hover:shadow-md transition-all">
            <h4 class="flex items-center gap-3 font-bold text-gray-900 mb-6 text-xl">
                <span class="text-2xl">✨</span> Hero Sections
            </h4>
            <ul class="text-sm text-gray-600 space-y-3">
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span>Gunakan Isometric Illustrations untuk menjelaskan arsitektur sistem atau flow.</span>
                </li>
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span>Animasi float (naik turun perlahan) untuk kesan "hidup".</span>
                </li>
            </ul>
        </div>

        <div class="border border-gray-200 rounded-xl p-8 bg-gray-50 hover:bg-white hover:shadow-md transition-all">
            <h4 class="flex items-center gap-3 font-bold text-gray-900 mb-6 text-xl">
                <span class="text-2xl">👆</span> Interactive States
            </h4>
            <ul class="text-sm text-gray-600 space-y-3">
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span>Tombol "Tekan" (Translate Y) untuk aksi penting (CTA).</span>
                </li>
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span>Hover card tilt ringan (max 5-10 derajat) untuk feedback kursor.</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">👻</span>
            <h5 class="font-bold text-sm text-gray-900">Shadows</h5>
            <p class="text-xs text-gray-500 mt-2">Bayangan harus semakin besar dan blur saat elemen naik (translateZ/Y).</p>
        </div>
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">⏱️</span>
            <h5 class="font-bold text-sm text-gray-900">Transition Duration</h5>
            <p class="text-xs text-gray-500 mt-2">Gunakan 'ease-out' atau 'spring' curve, hindari 'linear' untuk gerak 3D.</p>
        </div>
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">🎨</span>
            <h5 class="font-bold text-sm text-gray-900">Gradients</h5>
            <p class="text-xs text-gray-500 mt-2">Gradient membantu mendefinisikan bentuk 3D saat tidak ada pencahayaan real-time.</p>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Flip Card</h4>
            <p class="text-xs text-gray-500 mb-4">HTML + Tailwind Classes</p>
            <button onclick="copyCode('code-flip')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Isometric</h4>
            <p class="text-xs text-gray-500 mb-4">HTML + Tailwind Classes</p>
            <button onclick="copyCode('code-iso')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy 3D Button</h4>
            <p class="text-xs text-gray-500 mb-4">HTML + Tailwind Classes</p>
            <button onclick="copyCode('code-btn')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-l-coral-500 shadow-sm">
        <div>
            <h3 class="font-bold text-gray-900 text-lg">Need Animation Help?</h3>
            <p class="text-gray-600 text-sm mt-1">Struggling with Z-index stacking or janky animations? Check the performance guide or ask the team.</p>
        </div>
        <div class="flex gap-4 w-full md:w-auto">
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-colors">Performance Guide</button>
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-coral-500 text-white rounded-lg text-sm font-bold hover:bg-coral-600 shadow-sm shadow-coral-200 transition-colors">Contact Design Team</button>
        </div>
    </div>

    <div style="display: none;">
        <textarea id="code-flip">
<div class="group w-48 h-64 [perspective:1000px]">
    <div class="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        <div class="absolute inset-0 bg-white [backface-visibility:hidden]">Front</div>
        <div class="absolute inset-0 bg-gray-900 text-white [transform:rotateY(180deg)] [backface-visibility:hidden]">Back</div>
    </div>
</div>
        </textarea>

        <textarea id="code-iso">
<div class="relative w-48 h-48 [perspective:1000px] group">
    <div class="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] [transform:rotateX(60deg)_rotateZ(-45deg)] group-hover:[transform:rotateX(55deg)_rotateZ(-40deg)]">
        <div class="absolute inset-0 bg-gray-800"></div>
        <div class="absolute inset-0 bg-coral-500 [transform:translateZ(30px)] group-hover:[transform:translateZ(60px)]"></div>
        <div class="absolute inset-0 bg-white [transform:translateZ(60px)] group-hover:[transform:translateZ(120px)]"></div>
    </div>
</div>
        </textarea>

        <textarea id="code-btn">
<div class="relative group cursor-pointer">
    <div class="relative z-10 bg-coral-500 text-white py-2 px-6 rounded-lg transition-transform duration-100 active:translate-y-[4px]">Click Me</div>
    <div class="absolute inset-0 bg-coral-700 rounded-lg translate-y-[4px] z-0"></div>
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
