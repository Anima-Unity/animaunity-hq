<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="scroll-smooth">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ config('app.name', 'Anima Unity') }}</title>
    
    {{-- SEO Tools --}}
    {!! \Artesaos\SEOTools\Facades\SEOTools::generate() !!}

    {{-- Favicon (Opsional, jika ada) --}}
    {{-- <link rel="icon" href="{{ asset('favicon.ico') }}"> --}}

    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="font-sans antialiased bg-gray-50 text-gray-800 overflow-x-hidden">
    
    <div class="min-h-screen flex flex-col relative">
        
        <x-pages.landing.header />
        
        <main>

            <x-pages.landing.hero id="home"/>
            <x-pages.landing.services id="services" />
            <x-pages.landing.about id="about" />
            <x-pages.landing.cta id="contact"/>
        </main>
        
        <x-pages.landing.footer />

    </div>
    
</body>
</html>
