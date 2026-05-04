            {{-- 5. ADVANCED INPUTS --}}
            <section id="inputs" class="space-y-8 scroll-mt-24">
                
                {{-- HEADER --}}
                <div class="flex items-end justify-between border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                            <span class="w-8 h-8 rounded-lg bg-coral-500 flex items-center justify-center shadow-lg shadow-coral-500/20">
                                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                            </span>
                            Advanced Inputs
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">Komponen input kompleks untuk upload file dan pengaturan boolean.</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {{-- 1. FILE UPLOAD (DROPZONE) --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group/card hover:shadow-md transition-shadow duration-300">
                        {{-- Preview Area --}}
                        <div class="bg-gray-50 border-b border-gray-100 p-8">
                            <label class="block text-sm font-bold text-gray-900 mb-3">Upload Animal Photo</label>
                            
                            {{-- The Dropzone Component --}}
                            <div class="flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-box hover:bg-white hover:border-coral-400 transition-all cursor-pointer group relative">
                                <div class="space-y-2 text-center relative z-10">
                                    {{-- Icon with Group Hover Effect --}}
                                    <div class="mx-auto h-12 w-12 text-gray-400 group-hover:text-coral-500 transition-colors transform group-hover:scale-110 duration-300 flex items-center justify-center">
                                        <svg class="h-10 w-10" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </div>
                                    <div class="text-sm text-gray-600">
                                        <label class="relative cursor-pointer rounded-md font-bold text-coral-600 hover:text-coral-700 focus-within:outline-none">
                                            <span>Upload a file</span>
                                        </label>
                                        <span class="pl-1">or drag and drop</span>
                                    </div>
                                    <p class="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                </div>
                            </div>
                        </div>

                        {{-- Details --}}
                        <div class="p-6 flex flex-col flex-grow">
                            <h4 class="font-bold text-gray-900 text-lg mb-2">Dashed Dropzone</h4>
                            <p class="text-xs text-gray-500 leading-relaxed mb-4">
                                Area upload dengan border putus-putus (<code>border-dashed</code>) untuk memberikan affordance "drop area". Menggunakan utility <code>group</code> pada parent untuk mengubah warna icon dan border saat di-hover.
                            </p>
                            
                            <div class="mt-auto space-y-3">
                                <div class="bg-gray-50 p-3 rounded-field border border-gray-100">
                                    <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Key Classes</p>
                                    <div class="space-y-1">
                                        <code class="block text-xs text-gray-600">border-2 border-dashed border-gray-300</code>
                                        <code class="block text-xs text-coral-600">hover:border-coral-400</code>
                                        <code class="block text-xs text-gray-600">group-hover:text-coral-500 (on icon)</code>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {{-- 2. TOGGLES (SWITCHES) --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group/card hover:shadow-md transition-shadow duration-300">
                        {{-- Preview Area --}}
                        <div class="bg-gray-50 border-b border-gray-100 p-8 flex flex-col justify-center h-[240px]">
                            <div class="w-full max-w-xs mx-auto space-y-6 bg-white p-6 rounded-box shadow-sm border border-gray-100">
                                
                                {{-- Active State --}}
                                <div class="flex items-center justify-between cursor-pointer" onclick="toggleDemo(this)">
                                    <span class="text-sm font-bold text-gray-900">Email Alerts</span>
                                    {{-- Toggle Button --}}
                                    <button type="button" class="bg-coral-500 relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none data-[state=on]:bg-coral-500 data-[state=off]:bg-gray-200" data-state="on">
                                        <span class="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out data-[state=on]:translate-x-5 data-[state=off]:translate-x-0" data-state="on"></span>
                                    </button>
                                </div>

                                {{-- Inactive State --}}
                                <div class="flex items-center justify-between cursor-pointer" onclick="toggleDemo(this)">
                                    <span class="text-sm font-medium text-gray-500">SMS Notifications</span>
                                    {{-- Toggle Button --}}
                                    <button type="button" class="bg-gray-200 relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none data-[state=on]:bg-coral-500 data-[state=off]:bg-gray-200" data-state="off">
                                        <span class="translate-x-0 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out data-[state=on]:translate-x-5 data-[state=off]:translate-x-0" data-state="off"></span>
                                    </button>
                                </div>

                            </div>
                            <p class="text-center text-xs text-gray-400 mt-4 italic">(Click toggles to interact)</p>
                        </div>

                        {{-- Details --}}
                        <div class="p-6 flex flex-col flex-grow">
                            <h4 class="font-bold text-gray-900 text-lg mb-2">Toggle Switches</h4>
                            <p class="text-xs text-gray-500 leading-relaxed mb-4">
                                Pengganti checkbox standar untuk pengaturan yang bersifat langsung (On/Off). Menggunakan transisi warna background dan posisi lingkaran (translate-x).
                            </p>
                            
                            <div class="mt-auto grid grid-cols-2 gap-3">
                                <div class="bg-coral-50 p-3 rounded-field border border-coral-100">
                                    <p class="text-[10px] font-bold text-coral-600 uppercase tracking-wider mb-1">State: ON</p>
                                    <code class="block text-[10px] text-gray-600">bg-coral-500</code>
                                    <code class="block text-[10px] text-gray-600">translate-x-5</code>
                                </div>
                                <div class="bg-gray-50 p-3 rounded-field border border-gray-100">
                                    <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">State: OFF</p>
                                    <code class="block text-[10px] text-gray-600">bg-gray-200</code>
                                    <code class="block text-[10px] text-gray-600">translate-x-0</code>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {{-- Script Sederhana untuk Demo Toggle --}}
            <script>
                function toggleDemo(element) {
                    const button = element.querySelector('button');
                    const knob = button.querySelector('span');
                    const label = element.querySelector('span:first-child');
                    
                    const currentState = button.getAttribute('data-state');
                    const newState = currentState === 'on' ? 'off' : 'on';
            
                    // Update State Attribute
                    button.setAttribute('data-state', newState);
                    knob.setAttribute('data-state', newState);

                    // Visual Logic (Tailwind classes toggle simulation)
                    if (newState === 'on') {
                        button.classList.remove('bg-gray-200');
                        button.classList.add('bg-coral-500');
                        
                        knob.classList.remove('translate-x-0');
                        knob.classList.add('translate-x-5');

                        label.classList.remove('text-gray-500', 'font-medium');
                        label.classList.add('text-gray-900', 'font-bold');
                    } else {
                        button.classList.remove('bg-coral-500');
                        button.classList.add('bg-gray-200');
                        
                        knob.classList.remove('translate-x-5');
                        knob.classList.add('translate-x-0');

                        label.classList.remove('text-gray-900', 'font-bold');
                        label.classList.add('text-gray-500', 'font-medium');
                    }
                }
            </script>
