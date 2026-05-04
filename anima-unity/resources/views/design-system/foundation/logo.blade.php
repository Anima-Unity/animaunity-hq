{{-- SECTION 0: SYSTEM IDENTITY (The Logo) --}}
<section id="identity">
    <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-3 h-3 rounded-full bg-gray-900 shadow-sm ring-2 ring-white"></span>
                The System Identity
            </h3>
            <p class="text-sm text-gray-500 mt-1">Simbol visual yang merepresentasikan Anima Design System secara keseluruhan.</p>
        </div>
    </div>

    {{-- PRIMARY LOGO SHOWCASE --}}
    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col lg:flex-row h-full group hover:shadow-md transition-shadow duration-300 relative mb-8">
        
        {{-- Preview Area (Left - Large) --}}
        <div class="lg:w-3/5 min-h-[400px] bg-gray-50/80 border-b lg:border-b-0 lg:border-r border-gray-100 flex items-center justify-center relative p-8 overflow-hidden">
            {{-- Background Grid Effect --}}
            <div class="absolute inset-0 opacity-[0.05]" style="background-image: linear-gradient(to right, #64748b 1px, transparent 1px), linear-gradient(to bottom, #64748b 1px, transparent 1px); background-size: 40px 40px;"></div>
            <div class="absolute inset-0 bg-gradient-to-t from-gray-50 via-transparent to-transparent"></div>
            
            {{-- THE LOGO SHOWCASE --}}
            <div class="relative z-10 group/logo select-none flex flex-col items-center">
                
                {{-- Logo Mark --}}
                <div class="relative w-48 h-48 bg-white rounded-3xl shadow-xl border border-gray-100 p-3 grid grid-cols-2 gap-3 transition-transform duration-500 group-hover/logo:scale-105 group-hover/logo:shadow-2xl overflow-hidden">
                    {{-- The Blocks --}}
                    <div class="bg-coral-500 rounded-2xl shadow-inner relative overflow-hidden group-hover/logo:bg-coral-600 transition-colors">
                        <div class="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-50"></div>
                    </div>
                    <div class="bg-gray-200 rounded-2xl shadow-inner relative overflow-hidden">
                         <div class="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-50"></div>
                    </div>
                    <div class="bg-gray-300 rounded-2xl shadow-inner relative overflow-hidden">
                         <div class="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent opacity-50"></div>
                    </div>
                    <div class="bg-gray-200 rounded-2xl shadow-inner relative overflow-hidden">
                         <div class="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-50"></div>
                    </div>

                    {{-- Shine Effect --}}
                     <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent -translate-x-full group-hover/logo:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"></div>
                </div>

                {{-- Logo Text (Logotype) --}}
                <div class="mt-6 text-center">
                    <h2 class="text-3xl font-extrabold text-gray-900 tracking-tight">Anima<span class="text-coral-600">DS</span></h2>
                    <p class="text-sm text-gray-500 font-mono mt-1 tracking-widest uppercase">Design System</p>
                </div>

                {{-- Annotation Points --}}
                {{-- Horizontal Gap --}}
                <div class="absolute top-[105px] left-1/2 -translate-x-1/2 flex flex-col items-center w-[180px]">
                     <div class="h-3 border-l border-r border-gray-400 w-full relative top-[6px]"></div>
                     <div class="w-full border-t border-dashed border-gray-400 relative"></div>
                     <span class="bg-gray-900 text-white text-[9px] font-bold px-2 py-0.5 rounded-full absolute top-[-8px]">12px Gap (Scaled)</span>
                </div>
                 {{-- Corner Radius --}}
                <div class="absolute bottom-[110px] left-[60px]">
                     <svg class="w-8 h-8 text-coral-500 absolute top-[-4px] left-[-4px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/></svg>
                     <span class="bg-coral-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full absolute left-5 top-1 whitespace-nowrap">Rounded-2xl</span>
                </div>
            </div>
        </div>

        {{-- Specs Area (Right) --}}
        <div class="lg:w-2/5 p-8 flex flex-col justify-center bg-white relative z-20">
            <div class="mb-6">
                <h4 class="font-bold text-gray-900 text-xl mb-2">Concept & Rationale</h4>
                <p class="text-sm text-gray-500 leading-relaxed">
                    Logo "The Grid Block" merepresentasikan fondasi dari Anima Design System. Struktur 2x2 melambangkan komponen yang modular dan terorganisir.
                </p>
                <p class="text-sm text-gray-500 leading-relaxed mt-3">
                    Blok berwarna <strong>Coral (Primary)</strong> di kiri atas menandakan fokus, elemen aktif, dan titik awal dari setiap kreasi di dalam sistem.
                </p>
            </div>
            
            <ul class="space-y-4 mb-8 border-t border-b border-gray-100 py-6">
                 <li class="flex items-center justify-between">
                    <strong class="text-sm text-gray-900">Aspect Ratio</strong>
                    <span class="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">1:1 (Square)</span>
                </li>
                <li class="flex items-center justify-between">
                    <strong class="text-sm text-gray-900">Grid Structure</strong>
                    <span class="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">2x2 Matrix</span>
                </li>
                 <li class="flex items-center justify-between">
                    <strong class="text-sm text-gray-900">Corner Radius</strong>
                    <span class="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">Proportional (Rounded-xl/2xl)</span>
                </li>
                 <li class="flex items-center justify-between">
                    <strong class="text-sm text-gray-900">Color Palette</strong>
                    <div class="flex gap-1">
                        <span class="w-4 h-4 bg-coral-500 rounded-full ring-1 ring-gray-200"></span>
                        <span class="w-4 h-4 bg-gray-300 rounded-full ring-1 ring-gray-200"></span>
                        <span class="w-4 h-4 bg-gray-200 rounded-full ring-1 ring-gray-200"></span>
                    </div>
                </li>
            </ul>

            <div class="mt-auto space-y-3">
                <p class="text-xs text-gray-500 font-bold mb-2">Usage Implementation</p>
                 {{-- Small Size (Header/Nav) --}}
                 <div class="flex items-center gap-4 p-3 border border-gray-100 rounded-lg bg-gray-50/50">
                    <div class="w-8 h-8 bg-white rounded-lg shadow-sm border border-gray-200/80 p-1 grid grid-cols-2 gap-[2px]">
                        <div class="bg-coral-500 rounded-[3px]"></div>
                        <div class="bg-gray-200 rounded-[3px]"></div>
                        <div class="bg-gray-300 rounded-[3px]"></div>
                        <div class="bg-gray-200 rounded-[3px]"></div>
                    </div>
                    <div>
                        <p class="text-xs font-bold text-gray-900">Small (e.g., Navbar)</p>
                        <p class="text-[10px] text-gray-500 font-mono">w-8 h-8 (32px)</p>
                    </div>
                 </div>
                 
                 <button onclick="copyCode('code-logo-component')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95 bg-white">
                    <span>💠</span> Copy Logo Component HTML
                </button>
            </div>
        </div>
    </div>

    {{-- LOGO VARIATIONS --}}
    <div class="mb-8">
        <h4 class="font-bold text-gray-900 text-lg mb-4">Logo Variations</h4>
        <div class="grid md:grid-cols-3 gap-4">
            
            {{-- Logo Mark Only --}}
            <div class="border border-gray-200 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
                <div class="flex justify-center mb-4 bg-gray-50 rounded-lg p-8">
                    <div class="w-20 h-20 bg-white rounded-2xl shadow-md border border-gray-100 p-2 grid grid-cols-2 gap-2">
                        <div class="bg-coral-500 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                        <div class="bg-gray-300 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                    </div>
                </div>
                <h5 class="font-bold text-sm text-gray-900 mb-1">Logo Mark</h5>
                <p class="text-xs text-gray-500">Icon only, untuk favicon, app icon, atau space terbatas</p>
                <div class="mt-3 text-xs font-mono text-gray-400">Minimum: 24×24px</div>
            </div>

            {{-- Horizontal Lockup --}}
            <div class="border border-gray-200 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
                <div class="flex justify-center items-center mb-4 bg-gray-50 rounded-lg p-8">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 bg-white rounded-xl shadow-md border border-gray-100 p-1.5 grid grid-cols-2 gap-1">
                            <div class="bg-coral-500 rounded-lg"></div>
                            <div class="bg-gray-200 rounded-lg"></div>
                            <div class="bg-gray-300 rounded-lg"></div>
                            <div class="bg-gray-200 rounded-lg"></div>
                        </div>
                        <div class="text-left">
                            <div class="text-lg font-extrabold text-gray-900">Anima<span class="text-coral-600">DS</span></div>
                        </div>
                    </div>
                </div>
                <h5 class="font-bold text-sm text-gray-900 mb-1">Horizontal Lockup</h5>
                <p class="text-xs text-gray-500">Primary lockup untuk navigation bar, header, dan general use</p>
                <div class="mt-3 text-xs font-mono text-gray-400">Minimum: 120px width</div>
            </div>

            {{-- Vertical Lockup --}}
            <div class="border border-gray-200 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
                <div class="flex justify-center mb-4 bg-gray-50 rounded-lg p-8">
                    <div class="flex flex-col items-center gap-2">
                        <div class="w-16 h-16 bg-white rounded-2xl shadow-md border border-gray-100 p-2 grid grid-cols-2 gap-1.5">
                            <div class="bg-coral-500 rounded-xl"></div>
                            <div class="bg-gray-200 rounded-xl"></div>
                            <div class="bg-gray-300 rounded-xl"></div>
                            <div class="bg-gray-200 rounded-xl"></div>
                        </div>
                        <div class="text-center">
                            <div class="text-base font-extrabold text-gray-900">Anima<span class="text-coral-600">DS</span></div>
                        </div>
                    </div>
                </div>
                <h5 class="font-bold text-sm text-gray-900 mb-1">Vertical Lockup</h5>
                <p class="text-xs text-gray-500">Untuk splash screen, modal, atau layout vertikal</p>
                <div class="mt-3 text-xs font-mono text-gray-400">Minimum: 80px width</div>
            </div>
        </div>
    </div>

    {{-- SIZE SPECIFICATIONS --}}
    <div class="mb-8">
        <h4 class="font-bold text-gray-900 text-lg mb-4">Size Specifications</h4>
        <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table class="w-full text-sm">
                <thead class="bg-gray-50 border-b border-gray-200">
                    <tr>
                        <th class="text-left p-4 font-bold text-gray-900">Use Case</th>
                        <th class="text-left p-4 font-bold text-gray-900">Size (px)</th>
                        <th class="text-left p-4 font-bold text-gray-900">Tailwind Class</th>
                        <th class="text-center p-4 font-bold text-gray-900">Preview</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                    <tr class="hover:bg-gray-50">
                        <td class="p-4 text-gray-700">Favicon / Small Icon</td>
                        <td class="p-4 font-mono text-xs text-gray-600">24×24</td>
                        <td class="p-4 font-mono text-xs text-gray-600">w-6 h-6</td>
                        <td class="p-4 flex justify-center">
                            <div class="w-6 h-6 bg-white rounded-md shadow-sm border border-gray-200 p-0.5 grid grid-cols-2 gap-[1px]">
                                <div class="bg-coral-500 rounded-[2px]"></div>
                                <div class="bg-gray-200 rounded-[2px]"></div>
                                <div class="bg-gray-300 rounded-[2px]"></div>
                                <div class="bg-gray-200 rounded-[2px]"></div>
                            </div>
                        </td>
                    </tr>
                    <tr class="hover:bg-gray-50">
                        <td class="p-4 text-gray-700">Navigation Bar</td>
                        <td class="p-4 font-mono text-xs text-gray-600">32×32</td>
                        <td class="p-4 font-mono text-xs text-gray-600">w-8 h-8</td>
                        <td class="p-4 flex justify-center">
                            <div class="w-8 h-8 bg-white rounded-lg shadow-sm border border-gray-200 p-1 grid grid-cols-2 gap-[2px]">
                                <div class="bg-coral-500 rounded-[3px]"></div>
                                <div class="bg-gray-200 rounded-[3px]"></div>
                                <div class="bg-gray-300 rounded-[3px]"></div>
                                <div class="bg-gray-200 rounded-[3px]"></div>
                            </div>
                        </td>
                    </tr>
                    <tr class="hover:bg-gray-50">
                        <td class="p-4 text-gray-700">Standard / Medium</td>
                        <td class="p-4 font-mono text-xs text-gray-600">48×48</td>
                        <td class="p-4 font-mono text-xs text-gray-600">w-12 h-12</td>
                        <td class="p-4 flex justify-center">
                            <div class="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-200 p-1.5 grid grid-cols-2 gap-1">
                                <div class="bg-coral-500 rounded-md"></div>
                                <div class="bg-gray-200 rounded-md"></div>
                                <div class="bg-gray-300 rounded-md"></div>
                                <div class="bg-gray-200 rounded-md"></div>
                            </div>
                        </td>
                    </tr>
                    <tr class="hover:bg-gray-50">
                        <td class="p-4 text-gray-700">Large / Hero</td>
                        <td class="p-4 font-mono text-xs text-gray-600">96×96</td>
                        <td class="p-4 font-mono text-xs text-gray-600">w-24 h-24</td>
                        <td class="p-4 flex justify-center">
                            <div class="w-24 h-24 bg-white rounded-2xl shadow-md border border-gray-200 p-3 grid grid-cols-2 gap-2">
                                <div class="bg-coral-500 rounded-xl"></div>
                                <div class="bg-gray-200 rounded-xl"></div>
                                <div class="bg-gray-300 rounded-xl"></div>
                                <div class="bg-gray-200 rounded-xl"></div>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    {{-- COLOR MODES --}}
    <div class="mb-8">
        <h4 class="font-bold text-gray-900 text-lg mb-4">Color Modes & Backgrounds</h4>
        <div class="grid md:grid-cols-4 gap-4">
            
            {{-- On White --}}
            <div class="border border-gray-200 rounded-lg overflow-hidden">
                <div class="bg-white p-8 flex justify-center items-center min-h-[180px]">
                    <div class="w-16 h-16 bg-white rounded-2xl shadow-lg border border-gray-200 p-2 grid grid-cols-2 gap-1.5">
                        <div class="bg-coral-500 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                        <div class="bg-gray-300 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                    </div>
                </div>
                <div class="p-4 bg-gray-50 border-t border-gray-200">
                    <h5 class="font-bold text-xs text-gray-900">On White</h5>
                    <p class="text-xs text-gray-500 mt-1">Primary usage</p>
                </div>
            </div>

            {{-- On Light Gray --}}
            <div class="border border-gray-200 rounded-lg overflow-hidden">
                <div class="bg-gray-100 p-8 flex justify-center items-center min-h-[180px]">
                    <div class="w-16 h-16 bg-white rounded-2xl shadow-lg border border-gray-200 p-2 grid grid-cols-2 gap-1.5">
                        <div class="bg-coral-500 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                        <div class="bg-gray-300 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                    </div>
                </div>
                <div class="p-4 bg-gray-50 border-t border-gray-200">
                    <h5 class="font-bold text-xs text-gray-900">On Light Gray</h5>
                    <p class="text-xs text-gray-500 mt-1">Subtle backgrounds</p>
                </div>
            </div>

            {{-- On Dark --}}
            <div class="border border-gray-700 rounded-lg overflow-hidden">
                <div class="bg-gray-900 p-8 flex justify-center items-center min-h-[180px]">
                    <div class="w-16 h-16 bg-white rounded-2xl shadow-2xl border border-gray-700 p-2 grid grid-cols-2 gap-1.5">
                        <div class="bg-coral-500 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                        <div class="bg-gray-300 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                    </div>
                </div>
                <div class="p-4 bg-gray-800 border-t border-gray-700">
                    <h5 class="font-bold text-xs text-white">On Dark</h5>
                    <p class="text-xs text-gray-400 mt-1">Dark mode</p>
                </div>
            </div>

            {{-- Monochrome --}}
            <div class="border border-gray-200 rounded-lg overflow-hidden">
                <div class="bg-gray-50 p-8 flex justify-center items-center min-h-[180px]">
                    <div class="w-16 h-16 bg-white rounded-2xl shadow-lg border border-gray-200 p-2 grid grid-cols-2 gap-1.5">
                        <div class="bg-gray-900 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                        <div class="bg-gray-300 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                    </div>
                </div>
                <div class="p-4 bg-gray-50 border-t border-gray-200">
                    <h5 class="font-bold text-xs text-gray-900">Monochrome</h5>
                    <p class="text-xs text-gray-500 mt-1">Special use only</p>
                </div>
            </div>
        </div>
    </div>

    {{-- CLEAR SPACE & DO'S AND DON'TS --}}
    <div class="grid md:grid-cols-2 gap-8 mb-8">
        
        {{-- Clear Space --}}
        <div>
            <h4 class="font-bold text-gray-900 text-lg mb-4">Clear Space Requirements</h4>
            <div class="border border-gray-200 rounded-lg p-8 bg-white">
                <div class="relative inline-block">
                    <div class="w-24 h-24 bg-white rounded-2xl shadow-md border border-gray-200 p-3 grid grid-cols-2 gap-2">
                        <div class="bg-coral-500 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                        <div class="bg-gray-300 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                    </div>
                    
                    {{-- Clear space indicators --}}
                    <div class="absolute -top-8 left-0 right-0 border-t-2 border-dashed border-coral-400"></div>
                    <div class="absolute -bottom-8 left-0 right-0 border-b-2 border-dashed border-coral-400"></div>
                    <div class="absolute -left-8 top-0 bottom-0 border-l-2 border-dashed border-coral-400"></div>
                    <div class="absolute -right-8 top-0 bottom-0 border-r-2 border-dashed border-coral-400"></div>
                    
                    <div class="absolute -top-12 left-1/2 -translate-x-1/2 text-xs font-bold text-coral-600 whitespace-nowrap">X/4 minimum</div>
                </div>
                
                <div class="mt-12 pt-6 border-t border-gray-200">
                    <p class="text-sm text-gray-600 leading-relaxed">
                        Minimum clear space adalah <strong>seperempat (1/4) dari lebar logo</strong>. Space ini harus bebas dari elemen visual lain untuk menjaga legibility dan impact.
                    </p>
                </div>
            </div>
        </div>

        {{-- Usage Guidelines --}}
        <div>
            <h4 class="font-bold text-gray-900 text-lg mb-4">Usage Guidelines</h4>
            <div class="space-y-3">
                
                {{-- DO --}}
                <div class="border-2 border-green-200 bg-green-50 rounded-lg p-4">
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">✓</span>
                        <div>
                            <h5 class="font-bold text-sm text-green-900 mb-2">DO</h5>
                            <ul class="text-xs text-green-800 space-y-1.5">
                                <li>• Gunakan logo dari file official</li>
                                <li>• Maintain aspect ratio 1:1</li>
                                <li>• Respect minimum size (24px)</li>
                                <li>• Keep adequate clear space</li>
                                <li>• Use approved color variations</li>
                                <li>• Ensure proper contrast with background</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {{-- DON'T --}}
                <div class="border-2 border-red-200 bg-red-50 rounded-lg p-4">
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">✗</span>
                        <div>
                            <h5 class="font-bold text-sm text-red-900 mb-2">DON'T</h5>
                            <ul class="text-xs text-red-800 space-y-1.5">
                                <li>• Jangan ubah proporsi atau distort logo</li>
                                <li>• Jangan rotate atau flip logo</li>
                                <li>• Jangan ganti warna blocks</li>
                                <li>• Jangan tambahkan efek atau outline</li>
                                <li>• Jangan gunakan logo di bawah 24px</li>
                                <li>• Jangan place logo di background busy</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    {{-- INCORRECT USAGE EXAMPLES --}}
    <div class="mb-8">
        <h4 class="font-bold text-gray-900 text-lg mb-4">Incorrect Usage Examples</h4>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            {{-- Stretched --}}
            <div class="border-2 border-red-200 rounded-lg p-4 bg-red-50/50">
                <div class="flex justify-center items-center bg-white rounded-lg p-6 mb-3 min-h-[120px]">
                    <div class="w-20 h-16 bg-white rounded-2xl shadow-md border border-gray-200 p-2 grid grid-cols-2 gap-1.5">
                        <div class="bg-coral-500 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                        <div class="bg-gray-300 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                    </div>
                </div>
                <p class="text-xs text-red-700 font-bold text-center">✗ Stretched/Distorted</p>
            </div>

            {{-- Rotated --}}
            <div class="border-2 border-red-200 rounded-lg p-4 bg-red-50/50">
                <div class="flex justify-center items-center bg-white rounded-lg p-6 mb-3 min-h-[120px]">
                    <div class="w-16 h-16 bg-white rounded-2xl shadow-md border border-gray-200 p-2 grid grid-cols-2 gap-1.5 rotate-45">
                        <div class="bg-coral-500 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                        <div class="bg-gray-300 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                    </div>
                </div>
                <p class="text-xs text-red-700 font-bold text-center">✗ Rotated</p>
            </div>

            {{-- Wrong Colors --}}
            <div class="border-2 border-red-200 rounded-lg p-4 bg-red-50/50">
                <div class="flex justify-center items-center bg-white rounded-lg p-6 mb-3 min-h-[120px]">
                    <div class="w-16 h-16 bg-white rounded-2xl shadow-md border border-gray-200 p-2 grid grid-cols-2 gap-1.5">
                        <div class="bg-blue-500 rounded-xl"></div>
                        <div class="bg-yellow-400 rounded-xl"></div>
                        <div class="bg-green-500 rounded-xl"></div>
                        <div class="bg-purple-500 rounded-xl"></div>
                    </div>
                </div>
                <p class="text-xs text-red-700 font-bold text-center">✗ Wrong Colors</p>
            </div>

            {{-- With Effects --}}
            <div class="border-2 border-red-200 rounded-lg p-4 bg-red-50/50">
                <div class="flex justify-center items-center bg-white rounded-lg p-6 mb-3 min-h-[120px]">
                    <div class="w-16 h-16 bg-white rounded-2xl shadow-md border-4 border-coral-500 p-2 grid grid-cols-2 gap-1.5">
                        <div class="bg-coral-500 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                        <div class="bg-gray-300 rounded-xl"></div>
                        <div class="bg-gray-200 rounded-xl"></div>
                    </div>
                </div>
                <p class="text-xs text-red-700 font-bold text-center">✗ Added Outline</p>
            </div>
        </div>
    </div>

    {{-- DOWNLOAD & ASSETS --}}
    <div class="mb-8">
        <h4 class="font-bold text-gray-900 text-lg mb-4">Download Assets</h4>
        <div class="grid md:grid-cols-3 gap-4">
            
            <div class="border border-gray-200 rounded-lg p-6 bg-gradient-to-br from-white to-gray-50 hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-coral-100 rounded-xl flex items-center justify-center mb-4">
                    <span class="text-2xl">📦</span>
                </div>
                <h5 class="font-bold text-sm text-gray-900 mb-2">Full Package</h5>
                <p class="text-xs text-gray-600 mb-4">All logo variations, sizes, and formats (SVG, PNG)</p>
                <button class="w-full py-2 bg-gray-900 text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-colors">
                    Download ZIP
                </button>
            </div>

            <div class="border border-gray-200 rounded-lg p-6 bg-gradient-to-br from-white to-gray-50 hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-coral-100 rounded-xl flex items-center justify-center mb-4">
                    <span class="text-2xl">🎨</span>
                </div>
                <h5 class="font-bold text-sm text-gray-900 mb-2">SVG Files</h5>
                <p class="text-xs text-gray-600 mb-4">Scalable vector format untuk web dan print</p>
                <button class="w-full py-2 bg-gray-900 text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-colors">
                    Download SVG
                </button>
            </div>

            <div class="border border-gray-200 rounded-lg p-6 bg-gradient-to-br from-white to-gray-50 hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-coral-100 rounded-xl flex items-center justify-center mb-4">
                    <span class="text-2xl">📱</span>
                </div>
                <h5 class="font-bold text-sm text-gray-900 mb-2">PNG Files</h5>
                <p class="text-xs text-gray-600 mb-4">Raster format berbagai ukuran (24px-512px)</p>
                <button class="w-full py-2 bg-gray-900 text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-colors">
                    Download PNG
                </button>
            </div>
        </div>
    </div>

    {{-- TECHNICAL SPECIFICATIONS --}}
    <div class="mb-8">
        <h4 class="font-bold text-gray-900 text-lg mb-4">Technical Specifications</h4>
        <div class="grid md:grid-cols-2 gap-6">
            
            {{-- Design Grid --}}
            <div class="border border-gray-200 rounded-lg p-6 bg-white">
                <h5 class="font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
                    <span class="w-2 h-2 bg-coral-500 rounded-full"></span>
                    Construction Grid
                </h5>
                <div class="bg-gray-50 rounded-lg p-6 mb-4">
                    <div class="relative w-32 h-32 mx-auto">
                        {{-- Grid lines --}}
                        <div class="absolute inset-0 grid grid-cols-2 gap-0">
                            <div class="border border-gray-300"></div>
                            <div class="border border-gray-300"></div>
                            <div class="border border-gray-300"></div>
                            <div class="border border-gray-300"></div>
                        </div>
                        {{-- Logo overlay --}}
                        <div class="absolute inset-0 p-2 grid grid-cols-2 gap-2">
                            <div class="bg-coral-500/80 rounded-xl"></div>
                            <div class="bg-gray-200/80 rounded-xl"></div>
                            <div class="bg-gray-300/80 rounded-xl"></div>
                            <div class="bg-gray-200/80 rounded-xl"></div>
                        </div>
                    </div>
                </div>
                <ul class="text-xs text-gray-600 space-y-2">
                    <li class="flex items-start gap-2">
                        <span class="text-coral-500 font-bold">•</span>
                        <span>Base grid: 2×2 matrix</span>
                    </li>
                    <li class="flex items-start gap-2">
                        <span class="text-coral-500 font-bold">•</span>
                        <span>Gap: 1/8 of total width</span>
                    </li>
                    <li class="flex items-start gap-2">
                        <span class="text-coral-500 font-bold">•</span>
                        <span>Padding: 1/8 of total width</span>
                    </li>
                    <li class="flex items-start gap-2">
                        <span class="text-coral-500 font-bold">•</span>
                        <span>Block radius: 1/6 of block width</span>
                    </li>
                </ul>
            </div>

            {{-- Color Values --}}
            <div class="border border-gray-200 rounded-lg p-6 bg-white">
                <h5 class="font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
                    <span class="w-2 h-2 bg-coral-500 rounded-full"></span>
                    Color Values
                </h5>
                <div class="space-y-3">
                    {{-- Coral Primary --}}
                    <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div class="w-10 h-10 bg-coral-500 rounded-lg shadow-sm ring-1 ring-gray-200"></div>
                        <div class="flex-1">
                            <p class="text-xs font-bold text-gray-900">Coral 500 (Primary)</p>
                            <p class="text-xs font-mono text-gray-600">#FF6B6B</p>
                            <p class="text-xs font-mono text-gray-500">RGB(255, 107, 107)</p>
                        </div>
                    </div>

                    {{-- Gray 300 --}}
                    <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div class="w-10 h-10 bg-gray-300 rounded-lg shadow-sm ring-1 ring-gray-200"></div>
                        <div class="flex-1">
                            <p class="text-xs font-bold text-gray-900">Gray 300 (Secondary)</p>
                            <p class="text-xs font-mono text-gray-600">#D1D5DB</p>
                            <p class="text-xs font-mono text-gray-500">RGB(209, 213, 219)</p>
                        </div>
                    </div>

                    {{-- Gray 200 --}}
                    <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div class="w-10 h-10 bg-gray-200 rounded-lg shadow-sm ring-1 ring-gray-200"></div>
                        <div class="flex-1">
                            <p class="text-xs font-bold text-gray-900">Gray 200 (Tertiary)</p>
                            <p class="text-xs font-mono text-gray-600">#E5E7EB</p>
                            <p class="text-xs font-mono text-gray-500">RGB(229, 231, 235)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    {{-- ACCESSIBILITY & CONTRAST --}}
    <div class="mb-8">
        <h4 class="font-bold text-gray-900 text-lg mb-4">Accessibility & Contrast</h4>
        <div class="border border-gray-200 rounded-lg p-6 bg-white">
            <div class="grid md:grid-cols-3 gap-6">
                
                <div>
                    <h5 class="font-bold text-sm text-gray-900 mb-3">Contrast Ratios</h5>
                    <div class="space-y-3">
                        <div class="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span class="text-xs text-gray-700">Logo on White</span>
                            <span class="text-xs font-bold text-green-600">✓ AAA</span>
                        </div>
                        <div class="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span class="text-xs text-gray-700">Logo on Gray-100</span>
                            <span class="text-xs font-bold text-green-600">✓ AA</span>
                        </div>
                        <div class="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span class="text-xs text-gray-700">Logo on Dark</span>
                            <span class="text-xs font-bold text-green-600">✓ AAA</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h5 class="font-bold text-sm text-gray-900 mb-3">Screen Reader</h5>
                    <div class="p-3 bg-gray-50 rounded-lg">
                        <code class="text-xs text-gray-700 break-all">
                            alt="Anima Design System Logo"
                        </code>
                    </div>
                    <p class="text-xs text-gray-600 mt-2">
                        Always include descriptive alt text for accessibility
                    </p>
                </div>

                <div>
                    <h5 class="font-bold text-sm text-gray-900 mb-3">Print Quality</h5>
                    <ul class="text-xs text-gray-600 space-y-2">
                        <li class="flex items-start gap-2">
                            <span class="text-coral-500">•</span>
                            <span>Minimum print: 0.5 inch</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <span class="text-coral-500">•</span>
                            <span>Resolution: 300 DPI</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <span class="text-coral-500">•</span>
                            <span>Use vector (SVG/PDF) when possible</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    {{-- USAGE CONTEXTS --}}
    <div class="mb-8">
        <h4 class="font-bold text-gray-900 text-lg mb-4">Usage Contexts</h4>
        <div class="grid md:grid-cols-2 gap-4">
            
            {{-- Digital --}}
            <div class="border border-gray-200 rounded-lg overflow-hidden bg-white">
                <div class="bg-gradient-to-r from-coral-500 to-coral-600 p-4">
                    <h5 class="font-bold text-sm text-white flex items-center gap-2">
                        <span>💻</span> Digital Applications
                    </h5>
                </div>
                <div class="p-6">
                    <ul class="space-y-2 text-sm text-gray-700">
                        <li class="flex items-start gap-2">
                            <span class="text-coral-500 font-bold">→</span>
                            <span><strong>Website</strong> - Navigation, footer, loading screens</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <span class="text-coral-500 font-bold">→</span>
                            <span><strong>Mobile Apps</strong> - Splash screen, app icon, tab bar</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <span class="text-coral-500 font-bold">→</span>
                            <span><strong>Email</strong> - Header, signature, templates</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <span class="text-coral-500 font-bold">→</span>
                            <span><strong>Social Media</strong> - Profile picture, covers, posts</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <span class="text-coral-500 font-bold">→</span>
                            <span><strong>Documentation</strong> - Guides, wikis, references</span>
                        </li>
                    </ul>
                </div>
            </div>

            {{-- Print & Physical --}}
            <div class="border border-gray-200 rounded-lg overflow-hidden bg-white">
                <div class="bg-gradient-to-r from-gray-700 to-gray-900 p-4">
                    <h5 class="font-bold text-sm text-white flex items-center gap-2">
                        <span>🖨️</span> Print & Physical
                    </h5>
                </div>
                <div class="p-6">
                    <ul class="space-y-2 text-sm text-gray-700">
                        <li class="flex items-start gap-2">
                            <span class="text-gray-600 font-bold">→</span>
                            <span><strong>Business Cards</strong> - Front/back, letterhead</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <span class="text-gray-600 font-bold">→</span>
                            <span><strong>Presentations</strong> - Slides, deck covers</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <span class="text-gray-600 font-bold">→</span>
                            <span><strong>Merchandise</strong> - Stickers, shirts, swag</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <span class="text-gray-600 font-bold">→</span>
                            <span><strong>Signage</strong> - Banners, posters, displays</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <span class="text-gray-600 font-bold">→</span>
                            <span><strong>Documents</strong> - Reports, whitepapers, PDFs</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    {{-- BRAND COMPANION ELEMENTS --}}
    <div class="mb-8">
        <h4 class="font-bold text-gray-900 text-lg mb-4">Brand Companion Elements</h4>
        <div class="border border-gray-200 rounded-lg p-6 bg-white">
            <p class="text-sm text-gray-600 mb-6">
                Elements yang dapat digunakan bersama logo untuk memperkuat brand identity
            </p>
            
            <div class="grid md:grid-cols-3 gap-6">
                
                {{-- Dot Pattern --}}
                <div>
                    <div class="bg-gray-50 rounded-lg p-6 mb-3 flex justify-center items-center min-h-[120px]">
                        <div class="grid grid-cols-4 gap-2">
                            <div class="w-2 h-2 bg-coral-500 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-300 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-200 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-300 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-300 rounded-full"></div>
                            <div class="w-2 h-2 bg-coral-500 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-300 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-200 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-200 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-300 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-300 rounded-full"></div>
                            <div class="w-2 h-2 bg-coral-500 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-300 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-200 rounded-full"></div>
                            <div class="w-2 h-2 bg-coral-500 rounded-full"></div>
                            <div class="w-2 h-2 bg-gray-300 rounded-full"></div>
                        </div>
                    </div>
                    <h5 class="font-bold text-xs text-gray-900 mb-1">Dot Pattern</h5>
                    <p class="text-xs text-gray-600">Background accent untuk hero sections atau cards</p>
                </div>

                {{-- Corner Accent --}}
                <div>
                    <div class="bg-gray-50 rounded-lg p-6 mb-3 flex justify-center items-center min-h-[120px] relative">
                        <div class="absolute top-3 left-3 w-8 h-8 border-l-4 border-t-4 border-coral-500 rounded-tl-xl"></div>
                        <div class="absolute bottom-3 right-3 w-8 h-8 border-r-4 border-b-4 border-coral-500 rounded-br-xl"></div>
                        <div class="text-xs text-gray-400">Content</div>
                    </div>
                    <h5 class="font-bold text-xs text-gray-900 mb-1">Corner Accent</h5>
                    <p class="text-xs text-gray-600">Framing element untuk emphasizing content</p>
                </div>

                {{-- Single Block --}}
                <div>
                    <div class="bg-gray-50 rounded-lg p-6 mb-3 flex justify-center items-center min-h-[120px]">
                        <div class="w-12 h-12 bg-coral-500 rounded-xl shadow-md relative overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                        </div>
                    </div>
                    <h5 class="font-bold text-xs text-gray-900 mb-1">Single Block</h5>
                    <p class="text-xs text-gray-600">Standalone accent untuk icons atau bullets</p>
                </div>
            </div>
        </div>
    </div>

    {{-- CONTACT & SUPPORT --}}
    <div class="border-2 border-coral-200 bg-gradient-to-br from-coral-50 to-white rounded-lg p-8">
        <div class="flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="flex-1">
                <h4 class="font-bold text-gray-900 text-lg mb-2">Need Logo Support?</h4>
                <p class="text-sm text-gray-600">
                    Jika memerlukan format khusus, ukuran custom, atau memiliki pertanyaan tentang penggunaan logo, silakan hubungi brand team.
                </p>
            </div>
            <div class="flex gap-3">
                <button class="px-6 py-3 bg-gray-900 text-white text-sm font-bold rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap">
                    Contact Brand Team
                </button>
                <button class="px-6 py-3 border-2 border-gray-300 text-gray-700 text-sm font-bold rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Request Assets
                </button>
            </div>
        </div>
    </div>
</section>

{{-- Hidden textarea untuk fungsi copy --}}
<div style="display: none;">
    <textarea id="code-logo-component">
<div class="w-10 h-10 bg-white rounded-xl shadow-sm border border-gray-200/80 p-1.5 grid grid-cols-2 gap-1 relative overflow-hidden group">
    <div class="bg-coral-500 rounded-md shadow-sm"></div>
    <div class="bg-gray-200 rounded-md shadow-sm opacity-90"></div>
    <div class="bg-gray-300 rounded-md shadow-sm opacity-90"></div>
    <div class="bg-gray-200 rounded-md shadow-sm opacity-90"></div>
    <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"></div>
</div>
    </textarea>
</div>

<script>
function copyCode(elementId) {
    const textarea = document.getElementById(elementId);
    textarea.select();
    document.execCommand('copy');
    
    // Visual feedback
    event.target.textContent = '✓ Copied!';
    event.target.classList.add('bg-green-50', 'border-green-300', 'text-green-600');
    
    setTimeout(() => {
        event.target.innerHTML = '<span>💠</span> Copy Logo Component HTML';
        event.target.classList.remove('bg-green-50', 'border-green-300', 'text-green-600');
    }, 2000);
}
</script>