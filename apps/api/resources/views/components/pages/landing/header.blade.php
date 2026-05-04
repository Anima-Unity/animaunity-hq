{{-- 
  REDESIGNED HEADER / NAVIGATION
  Design System: Bold flat illustration, folk-art palette
  Palette: #EF476F (coral), #FFD166 (yellow), #118AB2 (teal), #06D6A0 (mint), #1A1A2E (dark)
  Fungsionalitas: TIDAK BERUBAH (scroll hide/show, mobile menu, mega dropdown, auth)
--}}

<header 
    id="main-header" 
    x-data="{ 
        mobileMenuOpen: false, 
        scrolled: false, 
        visible: true, 
        lastScroll: 0,
        
        init() {
            this.handleScroll();
        },

        handleScroll() {
            let currentScroll = window.scrollY;
            this.visible = currentScroll < this.lastScroll || currentScroll < 50;
            this.scrolled = currentScroll > 10;
            this.lastScroll = currentScroll <= 0 ? 0 : currentScroll;
        }
    }"
    @scroll.window="handleScroll()"
    :class="{ 
        '-translate-y-full': !visible, 
        'translate-y-0': visible,
        'shadow-sm': scrolled
    }"
    class="fixed w-full z-50 top-0 transition-all duration-300 ease-in-out"
    style="background: #FFF8F0; border-bottom: 2.5px solid rgba(0,0,0,0.07);"
