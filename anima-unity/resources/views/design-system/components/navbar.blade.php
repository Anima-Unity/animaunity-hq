{{-- NAVIGATION COMPONENTS SECTION --}}
<section id="navbar" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"/></svg>
                </span>
                Navigation
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Sidebar menu, topbar actions, dan status link navigasi.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.navigation</code>
    </div>

    {{-- MAIN DISPLAY GRID --}}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {{-- 1. SIDEBAR STRUCTURE (FULL HEIGHT) --}}
        <div class="lg:col-span-1 bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
            
            {{-- Preview Area --}}
            <div class="bg-gray-50 border-b border-gray-100 p-6 flex justify-center relative min-h-[400px]">
                
                {{-- COMPONENT --}}
                <aside class="w-64 bg-white border border-gray-200 rounded-xl flex flex-col h-full shadow-sm overflow-hidden">
                    {{-- Logo --}}
                    <div class="h-16 flex items-center px-6 border-b border-gray-50">
                        <div class="flex items-center gap-2 font-bold text-gray-900">
                            <div class="w-8 h-8 bg-coral-500 rounded-lg flex items-center justify-center text-white shadow-md">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                            </div>
                            Anima
                        </div>
                    </div>

                    {{-- Menu --}}
                    <div class="flex-1 p-4 space-y-6 overflow-y-auto">
                        <div>
                            <p class="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Main</p>
                            <nav class="space-y-1">
                                <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg bg-coral-50 text-coral-700 font-bold text-sm">
                                    <svg class="w-5 h-5 text-coral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                                    Dashboard
                                </a>
                                <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 text-sm font-medium transition-colors">
                                    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                                    Users
                                </a>
                            </nav>
                        </div>
                    </div>

                    {{-- Footer --}}
                    <div class="p-4 border-t border-gray-50">
                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-gray-200"></div>
                            <div class="text-xs">
                                <p class="font-bold text-gray-900">Admin</p>
                                <p class="text-gray-500">View Profile</p>
                            </div>
                        </div>
                    </div>
                </aside>

            </div>

            {{-- Specs --}}
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">Sidebar Shell</h4>
                        <code class="text-xs text-coral-600 font-bold bg-coral-50 px-1.5 py-0.5 rounded">flex-col h-full</code>
                    </div>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed mb-6">
                    Komponen sidebar vertikal. Gunakan <code>flex-col</code> dan <code>h-full</code> agar footer profil selalu berada di bawah (sticky bottom).
                </p>
                <div class="mt-auto">
                    <button onclick="copyCode('code-sidebar')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-200 hover:bg-coral-50 transition-all flex items-center justify-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                        Copy Component
                    </button>
                </div>
            </div>
        </div>

        <div class="lg:col-span-1 flex flex-col gap-8">
            
            {{-- 2. MENU ITEM STATES --}}
            <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden group hover:shadow-md transition-shadow duration-300">
                <div class="bg-gray-50 border-b border-gray-100 p-6">
                    <div class="space-y-2">
                        <div class="bg-white p-2 rounded-xl border border-gray-100 shadow-sm">
                            <span class="text-[10px] uppercase font-bold text-gray-400 pl-2 mb-1 block">Active</span>
                            <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg bg-coral-50 text-coral-700 font-bold text-sm">
                                <svg class="w-5 h-5 text-coral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
                                Home
                            </a>
                        </div>
                        <div class="bg-white p-2 rounded-xl border border-gray-100 shadow-sm">
                            <span class="text-[10px] uppercase font-bold text-gray-400 pl-2 mb-1 block">Inactive (Hover)</span>
                            <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 bg-gray-50 text-sm font-medium">
                                <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                Settings
                            </a>
                        </div>
                    </div>
                </div>
                <div class="p-4 bg-white border-t border-gray-100 flex justify-between items-center">
                    <h4 class="font-bold text-gray-900 text-sm">Item States</h4>
                    <button onclick="copyCode('code-nav-item')" class="text-xs font-bold text-coral-600 hover:underline">Copy Code</button>
                </div>
            </div>

            {{-- 3. TOPBAR ELEMENTS --}}
            <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden group hover:shadow-md transition-shadow duration-300">
                <div class="bg-gray-50 border-b border-gray-100 p-6">
                    <div class="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                        {{-- Search --}}
                        <div class="relative flex-1">
                            <svg class="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                            <input type="text" placeholder="Search..." class="w-full pl-9 pr-4 py-1.5 text-xs bg-gray-50 border-transparent rounded-lg focus:bg-white focus:ring-1 focus:ring-coral-500">
                        </div>
                        {{-- Action --}}
                        <button class="relative p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                            <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-coral-500 rounded-full border border-white"></span>
                        </button>
                    </div>
                </div>
                <div class="p-4 bg-white border-t border-gray-100 flex justify-between items-center">
                    <h4 class="font-bold text-gray-900 text-sm">Topbar Actions</h4>
                    <button onclick="copyCode('code-topbar')" class="text-xs font-bold text-coral-600 hover:underline">Copy Code</button>
                </div>
            </div>

        </div>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- Sidebar Code --}}
        <textarea id="code-sidebar">
<aside class="w-64 flex flex-col h-screen border-r bg-white">
    <div class="h-16 flex items-center px-6 border-b">Logo</div>
    <div class="flex-1 overflow-y-auto p-4 space-y-1">
        </div>
    <div class="p-4 border-t">User Profile</div>
</aside>
        </textarea>

        {{-- Nav Item Code --}}
        <textarea id="code-nav-item">
<a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
    {{ request()->routeIs('home') 
        ? 'bg-coral-50 text-coral-700 font-bold' 
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900' 
    }}">
    Label
</a>
        </textarea>

        {{-- Topbar Code --}}
        <textarea id="code-topbar">
<header class="h-16 bg-white border-b flex items-center justify-between px-6">
    <div class="w-96 relative">
        </div>
    <div class="flex items-center gap-4">
        </div>
</header>
        </textarea>
    </div>

</section>

{{-- REUSED TOAST SCRIPT --}}
<script>
    function copyCode(elementId) {
        const text = document.getElementById(elementId).value;
        navigator.clipboard.writeText(text).then(function() {
            const toast = document.createElement('div');
            toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-xl shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-200 ring-1 ring-gray-900/5';
            toast.style.borderLeftColor = '#FF6F61';
            toast.innerHTML = `<div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white bg-coral-500"><svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg></div><div><p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Copied!</p><p class="text-xs text-gray-500 font-mono mt-1.5">Code snippet copied</p></div>`;
            document.body.appendChild(toast);
            requestAnimationFrame(() => toast.classList.remove('translate-y-20'));
            setTimeout(() => { toast.classList.add('translate-y-20', 'opacity-0'); setTimeout(() => toast.remove(), 500); }, 2000);
        });
    }
</script>
