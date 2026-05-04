<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>ID Card: {{ $pet->name }} | Anima Unity</title>

    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600,700,800&display=swap" rel="stylesheet" />

    @vite(['resources/css/app.css', 'resources/js/app.js'])

    <style>
        /* --- 1. Global Styles --- */
        :root {
            --coral-50: #fff1f0;
            --coral-100: #ffe4e1;
            --coral-500: #ff6f61;
            --coral-600: #e6554d;
            --coral-800: #9e2a24;
        }

        body {
            background: linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%);
            min-height: 100vh;
            font-family: 'Figtree', sans-serif;
            -webkit-font-smoothing: antialiased; 
            padding: 2rem 0;
        }

        /* --- 2. Screen Display --- */
        .page-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 80vh;
        }

        .id-card-wrapper {
            position: relative;
            width: 100%;
            display: flex;
            justify-content: center;
            padding: 20px;
        }

        .id-card {
            width: 350px; 
            background: rgba(255, 255, 255, 0.95);
            border-radius: 20px;
            box-shadow: 
                0 20px 40px -10px rgba(0, 0, 0, 0.1), 
                0 0 0 1px rgba(0, 0, 0, 0.05),
                inset 0 0 0 1px rgba(255, 255, 255, 0.5);
            overflow: hidden;
            position: relative;
        }

        /* Typography Helper */
        .label-text { font-size: 0.6rem; text-transform: uppercase; letter-spacing: 0.05em; color: #9ca3af; font-weight: 700; margin-bottom: 2px; }
        .value-text { font-size: 0.9rem; color: #1f2937; font-weight: 600; line-height: 1.4; }

        /* Background Blobs */
        .blobs-container { position: fixed; top: 0; left: 0; right: 0; bottom: 0; pointer-events: none; z-index: -1; }
        .blob { position: absolute; filter: blur(40px); opacity: 0.6; }
        .blob-1 { top: -20px; right: -20px; width: 150px; height: 150px; background: #ffdeda; border-radius: 50%; }
        .blob-2 { bottom: -30px; left: -30px; width: 200px; height: 200px; background: #e0e7ff; border-radius: 50%; }

        /* --- 3. PRINT STYLES --- */
        @media print {
            @page {
                size: A4;
                margin: 0;
            }

            body * { visibility: hidden; }
            .no-print, .blobs-container, button, a.back-btn { display: none !important; }

            .id-card-wrapper, .id-card-wrapper * { visibility: visible; }

            .id-card-wrapper {
                position: absolute;
                top: 50%; left: 50%;
                transform: translate(-50%, -50%);
                width: 100%;
                margin: 0; padding: 0;
            }

            .id-card {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
                box-shadow: none !important; 
                border: 1px dashed #e5e7eb; /* Garis potong halus */
                width: 86mm; 
                min-height: 135mm; 
                margin: 0 auto;
                page-break-inside: avoid;
            }
            
            /* -- LOGIC PEWARNAAN TEKS -- */
            
            /* 1. Default teks jadi hitam pekat (untuk area putih) */
            h1, h2, p, span, div {
                color: #000; 
            }

            /* 2. PERBAIKAN: Paksa teks footer jadi PUTIH */
            .print-white, .print-white * {
                color: #ffffff !important;
                text-shadow: none !important;
            }
        }
    </style>
</head>
<body>

    <div class="page-container">
        
        <div class="blobs-container no-print">
            <div class="blob blob-1"></div>
            <div class="blob blob-2"></div>
        </div>

        {{-- ID Card Wrapper --}}
        <div class="id-card-wrapper">
            
            {{-- ID Card Content --}}
            <div class="id-card">
            
                {{-- Header --}}
                <div class="p-5 flex justify-between items-center" style="background: linear-gradient(120deg, var(--coral-50) 0%, #fff 100%); border-bottom: 1px dashed rgba(0,0,0,0.08);">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm border border-gray-100 bg-white overflow-hidden">
                           <img src="{{ asset('images/logo.png') }}" alt="Logo" class="w-full h-full object-cover">
                        </div>
                        <div>
                            <h2 class="font-bold text-gray-800 leading-none text-lg">Anima Unity</h2>
                            <p class="text-[9px] text-[#ff6f61] font-bold tracking-wider mt-1 uppercase">Official Pet Identity</p>
                        </div>
                    </div>
                    <div class="px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
                        <p class="text-[9px] font-bold text-emerald-600 flex items-center gap-1">
                            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            ACTIVE
                        </p>
                    </div>
                </div>

                {{-- Main Profile --}}
                <div class="p-5 pb-2">
                    <div class="flex items-start gap-4">
                        <div class="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white shadow-sm ring-1 ring-gray-100 bg-gray-100 shrink-0">
                            @if($pet->photo_url)
                            <img src="{{ $pet->photo_url }}" alt="{{ $pet->name }}" class="object-cover w-full h-full">
                            @else
                                <div class="w-full h-full flex items-center justify-center bg-gray-50 text-gray-300">
                                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                </div>
                            @endif
                        </div>

                        <div class="pt-1">
                            <h1 class="text-xl font-extrabold text-gray-900 tracking-tight leading-tight mb-1">{{ $pet->name }}</h1>
                            <p class="text-xs font-semibold text-[#ff6f61] mb-2">{{ $pet->breed ?? $pet->species }}</p>
                            
                            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider border {{ strtolower($pet->gender) == 'male' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-pink-50 text-pink-600 border-pink-100' }}">
                                {{ $pet->gender }}
                            </span>
                        </div>
                    </div>
                </div>

                {{-- Details Grid --}}
                <div class="px-5 py-2">
                    <div class="grid grid-cols-2 gap-y-3 gap-x-2 bg-gray-50/80 rounded-xl p-3 border border-gray-100">
                        <div>
                            <p class="label-text">Age / DOB</p>
                            <p class="value-text">
                                {{ $pet->date_of_birth ? \Carbon\Carbon::parse($pet->date_of_birth)->age . ' Years' : '-' }}
                                <span class="block text-[9px] text-gray-400 font-normal">
                                    {{ $pet->date_of_birth ? \Carbon\Carbon::parse($pet->date_of_birth)->format('d M Y') : '' }}
                                </span>
                            </p>
                        </div>
                        <div>
                            <p class="label-text">Color</p>
                            <p class="value-text">{{ $pet->color ?? '-' }}</p>
                        </div>
                        <div class="col-span-2 pt-2 border-t border-gray-200 border-dashed mt-1">
                            <p class="label-text">Microchip / ID Number</p>
                            <p class="value-text font-mono tracking-wider text-gray-700 text-sm">
                                {{ $pet->microchip_id ?? '-' }}
                            </p>
                        </div>
                        @if($pet->distinctive_features)
                        <div class="col-span-2">
                            <p class="label-text">Distinctive Features</p>
                            <p class="text-[10px] text-gray-600 leading-relaxed italic mt-0.5">
                                "{{ Str::limit($pet->distinctive_features, 60) }}"
                            </p>
                        </div>
                        @endif
                    </div>
                </div>

                {{-- Owner Info --}}
                <div class="px-5 pt-2 pb-4">
                    <p class="label-text mb-1">Owner (Emergency Contact)</p>
                    <div class="flex items-center gap-3">
                        <div class="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-[10px] font-bold shrink-0">
                            {{ substr($pet->owner->name ?? 'U', 0, 1) }}
                        </div>
                        <div class="overflow-hidden">
                            <p class="text-sm font-bold text-gray-900 truncate">{{ $pet->owner->name ?? 'Owner Name' }}</p>
                            <p class="text-[10px] text-gray-500 truncate">{{ $pet->owner->email ?? '-' }}</p>
                        </div>
                    </div>
                </div>

                {{-- Footer QR Code --}}
                <div class="bg-gray-900 p-4 flex items-center justify-between mt-auto">
                    {{-- Tambahkan class 'print-white' di sini --}}
                    <div class="text-white/80 print-white">
                        <p class="text-[9px] font-bold uppercase tracking-widest text-[#ff6f61] mb-1">Scan Me</p>
                        <p class="text-[10px] leading-tight">Scan to view full<br>medical profile.</p>
                    </div>
                    <div class="bg-white p-1 rounded-lg shrink-0">
                        {!! QrCode::size(50)->margin(0)->backgroundColor(255,255,255)->color(17, 24, 39)->generate(route('pets.show', $pet->id)) !!}
                    </div>
                </div>
            </div>
        </div>

        {{-- Action Buttons --}}
        <div class="no-print mt-8 flex gap-4">
            <button onclick="window.print()" class="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full font-bold text-sm hover:bg-black transition shadow-xl hover:shadow-2xl hover:-translate-y-1 cursor-pointer">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
                </svg>
                Print / Save PDF
            </button>
            <a href="{{ route('pets.index') }}" class="back-btn flex items-center gap-2 px-6 py-3 bg-white text-gray-700 border border-gray-200 rounded-full font-bold text-sm hover:bg-gray-50 transition shadow-md">
                Back to List
            </a>
        </div>
    </div>

</body>
</html>
