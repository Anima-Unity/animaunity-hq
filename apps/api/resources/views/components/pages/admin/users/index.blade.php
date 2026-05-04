<x-app-layout>
    <x-slot name="header">
        {{-- BACKGROUND PATTERN --}}
        <div class="relative bg-white border-b border-gray-100 pb-6 overflow-hidden">
            <div class="absolute inset-0 opacity-[0.03]" style="background-image: radial-gradient(#FF6F61 1px, transparent 1px); background-size: 10px 10px;"></div>
            
            <div class="relative z-10 flex flex-col gap-6">
                
                {{-- NEW: Breadcrumbs (Pill Container) --}}
                <div class="flex">
                    <nav class="flex px-4 py-2 text-gray-700 border border-gray-200 rounded-full bg-white/80 backdrop-blur-sm shadow-sm" aria-label="Breadcrumb">
                        <ol class="inline-flex items-center space-x-1 md:space-x-2 text-xs font-bold">
                            <li class="inline-flex items-center">
                                <a href="{{ route('admin.dashboard') }}" class="inline-flex items-center text-gray-400 hover:text-coral-600 transition-colors">
                                    🏠
                                </a>
                            </li>
                            <li>
                                <div class="flex items-center">
                                    <svg class="w-3 h-3 text-gray-300 mx-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path></svg>
                                    <a href="#" class="text-gray-500 hover:text-coral-600 transition-colors">Admin</a>
                                </div>
                            </li>
                            <li aria-current="page">
                                <div class="flex items-center">
                                    <svg class="w-3 h-3 text-gray-300 mx-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path></svg>
                                    <span class="text-coral-600 font-extrabold bg-coral-50 px-2 py-0.5 rounded-full">Manajemen User</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                {{-- Header Content --}}
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="flex items-center gap-3">
                        {{-- Icon diganti Emoji dengan style pastel blue --}}
                        <div class="w-12 h-12 bg-pastel-blue-50 rounded-field flex items-center justify-center border border-pastel-blue-100 shadow-sm text-2xl">
                            👥
                        </div>
                        <div>
                            <h2 class="text-2xl font-extrabold text-gray-900 tracking-tight">
                                Manajemen User
                            </h2>
                            <p class="text-sm text-gray-500 font-medium mt-0.5">
                                Kelola hak akses dan peran pengguna sistem.
                            </p>
                        </div>
                    </div>
                    
                    <div class="flex items-center gap-3">
                        <div class="px-4 py-2 bg-white border border-gray-200 rounded-field shadow-sm flex items-center gap-2 group hover:border-pastel-lime-400 transition-colors">
                            <span class="flex h-2 w-2 relative">
                                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-pastel-lime-400 opacity-75"></span>
                                <span class="relative inline-flex rounded-full h-2 w-2 bg-pastel-lime-500"></span>
                            </span>
                            <span class="text-sm font-bold text-gray-700 group-hover:text-gray-900">{{ $users->total() }} Akun Aktif</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50 min-h-screen">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {{-- Success Alert (Coral Theme) --}}
            @if (session('success'))
                <div class="mb-8 bg-emerald-50 border border-emerald-100 rounded-box p-4 flex items-center gap-3 animate-fade-in-down shadow-sm">
                    <div class="bg-emerald-100 p-1.5 rounded-full text-emerald-600 text-lg">
                        ✅
                    </div>
                    <p class="text-sm font-bold text-emerald-800">{{ session('success') }}</p>
                    <button onclick="this.parentElement.remove()" class="ml-auto text-emerald-400 hover:text-emerald-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                </div>
            @endif

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {{-- LEFT: User List & Search (2 Kolom) --}}
                <div class="lg:col-span-2 space-y-6">
                    
                    {{-- Search Bar --}}
                    <div class="bg-white p-2 rounded-box shadow-sm border border-gray-100 flex items-center gap-2 relative z-20 transition-all focus-within:ring-2 focus-within:ring-coral-200 focus-within:border-coral-300">
                        <div class="pl-3 text-gray-400">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                        </div>
                        <input type="text" 
                               id="liveSearch"
                               placeholder="Cari nama atau email user..." 
                               class="w-full border-none focus:ring-0 text-sm font-medium text-gray-700 placeholder-gray-400 h-10 bg-transparent">
                    </div>

                    {{-- Users List Container --}}
                    <div class="space-y-4" id="userListContainer">
                        @php
                            // Update: Menggunakan palet Pastel kita
                            $colors = [
                                ['bg' => 'bg-pastel-blue-100', 'text' => 'text-pastel-blue-700'],
                                ['bg' => 'bg-pastel-lime-100', 'text' => 'text-pastel-lime-700'],
                                ['bg' => 'bg-pastel-orange-100', 'text' => 'text-pastel-orange-700'],
                                ['bg' => 'bg-pastel-pink-100', 'text' => 'text-pastel-pink-700'],
                                ['bg' => 'bg-coral-100', 'text' => 'text-coral-700'],
                            ];
                        @endphp

                        @foreach ($users as $user)
                            @php
                                $isMe = Auth::id() === $user->id;
                                $colorIndex = abs(crc32($user->id)) % count($colors);
                                $color = $colors[$colorIndex];
                            @endphp

                            {{-- User Card Item --}}
                            <div class="user-card bg-white rounded-box p-5 border border-gray-100 shadow-sm hover:shadow-xl hover:border-coral-200 transition-all duration-300"
                                 data-name="{{ strtolower($user->name) }}" 
                                 data-email="{{ strtolower($user->email) }}">
                                
                                <form action="{{ route('admin.users.update', $user->id) }}" method="POST">
                                    @csrf
                                    @method('PUT')

                                    <div class="flex flex-col sm:flex-row sm:items-center gap-5">
                                        
                                        {{-- Avatar --}}
                                        <div class="flex items-center gap-4 flex-1 min-w-0">
                                            <div class="relative shrink-0">
                                                @if ($user->profile_photo_path)
                                                    <img class="w-14 h-14 rounded-field object-cover ring-4 ring-gray-50 shadow-sm" src="{{ asset('storage/' . $user->profile_photo_path) }}" alt="{{ $user->name }}">
                                                @else
                                                    <div class="w-14 h-14 rounded-field {{ $color['bg'] }} {{ $color['text'] }} flex items-center justify-center text-xl font-bold ring-4 ring-gray-50 shadow-sm">
                                                        {{ strtoupper(substr($user->name, 0, 1)) }}
                                                    </div>
                                                @endif
                                                
                                                {{-- Role Dot --}}
                                                <div class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-white flex items-center justify-center {{ $user->role === 'admin' ? 'bg-coral-500' : 'bg-pastel-blue-500' }}"></div>
                                            </div>

                                            <div class="min-w-0">
                                                <div class="flex items-center gap-2">
                                                    <h3 class="font-extrabold text-gray-900 text-base truncate">{{ $user->name }}</h3>
                                                    @if($isMe)
                                                        <span class="bg-gray-100 text-gray-500 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Anda</span>
                                                    @endif
                                                </div>
                                                <p class="text-sm text-gray-500 truncate font-medium">{{ $user->email }}</p>
                                                <div class="flex items-center gap-1 mt-1">
                                                    <span class="text-[10px] text-gray-400">📅 Joined {{ $user->created_at->format('d M Y') }}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {{-- Role Dropdown & Save --}}
                                        <div class="flex items-center gap-3 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                                            
                                            @if (!$isMe)
                                                {{-- Custom Dropdown Alpine --}}
                                                <div x-data="{ 
                                                        open: false, 
                                                        role: '{{ $user->role }}',
                                                        label: '{{ ucfirst($user->role) }}'
                                                     }" 
                                                     class="relative w-full sm:w-36">
                                                    
                                                    <input type="hidden" name="role" :value="role">

                                                    <button type="button" @click="open = !open" @click.away="open = false"
                                                            class="w-full flex items-center justify-between px-3 py-2 bg-gray-50 hover:bg-white border border-gray-200 rounded-field text-sm font-bold text-gray-700 transition-all focus:ring-2 focus:ring-coral-400/50 group">
                                                        <span x-text="label" class="capitalize"></span>
                                                        <svg class="w-4 h-4 text-gray-400 transition-transform duration-200 group-hover:text-coral-500" :class="{'rotate-180': open}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                                                    </button>

                                                    <div x-show="open" style="display: none;" 
                                                         x-transition.opacity.duration.200ms
                                                         class="absolute z-30 w-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 py-1 overflow-hidden">
                                                        <button type="button" @click="role = 'user'; label = 'User'; open = false" class="w-full text-left px-4 py-2 text-sm hover:bg-pastel-blue-50 hover:text-pastel-blue-700 flex items-center gap-2 font-medium">
                                                            <span class="w-2 h-2 rounded-full bg-pastel-blue-500"></span> User
                                                        </button>
                                                        <button type="button" @click="role = 'admin'; label = 'Admin'; open = false" class="w-full text-left px-4 py-2 text-sm hover:bg-coral-50 hover:text-coral-700 flex items-center gap-2 font-medium">
                                                            <span class="w-2 h-2 rounded-full bg-coral-500"></span> Admin
                                                        </button>
                                                    </div>
                                                </div>

                                                {{-- Save Button (Coral) --}}
                                                <button type="submit" class="p-2.5 bg-coral-600 hover:bg-coral-700 text-white rounded-field shadow-lg shadow-coral-500/30 transition-all transform hover:scale-105 active:scale-95" title="Simpan Perubahan">
                                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                                                </button>
                                            @else
                                                {{-- Read Only State --}}
                                                <div class="px-4 py-2 bg-gray-100 border border-gray-200 rounded-field text-gray-500 text-xs font-bold uppercase tracking-wide w-full sm:w-auto text-center select-none flex items-center justify-center gap-2">
                                                    🔒 Terkunci
                                                </div>
                                            @endif

                                        </div>

                                    </div>
                                </form>
                            </div>
                        @endforeach

                        {{-- Empty State Search --}}
                        <div id="noResults" class="hidden p-12 text-center bg-white rounded-box border-2 border-dashed border-gray-200">
                            <div class="text-4xl mb-3 grayscale opacity-50">
                                🕵️‍♀️
                            </div>
                            <p class="text-gray-500 font-bold">User tidak ditemukan.</p>
                        </div>
                    </div>

                    {{-- Pagination --}}
                    <div class="pt-4" id="paginationContainer">
                        {{ $users->links() }}
                    </div>
                </div>

                {{-- RIGHT: Sidebar Stats & Guide --}}
                <div class="lg:col-span-1 space-y-6">
                    
                    {{-- Stats Widget --}}
                    <div class="bg-white rounded-box p-6 shadow-sm border border-gray-100">
                        <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Ringkasan Role</h3>
                        <div class="space-y-3">
                            <div class="flex items-center justify-between p-4 rounded-field bg-coral-50 border border-coral-100 transition-transform hover:scale-[1.02] cursor-default">
                                <div class="flex items-center gap-3">
                                    <div class="text-2xl">🦁</div>
                                    <span class="font-bold text-coral-900 text-sm">Admin</span>
                                </div>
                                <span class="text-xl font-black text-coral-700">{{ $admin_count ?? '-' }}</span>
                            </div>
                            
                            <div class="flex items-center justify-between p-4 rounded-field bg-pastel-blue-50 border border-pastel-blue-100 transition-transform hover:scale-[1.02] cursor-default">
                                <div class="flex items-center gap-3">
                                    <div class="text-2xl">👤</div>
                                    <span class="font-bold text-pastel-blue-900 text-sm">User</span>
                                </div>
                                <span class="text-xl font-black text-pastel-blue-700">{{ $user_count ?? '-' }}</span>
                            </div>
                        </div>
                    </div>

                    {{-- Guide Card (Dark Theme) --}}
                    <div class="bg-gray-900 rounded-box p-6 text-white relative overflow-hidden shadow-xl shadow-gray-900/10">
                        <div class="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-gray-800 rounded-full opacity-50 blur-2xl"></div>
                        <div class="relative z-10">
                            <div class="flex items-center gap-2 mb-3 text-coral-400">
                                <span class="text-lg">🛡️</span>
                                <h3 class="font-bold text-sm uppercase tracking-wide">Info Keamanan</h3>
                            </div>
                            <p class="text-sm text-gray-400 leading-relaxed font-medium">
                                Peran <strong class="text-white">Admin</strong> memiliki akses penuh ke dashboard manajemen. Pastikan hanya memberikan akses ini kepada tim internal yang terpercaya.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </div>

    {{-- Live Search Script --}}
    <script>
        document.getElementById('liveSearch').addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.user-card');
            let hasVisible = false;

            cards.forEach(card => {
                const name = card.getAttribute('data-name');
                const email = card.getAttribute('data-email');
                
                if (name.includes(searchTerm) || email.includes(searchTerm)) {
                    card.style.display = 'block';
                    hasVisible = true;
                } else {
                    card.style.display = 'none';
                }
            });

            // Toggle Empty State & Pagination
            document.getElementById('noResults').style.display = hasVisible ? 'none' : 'block';
            const pagination = document.getElementById('paginationContainer');
            if(pagination) {
                pagination.style.display = searchTerm.length > 0 ? 'none' : 'block';
            }
        });
    </script>
</x-app-layout>
