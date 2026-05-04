<footer 
    {{ $attributes->merge(['class' => 'relative bg-[#FFF8F0] border-t-[5px] border-[#1A1A2E] z-40 font-sans overflow-visible']) }} 
    {{-- 1. OPTIMASI UTAMA: Lazy Rendering --}}
    style="content-visibility: auto; contain-intrinsic-size: 400px;"
>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {{-- Main Footer Content --}}
        <div class="pt-20 pb-12">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
                
                {{-- Column 1: Brand & Description --}}
                <div class="lg:col-span-4 space-y-6">
                    {{-- Logo --}}
                    <a href="/" class="inline-block group bg-white border-[3px] border-[#1A1A2E] p-2 rounded-xl shadow-[4px_4px_0_#FFD166] hover:translate-y-1 hover:shadow-none transition-all">
                        <x-ui.application-logo class="h-10 w-auto" />
                    </a>
                    
                    {{-- Description --}}
                    <p class="text-[#1A1A2E] font-bold text-sm leading-relaxed max-w-sm">
                        Platform digital buat koordinasi rescue hewan liar dan darurat. Bersama kita bisa bikin perubahan nyata! 🐾
                    </p>
                    
                    {{-- Social Media - Brutalist Physical Buttons --}}
                    <div class="flex items-center gap-3 pt-4 flex-wrap">
                        {{-- Facebook --}}
                        <a href="#" class="group w-12 h-12 bg-white border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center shadow-[4px_4px_0_#1A1A2E] hover:bg-[#1877F2] hover:text-white active:translate-y-1 active:translate-x-1 active:shadow-none transition-all text-gray-500">
                            <svg class="w-5 h-5 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                        </a>
                        
                        {{-- Instagram --}}
                        <a href="#" class="group w-12 h-12 bg-white border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center shadow-[4px_4px_0_#1A1A2E] hover:bg-[#E1306C] hover:text-white active:translate-y-1 active:translate-x-1 active:shadow-none transition-all text-gray-500">
                            <svg class="w-5 h-5 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                        </a>
                        
                        {{-- X / Twitter --}}
                        <a href="#" class="group w-12 h-12 bg-white border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center shadow-[4px_4px_0_#1A1A2E] hover:bg-[#1A1A2E] hover:text-white active:translate-y-1 active:translate-x-1 active:shadow-none transition-all text-gray-500">
                            <svg class="w-4 h-4 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                            </svg>
                        </a>

                        {{-- Discord --}}
                        <a href="#" class="group w-12 h-12 bg-white border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center shadow-[4px_4px_0_#1A1A2E] hover:bg-[#5865F2] hover:text-white active:translate-y-1 active:translate-x-1 active:shadow-none transition-all text-gray-500">
                            <svg class="w-5 h-5 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                            </svg>
                        </a>
                    </div>
                </div>

                {{-- Column 2: Quick Links --}}
                <div class="lg:col-span-2">
                    <h3 class="text-[11px] font-black text-[#1A1A2E] mb-4 uppercase tracking-[0.2em] border-b-[3px] border-[#1A1A2E] inline-block pb-1">Navigasi</h3>
                    <ul class="space-y-3">
                        <li><a href="#home" class="text-[#1A1A2E] font-bold text-sm hover:bg-[#FFD166] px-3 py-1.5 rounded-lg border-[2px] border-transparent hover:border-[#1A1A2E] hover:shadow-[3px_3px_0_#1A1A2E] transition-all inline-block hover:-translate-y-0.5">Home</a></li>
                        <li><a href="#about" class="text-[#1A1A2E] font-bold text-sm hover:bg-[#06D6A0] px-3 py-1.5 rounded-lg border-[2px] border-transparent hover:border-[#1A1A2E] hover:shadow-[3px_3px_0_#1A1A2E] transition-all inline-block hover:-translate-y-0.5">About Us</a></li>
                        <li><a href="#services" class="text-[#1A1A2E] font-bold text-sm hover:bg-[#118AB2] hover:text-white px-3 py-1.5 rounded-lg border-[2px] border-transparent hover:border-[#1A1A2E] hover:shadow-[3px_3px_0_#1A1A2E] transition-all inline-block hover:-translate-y-0.5">Services</a></li>
                        <li><a href="{{ route('report.create') }}" class="text-[#1A1A2E] font-bold text-sm hover:bg-[#EF476F] hover:text-white px-3 py-1.5 rounded-lg border-[2px] border-transparent hover:border-[#1A1A2E] hover:shadow-[3px_3px_0_#1A1A2E] transition-all inline-block hover:-translate-y-0.5">Report Finding</a></li>
                    </ul>
                </div>

                {{-- Column 3: Resources --}}
                <div class="lg:col-span-2">
                    <h3 class="text-[11px] font-black text-[#1A1A2E] mb-4 uppercase tracking-[0.2em] border-b-[3px] border-[#1A1A2E] inline-block pb-1">Resources</h3>
                    <ul class="space-y-3">
                        <li><a href="{{ route('articles.index') }}" class="text-[#1A1A2E] font-bold text-sm hover:bg-[#FFD166] px-3 py-1.5 rounded-lg border-[2px] border-transparent hover:border-[#1A1A2E] hover:shadow-[3px_3px_0_#1A1A2E] transition-all inline-block hover:-translate-y-0.5">Blog</a></li>
                        <li><a href="{{ route('faq') }}" class="text-[#1A1A2E] font-bold text-sm hover:bg-[#06D6A0] px-3 py-1.5 rounded-lg border-[2px] border-transparent hover:border-[#1A1A2E] hover:shadow-[3px_3px_0_#1A1A2E] transition-all inline-block hover:-translate-y-0.5">FAQ</a></li>
                        <li><a href="{{ route('privacy-policy') }}" class="text-[#1A1A2E] font-bold text-sm hover:bg-[#118AB2] hover:text-white px-3 py-1.5 rounded-lg border-[2px] border-transparent hover:border-[#1A1A2E] hover:shadow-[3px_3px_0_#1A1A2E] transition-all inline-block hover:-translate-y-0.5">Privacy Policy</a></li>
                        <li><a href="{{ route('terms-of-service') }}" class="text-[#1A1A2E] font-bold text-sm hover:bg-[#EF476F] hover:text-white px-3 py-1.5 rounded-lg border-[2px] border-transparent hover:border-[#1A1A2E] hover:shadow-[3px_3px_0_#1A1A2E] transition-all inline-block hover:-translate-y-0.5">Terms of Service</a></li>
                    </ul>
                </div>

                {{-- Column 4: Contact Info (Emoji Style) --}}
                <div class="lg:col-span-4">
                    <h3 class="text-[11px] font-black text-[#1A1A2E] mb-6 uppercase tracking-[0.2em] border-b-[3px] border-[#1A1A2E] inline-block pb-1">Hubungi Kita</h3>
                    <ul class="space-y-5">
                        <li class="flex items-center gap-4 group">
                            <div class="flex-shrink-0 w-12 h-12 bg-[#F0F9FF] border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-xl shadow-[3px_3px_0_#118AB2] group-hover:-translate-y-1 group-hover:rotate-[10deg] transition-all">
                                📞
                            </div>
                            <div>
                                <p class="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Telepon</p>
                                <a href="tel:+6281234567890" class="text-[#1A1A2E] font-black text-sm hover:text-[#118AB2] transition-colors">+62 812-3456-7890</a>
                            </div>
                        </li>
                        <li class="flex items-center gap-4 group">
                            <div class="flex-shrink-0 w-12 h-12 bg-[#FFF5F4] border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-xl shadow-[3px_3px_0_#EF476F] group-hover:-translate-y-1 group-hover:-rotate-[10deg] transition-all">
                                📧
                            </div>
                            <div>
                                <p class="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Email</p>
                                <a href="mailto:info@animaunity.test" class="text-[#1A1A2E] font-black text-sm hover:text-[#EF476F] transition-colors">info@animaunity.test</a>
                            </div>
                        </li>
                        <li class="flex items-center gap-4 group">
                            <div class="flex-shrink-0 w-12 h-12 bg-[#F0FFF4] border-[3px] border-[#1A1A2E] rounded-xl flex items-center justify-center text-xl shadow-[3px_3px_0_#06D6A0] group-hover:-translate-y-1 group-hover:rotate-[10deg] transition-all">
                                📍
                            </div>
                            <div>
                                <p class="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Lokasi</p>
                                <p class="text-[#1A1A2E] font-black text-sm uppercase">Bekasi, Jawa Barat</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        {{-- Bottom Section (Copyright) --}}
        <div class="py-8 border-t-[5px] border-dashed border-[#1A1A2E] mt-4 flex flex-col md:flex-row justify-between items-center gap-6">
            
            {{-- Copyright with Emoji ❤️ --}}
            <p class="text-[#1A1A2E] font-bold text-xs uppercase tracking-widest text-center md:text-left">
                © {{ date('Y') }} ANIMA UNITY. Made with ❤️ in Bekasi
            </p>

            {{-- Quick Links Bottom --}}
            <div class="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-[#1A1A2E]">
                <a href="{{ route('privacy-policy') }}" class="hover:text-[#EF476F] border-b-[2px] border-transparent hover:border-[#EF476F] pb-1 transition-all">Privacy</a>
                <span class="text-[#1A1A2E] font-bold">•</span>
                <a href="{{ route('terms-of-service') }}" class="hover:text-[#118AB2] border-b-[2px] border-transparent hover:border-[#118AB2] pb-1 transition-all">Terms</a>
                <span class="text-[#1A1A2E] font-bold">•</span>
                <a href="#" class="hover:text-[#06D6A0] border-b-[2px] border-transparent hover:border-[#06D6A0] pb-1 transition-all">Sitemap</a>
            </div>
            
        </div>
    </div>
</footer>
