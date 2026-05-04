            {{-- 4. SHADOWS & DEPTH --}}
            <section id="shadows" class="space-y-8 scroll-mt-24">
                
                {{-- HEADER --}}
                <div class="flex items-end justify-between border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                            <span class="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center shadow-lg shadow-gray-900/20">
                                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
                            </span>
                            Shadows & Depth
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">Hierarki elevasi menggunakan kombinasi Shadow dan Micro-ring.</p>
                    </div>
                    <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">theme.boxShadow</code>
                </div>

                {{-- GRID --}}
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {{-- 1. SOFT DEPTH (Card Base) --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                        {{-- Preview --}}
                        <div class="h-48 bg-gray-50 border-b border-gray-100 flex items-center justify-center p-8">
                            {{-- Object: Mini Stat Card --}}
                            <div class="w-full max-w-[220px] bg-white rounded-box p-4 flex items-center gap-4 shadow-sm ring-1 ring-gray-900/5">
                                <div class="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                                </div>
                                <div>
                                    <div class="h-2 w-12 bg-gray-200 rounded mb-1.5"></div>
                                    <div class="h-2 w-20 bg-gray-100 rounded"></div>
                                </div>
                            </div>
                        </div>

                        {{-- Details --}}
                        <div class="p-6 flex flex-col flex-grow">
                            <div class="mb-3">
                                <h4 class="font-bold text-gray-900 text-lg">Soft Depth (Card)</h4>
                                <code class="text-[10px] text-gray-500 font-mono bg-gray-100 px-1.5 py-0.5 rounded mt-1 inline-block">shadow-sm ring-1 ring-gray-900/5</code>
                            </div>
                            
                            <p class="text-xs text-gray-500 leading-relaxed mb-6">
                                Standard elevasi untuk konten dasar. Menggunakan <code>ring-1</code> transparan sebagai pengganti border agar lebih tajam di layar retina.
                            </p>

                            <div class="mt-auto">
                                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Use Cases</p>
                                <ul class="text-xs text-gray-600 space-y-1 mb-4 list-disc list-inside">
                                    <li>Form Container</li>
                                    <li>Dashboard Widgets</li>
                                    <li>Data Tables</li>
                                </ul>
                                <button onclick="copyToClipboard('shadow-sm ring-1 ring-gray-900/5', '#9CA3AF')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-all">
                                    Copy Classes
                                </button>
                            </div>
                        </div>
                    </div>

                    {{-- 2. COLOR GLOW (Button/Action) --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                        {{-- Preview --}}
                        <div class="h-48 bg-gray-50 border-b border-gray-100 flex items-center justify-center p-8">
                            {{-- Object: Glowing Button --}}
                            <div class="flex flex-col items-center gap-4">
                                <button class="px-6 py-2.5 bg-coral-500 text-white font-bold rounded-field shadow-lg shadow-coral-500/30 flex items-center gap-2">
                                    <span>Register Now</span>
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                                </button>
                            </div>
                        </div>

                        {{-- Details --}}
                        <div class="p-6 flex flex-col flex-grow">
                            <div class="mb-3">
                                <h4 class="font-bold text-gray-900 text-lg">Color Glow</h4>
                                <code class="text-[10px] text-coral-600 font-bold font-mono bg-coral-50 px-1.5 py-0.5 rounded mt-1 inline-block">shadow-lg shadow-coral-500/30</code>
                            </div>
                            
                            <p class="text-xs text-gray-500 leading-relaxed mb-6">
                                Bayangan berwarna yang menyebar (diffused) untuk menciptakan kesan "bercahaya" pada elemen interaktif utama.
                            </p>

                            <div class="mt-auto">
                                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Use Cases</p>
                                <ul class="text-xs text-gray-600 space-y-1 mb-4 list-disc list-inside">
                                    <li>Primary CTA Buttons</li>
                                    <li>Active State Icons</li>
                                    <li>Featured Highlights</li>
                                </ul>
                                <button onclick="copyToClipboard('shadow-lg shadow-coral-500/30', '#FF6F61')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all">
                                    Copy Classes
                                </button>
                            </div>
                        </div>
                    </div>

                    {{-- 3. FLOATING (Modal/Dropdown) --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                        {{-- Preview --}}
                        <div class="h-48 bg-gray-100 border-b border-gray-100 flex items-center justify-center p-8 relative">
                             {{-- Background Pattern --}}
                             <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 10px 10px;"></div>

                            {{-- Object: Mini Dropdown --}}
                            <div class="w-40 bg-white rounded-xl p-2 shadow-xl ring-1 ring-gray-900/5 relative">
                                <div class="space-y-1">
                                    <div class="h-6 w-full bg-gray-50 rounded flex items-center px-2">
                                        <div class="w-2 h-2 rounded-full bg-gray-300"></div>
                                    </div>
                                    <div class="h-6 w-full hover:bg-gray-50 rounded flex items-center px-2">
                                        <div class="w-10 h-2 rounded bg-gray-100"></div>
                                    </div>
                                    <div class="h-6 w-full hover:bg-gray-50 rounded flex items-center px-2">
                                        <div class="w-16 h-2 rounded bg-gray-100"></div>
                                    </div>
                                </div>
                                {{-- Cursor --}}
                                <svg class="w-5 h-5 text-gray-900 absolute -bottom-2 -right-2 drop-shadow-md" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V5z"/></svg>
                            </div>
                        </div>

                        {{-- Details --}}
                        <div class="p-6 flex flex-col flex-grow">
                            <div class="mb-3">
                                <h4 class="font-bold text-gray-900 text-lg">Floating / High</h4>
                                <code class="text-[10px] text-gray-500 font-mono bg-gray-100 px-1.5 py-0.5 rounded mt-1 inline-block">shadow-xl ring-1 ring-gray-900/5</code>
                            </div>
                            
                            <p class="text-xs text-gray-500 leading-relaxed mb-6">
                                Elevasi tertinggi untuk elemen yang "melayang" di atas konten lain. Menggunakan shadow yang lebih lebar dan dalam.
                            </p>

                            <div class="mt-auto">
                                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Use Cases</p>
                                <ul class="text-xs text-gray-600 space-y-1 mb-4 list-disc list-inside">
                                    <li>Dropdown Menus</li>
                                    <li>Modal Dialogs</li>
                                    <li>Sticky Headers</li>
                                </ul>
                                <button onclick="copyToClipboard('shadow-xl ring-1 ring-gray-900/5', '#9CA3AF')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-all">
                                    Copy Classes
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
