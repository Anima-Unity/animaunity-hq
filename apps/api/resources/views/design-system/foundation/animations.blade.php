<section id="animations" class="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-20 font-sans text-gray-900">

    <header class="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-8 gap-6">
        <div class="flex items-start gap-6">
            <div class="w-16 h-16 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-lg flex-shrink-0">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <div>
                <h1 class="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Motion System</h1>
                <p class="text-lg text-gray-500 mt-2 max-w-2xl">
                    Sistem koreografi antarmuka untuk Loading State, User Feedback, dan Entrance storytelling. Motion di Anima Unity bukan sekadar dekorasi, tapi komunikasi.
                </p>
            </div>
        </div>
        <div class="flex gap-2">
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">extend.animation</span>
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">v1.1</span>
        </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-12 border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div class="lg:col-span-7 bg-gray-50 p-8 md:p-16 flex flex-col items-center justify-center relative group min-h-[400px]">
            <div class="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 pointer-events-none"></div>
            
            <div x-data="{ state: 'loading' }" class="relative z-10 flex flex-col items-center gap-8 w-full max-w-xs">
                
                <div class="flex bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
                    <button @click="state = 'loading'" :class="state === 'loading' ? 'bg-gray-100 text-gray-900 font-bold' : 'text-gray-500 hover:bg-gray-50'" class="px-3 py-1 text-xs rounded transition-colors">Loading</button>
                    <button @click="state = 'ready'" :class="state === 'ready' ? 'bg-gray-100 text-gray-900 font-bold' : 'text-gray-500 hover:bg-gray-50'" class="px-3 py-1 text-xs rounded transition-colors">Content</button>
                    <button @click="state = 'error'" :class="state === 'error' ? 'bg-gray-100 text-gray-900 font-bold' : 'text-gray-500 hover:bg-gray-50'" class="px-3 py-1 text-xs rounded transition-colors">Error</button>
                </div>

                <div class="w-full bg-white rounded-2xl shadow-lg border border-gray-100 p-5 overflow-hidden min-h-[140px]">
                    
                    <div x-show="state === 'loading'" x-transition.opacity class="animate-pulse space-y-4">
                        <div class="flex gap-4">
                            <div class="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0"></div>
                            <div class="space-y-2 flex-1 py-1">
                                <div class="h-2 bg-gray-200 rounded w-3/4"></div>
                                <div class="h-2 bg-gray-200 rounded w-1/2"></div>
                            </div>
                        </div>
                        <div class="h-8 bg-gray-200 rounded-lg w-full mt-4"></div>
                    </div>

                    <div x-show="state === 'ready'" class="animate-fade-in-up">
                        <div class="flex gap-4 items-center mb-4">
                            <div class="w-12 h-12 bg-coral-100 text-coral-600 rounded-full flex items-center justify-center font-bold text-lg">🐶</div>
                            <div>
                                <h4 class="font-bold text-gray-900">Golden Retriever</h4>
                                <p class="text-xs text-gray-500">Found 2km away</p>
                            </div>
                        </div>
                        <button class="w-full py-2 bg-coral-500 text-white rounded-lg font-bold text-sm shadow-sm active:scale-95 transition-transform duration-100">
                            Adopt Me
                        </button>
                    </div>

                    <div x-show="state === 'error'" class="animate-shake flex flex-col items-center justify-center text-center py-2 text-red-500">
                         <svg class="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                         <p class="text-xs font-bold">Failed to load data</p>
                         <button @click="state = 'loading'" class="mt-2 text-[10px] underline text-gray-500">Retry</button>
                    </div>

                </div>
            </div>
        </div>

        <div class="lg:col-span-5 bg-white p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col justify-between">
            <div class="space-y-8">
                <div>
                    <h3 class="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                        <span class="w-2 h-2 rounded-full bg-coral-500"></span>
                        Philosophy
                    </h3>
                    <p class="text-sm text-gray-600 leading-relaxed">
                        Kami menggunakan 4 prinsip utama animasi: <strong>Standard</strong> (Loading), <strong>Entrance</strong> (Fade Up), <strong>Feedback</strong> (Shake), dan <strong>Tactile</strong> (Scale). Transisi harus terasa cepat (≤300ms) dan smooth (ease-out).
                    </p>
                </div>
                
                <div>
                    <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Key Specifications</h3>
                    <ul class="space-y-3">
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Loading Duration</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">2s (Infinite)</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Entrance Easing</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">ease-out</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Button Press</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">scale-95 (100ms)</span>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div class="mt-8">
                <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Implementation</h3>
                <button onclick="copyCode('code-entrance')" class="w-full group relative flex items-center justify-between bg-gray-900 text-white px-4 py-3 rounded-lg text-xs font-mono hover:bg-gray-800 transition-all active:scale-[0.98]">
                    <span class="truncate mr-4">animate-fade-in-up</span>
                    <span class="opacity-50 group-hover:opacity-100 font-sans font-bold">COPY</span>
                </button>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-48 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-6">
                 <div class="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <div class="animate-pulse space-y-3">
                        <div class="h-16 bg-gray-200 rounded-lg w-full"></div>
                        <div class="h-2 bg-gray-200 rounded w-1/2"></div>
                    </div>
                </div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Skeleton / Pulse</h4>
                <p class="text-xs text-gray-500 mb-3">Fetching data state.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">animate-pulse</code>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-48 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-4">
                 <div class="relative group/icon cursor-pointer">
                    <div class="absolute -top-1 -right-1 flex h-3 w-3">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral-400 opacity-75"></span>
                        <span class="relative inline-flex rounded-full h-3 w-3 bg-coral-500"></span>
                    </div>
                    <div class="p-3 bg-white rounded-full shadow-sm border border-gray-200">
                        <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                    </div>
                </div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Attention / Ping</h4>
                <p class="text-xs text-gray-500 mb-3">Unseen notification badge.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">animate-ping</code>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-48 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-6">
                <div x-data="{ shake: true }" @mouseenter="shake = true; setTimeout(() => shake=false, 500)">
                    <div class="px-4 py-2 bg-white border border-red-300 rounded-lg text-red-500 text-sm font-bold shadow-sm" :class="shake ? 'animate-shake' : ''">
                        Invalid Input!
                    </div>
                    <p class="text-[10px] text-gray-400 text-center mt-2">Hover to replay</p>
                </div>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Error / Shake</h4>
                <p class="text-xs text-gray-500 mb-3">Validation feedback.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">animate-shake</code>
            </div>
        </div>

        <div class="group border border-gray-200 rounded-xl p-0 overflow-hidden hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white flex flex-col">
            <div class="h-48 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-4">
                 <button class="w-12 h-12 bg-coral-500 rounded-full flex items-center justify-center text-white shadow-md">
                    <svg class="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </button>
            </div>
            <div class="p-5">
                <h4 class="font-bold text-sm text-gray-900 mb-1">Async / Spin</h4>
                <p class="text-xs text-gray-500 mb-3">Processing request.</p>
                <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">animate-spin</code>
            </div>
        </div>
    </div>

    <div class="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
                <thead class="bg-gray-50 text-gray-900 font-bold border-b border-gray-200">
                    <tr>
                        <th class="p-5 w-1/4">Animation Name</th>
                        <th class="p-5 w-1/4">Class</th>
                        <th class="p-5 w-1/4">Duration / Curve</th>
                        <th class="p-5">Use Case</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 bg-white">
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Entrance</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">animate-fade-in-up</code></td>
                        <td class="p-5 text-gray-500">0.5s ease-out</td>
                        <td class="p-5 text-gray-600">Munculnya card/elemen saat scroll.</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Shake</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">animate-shake</code></td>
                        <td class="p-5 text-gray-500">0.5s cubic-bezier</td>
                        <td class="p-5 text-gray-600">Error validation feedback.</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Tactile Press</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">active:scale-95</code></td>
                        <td class="p-5 text-gray-500">100ms ease-in-out</td>
                        <td class="p-5 text-gray-600">Feedback klik pada tombol.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="border border-gray-200 rounded-xl p-8 bg-gray-50 hover:bg-white hover:shadow-md transition-all">
            <h4 class="flex items-center gap-3 font-bold text-gray-900 mb-6 text-xl">
                <span class="text-2xl">⚡</span> Micro-Interactions
            </h4>
            <p class="text-sm text-gray-600 mb-4">Interaksi kecil yang memberikan feedback langsung.</p>
            <ul class="text-sm text-gray-600 space-y-3">
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span><strong>Buttons:</strong> Selalu gunakan <code>active:scale-95</code>.</span>
                </li>
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span><strong>Toggles:</strong> Gunakan transition warna dan posisi (duration-200).</span>
                </li>
            </ul>
        </div>

        <div class="border border-gray-200 rounded-xl p-8 bg-gray-50 hover:bg-white hover:shadow-md transition-all">
            <h4 class="flex items-center gap-3 font-bold text-gray-900 mb-6 text-xl">
                <span class="text-2xl">🎬</span> Macro-Choreography
            </h4>
            <p class="text-sm text-gray-600 mb-4">Pergerakan elemen besar saat halaman dimuat.</p>
            <ul class="text-sm text-gray-600 space-y-3">
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span><strong>Staggering:</strong> Gunakan delay (100ms, 200ms) untuk list item.</span>
                </li>
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span><strong>Entrance:</strong> Elemen masuk dari bawah (translate-y) dengan fade-in.</span>
                </li>
            </ul>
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
                    <span>Gunakan <strong>Skeleton Loading</strong> untuk konten yang butuh waktu >300ms.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Hentikan animasi infinite (seperti ping/bounce) setelah user berinteraksi.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Gunakan "Staggering" (animation-delay) agar list item tidak muncul serentak kaku.</span>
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
                    <span>Jangan gunakan durasi animasi >800ms (terasa lambat/groggy).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Hindari <code>animate-bounce</code> pada elemen besar (sangat mengganggu).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Jangan animasikan property yang berat (width/height), gunakan transform/opacity.</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <div class="w-full h-full bg-red-100 animate-pulse duration-[50ms]"></div>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Too Fast (Flicker)
            </div>
        </div>
        
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <button class="bg-red-500 text-white px-3 py-1 rounded animate-bounce">Click Me</button>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Constant Bouncing
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <div class="w-16 h-16 bg-gray-300 transition-all duration-[2000ms] hover:bg-red-500 rounded"></div>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Too Slow (>1s)
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <span class="animate-spin block">Text</span>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Spinning Text
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-1 gap-8">
        <div class="bg-gray-900 text-white rounded-2xl p-8 shadow-xl border border-gray-800 relative group">
            <div class="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
                <div class="flex items-center gap-3">
                    <span class="text-2xl">⚙️</span>
                    <div>
                        <h3 class="font-bold text-lg">Tailwind Configuration</h3>
                        <p class="text-xs text-gray-400">Required for custom animations (Shake & Fade Up)</p>
                    </div>
                </div>
                <button onclick="copyCode('config-full')" class="text-xs bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded text-gray-300 transition-colors">Copy Config</button>
            </div>
            
            <pre id="config-full" class="font-mono text-xs text-gray-300 leading-relaxed overflow-x-auto p-4 bg-gray-950 rounded-lg border border-gray-800 selection:bg-coral-500/30">
