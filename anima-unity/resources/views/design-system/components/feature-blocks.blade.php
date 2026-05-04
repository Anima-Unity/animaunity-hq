            {{-- 12. FEATURE & BENEFIT BLOCKS --}}
            <section id="features" class="space-y-8 scroll-mt-24">
                
                {{-- HEADER --}}
                <div class="flex items-end justify-between border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                            <span class="w-8 h-8 rounded-lg bg-pastel-blue-50 text-pastel-blue-600 flex items-center justify-center border border-pastel-blue-100 shadow-sm">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
                            </span>
                            Feature & Benefit Blocks
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">
                            Pola layout untuk menampilkan poin-poin keunggulan (USP) dengan ikon "Pastel Box".
                        </p>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {{-- 1. LIST PATTERN (HORIZONTAL) --}}
                    <div class="bg-gray-50 rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-all">
                        {{-- Preview Area --}}
                        <div class="p-8 flex flex-col justify-center flex-grow gap-6">
                            
                            {{-- Item 1: Blue --}}
                            <div class="bg-white rounded-box p-4 shadow-sm ring-1 ring-gray-900/5 flex gap-4 transition-transform hover:-translate-y-1">
                                <div class="w-12 h-12 rounded-xl bg-pastel-blue-50 text-pastel-blue-600 flex items-center justify-center shrink-0">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Global Reach</h4>
                                    <p class="text-sm text-gray-500 mt-1 leading-relaxed">Your profile can be accessed by public across all regions.</p>
                                </div>
                            </div>

                            {{-- Item 2: Lime --}}
                            <div class="bg-white rounded-box p-4 shadow-sm ring-1 ring-gray-900/5 flex gap-4 transition-transform hover:-translate-y-1">
                                <div class="w-12 h-12 rounded-xl bg-pastel-lime-50 text-pastel-lime-700 flex items-center justify-center shrink-0">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Verified System</h4>
                                    <p class="text-sm text-gray-500 mt-1 leading-relaxed">Increase adopter trust with an official verification badge.</p>
                                </div>
                            </div>

                            {{-- Item 3: Pink --}}
                            <div class="bg-white rounded-box p-4 shadow-sm ring-1 ring-gray-900/5 flex gap-4 transition-transform hover:-translate-y-1">
                                <div class="w-12 h-12 rounded-xl bg-pastel-pink-50 text-pastel-pink-600 flex items-center justify-center shrink-0">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Made with Love</h4>
                                    <p class="text-sm text-gray-500 mt-1 leading-relaxed">Built specifically for animal welfare communities.</p>
                                </div>
                            </div>

                        </div>
                        
                        {{-- Specs --}}
                        <div class="p-6 border-t border-gray-200 bg-white">
                            <h4 class="text-sm font-bold text-gray-900 mb-2">List Layout (Horizontal)</h4>
                            <p class="text-xs text-gray-500 mb-4">
                                Pola terbaik untuk sidebar atau daftar fitur yang membutuhkan deskripsi panjang. Menggunakan <code>flex gap-4</code>.
                            </p>
                            <div class="space-y-1 font-mono text-[10px] text-gray-500 bg-gray-50 p-3 rounded border border-gray-100">
                                <div class="flex justify-between">
                                    <span>Icon Box:</span>
                                    <span class="text-gray-700">w-12 h-12 rounded-xl shrink-0</span>
                                </div>
                                <div class="flex justify-between">
                                    <span>Heading:</span>
                                    <span class="text-gray-700">font-bold text-gray-900</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {{-- 2. GRID PATTERN (VERTICAL) --}}
                    <div class="bg-gray-50 rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-all">
                        {{-- Preview Area --}}
                        <div class="p-8 flex items-center justify-center flex-grow">
                            
                            <div class="grid grid-cols-2 gap-4 w-full">
                                {{-- Card 1 --}}
                                <div class="bg-white rounded-box p-6 shadow-sm ring-1 ring-gray-900/5 flex flex-col items-center text-center transition-transform hover:-translate-y-1 h-full">
                                    <div class="w-12 h-12 rounded-xl bg-pastel-orange-50 text-pastel-orange-600 flex items-center justify-center mb-4">
                                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                                    </div>
                                    <h4 class="font-bold text-gray-900">Fast Process</h4>
                                    <p class="text-xs text-gray-500 mt-2 leading-relaxed">Quick approval for verified shelters.</p>
                                </div>

                                {{-- Card 2 --}}
                                <div class="bg-white rounded-box p-6 shadow-sm ring-1 ring-gray-900/5 flex flex-col items-center text-center transition-transform hover:-translate-y-1 h-full">
                                    <div class="w-12 h-12 rounded-xl bg-pastel-blue-50 text-pastel-blue-600 flex items-center justify-center mb-4">
                                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
                                    </div>
                                    <h4 class="font-bold text-gray-900">Easy Setup</h4>
                                    <p class="text-xs text-gray-500 mt-2 leading-relaxed">Configure your dashboard in minutes.</p>
                                </div>
                            </div>

                        </div>

                        {{-- Specs --}}
                        <div class="p-6 border-t border-gray-200 bg-white">
                            <h4 class="text-sm font-bold text-gray-900 mb-2">Grid Layout (Vertical)</h4>
                            <p class="text-xs text-gray-500 mb-4">
                                Cocok untuk landing page atau area dengan ruang horizontal terbatas. Menggunakan <code>flex-col items-center text-center</code>.
                            </p>
                            <div class="space-y-1 font-mono text-[10px] text-gray-500 bg-gray-50 p-3 rounded border border-gray-100">
                                <div class="flex justify-between">
                                    <span>Layout:</span>
                                    <span class="text-gray-700">flex-col items-center text-center</span>
                                </div>
                                <div class="flex justify-between">
                                    <span>Spacing:</span>
                                    <span class="text-gray-700">mb-4 (after icon)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
