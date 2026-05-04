
    <div class="min-h-screen bg-gray-50/50 pb-20">
        
        {{-- HEADER --}}
        <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>
                    </div>
                    <div>
                        <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                            Foundation: <span class="text-coral-600">Spacing</span>
                        </h1>
                        <p class="text-xs text-gray-500 font-mono mt-0.5">The 4px baseline grid and layout rhythm.</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

            {{-- 1. SPACING SCALE (VISUALIZER) --}}
            <section id="scale">
                <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                            <span class="w-3 h-3 rounded-full bg-coral-500 shadow-sm ring-2 ring-white"></span>
                            The 4px Scale
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">Sistem kami menggunakan kelipatan 4px (0.25rem). Hindari nilai ganjil kecuali untuk koreksi optikal 1px.</p>
                    </div>
                    <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">rem-based</code>
                </div>

                <div class="bg-white rounded-box border border-gray-200 shadow-sm p-8">
                    <div class="space-y-6">
                        @php
                            $spacings = [
                                ['class' => '4', 'px' => '16px', 'rem' => '1rem', 'use' => 'Input Padding / Gap'],
                                ['class' => '6', 'px' => '24px', 'rem' => '1.5rem', 'use' => 'Card Padding / Stack'],
                                ['class' => '8', 'px' => '32px', 'rem' => '2rem', 'use' => 'Section Spacing'],
                                ['class' => '12', 'px' => '48px', 'rem' => '3rem', 'use' => 'Major Layout Gaps'],
                                ['class' => '16', 'px' => '64px', 'rem' => '4rem', 'use' => 'Page Margins'],
                            ];
                        @endphp

                        @foreach($spacings as $space)
                        <div class="group cursor-pointer" onclick="copyToClipboard('p-{{ $space['class'] }}')">
                            <div class="flex items-end gap-4 mb-2">
                                <span class="font-mono text-sm font-bold text-gray-900 w-12 text-right">{{ $space['class'] }}</span>
                                <div class="flex-1 h-8 bg-gray-50 rounded relative overflow-hidden group-hover:bg-coral-50 transition-colors">
                                    {{-- The Bar --}}
                                    <div class="h-full bg-coral-200 border-r border-coral-300 relative pattern-diagonal" style="width: {{ $space['px'] }}"></div>
                                </div>
                                <span class="font-mono text-xs text-gray-400 w-16">{{ $space['px'] }}</span>
                            </div>
                            <div class="pl-16 text-[10px] text-gray-400 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity transform -translate-y-1 group-hover:translate-y-0">
                                <span class="bg-gray-100 px-1.5 rounded">p-{{ $space['class'] }}</span>
                                <span class="bg-gray-100 px-1.5 rounded">m-{{ $space['class'] }}</span>
                                <span class="bg-gray-100 px-1.5 rounded">gap-{{ $space['class'] }}</span>
                                <span class="text-coral-500 font-bold ml-2">Use for: {{ $space['use'] }}</span>
                            </div>
                        </div>
                        @endforeach
                    </div>
                </div>
            </section>

            {{-- 2. PADDING DENSITY --}}
            <section id="density">
                <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                            <span class="w-3 h-3 rounded-full bg-pastel-blue-500 shadow-sm ring-2 ring-white"></span>
                            Padding Density
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">Konsistensi "ruang napas" di dalam container.</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    {{-- TIGHT (p-3/4) --}}
                    <div class="bg-white rounded-box border border-gray-200 p-6 flex flex-col h-full hover:shadow-md transition-all group">
                        <div class="bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center p-8 mb-4">
                            <div class="bg-white border border-gray-200 shadow-sm rounded-field p-3 flex items-center gap-2">
                                <div class="w-4 h-4 bg-coral-200 rounded-full"></div>
                                <div class="h-2 w-16 bg-gray-200 rounded"></div>
                            </div>
                        </div>
                        <h4 class="font-bold text-gray-900 text-sm">Tight (Compact)</h4>
                        <code class="text-xs text-coral-600 mt-1 mb-2">p-3 / p-4</code>
                        <p class="text-xs text-gray-500 leading-relaxed">
                            Digunakan untuk elemen di dalam komponen kecil seperti Dropdown items, Buttons, atau Card Footer.
                        </p>
                    </div>

                    {{-- COMFORTABLE (p-6) --}}
                    <div class="bg-white rounded-box border border-gray-200 p-6 flex flex-col h-full hover:shadow-md transition-all group">
                        <div class="bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center p-8 mb-4">
                            <div class="bg-white border border-gray-200 shadow-sm rounded-box p-6 w-full max-w-[200px] space-y-2">
                                <div class="h-3 w-1/2 bg-gray-900 rounded"></div>
                                <div class="h-2 w-full bg-gray-200 rounded"></div>
                                <div class="h-2 w-3/4 bg-gray-200 rounded"></div>
                            </div>
                        </div>
                        <h4 class="font-bold text-gray-900 text-sm">Comfortable (Default)</h4>
                        <code class="text-xs text-coral-600 mt-1 mb-2">p-6 (24px)</code>
                        <p class="text-xs text-gray-500 leading-relaxed">
                            Standar padding untuk <strong>Card Body</strong>. Memberikan ruang yang cukup agar informasi tidak terlihat sesak.
                        </p>
                    </div>

                    {{-- SPACIOUS (p-8/10) --}}
                    <div class="bg-white rounded-box border border-gray-200 p-6 flex flex-col h-full hover:shadow-md transition-all group">
                        <div class="bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center p-8 mb-4">
                            <div class="bg-white border border-gray-200 shadow-sm rounded-box p-8 w-full max-w-[200px] text-center">
                                <div class="w-10 h-10 bg-coral-100 rounded-full mx-auto mb-3"></div>
                                <div class="h-2 w-full bg-gray-200 rounded"></div>
                            </div>
                        </div>
                        <h4 class="font-bold text-gray-900 text-sm">Spacious (Loose)</h4>
                        <code class="text-xs text-coral-600 mt-1 mb-2">p-8 / p-10</code>
                        <p class="text-xs text-gray-500 leading-relaxed">
                            Digunakan untuk Modal Window, Hero Sections, atau Empty States yang membutuhkan fokus visual tinggi.
                        </p>
                    </div>

                </div>
            </section>

            {{-- 3. LAYOUT & GRID --}}
            <section id="grid">
                <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                            <span class="w-3 h-3 rounded-full bg-pastel-pink-500 shadow-sm ring-2 ring-white"></span>
                            Layout Composition
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">Mengatur jarak antar elemen menggunakan Stack (Y) dan Inline (X).</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {{-- STACK (Vertical) --}}
                    <div class="bg-white rounded-box border border-gray-200 p-8">
                        <div class="flex items-center justify-between mb-6">
                            <h4 class="font-bold text-gray-900 text-sm">Stack (Vertical Rhythm)</h4>
                            <code class="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-600">space-y-4</code>
                        </div>
                        
                        <div class="bg-gray-50 p-6 rounded-box border border-dashed border-gray-300">
                            <div class="flex flex-col gap-4"> {{-- Simulation of space-y-4 using gap --}}
                                <div class="h-12 bg-white rounded-field border border-gray-200 shadow-sm flex items-center px-4 text-xs text-gray-400">Input 1</div>
                                
                                {{-- Visualizing the gap --}}
                                <div class="h-4 w-full bg-red-500/10 border-y border-red-500/20 flex items-center justify-center">
                                    <span class="text-[9px] text-red-500 font-mono">16px</span>
                                </div>

                                <div class="h-12 bg-white rounded-field border border-gray-200 shadow-sm flex items-center px-4 text-xs text-gray-400">Input 2</div>
                                
                                <div class="h-4 w-full bg-red-500/10 border-y border-red-500/20 flex items-center justify-center">
                                    <span class="text-[9px] text-red-500 font-mono">16px</span>
                                </div>

                                <div class="h-12 bg-white rounded-field border border-gray-200 shadow-sm flex items-center px-4 text-xs text-gray-400">Input 3</div>
                            </div>
                        </div>
                        <p class="text-xs text-gray-500 mt-4">
                            Gunakan <code>space-y-4</code> atau <code>space-y-6</code> untuk form group. Ini memberikan jarak vertikal yang konsisten antar input.
                        </p>
                    </div>

                    {{-- INLINE (Horizontal) --}}
                    <div class="bg-white rounded-box border border-gray-200 p-8">
                        <div class="flex items-center justify-between mb-6">
                            <h4 class="font-bold text-gray-900 text-sm">Inline (Horizontal Gap)</h4>
                            <code class="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-600">flex gap-3</code>
                        </div>
                        
                        <div class="bg-gray-50 p-6 rounded-box border border-dashed border-gray-300">
                            <div class="flex items-center"> 
                                <div class="h-10 px-4 bg-gray-900 text-white rounded-field flex items-center text-xs font-bold shadow-sm">Save</div>
                                
                                {{-- Visualizing the gap --}}
                                <div class="w-3 h-10 bg-blue-500/10 border-x border-blue-500/20 flex items-center justify-center">
                                    <span class="text-[9px] text-blue-500 font-mono -rotate-90">12px</span>
                                </div>

                                <div class="h-10 px-4 bg-white text-gray-600 rounded-field border border-gray-200 flex items-center text-xs font-bold shadow-sm">Cancel</div>
                            </div>
                        </div>
                        <p class="text-xs text-gray-500 mt-4">
                            Gunakan <code>gap-3</code> (12px) untuk tombol yang berkaitan erat. Gunakan <code>gap-4</code> (16px) untuk ikon dan teks.
                        </p>
                    </div>

                </div>
            </section>

            {{-- 4. 12-COLUMN GRID SYSTEM --}}
            <section id="grid-system">
                <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                            <span class="w-3 h-3 rounded-full bg-pastel-lime-500 shadow-sm ring-2 ring-white"></span>
                            The 12-Column Grid
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">Struktur responsif standar. Gunakan <code>gap-6</code> (24px) atau <code>gap-8</code> (32px).</p>
                    </div>
                </div>

                <div class="bg-gray-900 rounded-box shadow-xl p-8 relative overflow-hidden">
                    {{-- Grid Visualizer --}}
                    <div class="grid grid-cols-12 gap-4">
                        @for($i = 0; $i < 12; $i++)
                        <div class="h-64 bg-gray-800/50 rounded flex flex-col items-center justify-between py-2 border border-gray-700/50">
                            <span class="text-[9px] text-gray-600 font-mono">{{ $i + 1 }}</span>
                        </div>
                        @endfor
                    </div>

                    {{-- Overlay Content Examples --}}
                    <div class="absolute inset-0 p-8 grid grid-cols-12 gap-4 pointer-events-none">
                        
                        {{-- Row 1: 12 Cols --}}
                        <div class="col-span-12 h-12 bg-coral-500/20 border border-coral-500/50 rounded flex items-center justify-center">
                            <span class="text-xs font-bold text-coral-300 font-mono">col-span-12 (Full Width)</span>
                        </div>

                        {{-- Row 2: 8 + 4 --}}
                        <div class="col-span-8 h-12 bg-blue-500/20 border border-blue-500/50 rounded flex items-center justify-center">
                            <span class="text-xs font-bold text-blue-300 font-mono">col-span-8 (Content)</span>
                        </div>
                        <div class="col-span-4 h-12 bg-blue-500/20 border border-blue-500/50 rounded flex items-center justify-center">
                            <span class="text-xs font-bold text-blue-300 font-mono">col-span-4 (Sidebar)</span>
                        </div>

                        {{-- Row 3: 4 + 4 + 4 --}}
                        <div class="col-span-4 h-12 bg-purple-500/20 border border-purple-500/50 rounded flex items-center justify-center">
                            <span class="text-xs font-bold text-purple-300 font-mono">col-span-4</span>
                        </div>
                        <div class="col-span-4 h-12 bg-purple-500/20 border border-purple-500/50 rounded flex items-center justify-center">
                            <span class="text-xs font-bold text-purple-300 font-mono">col-span-4</span>
                        </div>
                        <div class="col-span-4 h-12 bg-purple-500/20 border border-purple-500/50 rounded flex items-center justify-center">
                            <span class="text-xs font-bold text-purple-300 font-mono">col-span-4</span>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    </div>

    {{-- TOAST SCRIPT --}}
    <script>
        function copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(function() {
                const toast = document.createElement('div');
                toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-box shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-100 ring-1 ring-gray-900/5';
                toast.style.borderLeftColor = '#FF6F61';
                toast.innerHTML = `<div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white bg-coral-500"><svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg></div><div><p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Copied!</p><p class="text-xs text-gray-500 font-mono mt-1.5 bg-gray-50 px-2 py-1 rounded border border-gray-100 select-all">${text}</p></div>`;
                document.body.appendChild(toast);
                requestAnimationFrame(() => toast.classList.remove('translate-y-20'));
                setTimeout(() => { toast.classList.add('translate-y-20', 'opacity-0'); setTimeout(() => toast.remove(), 500); }, 2500);
            });
        }
    </script>
