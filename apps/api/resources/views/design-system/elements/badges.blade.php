<div class="min-h-screen bg-gray-50/50 pb-20">
    
    {{-- HEADER --}}
    <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    {{-- Icon: Tag/Badge --}}
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
                </div>
                <div>
                    <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                        Elements: <span class="text-coral-600">Badges</span>
                    </h1>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">Status labels, tags, and micro-indicators.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {{-- 1. SEMANTIC BADGES (Pill Shape) --}}
        <section id="pills">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-coral-500 shadow-sm ring-2 ring-white"></span>
                        Semantic Badges
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Label status dengan teknik <code>ring-inset</code> untuk border yang tajam dan halus.
                    </p>
                </div>
                <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">rounded-full</code>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                @php
                    $badges = [
                        [
                            'title'    => 'Urgent / Critical',
                            'label'    => 'Urgent Need',
                            'class'    => 'bg-coral-50 text-coral-700 ring-coral-500/20',
                            'dot'      => 'bg-coral-500',
                            'desc'     => 'Hewan sakit parah, butuh dana darurat, atau deadline.'
                        ],
                        [
                            'title'    => 'Gender: Male',
                            'label'    => 'Male Cat',
                            'class'    => 'bg-pastel-blue-50 text-pastel-blue-700 ring-pastel-blue-500/20',
                            'dot'      => 'bg-pastel-blue-500',
                            'desc'     => 'Penanda jenis kelamin Jantan atau Info Sistem.'
                        ],
                        [
                            'title'    => 'Gender: Female',
                            'label'    => 'Female Cat',
                            'class'    => 'bg-pastel-pink-50 text-pastel-pink-700 ring-pastel-pink-500/20',
                            'dot'      => 'bg-pastel-pink-500',
                            'desc'     => 'Penanda jenis kelamin Betina atau Perawatan Khusus.'
                        ],
                        [
                            'title'    => 'Success / Healthy',
                            'label'    => 'Vaccinated',
                            'class'    => 'bg-pastel-lime-50 text-pastel-lime-700 ring-pastel-lime-500/20',
                            'dot'      => 'bg-pastel-lime-500',
                            'desc'     => 'Status sehat, sudah diadopsi, atau terverifikasi.'
                        ],
                        [
                            'title'    => 'Warning / Pending',
                            'label'    => 'Reviewing',
                            'class'    => 'bg-pastel-yellow-50 text-pastel-yellow-700 ring-pastel-yellow-500/30',
                            'dot'      => 'bg-pastel-yellow-500',
                            'desc'     => 'Menunggu persetujuan admin atau data tidak lengkap.'
                        ],
                        [
                            'title'    => 'Neutral / Draft',
                            'label'    => 'Draft',
                            'class'    => 'bg-gray-50 text-gray-600 ring-gray-500/20',
                            'dot'      => 'bg-gray-500',
                            'desc'     => 'Status default draft atau arsip lama.'
                        ]
                    ];
                @endphp

                @foreach($badges as $badge)
                <div class="bg-white rounded-box border border-gray-200 shadow-sm flex flex-col h-full hover:shadow-md transition-all duration-300 group">
                    
                    {{-- Preview Area --}}
                    <div class="h-32 bg-gray-50/50 border-b border-gray-100 flex items-center justify-center relative overflow-hidden">
                        {{-- Grid Pattern --}}
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 12px 12px;"></div>
                        
                        {{-- The Badge --}}
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-inset {{ $badge['class'] }} group-hover:scale-110 transition-transform">
                            <span class="w-1.5 h-1.5 rounded-full {{ $badge['dot'] }}"></span>
                            {{ $badge['label'] }}
                        </span>
                    </div>

                    {{-- Specs --}}
                    <div class="p-5 flex flex-col flex-grow">
                        <div class="flex items-center gap-2 mb-2">
                            <h4 class="font-bold text-sm text-gray-900">{{ $badge['title'] }}</h4>
                        </div>
                        
                        <p class="text-xs text-gray-500 leading-relaxed mb-4">
                            {{ $badge['desc'] }}
                        </p>

                        <div class="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between">
                            <code class="text-[10px] text-gray-500 bg-white border border-gray-200 px-2 py-1 rounded font-mono truncate max-w-[200px]" title="{{ $badge['class'] }}">
                                {{ $badge['class'] }}
                            </code>
                            <button onclick="copyToClipboard('{{ $badge['class'] }}')" class="text-gray-400 hover:text-coral-600 p-1 hover:bg-coral-50 rounded transition-colors" title="Copy Classes">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>
                            </button>
                        </div>
                    </div>
                </div>
                @endforeach

            </div>

            {{-- PRO TIP --}}
            <div class="mt-8 bg-blue-50 border border-blue-100 rounded-box p-5 flex items-start gap-4">
                <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 shadow-sm border border-blue-200">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <div>
                    <h4 class="text-sm font-bold text-blue-900">Pro Tip: Micro-Rings</h4>
                    <p class="text-xs text-blue-700 mt-1 leading-relaxed">
                        Jangan hanya menggunakan <code>bg-color</code>. Selalu tambahkan <code>ring-1 ring-inset ring-{color}-500/20</code>. Teknik ini disebut "Crisp Edge", mencegah warna pastel terlihat blur saat diletakkan di atas background putih, sekaligus memberikan definisi yang premium.
                    </p>
                </div>
            </div>
        </section>

        {{-- 2. DOT INDICATORS & COUNTERS --}}
        <section id="indicators">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-orange-500 shadow-sm ring-2 ring-white"></span>
                        Dot & Counters
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Indikator status minimalis untuk tabel atau avatar.
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {{-- Status Dot --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm p-6 flex flex-col gap-4">
                    <div class="h-20 bg-gray-50 rounded-xl flex items-center justify-center gap-6 border border-gray-100">
                        <div class="flex items-center gap-2">
                            <span class="relative flex h-3 w-3">
                              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                            </span>
                            <span class="text-xs font-medium text-gray-600">Online</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="h-2.5 w-2.5 rounded-full bg-gray-300"></span>
                            <span class="text-xs font-medium text-gray-400">Offline</span>
                        </div>
                    </div>
                    <div>
                        <h4 class="font-bold text-gray-900 text-sm">Status Dot</h4>
                        <p class="text-xs text-gray-500 mt-1 mb-3">Gunakan <code>animate-ping</code> untuk status Live/Online.</p>
                        <button onclick="copyToClipboard('relative inline-flex rounded-full h-3 w-3 bg-emerald-500')" class="w-full text-center text-[10px] font-bold text-gray-500 border border-gray-200 rounded py-2 hover:bg-gray-50">Copy HTML</button>
                    </div>
                </div>

                {{-- Notification Count --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm p-6 flex flex-col gap-4">
                    <div class="h-20 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100">
                        <div class="relative">
                            <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                            <span class="absolute -top-1.5 -right-1.5 flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-coral-500 text-white text-[9px] font-bold rounded-full border-2 border-white shadow-sm">
                                3
                            </span>
                        </div>
                    </div>
                    <div>
                        <h4 class="font-bold text-gray-900 text-sm">Notification Badge</h4>
                        <p class="text-xs text-gray-500 mt-1 mb-3">Absolute positioning di sudut icon.</p>
                        <button onclick="copyToClipboard('absolute -top-1 -right-1 bg-coral-500 text-white text-[10px] rounded-full')" class="w-full text-center text-[10px] font-bold text-gray-500 border border-gray-200 rounded py-2 hover:bg-gray-50">Copy Classes</button>
                    </div>
                </div>

                {{-- Table Tag --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm p-6 flex flex-col gap-4">
                    <div class="h-20 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100">
                        <span class="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10">
                            Badge
                        </span>
                        <span class="ml-2 inline-flex items-center rounded-md bg-white px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-300 shadow-sm">
                            Bordered
                        </span>
                    </div>
                    <div>
                        <h4 class="font-bold text-gray-900 text-sm">Tech / Table Tag</h4>
                        <p class="text-xs text-gray-500 mt-1 mb-3">Bentuk <code>rounded-md</code> (kotak) untuk data teknis.</p>
                        <button onclick="copyToClipboard('rounded-md ring-1 ring-inset ring-gray-500/10')" class="w-full text-center text-[10px] font-bold text-gray-500 border border-gray-200 rounded py-2 hover:bg-gray-50">Copy Classes</button>
                    </div>
                </div>

            </div>
        </section>

    </div>
</div>

{{-- UNIFIED TOAST SCRIPT --}}
<script>
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(function() {
            const existingToast = document.getElementById('toast-notification');
            if(existingToast) existingToast.remove();

            const toast = document.createElement('div');
            toast.id = 'toast-notification';
            toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-box shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-100 ring-1 ring-gray-900/5';
            toast.style.borderLeftColor = '#FF6F61'; // Coral Accent

            toast.innerHTML = `
                <div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white bg-coral-500">
                    <svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                </div>
                <div>
                    <p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Copied!</p>
                    <p class="text-xs text-gray-500 font-mono mt-1.5 bg-gray-50 px-2 py-1 rounded border border-gray-100 truncate max-w-[200px]">${text}</p>
                </div>
            `;
            document.body.appendChild(toast);

            requestAnimationFrame(() => {
                toast.classList.remove('translate-y-20');
            });

            setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
                setTimeout(() => toast.remove(), 500);
            }, 2500);
        });
    }
</script>
