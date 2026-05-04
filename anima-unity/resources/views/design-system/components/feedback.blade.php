            {{-- 13. OVERLAYS & EMPTY STATES --}}
            <section id="overlays" class="space-y-8 scroll-mt-24">
                
                {{-- HEADER --}}
                <div class="flex items-end justify-between border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                            <span class="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center shadow-md">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"/></svg>
                            </span>
                            Overlays & States
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">
                            Komponen untuk interaksi kritikal (Dialog) dan penanganan tampilan kosong (Blank Slate).
                        </p>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {{-- 1. MODAL WINDOW (DIALOG) --}}
                    <div class="bg-gray-50 rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-all">
                        {{-- Preview Area --}}
                        <div class="p-8 flex items-center justify-center flex-grow relative min-h-[320px]">
                            {{-- Simulated Backdrop --}}
                            <div class="absolute inset-0 bg-gray-900/10 backdrop-blur-[2px]"></div>
                            
                            {{-- Modal Card --}}
                            <div class="relative bg-white rounded-box w-full max-w-sm p-6 shadow-2xl ring-1 ring-gray-900/5 transform scale-100">
                                {{-- Warning Icon --}}
                                <div class="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mb-4 mx-auto">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                                </div>
                                
                                <div class="text-center">
                                    <h3 class="text-lg font-bold text-gray-900">Delete Animal Profile?</h3>
                                    <p class="text-sm text-gray-500 mt-2 leading-relaxed">
                                        Are you sure you want to remove <span class="font-bold text-gray-700">"Mochi"</span>? This action cannot be undone.
                                    </p>
                                </div>

                                <div class="mt-6 flex gap-3">
                                    <button class="flex-1 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold rounded-field hover:bg-gray-50 transition-colors">
                                        Cancel
                                    </button>
                                    <button class="flex-1 px-4 py-2.5 bg-red-600 text-white font-bold rounded-field hover:bg-red-700 shadow-lg shadow-red-500/30 transition-all">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        {{-- Specs --}}
                        <div class="p-6 border-t border-gray-200 bg-white">
                            <h4 class="text-sm font-bold text-gray-900 mb-2">Modal Dialog</h4>
                            <p class="text-xs text-gray-500 mb-4">
                                Digunakan untuk konfirmasi kritikal atau form input singkat. Harus memiliki backdrop gelap (overlay).
                            </p>
                            <div class="space-y-1 font-mono text-[10px] text-gray-500 bg-gray-50 p-3 rounded border border-gray-100">
                                <div class="flex justify-between">
                                    <span>Elevation:</span>
                                    <span class="text-gray-700">shadow-2xl</span>
                                </div>
                                <div class="flex justify-between">
                                    <span>Overlay:</span>
                                    <span class="text-gray-700">bg-gray-900/50 backdrop-blur-sm (Fixed)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {{-- 2. EMPTY STATE --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-all">
                        {{-- Preview Area --}}
                        <div class="p-8 flex items-center justify-center flex-grow">
                            
                            <div class="w-full bg-white rounded-box border-2 border-dashed border-gray-200 p-12 text-center hover:border-coral-200 transition-colors group">
                                <div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300 group-hover:text-coral-400 group-hover:bg-coral-50 transition-colors">
                                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
                                </div>
                                <h3 class="text-lg font-bold text-gray-900">No Adoption Requests</h3>
                                <p class="text-gray-500 text-sm mt-1 max-w-xs mx-auto mb-6">
                                    Currently there are no pending requests. Check back later or promote your animals.
                                </p>
                                <button class="px-5 py-2 text-sm font-bold text-coral-600 bg-coral-50 rounded-field hover:bg-coral-100 transition-colors">
                                    View All Animals
                                </button>
                            </div>

                        </div>
                        
                        {{-- Specs --}}
                        <div class="p-6 border-t border-gray-100 bg-white">
                            <h4 class="text-sm font-bold text-gray-900 mb-2">Empty State (Blank Slate)</h4>
                            <p class="text-xs text-gray-500 mb-4">
                                Ditampilkan saat tidak ada data. Gunakan border putus-putus (`border-dashed`) dan selalu berikan opsi Call-to-Action (CTA) jika memungkinkan.
                            </p>
                            <div class="space-y-1 font-mono text-[10px] text-gray-500 bg-gray-50 p-3 rounded border border-gray-100">
                                <div class="flex justify-between">
                                    <span>Container:</span>
                                    <span class="text-gray-700">border-2 border-dashed border-gray-200</span>
                                </div>
                                <div class="flex justify-between">
                                    <span>Interaction:</span>
                                    <span class="text-gray-700">Provide a clear next step button</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
