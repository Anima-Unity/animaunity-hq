<x-app-layout>
    <x-slot name="header">
        <div class="bg-white border-b border-gray-200 sticky top-0 z-30">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <a href="{{ route('community.index') }}" class="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                    </a>
                    <h2 class="text-xl font-extrabold text-gray-900 tracking-tight">
                        Panduan Komunitas
                    </h2>
                </div>
                <span class="text-xs font-bold text-coral-600 bg-coral-50 px-3 py-1 rounded-full border border-coral-100">
                    Terakhir Diperbarui: Nov 2025
                </span>
            </div>
        </div>
    </x-slot>

    <div class="bg-gray-50 min-h-screen">
        
        {{-- 1. HERO SECTION --}}
        <div class="relative bg-gradient-to-b from-coral-600 to-orange-500 pt-20 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
                 style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');">
            </div>
            
            <div class="relative max-w-4xl mx-auto text-center text-white">
                <div class="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl mb-8 shadow-2xl ring-4 ring-white/10">
                    <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                </div>
                <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
                    Membangun Ruang Aman <br/>
                    <span class="text-orange-100">Untuk Pecinta Hewan.</span>
                </h1>
                <p class="text-lg md:text-xl text-orange-50 font-medium max-w-2xl mx-auto leading-relaxed">
                    Anima Unity adalah rumah bagi kita semua. Panduan ini dibuat untuk memastikan setiap interaksi tetap positif, edukatif, dan aman bagi manusia maupun hewan.
                </p>
            </div>
        </div>

        {{-- 2. MAIN CONTENT CONTAINER --}}
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-20 relative z-10">
            
            {{-- Intro Cards Grid --}}
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div class="bg-white p-6 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                    <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 text-2xl">🤝</div>
                    <h3 class="font-bold text-gray-900 text-lg mb-2">Saling Menghormati</h3>
                    <p class="text-sm text-gray-500 leading-relaxed">Perlakukan setiap anggota komunitas dengan rasa hormat dan empati.</p>
                </div>
                <div class="bg-white p-6 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                    <div class="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-4 text-2xl">🛡️</div>
                    <h3 class="font-bold text-gray-900 text-lg mb-2">Keamanan Data</h3>
                    <p class="text-sm text-gray-500 leading-relaxed">Lindungi privasi Anda dan orang lain. Jangan bagikan data sensitif.</p>
                </div>
                <div class="bg-white p-6 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                    <div class="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-4 text-2xl">🐾</div>
                    <h3 class="font-bold text-gray-900 text-lg mb-2">Kesejahteraan Hewan</h3>
                    <p class="text-sm text-gray-500 leading-relaxed">Prioritaskan keselamatan dan kesejahteraan hewan dalam setiap konten.</p>
                </div>
            </div>

            <div class="space-y-12">
                
                {{-- SECTION 1: DO'S AND DON'TS --}}
                <section class="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100">
                    <div class="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                        <span class="flex items-center justify-center w-10 h-10 bg-gray-900 text-white font-bold rounded-xl text-lg">1</span>
                        <h2 class="text-2xl font-bold text-gray-900">Kode Etik Konten</h2>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {{-- DO'S --}}
                        <div>
                            <h3 class="flex items-center gap-2 font-bold text-emerald-600 text-lg mb-4 uppercase tracking-wider">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                                Sangat Dianjurkan
                            </h3>
                            <ul class="space-y-4">
                                <li class="flex gap-3 text-gray-600">
                                    <span class="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 shrink-0"></span>
                                    <span class="text-sm leading-relaxed">Bagikan cerita penyelamatan (rescue) yang inspiratif dan edukatif.</span>
                                </li>
                                <li class="flex gap-3 text-gray-600">
                                    <span class="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 shrink-0"></span>
                                    <span class="text-sm leading-relaxed">Berikan tips perawatan hewan berdasarkan pengalaman atau sumber medis terpercaya.</span>
                                </li>
                                <li class="flex gap-3 text-gray-600">
                                    <span class="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 shrink-0"></span>
                                    <span class="text-sm leading-relaxed">Gunakan foto/video asli yang jelas saat melaporkan hewan hilang atau butuh adopsi.</span>
                                </li>
                                <li class="flex gap-3 text-gray-600">
                                    <span class="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 shrink-0"></span>
                                    <span class="text-sm leading-relaxed">Berdiskusi dengan bahasa yang santun, inklusif, dan membangun.</span>
                                </li>
                            </ul>
                        </div>

                        {{-- DON'TS --}}
                        <div>
                            <h3 class="flex items-center gap-2 font-bold text-red-500 text-lg mb-4 uppercase tracking-wider">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12"/></svg>
                                Dilarang Keras
                            </h3>
                            <ul class="space-y-4">
                                <li class="flex gap-3 text-gray-600">
                                    <span class="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 shrink-0"></span>
                                    <span class="text-sm leading-relaxed"><strong class="text-red-500">Kekejaman Hewan:</strong> Konten yang menampilkan penyiksaan, adu hewan, atau eksploitasi.</span>
                                </li>
                                <li class="flex gap-3 text-gray-600">
                                    <span class="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 shrink-0"></span>
                                    <span class="text-sm leading-relaxed"><strong class="text-red-500">Ujaran Kebencian:</strong> Diskriminasi SARA, bullying, atau pelecehan terhadap member lain.</span>
                                </li>
                                <li class="flex gap-3 text-gray-600">
                                    <span class="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 shrink-0"></span>
                                    <span class="text-sm leading-relaxed"><strong class="text-red-500">Jual Beli Ilegal:</strong> Perdagangan hewan yang dilindungi atau transaksi mencurigakan.</span>
                                </li>
                                <li class="flex gap-3 text-gray-600">
                                    <span class="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 shrink-0"></span>
                                    <span class="text-sm leading-relaxed"><strong class="text-red-500">Spam/Scam:</strong> Promosi berulang, link phishing, atau penipuan donasi.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {{-- SECTION 2: DETAIL GUIDELINES (ACCORDION STYLE) --}}
                <section class="space-y-4" x-data="{ active: null }">
                    <div class="flex items-center gap-4 mb-6 px-2">
                        <span class="flex items-center justify-center w-10 h-10 bg-coral-600 text-white font-bold rounded-xl text-lg">2</span>
                        <h2 class="text-2xl font-bold text-gray-900">Detail Kebijakan</h2>
                    </div>

                    {{-- Accordion Item 1 --}}
                    <div class="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300"
                         :class="active === 1 ? 'shadow-md ring-2 ring-coral-100 border-coral-200' : ''">
                        <button @click="active === 1 ? active = null : active = 1" 
                                class="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                            <div class="flex items-center gap-4">
                                <div class="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"/></svg>
                                </div>
                                <div>
                                    <h4 class="text-lg font-bold text-gray-900">Etika Berkomentar & Diskusi</h4>
                                    <p class="text-xs text-gray-500 mt-0.5">Panduan interaksi antar pengguna.</p>
                                </div>
                            </div>
                            <svg class="w-5 h-5 text-gray-400 transform transition-transform duration-300" 
                                 :class="active === 1 ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <div x-show="active === 1" x-collapse class="px-6 pb-6 pt-0 text-gray-600 text-sm leading-loose">
                            <p class="mb-3">Kami percaya pada kekuatan komunitas yang positif. Saat memberikan komentar atau memulai diskusi:</p>
                            <ul class="list-disc list-inside space-y-1 pl-2">
                                <li>Hindari debat kusir yang tidak produktif. Jika tidak setuju, sampaikan argumen dengan data/fakta.</li>
                                <li>Jangan menyerang pribadi (ad hominem). Fokus pada topik diskusi.</li>
                                <li>Gunakan fitur "Report" jika melihat komentar yang melanggar, jangan membalas dengan emosi.</li>
                            </ul>
                        </div>
                    </div>

                    {{-- Accordion Item 2 --}}
                    <div class="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300"
                         :class="active === 2 ? 'shadow-md ring-2 ring-coral-100 border-coral-200' : ''">
                        <button @click="active === 2 ? active = null : active = 2" 
                                class="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                            <div class="flex items-center gap-4">
                                <div class="p-2 bg-orange-50 text-orange-600 rounded-lg">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                </div>
                                <div>
                                    <h4 class="text-lg font-bold text-gray-900">Kebijakan Galang Dana</h4>
                                    <p class="text-xs text-gray-500 mt-0.5">Transparansi donasi dan bantuan.</p>
                                </div>
                            </div>
                            <svg class="w-5 h-5 text-gray-400 transform transition-transform duration-300" 
                                 :class="active === 2 ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <div x-show="active === 2" x-collapse class="px-6 pb-6 pt-0 text-gray-600 text-sm leading-loose">
                            <p class="mb-3">Anima Unity sangat ketat mengenai penggalangan dana untuk mencegah penipuan:</p>
                            <ul class="list-disc list-inside space-y-1 pl-2">
                                <li>Hanya Shelter Terverifikasi yang dapat membuat Campaign Donasi resmi melalui fitur platform.</li>
                                <li>Penggalangan dana pribadi di kolom komentar atau postingan feed tanpa izin admin akan dihapus.</li>
                                <li>Segala bentuk transaksi di luar platform Anima Unity adalah risiko pengguna dan bukan tanggung jawab kami.</li>
                            </ul>
                        </div>
                    </div>

                    {{-- Accordion Item 3 --}}
                    <div class="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300"
                         :class="active === 3 ? 'shadow-md ring-2 ring-coral-100 border-coral-200' : ''">
                        <button @click="active === 3 ? active = null : active = 3" 
                                class="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                            <div class="flex items-center gap-4">
                                <div class="p-2 bg-red-50 text-red-600 rounded-lg">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                                </div>
                                <div>
                                    <h4 class="text-lg font-bold text-gray-900">Konsekuensi Pelanggaran</h4>
                                    <p class="text-xs text-gray-500 mt-0.5">Sanksi bagi pelanggar aturan.</p>
                                </div>
                            </div>
                            <svg class="w-5 h-5 text-gray-400 transform transition-transform duration-300" 
                                 :class="active === 3 ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <div x-show="active === 3" x-collapse class="px-6 pb-6 pt-0 text-gray-600 text-sm leading-loose">
                            <p class="mb-3">Kami menerapkan sistem bertingkat untuk pelanggaran:</p>
                            <div class="space-y-3">
                                <div class="flex gap-3 bg-yellow-50 p-3 rounded-lg">
                                    <span class="font-bold text-yellow-700 text-xs uppercase w-20 shrink-0">Tingkat 1</span>
                                    <span class="text-yellow-800">Peringatan lisan & penghapusan konten.</span>
                                </div>
                                <div class="flex gap-3 bg-orange-50 p-3 rounded-lg">
                                    <span class="font-bold text-orange-700 text-xs uppercase w-20 shrink-0">Tingkat 2</span>
                                    <span class="text-orange-800">Pembatasan akun sementara (Suspend 3-7 hari).</span>
                                </div>
                                <div class="flex gap-3 bg-red-50 p-3 rounded-lg">
                                    <span class="font-bold text-red-700 text-xs uppercase w-20 shrink-0">Tingkat 3</span>
                                    <span class="text-red-800">Pemblokiran permanen (Banned) & pelaporan ke pihak berwajib jika melanggar hukum.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {{-- SECTION 3: REPORTING CTA --}}
                <div class="bg-gray-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
                    {{-- Deco --}}
                    <div class="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none"
                         style="background-image: radial-gradient(#FF6F61 1px, transparent 1px); background-size: 20px 20px;"></div>
                    
                    <div class="relative z-10">
                        <div class="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                            <svg class="w-8 h-8 text-coral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/></svg>
                        </div>
                        <h2 class="text-3xl font-extrabold text-white mb-4">Melihat Pelanggaran?</h2>
                        <p class="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
                            Jangan diam saja. Bantu kami menjaga komunitas tetap aman dengan melaporkan konten atau perilaku yang tidak sesuai panduan.
                        </p>
                        <div class="flex flex-col sm:flex-row justify-center gap-4">
                            <a href="#" class="px-8 py-3.5 bg-coral-600 text-white font-bold rounded-xl hover:bg-coral-700 transition-all shadow-lg shadow-coral-900/50">
                                Laporkan Konten
                            </a>
                            <a href="#" class="px-8 py-3.5 bg-transparent border border-gray-600 text-gray-300 font-bold rounded-xl hover:bg-gray-800 hover:text-white transition-all">
                                Hubungi Moderator
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
</x-app-layout>

