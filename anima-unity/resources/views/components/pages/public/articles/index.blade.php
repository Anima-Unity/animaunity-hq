<x-guest-layout>
    {{-- MAIN CONTAINER --}}
    <div class="min-h-[100svh] font-sans bg-[#FFF8F0] relative overflow-x-hidden">
        
        {{-- Decorative Dot Grid Background --}}
        <div class="absolute inset-0 pointer-events-none select-none z-0 opacity-[0.08]" 
             style="background-image: radial-gradient(#1A1A2E 1.5px, transparent 1.5px); background-size: 30px 30px;">
        </div>
        
        {{-- 1. HEADER SECTION (Poster Style) --}}
        <div class="relative z-10 pt-20 pb-16 px-4 sm:px-6 lg:px-8 border-b-[5px] border-[#1A1A2E] bg-[#FFD166]">
            
            <div class="max-w-4xl mx-auto text-center relative">
                
                {{-- Floating Decorations --}}
                <div class="absolute -top-10 -left-10 text-6xl rotate-[-15deg] opacity-50 hidden sm:block">🗞️</div>
                <div class="absolute -bottom-5 -right-10 text-6xl rotate-[15deg] opacity-50 hidden sm:block">✨</div>

                {{-- Tagline Badge --}}
                <span class="inline-block py-2 px-4 bg-white border-[3px] border-[#1A1A2E] text-[#1A1A2E] text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-[4px_4px_0_#1A1A2E] rotate-[-2deg]">
                    Anima Unity Journal
                </span>
                
                {{-- Title --}}
                <h1 class="text-5xl md:text-7xl font-black text-[#1A1A2E] tracking-tighter mb-6 leading-none uppercase">
                    Insights & <br>
                    <span class="inline-block bg-[#EF476F] text-white px-4 border-[4px] border-[#1A1A2E] mt-2 rotate-[1deg] shadow-[6px_6px_0_#1A1A2E]">
                        Stories.
                    </span>
                </h1>
                
                <p class="text-[#1A1A2E] font-bold text-base sm:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                    Temukan tips perawatan, cerita inspiratif, dan berita terbaru seputar dunia hewan kesayangan lo di sini.
                </p>

                {{-- Search Bar (Tactile Form) --}}
                <div class="max-w-2xl mx-auto relative group z-50">
                    <form action="{{ route('articles.index') }}" method="GET" class="flex items-center" id="searchForm">
                        <div class="relative w-full">
                            <div class="absolute inset-y-0 left-5 flex items-center text-2xl pointer-events-none group-focus-within:scale-125 transition-transform">
                                🔍
                            </div>
                            
                            {{-- Input with ID for JavaScript --}}
                            <input type="text" name="search" id="searchInput" autocomplete="off"
                                   class="block w-full pl-14 pr-32 py-5 bg-white border-[4px] border-[#1A1A2E] rounded-[2rem] text-[#1A1A2E] font-black text-lg placeholder-gray-400 focus:border-[#1A1A2E] focus:ring-0 shadow-[8px_8px_0_#1A1A2E] focus:shadow-[8px_8px_0_#118AB2] focus:-translate-y-1 transition-all"
                                   placeholder="Cari artikel menarik..." value="{{ $keyword ?? request('search') }}">
                            
                            <button type="submit" class="absolute right-3 top-3 bottom-3 px-6 bg-[#06D6A0] text-[#1A1A2E] font-black uppercase tracking-widest text-xs border-[3px] border-[#1A1A2E] rounded-xl shadow-[3px_3px_0_#1A1A2E] hover:bg-[#118AB2] hover:text-white active:translate-y-1 active:shadow-none transition-all">
                                Cari
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        {{-- MAIN CONTENT WRAPPER --}}
        {{-- ID article-list-container digunakan oleh JS untuk me-replace konten area ini --}}
        <div id="article-list-container" class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 transition-opacity duration-300">
            
            {{-- Search Indicator Badge --}}
            @if(!empty($keyword))
                <div class="mb-10 text-center">
                    <span class="inline-flex items-center gap-2 px-4 py-2 bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] text-[#1A1A2E] font-black text-sm uppercase">
                        Menampilkan hasil untuk: <span class="text-[#EF476F]">"{{ $keyword }}"</span>
                        <a href="{{ route('articles.index') }}" class="ml-2 w-6 h-6 flex items-center justify-center bg-[#1A1A2E] text-white rounded-md hover:bg-[#EF476F] transition-colors">✖</a>
                    </span>
                </div>
            @endif

            @if ($articles->count() > 0)
                
                {{-- 2. FEATURED ARTICLE (Only on page 1) --}}
                @if ($articles->currentPage() == 1)
                    @php $featured = $articles->first(); @endphp
                    <div class="mb-20">
                        <a href="{{ route('articles.show', $featured->slug) }}" class="group block relative bg-white rounded-[3rem] border-[5px] border-[#1A1A2E] shadow-[15px_15px_0px_#EF476F] overflow-visible hover:-translate-y-1 hover:shadow-[15px_15px_0px_#118AB2] transition-all duration-300">
                            
                            {{-- Tape Label --}}
                            <div class="absolute -top-5 left-10 px-6 py-2 bg-[#118AB2] border-[3px] border-[#1A1A2E] rotate-[-2deg] z-20 shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
                                <span class="text-[12px] font-black text-white uppercase tracking-[0.2em] leading-none">
                                    {{ !empty($keyword) ? '🎯 TOP RESULT' : '🔥 FEATURED' }}
                                </span>
                            </div>

                            <div class="grid grid-cols-1 lg:grid-cols-2 h-full overflow-hidden rounded-[2.5rem]">
                                {{-- Image --}}
                                <div class="relative h-72 lg:h-auto border-b-[5px] lg:border-b-0 lg:border-r-[5px] border-[#1A1A2E] bg-[#1A1A2E]">
                                    <img src="{{ $featured->featured_image_url }}" 
                                         alt="{{ $featured->title }}" 
                                         class="absolute inset-0 w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700">
                                </div>
                                
                                {{-- Content --}}
                                <div class="p-8 sm:p-12 flex flex-col justify-center bg-white relative">
                                    <div class="flex items-center gap-3 mb-6">
                                        <span class="px-3 py-1 bg-[#F0F9FF] border-[2px] border-[#1A1A2E] rounded-md text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest shadow-[2px_2px_0_#1A1A2E]">
                                            Berita Utama
                                        </span>
                                        <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                            {{ $featured->published_at->format('d M Y') }}
                                        </span>
                                    </div>
                                    
                                    <h2 class="text-3xl sm:text-5xl font-black text-[#1A1A2E] mb-6 uppercase tracking-tighter leading-none group-hover:text-[#EF476F] transition-colors line-clamp-3">
                                        {{ $featured->title }}
                                    </h2>
                                    
                                    <p class="text-[#1A1A2E] font-bold text-base sm:text-lg mb-8 line-clamp-3 leading-relaxed">
                                        {{ $featured->meta_description ?? Str::limit(strip_tags($featured->content), 150) }}
                                    </p>
                                    
                                    <div class="flex items-center justify-between mt-auto pt-6 border-t-[4px] border-dashed border-gray-200">
                                        <div class="flex items-center gap-4">
                                            <div class="w-12 h-12 rounded-xl bg-[#FFD166] border-[3px] border-[#1A1A2E] flex items-center justify-center text-[#1A1A2E] font-black text-lg shadow-[3px_3px_0_#1A1A2E]">
                                                {{ substr($featured->user->name, 0, 1) }}
                                            </div>
                                            <div>
                                                <p class="text-sm font-black text-[#1A1A2E] uppercase">{{ $featured->user->name }}</p>
                                                <p class="text-[9px] font-black text-gray-400 uppercase tracking-widest">Author</p>
                                            </div>
                                        </div>
                                        <div class="hidden sm:flex w-12 h-12 bg-[#1A1A2E] rounded-full items-center justify-center text-white text-xl group-hover:translate-x-2 transition-transform">
                                            👉
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </a>
                    </div>
                @endif

                {{-- 3. ARTICLE GRID --}}
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    @foreach ($articles as $index => $article)
                        @if($articles->currentPage() == 1 && $index == 0) @continue @endif

                        <a href="{{ route('articles.show', $article->slug) }}" class="group flex flex-col h-full bg-white rounded-[2.5rem] border-[5px] border-[#1A1A2E] shadow-[8px_8px_0px_#06D6A0] hover:shadow-[12px_12px_0px_#FFD166] transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                            
                            {{-- Image --}}
                            <div class="relative h-56 border-b-[5px] border-[#1A1A2E] bg-[#1A1A2E] overflow-hidden">
                                <img src="{{ $article->featured_image_url }}" 
                                     alt="{{ $article->title }}" 
                                     class="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-transform duration-700">
                                
                                {{-- Read Time Badge --}}
                                <div class="absolute top-4 right-4 bg-white border-[3px] border-[#1A1A2E] px-3 py-1.5 rounded-xl text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest shadow-[3px_3px_0_#1A1A2E] rotate-[3deg]">
                                    ⏱️ {{ ceil(str_word_count(strip_tags($article->content)) / 200) }} Min
                                </div>
                            </div>

                            {{-- Content --}}
                            <div class="p-6 sm:p-8 flex-1 flex flex-col bg-white">
                                <div class="flex items-center gap-3 mb-4">
                                    <span class="px-2.5 py-1 rounded-md bg-[#FFF5F4] border-[2px] border-[#1A1A2E] text-[#EF476F] text-[9px] font-black uppercase tracking-widest shadow-[2px_2px_0_#1A1A2E]">
                                        Info
                                    </span>
                                    <span class="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                                        {{ $article->published_at->format('d M Y') }}
                                    </span>
                                </div>

                                <h3 class="text-xl font-black text-[#1A1A2E] mb-3 uppercase tracking-tighter leading-tight group-hover:text-[#118AB2] transition-colors line-clamp-2">
                                    {{ $article->title }}
                                </h3>

                                <p class="text-sm font-bold text-gray-600 mb-6 line-clamp-3 flex-1 leading-relaxed">
                                    {{ $article->meta_description ?? Str::limit(strip_tags($article->content), 100) }}
                                </p>

                                <div class="pt-5 border-t-[3px] border-dashed border-gray-200 flex items-center justify-between">
                                    <div class="flex items-center gap-3">
                                        <div class="w-8 h-8 rounded-lg bg-[#F0F9FF] border-[2px] border-[#1A1A2E] flex items-center justify-center text-[10px] font-black text-[#1A1A2E] shadow-[2px_2px_0_#1A1A2E]">
                                            {{ substr($article->user->name, 0, 1) }}
                                        </div>
                                        <span class="text-[10px] font-black uppercase text-[#1A1A2E] truncate max-w-[120px]">{{ $article->user->name }}</span>
                                    </div>
                                    <span class="text-xl group-hover:translate-x-1 transition-transform">🚀</span>
                                </div>
                            </div>
                        </a>
                    @endforeach
                </div>

                {{-- 4. PAGINATION --}}
                <div class="mt-16 bg-white border-[4px] border-[#1A1A2E] rounded-[2rem] p-4 shadow-[8px_8px_0_#1A1A2E]">
                    {{ $articles->links() }}
                </div>

            @else
                {{-- EMPTY STATE (Smart Contextual Feedback) --}}
                <div class="col-span-full py-24 px-6 text-center bg-white rounded-[3rem] border-[5px] border-dashed border-[#1A1A2E] shadow-[12px_12px_0_#E5E7EB]">
                    @if(!empty($keyword))
                        <div class="text-8xl mb-6 animate-pulse">🔍</div>
                        <h3 class="text-4xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-4">Pencarian Nihil</h3>
                        <p class="text-[#1A1A2E] font-bold text-lg max-w-md mx-auto mb-8">
                            Kami belum menemukan artikel dengan kata kunci <span class="text-[#EF476F]">"{{ $keyword }}"</span>. Coba gunakan kata yang lebih umum.
                        </p>
                    @else
                        <div class="text-8xl mb-6 animate-bounce">🏜️</div>
                        <h3 class="text-4xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-4">Belum Ada Artikel</h3>
                        <p class="text-[#1A1A2E] font-bold text-lg max-w-md mx-auto mb-8">
                            Redaksi lagi sibuk nyari konten menarik. Coba balik lagi nanti ya!
                        </p>
                    @endif
                    
                    @if(!empty($keyword))
                        <a href="{{ route('articles.index') }}" class="inline-flex items-center gap-2 px-6 py-3 bg-[#EF476F] text-white border-[3px] border-[#1A1A2E] rounded-xl font-black uppercase tracking-widest shadow-[4px_4px_0_#1A1A2E] hover:translate-y-1 hover:shadow-none transition-all">
                            ✖ Reset Pencarian
                        </a>
                    @endif
                </div>
            @endif

        </div>
    </div>

    {{-- JS untuk Live Replacement (Tanpa Reload) --}}
    <script>
        document.addEventListener('DOMContentLoaded', function () {
            const searchInput = document.getElementById('searchInput');
            const listContainer = document.getElementById('article-list-container');
            let debounceTimer;

            searchInput.addEventListener('input', function () {
                clearTimeout(debounceTimer);
                const keyword = this.value;

                // Memberikan efek visual memudar sedikit saat proses fetch (loading state)
                listContainer.style.opacity = '0.4';

                // Debounce 400ms untuk menghindari request berlebihan ke server
                debounceTimer = setTimeout(() => {
                    // Buat URL berdasarkan ada tidaknya keyword
                    const url = `/articles${keyword.trim() ? '?search=' + encodeURIComponent(keyword.trim()) : ''}`;

                    fetch(url, { headers: { 'X-Requested-With': 'XMLHttpRequest' } })
                        .then(response => response.text())
                        .then(html => {
                            // Parse HTML response dari server
                            const parser = new DOMParser();
                            const doc = parser.parseFromString(html, 'text/html');
                            
                            // Cari elemen container di HTML hasil response
                            const newContainer = doc.getElementById('article-list-container');
                            
                            if (newContainer) {
                                // Ganti isi container lama dengan container baru
                                listContainer.innerHTML = newContainer.innerHTML;
                                
                                // Update URL di browser bar tanpa me-reload halaman
                                window.history.pushState({}, '', url);
                            }
                        })
                        .catch(error => console.error('Error fetching articles:', error))
                        .finally(() => {
                            // Kembalikan opacity ke normal setelah selesai
                            listContainer.style.opacity = '1';
                        });
                }, 400); 
            });

            // Menangani tombol back/forward pada browser agar konten tetap sinkron
            window.addEventListener('popstate', function() {
                const url = window.location.href;
                listContainer.style.opacity = '0.4';
                
                fetch(url, { headers: { 'X-Requested-With': 'XMLHttpRequest' } })
                    .then(response => response.text())
                    .then(html => {
                        const parser = new DOMParser();
                        const doc = parser.parseFromString(html, 'text/html');
                        const newContainer = doc.getElementById('article-list-container');
                        if (newContainer) {
                            listContainer.innerHTML = newContainer.innerHTML;
                            // Update value input form sesuai URL yang diakses back/forward
                            const urlParams = new URLSearchParams(window.location.search);
                            searchInput.value = urlParams.get('search') || '';
                        }
                    })
                    .finally(() => {
                        listContainer.style.opacity = '1';
                    });
            });
        });
    </script>
</x-guest-layout>
