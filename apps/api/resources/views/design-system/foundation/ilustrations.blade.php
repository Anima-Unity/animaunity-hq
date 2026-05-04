<div class="min-h-screen bg-gray-50/50 pb-12 lg:pb-20 font-sans text-gray-900">
    
    {{-- HEADER --}}
    <div class="bg-white/90 border-b border-gray-200 sticky top-0 z-40 backdrop-blur-md transition-all">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-coral-500 to-coral-600 text-white flex items-center justify-center shadow-lg shadow-coral-500/30 shrink-0">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                </div>
                <div class="min-w-0">
                    <h1 class="text-lg lg:text-xl font-extrabold tracking-tight truncate">
                        Foundation: <span class="text-coral-600">Illustrations</span>
                    </h1>
                    <p class="text-[10px] lg:text-xs text-gray-500 font-mono mt-0.5 truncate">Visual Language for Anima Unity Platform.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 space-y-12 lg:space-y-20">

        {{-- 1. PRIMARY SHOWCASE: THE LIFELINE HERO --}}
        <section id="showcase" class="relative group">
            <div class="absolute inset-0 bg-coral-50 rounded-3xl -skew-y-1 transform scale-95 opacity-50 transition-transform group-hover:skew-y-0 group-hover:scale-100 duration-500"></div>
            <div class="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden relative z-10 flex flex-col lg:flex-row">
                
                {{-- Copy Area --}}
                <div class="w-full lg:w-1/2 p-6 md:p-10 lg:p-12 flex flex-col justify-center order-2 lg:order-1">
                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-coral-50 text-coral-600 text-[10px] lg:text-xs font-bold w-fit mb-4 lg:mb-6">
                        <span class="w-2 h-2 rounded-full bg-coral-500 animate-pulse"></span>
                        Brand Concept: "Technology with a Heartbeat"
                    </div>
                    <h2 class="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">The Digital Bridge</h2>
                    <p class="text-base lg:text-lg text-gray-500 leading-relaxed mb-6 lg:mb-8">
                        Ilustrasi utama menggabungkan elemen teknis (sinyal, lokasi) dengan sentuhan organik (hewan, detak jantung) untuk merefleksikan misi: <em>"Not Just a Platform, It's a Lifeline."</em>
                    </p>
                    <button onclick="copyCode('code-hero-svg')" class="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all active:scale-95 shadow-lg shadow-gray-900/20 text-sm lg:text-base">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                        Copy Hero Asset
                    </button>
                </div>

                {{-- Visual Representation: The Lifeline --}}
                <div class="w-full lg:w-1/2 bg-gray-50/50 relative overflow-hidden flex items-center justify-center min-h-[300px] lg:min-h-[400px] order-1 lg:order-2 border-b lg:border-b-0 lg:border-l border-gray-100">
                    <div class="absolute inset-0 opacity-[0.4]" style="background-image: radial-gradient(#cbd5e1 1px, transparent 1px); background-size: 24px 24px;"></div>
                    
                    {{-- CSS Composition: Heartbeat Connection --}}
                    <div class="relative w-full max-w-xs flex flex-col items-center">
                        {{-- Pulse Line --}}
                        <div class="absolute top-1/2 left-0 right-0 h-24 -translate-y-1/2 flex items-center justify-center z-0 opacity-20">
                            <svg class="w-full h-full text-coral-300 animate-pulse" viewBox="0 0 300 100" fill="none" stroke="currentColor" stroke-width="4">
                                <path d="M0 50 L100 50 L120 10 L140 90 L160 50 L300 50" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        
                        {{-- Central Element --}}
                        <div class="relative z-10 w-32 h-32 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-white ring-4 ring-coral-50 group-hover:scale-110 transition-transform duration-500">
                            <span class="text-6xl filter drop-shadow-md">🤝</span>
                            <div class="absolute -top-2 -right-2 w-10 h-10 bg-coral-500 rounded-full flex items-center justify-center text-white shadow-lg animate-bounce">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                            </div>
                        </div>

                        {{-- Floating Badges --}}
                        <div class="absolute -bottom-8 -left-4 bg-white px-4 py-2 rounded-xl shadow-lg text-xs font-bold text-gray-600 flex items-center gap-2 animate-[bounce_3s_infinite]">
                            <span class="text-coral-500">📍</span> Geo-Tag
                        </div>
                         <div class="absolute -top-8 -right-4 bg-white px-4 py-2 rounded-xl shadow-lg text-xs font-bold text-gray-600 flex items-center gap-2 animate-[bounce_4s_infinite]">
                            <span class="text-blue-500">🤖</span> AI Triage
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {{-- 2. FEATURE ILLUSTRATIONS (Based on Landing Page Sections) --}}
        <section id="variations">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Feature Icons & Illustrations</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                
                {{-- Rescue Signal (Emergency Response) --}}
                <div class="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow group">
                    <div class="h-40 bg-red-50 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden group-hover:bg-red-100 transition-colors">
                        <div class="absolute inset-0 flex items-center justify-center">
                             <div class="w-24 h-24 border-4 border-red-200 rounded-full animate-ping opacity-75"></div>
                        </div>
                        <div class="relative z-10 text-5xl filter drop-shadow-sm">🚨</div>
                    </div>
                    <div class="flex items-center gap-2 mb-2">
                        <span class="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold uppercase rounded-md">Feature 1</span>
                    </div>
                    <h4 class="font-bold text-gray-900">Rescue Signal</h4>
                    <p class="text-sm text-gray-500 mt-2">Digunakan untuk "Emergency Response". Fokus pada urgensi dan sinyal.</p>
                </div>

                {{-- Hero Network (Volunteer) --}}
                <div class="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow group">
                     <div class="h-40 bg-orange-50 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden group-hover:bg-orange-100 transition-colors">
                        <div class="absolute top-2 right-2 text-2xl animate-pulse">⚡</div>
                        <div class="relative z-10 text-5xl">🔥</div>
                        {{-- Badges --}}
                         <div class="absolute bottom-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold shadow-sm">
                            Skill Match
                        </div>
                    </div>
                    <div class="flex items-center gap-2 mb-2">
                        <span class="px-2 py-0.5 bg-orange-100 text-orange-700 text-[10px] font-bold uppercase rounded-md">Feature 2</span>
                    </div>
                    <h4 class="font-bold text-gray-900">Hero Network</h4>
                    <p class="text-sm text-gray-500 mt-2">Merepresentasikan komunitas volunteer, training, dan aksi kolektif.</p>
                </div>

                {{-- Trust Stats (Social Proof) --}}
                <div class="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow group">
                     <div class="h-40 bg-blue-50 rounded-xl mb-4 flex items-center justify-center relative group-hover:bg-blue-100 transition-colors">
                        <div class="flex flex-col gap-2 w-full px-8">
                             <div class="bg-white p-2 rounded-lg shadow-sm flex items-center justify-between">
                                <span class="text-xs font-bold text-gray-500">Alerts</span>
                                <span class="text-xs font-bold text-blue-600">1.2K+</span>
                             </div>
                             <div class="bg-white p-2 rounded-lg shadow-sm flex items-center justify-between">
                                <span class="text-xs font-bold text-gray-500">Lives</span>
                                <span class="text-xs font-bold text-green-600">98%</span>
                             </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-2 mb-2">
                        <span class="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold uppercase rounded-md">Stats</span>
                    </div>
                    <h4 class="font-bold text-gray-900">Impact Data</h4>
                    <p class="text-sm text-gray-500 mt-2">Visualisasi data statistik untuk membangun kepercayaan (Trust).</p>
                </div>

            </div>
        </section>

        {{-- 3. SPECIFICATIONS & GUIDELINES (Consolidated) --}}
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {{-- Technical Specs --}}
            <section id="specs">
                 <h3 class="text-lg font-bold text-gray-900 mb-4">Technical Specs</h3>
                <div class="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                    <div class="overflow-x-auto">
                        <table class="w-full text-sm text-left whitespace-nowrap">
                            <thead class="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 uppercase">
                                <tr>
                                    <th class="px-6 py-3">Property</th>
                                    <th class="px-6 py-3">Standard</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100">
                                <tr>
                                    <td class="px-6 py-3 font-medium text-gray-900">Primary Color</td>
                                    <td class="px-6 py-3 font-mono text-coral-600">Coral-500 (#FF6F61)</td>
                                </tr>
                                <tr>
                                    <td class="px-6 py-3 font-medium text-gray-900">Stroke Style</td>
                                    <td class="px-6 py-3">Soft Rounded, No pure black</td>
                                </tr>
                                <tr>
                                    <td class="px-6 py-3 font-medium text-gray-900">Composition</td>
                                    <td class="px-6 py-3">Central focus + Floating elements</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {{-- Tone of Voice Guidelines --}}
            <section id="guidelines">
                <h3 class="text-lg font-bold text-gray-900 mb-4">Visual Tone: "Tech with Heartbeat"</h3>
                <div class="space-y-4">
                    <div class="flex gap-4 p-4 bg-white border border-gray-200 rounded-xl">
                        <div class="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-bold">✓</div>
                        <div>
                            <strong class="text-sm text-gray-900">Balance Tech & Organic</strong>
                            <p class="text-xs text-gray-500 mt-1">Gabungkan simbol teknologi (Pin, Sinyal, UI) dengan bentuk organik (Tangan, Hewan, Hati) untuk menunjukkan empati digital.</p>
                        </div>
                    </div>
                    <div class="flex gap-4 p-4 bg-white border border-gray-200 rounded-xl">
                        <div class="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 font-bold">✕</div>
                        <div>
                            <strong class="text-sm text-gray-900">Avoid Cold/Robotic Visuals</strong>
                            <p class="text-xs text-gray-500 mt-1">Jangan gunakan visual server, circuit board, atau elemen futuristik yang dingin tanpa elemen 'kehidupan'.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>

        {{-- 4. CONTEXTUAL IMPLEMENTATION (Live Preview) --}}
        <section id="context">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Live Implementation Contexts</h3>
            
            <div class="space-y-8">
                
                {{-- CTX 1: About Us / Mission --}}
                <div class="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row">
                    <div class="bg-gray-50 p-8 flex items-center justify-center md:w-1/3">
                        <div class="w-32 h-32 bg-coral-100 rounded-full flex items-center justify-center relative">
                            <span class="text-4xl">🐱</span>
                            <div class="absolute bottom-0 right-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-xl">🙋</div>
                        </div>
                    </div>
                    <div class="p-8 md:w-2/3 flex flex-col justify-center">
                        <span class="text-xs font-bold text-coral-600 uppercase tracking-wider mb-2">About Us Section</span>
                        <h4 class="text-xl font-bold text-gray-900">"One Hope for Every Life"</h4>
                        <p class="text-sm text-gray-500 mt-2 max-w-lg">
                            Ilustrasi untuk bagian ini harus bersifat naratif, menunjukkan transisi dari "Jalanan" ke "Keamanan" (Journey of Trust).
                        </p>
                    </div>
                </div>

                {{-- CTX 2: CTA Section --}}
                <div class="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-lg p-8 relative text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
                     {{-- Background Pattern --}}
                     <div class="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl pointer-events-none"></div>
                     
                     <div class="relative z-10">
                        <h4 class="text-xl font-bold text-white">Ready to Make a Difference?</h4>
                        <p class="text-sm text-gray-400 mt-2">Join Anima Unity and be part of the solution.</p>
                     </div>

                     <div class="relative z-10 flex items-center gap-4">
                        {{-- Avatar Group Illustration --}}
                        <div class="flex -space-x-3">
                            <div class="w-10 h-10 rounded-full bg-coral-200 border-2 border-gray-800 flex items-center justify-center text-xs">😺</div>
                            <div class="w-10 h-10 rounded-full bg-blue-200 border-2 border-gray-800 flex items-center justify-center text-xs">🐶</div>
                            <div class="w-10 h-10 rounded-full bg-white border-2 border-gray-800 flex items-center justify-center text-xs font-bold text-gray-900">+1K</div>
                        </div>
                        <button class="px-5 py-2.5 bg-coral-500 hover:bg-coral-600 text-white font-bold rounded-lg shadow-lg shadow-coral-500/30 transition-all text-sm">
                            Register Now
                        </button>
                     </div>
                </div>

            </div>
        </section>

        {{-- 5. DOWNLOADS --}}
        <section id="downloads" class="bg-gray-100 rounded-3xl p-8 relative overflow-hidden text-center">
            <div class="relative z-10">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Anima Unity Asset Pack</h3>
                <p class="text-sm text-gray-500 mb-6">Dapatkan semua ilustrasi landing page (Hero, Features, Stats).</p>
                <div class="flex justify-center gap-3">
                    <button class="px-6 py-2 bg-gray-900 text-white rounded-lg font-bold text-sm hover:bg-black transition-colors">
                        Download SVG
                    </button>
                    <button class="px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg font-bold text-sm hover:bg-gray-50 transition-colors">
                        View in Figma
                    </button>
                </div>
            </div>
        </section>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        <textarea id="code-hero-svg">
<svg class="w-full h-auto" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="200" cy="150" r="100" fill="#FFF1F2"/> <path d="M100 150 L180 150 L200 100 L220 200 L240 150 L300 150" stroke="#FF6F61" stroke-width="4" stroke-linecap="round"/>
    <text x="180" y="150" font-size="40">🤝</text>
</svg>
        </textarea>
    </div>

</div>

<script>
    function copyCode(id) {
        const text = document.getElementById(id);
        if(!text) return;
        const el = document.createElement('textarea');
        el.value = text.value;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        
        // Simple visual feedback
        const btn = document.activeElement;
        const originalText = btn.innerHTML;
        btn.innerHTML = `<span class="text-emerald-400">✓ Copied!</span>`;
        setTimeout(() => btn.innerHTML = originalText, 2000);
    }
</script>