theme: {
  extend: {
    animation: {
      'shake': <span class="text-green-400">'shake 0.5s cubic-bezier(.36,.07,.19,.97) both'</span>,
      'fade-in-up': <span class="text-green-400">'fadeInUp 0.5s ease-out'</span>,
    },
    keyframes: {
      shake: {
        <span class="text-blue-300">'10%, 90%'</span>: { transform: 'translate3d(-1px, 0, 0)' },
        <span class="text-blue-300">'20%, 80%'</span>: { transform: 'translate3d(2px, 0, 0)' },
        <span class="text-blue-300">'30%, 50%, 70%'</span>: { transform: 'translate3d(-4px, 0, 0)' },
        <span class="text-blue-300">'40%, 60%'</span>: { transform: 'translate3d(4px, 0, 0)' }
      },
      fadeInUp: {
        <span class="text-blue-300">'0%'</span>: { opacity: '0', transform: 'translateY(20px)' },
        <span class="text-blue-300">'100%'</span>: { opacity: '1', transform: 'translateY(0)' },
      }
    }
  }
}</pre>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm md:col-span-2">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Vestibular Disorders</h4>
            <p class="text-sm text-gray-600 mb-3 leading-relaxed">
                Animasi gerak yang berlebihan dapat menyebabkan pusing/mual bagi sebagian pengguna. Anima DS wajib menghormati setting sistem operasi.
            </p>
            <div class="bg-gray-50 border border-gray-200 p-3 rounded text-xs font-mono text-gray-600">
                @media (prefers-reduced-motion: reduce) {<br>
                &nbsp;&nbsp;* { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }<br>
                }
            </div>
        </div>
        
        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Essential Motion</h4>
            <p class="text-sm text-gray-600 mb-3 leading-relaxed">
                Loading spinner dan progress bar dianggap "Essential Motion" dan boleh tetap ada meski reduced-motion aktif, karena memberikan informasi status sistem.
            </p>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">⏱️</span>
            <h5 class="font-bold text-sm text-gray-900">Duration</h5>
            <p class="text-xs text-gray-500 mt-2">Standard transition duration adalah <strong>300ms</strong>.</p>
        </div>
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">📈</span>
            <h5 class="font-bold text-sm text-gray-900">Easing</h5>
            <p class="text-xs text-gray-500 mt-2">Gunakan <strong>ease-out</strong> untuk entrance, <strong>ease-in</strong> untuk exit.</p>
        </div>
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">📶</span>
            <h5 class="font-bold text-sm text-gray-900">Stagger</h5>
            <p class="text-xs text-gray-500 mt-2">Delay 100ms antar item dalam list.</p>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Skeleton</h4>
            <p class="text-xs text-gray-500 mb-4">HTML Structure</p>
            <button onclick="copyCode('code-pulse')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Shake Input</h4>
            <p class="text-xs text-gray-500 mb-4">HTML Structure</p>
            <button onclick="copyCode('code-shake')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Spinner</h4>
            <p class="text-xs text-gray-500 mb-4">SVG Code</p>
            <button onclick="copyCode('code-spin')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-l-coral-500 shadow-sm">
        <div>
            <h3 class="font-bold text-gray-900 text-lg">Need Interaction Help?</h3>
            <p class="text-gray-600 text-sm mt-1">Struggling with complex choreography or AlpineJS integration? Check the guide.</p>
        </div>
        <div class="flex gap-4 w-full md:w-auto">
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-colors">Interaction Guide</button>
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-coral-500 text-white rounded-lg text-sm font-bold hover:bg-coral-600 shadow-sm shadow-coral-200 transition-colors">Contact Dev Team</button>
        </div>
    </div>

    <div style="display: none;">
        <textarea id="code-pulse">
<div class="animate-pulse space-y-4">
    <div class="flex gap-4">
        <div class="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0"></div>
        <div class="space-y-2 flex-1 py-1">
            <div class="h-2 bg-gray-200 rounded w-3/4"></div>
            <div class="h-2 bg-gray-200 rounded w-1/2"></div>
        </div>
    </div>
</div>
        </textarea>

        <textarea id="code-shake">
<input type="text" class="animate-shake border-red-500 text-red-600" placeholder="Invalid input">
        </textarea>

        <textarea id="code-spin">
<svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
</svg>
        </textarea>

        <textarea id="code-entrance">
<div class="animate-fade-in-up">
    </div>
        </textarea>
    </div>

    <script>
        function copyCode(elementId) {
            const copyText = document.getElementById(elementId);
            if (!copyText) return;

            // Handle pre tag or textarea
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
