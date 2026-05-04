<x-guest-layout>
    
    {{-- Progress Bar Indicator (Neo-Brutalism Style) --}}
    <div class="fixed top-0 left-0 h-2 bg-[#06D6A0] border-b-[2px] border-[#1A1A2E] z-50 transition-all duration-150" id="progress-bar" style="width: 0%"></div>

    <div class="min-h-screen font-sans overflow-x-hidden pb-24" style="background-color: #FFF8F0;">
        
        {{-- Decorative Dot Grid Background --}}
        <div class="fixed inset-0 pointer-events-none select-none z-0 opacity-[0.08]" 
             style="background-image: radial-gradient(#1A1A2E 1.5px, transparent 1.5px); background-size: 30px 30px;">
        </div>
        
        {{-- 1. STICKY NAVIGATION (Physical Bar) --}}
        <div class="sticky top-0 z-40 bg-white border-b-[5px] border-[#1A1A2E] shadow-[0_5px_0px_#FFD166] transition-all duration-300" id="navbar">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between h-16 sm:h-20">
                    
                    {{-- Back Button --}}
                    <a href="{{ route('articles.index') }}" 
                       class="group inline-flex items-center gap-3 px-4 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest hover:bg-[#FFD166] active:translate-y-1 active:shadow-none transition-all">
                        <span class="text-base group-hover:-translate-x-1 transition-transform">👈</span>
                        <span class="hidden sm:inline">Kembali</span>
                    </a>
                    
                    {{-- Share Buttons --}}
                    <div class="flex items-center gap-3">
                        <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest hidden sm:block mr-2">Share:</span>
                        
                        {{-- Copy Link --}}
                        <button onclick="copyLink()" class="w-10 h-10 sm:w-12 sm:h-12 bg-[#F0F9FF] border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-lg shadow-[3px_3px_0_#118AB2] hover:bg-[#118AB2] hover:text-white active:translate-y-1 active:shadow-none transition-all" title="Copy Link">
                            🔗
                        </button>
                        
                        {{-- WhatsApp --}}
                        <a href="https://wa.me/?text={{ urlencode($article->title . ' ' . route('articles.show', $article->slug)) }}" target="_blank" 
                           class="w-10 h-10 sm:w-12 sm:h-12 bg-[#F0FFF4] border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-lg shadow-[3px_3px_0_#06D6A0] hover:bg-[#06D6A0] hover:text-white active:translate-y-1 active:shadow-none transition-all" title="Share ke WA">
                            💬
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 z-10">
            
            {{-- 2. HEADER ARTICLE (Editorial Poster) --}}
            <header class="text-center mb-12 sm:mb-16">
                
                {{-- Tags & Time (Sticker) --}}
                <div class="inline-flex items-center gap-3 px-5 py-2 bg-[#EF476F] border-[3px] border-[#1A1A2E] rounded-lg shadow-[4px_4px_0_#1A1A2E] rotate-[-2deg] mb-8">
                    <span class="text-white text-[10px] font-black uppercase tracking-widest">
                        📰 Info
                    </span>
                    <span class="w-1.5 h-1.5 bg-[#1A1A2E] rounded-full"></span>
                    <span class="text-[#FFD166] text-[10px] font-black uppercase tracking-widest">
                        ⏱️ {{ ceil(str_word_count(strip_tags($article->content)) / 200) }} Min Read
                    </span>
                </div>

                {{-- Title --}}
                <h1 class="text-4xl sm:text-5xl md:text-6xl font-black text-[#1A1A2E] uppercase tracking-tighter leading-[1.1] mb-10 max-w-3xl mx-auto">
                    {{ $article->title }}
                </h1>

                {{-- Author Box (Tactile Card) --}}
                <div class="inline-flex items-center gap-4 p-3 pr-6 bg-white border-[4px] border-[#1A1A2E] rounded-2xl shadow-[6px_6px_0_#118AB2] rotate-[1deg]">
                    <div class="w-12 h-12 rounded-xl bg-[#FFD166] border-[3px] border-[#1A1A2E] flex items-center justify-center text-[#1A1A2E] font-black text-xl shadow-[2px_2px_0_#1A1A2E]">
                        {{ substr($article->user->name, 0, 1) }}
                    </div>
                    <div class="text-left">
                        <p class="text-sm font-black text-[#1A1A2E] uppercase tracking-tight leading-none mb-1">{{ $article->user->name }}</p>
                        <p class="text-[9px] font-black text-gray-400 uppercase tracking-widest">{{ $article->published_at->format('d F Y') }}</p>
                    </div>
                </div>
            </header>

            {{-- 3. FEATURED IMAGE (Neo-Brutalism Frame) --}}
            <div class="mb-16 relative">
                {{-- Tape Deco --}}
                <div class="absolute -top-4 -left-4 w-20 h-8 bg-[#118AB2]/90 border-[2px] border-[#1A1A2E] rotate-[-10deg] z-20"></div>
                <div class="absolute -bottom-4 -right-4 w-24 h-8 bg-[#FFD166]/90 border-[2px] border-[#1A1A2E] rotate-[-5deg] z-20"></div>

                <div class="relative aspect-video rounded-[2rem] border-[5px] sm:border-[6px] border-[#1A1A2E] bg-[#1A1A2E] overflow-hidden shadow-[12px_12px_0_#EF476F]">
                    <img src="{{ $article->featured_image_url }}" 
                         alt="{{ $article->title }}" 
                         class="w-full h-full object-cover filter grayscale-[0.2] hover:grayscale-0 transition-all duration-500">
                </div>
                
                {{-- Caption --}}
                <p class="text-center text-[10px] font-black text-[#1A1A2E] mt-6 uppercase tracking-widest">
                    📸 Ilustrasi oleh Anima Unity
                </p>
            </div>

            {{-- 4. ARTICLE CONTENT (Modifikasi class Prose biar nyambung sama Neo-Brutalism) --}}
            <div class="bg-white border-[5px] sm:border-[6px] border-[#1A1A2E] rounded-[2.5rem] p-6 sm:p-10 md:p-16 shadow-[15px_15px_0_#1A1A2E] mb-16 relative">
                
                {{-- Pin Deco --}}
                <div class="absolute top-6 right-6 text-3xl hidden sm:block">📌</div>

                <article class="prose prose-lg md:prose-xl max-w-none text-[#1A1A2E]
                    prose-headings:font-black prose-headings:text-[#1A1A2E] prose-headings:uppercase prose-headings:tracking-tighter
                    prose-p:font-bold prose-p:text-[#1A1A2E] prose-p:leading-relaxed
                    prose-a:text-[#EF476F] prose-a:font-black prose-a:underline prose-a:decoration-[3px] hover:prose-a:text-[#1A1A2E] hover:prose-a:bg-[#FFD166]
                    prose-blockquote:border-l-[6px] prose-blockquote:border-[#1A1A2E] prose-blockquote:bg-[#FFD166] prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-2xl prose-blockquote:not-italic prose-blockquote:font-black prose-blockquote:shadow-[4px_4px_0_#1A1A2E]
                    prose-strong:font-black prose-strong:bg-[#FFD166] prose-strong:px-1
                    prose-img:rounded-3xl prose-img:border-[4px] prose-img:border-[#1A1A2E] prose-img:shadow-[8px_8px_0_#118AB2] prose-img:my-10
                    prose-ul:font-bold prose-ol:font-bold">
                    
                    {!! $article->content !!}

                </article>
            </div>

            {{-- 5. FOOTER / TAGS --}}
            <div class="pt-8 border-t-[5px] border-dashed border-[#1A1A2E]">
                <div class="flex flex-col md:flex-row items-center justify-between gap-8">
                    
                    {{-- Tags --}}
                    <div class="w-full md:w-auto text-center md:text-left">
                        <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Related Topics:</p>
                        <div class="flex flex-wrap justify-center md:justify-start gap-3">
                            <a href="#" class="px-4 py-2 bg-white border-[3px] border-[#1A1A2E] text-[#1A1A2E] rounded-xl text-[10px] font-black uppercase tracking-widest shadow-[3px_3px_0_#118AB2] hover:-translate-y-1 hover:shadow-[4px_4px_0_#1A1A2E] hover:bg-[#118AB2] hover:text-white transition-all">#Pets</a>
                            <a href="#" class="px-4 py-2 bg-white border-[3px] border-[#1A1A2E] text-[#1A1A2E] rounded-xl text-[10px] font-black uppercase tracking-widest shadow-[3px_3px_0_#06D6A0] hover:-translate-y-1 hover:shadow-[4px_4px_0_#1A1A2E] hover:bg-[#06D6A0] hover:text-white transition-all">#HealthTips</a>
                            <a href="#" class="px-4 py-2 bg-white border-[3px] border-[#1A1A2E] text-[#1A1A2E] rounded-xl text-[10px] font-black uppercase tracking-widest shadow-[3px_3px_0_#EF476F] hover:-translate-y-1 hover:shadow-[4px_4px_0_#1A1A2E] hover:bg-[#EF476F] hover:text-white transition-all">#Adoption</a>
                        </div>
                    </div>
                    
                    {{-- Next Article Suggestion (Giant Button) --}}
                    <a href="{{ route('articles.index') }}" class="group w-full md:w-auto flex items-center justify-between gap-6 p-4 sm:p-6 rounded-[2rem] bg-[#06D6A0] border-[4px] border-[#1A1A2E] shadow-[8px_8px_0_#1A1A2E] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all">
                        <div class="text-left">
                            <p class="text-[10px] text-[#1A1A2E] uppercase font-black tracking-widest mb-1 opacity-70">Selesai Baca?</p>
                            <p class="text-sm sm:text-base font-black text-[#1A1A2E] uppercase tracking-tight">Balik ke List Artikel</p>
                        </div>
                        <div class="w-12 h-12 rounded-xl bg-white border-[3px] border-[#1A1A2E] flex items-center justify-center text-xl shadow-[3px_3px_0_#1A1A2E] group-hover:bg-[#1A1A2E] group-hover:text-white transition-colors">
                            👉
                        </div>
                    </a>
                </div>
            </div>

        </div>
    </div>

    {{-- Script for Progress Bar & Copy Link --}}
    <script>
        // Scroll Progress Bar
        window.onscroll = function() {
            let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            let scrolled = (winScroll / height) * 100;
            document.getElementById("progress-bar").style.width = scrolled + "%";
        };

        // Copy Link Alert (Diubah jadi nyambung sama Neo-Brutalism)
        function copyLink() {
            navigator.clipboard.writeText(window.location.href);
            alert('🔗 Link artikel berhasil disalin! Tinggal paste aja.'); 
        }
    </script>
</x-guest-layout>
