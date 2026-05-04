<x-app-layout>
    {{-- HEADER FORUM (Neo-Brutalism Sticky) --}}
    <x-slot name="header">
        <div class="fixed top-20 left-0 right-0 z-40 bg-white border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_5px_0px_#FFD166]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex flex-col md:flex-row items-center justify-between gap-4">
                    {{-- Title --}}
                    <div class="flex items-center gap-3 w-full md:w-auto">
                        <div class="w-12 h-12 bg-[#EF476F] border-[3px] border-[#1A1A2E] rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_#1A1A2E] text-2xl rotate-[-3deg]">
                            💬
                        </div>
                        <div>
                            <h2 class="text-2xl font-black text-[#1A1A2E] tracking-tighter uppercase leading-none">Forum</h2>
                            <p class="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Community Hub</p>
                        </div>
                    </div>

                    {{-- Search Bar --}}
                    <div class="relative w-full md:w-80 group">
                        <input type="text" placeholder="Cari diskusi..." 
                               class="w-full pl-10 pr-4 py-3 bg-[#FFF8F0] border-[3px] border-[#1A1A2E] rounded-xl text-xs font-black uppercase tracking-tight focus:ring-0 focus:shadow-[4px_4px_0px_#118AB2] transition-all">
                        <div class="absolute inset-y-0 left-3 flex items-center">
                            <span class="text-lg">🔍</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </x-slot>

    {{-- MAIN CONTENT AREA --}}
    <div class="relative min-h-[100svh] bg-[#FFF8F0] font-sans overflow-x-hidden pt-44 lg:pt-48 pb-20">
        
        {{-- DECORATIVE BACKGROUND BITS --}}
        <div class="fixed inset-0 pointer-events-none opacity-[0.05] z-0">
            <div class="absolute inset-0" style="background-image: m-radial-gradient(#1A1A2E 1.5px, transparent 1.5px); background-size: 30px 30px;"></div>
        </div>

        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            <div class="flex flex-col lg:flex-row gap-12">
                
                {{-- LEFT COLUMN: FEED --}}
                <div class="flex-1 min-w-0 space-y-12">
                    
                    {{-- 1. STORIES (Sticker Album Style) --}}
                    <div class="relative bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-6 shadow-[10px_10px_0px_#118AB2]">
                        <div class="absolute -top-4 right-10 bg-[#FFD166] border-2 border-[#1A1A2E] px-3 py-1 rotate-2 shadow-sm font-black text-[9px] uppercase">Live Update</div>
                        
                        <div class="flex items-center space-x-5 overflow-x-auto scrollbar-hide pb-2">
                            {{-- Add Story --}}
                            <div class="flex-shrink-0 group cursor-pointer">
                                <div class="w-16 h-16 rounded-[1.5rem] border-[3px] border-dashed border-gray-300 flex items-center justify-center group-hover:border-[#EF476F] transition-all bg-[#FAFAFA]">
                                    <span class="text-2xl">➕</span>
                                </div>
                                <p class="text-[9px] font-black text-center mt-2 uppercase">Cerita</p>
                            </div>

                            @foreach($posts->take(8) as $story)
                            <div class="flex-shrink-0 group cursor-pointer">
                                <div class="relative p-1 border-[3px] border-[#1A1A2E] rounded-[1.5rem] bg-white group-hover:rotate-3 transition-transform">
                                    <div class="w-14 h-14 rounded-[1.2rem] overflow-hidden">
                                        <img src="{{ $story->user->profile_photo_url }}" class="w-full h-full object-cover">
                                    </div>
                                </div>
                                <p class="text-[9px] font-black text-center mt-2 uppercase truncate w-16">{{ explode(' ', $story->user->name)[0] }}</p>
                            </div>
                            @endforeach
                        </div>
                    </div>

                    {{-- 2. CREATE POST (The Action Sticker) --}}
                    <div class="relative bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-8 shadow-[10px_10px_0px_#EF476F]">
                        <div class="absolute -top-5 left-10 w-24 h-10 bg-[#118AB2] border-[3px] border-[#1A1A2E] rotate-[-2deg] flex items-center justify-center shadow-sm">
                            <span class="text-[10px] font-black text-white uppercase">Share!</span>
                        </div>

                        <div class="flex gap-4">
                            <img class="w-14 h-14 rounded-2xl border-[3px] border-[#1A1A2E] shadow-[3px_3px_0_#E5E7EB]" src="{{ Auth::user()->profile_photo_url }}">
                            <a href="{{ route('community.create') }}" class="flex-1">
                                <div class="w-full h-14 bg-[#FFF8F0] border-[3px] border-dashed border-gray-200 rounded-2xl px-6 flex items-center text-gray-400 text-xs font-black uppercase hover:border-[#EF476F] hover:text-[#EF476F] transition-all">
                                    Lagi mikirin apa, {{ explode(' ', Auth::user()->name)[0] }}?
                                </div>
                            </a>
                        </div>
                    </div>

                    {{-- 3. POST FEED (Journal Entries) --}}
                    <div class="space-y-16">
                        @forelse ($posts as $post)
                        <article class="relative bg-white border-[5px] border-[#1A1A2E] rounded-[3rem] shadow-[12px_12px_0px_#1A1A2E] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none">


                            {{-- Post Header --}}
                            <div class="p-8 pb-4 flex items-center justify-between">
                                <div class="flex items-center gap-4">
                                    <div class="w-14 h-14 rounded-2xl border-[3px] border-[#1A1A2E] bg-[#FFD166] overflow-hidden shadow-[3px_3px_0_#1A1A2E]">
                                        <img src="{{ $post->user->profile_photo_url }}" class="w-full h-full object-cover">
                                    </div>
                                    <div>
                                        <h4 class="font-black text-xl text-[#1A1A2E] uppercase tracking-tighter">{{ $post->user->name }}</h4>
                                        <p class="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">{{ $post->created_at->diffForHumans(null, true) }} • Public</p>
                                    </div>
                                </div>

                                {{-- Alpine Dropdown (Logic Safe) --}}
                                <div x-data="{ open: false }" @click.away="open = false" class="relative">
                                    <button @click="open = !open" class="w-10 h-10 rounded-xl border-[3px] border-[#1A1A2E] flex items-center justify-center hover:bg-[#FFF8F0]">
                                        <span class="text-xl">⋮</span>
                                    </button>
                                    <div x-show="open" style="display: none;" class="absolute right-0 mt-3 w-48 bg-white border-[4px] border-[#1A1A2E] rounded-2xl shadow-[8px_8px_0px_#1A1A2E] z-50 py-2">
                                        @if ($post->user_id === Auth::id())
                                            <a href="{{ route('community.edit', $post) }}" class="block px-4 py-3 text-[10px] font-black uppercase hover:bg-[#FFF8F0]">✏️ Edit</a>
                                            <button @click="if(confirm('Hapus?')) document.getElementById('del-{{$post->id}}').submit()" class="w-full text-left px-4 py-3 text-[10px] font-black uppercase text-red-600 hover:bg-red-50">🗑️ Hapus</button>
                                            <form id="del-{{$post->id}}" action="{{ route('community.destroy', $post) }}" method="POST" class="hidden">@csrf @method('DELETE')</form>
                                        @else
                                            <button class="px-4 py-3 text-[10px] font-black uppercase hover:bg-[#FFF8F0]">🚩 Report</button>
                                        @endif
                                    </div>
                                </div>
                            </div>

                            {{-- Post Content --}}
                            <div class="px-8 pb-6">
                                <a href="{{ route('community.show', $post) }}" class="block space-y-6">
                                    <p class="text-[#1A1A2E] text-base font-bold leading-relaxed whitespace-pre-line">
                                        {{ Str::limit($post->content ?? $post->body, 280) }}
                                    </p>
                                    @if($post->image)
                                    <div class="rounded-[2.5rem] border-[4px] border-[#1A1A2E] overflow-hidden shadow-[8px_8px_0px_#06D6A0]">
                                        <img src="{{ asset('storage/' . $post->image) }}" class="w-full object-cover max-h-[450px]">
                                    </div>
                                    @endif
                                </a>
                            </div>

                            {{-- Interactions --}}
                            <div class="px-8 py-5 border-t-[4px] border-dashed border-gray-100 flex items-center justify-between bg-[#FAFAFA]">
                                <div class="flex items-center gap-2">
                                    <span class="w-8 h-8 rounded-full border-2 border-[#1A1A2E] bg-[#EF476F] flex items-center justify-center text-xs">👍</span>
                                    <span class="text-[10px] font-black uppercase tracking-widest">24 Suka</span>
                                </div>
                                <span class="text-[10px] font-black uppercase text-gray-400">{{ $post->replies->count() }} Komentar</span>
                            </div>

                            {{-- Action Grid (Responsive Friendly) --}}
                            <div class="grid grid-cols-3 border-t-[4px] border-[#1A1A2E]">
                                <button class="py-5 border-r-[4px] border-[#1A1A2E] hover:bg-[#FFF5F4] transition-colors flex flex-col sm:flex-row items-center justify-center gap-2">
                                    <span class="text-xl">👍</span> <span class="text-[9px] font-black uppercase">Suka</span>
                                </button>
                                <a href="{{ route('community.show', $post) }}" class="py-5 border-r-[4px] border-[#1A1A2E] hover:bg-[#F0F9FF] transition-colors flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
                                    <span class="text-xl">💬</span> <span class="text-[9px] font-black uppercase">Komen</span>
                                </a>
                                <button class="py-5 hover:bg-[#F0FFF4] transition-colors flex flex-col sm:flex-row items-center justify-center gap-2">
                                    <span class="text-xl">📤</span> <span class="text-[9px] font-black uppercase">Share</span>
                                </button>
                            </div>
                        </article>
                        @empty
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[3rem] p-20 text-center shadow-[10px_10px_0_#FFD166]">
                            <span class="text-8xl block mb-6">🏝️</span>
                            <h3 class="text-3xl font-black uppercase tracking-tighter">Sunyi Sekali...</h3>
                            <a href="{{ route('community.create') }}" class="mt-8 inline-block px-10 py-5 bg-[#1A1A2E] text-white font-black uppercase rounded-2xl shadow-[6px_6px_0_#EF476F] active:translate-y-1 transition-all">Mulai Diskusi 🚀</a>
                        </div>
                        @endforelse
                    </div>

                    {{-- Pagination --}}
                    @if($posts->hasPages())
                    <div class="flex justify-center py-10">
                        <div class="p-3 bg-white border-[4px] border-[#1A1A2E] rounded-2xl shadow-[6px_6px_0px_#118AB2]">
                            {{ $posts->links() }}
                        </div>
                    </div>
                    @endif
                </div>

                {{-- RIGHT SIDEBAR (Desktop) --}}
                <div class="hidden lg:block w-80 shrink-0">
                    <div class="sticky top-48 space-y-12">
                        
                        {{-- Identity Card (Polaroid Style) --}}
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-8 shadow-[12px_12px_0px_#EF476F] rotate-[-1deg] text-center">
                            {{-- Tape --}}
                            <div class="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-[#FFD166] border-2 border-[#1A1A2E] rotate-2 shadow-sm"></div>
                            
                            <img class="w-24 h-24 rounded-3xl border-[5px] border-white shadow-[5px_5px_0_#1A1A2E] mx-auto object-cover" src="{{ Auth::user()->profile_photo_url }}">
                            <h3 class="mt-6 font-black text-2xl uppercase tracking-tighter truncate">{{ Auth::user()->name }}</h3>
                            
                            <div class="grid grid-cols-3 gap-2 mt-8 pt-8 border-t-2 border-dashed border-gray-100">
                                <div><span class="block font-black text-lg">{{ Auth::user()->posts()->count() }}</span><span class="text-[8px] font-black uppercase text-gray-400">Post</span></div>
                                <div><span class="block font-black text-lg">124</span><span class="text-[8px] font-black uppercase text-gray-400">Fan</span></div>
                                <div><span class="block font-black text-lg">85</span><span class="text-[8px] font-black uppercase text-gray-400">Squad</span></div>
                            </div>
                        </div>

                        {{-- Trending Sticker --}}
                        <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-8 shadow-[10px_10px_0px_#FFD166]">
                            <h3 class="font-black uppercase tracking-[0.2em] text-xs border-b-4 border-[#FFD166] pb-2 w-max mb-6">Trending 🔥</h3>
                            <div class="flex flex-wrap gap-2">
                                @foreach(['#Adopsi', '#Rescue', '#Tips'] as $tag)
                                <a href="#" class="px-3 py-2 bg-[#FFF8F0] border-2 border-[#1A1A2E] rounded-lg text-[10px] font-black uppercase hover:bg-[#118AB2] hover:text-white transition-all">{{ $tag }}</a>
                                @endforeach
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    </div>

    <style>
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        /* Fix for Pagination Blade template borders */
        .pagination { display: flex; gap: 0.5rem; }
    </style>
</x-app-layout>
