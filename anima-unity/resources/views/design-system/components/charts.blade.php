{{-- CHARTS SECTION --}}
<section id="charts" class="space-y-10 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/></svg>
                </span>
                Data Visualization
            </h3>
            <p class="text-sm text-gray-500 mt-1">Palette warna data dan kontainer responsif untuk grafik.</p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.charts</code>
    </div>

    {{-- 1. DATA PALETTE STRIP --}}
    <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Data Color Sequence</h4>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
            {{-- Color 1 --}}
            <button onclick="copyCode('text-coral-500')" class="group flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors text-left border border-transparent hover:border-gray-200">
                <div class="w-10 h-10 rounded-full bg-coral-500 shadow-sm ring-2 ring-white group-hover:scale-110 transition-transform"></div>
                <div>
                    <p class="text-xs font-bold text-gray-900">Series A</p>
                    <p class="text-[10px] text-gray-400 font-mono group-hover:text-coral-600">.text-coral-500</p>
                </div>
            </button>
            {{-- Color 2 --}}
            <button onclick="copyCode('text-pastel-blue-500')" class="group flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors text-left border border-transparent hover:border-gray-200">
                <div class="w-10 h-10 rounded-full bg-pastel-blue-500 shadow-sm ring-2 ring-white group-hover:scale-110 transition-transform"></div>
                <div>
                    <p class="text-xs font-bold text-gray-900">Series B</p>
                    <p class="text-[10px] text-gray-400 font-mono group-hover:text-pastel-blue-600">.text-pastel-blue</p>
                </div>
            </button>
            {{-- Color 3 --}}
            <button onclick="copyCode('text-pastel-lime-500')" class="group flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors text-left border border-transparent hover:border-gray-200">
                <div class="w-10 h-10 rounded-full bg-pastel-lime-500 shadow-sm ring-2 ring-white group-hover:scale-110 transition-transform"></div>
                <div>
                    <p class="text-xs font-bold text-gray-900">Series C</p>
                    <p class="text-[10px] text-gray-400 font-mono group-hover:text-pastel-lime-600">.text-pastel-lime</p>
                </div>
            </button>
            {{-- Color 4 --}}
            <button onclick="copyCode('text-pastel-yellow-500')" class="group flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors text-left border border-transparent hover:border-gray-200">
                <div class="w-10 h-10 rounded-full bg-pastel-yellow-500 shadow-sm ring-2 ring-white group-hover:scale-110 transition-transform"></div>
                <div>
                    <p class="text-xs font-bold text-gray-900">Series D</p>
                    <p class="text-[10px] text-gray-400 font-mono group-hover:text-pastel-yellow-600">.text-pastel-yellow</p>
                </div>
            </button>
             {{-- Color 5 --}}
             <button onclick="copyCode('text-gray-400')" class="group flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors text-left border border-transparent hover:border-gray-200">
                <div class="w-10 h-10 rounded-full bg-gray-400 shadow-sm ring-2 ring-white group-hover:scale-110 transition-transform"></div>
                <div>
                    <p class="text-xs font-bold text-gray-900">Neutral</p>
                    <p class="text-[10px] text-gray-400 font-mono group-hover:text-gray-600">.text-gray-400</p>
                </div>
            </button>
        </div>
    </div>

    {{-- 2. CHART CATALOG --}}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {{-- CARD 1: AREA / LINE CHART --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- COMPONENT: LINE CHART --}}
                <div x-data="{ timeframe: 'weekly' }" class="w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    {{-- Header --}}
                    <div class="px-5 py-4 border-b border-gray-50 flex justify-between items-center">
                        <div>
                            <h4 class="text-sm font-bold text-gray-900">Adoption Trends</h4>
                            <p class="text-[10px] text-gray-500">Updated just now</p>
                        </div>
                        {{-- Toggle --}}
                        <div class="flex bg-gray-100 p-0.5 rounded-lg">
                            <button @click="timeframe = 'weekly'" :class="timeframe === 'weekly' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'" class="px-2 py-1 text-[10px] font-bold rounded-md transition-all">Week</button>
                            <button @click="timeframe = 'monthly'" :class="timeframe === 'monthly' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'" class="px-2 py-1 text-[10px] font-bold rounded-md transition-all">Month</button>
                        </div>
                    </div>
                    
                    {{-- Stats --}}
                    <div class="px-5 pt-4">
                        <span class="text-2xl font-extrabold text-gray-900" x-text="timeframe === 'weekly' ? '128' : '542'">128</span>
                        <span class="text-xs text-gray-400 ml-1">Total Adoptions</span>
                    </div>

                    {{-- Chart Simulation --}}
                    <div class="h-40 w-full relative mt-2">
                        {{-- WEEKLY DATA --}}
                        <svg x-show="timeframe === 'weekly'" x-transition.opacity.duration.500ms class="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 100">
                            <defs>
                                <linearGradient id="grad1" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stop-color="#FF6F61" stop-opacity="0.2"/>
                                    <stop offset="100%" stop-color="#FF6F61" stop-opacity="0"/>
                                </linearGradient>
                            </defs>
                            <path d="M0,80 C50,80 80,30 150,50 C220,70 280,10 350,30 L400,20 V100 H0 Z" fill="url(#grad1)" />
                            <path d="M0,80 C50,80 80,30 150,50 C220,70 280,10 350,30 L400,20" fill="none" stroke="#FF6F61" stroke-width="2" />
                            {{-- Tooltip Dot --}}
                            <circle cx="350" cy="30" r="3" fill="white" stroke="#FF6F61" stroke-width="2" class="animate-pulse" />
                        </svg>

                        {{-- MONTHLY DATA --}}
                        <svg x-show="timeframe === 'monthly'" style="display:none" x-transition.opacity.duration.500ms class="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 100">
                             <defs>
                                <linearGradient id="grad2" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stop-color="#70D6FF" stop-opacity="0.2"/>
                                    <stop offset="100%" stop-color="#70D6FF" stop-opacity="0"/>
                                </linearGradient>
                            </defs>
                            <path d="M0,50 C60,60 120,80 180,40 C240,0 320,60 400,30 V100 H0 Z" fill="url(#grad2)" />
                            <path d="M0,50 C60,60 120,80 180,40 C240,0 320,60 400,30" fill="none" stroke="#70D6FF" stroke-width="2" />
                             {{-- Tooltip Dot --}}
                             <circle cx="180" cy="40" r="3" fill="white" stroke="#70D6FF" stroke-width="2" class="animate-pulse" />
                        </svg>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Area / Line Chart</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">chart.js</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Kontainer standar untuk grafik trend. Gunakan <code>h-64</code> atau <code>h-80</code> untuk area kanvas. Header harus memuat Judul dan Filter (opsional).
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-line-chart')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Container
                    </button>
                </div>
            </div>
        </div>

        {{-- CARD 2: BAR CHART (DISTRIBUTION) --}}
        <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-center relative">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- COMPONENT: BAR CHART --}}
                <div class="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                    <div class="mb-4">
                        <h4 class="text-sm font-bold text-gray-900">Activity Distribution</h4>
                    </div>
                    
                    {{-- Bars --}}
                    <div class="h-32 flex items-end justify-between gap-1 sm:gap-2">
                         @php $bars = [30, 60, 45, 80, 50, 90, 40]; @endphp
                         @foreach($bars as $key => $h)
                         <div class="w-full bg-gray-50 rounded-t-sm relative group flex flex-col justify-end h-full cursor-pointer">
                             {{-- The Bar --}}
                             <div class="w-full rounded-t hover:bg-coral-500 transition-all duration-300 relative
                                  {{ $loop->last ? 'bg-coral-500' : 'bg-pastel-blue-400' }}" 
                                  style="height: {{ $h }}%">
                                 
                                 {{-- Tooltip --}}
                                 <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 shadow-lg pointer-events-none transform translate-y-2 group-hover:translate-y-0">
                                     {{ $h }} Hits
                                 </div>
                             </div>
                         </div>
                         @endforeach
                    </div>
                    {{-- X-Axis --}}
                    <div class="flex justify-between mt-2 text-[9px] text-gray-400 font-mono uppercase">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Bar Chart</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">css-flex</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Untuk grafik sederhana, gunakan CSS Flexbox dan persentase tinggi (<code>h-[x]%</code>). Untuk data kompleks, gunakan library Chart.js.
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-bar-chart')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Container
                    </button>
                </div>
            </div>
        </div>

        {{-- CARD 3: DONUT CHART --}}
        <div class="lg:col-span-2 bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col md:flex-row h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-r border-gray-100 p-8 flex items-center justify-center md:w-1/2 relative">
                <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#000 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>
                
                {{-- COMPONENT: DONUT --}}
                <div class="relative w-40 h-40 rounded-full shadow-md hover:scale-105 transition-transform duration-500"
                     style="background: conic-gradient(#FF6F61 0% 40%, #70D6FF 40% 70%, #E9FF70 70% 100%);">
                    {{-- Inner Hole --}}
                    <div class="absolute inset-0 m-6 bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
                        <span class="text-2xl font-extrabold text-gray-900">12k</span>
                        <span class="text-[9px] text-gray-400 uppercase tracking-wider font-bold">Users</span>
                    </div>
                </div>
            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col justify-center md:w-1/2">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Donut / Pie Chart</h4>
                        <code class="text-xs text-gray-500 font-bold bg-gray-100 px-1.5 py-0.5 rounded">conic-gradient</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Gunakan <code>conic-gradient</code> CSS untuk membuat chart statis yang ringan. Sangat efektif untuk menampilkan proporsi sederhana tanpa JavaScript berat.
                </p>
                
                {{-- Legend Demo --}}
                <div class="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-2 mb-6">
                    <div class="flex items-center justify-between text-xs">
                        <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-coral-500"></span> <span class="text-gray-600">Active</span></div>
                        <span class="font-bold text-gray-900">40%</span>
                    </div>
                    <div class="flex items-center justify-between text-xs">
                        <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-pastel-blue-500"></span> <span class="text-gray-600">Pending</span></div>
                        <span class="font-bold text-gray-900">30%</span>
                    </div>
                    <div class="flex items-center justify-between text-xs">
                        <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-pastel-lime-500"></span> <span class="text-gray-600">Inactive</span></div>
                        <span class="font-bold text-gray-900">30%</span>
                    </div>
                </div>

                <div class="mt-auto">
                    <button onclick="copyCode('code-donut-chart')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Styles
                    </button>
                </div>
            </div>
        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- Line Chart Code --}}
        <textarea id="code-line-chart">
