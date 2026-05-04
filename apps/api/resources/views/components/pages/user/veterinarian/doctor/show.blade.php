@auth
    {{-- JIKA USER LOGIN: Gunakan app-layout --}}
    <x-app-layout>
        {{-- Slot header untuk app-layout --}}
        <x-slot name="header">
            <h2 class="font-semibold text-xl text-gray-800 leading-tight">
                {{ __('Profil Dokter: ') }} {{ $doctorProfile->user->name }}
            </h2>
        </x-slot>

        {{-- Masukkan konten halaman dari file partial --}}
        @include('components.pages.user.veterinarian.doctor.partials.content-show')

    </x-app-layout>
@else
    {{-- JIKA GUEST: Gunakan guest-layout --}}
    <x-guest-layout>
    
        {{-- Masukkan konten halaman dari file partial --}}
        @include('components.pages.user.veterinarian.doctor.partials.content-show')

    </x-guest-layout>
@endauth