>

    <nav class="flex items-center justify-between max-w-7xl mx-auto py-3.5 px-4 sm:px-6 lg:px-8">

        {{-- ===================== LOGO ===================== --}}
        <a href="/" class="transform hover:scale-105 transition-transform duration-200">
            <x-ui.application-logo class="block" />
        </a>

        {{-- ===================== DESKTOP MENU ===================== --}}
        <div class="hidden md:flex items-center space-x-1">

            {{-- Home --}}
            <a href="#home"
               class="px-4 py-2 text-sm font-black tracking-wide rounded-xl transition-all duration-200 hover:-translate-y-0.5"
               style="color:#1A1A2E;"
               onmouseover="this.style.background='rgba(239,71,111,0.08)'; this.style.color='#EF476F';"
               onmouseout="this.style.background='transparent'; this.style.color='#1A1A2E';">
                Home
            </a>

            {{-- ===== MEGA MENU: SERVICES ===== --}}
            <div class="relative" x-data="{ open: false }" @click.outside="open = false">
                <button 
                    @click="open = !open"
                    class="px-4 py-2 text-sm font-black tracking-wide rounded-xl transition-all duration-200 flex items-center gap-1.5 hover:-translate-y-0.5"
                    style="color:#1A1A2E;"
                    :style="open ? 'color:#EF476F; background:rgba(239,71,111,0.08);' : ''"
                    onmouseover="this.style.background='rgba(239,71,111,0.08)'; this.style.color='#EF476F';"
                    onmouseout="if(!this.closest('[x-data]').__x.$data.open){ this.style.background='transparent'; this.style.color='#1A1A2E'; }"
                >
                    Services
                    <svg :class="{'rotate-180': open}"
                         class="w-4 h-4 transition-transform duration-200"
                         fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/>
                    </svg>
                </button>

                {{-- Dropdown --}}
                <div 
                    x-show="open"
                    x-transition:enter="transition ease-out duration-200"
                    x-transition:enter-start="opacity-0 translate-y-2"
                    x-transition:enter-end="opacity-100 translate-y-0"
                    x-transition:leave="transition ease-in duration-150"
                    x-transition:leave-start="opacity-100 translate-y-0"
                    x-transition:leave-end="opacity-0 translate-y-2"
                    style="display: none;"
                    class="absolute z-30 mt-3 w-screen max-w-xl left-1/2 -translate-x-1/2"
                >
                    {{-- Arrow --}}
                    <div class="absolute -top-1.5 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 rounded-sm border-l-2 border-t-2"
                         style="background:#FFF8F0; border-color:rgba(0,0,0,0.08);"></div>

                    {{-- Dropdown card — folk style --}}
                    <div class="relative rounded-2xl overflow-hidden border-[2.5px] border-white"
                         style="background:#FFF8F0; box-shadow: 5px 5px 0px #FFD166;">

                        {{-- Internal dot pattern --}}
                        <div class="absolute inset-0 pointer-events-none"
                             style="background-image: radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px); background-size: 18px 18px;"></div>

                        <div class="relative p-4 grid grid-cols-2 gap-2">

                            {{-- Fast Reporting --}}
                            <a href="{{ route('report.create') }}"
                               class="flex items-start gap-3 p-3 rounded-xl border-[2px] border-transparent transition-all duration-200 hover:-translate-y-0.5 group"
                               style="hover:border-color:#EF476F;"
                               onmouseover="this.style.background='rgba(239,71,111,0.07)'; this.style.borderColor='#EF476F';"
                               onmouseout="this.style.background='transparent'; this.style.borderColor='transparent';">
                                <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                                     style="background:#EF476F; box-shadow:2px 2px 0px #1A1A2E;">
                                    <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-2 0c0 .993-.241 1.929-.668 2.754l-1.524-1.525a3.997 3.997 0 00.078-2.183l1.562-1.562C15.802 8.249 16 9.1 16 10zm-5.165 3.913l1.58 1.58A5.98 5.98 0 0110 16a5.976 5.976 0 01-2.516-.552l1.562-1.562a4.006 4.006 0 001.789.027zm-4.677-2.796a4.002 4.002 0 01-.041-2.08l-.08.08-1.53-1.533A5.98 5.98 0 004 10c0 .954.223 1.856.619 2.657l1.54-1.54zm1.088-6.45A5.974 5.974 0 0110 4c.954 0 1.856.223 2.657.619l-1.54 1.54a4.002 4.002 0 00-2.346.033L7.246 4.668zM12 10a2 2 0 11-4 0 2 2 0 014 0z" clip-rule="evenodd"/>
                                    </svg>
                                </div>
                                <div class="flex-1 min-w-0">
                                    <div class="flex items-center gap-2">
                                        <h3 class="text-sm font-black" style="color:#1A1A2E;">Fast Reporting</h3>
                                        <span class="px-2 py-0.5 text-[10px] font-black tracking-widest rounded-full border-[1.5px]"
                                              style="background:rgba(239,71,111,0.1); border-color:#EF476F; color:#EF476F;">Main</span>
                                    </div>
                                    <p class="text-xs text-gray-500 mt-0.5 font-medium">Report emergency & stray animal findings</p>
                                </div>
                            </a>

                            {{-- PawHelp --}}
                            <a href="{{ route('campaigns.index') }}"
                               class="flex items-start gap-3 p-3 rounded-xl border-[2px] border-transparent transition-all duration-200 hover:-translate-y-0.5 group"
                               onmouseover="this.style.background='rgba(255,209,102,0.1)'; this.style.borderColor='#FFD166';"
                               onmouseout="this.style.background='transparent'; this.style.borderColor='transparent';">
                                <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                                     style="background:#FFD166; box-shadow:2px 2px 0px #1A1A2E;">
                                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm10-10l-1.5 1.5M21 12h-2m-9.5-3l1.5-1.5m3.5 3l-1.5-1.5M12 21V9m0 0l-1.5 1.5M12 9l1.5 1.5"/>
                                    </svg>
                                </div>
                                <div class="flex-1 min-w-0">
                                    <h3 class="text-sm font-black" style="color:#1A1A2E;">PawHelp (Donation)</h3>
                                    <p class="text-xs text-gray-500 mt-0.5 font-medium">Support shelter fundraising</p>
                                </div>
                            </a>

                            {{-- Telemedicine --}}
                            <a href="{{ route('vet.index') }}"
                               class="flex items-start gap-3 p-3 rounded-xl border-[2px] border-transparent transition-all duration-200 hover:-translate-y-0.5 group"
                               onmouseover="this.style.background='rgba(6,214,160,0.08)'; this.style.borderColor='#06D6A0';"
                               onmouseout="this.style.background='transparent'; this.style.borderColor='transparent';">
                                <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                                     style="background:#06D6A0; box-shadow:2px 2px 0px #1A1A2E;">
                                    <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v2.764a1 1 0 01-1.447.894L15 10zM3 4a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2H3z"/>
                                    </svg>
                                </div>
                                <div class="flex-1 min-w-0">
                                    <h3 class="text-sm font-black" style="color:#1A1A2E;">Telemedicine</h3>
                                    <p class="text-xs text-gray-500 mt-0.5 font-medium">Online vet consultation</p>
                                </div>
                            </a>

                            {{-- Adopt & Foster --}}
                            <a href="/shelters"
                               class="flex items-start gap-3 p-3 rounded-xl border-[2px] border-transparent transition-all duration-200 hover:-translate-y-0.5 group"
                               onmouseover="this.style.background='rgba(17,138,178,0.08)'; this.style.borderColor='#118AB2';"
                               onmouseout="this.style.background='transparent'; this.style.borderColor='transparent';">
                                <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                                     style="background:#118AB2; box-shadow:2px 2px 0px #1A1A2E;">
                                    <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.694h3.462c.969 0 1.371 1.24.588 1.81l-2.817 2.042a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.817-2.042a1 1 0 00-1.175 0l-2.817 2.042c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.001 8.723c-.784-.57-.382-1.81.588-1.81h3.461a1 1 0 00.951-.694l1.07-3.292z"/>
                                    </svg>
                                </div>
                                <div class="flex-1 min-w-0">
                                    <h3 class="text-sm font-black" style="color:#1A1A2E;">Adopt & Foster</h3>
                                    <p class="text-xs text-gray-500 mt-0.5 font-medium">Finding new homes for animals</p>
                                </div>
                            </a>

                            {{-- Shelter Collaboration (Soon) --}}
                            <a href="#" class="col-span-2 flex items-start gap-3 p-3 rounded-xl cursor-not-allowed opacity-50" aria-disabled="true">
                                <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                                     style="background:#E5E7EB;">
                                    <svg class="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
                                    </svg>
                                </div>
                                <div class="flex-1 min-w-0">
                                    <div class="flex items-center gap-2">
                                        <h3 class="text-sm font-black text-gray-400">Shelter Collaboration</h3>
                                        <span class="px-2 py-0.5 text-[10px] font-black tracking-widest rounded-full"
                                              style="background:#F3F4F6; color:#6B7280;">Soon</span>
                                    </div>
                                    <p class="text-xs text-gray-400 mt-0.5 font-medium">Management tools for organizations</p>
                                </div>
                            </a>
                        </div>

                        {{-- Footer row --}}
                        <div class="px-4 pb-4 flex justify-between items-center border-t-[2px] border-dashed pt-3"
                             style="border-color:rgba(0,0,0,0.07);">
                            <p class="text-sm font-medium text-gray-500">Learn more about our mission.</p>
                            <a href="{{ Request::is('/') ? '#about' : url('/#about') }}"
                               class="px-4 py-1.5 text-xs font-black rounded-full border-[2px] transition-all duration-200 hover:-translate-y-0.5"
                               style="border-color:#1A1A2E; color:#1A1A2E; background:transparent; box-shadow:2px 2px 0px #FFD166;"
                               onmouseover="this.style.background='#1A1A2E'; this.style.color='#FFD166';"
                               onmouseout="this.style.background='transparent'; this.style.color='#1A1A2E';">
                                About Anima Unity →
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            {{-- ===== END MEGA MENU ===== --}}

            {{-- Volunteer (Soon) --}}
            <a href="#relawan"
               class="px-4 py-2 text-sm font-black tracking-wide rounded-xl cursor-not-allowed inline-flex items-center gap-2 opacity-50"
               aria-disabled="true"
               style="color:#9CA3AF;">
                Volunteer
                <span class="px-2 py-0.5 text-[10px] font-black tracking-widest rounded-full"
                      style="background:#F3F4F6; color:#6B7280;">Soon</span>
            </a>

            {{-- About Us --}}
            <a href="{{ Request::is('/') ? '#about' : url('/#about') }}"
               class="px-4 py-2 text-sm font-black tracking-wide rounded-xl transition-all duration-200 hover:-translate-y-0.5"
               style="color:#1A1A2E;"
               onmouseover="this.style.background='rgba(17,138,178,0.08)'; this.style.color='#118AB2';"
               onmouseout="this.style.background='transparent'; this.style.color='#1A1A2E';">
                About Us
            </a>
        </div>

        {{-- ===================== RIGHT AUTH BUTTONS (desktop) ===================== --}}
        <div class="hidden md:flex items-center space-x-3">
            @if (Route::has('login'))
                @auth
                    <a href="{{ Auth::user()->isAdmin() ? route('admin.dashboard') : route('home') }}"
                       class="text-sm font-black tracking-wide transition-all duration-200 hover:-translate-y-0.5"
                       style="color:#1A1A2E;"
                       onmouseover="this.style.color='#EF476F';"
                       onmouseout="this.style.color='#1A1A2E';">
                        My Dashboard
                    </a>
                @else
                    {{-- Log In --}}
                    <a href="{{ route('login') }}"
                       class="text-sm font-black tracking-wide transition-all duration-200 hover:-translate-y-0.5"
                       style="color:#1A1A2E;"
                       onmouseover="this.style.color='#EF476F';"
                       onmouseout="this.style.color='#1A1A2E';">
                        Log In
                    </a>
                    @if (Route::has('register'))
                        {{-- Register CTA — folk hard shadow button --}}
                        <a href="{{ route('register') }}"
                           class="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-black tracking-wide text-white transition-all duration-200 hover:-translate-y-1"
                           style="background:#EF476F; box-shadow:3px 3px 0px #1A1A2E;"
                           onmouseover="this.style.background='#1A1A2E'; this.style.boxShadow='3px 3px 0px #EF476F';"
                           onmouseout="this.style.background='#EF476F'; this.style.boxShadow='3px 3px 0px #1A1A2E';">
                            Register Now
                        </a>
                    @endif
                @endauth
            @endif
        </div>

        {{-- ===================== MOBILE HAMBURGER ===================== --}}
        <div class="md:hidden">
            <button 
                @click="mobileMenuOpen = !mobileMenuOpen" 
                type="button" 
                class="rounded-xl p-2 transition-all duration-200 border-[2px]"
                style="border-color:#1A1A2E; color:#1A1A2E;"
                :style="mobileMenuOpen ? 'background:#1A1A2E; color:#FFD166;' : ''"
            >
                <span class="sr-only">Open menu</span>
                <svg x-show="!mobileMenuOpen" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16m-7 6h7"/>
                </svg>
                <svg x-show="mobileMenuOpen" style="display:none;" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
        </div>
    </nav>

    {{-- ===================== MOBILE MENU DROPDOWN ===================== --}}
    <div 
        x-show="mobileMenuOpen"
        style="display: none; max-height: 85vh; overflow-y: auto; overscroll-behavior: contain; background: #FFF8F0; border-color: rgba(0,0,0,0.07);"
        x-transition:enter="transition ease-out duration-200"
        x-transition:enter-start="opacity-0 -translate-y-2"
        x-transition:enter-end="opacity-100 translate-y-0"
        x-transition:leave="transition ease-in duration-150"
        x-transition:leave-start="opacity-100 translate-y-0"
        x-transition:leave-end="opacity-0 -translate-y-2"
        class="md:hidden absolute top-full left-0 w-full border-t-[2.5px] shadow-lg origin-top"
    >
        <div class="flex flex-col space-y-1 px-4 py-4 pb-24">

            {{-- Home --}}
            <a href="#home" @click="mobileMenuOpen = false"
               class="block text-base font-black px-3 py-2.5 rounded-xl transition-all duration-200"
               style="color:#1A1A2E;"
               onmouseover="this.style.background='rgba(239,71,111,0.08)'; this.style.color='#EF476F';"
               onmouseout="this.style.background='transparent'; this.style.color='#1A1A2E';">
                Home
            </a>

            {{-- Services Mobile Accordion --}}
            <div x-data="{ servicesOpen: false }">
                <button 
                    @click="servicesOpen = !servicesOpen"
                    class="w-full flex items-center justify-between text-base font-black px-3 py-2.5 rounded-xl transition-all duration-200"
                    style="color:#1A1A2E;"
                    :style="servicesOpen ? 'background:rgba(239,71,111,0.08); color:#EF476F;' : ''"
                >
                    <span>Services</span>
                    <svg :class="{'rotate-180': servicesOpen}"
                         class="w-5 h-5 transition-transform duration-200"
                         fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/>
                    </svg>
                </button>

                {{-- Mobile Dropdown Items --}}
                <div x-show="servicesOpen" class="pl-3 mt-2 space-y-1">

                    {{-- Fast Reporting --}}
                    <a href="{{ route('report.create') }}" @click="mobileMenuOpen = false"
                       class="flex items-start gap-3 p-3 rounded-xl border-[2px] border-transparent transition-all duration-200"
                       onmouseover="this.style.background='rgba(239,71,111,0.07)'; this.style.borderColor='#EF476F';"
                       onmouseout="this.style.background='transparent'; this.style.borderColor='transparent';">
                        <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                             style="background:#EF476F; box-shadow:2px 2px 0px #1A1A2E;">
                            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-2 0c0 .993-.241 1.929-.668 2.754l-1.524-1.525a3.997 3.997 0 00.078-2.183l1.562-1.562C15.802 8.249 16 9.1 16 10zm-5.165 3.913l1.58 1.58A5.98 5.98 0 0110 16a5.976 5.976 0 01-2.516-.552l1.562-1.562a4.006 4.006 0 001.789.027zm-4.677-2.796a4.002 4.002 0 01-.041-2.08l-.08.08-1.53-1.533A5.98 5.98 0 004 10c0 .954.223 1.856.619 2.657l1.54-1.54zm1.088-6.45A5.974 5.974 0 0110 4c.954 0 1.856.223 2.657.619l-1.54 1.54a4.002 4.002 0 00-2.346.033L7.246 4.668zM12 10a2 2 0 11-4 0 2 2 0 014 0z" clip-rule="evenodd"/>
                            </svg>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h3 class="text-sm font-black" style="color:#1A1A2E;">Fast Reporting</h3>
                            <p class="text-xs text-gray-500 mt-0.5 font-medium">Emergency reports</p>
                        </div>
                    </a>

                    {{-- PawHelp --}}
                    <a href="{{ route('campaigns.index') }}" @click="mobileMenuOpen = false"
                       class="flex items-start gap-3 p-3 rounded-xl border-[2px] border-transparent transition-all duration-200"
                       onmouseover="this.style.background='rgba(255,209,102,0.1)'; this.style.borderColor='#FFD166';"
                       onmouseout="this.style.background='transparent'; this.style.borderColor='transparent';">
                        <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                             style="background:#FFD166; box-shadow:2px 2px 0px #1A1A2E;">
                            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm10-10l-1.5 1.5M21 12h-2m-9.5-3l1.5-1.5m3.5 3l-1.5-1.5M12 21V9m0 0l-1.5 1.5M12 9l1.5 1.5"/>
                            </svg>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h3 class="text-sm font-black" style="color:#1A1A2E;">PawHelp</h3>
                            <p class="text-xs text-gray-500 mt-0.5 font-medium">Support shelter</p>
                        </div>
                    </a>

                    {{-- Telemedicine --}}
                    <a href="{{ route('vet.index') }}" @click="mobileMenuOpen = false"
                       class="flex items-start gap-3 p-3 rounded-xl border-[2px] border-transparent transition-all duration-200"
                       onmouseover="this.style.background='rgba(6,214,160,0.08)'; this.style.borderColor='#06D6A0';"
                       onmouseout="this.style.background='transparent'; this.style.borderColor='transparent';">
                        <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                             style="background:#06D6A0; box-shadow:2px 2px 0px #1A1A2E;">
                            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v2.764a1 1 0 01-1.447.894L15 10zM3 4a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2H3z"/>
                            </svg>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h3 class="text-sm font-black" style="color:#1A1A2E;">Telemedicine</h3>
                            <p class="text-xs text-gray-500 mt-0.5 font-medium">Online vet consultation</p>
                        </div>
                    </a>

                    {{-- Adopt & Foster --}}
                    <a href="/shelters" @click="mobileMenuOpen = false"
                       class="flex items-start gap-3 p-3 rounded-xl border-[2px] border-transparent transition-all duration-200"
                       onmouseover="this.style.background='rgba(17,138,178,0.08)'; this.style.borderColor='#118AB2';"
                       onmouseout="this.style.background='transparent'; this.style.borderColor='transparent';">
                        <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                             style="background:#118AB2; box-shadow:2px 2px 0px #1A1A2E;">
                            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.694h3.462c.969 0 1.371 1.24.588 1.81l-2.817 2.042a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.817-2.042a1 1 0 00-1.175 0l-2.817 2.042c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.001 8.723c-.784-.57-.382-1.81.588-1.81h3.461a1 1 0 00.951-.694l1.07-3.292z"/>
                            </svg>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h3 class="text-sm font-black" style="color:#1A1A2E;">Adopt & Foster</h3>
                            <p class="text-xs text-gray-500 mt-0.5 font-medium">New homes</p>
                        </div>
                    </a>

                    {{-- Shelter Collaboration (Soon) --}}
                    <a href="#" class="flex items-start gap-3 p-3 rounded-xl cursor-not-allowed opacity-50" aria-disabled="true">
                        <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                             style="background:#E5E7EB;">
                            <svg class="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
                            </svg>
                        </div>
                        <div class="flex-1 min-w-0">
                            <div class="flex items-center gap-2">
                                <h3 class="text-sm font-black text-gray-400">Shelter Collaboration</h3>
                                <span class="px-2 py-0.5 text-[10px] font-black tracking-widest rounded-full"
                                      style="background:#F3F4F6; color:#6B7280;">Soon</span>
                            </div>
                            <p class="text-xs text-gray-400 mt-0.5 font-medium">Management tools for organizations</p>
                        </div>
                    </a>
                </div>
            </div>

            {{-- Volunteer (Soon) --}}
            <a href="#relawan" @click="mobileMenuOpen = false"
               class="px-3 py-2.5 text-base font-black rounded-xl cursor-not-allowed inline-flex items-center gap-2 opacity-50"
               aria-disabled="true"
               style="color:#9CA3AF;">
                Volunteer
                <span class="px-2 py-0.5 text-[10px] font-black tracking-widest rounded-full"
                      style="background:#F3F4F6; color:#6B7280;">Soon</span>
            </a>

            {{-- About Us --}}
            <a href="{{ Request::is('/') ? '#about' : url('/#about') }}" @click="mobileMenuOpen = false"
               class="block text-base font-black px-3 py-2.5 rounded-xl transition-all duration-200"
               style="color:#1A1A2E;"
               onmouseover="this.style.background='rgba(17,138,178,0.08)'; this.style.color='#118AB2';"
               onmouseout="this.style.background='transparent'; this.style.color='#1A1A2E';">
                About Us
            </a>

            {{-- Auth section mobile --}}
            @if (Route::has('login'))
                <div class="border-t-[2px] border-dashed pt-3 mt-2 space-y-2" style="border-color:rgba(0,0,0,0.08);">
                    @auth
                        <a href="{{ Auth::user()->isAdmin() ? route('admin.dashboard') : route('home') }}" 
                           @click="mobileMenuOpen = false"
                           class="block text-base font-black px-3 py-2.5 rounded-xl transition-all duration-200"
                           style="color:#1A1A2E;">
                            My Dashboard
                        </a>
                    @else
                        <a href="{{ route('login') }}" 
                           @click="mobileMenuOpen = false"
                           class="block text-base font-black px-3 py-2.5 rounded-xl transition-all duration-200"
                           style="color:#1A1A2E;">
                            Log In
                        </a>
                        @if (Route::has('register'))
                            <a href="{{ route('register') }}"
                               @click="mobileMenuOpen = false"
                               class="block text-center px-5 py-3 rounded-xl text-base font-black text-white transition-all duration-200"
                               style="background:#EF476F; box-shadow:3px 3px 0px #1A1A2E;">
                                Register Now
                            </a>
                        @endif
                    @endauth
                </div>
            @endif

        </div>
    </div>
    {{-- ============================================================= --}}

</header>
