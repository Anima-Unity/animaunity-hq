<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title>{{ config('app.name', 'Anima Unity') }}</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- Scripts -->
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    </head>

    <body class="font-sans antialiased bg-white">
        <div class="min-h-screen flex flex-col">
            
            {{-- ======== NAVIGATION BAR ======== --}}
            @include('layouts.navigation')

            {{-- ======== PAGE WRAPPER (kasih jarak buat nav fixed) ======== --}}
            <div class="pt-16"> {{-- ubah nilai sesuai tinggi navbar lo, misal pt-20 kalau nav lebih tinggi --}}
                
                {{-- ======== PAGE HEADER ======== --}}
                @isset($header)
                    <header class="bg-white shadow">
                        <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                            {{ $header }}
                        </div>
                    </header>
                @endisset

                {{-- ======== PAGE CONTENT ======== --}}
                <main>
                  @if (session('status'))
                    <div x-data="{ show: true }"
                         x-show="show"
                         x-init="setTimeout(() => show = false, 4000)" {{-- Hilang otomatis setelah 4 detik --}}
                         x-transition:enter="transform ease-out duration-300 transition"
                         x-transition:enter-start="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
                         x-transition:enter-end="translate-y-0 opacity-100 sm:translate-x-0"
                         x-transition:leave="transition ease-in duration-200"
                         x-transition:leave-start="opacity-100"
                         x-transition:leave-end="opacity-0 translate-x-2"
                         style="display: none;"
                         class="fixed top-24 right-4 z-50 w-full max-w-sm">
                         
                        {{-- Card Design --}}
                        <div class="bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-green-100 p-4 flex items-start gap-4 ring-1 ring-gray-900/5">
                            
                            {{-- Icon Success --}}
                            <div class="flex-shrink-0 w-10 h-10 bg-green-50 rounded-full flex items-center justify-center border border-green-100">
                                <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                
                            {{-- Content --}}
                            <div class="flex-1 pt-0.5">
                                <h3 class="text-sm font-bold text-gray-900">Berhasil!</h3>
                                <p class="text-sm text-gray-500 mt-0.5 leading-relaxed">
                                    {{ session('status') }}
                                </p>
                            </div>
                
                            {{-- Close Button (Manual) --}}
                            <button @click="show = false" class="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-50 transition-colors">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>
                    </div>
                    @endif

                  {{ $slot }}
                </main>

            </div>
        </div>
        
        <x-ui.confirm-modal />
    </body>
</html>