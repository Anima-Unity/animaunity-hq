
    <div class="min-h-screen bg-gray-50/50 pb-20">

        {{-- HEADER --}}
        <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>
                    </div>
                    <div>
                        <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                            Design System: <span class="text-coral-600">Colors</span>
                        </h1>
                        <p class="text-xs text-gray-500 font-mono mt-0.5">Fixed Spectrum Toast Colors</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

            {{-- 1. PRIMARY BRAND (CORAL) --}}
            <section id="primary">
                <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                            <span class="w-3 h-3 rounded-full shadow-sm ring-2 ring-white" style="background-color: #FF6F61"></span>
                            Primary Brand (Coral)
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">Warna identitas utama.</p>
                    </div>
                    <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">colors.coral</code>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    @php
                        $coral = [
                            50  => '#FFF0EE',
                            100 => '#FFE0DC',
                            200 => '#FFC9C2',
                            300 => '#FFAA9E',
                            400 => '#FF8777',
                            500 => '#FF6F61', // Base
                            600 => '#E65A4B',
                            700 => '#CC4838',
                            800 => '#B33B2B',
                            900 => '#992F20',
                            950 => '#802316'
                        ];
                    @endphp

                    @foreach($coral as $shade => $hex)
                    <button onclick="copyToClipboard('bg-coral-{{ $shade }}', '{{ $hex }}')"
                        class="group text-left space-y-3 p-3 rounded-box border border-transparent hover:bg-white hover:shadow-md hover:border-gray-200 hover:-translate-y-0.5 transition-all duration-200">
                        
                        <div class="h-24 w-full rounded-box shadow-sm ring-1 ring-black/5 flex flex-col justify-end p-4 relative overflow-hidden"
                             style="background-color: {{ $hex }}">
                            <span class="{{ $shade >= 400 ? 'text-white/90' : 'text-gray-900/80' }} font-bold text-lg tracking-tight">{{ $shade }}</span>
                            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200" style="background-color: rgba(0,0,0,0.1)">
                                <svg class="{{ $shade >= 400 ? 'text-white' : 'text-gray-900' }} w-6 h-6 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                            </div>
                        </div>

                        <div class="space-y-0.5 px-1">
                            <div class="flex justify-between items-center">
                                <span class="text-[10px] font-mono text-gray-400 uppercase">{{ $hex }}</span>
                                @if($shade == 500) <span class="text-[9px] font-bold bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full tracking-wider">BASE</span> @endif
                            </div>
                            <code class="text-xs text-gray-700 font-bold block group-hover:text-coral-600 transition-colors">bg-coral-{{ $shade }}</code>
                        </div>
                    </button>
                    @endforeach
                </div>
            </section>

            {{-- 2. SEMANTIC PASTELS --}}
            <section id="pastels">
                <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                             <span class="w-3 h-3 rounded-full shadow-sm ring-2 ring-white bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-pastel-blue-400 via-pastel-lime-400 to-pastel-pink-400"></span>
                            Semantic Pastels
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">Palette fungsional (50-950). Klik warna manapun untuk copy class.</p>
                    </div>
                    <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">colors.pastel-*</code>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 items-stretch">
                    @php
                        // DATA LENGKAP SESUAI TAILWIND CONFIG
                        $pastels = [
                            'Blue' => [
                                'slug' => 'pastel-blue',
                                'desc' => 'Info / Male',
                                'base_hex' => '#70D6FF',
                                'shades' => [
                                    50 => '#F5FAFF', 100 => '#EBF5FF', 200 => '#D6EBFF', 300 => '#B6DFFF',
                                    400 => '#8FE2FF', 500 => '#70D6FF', 600 => '#4DC9FF', 700 => '#2BAEFF',
                                    800 => '#1A91FF', 900 => '#0D74D9', 950 => '#0A59A6'
                                ]
                            ],
                            'Pink' => [
                                'slug' => 'pastel-pink',
                                'desc' => 'Care / Female',
                                'base_hex' => '#FF70A6',
                                'shades' => [
                                    50 => '#FFF5F8', 100 => '#FFEBFO', 200 => '#FFD6E3', 300 => '#FFB8D1',
                                    400 => '#FF94B9', 500 => '#FF70A6', 600 => '#F2568F', 700 => '#D93E7A',
                                    800 => '#B32E64', 900 => '#912552', 950 => '#7A1D43'
                                ]
                            ],
                            'Orange' => [
                                'slug' => 'pastel-orange',
                                'desc' => 'Urgent / Warning',
                                'base_hex' => '#FF9770',
                                'shades' => [
                                    50 => '#FFF7F5', 100 => '#FFEEEB', 200 => '#FFDED6', 300 => '#FFC9B8',
                                    400 => '#FFB094', 500 => '#FF9770', 600 => '#F27F56', 700 => '#D9663E',
                                    800 => '#B34D2E', 900 => '#913E25', 950 => '#7A2F1D'
                                ]
                            ],
                            'Yellow' => [
                                'slug' => 'pastel-yellow',
                                'desc' => 'Pending / Waiting',
                                'base_hex' => '#FFD670',
                                'shades' => [
                                    50 => '#FFFDF5', 100 => '#FFFBEB', 200 => '#FFF6D6', 300 => '#FFECB8',
                                    400 => '#FFE08F', 500 => '#FFD670', 600 => '#F2C34B', 700 => '#D9A62E',
                                    800 => '#B3851E', 900 => '#916A16', 950 => '#7A5711'
                                ]
                            ],
                            'Lime' => [
                                'slug' => 'pastel-lime',
                                'desc' => 'Success / Healthy',
                                'base_hex' => '#7BC234',
                                'shades' => [
                                    50 => '#F6FDE8', 100 => '#E8F9CD', 200 => '#D1F2A2', 300 => '#B5E675',
                                    400 => '#98D651', 500 => '#7BC234', 600 => '#5DA321', 700 => '#467A1D',
                                    800 => '#375E19', 900 => '#2D4B17', 950 => '#182B0A'
                                ]
                            ],
                        ];
                    @endphp

                    @foreach($pastels as $name => $p)
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow duration-300">

                        {{-- Header Card --}}
                        <div class="p-5 border-b border-gray-100 bg-gray-50/30">
                            <div class="flex justify-between items-center mb-2">
                                <h4 class="font-bold text-gray-900 text-lg flex items-center gap-2">
                                    {{ $name }}
                                </h4>
                                <div class="w-4 h-4 rounded-full ring-2 ring-white shadow-sm" style="background-color: {{ $p['base_hex'] }}"></div>
                            </div>
                            <p class="text-xs text-gray-500 line-clamp-1">{{ $p['desc'] }}</p>
                        </div>

                        {{-- Usage Preview --}}
                        <div class="px-5 py-4 flex-grow flex flex-col justify-center">
                            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Usage Pattern</p>
                            <div class="flex items-center justify-between px-3 py-2.5 rounded-field cursor-pointer hover:shadow-sm transition-all border"
                                 style="background-color: {{ $p['base_hex'] }}15; color: {{ $p['base_hex'] }}; border-color: {{ $p['base_hex'] }}30;"
                                 onclick="copyToClipboard('bg-{{ $p['slug'] }}-50 text-{{ $p['slug'] }}-600', '{{ $p['base_hex'] }}')">
                                <span class="text-sm font-bold" style="filter: brightness(0.9)">Label {{ $name }}</span>
                                <svg class="w-4 h-4" style="color: {{ $p['base_hex'] }}" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
                            </div>
                        </div>

                        {{-- Spectrum Strip (50-950) --}}
                        <div class="p-5 space-y-2 border-t border-gray-100 mt-auto bg-gray-50/50">
                             <div class="flex justify-between items-center">
                                 <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Full Spectrum</p>
                                 <p class="text-[9px] font-mono text-gray-400">50-950</p>
                             </div>
                             
                             {{-- GRID WARNA YANG DIPERBAIKI --}}
                             <div class="grid grid-cols-11 gap-0.5 rounded-lg overflow-hidden shadow-sm border border-gray-200/50">
                                @foreach($p['shades'] as $shade => $hex)
                                {{-- 
                                    UPDATE: 
                                    Sekarang kita mengirim parameter '$hex' yang spesifik ke fungsi copyToClipboard.
                                    Jadi saat shade 900 diklik, toast akan berwarna gelap.
                                --}}
                                <div class="group relative h-7 w-full cursor-pointer hover:scale-110 hover:z-10 transition-all"
                                     style="background-color: {{ $hex }}"
                                     onclick="copyToClipboard('{{ $p['slug'] }}-{{ $shade }}', '{{ $hex }}')"
                                     title="{{ $p['slug'] }}-{{ $shade }}">
                                </div>
                                @endforeach
                             </div>
                        </div>

                    </div>
                    @endforeach
                </div>
            </section>
        </div>
    </div>

    {{-- DYNAMIC TOAST SCRIPT --}}
    <script>
        function copyToClipboard(text, colorHex) {
            navigator.clipboard.writeText(text).then(function() {
                const existingToast = document.getElementById('toast-notification');
                if(existingToast) existingToast.remove();

                const toast = document.createElement('div');
                toast.id = 'toast-notification';
                
                // Set style dinamis
                toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-box shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-100 ring-1 ring-gray-900/5';
                toast.style.borderLeftColor = colorHex; // Border kiri berwarna sesuai hex yang diklik

                toast.innerHTML = `
                    <div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white" style="background-color: ${colorHex}">
                        <svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <div>
                        <p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Class Copied!</p>
                        <p class="text-xs text-gray-500 font-mono mt-1.5 bg-gray-50 px-2 py-1 rounded border border-gray-100 select-all">${text}</p>
                    </div>
                `;
                document.body.appendChild(toast);

                requestAnimationFrame(() => {
                    toast.classList.remove('translate-y-20');
                });

                setTimeout(() => {
                    toast.classList.add('translate-y-20', 'opacity-0');
                    setTimeout(() => toast.remove(), 500);
                }, 2500);
            });
        }
    </script>
