            {{-- TABS SECTION --}}
            <section id="tabs" class="space-y-8 scroll-mt-24">
                
                {{-- HEADER --}}
                <div class="flex items-end justify-between border-b border-gray-200 pb-4">
                    <div>
                        <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                            <span class="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                            </span>
                            Tabs & Navigation
                        </h3>
                        <p class="text-sm text-gray-500 mt-1">
                            Mekanisme navigasi untuk mengorganisir konten dalam hierarki yang sama.
                        </p>
                    </div>
                    <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.tabs</code>
                </div>

                {{-- MAIN DISPLAY GRID --}}
                <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">

                    {{-- 1. STANDARD UNDERLINE --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                        <div class="p-6 border-b border-gray-100 bg-gray-50 flex flex-col justify-center min-h-[160px]">
                            <div x-data="{ tab: 'profile' }" class="w-full">
                                <nav class="flex border-b border-gray-200" aria-label="Tabs">
                                    <button @click="tab = 'profile'" :class="tab === 'profile' ? 'border-coral-500 text-coral-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'" class="w-1/4 py-3 px-1 text-center border-b-2 font-medium text-sm transition-colors">Profile</button>
                                    <button @click="tab = 'account'" :class="tab === 'account' ? 'border-coral-500 text-coral-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'" class="w-1/4 py-3 px-1 text-center border-b-2 font-medium text-sm transition-colors">Account</button>
                                    <button @click="tab = 'billing'" :class="tab === 'billing' ? 'border-coral-500 text-coral-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'" class="w-1/4 py-3 px-1 text-center border-b-2 font-medium text-sm transition-colors">Billing</button>
                                    <button @click="tab = 'team'" :class="tab === 'team' ? 'border-coral-500 text-coral-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'" class="w-1/4 py-3 px-1 text-center border-b-2 font-medium text-sm transition-colors">Team</button>
                                </nav>
                                <div class="mt-4 text-center text-xs text-gray-400 font-mono">
                                    Active Tab: <span x-text="tab"></span>
                                </div>
                            </div>
                        </div>
                        <div class="p-4 bg-white border-t border-gray-100">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h4 class="font-bold text-gray-900 text-xs">Standard Underline</h4>
                                    <p class="text-[10px] text-gray-500 mt-1">Gaya paling umum. Gunakan <code>border-b-2</code> untuk indikator aktif.</p>
                                </div>
                                <button onclick="copyCode('code-tab-underline')" class="text-[10px] text-coral-600 font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    </div>

                    {{-- 2. SOFT PILLS --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                        <div class="p-6 border-b border-gray-100 bg-gray-50 flex flex-col justify-center min-h-[160px]">
                            <div x-data="{ tab: '1' }" class="w-full flex justify-center">
                                <nav class="flex space-x-2 bg-white p-1 rounded-xl shadow-sm border border-gray-100">
                                    <button @click="tab = '1'" :class="tab === '1' ? 'bg-coral-50 text-coral-700' : 'text-gray-500 hover:bg-gray-50'" class="px-4 py-2 rounded-lg font-bold text-sm transition-colors">Overview</button>
                                    <button @click="tab = '2'" :class="tab === '2' ? 'bg-coral-50 text-coral-700' : 'text-gray-500 hover:bg-gray-50'" class="px-4 py-2 rounded-lg font-bold text-sm transition-colors">Activity</button>
                                    <button @click="tab = '3'" :class="tab === '3' ? 'bg-coral-50 text-coral-700' : 'text-gray-500 hover:bg-gray-50'" class="px-4 py-2 rounded-lg font-bold text-sm transition-colors">Settings</button>
                                </nav>
                            </div>
                        </div>
                        <div class="p-4 bg-white border-t border-gray-100">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h4 class="font-bold text-gray-900 text-xs">Soft Pills</h4>
                                    <p class="text-[10px] text-gray-500 mt-1">Menggunakan background color (bukan border) untuk state aktif. Terlihat modern & ramah.</p>
                                </div>
                                <button onclick="copyCode('code-tab-pills')" class="text-[10px] text-coral-600 font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    </div>

                    {{-- 3. SEGMENTED CONTROL (Glider) --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                        <div class="p-6 border-b border-gray-100 bg-gray-50 flex flex-col justify-center min-h-[160px]">
                            <div x-data="{ tab: 'daily' }" class="w-full max-w-sm mx-auto">
                                <div class="bg-gray-200/80 p-1 rounded-xl flex relative font-bold text-sm">
                                    {{-- Glider Background --}}
                                    <div class="absolute top-1 bottom-1 w-1/3 bg-white rounded-lg shadow-sm transition-all duration-300 ease-out z-0"
                                         :class="{ 'left-1': tab === 'daily', 'left-[calc(33.33%+4px)]': tab === 'weekly', 'left-[calc(66.66%+0px)]': tab === 'monthly' }"></div>
                                    
                                    {{-- Buttons --}}
                                    <button @click="tab = 'daily'" class="flex-1 py-1.5 rounded-lg text-center relative z-10 transition-colors duration-300" :class="tab === 'daily' ? 'text-gray-900' : 'text-gray-500'">Daily</button>
                                    <button @click="tab = 'weekly'" class="flex-1 py-1.5 rounded-lg text-center relative z-10 transition-colors duration-300" :class="tab === 'weekly' ? 'text-gray-900' : 'text-gray-500'">Weekly</button>
                                    <button @click="tab = 'monthly'" class="flex-1 py-1.5 rounded-lg text-center relative z-10 transition-colors duration-300" :class="tab === 'monthly' ? 'text-gray-900' : 'text-gray-500'">Monthly</button>
                                </div>
                            </div>
                        </div>
                        <div class="p-4 bg-white border-t border-gray-100">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h4 class="font-bold text-gray-900 text-xs">Segmented Control (Glider)</h4>
                                    <p class="text-[10px] text-gray-500 mt-1">Animasi <code>absolute div</code> bergerak di belakang teks. Populer di iOS/Mobile.</p>
                                </div>
                                <button onclick="copyCode('code-tab-segmented')" class="text-[10px] text-coral-600 font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    </div>

                    {{-- 4. WITH ICONS --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                        <div class="p-6 border-b border-gray-100 bg-gray-50 flex flex-col justify-center min-h-[160px]">
                            <div x-data="{ tab: '1' }" class="w-full border-b border-gray-200">
                                <nav class="-mb-px flex space-x-8" aria-label="Tabs">
                                    <button @click="tab = '1'" :class="tab === '1' ? 'border-coral-500 text-coral-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'" class="group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-all">
                                        <svg :class="tab === '1' ? 'text-coral-500' : 'text-gray-400 group-hover:text-gray-500'" class="-ml-0.5 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
                                        <span>Dashboard</span>
                                    </button>
                                    <button @click="tab = '2'" :class="tab === '2' ? 'border-coral-500 text-coral-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'" class="group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-all">
                                        <svg :class="tab === '2' ? 'text-coral-500' : 'text-gray-400 group-hover:text-gray-500'" class="-ml-0.5 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                                        <span>Team</span>
                                    </button>
                                    <button @click="tab = '3'" :class="tab === '3' ? 'border-coral-500 text-coral-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'" class="group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-all">
                                        <svg :class="tab === '3' ? 'text-coral-500' : 'text-gray-400 group-hover:text-gray-500'" class="-ml-0.5 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                                        <span>Projects</span>
                                    </button>
                                </nav>
                            </div>
                        </div>
                        <div class="p-4 bg-white border-t border-gray-100">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h4 class="font-bold text-gray-900 text-xs">Icon + Text</h4>
                                    <p class="text-[10px] text-gray-500 mt-1">Menambahkan konteks visual. Pastikan warna ikon ikut berubah saat aktif.</p>
                                </div>
                                <button onclick="copyCode('code-tab-icons')" class="text-[10px] text-coral-600 font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    </div>

                    {{-- 5. VERTICAL SIDEBAR --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full xl:col-span-2">
                        <div class="bg-gray-50 border-b border-gray-100 flex min-h-[200px]">
                            <div x-data="{ tab: 'account' }" class="flex w-full">
                                {{-- Sidebar --}}
                                <div class="w-1/3 max-w-xs bg-white border-r border-gray-200 p-4 space-y-1">
                                    <button @click="tab = 'account'" :class="tab === 'account' ? 'bg-coral-50 text-coral-700 border-l-4 border-coral-500' : 'text-gray-600 hover:bg-gray-50 border-l-4 border-transparent'" class="w-full text-left px-3 py-2 text-sm font-bold transition-all rounded-r-lg">
                                        Account Settings
                                    </button>
                                    <button @click="tab = 'password'" :class="tab === 'password' ? 'bg-coral-50 text-coral-700 border-l-4 border-coral-500' : 'text-gray-600 hover:bg-gray-50 border-l-4 border-transparent'" class="w-full text-left px-3 py-2 text-sm font-bold transition-all rounded-r-lg">
                                        Password & Security
                                    </button>
                                    <button @click="tab = 'notif'" :class="tab === 'notif' ? 'bg-coral-50 text-coral-700 border-l-4 border-coral-500' : 'text-gray-600 hover:bg-gray-50 border-l-4 border-transparent'" class="w-full text-left px-3 py-2 text-sm font-bold transition-all rounded-r-lg">
                                        Notifications
                                    </button>
                                    <button @click="tab = 'integrations'" :class="tab === 'integrations' ? 'bg-coral-50 text-coral-700 border-l-4 border-coral-500' : 'text-gray-600 hover:bg-gray-50 border-l-4 border-transparent'" class="w-full text-left px-3 py-2 text-sm font-bold transition-all rounded-r-lg">
                                        Integrations
                                    </button>
                                </div>
                                {{-- Content --}}
                                <div class="flex-1 p-8 flex items-center justify-center bg-gray-50/50">
                                    <div class="text-center">
                                        <h4 class="font-bold text-gray-900 text-lg" x-text="tab.charAt(0).toUpperCase() + tab.slice(1)"></h4>
                                        <p class="text-gray-400 text-sm mt-1">Content panel area</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="p-4 bg-white border-t border-gray-100">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h4 class="font-bold text-gray-900 text-xs">Vertical Sidebar Tabs</h4>
                                    <p class="text-[10px] text-gray-500 mt-1">Ideal untuk halaman Pengaturan (Settings) yang kompleks. Gunakan <code>border-l-4</code>.</p>
                                </div>
                                <button onclick="copyCode('code-tab-vertical')" class="text-[10px] text-coral-600 font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    </div>

                    {{-- 6. GLASSMORPHISM (Dark) --}}
                    <div class="bg-gray-900 rounded-box shadow-sm overflow-hidden flex flex-col h-full relative group">
                        <div class="absolute inset-0 opacity-20" style="background-image: radial-gradient(#fff 1px, transparent 1px); background-size: 20px 20px;"></div>
                        <div class="p-6 flex flex-col justify-center min-h-[160px] relative z-10">
                            <div x-data="{ tab: 'code' }" class="w-full flex justify-center">
                                <nav class="flex p-1 space-x-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl">
                                    <button @click="tab = 'design'" :class="tab === 'design' ? 'bg-coral-500 text-white shadow' : 'text-gray-300 hover:text-white'" class="px-5 py-2 rounded-lg text-xs font-bold transition-all">
                                        Design
                                    </button>
                                    <button @click="tab = 'code'" :class="tab === 'code' ? 'bg-coral-500 text-white shadow' : 'text-gray-300 hover:text-white'" class="px-5 py-2 rounded-lg text-xs font-bold transition-all">
                                        Code
                                    </button>
                                    <button @click="tab = 'preview'" :class="tab === 'preview' ? 'bg-coral-500 text-white shadow' : 'text-gray-300 hover:text-white'" class="px-5 py-2 rounded-lg text-xs font-bold transition-all">
                                        Preview
                                    </button>
                                </nav>
                            </div>
                        </div>
                        <div class="p-4 bg-gray-800 border-t border-gray-700">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h4 class="font-bold text-white text-xs">Glassmorphism</h4>
                                    <p class="text-[10px] text-gray-400 mt-1">Efek transparan di atas background gelap. Gunakan <code>backdrop-blur-md</code>.</p>
                                </div>
                                <button onclick="copyCode('code-tab-glass')" class="text-[10px] text-coral-400 font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    </div>

                    {{-- 7. FOLDER TABS --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                        <div class="bg-gray-100 px-6 pt-6 flex flex-col justify-end min-h-[160px]">
                            <div x-data="{ tab: 'readme' }" class="w-full">
                                <div class="flex space-x-1">
                                    <button @click="tab = 'readme'" :class="tab === 'readme' ? 'bg-white text-gray-900 border-gray-200' : 'bg-gray-200 text-gray-500 border-transparent hover:bg-gray-300'" class="px-4 py-2 rounded-t-lg text-xs font-bold border-t border-x transition-colors">
                                        Readme.md
                                    </button>
                                    <button @click="tab = 'config'" :class="tab === 'config' ? 'bg-white text-gray-900 border-gray-200' : 'bg-gray-200 text-gray-500 border-transparent hover:bg-gray-300'" class="px-4 py-2 rounded-t-lg text-xs font-bold border-t border-x transition-colors">
                                        Config.json
                                    </button>
                                    <button @click="tab = 'main'" :class="tab === 'main' ? 'bg-white text-gray-900 border-gray-200' : 'bg-gray-200 text-gray-500 border-transparent hover:bg-gray-300'" class="px-4 py-2 rounded-t-lg text-xs font-bold border-t border-x transition-colors">
                                        Main.blade.php
                                    </button>
                                </div>
                                <div class="bg-white h-12 w-full rounded-b-lg rounded-tr-lg border-t border-gray-200 shadow-sm"></div>
                            </div>
                        </div>
                        <div class="p-4 bg-white border-t border-gray-100">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h4 class="font-bold text-gray-900 text-xs">Folder / File Tabs</h4>
                                    <p class="text-[10px] text-gray-500 mt-1">Meniru tampilan tab browser atau file explorer. Bagus untuk editor kode.</p>
                                </div>
                                <button onclick="copyCode('code-tab-folder')" class="text-[10px] text-coral-600 font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    </div>

                    {{-- 8. SCROLLABLE CHIPS (Mobile) --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                        <div class="p-6 border-b border-gray-100 bg-gray-50 flex flex-col justify-center min-h-[160px] relative">
                            {{-- Fade Overlay --}}
                            <div class="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>
                            
                            <div x-data="{ tab: 'all' }" class="w-full overflow-x-auto scrollbar-hide">
                                <div class="flex space-x-3 px-1 pb-2">
                                    @foreach(['All', 'Unread', 'Flagged', 'Spam', 'Trash', 'Sent', 'Drafts', 'Archived'] as $item)
                                        @php $key = strtolower($item); @endphp
                                        <button @click="tab = '{{ $key }}'" 
                                                :class="tab === '{{ $key }}' ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'" 
                                                class="px-4 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap transition-colors flex-shrink-0">
                                            {{ $item }}
                                        </button>
                                    @endforeach
                                </div>
                            </div>
                        </div>
                        <div class="p-4 bg-white border-t border-gray-100">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h4 class="font-bold text-gray-900 text-xs">Scrollable Chips</h4>
                                    <p class="text-[10px] text-gray-500 mt-1">Solusi terbaik untuk tab yang banyak pada tampilan mobile. Gunakan <code>overflow-x-auto</code>.</p>
                                </div>
                                <button onclick="copyCode('code-tab-scroll')" class="text-[10px] text-coral-600 font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    </div>

                    {{-- 9. ICON ONLY (Minimalist) --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                        <div class="p-6 border-b border-gray-100 bg-gray-50 flex flex-col justify-center min-h-[160px]">
                            <div x-data="{ tab: 'grid' }" class="w-full flex justify-center space-x-8">
                                <button @click="tab = 'grid'" :class="tab === 'grid' ? 'text-coral-500 scale-110' : 'text-gray-400 hover:text-gray-600'" class="transition-all transform p-2">
                                    <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                                </button>
                                <button @click="tab = 'list'" :class="tab === 'list' ? 'text-coral-500 scale-110' : 'text-gray-400 hover:text-gray-600'" class="transition-all transform p-2">
                                    <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" /></svg>
                                </button>
                                <button @click="tab = 'map'" :class="tab === 'map' ? 'text-coral-500 scale-110' : 'text-gray-400 hover:text-gray-600'" class="transition-all transform p-2">
                                    <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" /></svg>
                                </button>
                            </div>
                        </div>
                        <div class="p-4 bg-white border-t border-gray-100">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h4 class="font-bold text-gray-900 text-xs">Icon Only</h4>
                                    <p class="text-[10px] text-gray-500 mt-1">Sangat hemat ruang. Pastikan ikon jelas maknanya atau gunakan tooltip.</p>
                                </div>
                                <button onclick="copyCode('code-tab-minimal')" class="text-[10px] text-coral-600 font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    </div>

                    {{-- 10. STEPPER TABS (Wizard) --}}
                    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                        <div class="p-6 border-b border-gray-100 bg-gray-50 flex flex-col justify-center min-h-[160px]">
                            <div x-data="{ step: 2 }" class="w-full max-w-xs mx-auto">
                                <div class="relative flex items-center justify-between">
                                    {{-- Connecting Line --}}
                                    <div class="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-gray-200 -z-0"></div>
                                    <div class="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-coral-500 -z-0 transition-all duration-300" 
                                         :class="step === 1 ? 'w-0' : (step === 2 ? 'w-1/2' : 'w-full')"></div>

                                    {{-- Step 1 --}}
                                    <button @click="step = 1" class="relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all border-2" 
                                            :class="step >= 1 ? 'bg-coral-500 border-coral-500 text-white' : 'bg-white border-gray-200 text-gray-400'">
                                        1
                                    </button>
                                    
                                    {{-- Step 2 --}}
                                    <button @click="step = 2" class="relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all border-2" 
                                            :class="step >= 2 ? 'bg-coral-500 border-coral-500 text-white' : 'bg-white border-gray-200 text-gray-400'">
                                        2
                                    </button>
                                    
                                    {{-- Step 3 --}}
                                    <button @click="step = 3" class="relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all border-2" 
                                            :class="step >= 3 ? 'bg-coral-500 border-coral-500 text-white' : 'bg-white border-gray-200 text-gray-400'">
                                        3
                                    </button>
                                </div>
                                <div class="flex justify-between mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                                    <span>Account</span>
                                    <span>Profile</span>
                                    <span>Finish</span>
                                </div>
                            </div>
                        </div>
                        <div class="p-4 bg-white border-t border-gray-100">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h4 class="font-bold text-gray-900 text-xs">Stepper / Wizard</h4>
                                    <p class="text-[10px] text-gray-500 mt-1">Berfungsi sebagai tab berurutan untuk form multi-langkah.</p>
                                </div>
                                <button onclick="copyCode('code-tab-stepper')" class="text-[10px] text-coral-600 font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    </div>

                </div>

                {{-- HIDDEN CODE STORAGE --}}
                <div style="display: none;">
                    <textarea id="code-tab-underline">
<nav class="flex border-b border-gray-200">
    <button class="border-coral-500 text-coral-600 border-b-2 py-3 px-4 font-medium text-sm">Active</button>
    <button class="border-transparent text-gray-500 border-b-2 py-3 px-4 font-medium text-sm">Inactive</button>
</nav>
                    </textarea>

                    <textarea id="code-tab-pills">
<nav class="flex space-x-2 bg-white p-1 rounded-xl shadow-sm border">
    <button class="bg-coral-50 text-coral-700 px-4 py-2 rounded-lg font-bold text-sm">Active</button>
    <button class="text-gray-500 hover:bg-gray-50 px-4 py-2 rounded-lg font-bold text-sm">Inactive</button>
</nav>
                    </textarea>

                    <textarea id="code-tab-segmented">
<div class="bg-gray-200 p-1 rounded-xl flex relative">
    <div class="absolute bg-white rounded-lg shadow-sm transition-all ..."></div> <button class="flex-1 py-1.5 relative z-10">Tab 1</button>
</div>
                    </textarea>

                    <textarea id="code-tab-icons">
<nav class="flex space-x-8">
    <button class="border-coral-500 text-coral-600 inline-flex items-center py-4 px-1 border-b-2">
        <svg class="...">...</svg> <span>Text</span>
    </button>
</nav>
                    </textarea>

                    <textarea id="code-tab-vertical">
<div class="flex">
    <div class="w-64 border-r">
        <button class="border-l-4 border-coral-500 bg-coral-50 text-coral-700 w-full text-left px-3 py-2">Active</button>
    </div>
    <div class="flex-1 p-8">Content</div>
</div>
                    </textarea>

                    <textarea id="code-tab-glass">
<nav class="bg-white/10 backdrop-blur-md p-1 rounded-xl border border-white/10">
    <button class="bg-coral-500 text-white shadow rounded-lg px-5 py-2">Active</button>
</nav>
                    </textarea>

                    <textarea id="code-tab-folder">
<div class="flex space-x-1 items-end">
    <button class="bg-white border-t border-x rounded-t-lg px-4 py-2 z-10">Active</button>
    <button class="bg-gray-200 border-transparent rounded-t-lg px-4 py-2">Inactive</button>
</div>
<div class="bg-white border-t p-4">Content</div>
                    </textarea>

                    <textarea id="code-tab-scroll">
<div class="w-full overflow-x-auto">
    <div class="flex space-x-3">
        <button class="bg-gray-900 text-white rounded-full px-4 py-1.5 whitespace-nowrap">Active</button>
    </div>
</div>
                    </textarea>

                    <textarea id="code-tab-minimal">
<div class="flex space-x-8">
    <button class="text-coral-500 scale-110"><svg>...</svg></button>
    <button class="text-gray-400"><svg>...</svg></button>
</div>
                    </textarea>

                    <textarea id="code-tab-stepper">
<div class="flex items-center justify-between relative">
    <div class="absolute w-full h-0.5 bg-gray-200"></div> <button class="relative z-10 w-8 h-8 rounded-full bg-coral-500 text-white">1</button>
</div>
                    </textarea>
                </div>

            </section>
