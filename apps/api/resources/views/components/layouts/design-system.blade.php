@props(['title' => 'Design System', 'currentCategory' => null, 'currentPage' => null])

@inject('browser', 'App\Services\DesignSystemBrowser')

<!DOCTYPE html>
<html lang="id" class="h-full bg-white antialiased">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title }} - Anima Unity</title>
    
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    
    
</head>

<body class="h-full overflow-hidden bg-gray-50 text-gray-900" 
      x-data="{ 
          sidebarOpen: false, 
          searchQuery: '' 
      }">

    <div class="flex h-full">

        <div x-show="sidebarOpen" 
             @click="sidebarOpen = false"
             x-transition:enter="transition-opacity ease-linear duration-300"
             x-transition:enter-start="opacity-0"
             x-transition:enter-end="opacity-100"
             x-transition:leave="transition-opacity ease-linear duration-300"
             x-transition:leave-start="opacity-100"
             x-transition:leave-end="opacity-0"
             class="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 lg:hidden"
             x-cloak>
        </div>

        <aside :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'"
               class="fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static shadow-xl lg:shadow-none">
            
            <div class="flex items-center justify-between h-16 px-6 border-b border-gray-50 shrink-0">
                <a href="/design-system" class="flex items-center gap-2 group">
                    <div class="w-8 h-8 rounded-lg bg-coral-500 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-coral-500/20 transition-transform group-hover:scale-105">
                        A
                    </div>
                    <div class="flex flex-col">
                        <span class="font-bold text-gray-900 leading-none tracking-tight">Anima<span class="text-coral-500">DS</span></span>
                        <span class="text-[10px] text-gray-400 font-medium tracking-wider uppercase mt-0.5">v1.0.0 Beta</span>
                    </div>
                </a>
                
                <button @click="sidebarOpen = false" class="lg:hidden text-gray-400 hover:text-gray-600">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            </div>

            <div class="px-4 py-4">
                <div class="relative">
                    <svg class="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                    <input type="text" placeholder="Search components..." 
                        class="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-coral-500/20 focus:border-coral-500 transition-all placeholder-gray-400">
                </div>
            </div>

            <nav class="flex-1 overflow-y-auto px-4 pb-6 space-y-1 sidebar-scroll">
                
                <a href="/design-system" 
                   class="flex items-center px-3 py-2.5 text-sm font-medium rounded-lg mb-6 transition-all group
                   {{ request()->is('design-system') ? 'bg-coral-50 text-coral-600 shadow-sm ring-1 ring-coral-100' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900' }}">
                    <svg class="w-5 h-5 mr-3 {{ request()->is('design-system') ? 'text-coral-500' : 'text-gray-400 group-hover:text-gray-500' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    Dashboard
                </a>

                <div class="space-y-4">
                    @foreach($browser->getNavigation() as $group)
                        <div x-data="{ 
                                expanded: {{ $currentCategory === $group['slug'] ? 'true' : 'false' }} 
                             }">
                            
                            <button @click="expanded = !expanded" 
                                    class="flex items-center justify-between w-full px-2 py-1 text-xs font-bold text-gray-400 uppercase tracking-wider hover:text-gray-600 transition-colors">
                                <span>{{ $group['category'] }}</span>
                                <svg class="w-3 h-3 transition-transform duration-200" 
                                     :class="expanded ? 'rotate-90' : ''"
                                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                                </svg>
                            </button>

                            <div x-show="expanded" 
                                 x-collapse
                                 class="mt-1 space-y-0.5 ml-1 border-l border-gray-100 pl-2">
                                
                                @foreach($group['items'] as $item)
                                    @php
                                        $isActive = $currentCategory === $group['slug'] && $currentPage === $item['slug'];
                                    @endphp
                                    
                                    <a href="{{ $item['url'] }}" 
                                       class="relative flex items-center px-3 py-2 text-sm rounded-md transition-all duration-200 group
                                       {{ $isActive 
                                            ? 'bg-coral-50/50 text-coral-600 font-semibold' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium' 
                                       }}">
                                       
                                       @if($isActive)
                                            <span class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-coral-500 rounded-r-full"></span>
                                       @endif

                                       @if(!$isActive)
                                            <span class="w-1.5 h-1.5 rounded-full bg-gray-300 mr-2.5 group-hover:bg-gray-400 transition-colors"></span>
                                       @endif

                                       {{ $item['label'] }}
                                    </a>
                                @endforeach
                            </div>
                        </div>
                    @endforeach
                </div>
            </nav>

            <div class="p-4 border-t border-gray-100 bg-gray-50/50">
                <div class="flex items-center gap-3">
                    <img class="h-9 w-9 rounded-full bg-gray-200 border border-white shadow-sm" src="https://ui-avatars.com/api/?name=Admin+Zi&background=f43f5e&color=fff" alt="">
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-semibold text-gray-900 truncate">Akhmad Fauzi</p>
                        <p class="text-xs text-gray-500 truncate">Engineer dadakan</p>
                    </div>
                </div>
            </div>
        </aside>

        <main class="flex-1 flex flex-col min-w-0 overflow-hidden bg-gray-50/50">
            
            <div class="lg:hidden flex items-center justify-between bg-white/80 backdrop-blur border-b border-gray-200 px-4 py-3 sticky top-0 z-20">
                <div class="flex items-center gap-2">
                    <div class="w-6 h-6 rounded bg-coral-500 text-white flex items-center justify-center font-bold text-xs">A</div>
                    <span class="font-bold text-gray-900">Anima<span class="font-bold text-coral-600">DS</span></span>
                </div>
                <button @click="sidebarOpen = true" class="p-2 -mr-2 text-gray-500 hover:bg-gray-100 rounded-md">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                </button>
            </div>

            <div class="flex-1 overflow-y-auto scroll-smooth">
                <div class="max-w-6xl mx-auto p-4 sm:p-8 lg:p-10">
                    {{ $slot }}
                </div>
                
                <div class="max-w-6xl mx-auto px-10 pb-8 text-center">
                    <p class="text-xs text-gray-400">
                        &copy; {{ date('Y') }} Anima Unity Design System. Internal Use Only.
                    </p>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
