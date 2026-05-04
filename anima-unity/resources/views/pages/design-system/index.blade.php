<?php use function Laravel\Folio\name; name('design-system.index'); ?>

<x-layouts.design-system>
    <div class="min-h-screen bg-gray-50/50 pb-20">
        
        {{-- HERO HEADER --}}
        <div class="bg-white border-b border-gray-200">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div class="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-coral-500 text-white shadow-2xl shadow-coral-500/30 mb-8 transform hover:rotate-6 transition-transform duration-500 cursor-default">
                    <span class="text-4xl font-extrabold tracking-tighter">Au</span>
                </div>
                <h1 class="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
                    Anima<span class="text-coral-500">DS</span>
                </h1>
                <p class="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10">
                    Sistem desain terpadu untuk ekosistem <span class="font-bold text-gray-900">Anima Unity</span>. 
                    Dibangun dengan prinsip <span class="text-coral-600 font-bold decoration-coral-200 decoration-4 underline underline-offset-4">Soft, Friendly, & Approachable</span>.
                </p>
                
                <div class="flex flex-wrap justify-center gap-3">
                    <span class="inline-flex items-center px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-mono text-gray-500 shadow-sm">
                        <span class="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span> v1.4.0
                    </span>
                    <span class="inline-flex items-center px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-mono text-gray-500 shadow-sm">
                        Tailwind CSS 3.4
                    </span>
                    <span class="inline-flex items-center px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-mono text-gray-500 shadow-sm">
                        Alpine.js & Blade
                    </span>
                </div>
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

            {{-- 1. FOUNDATION --}}
            <section>
                <div class="flex items-center gap-4 mb-8">
                    <div class="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center font-bold text-sm shadow-md">01</div>
                    <h2 class="text-xl font-bold text-gray-900">Foundation</h2>
                    <div class="h-px flex-1 bg-gray-200"></div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    
                    {{-- Colors --}}
                    <a href="/design-system/foundation/colors" class="group bg-white p-6 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg hover:shadow-coral-500/10 transition-all duration-300">
                        <div class="h-24 rounded-2xl bg-gradient-to-br from-coral-400 to-pastel-pink-400 mb-4 group-hover:scale-[1.02] transition-transform shadow-sm"></div>
                        <h3 class="font-bold text-lg text-gray-900 group-hover:text-coral-600 transition-colors">Colors</h3>
                        <p class="text-xs text-gray-500 mt-1">Brand palette & scales.</p>
                    </a>

                    {{-- Typography --}}
                    <a href="/design-system/foundation/typography" class="group bg-white p-6 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg hover:shadow-coral-500/10 transition-all duration-300">
                        <div class="h-24 rounded-2xl bg-gray-50 border border-gray-100 mb-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform">
                            <span class="text-5xl font-serif font-bold text-gray-900">Aa</span>
                        </div>
                        <h3 class="font-bold text-lg text-gray-900 group-hover:text-coral-600 transition-colors">Typography</h3>
                        <p class="text-xs text-gray-500 mt-1">Font stack & prose.</p>
                    </a>

                    {{-- Iconography --}}
                    <a href="/design-system/foundation/iconography" class="group bg-white p-6 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg hover:shadow-coral-500/10 transition-all duration-300">
                        <div class="h-24 rounded-2xl bg-pastel-blue-50 mb-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform">
                            <svg class="w-10 h-10 text-pastel-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                        </div>
                        <h3 class="font-bold text-lg text-gray-900 group-hover:text-coral-600 transition-colors">Iconography</h3>
                        <p class="text-xs text-gray-500 mt-1">Pastel box icons.</p>
                    </a>

                    {{-- Spacing --}}
                    <a href="/design-system/foundation/spacing" class="group bg-white p-6 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg hover:shadow-coral-500/10 transition-all duration-300">
                        <div class="h-24 rounded-2xl bg-gray-50 border border-dashed border-gray-300 mb-4 flex items-center justify-center gap-1 group-hover:scale-[1.02] transition-transform">
                            <div class="w-2 h-8 bg-coral-200 rounded-sm"></div>
                            <div class="w-2 h-8 bg-coral-200 rounded-sm"></div>
                            <div class="w-2 h-8 bg-coral-200 rounded-sm"></div>
                        </div>
                        <h3 class="font-bold text-lg text-gray-900 group-hover:text-coral-600 transition-colors">Spacing</h3>
                        <p class="text-xs text-gray-500 mt-1">4px Grid System.</p>
                    </a>

                    {{-- Radius & Shadows --}}
                    <a href="/design-system/foundation/radius" class="group bg-white p-6 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg hover:shadow-coral-500/10 transition-all duration-300">
                        <div class="h-24 rounded-2xl bg-white border border-gray-200 shadow-xl mb-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform">
                            <div class="w-12 h-12 bg-gray-50 rounded-box shadow-inner"></div>
                        </div>
                        <h3 class="font-bold text-lg text-gray-900 group-hover:text-coral-600 transition-colors">Shape & Depth</h3>
                        <p class="text-xs text-gray-500 mt-1">Radius & shadows.</p>
                    </a>

                    {{-- Animations --}}
                    <a href="/design-system/foundation/animations" class="group bg-white p-6 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg hover:shadow-coral-500/10 transition-all duration-300">
                        <div class="h-24 rounded-2xl bg-pastel-pink-50 mb-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform">
                            <div class="w-10 h-10 bg-pastel-pink-500 rounded-full animate-pulse shadow-sm"></div>
                        </div>
                        <h3 class="font-bold text-lg text-gray-900 group-hover:text-coral-600 transition-colors">Animations</h3>
                        <p class="text-xs text-gray-500 mt-1">Motion & Transitions.</p>
                    </a>

                    {{-- 3D Transforms (NEW) --}}
                    <a href="/design-system/foundation/3d-transforms" class="group bg-white p-6 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg hover:shadow-coral-500/10 transition-all duration-300">
                        <div class="h-24 rounded-2xl bg-gray-900 mb-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform [perspective:500px]">
                            <div class="w-10 h-10 bg-coral-500 rounded shadow-lg transform rotate-y-12 rotate-x-12"></div>
                        </div>
                        <h3 class="font-bold text-lg text-gray-900 group-hover:text-coral-600 transition-colors">3D Transforms</h3>
                        <p class="text-xs text-gray-500 mt-1">Perspective & Rotation.</p>
                    </a>

                    {{-- Decorations (NEW) --}}
                    <a href="/design-system/foundation/decorations" class="group bg-white p-6 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg hover:shadow-coral-500/10 transition-all duration-300">
                        <div class="h-24 rounded-2xl bg-white border border-gray-100 mb-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform relative overflow-hidden">
                            <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 8px 8px;"></div>
                        </div>
                        <h3 class="font-bold text-lg text-gray-900 group-hover:text-coral-600 transition-colors">Decorations</h3>
                        <p class="text-xs text-gray-500 mt-1">Patterns & Dividers.</p>
                    </a>

                </div>
            </section>

            {{-- 2. ELEMENTS --}}
            <section>
                <div class="flex items-center gap-4 mb-8">
                    <div class="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center font-bold text-sm shadow-md">02</div>
                    <h2 class="text-xl font-bold text-gray-900">Elements</h2>
                    <div class="h-px flex-1 bg-gray-200"></div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    
                    {{-- Buttons --}}
                    <a href="/design-system/elements/buttons" class="flex items-center gap-4 p-4 rounded-box bg-white border border-gray-100 hover:border-coral-200 hover:shadow-md transition-all group">
                        <div class="w-10 h-10 rounded-xl bg-coral-50 text-coral-600 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-gray-900 group-hover:text-coral-600 transition-colors">Buttons</h4>
                            <p class="text-[10px] text-gray-500">Actions & triggers.</p>
                        </div>
                    </a>

                    {{-- Form Inputs --}}
                    <a href="/design-system/elements/forms" class="flex items-center gap-4 p-4 rounded-box bg-white border border-gray-100 hover:border-coral-200 hover:shadow-md transition-all group">
                        <div class="w-10 h-10 rounded-xl bg-pastel-blue-50 text-pastel-blue-600 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-gray-900 group-hover:text-pastel-blue-600 transition-colors">Inputs</h4>
                            <p class="text-[10px] text-gray-500">Text, Select, Checkbox.</p>
                        </div>
                    </a>

                    {{-- Badges --}}
                    <a href="/design-system/elements/badges" class="flex items-center gap-4 p-4 rounded-box bg-white border border-gray-100 hover:border-coral-200 hover:shadow-md transition-all group">
                        <div class="w-10 h-10 rounded-xl bg-pastel-pink-50 text-pastel-pink-600 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-gray-900 group-hover:text-pastel-pink-600 transition-colors">Badges</h4>
                            <p class="text-[10px] text-gray-500">Status & labels.</p>
                        </div>
                    </a>

                    {{-- Avatars --}}
                    <a href="/design-system/elements/avatars" class="flex items-center gap-4 p-4 rounded-box bg-white border border-gray-100 hover:border-coral-200 hover:shadow-md transition-all group">
                        <div class="w-10 h-10 rounded-xl bg-pastel-orange-50 text-pastel-orange-600 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-gray-900 group-hover:text-pastel-orange-600 transition-colors">Avatars</h4>
                            <p class="text-[10px] text-gray-500">Profiles images.</p>
                        </div>
                    </a>

                    {{-- Skeletons --}}
                    <a href="/design-system/elements/skeletons" class="flex items-center gap-4 p-4 rounded-box bg-white border border-gray-100 hover:border-coral-200 hover:shadow-md transition-all group">
                        <div class="w-10 h-10 rounded-xl bg-gray-100 text-gray-500 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-gray-900 group-hover:text-gray-600 transition-colors">Skeletons</h4>
                            <p class="text-[10px] text-gray-500">Loading states.</p>
                        </div>
                    </a>

                    {{-- Input Groups --}}
                    <a href="/design-system/elements/input-groups" class="flex items-center gap-4 p-4 rounded-box bg-white border border-gray-100 hover:border-coral-200 hover:shadow-md transition-all group">
                        <div class="w-10 h-10 rounded-xl bg-pastel-yellow-50 text-pastel-yellow-600 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-gray-900 group-hover:text-pastel-yellow-600 transition-colors">Input Groups</h4>
                            <p class="text-[10px] text-gray-500">Validation & icons.</p>
                        </div>
                    </a>

                </div>
            </section>

            {{-- 3. COMPONENTS (Macro) --}}
            <section>
                <div class="flex items-center gap-4 mb-6">
                    <div class="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center font-bold text-sm shadow-md">03</div>
                    <h2 class="text-xl font-bold text-gray-900">Components</h2>
                    <div class="h-px flex-1 bg-gray-200"></div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    
                    {{-- Cards --}}
                    <a href="/design-system/components/cards" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Cards</h4>
                        <p class="text-xs text-gray-500">Containers & Widgets.</p>
                    </a>

                    {{-- Tables --}}
                    <a href="/design-system/components/tables" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Data Tables</h4>
                        <p class="text-xs text-gray-500">Rows, Sorting, Actions.</p>
                    </a>

                    {{-- Dropdowns --}}
                    <a href="/design-system/components/dropdowns" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Dropdowns</h4>
                        <p class="text-xs text-gray-500">Context Menus.</p>
                    </a>

                    {{-- Combobox (NEW) --}}
                    <a href="/design-system/components/combobox" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Combobox</h4>
                        <p class="text-xs text-gray-500">Searchable Selects.</p>
                    </a>

                    {{-- Expandable --}}
                    <a href="/design-system/components/expandable" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Expandable</h4>
                        <p class="text-xs text-gray-500">Accordions & Collapse.</p>
                    </a>

                    {{-- Overlays --}}
                    <a href="/design-system/components/overlays" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Overlays</h4>
                        <p class="text-xs text-gray-500">Modals & Drawers.</p>
                    </a>

                    {{-- Toasts --}}
                    <a href="/design-system/components/toasts" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Toasts</h4>
                        <p class="text-xs text-gray-500">Notifications.</p>
                    </a>

                    {{-- Navbar --}}
                    <a href="/design-system/components/navbar" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Navbar</h4>
                        <p class="text-xs text-gray-500">Sidebar & Topbar.</p>
                    </a>

                    {{-- Tabs --}}
                    <a href="/design-system/components/tabs" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Tabs</h4>
                        <p class="text-xs text-gray-500">Internal Nav.</p>
                    </a>

                    {{-- Headers --}}
                    <a href="/design-system/components/headers" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Headers</h4>
                        <p class="text-xs text-gray-500">Page Titles.</p>
                    </a>

                    {{-- Breadcrumbs (NEW) --}}
                    <a href="/design-system/components/breadcrumbs" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Breadcrumbs</h4>
                        <p class="text-xs text-gray-500">Path Navigation.</p>
                    </a>

                    {{-- Pagination (NEW) --}}
                    <a href="/design-system/components/pagination" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Pagination</h4>
                        <p class="text-xs text-gray-500">Data Paging.</p>
                    </a>

                    {{-- Steppers --}}
                    <a href="/design-system/components/steppers" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Steppers</h4>
                        <p class="text-xs text-gray-500">Multi-step Forms.</p>
                    </a>

                    {{-- Carousel (NEW) --}}
                    <a href="/design-system/components/carousel" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Carousel</h4>
                        <p class="text-xs text-gray-500">Sliders & Gallery.</p>
                    </a>

                    {{-- Charts (NEW) --}}
                    <a href="/design-system/components/charts" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Charts</h4>
                        <p class="text-xs text-gray-500">Data Visualization.</p>
                    </a>

                    {{-- Toggles (NEW) --}}
                    <a href="/design-system/components/toggles" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Toggles</h4>
                        <p class="text-xs text-gray-500">Switches.</p>
                    </a>

                    {{-- Separators (NEW) --}}
                    <a href="/design-system/components/separators" class="block bg-white p-5 rounded-box border border-gray-200 hover:border-coral-300 hover:shadow-lg transition-all group">
                        <h4 class="font-bold text-gray-900 group-hover:text-coral-600 mb-1">Separators</h4>
                        <p class="text-xs text-gray-500">Dividers.</p>
                    </a>

                </div>
            </section>

            {{-- 4. PATTERNS --}}
            <section>
                <div class="flex items-center gap-4 mb-6">
                    <div class="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center font-bold text-sm shadow-md">04</div>
                    <h2 class="text-xl font-bold text-gray-900">Patterns & Layouts</h2>
                    <div class="h-px flex-1 bg-gray-200"></div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    
                    {{-- Dashboard Shell --}}
                    <a href="/design-system/patterns/dashboard-shell" class="group relative bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 h-64 flex flex-col">
                        <div class="bg-gray-50 flex-1 flex items-center justify-center group-hover:bg-coral-50/10 transition-colors p-6">
                            <div class="w-full h-32 bg-white rounded-lg border border-gray-200 shadow-sm flex overflow-hidden">
                                <div class="w-1/4 bg-gray-50 border-r border-gray-100"></div>
                                <div class="w-3/4 flex flex-col">
                                    <div class="h-8 border-b border-gray-50"></div>
                                    <div class="p-3 space-y-2">
                                        <div class="h-2 w-full bg-gray-100 rounded"></div>
                                        <div class="h-12 w-full bg-gray-100 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="p-5 border-t border-gray-100 bg-white">
                            <h3 class="font-bold text-gray-900 group-hover:text-coral-600 flex items-center gap-2">
                                Dashboard Shell
                            </h3>
                            <p class="text-xs text-gray-500 mt-1">Admin Panel Layout.</p>
                        </div>
                    </a>

                    {{-- Landing Page --}}
                    <a href="/design-system/patterns/landing" class="group relative bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 h-64 flex flex-col">
                        <div class="bg-gray-50 flex-1 flex items-center justify-center group-hover:bg-coral-50/10 transition-colors p-6">
                            <div class="w-full h-32 bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col items-center justify-center gap-2">
                                <div class="w-24 h-2 bg-gray-200 rounded-full"></div>
                                <div class="w-12 h-2 bg-coral-200 rounded-full"></div>
                                <div class="flex gap-2 mt-2">
                                    <div class="w-8 h-4 bg-gray-100 rounded"></div>
                                    <div class="w-8 h-4 bg-gray-900 rounded"></div>
                                </div>
                            </div>
                        </div>
                        <div class="p-5 border-t border-gray-100 bg-white">
                            <h3 class="font-bold text-gray-900 group-hover:text-coral-600 flex items-center gap-2">
                                Landing Page
                            </h3>
                            <p class="text-xs text-gray-500 mt-1">Marketing Front.</p>
                        </div>
                    </a>

                    {{-- Community Feed (NEW) --}}
                    <a href="/design-system/patterns/community-feed" class="group relative bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 h-64 flex flex-col">
                        <div class="bg-gray-50 flex-1 flex items-center justify-center group-hover:bg-coral-50/10 transition-colors p-6">
                            <div class="w-full h-32 bg-white rounded-lg border border-gray-200 shadow-sm p-3 flex gap-2">
                                <div class="w-8 h-8 rounded-full bg-gray-200 shrink-0"></div>
                                <div class="space-y-2 w-full">
                                    <div class="h-2 w-1/3 bg-gray-200 rounded"></div>
                                    <div class="h-12 w-full bg-gray-100 rounded"></div>
                                </div>
                            </div>
                        </div>
                        <div class="p-5 border-t border-gray-100 bg-white">
                            <h3 class="font-bold text-gray-900 group-hover:text-coral-600 flex items-center gap-2">
                                Community Feed
                            </h3>
                            <p class="text-xs text-gray-500 mt-1">Social Timeline.</p>
                        </div>
                    </a>

                    {{-- Profile Page --}}
                    <a href="/design-system/patterns/profile" class="group relative bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 h-64 flex flex-col">
                        <div class="bg-gray-50 flex-1 flex items-center justify-center group-hover:bg-coral-50/10 transition-colors p-6">
                            <div class="w-full h-32 bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden relative">
                                <div class="h-10 bg-gray-200 w-full"></div>
                                <div class="absolute top-6 left-4 w-8 h-8 bg-white rounded-full border-2 border-white"></div>
                            </div>
                        </div>
                        <div class="p-5 border-t border-gray-100 bg-white">
                            <h3 class="font-bold text-gray-900 group-hover:text-coral-600 flex items-center gap-2">
                                Profile Page
                            </h3>
                            <p class="text-xs text-gray-500 mt-1">User Details.</p>
                        </div>
                    </a>

                    {{-- Settings Page --}}
                    <a href="/design-system/patterns/settings" class="group relative bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 h-64 flex flex-col">
                        <div class="bg-gray-50 flex-1 flex items-center justify-center group-hover:bg-coral-50/10 transition-colors p-6">
                            <div class="w-full h-32 bg-white rounded-lg border border-gray-200 shadow-sm flex overflow-hidden">
                                <div class="w-1/4 bg-gray-50 border-r border-gray-100 p-2 space-y-1">
                                    <div class="w-full h-1 bg-gray-300 rounded"></div>
                                    <div class="w-2/3 h-1 bg-gray-200 rounded"></div>
                                </div>
                                <div class="flex-1 p-3 space-y-2">
                                    <div class="w-full h-4 bg-gray-100 rounded"></div>
                                    <div class="w-full h-4 bg-gray-100 rounded"></div>
                                </div>
                            </div>
                        </div>
                        <div class="p-5 border-t border-gray-100 bg-white">
                            <h3 class="font-bold text-gray-900 group-hover:text-coral-600 flex items-center gap-2">
                                Settings Page
                            </h3>
                            <p class="text-xs text-gray-500 mt-1">Configuration Forms.</p>
                        </div>
                    </a>

                    {{-- Testimonials (NEW) --}}
                    <a href="/design-system/patterns/testimonials" class="group relative bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 h-64 flex flex-col">
                        <div class="bg-gray-50 flex-1 flex items-center justify-center group-hover:bg-coral-50/10 transition-colors p-6">
                            <div class="w-full h-auto bg-white rounded-lg border border-gray-200 shadow-sm p-3 text-center">
                                <div class="flex justify-center gap-1 mb-2">
                                    <div class="w-1 h-1 bg-gray-300 rounded-full"></div>
                                    <div class="w-1 h-1 bg-gray-300 rounded-full"></div>
                                    <div class="w-1 h-1 bg-gray-300 rounded-full"></div>
                                </div>
                                <div class="h-2 w-3/4 bg-gray-100 rounded mx-auto"></div>
                            </div>
                        </div>
                        <div class="p-5 border-t border-gray-100 bg-white">
                            <h3 class="font-bold text-gray-900 group-hover:text-coral-600 flex items-center gap-2">
                                Testimonials
                            </h3>
                            <p class="text-xs text-gray-500 mt-1">Social Proof.</p>
                        </div>
                    </a>

                    {{-- Split Layout --}}
                    <a href="/design-system/patterns/split-layout" class="group relative bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 h-64 flex flex-col">
                        <div class="bg-gray-50 flex-1 flex items-center justify-center group-hover:bg-coral-50/10 transition-colors p-6">
                            <div class="w-full h-32 bg-white rounded-lg border border-gray-200 shadow-sm flex overflow-hidden">
                                <div class="w-1/3 bg-coral-50 border-r border-coral-100 flex items-center justify-center">
                                    <div class="w-4 h-4 bg-coral-200 rounded-full"></div>
                                </div>
                                <div class="w-2/3 flex items-center justify-center">
                                    <div class="w-12 h-8 bg-gray-100 rounded"></div>
                                </div>
                            </div>
                        </div>
                        <div class="p-5 border-t border-gray-100 bg-white">
                            <h3 class="font-bold text-gray-900 group-hover:text-coral-600 flex items-center gap-2">
                                Split Layout
                            </h3>
                            <p class="text-xs text-gray-500 mt-1">Auth Pages.</p>
                        </div>
                    </a>

                </div>
            </section>

        </div>
    </div>
</x-layouts.design-system>
