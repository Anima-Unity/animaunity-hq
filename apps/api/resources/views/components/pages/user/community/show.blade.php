<x-app-layout>
    {{-- 
      MAIN CONTAINER
      - min-h-[100svh]: Background penuh.
      - pt-44 lg:pt-52: Spasi buat double header (Navbar + Sub-header).
      - pb-48: Ruang agar tidak tertutup floating reply bar.
    --}}
    <div class="relative min-h-[100svh] font-sans overflow-x-hidden pt-44 lg:pt-52 pb-48" style="background-color: #FFF8F0;">
        
        {{-- ===================== DECORATIVE BACKGROUND ===================== --}}
        <div class="fixed inset-0 pointer-events-none select-none z-0">
            <div class="absolute inset-0 opacity-[0.06]" style="background-image: radial-gradient(#1A1A2E 1.2px, transparent 1.2px); background-size: 28px 28px;"></div>
        </div>

        {{-- 1. SUB-HEADER (Neo-Brutalism Sticky) --}}
        <div class="fixed top-20 left-0 right-0 z-40 bg-white border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_5px_0px_#FFD166] transition-all">
            <div class="max-w-4xl mx-auto px-6 lg:px-10">
                <div class="flex items-center gap-4">
                    {{-- Back Button --}}
                    <a href="{{ route('community.index') }}" 
                       class="group flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-2xl bg-white border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:bg-[#FFD166] active:translate-y-1 active:shadow-none transition-all">
                        <svg class="w-6 h-6 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7"></path></svg>
                    </a>
                    
                    <div class="flex-1 min-w-0">
                        <h2 class="font-black text-[#1A1A2E] text-lg sm:text-2xl uppercase tracking-tighter truncate leading-none">
                            {{ $post->title }}
                        </h2>
                        <div class="flex items-center gap-3 mt-1.5">
                            <span class="inline-flex items-center gap-1 text-[9px] font-black uppercase text-[#EF476F] bg-[#FFF5F4] px-2.5 py-1 rounded-lg border-2 border-[#EF476F]">
                                <svg class="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"></path></svg>
                                {{ $post->replies->count() }} Balasan
                            </span>
                            <span class="text-[9px] font-black uppercase text-gray-400 tracking-widest">By {{ explode(' ', $post->user->name)[0] }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 z-10">

            {{-- 2. ARTIKEL UTAMA --}}
            <article class="relative bg-white border-[4px] border-[#1A1A2E] rounded-3xl shadow-[8px_8px_0px_#FFD166] overflow-visible mb-14">
                
                {{-- Label Tape --}}
                <div class="absolute -top-[18px] left-1/2 -translate-x-1/2 z-20">
                    <div class="bg-[#118AB2] border-[3px] border-[#1A1A2E] shadow-[3px_3px_0px_#1A1A2E] px-6 h-9 flex items-center justify-center rotate-[-0.5deg]">
                        <span class="text-[10px] font-black text-white uppercase tracking-[0.35em]">Discussion</span>
                    </div>
                </div>
                
                {{-- Header Post --}}
                <div class="pt-8 px-6 sm:px-8 pb-5 border-b-[3px] border-dashed border-gray-200">
                    <div class="flex items-start justify-between gap-4">
                        <div class="flex items-center gap-4">
                            {{-- Avatar --}}
                            <div class="relative flex-shrink-0">
                                <div class="absolute inset-0 bg-[#EF476F] border-2 border-[#1A1A2E] rounded-2xl translate-x-1 translate-y-1"></div>
                                <div class="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-[3px] border-[#1A1A2E] bg-white overflow-hidden">
                                    <img class="w-full h-full object-cover" 
                                         src="{{ $post->user->profile_photo_url }}" 
                                         alt="{{ $post->user->name }}">
                                </div>
                            </div>
                            <div>
                                <h3 class="font-black text-[#1A1A2E] uppercase tracking-tight text-base sm:text-xl leading-none">{{ $post->user->name }}</h3>
                                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1.5">
                                    {{ $post->created_at->format('d M Y') }}
                                </p>
                            </div>
                        </div>

                        {{-- Action Menu --}}
                        @if ($post->user_id === Auth::id())
                            <div x-data="{ open: false }" class="relative flex-shrink-0">
                                <button @click="open = !open" @click.away="open = false" 
                                        class="w-10 h-10 flex items-center justify-center rounded-xl border-[3px] border-[#1A1A2E] bg-white shadow-[3px_3px_0_#E5E7EB] hover:bg-[#FFF8F0] active:translate-y-0.5 active:shadow-none transition-all">
                                    <span class="text-lg font-black">⋮</span>
                                </button>
                                <div x-show="open" x-cloak 
                                     class="absolute right-0 mt-2 w-44 bg-white border-[3px] border-[#1A1A2E] rounded-2xl shadow-[6px_6px_0px_#1A1A2E] z-50 overflow-hidden">
                                    <a href="{{ route('community.edit', $post) }}" class="flex items-center gap-2 px-4 py-3 text-[10px] font-black uppercase text-[#1A1A2E] hover:bg-[#FFF8F0] transition-colors">
                                        <span>✏️</span> Edit Postingan
                                    </a>
                                    <div class="border-t-2 border-dashed border-gray-100"></div>
                                    <button @click="$dispatch('open-confirm-modal', { actionUrl: '{{ route('community.destroy', $post) }}', actionMethod: 'DELETE', title: 'Hapus?', content: 'Postingan akan hilang.', confirmText: 'Hapus', confirmColor: 'red' })" 
                                            class="w-full flex items-center gap-2 px-4 py-3 text-[10px] font-black uppercase text-red-600 hover:bg-red-50 transition-colors">
                                        <span>🗑️</span> Hapus
                                    </button>
                                </div>
                            </div>
                        @endif
                    </div>
                </div>

                {{-- Isi Post --}}
                <div class="px-6 sm:px-8 py-7">
                    <div class="prose max-w-none text-[#1A1A2E] leading-relaxed whitespace-pre-line font-semibold text-sm sm:text-base lg:text-lg">
                        {{ $post->body }}
                    </div>
                </div>

                {{-- Footer Stats --}}
                <div class="px-6 sm:px-8 py-4 bg-[#FAFAFA] border-t-[3px] border-dashed border-gray-200 rounded-b-3xl flex items-center gap-6">
                    <div class="flex items-center gap-2">
                        <div class="w-7 h-7 rounded-lg bg-[#FFF8F0] border-2 border-[#1A1A2E] flex items-center justify-center text-sm">👁️</div>
                        <span class="text-[10px] font-black uppercase text-[#1A1A2E] tracking-wide">156 View</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <div class="w-7 h-7 rounded-lg bg-[#FFF8F0] border-2 border-[#1A1A2E] flex items-center justify-center text-sm">💬</div>
                        <span class="text-[10px] font-black uppercase text-[#1A1A2E] tracking-wide">{{ $post->replies->count() }} Reply</span>
                    </div>
                </div>
            </article>

            {{-- 3. THREAD SEPARATOR --}}
            <div class="relative py-10">
                <div class="absolute inset-0 flex items-center">
                    <div class="w-full border-t-[3px] border-dashed border-gray-200"></div>
                </div>
                <div class="relative flex justify-center">
                    <span class="bg-[#FFF8F0] px-5 py-2 border-[3px] border-[#1A1A2E] rounded-full text-[10px] font-black uppercase shadow-[4px_4px_0_#EF476F]">
                        💬 Diskusi ({{ $post->replies->count() }})
                    </span>
                </div>
            </div>

            {{-- 4. LIST BALASAN --}}
            <div class="space-y-8 relative">
                {{-- Connector Line --}}
                <div class="absolute top-8 bottom-8 left-[26px] w-[3px] border-l-[3px] border-dashed border-gray-200 hidden sm:block z-0"></div>

                @forelse ($post->replies as $reply)
                    <div class="relative z-10">
                        <div class="flex items-start gap-3 sm:gap-6 group">
                            
                            {{-- Avatar Reply (Desktop) --}}
                            <div class="flex-shrink-0 relative hidden sm:block w-[52px] h-[52px]">
                                <div class="absolute inset-0 bg-[#FFD166] border-2 border-[#1A1A2E] rounded-xl translate-x-1 translate-y-1"></div>
                                <div class="relative w-[52px] h-[52px] rounded-xl border-[3px] border-[#1A1A2E] bg-white overflow-hidden">
                                    <img class="w-full h-full object-cover" 
                                         src="{{ $reply->user->profile_photo_url }}" 
                                         alt="{{ $reply->user->name }}">
                                </div>
                            </div>

                            {{-- Card Reply --}}
                            <div class="flex-1 bg-white border-[3px] border-[#1A1A2E] rounded-2xl overflow-hidden shadow-[5px_5px_0px_#118AB2] transition-all duration-200 hover:shadow-[7px_7px_0px_#118AB2] hover:-translate-y-0.5">
                                
                                {{-- Reply Header --}}
                                <div class="flex justify-between items-center px-5 py-3.5 bg-[#FAFAFA] border-b-[2px] border-dashed border-gray-200">
                                    <div class="flex items-center gap-3">
                                        {{-- Mobile Avatar --}}
                                        <div class="sm:hidden w-9 h-9 rounded-xl border-2 border-[#1A1A2E] overflow-hidden flex-shrink-0">
                                            <img src="{{ $reply->user->profile_photo_url }}" 
                                                 class="w-full h-full object-cover"
                                                 alt="{{ $reply->user->name }}">
                                        </div>
                                        <div>
                                            <h5 class="font-black text-[#1A1A2E] uppercase text-xs tracking-tight leading-none">{{ $reply->user->name }}</h5>
                                            <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5 block">{{ $reply->created_at->diffForHumans() }}</span>
                                        </div>
                                    </div>
                                    
                                    @if ($reply->user_id === Auth::id())
                                        <div x-data="{ rOpen: false }" class="relative">
                                            <button @click="rOpen = !rOpen" @click.away="rOpen = false" 
                                                    class="w-8 h-8 flex items-center justify-center rounded-lg border-2 border-gray-200 text-gray-400 hover:border-[#1A1A2E] hover:text-[#1A1A2E] transition-colors">
                                                <span class="text-base leading-none">⋮</span>
                                            </button>
                                            <div x-show="rOpen" x-cloak 
                                                 class="absolute right-0 mt-2 w-36 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0px_#1A1A2E] z-50 overflow-hidden">
                                                <button class="w-full text-left px-3 py-2.5 text-[9px] font-black uppercase text-gray-600 hover:bg-[#FFF8F0] transition-colors">
                                                    ✏️ Edit
                                                </button>
                                                <div class="border-t border-dashed border-gray-100"></div>
                                                <button @click="$dispatch('open-confirm-modal', { actionUrl: '{{ route('replies.destroy', $reply) }}', actionMethod: 'DELETE', title: 'Hapus?', content: 'Gabisa balik lho!', confirmText: 'Hapus', confirmColor: 'red' })" 
                                                        class="w-full text-left px-3 py-2.5 text-[9px] font-black uppercase text-red-600 hover:bg-red-50 transition-colors">
                                                    🗑️ Hapus
                                                </button>
                                            </div>
                                        </div>
                                    @endif
                                </div>

                                {{-- Reply Body --}}
                                <div class="px-5 py-4">
                                    <p class="text-[#1A1A2E] text-sm font-semibold leading-relaxed">{{ $reply->body }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                @empty
                    <div class="text-center py-16 bg-white border-[3px] border-dashed border-gray-200 rounded-3xl">
                        <span class="text-5xl block mb-3">💭</span>
                        <h3 class="text-base font-black uppercase text-[#1A1A2E] tracking-tight">Belum ada balasan</h3>
                        <p class="text-xs font-bold text-gray-400 uppercase mt-1">Jadilah yang pertama!</p>
                    </div>
                @endforelse
            </div>
        </div>

        {{-- 5. FLOATING INPUT --}}
        <div class="fixed bottom-0 left-0 right-0 z-40" x-data="{ replyBody: '', showError: false }">
            <div class="absolute inset-0 bg-gradient-to-t from-[#FFF8F0] via-[#FFF8F0]/90 to-transparent -top-16 pointer-events-none"></div>
            
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 pb-8">
                <div x-show="showError" x-cloak x-transition 
                     class="mb-2 text-center text-[10px] font-black uppercase text-[#EF476F] bg-[#FFF5F4] border-2 border-[#EF476F] rounded-xl py-2 px-4">
                    Balasan terlalu pendek!
                </div>
                <form method="POST" action="{{ route('community.replies.store', $post) }}" 
                      class="relative bg-white border-[4px] border-[#1A1A2E] rounded-[2rem] shadow-[8px_8px_0px_#EF476F] p-2 flex items-end gap-3"
                      @submit.prevent="if(replyBody.trim().length < 3) { showError = true; setTimeout(() => showError = false, 3000); } else { $el.submit(); }">
                    @csrf
                    {{-- Avatar Input (Desktop) --}}
                    <div class="hidden sm:flex pl-3 pb-2 flex-shrink-0">
                        <div class="w-11 h-11 rounded-xl border-[3px] border-[#1A1A2E] overflow-hidden bg-[#06D6A0]">
                            <img src="{{ auth()->user()->profile_photo_url }}" class="w-full h-full object-cover">
                        </div>
                    </div>
                    <div class="flex-1 min-w-0">
                        <textarea name="body" x-model="replyBody" rows="1" 
                                  class="block w-full border-0 bg-transparent focus:ring-0 px-2 py-3 text-[#1A1A2E] font-semibold placeholder:text-gray-300 text-sm resize-none max-h-36 overflow-y-auto" 
                                  placeholder="Tulis balasan cerdasmu..." 
                                  oninput="this.style.height = ''; this.style.height = this.scrollHeight + 'px'"></textarea>
                    </div>
                    <button type="submit" 
                            :class="replyBody.trim().length >= 3 ? 'bg-[#EF476F] text-white shadow-[3px_3px_0_#1A1A2E]' : 'bg-gray-100 text-gray-300 cursor-not-allowed'" 
                            class="mb-2 mr-1 p-3 rounded-xl border-[3px] border-[#1A1A2E] flex-shrink-0 transition-all active:translate-y-0.5 active:shadow-none">
                        <svg class="w-5 h-5 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                        </svg>
                    </button>
                </form>
            </div>
        </div>

    </div>
</x-app-layout>
