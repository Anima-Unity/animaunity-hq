<section id="typography" class="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-20 font-sans text-gray-900">

    <header class="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-8 gap-6">
        <div class="flex items-start gap-6">
            <div class="w-16 h-16 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-lg flex-shrink-0">
                <span class="font-serif text-3xl font-medium">Aa</span>
            </div>
            <div>
                <h1 class="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Typography</h1>
                <p class="text-lg text-gray-500 mt-2 max-w-2xl">
                    The clear, empathetic voice of Anima Unity utilizing the <strong>Figtree</strong> typeface. Designed for readability in high-stress emergency contexts.
                </p>
            </div>
        </div>
        <div class="flex gap-2">
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">font-figtree</span>
            <span class="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">v1.2</span>
        </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-12 border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div class="lg:col-span-7 bg-gray-50 p-8 md:p-16 flex flex-col justify-center relative group min-h-[400px]">
            <div class="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 pointer-events-none"></div>
            
            <div class="relative z-10 transition-transform duration-500 group-hover:translate-x-2">
                <h1 class="text-4xl md:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-6">
                    Not Just a Platform,<br>
                    It's a <span class="text-coral-500 underline decoration-4 decoration-coral-200 underline-offset-4">Lifeline.</span>
                </h1>
                <p class="text-xl text-gray-600 max-w-lg leading-relaxed">
                    Don't let them fight alone. Anima Unity connects your report to a network of rescuers in seconds.
                </p>
            </div>

            <div class="absolute top-16 left-8 h-[calc(100%-8rem)] w-px bg-coral-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center">
                <span class="absolute -left-20 bg-coral-500 text-white text-[10px] font-mono px-2 py-1 rounded">Padding 4rem</span>
            </div>
        </div>

        <div class="lg:col-span-5 bg-white p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col justify-between">
            <div class="space-y-8">
                <div>
                    <h3 class="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                        <span class="w-2 h-2 rounded-full bg-coral-500"></span>
                        Concept & Rationale
                    </h3>
                    <p class="text-sm text-gray-600 leading-relaxed">
                        Our typography balances <strong>emotional urgency</strong> with <strong>technical clarity</strong>. Headings use tight tracking (-0.025em) for impact, while body text prioritizes high readability (1.5 line-height) for emergency contexts where speed is crucial.
                    </p>
                </div>
                
                <div>
                    <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Key Specifications</h3>
                    <ul class="space-y-3">
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Font Family</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">Figtree</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Primary Weight</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">ExtraBold (800)</span>
                        </li>
                        <li class="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                            <span class="text-gray-600">Body Weight</span>
                            <span class="font-mono text-xs text-gray-900 bg-gray-100 px-2 py-1 rounded">Regular (400)</span>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div class="mt-8">
                <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Usage Implementation</h3>
                <button class="w-full group relative flex items-center justify-between bg-gray-900 text-white px-4 py-3 rounded-lg text-xs font-mono hover:bg-gray-800 transition-all active:scale-[0.98]">
                    <span class="truncate mr-4">font-sans font-extrabold text-6xl tracking-tight</span>
                    <span class="opacity-50 group-hover:opacity-100 font-sans font-bold">COPY</span>
                </button>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="group border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white">
            <div class="h-24 flex items-end mb-6 border-b border-gray-100 pb-4">
                <span class="text-4xl font-extrabold text-gray-900 tracking-tight">Hero</span>
            </div>
            <h4 class="font-bold text-sm text-gray-900 mb-1">Display / Hero</h4>
            <p class="text-xs text-gray-500 mb-3 h-8">Used for main landing page value propositions.</p>
            <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">text-4xl/5xl font-extrabold</code>
        </div>

        <div class="group border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white">
            <div class="h-24 flex items-end mb-6 border-b border-gray-100 pb-4">
                <span class="text-2xl font-bold text-gray-900 tracking-tight">Heading</span>
            </div>
            <h4 class="font-bold text-sm text-gray-900 mb-1">Section Titles (H2)</h4>
            <p class="text-xs text-gray-500 mb-3 h-8">Standard divider for major page sections.</p>
            <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">text-2xl/3xl font-bold</code>
        </div>

        <div class="group border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white">
            <div class="h-24 flex items-end mb-6 border-b border-gray-100 pb-4">
                <span class="text-lg font-bold text-gray-900">Card Title</span>
            </div>
            <h4 class="font-bold text-sm text-gray-900 mb-1">Component Title (H3)</h4>
            <p class="text-xs text-gray-500 mb-3 h-8">Used inside cards, widgets, and modals.</p>
            <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">text-lg/xl font-bold</code>
        </div>

        <div class="group border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-coral-200 transition-all duration-300 bg-white">
            <div class="h-24 flex items-end mb-6 border-b border-gray-100 pb-4">
                <span class="text-xs font-bold text-coral-500 uppercase tracking-wider">FEATURE TAG</span>
            </div>
            <h4 class="font-bold text-sm text-gray-900 mb-1">Kicker / Meta</h4>
            <p class="text-xs text-gray-500 mb-3 h-8">Eyebrow text above headings or tags.</p>
            <code class="text-[10px] bg-gray-50 border border-gray-100 px-2 py-1 rounded text-gray-600 block w-fit">text-xs font-bold uppercase</code>
        </div>
    </div>

    <div class="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
                <thead class="bg-gray-50 text-gray-900 font-bold border-b border-gray-200">
                    <tr>
                        <th class="p-5 w-1/5">Use Case</th>
                        <th class="p-5 w-1/6">Size (rem/px)</th>
                        <th class="p-5 w-1/4">Tailwind Class</th>
                        <th class="p-5">Visual Preview</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 bg-white">
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Page Title (H1)</td>
                        <td class="p-5 font-mono text-xs text-gray-500">2.25rem (36px)</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">text-4xl font-extrabold</code></td>
                        <td class="p-5 text-4xl font-extrabold text-gray-900 truncate tracking-tight">Help Them Find a Home</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Section Title (H2)</td>
                        <td class="p-5 font-mono text-xs text-gray-500">1.875rem (30px)</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">text-3xl font-bold</code></td>
                        <td class="p-5 text-3xl font-bold text-gray-900 truncate tracking-tight">How it Works</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Subtitle / Lead</td>
                        <td class="p-5 font-mono text-xs text-gray-500">1.25rem (20px)</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">text-xl text-gray-600</code></td>
                        <td class="p-5 text-xl text-gray-600 truncate">Technology with a Heartbeat</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Body Text</td>
                        <td class="p-5 font-mono text-xs text-gray-500">1rem (16px)</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">text-base text-gray-600</code></td>
                        <td class="p-5 text-base text-gray-600 truncate">Every report is checked by AI...</td>
                    </tr>
                    <tr class="group hover:bg-gray-50 transition-colors">
                        <td class="p-5 font-medium text-gray-900">Small / Caption</td>
                        <td class="p-5 font-mono text-xs text-gray-500">0.875rem (14px)</td>
                        <td class="p-5"><code class="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-coral-600 font-mono">text-sm text-gray-500</code></td>
                        <td class="p-5 text-sm text-gray-500 truncate">Location: Bekasi, West Java</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-8 bg-white border border-gray-200 rounded-xl relative overflow-hidden group">
            <div class="relative z-10">
                <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 block">Default Light</span>
                <h3 class="text-2xl font-bold text-gray-900 mb-2">Emergency Alert</h3>
                <p class="text-base text-gray-600 leading-relaxed">Text Gray-900 for heads, Gray-600 for body ensures optimal reading comfort.</p>
            </div>
        </div>
        
        <div class="p-8 bg-coral-500 border border-coral-600 rounded-xl relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 text-white opacity-10 text-9xl font-serif">Aa</div>
            <div class="relative z-10">
                <span class="text-[10px] font-bold text-coral-100 uppercase tracking-widest mb-4 block">Brand Fill</span>
                <h3 class="text-2xl font-bold text-white mb-2">Emergency Alert</h3>
                <p class="text-base text-white/90 leading-relaxed">Always use pure white text on Coral-500 backgrounds for contrast ratio.</p>
            </div>
        </div>

        <div class="p-8 bg-gray-900 border border-gray-800 rounded-xl relative overflow-hidden group">
            <div class="relative z-10">
                <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 block">Dark / Footer</span>
                <h3 class="text-2xl font-bold text-white mb-2">Emergency Alert</h3>
                <p class="text-base text-gray-400 leading-relaxed">Use Gray-400 for body text on dark backgrounds to reduce eye strain.</p>
            </div>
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
                    <span>Gunakan <strong>text-gray-600</strong> untuk body text agar mata tidak cepat lelah (hindari pure black #000).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Gunakan <strong>Tracking Tight</strong> (-0.025em) pada headings size 3XL ke atas untuk tampilan modern.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Highlight kata penting dengan <strong>text-coral-500</strong> dalam headline (maksimal 2-3 kata).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-green-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                    <span>Pertahankan Line-height 1.5 (relaxed) untuk paragraf panjang demi keterbacaan.</span>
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
                    <span>Jangan gunakan lebih dari 2 font family (keep strict to Figtree).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Jangan gunakan font-weight <strong>Light (300)</strong> untuk body text di ukuran kecil (sulit dibaca).</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Hindari Uppercase untuk kalimat panjang atau seluruh paragraf.</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-red-900 font-medium">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                    <span>Jangan gunakan pure black (#000000) untuk body text pada background putih.</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg p-2 overflow-hidden">
                <p class="text-[10px] uppercase leading-loose text-center text-gray-800">THIS IS A VERY LONG PARAGRAPH THAT SHOULD NOT BE UPPERCASE BECAUSE IT IS HARD TO READ.</p>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Avoid All-Caps Body
            </div>
        </div>
        
        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <h2 class="text-4xl font-thin text-gray-900">Too Thin</h2>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Avoid Hairline Weights
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <p class="text-sm text-gray-300 font-medium">Can you read this?</p>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Low Contrast
            </div>
        </div>

        <div class="border border-red-200 rounded-xl p-5 bg-white shadow-sm">
            <div class="h-28 flex items-center justify-center bg-gray-50 mb-4 border-2 border-dashed border-red-200 rounded-lg">
                <h2 class="text-xl font-bold tracking-[0.5em] text-center">SPACED</h2>
            </div>
            <div class="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider">
                <span class="text-lg">✗</span> Exaggerated Spacing
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-gray-900 text-white rounded-2xl p-8 shadow-xl">
            <h3 class="flex items-center gap-3 font-bold text-lg mb-6">
                <span class="w-1.5 h-6 bg-coral-500 rounded-full"></span>
                Font Stack
            </h3>
            <p class="text-gray-400 text-sm mb-4">
                We use a strictly sans-serif stack prioritized for legibility on digital screens, falling back to system fonts if necessary.
            </p>
            <div class="bg-gray-950 rounded-lg p-5 font-mono text-xs leading-relaxed text-green-400 border border-gray-800 shadow-inner">
                font-family: 'Figtree', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            </div>
        </div>

        <div class="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <h3 class="flex items-center gap-3 font-bold text-lg text-gray-900 mb-6">
                <span class="w-1.5 h-6 bg-coral-500 rounded-full"></span>
                Line Height Calculation
            </h3>
            <div class="space-y-4">
                <div class="flex justify-between items-center border-b border-gray-100 pb-3">
                    <span class="text-sm font-medium text-gray-700">Headings (H1-H3)</span>
                    <span class="font-mono text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full border border-gray-200">1.1 - 1.25 (Tight)</span>
                </div>
                <div class="flex justify-between items-center border-b border-gray-100 pb-3">
                    <span class="text-sm font-medium text-gray-700">Body Text</span>
                    <span class="font-mono text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full border border-gray-200">1.5 - 1.625 (Relaxed)</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-sm font-medium text-gray-700">Captions/UI</span>
                    <span class="font-mono text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full border border-gray-200">1.4 (Standard)</span>
                </div>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Contrast Ratios</h4>
            <p class="text-xs text-gray-600 mb-4 leading-relaxed">Minimum WCAG AA standards required for all text elements.</p>
            <div class="space-y-3">
                <div class="flex items-center gap-3 bg-gray-50 p-2 rounded border border-gray-100">
                    <div class="w-6 h-6 rounded bg-gray-900 shadow-sm"></div>
                    <div>
                        <span class="text-[10px] uppercase font-bold text-gray-500 block">Gray-900</span>
                        <span class="text-xs font-bold text-gray-900">19:1 (Pass AAA)</span>
                    </div>
                </div>
                <div class="flex items-center gap-3 bg-gray-50 p-2 rounded border border-gray-100">
                    <div class="w-6 h-6 rounded bg-gray-600 shadow-sm"></div>
                    <div>
                        <span class="text-[10px] uppercase font-bold text-gray-500 block">Gray-600</span>
                        <span class="text-xs font-bold text-gray-900">8.5:1 (Pass AA)</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Screen Readers</h4>
            <p class="text-sm text-gray-600 mb-3 leading-relaxed">
                Use semantic HTML tags (H1-H6) strictly for document structure, not just for visual sizing.
            </p>
            <div class="bg-blue-50 border border-blue-100 p-3 rounded text-xs text-blue-800">
                <strong>Example:</strong> Don't use an H2 for a footer link just because you want it big. Use CSS to size it instead.
            </div>
        </div>

        <div class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h4 class="font-bold text-gray-900 mb-3 text-lg">Responsive Scale</h4>
            <p class="text-sm text-gray-600 mb-3 leading-relaxed">
                Typography sizes automatically scale down on mobile via Tailwind breakpoints to prevent overflow.
            </p>
            <code class="text-[10px] font-mono bg-gray-100 border border-gray-200 px-2 py-1.5 rounded text-gray-700 block w-full text-center">text-3xl lg:text-5xl</code>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="border border-gray-200 rounded-xl p-8 bg-gray-50 hover:bg-white hover:shadow-md transition-all">
            <h4 class="flex items-center gap-3 font-bold text-gray-900 mb-6 text-xl">
                <span class="text-2xl">📱</span> Mobile Application
            </h4>
            <ul class="text-sm text-gray-600 space-y-3">
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span><strong>Titles:</strong> Short, punchy, centered or left-aligned. Max 2 lines.</span>
                </li>
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span><strong>Buttons:</strong> Semibold/Bold for touch targets to imply interactivity.</span>
                </li>
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span><strong>Inputs:</strong> Minimum 16px font size to prevent iOS auto-zoom on focus.</span>
                </li>
            </ul>
        </div>

        <div class="border border-gray-200 rounded-xl p-8 bg-gray-50 hover:bg-white hover:shadow-md transition-all">
            <h4 class="flex items-center gap-3 font-bold text-gray-900 mb-6 text-xl">
                <span class="text-2xl">💻</span> Web Marketing
            </h4>
            <ul class="text-sm text-gray-600 space-y-3">
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span><strong>Headings:</strong> Large, emotive, using the full Display scale range.</span>
                </li>
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span><strong>Pull Quotes:</strong> Italicized, larger size, centered for storytelling.</span>
                </li>
                <li class="flex gap-2">
                    <span class="text-gray-400">•</span>
                    <span><strong>Stats:</strong> ExtraBold numbers + uppercase labels for credibility.</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block grayscale hover:grayscale-0 transition-all">💡</span>
            <h5 class="font-bold text-sm text-gray-900">Iconography</h5>
            <p class="text-xs text-gray-500 mt-2">Icons should align with the Cap Height of the adjacent text, not the Line Height.</p>
        </div>
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block grayscale hover:grayscale-0 transition-all">🔘</span>
            <h5 class="font-bold text-sm text-gray-900">Buttons</h5>
            <p class="text-xs text-gray-500 mt-2">Button text is always Bold/Semibold to stand out against button fills.</p>
        </div>
        <div class="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-coral-300 transition-colors">
            <span class="text-3xl mb-3 block grayscale hover:grayscale-0 transition-all">🔗</span>
            <h5 class="font-bold text-sm text-gray-900">Links</h5>
            <p class="text-xs text-gray-500 mt-2">Inline links use text-coral-600 and underline on hover.</p>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Download Figtree</h4>
            <p class="text-xs text-gray-500 mb-4">Google Fonts Package</p>
            <button class="text-xs font-bold text-coral-600 group-hover:underline">Download ZIP</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Tailwind Config</h4>
            <p class="text-xs text-gray-500 mb-4">fontFamily configuration</p>
            <button class="text-xs font-bold text-coral-600 group-hover:underline">Copy Snippet</button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-coral-300 hover:shadow-md transition-all cursor-pointer group">
            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-coral-50 group-hover:text-coral-500 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
            </div>
            <h4 class="font-bold text-gray-900 text-sm">Figma Styles</h4>
            <p class="text-xs text-gray-500 mb-4">Text styles library</p>
            <button class="text-xs font-bold text-coral-600 group-hover:underline">Open in Figma</button>
        </div>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-l-coral-500 shadow-sm">
        <div>
            <h3 class="font-bold text-gray-900 text-lg">Need Typography Help?</h3>
            <p class="text-gray-600 text-sm mt-1">If you're unsure which size to use for a specific component, check the component library first or contact the design team.</p>
        </div>
        <div class="flex gap-4 w-full md:w-auto">
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-colors">View Components</button>
            <button class="flex-1 md:flex-none px-5 py-2.5 bg-coral-500 text-white rounded-lg text-sm font-bold hover:bg-coral-600 shadow-sm shadow-coral-200 transition-colors">Contact Design Team</button>
        </div>
    </div>

</section>
