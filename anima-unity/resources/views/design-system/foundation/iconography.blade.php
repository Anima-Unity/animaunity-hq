<section id="iconography" class="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-20 font-sans text-gray-900">

    <header class="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-8 gap-6">
        <div class="flex items-start gap-6">
            <div class="w-16 h-16 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-lg flex-shrink-0 text-3xl select-none">
                ✨
            </div>
            <div>
                <h1 class="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Emoji System</h1>
                <p class="text-lg text-gray-500 mt-2 max-w-2xl">
                    Pengganti ikon vektor tradisional dengan <strong>Native Unicode Emoji</strong>. Pendekatan ini menciptakan antarmuka yang lebih humanis, ekspresif, dan ringan secara performa.
                </p>
            </div>
        </div>
        <div class="flex gap-2">
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">system.emoji</span>
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">v1.0</span>
        </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-12 border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div class="lg:col-span-7 bg-gray-50 p-8 md:p-16 flex flex-col justify-center items-center relative group min-h-[400px]">
            <div class="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 pointer-events-none"></div>
            
            <div class="relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 cursor-default select-none">
                <span class="text-[8rem] filter drop-shadow-2xl leading-none">🐕</span>
                
                <div class="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span class="bg-coral-500 text-white text-[10px] font-mono px-2 py-1 rounded shadow-md border-2 border-white">Native Render</span>
                </div>
            </div>
        </div>

        <div class="lg:col-span-5 bg-white p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col justify-between">
            <div class="space-y-8">
                <div>
                    <h3 class="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                        <span class="w-2 h-2 rounded-full bg-coral-500"></span>
                        Design Rationale
                    </h3>
                    <p class="text-sm text-gray-600 leading-relaxed">
                        Emoji adalah bahasa universal. Dalam konteks penyelamatan hewan, emoji memberikan nuansa emosional yang tidak bisa dicapai oleh ikon monokrom kaku. Kami memperlakukan emoji sebagai tipografi, bukan gambar.
                    </p>
                </div>
                
                <div>
                    <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Technical Specs</h3>
                    <ul class="space-y-3">
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Font Stack</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">Apple Color / Segoe UI</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Optical Scale</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">1.2x Text Size</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Accessibility</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">role="img"</span>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div class="mt-8">
                <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">HTML Structure</h3>
                <button onclick="copyCode('code-emoji-base')" class="w-full group relative flex items-center justify-between bg-gray-900 text-white px-4 py-3 rounded-lg text-xs font-mono hover:bg-gray-800 transition-all active:scale-[0.98]">
                    <span class="truncate mr-4">span role="img" aria-label="..."</span>
                    <span class="opacity-50 group-hover:opacity-100 font-sans font-bold">COPY</span>
                </button>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="group border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white">
            <div class="h-24 flex items-center justify-center mb-6 border-b border-gray-100 pb-4">
                <span class="text-4xl grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">🏠</span>
            </div>
            <h4 class="font-bold text-sm text-gray-900 mb-1">Navigation State</h4>
            <p class="text-xs text-gray-500 mb-3 h-8">Grayscale saat inactive, Full Color saat active/hover.</p>
            <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">grayscale hover:grayscale-0</code>
        </div>

        <div class="group border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white">
            <div class="h-24 flex items-center justify-center mb-6 border-b border-gray-100 pb-4">
                <button class="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                    <span>🚨</span> Report
                </button>
            </div>
            <h4 class="font-bold text-sm text-gray-900 mb-1">Button Icon</h4>
            <p class="text-xs text-gray-500 mb-3 h-8">Ukuran emoji mengikuti font size (text-base/sm).</p>
            <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">flex gap-2 items-center</code>
        </div>

        <div class="group border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white">
            <div class="h-24 flex items-center justify-center mb-6 border-b border-gray-100 pb-4">
                <span class="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold flex items-center gap-1.5 border border-green-200">
                    <span>✅</span> Verified
                </span>
            </div>
            <h4 class="font-bold text-sm text-gray-900 mb-1">Status Badge</h4>
            <p class="text-xs text-gray-500 mb-3 h-8">Pengganti icon check/cross tradisional.</p>
            <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">text-xs gap-1.5</code>
        </div>

        <div class="group border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white">
            <div class="h-24 flex items-center justify-center mb-6 border-b border-gray-100 pb-4">
                <div class="w-12 h-12 bg-coral-50 rounded-full flex items-center justify-center text-2xl border border-coral-100">
                    👤
                </div>
            </div>
            <h4 class="font-bold text-sm text-gray-900 mb-1">Avatar / Fallback</h4>
            <p class="text-xs text-gray-500 mb-3 h-8">Digunakan saat user/pet belum upload foto.</p>
            <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">bg-coral-50 rounded-full</code>
        </div>
    </div>

    <div class="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
                <thead class="bg-gray-50 text-gray-900 font-bold border-b border-gray-200">
                    <tr>
                        <th class="p-5 w-1/4">Context</th>
                        <th class="p-5 w-1/4">Emoji Size Class</th>
                        <th class="p-5 w-1/4">Container Size</th>
                        <th class="p-5">Visual Preview</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 bg-white">
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Heading (H1)</td>
                        <td class="p-5 font-mono text-xs text-gray-500">text-4xl</td>
                        <td class="p-5 text-gray-500">Auto</td>
                        <td class="p-5 text-4xl leading-none">👋</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Card Icon (L)</td>
                        <td class="p-5 font-mono text-xs text-gray-500">text-2xl</td>
                        <td class="p-5 text-gray-500">w-12 h-12</td>
                        <td class="p-5">
                            <div class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-xl">🚀</div>
                        </td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Inline Text</td>
                        <td class="p-5 font-mono text-xs text-gray-500">text-base</td>
                        <td class="p-5 text-gray-500">None</td>
                        <td class="p-5 text-base text-gray-600">Hello there! <span class="align-middle">✨</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="p-8 bg-white border border-gray-200 rounded-xl relative overflow-hidden">
            <h3 class="font-bold text-gray-900 mb-4 text-lg">Interaction States</h3>
            <div class="flex gap-8">
                <div class="text-center group cursor-pointer">
                    <div class="text-3xl grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110 mb-2">🏠</div>
                    <span class="text-xs font-bold text-gray-400 group-hover:text-gray-900 transition-colors">Home</span>
                </div>
                <div class="text-center group cursor-pointer">
                    <div class="text-3xl grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110 mb-2">🔍</div>
                    <span class="text-xs font-bold text-gray-400 group-hover:text-gray-900 transition-colors">Find</span>
                </div>
                <div class="text-center group cursor-pointer">
                    <div class="text-3xl grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110 mb-2">❤️</div>
                    <span class="text-xs font-bold text-gray-400 group-hover:text-gray-900 transition-colors">Saved</span>
                </div>
            </div>
            <p class="text-xs text-gray-500 mt-6">
                Emoji memiliki warna tetap. Untuk membuatnya menyatu dengan desain sistem, gunakan filter <code>grayscale</code> pada state <strong>inactive</strong>.
            </p>
        </div>

        <div class="p-8 bg-gray-900 border border-gray-800 rounded-xl relative overflow-hidden">
            <h3 class="font-bold text-white mb-4 text-lg">Dark Mode / Contrast</h3>
            <div class="flex gap-4">
                <div class="px-4 py-2 bg-gray-800 rounded-lg flex items-center gap-2 border border-gray-700">
                    <span class="text-xl">🌙</span>
                    <span class="text-sm text-gray-200 font-bold">Dark Mode</span>
                </div>
                <div class="px-4 py-2 bg-coral-500 rounded-lg flex items-center gap-2 border border-coral-400 shadow-lg">
                    <span class="text-xl filter drop-shadow-sm">🔥</span>
                    <span class="text-sm text-white font-bold">Brand BG</span>
                </div>
            </div>
            <p class="text-xs text-gray-400 mt-6">
                Emoji umumnya memiliki outline putih atau stroke gelap yang membuatnya aman di background terang maupun gelap.
            </p>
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
                    <span>Selalu gunakan <code>aria-label</code> (contoh: aria-label="Cat") agar accessible bagi screen reader.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Gunakan emoji sebagai <strong>metafora</strong> (misal: 🧶 untuk "Playful"), bukan hanya representasi literal.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Tambahkan class <code>select-none</code> pada emoji navigasi agar tidak ter-blok saat di-klik berulang.</span>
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
                    <span>Jangan gunakan emoji yang ambigu atau memiliki konotasi ganda (double entendre) yang tidak profesional.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Hindari mengganti ikon sistem kritis (seperti Hamburger Menu ☰ atau Close X) dengan emoji.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Jangan gunakan skin-tone specific (👍🏽) sebagai default UI, gunakan warna kuning netral (👍).</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <span class="text-5xl blur-[2px]">🐱</span>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Blurred/Low Res
            </div>
        </div>
        
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <span class="text-4xl scale-y-150 transform">🐶</span>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Stretched
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <button class="bg-blue-500 text-white px-3 py-1 rounded">Save 💾</button>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Outdated Metaphor
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                 <span class="text-xs">Menu: 🍔</span>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Confusing Nav
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-gray-900 text-white rounded-2xl p-8 shadow-xl">
            <h3 class="flex items-center gap-3 font-bold text-lg mb-6">
                <span class="w-1.5 h-6 bg-coral-500 rounded-full"></span>
                Font Stack Priority
            </h3>
            <p class="text-gray-400 text-sm mb-4">
                Browser akan me-render emoji sesuai OS. Kita tidak meng-embed font emoji custom untuk performa (zero layout shift).
            </p>
            <div class="bg-gray-950 rounded-lg p-5 font-mono text-xs leading-relaxed text-blue-400 border border-gray-800 shadow-inner">
                font-family: <br>
                &nbsp;&nbsp;"Apple Color Emoji", <span class="text-gray-500">// iOS & macOS</span><br>
                &nbsp;&nbsp;"Segoe UI Emoji", <span class="text-gray-500">// Windows</span><br>
                &nbsp;&nbsp;"Noto Color Emoji", <span class="text-gray-500">// Android</span><br>
                &nbsp;&nbsp;sans-serif;
            </div>
        </div>

        <div class="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <h3 class="flex items-center gap-3 font-bold text-lg text-gray-900 mb-6">
                <span class="w-1.5 h-6 bg-coral-500 rounded-full"></span>
                Vertical Alignment
            </h3>
            <p class="text-sm text-gray-600 mb-4">
                Emoji seringkali memiliki baseline yang berbeda dengan teks alfabet. Gunakan flexbox untuk alignment yang presisi.
            </p>
            <div class="bg-gray-100 p-4 rounded flex items-center gap-2 border border-gray-200">
                <div class="flex items-center gap-2 bg-white px-3 py-1 rounded border border-gray-300">
                    <span class="text-xl leading-none pt-0.5">🐈</span>
                    <span class="text-sm font-bold">Cat (Aligned)</span>
                </div>
                <code class="text-[10px] text-gray-500">items-center</code>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">✏️</span>
            <h5 class="font-bold text-sm text-gray-900">Typography</h5>
            <p class="text-xs text-gray-500 mt-2">Pasangkan dengan font Figtree Bold untuk kesan modern.</p>
        </div>
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">🔳</span>
            <h5 class="font-bold text-sm text-gray-900">Containers</h5>
            <p class="text-xs text-gray-500 mt-2">Bungkus emoji dalam rounded-box (bg-gray-50) untuk struktur.</p>
        </div>
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block">✨</span>
            <h5 class="font-bold text-sm text-gray-900">Motion</h5>
            <p class="text-xs text-gray-500 mt-2">Tambahkan <code>hover:scale-110</code> untuk interaksi yang playful.</p>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors text-2xl">
                 📋
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Copy Base HTML</h4>
            <p class="text-xs text-gray-500 mb-4">Accessible Span Tag</p>
            <button onclick="copyCode('code-emoji-base')" class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors text-2xl">
                 📚
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Emojipedia</h4>
            <p class="text-xs text-gray-500 mb-4">Browse All Emojis</p>
            <button class="text-xs font-bold text-coral-600 group-hover:underline">Visit Site</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors text-2xl">
                 🐾
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Animal Collection</h4>
            <p class="text-xs text-gray-500 mb-4">Curated Pet Emojis</p>
            <button class="text-xs font-bold text-coral-600 group-hover:underline">View List</button>
        </div>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-l-coral-500 shadow-sm">
        <div>
            <h3 class="font-bold text-gray-900 text-lg">Need Context?</h3>
            <p class="text-gray-600 text-sm mt-1">Bingung memilih emoji yang tepat untuk fitur baru? Lihat panduan tone of voice kami.</p>
        </div>
        <div class="flex gap-4 w-full md:w-auto">
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-colors">Tone Guidelines</button>
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-coral-500 text-white rounded-lg text-sm font-bold hover:bg-coral-600 shadow-sm shadow-coral-200 transition-colors">Contact Design Team</button>
        </div>
    </div>

    <div style="display: none;">
        <textarea id="code-emoji-base"><span role="img" aria-label="description" class="select-none">🐶</span></textarea>
        
        <textarea id="code-nav-emoji">
<span class="text-xl grayscale opacity-60">🏠</span>
<span class="text-xl grayscale-0 opacity-100">🏠</span>
        </textarea>

        <textarea id="code-btn-emoji">
<button class="flex items-center gap-2">
    <span>🚨</span>
    <span>Label</span>
</button>
        </textarea>
    </div>

    <script>
        function copyCode(elementId) {
            const copyText = document.getElementById(elementId);
            if (!copyText) return;

            navigator.clipboard.writeText(copyText.value).then(function() {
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
