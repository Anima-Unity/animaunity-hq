<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="scroll-smooth">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    
    <title>{{ config('app.name', 'Anima Unity') }} - @yield('title', 'Connecting Rescuers & Animals')</title>
    <meta name="description" content="@yield('meta_description', 'Platform komunitas untuk pelaporan dan penyelamatan hewan.')">
    
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=plus-jakarta-sans:400,500,600,700,800&display=swap" rel="stylesheet" />

    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @stack('styles')

    <style>
        /* Flash alert: mulai dari opacity 0, transition untuk fade-in & fade-out */
        .flash-alert {
            opacity: 0;
            transition: opacity 0.4s ease, max-height 0.4s ease, margin 0.4s ease, padding 0.4s ease;
            max-height: 200px;
            overflow: hidden;
        }
    </style>
</head>
<body class="antialiased text-gray-900 relative bg-[#FFF8F0] overflow-x-hidden selection:bg-coral-500 selection:text-white">

    <x-pages.landing.header />

    <div class="relative flex flex-col min-h-[100svh]">
        
        <main class="flex-grow w-full">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-[60]">

                @if (session('success'))
                    <div id="flash-success" class="flash-alert mt-28 mb-4 rounded-2xl bg-white border-[3px] border-[#06D6A0] p-4 text-sm text-[#06D6A0] font-black uppercase tracking-wider shadow-[4px_4px_0px_#06D6A0] flex items-center gap-2">
                        <span>✅</span> {{ session('success') }}
                    </div>
                @endif

                @if (session('error'))
                    <div id="flash-error" class="flash-alert mt-28 mb-4 rounded-2xl bg-white border-[3px] border-[#EF476F] p-4 text-sm text-[#EF476F] font-black uppercase tracking-wider shadow-[4px_4px_0px_#EF476F] flex items-center gap-2">
                        <span>❌</span> {{ session('error') }}
                    </div>
                @endif
            </div>

            {{ $slot }}
        </main>

        <footer class="w-full py-8 border-t-[3px] border-dashed border-gray-200 bg-white/30 backdrop-blur-sm">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div class="flex items-center gap-2">
                    <span class="text-xl">🐾</span>
                    <p class="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                        &copy; {{ date('Y') }} <span class="text-gray-700">Anima Unity Platform</span>
                    </p>
                </div>
                
                <div class="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <a href="#" class="hover:text-coral-500 transition-colors">Privacy Policy</a>
                    <a href="#" class="hover:text-coral-500 transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    </div>

    @stack('scripts')

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            // Fungsi dismiss untuk satu alert element
            function initFlashAlert(el) {
                if (!el) return;

                // Fade-in: pakai double rAF agar browser render dulu sebelum transition jalan
                requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                        el.style.opacity = '1';
                    });
                });

                // Fade-out setelah 2.5 detik
                setTimeout(function () {
                    el.style.opacity = '0';
                    el.style.maxHeight = '0';
                    el.style.marginTop = '0';
                    el.style.marginBottom = '0';
                    el.style.paddingTop = '0';
                    el.style.paddingBottom = '0';

                    // Hapus dari DOM setelah transisi selesai (400ms)
                    setTimeout(function () { el.remove(); }, 400);
                }, 2500);
            }

            initFlashAlert(document.getElementById('flash-success'));
            initFlashAlert(document.getElementById('flash-error'));
        });
    </script>
</body>
</html>