<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
    <div class="px-5 py-4 border-b border-gray-50 flex justify-between items-center">
        <h4 class="text-sm font-bold text-gray-900">Title</h4>
        </div>
    <div class="h-64 w-full relative p-4">
        <canvas id="myChart"></canvas>
    </div>
</div>
        </textarea>

        {{-- Bar Chart Code --}}
        <textarea id="code-bar-chart">
<div class="flex items-end gap-2 h-32">
    <div class="w-full bg-gray-50 rounded-t-sm h-full flex flex-col justify-end">
        <div class="bg-coral-500 w-full rounded-t relative group" style="height: 50%">
            <span class="opacity-0 group-hover:opacity-100 absolute -top-6">Value</span>
        </div>
    </div>
</div>
        </textarea>

        {{-- Donut Code --}}
        <textarea id="code-donut-chart">
<div class="relative w-40 h-40 rounded-full" 
     style="background: conic-gradient(#FF6F61 0% 40%, #70D6FF 40% 70%, #E9FF70 70% 100%);">
    <div class="absolute inset-0 m-6 bg-white rounded-full flex items-center justify-center">
        <span>Content</span>
    </div>
</div>
        </textarea>
    </div>

</section>

{{-- REUSED TOAST SCRIPT (Ensure this is in your layout) --}}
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
