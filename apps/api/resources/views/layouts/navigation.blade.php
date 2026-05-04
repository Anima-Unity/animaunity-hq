<nav x-data="{ profileDropdown: false }" class="relative z-50 font-sans">
    
    <header class="fixed top-0 left-0 right-0 bg-white border-b-[6px] border-[#1A1A2E] z-50 transition-all duration-300 shadow-[0_6px_0px_#FFD166]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20">
                
                {{-- Logo Area --}}
                <div class="flex-shrink-0">
                    <a href="{{ Auth::check() ? (Auth::user()->isAdmin() ? route('admin.reports.index') : route('home')) : '/' }}" 
                       class="flex items-center gap-2 group transition-transform active:scale-95">
                        <img src="{{ asset('images/logo-anima-unity-full.png') }}" 
                             alt="Anima Unity" 
                             class="h-10 w-auto lg:h-12 transition-all group-hover:rotate-2">
                    </a>
                </div>
                
                {{-- Profile Trigger --}}
                <div class="flex items-center gap-4">
                    <div class="relative">
                        <button @click="profileDropdown = !profileDropdown" 
                                class="relative w-12 h-12 rounded-2xl overflow-hidden border-[4px] border-[#1A1A2E] transition-all duration-300 active:scale-95"
                                :class="profileDropdown ? 'shadow-none translate-x-1 translate-y-1' : 'shadow-[4px_4px_0px_#EF476F]'">
                            
                            <img class="w-full h-full object-cover" 
                                 src="{{ Auth::user()->profile_photo_url }}" 
                                 alt="{{ Auth::user()->name }}">
                            
                            <span class="absolute bottom-1 right-1 block w-3.5 h-3.5 bg-[#06D6A0] border-[3px] border-[#1A1A2E] rounded-full"></span>
                        </button>

                        {{-- DROPDOWN MENU --}}
                        <div x-show="profileDropdown"
                             x-cloak
                             @click.away="profileDropdown = false"
                             x-transition:enter="transition ease-out duration-300"
                             x-transition:enter-start="opacity-0 scale-95 translate-y-2"
                             x-transition:enter-end="opacity-100 scale-100 translate-y-0"
                             class="absolute right-0 mt-4 w-[calc(100vw-2rem)] max-w-[320px] sm:w-80 z-50 origin-top-right">
                            
                            <div class="relative pt-5 pr-2 pb-2 pl-2">
                                
                                {{-- LABEL TAPE BIRU --}}
                                <div class="absolute top-1 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#118AB2] border-[3px] border-[#1A1A2E] rotate-[-2deg] z-20 shadow-[2px_2px_0px_#1A1A2E] flex items-center justify-center min-w-[100px]">
                                    <span class="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none">PROFILE</span>
                                </div>

                                {{-- KOTAK UTAMA DROPDOWN --}}
                                <div class="bg-white rounded-[2rem] border-[5px] sm:border-[6px] border-[#1A1A2E] shadow-[8px_8px_0px_#118AB2] sm:shadow-[12px_12px_0px_#118AB2] overflow-hidden flex flex-col">
                                    
                                    {{-- 1. USER IDENTITY CARD --}}
                                    <div class="p-5 sm:p-6 bg-[#FFF8F0] border-b-[3px] sm:border-b-[4px] border-dashed border-gray-200">
                                        <div class="flex items-center gap-4 pt-3">
                                            <div class="relative flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16">
                                                <img class="w-full h-full rounded-xl sm:rounded-2xl object-cover border-[3px] sm:border-[4px] border-white shadow-[3px_3px_0_#1A1A2E] relative z-10" 
                                                     src="{{ Auth::user()->profile_photo_url }}" 
                                                     alt="{{ Auth::user()->name }}">
                                            </div>
                                            
                                            <div class="flex-1 min-w-0">
                                                <p class="text-sm sm:text-base font-black text-gray-900 truncate uppercase tracking-tighter leading-none mb-1">{{ Auth::user()->name }}</p>
                                                <p class="text-[8px] sm:text-[9px] font-black text-gray-400 truncate mb-2 uppercase tracking-widest">{{ Auth::user()->email }}</p>
                                                
                                                <div class="flex flex-wrap gap-1.5 sm:gap-2">
                                                    <span class="px-2 py-0.5 rounded-md sm:rounded-lg text-[8px] sm:text-[9px] font-black uppercase tracking-widest border-2 border-[#1A1A2E] shadow-[2px_2px_0_#1A1A2E]
                                                        {{ Auth::user()->isAdmin() ? 'bg-gray-900 text-white' : 'bg-[#EF476F] text-white' }}">
                                                        {{ Auth::user()->isAdmin() ? 'Admin' : 'Pet Owner' }}
                                                    </span>

                                                    @if(Auth::user()->doctorProfile?->status === 'approved')
                                                        <span class="px-2 py-0.5 rounded-md sm:rounded-lg text-[8px] sm:text-[9px] font-black text-white bg-[#06D6A0] border-2 border-[#1A1A2E] shadow-[2px_2px_0_#1A1A2E] uppercase">Vet</span>
                                                    @endif

                                                    @if(Auth::user()->shelter?->status === 'approved')
                                                        <span class="px-2 py-0.5 rounded-md sm:rounded-lg text-[8px] sm:text-[9px] font-black text-white bg-[#118AB2] border-2 border-[#1A1A2E] shadow-[2px_2px_0_#1A1A2E] uppercase">Shelter</span>
                                                    @endif
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {{-- 2. MENU AREA --}}
                                    <div class="p-3 sm:p-4 max-h-[55vh] overflow-y-auto custom-scrollbar space-y-1 sm:space-y-2 bg-white">
                                        
                                        @if (Auth::user()->isAdmin())
                                            <a href="{{ route('admin.dashboard') }}" class="folk-menu-item {{ request()->routeIs('admin.dashboard') ? 'active' : '' }}">
                                                <span class="menu-emoji">📈</span> <span class="flex-1">Dashboard</span>
                                            </a>
                                        @else
                                            <a href="{{ route('home') }}" class="folk-menu-item {{ request()->routeIs('home', 'my-reports.*') ? 'active' : '' }}">
                                                <span class="menu-emoji">🗂️</span> <span class="flex-1">My Reports</span>
                                            </a>
                                        @endif

                                        @if (!Auth::user()->isAdmin())
                                            <a href="{{ route('pets.index') }}" class="folk-menu-item {{ request()->routeIs('pets.*') ? 'active' : '' }}">
                                                <span class="menu-emoji">🐾</span> <span class="flex-1">My Pets</span>
                                            </a>
                                        @endif

                                        {{-- STATUS ALERTS --}}
                                        @if (!Auth::user()->isAdmin())
                                            @php $shelterStatus = Auth::user()->shelter?->status; @endphp
                                            @if ($shelterStatus === 'pending')
                                                <div class="status-postit border-[#FFD166] bg-[#FFFBEB] text-[#B45309] rotate-[-1deg]">
                                                    <div class="flex items-center gap-2 sm:gap-3">
                                                        <span class="text-lg sm:text-xl animate-pulse">⏳</span>
                                                        <div class="flex-1 uppercase font-black text-[8px] sm:text-[9px] tracking-widest">Shelter Verification Pending</div>
                                                    </div>
                                                </div>
                                            @elseif ($shelterStatus === 'rejected')
                                                <a href="{{ route('my-shelter.index') }}" class="status-postit border-[#EF476F] bg-[#FFF5F4] text-[#EF476F] rotate-[1deg] hover:scale-105 transition-transform block">
                                                    <div class="flex items-center gap-2 sm:gap-3">
                                                        <span class="text-lg sm:text-xl">🛑</span>
                                                        <div class="flex-1 uppercase font-black text-[8px] sm:text-[9px] tracking-widest">Shelter Rejected - Review</div>
                                                    </div>
                                                </a>
                                            @elseif ($shelterStatus === 'approved')
                                                <a href="{{ route('my-shelter.index') }}" class="folk-menu-item {{ request()->routeIs('my-shelter.*') ? 'active' : '' }}">
                                                    <span class="menu-emoji">🏡</span> <span class="flex-1">Manage Shelter</span>
                                                </a>
                                            @else
                                                <a href="{{ route('shelters.create') }}" class="folk-menu-item {{ request()->routeIs('shelters.create') ? 'active' : '' }}">
                                                    <span class="menu-emoji">🛖</span> <span class="flex-1">Register Shelter</span>
                                                </a>
                                            @endif

                                            @php $docStatus = Auth::user()->doctorProfile?->status; @endphp
                                            @if ($docStatus === 'pending')
                                                <div class="status-postit border-[#118AB2] bg-[#F0F9FF] text-[#118AB2] rotate-[1deg]">
                                                    <div class="flex items-center gap-2 sm:gap-3">
                                                        <span class="text-lg sm:text-xl animate-pulse">⏳</span>
                                                        <div class="flex-1 uppercase font-black text-[8px] sm:text-[9px] tracking-widest">Vet Verification Pending</div>
                                                    </div>
                                                </div>
                                            @elseif ($docStatus === 'approved')
                                                {{-- PERBAIKAN: Active state untuk Vet Dashboard --}}
                                                <a href="{{ route('doctor.dashboard') }}" class="folk-menu-item {{ request()->routeIs('doctor.dashboard') ? 'active' : '' }}">
                                                    <span class="menu-emoji">🩺</span> <span class="flex-1">Vet Dashboard</span>
                                                </a>
                                            @elseif ($docStatus !== 'rejected')
                                                {{-- PERBAIKAN: Active state untuk pendaftaran dokter --}}
                                                <a href="{{ route('doctor.register.create') }}" class="folk-menu-item {{ request()->routeIs('doctor.register.*') ? 'active' : '' }}">
                                                    <span class="menu-emoji">⚕️</span> <span class="flex-1">Join as Veterinarian</span>
                                                </a>
                                            @endif
                                        @endif

                                        {{-- ADMIN SECTION --}}
                                        @if (Auth::user()->isAdmin())
                                            <div class="py-2">
                                                <div class="px-4 py-2 flex items-center gap-2">
                                                    <p class="text-[8px] sm:text-[9px] font-black text-[#EF476F] uppercase tracking-[0.4em]">Control</p>
                                                    <div class="flex-1 h-[2px] sm:h-[3px] border-b-[2px] sm:border-b-[3px] border-dashed border-gray-100"></div>
                                                </div>
                                            </div>
                                            {{-- PERBAIKAN: Menambahkan active state ke semua menu Admin --}}
                                            <a href="{{ route('admin.reports.index') }}" class="folk-menu-item {{ request()->routeIs('admin.reports.*') ? 'active' : '' }}"><span class="menu-emoji">🚨</span> <span class="flex-1">Reports</span></a>
                                            <a href="{{ route('admin.users.index') }}" class="folk-menu-item {{ request()->routeIs('admin.users.*') ? 'active' : '' }}"><span class="menu-emoji">👥</span> <span class="flex-1">Users</span></a>
                                            <a href="{{ route('admin.shelters.index') }}" class="folk-menu-item {{ request()->routeIs('admin.shelters.*') ? 'active' : '' }}"><span class="menu-emoji">🏘️</span> <span class="flex-1">Shelters</span></a>
                                            <a href="{{ route('admin.doctors.index') }}" class="folk-menu-item {{ request()->routeIs('admin.doctors.*') ? 'active' : '' }}"><span class="menu-emoji">🥼</span> <span class="flex-1">Veterinarians</span></a>
                                            <a href="{{ route('admin.articles.index') }}" class="folk-menu-item {{ request()->routeIs('admin.articles.*') ? 'active' : '' }}"><span class="menu-emoji">📰</span> <span class="flex-1">Articles</span></a>
                                            <a href="{{ route('admin.campaigns.index') }}" class="folk-menu-item {{ request()->routeIs('admin.campaigns.*') ? 'active' : '' }}"><span class="menu-emoji">💰</span> <span class="flex-1">Donations</span></a>
                                            <div class="h-[2px] sm:h-[3px] border-b-[2px] sm:border-b-[3px] border-dashed border-gray-100 my-2"></div>
                                        @endif

                                        {{-- GLOBAL --}}
                                        {{-- PERBAIKAN: Active state untuk Community dan Settings --}}
                                        <a href="{{ route('community.index') }}" class="folk-menu-item {{ request()->routeIs('community.*') ? 'active' : '' }}"><span class="menu-emoji">🌏</span> <span class="flex-1">Community</span></a>
                                        <a href="{{ route('profile.edit') }}" class="folk-menu-item {{ request()->routeIs('profile.*') ? 'active' : '' }}"><span class="menu-emoji">⚙️</span> <span class="flex-1">Settings</span></a>

                                        {{-- LOGOUT --}}
                                        <div class="pt-2">
                                            <form method="POST" action="{{ route('logout') }}">
                                                @csrf
                                                <button type="submit" class="w-full group flex items-center gap-3 px-4 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-[#EF476F] hover:bg-[#FFF5F4] transition-all active:scale-95 border-[3px] border-transparent hover:border-[#EF476F]/20">
                                                    <span class="text-lg sm:text-xl group-hover:translate-x-1 transition-transform inline-block">🚪</span>
                                                    <span class="flex-1 text-left">Log Out</span>
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <style>
        [x-cloak] { display: none !important; }
        
        .folk-menu-item {
            display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; 
            border-radius: 1.25rem; font-size: 0.75rem; font-weight: 900; color: #1A1A2E; 
            text-transform: uppercase; letter-spacing: 0.05em; transition: all 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
            border: 3px solid transparent; position: relative;
        }
        @media (min-width: 640px) { .folk-menu-item { padding: 0.85rem 1rem; } }
        
        .folk-menu-item:hover {
            background-color: white; border-color: #1A1A2E;
            box-shadow: 4px 4px 0px #FFD166; transform: translate(-2px, -2px);
        }

        .folk-menu-item.active {
            background-color: #118AB2; color: white; border-color: #1A1A2E;
            box-shadow: 5px 5px 0px #FFD166; transform: translate(-2px, -2px);
        }

        /* Upgrade Animasi Emoji */
        .menu-emoji { 
            font-size: 1.25rem; 
            display: inline-block; 
            transform-origin: center; 
        }
        
        @keyframes stickerPop {
            0% { transform: scale(1) rotate(0deg); }
            40% { transform: scale(1.3) rotate(-12deg); }
            70% { transform: scale(1.1) rotate(8deg); }
            100% { transform: scale(1.2) rotate(-5deg); }
        }

        .folk-menu-item:hover .menu-emoji { 
            animation: stickerPop 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; 
        }

        .status-postit {
            margin: 0.5rem; padding: 0.75rem 1rem; border-radius: 1rem; border: 3px solid #1A1A2E;
            box-shadow: 4px 4px 0px #1A1A2E;
        }
        @media (min-width: 640px) { .status-postit { padding: 1rem; } }

        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1A1A2E; border-radius: 10px; }
    </style>
</nav>
