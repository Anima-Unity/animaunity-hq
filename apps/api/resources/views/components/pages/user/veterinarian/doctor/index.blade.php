@auth
    {{-- JIKA USER LOGIN: Gunakan app-layout --}}
    <x-app-layout>
        {{-- Slot header Neo-Brutalism Style --}}
        <x-slot name="header">
            <div class="flex items-center gap-4 py-2">
                <div class="w-12 h-12 bg-[#06D6A0] border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0px_#1A1A2E] flex items-center justify-center text-2xl rotate-3 hover:rotate-0 transition-transform cursor-default">
                    🩺
                </div>
                <div>
                    <h2 class="text-3xl font-black text-[#1A1A2E] uppercase tracking-tighter leading-none">
                        Direktori <span class="text-[#EF476F]">Dokter.</span>
                    </h2>
                    <p class="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1">
                        Anima Unity Vet Network
                    </p>
                </div>
            </div>
        </x-slot>

        {{-- Bungkus partial dengan background warna tema agar serasi --}}
        <div class="bg-[#FFF8F0] min-h-screen">
            @include('components.pages.user.veterinarian.doctor.partials.content-index')
        </div>

    </x-app-layout>
@else
    {{-- JIKA GUEST: Gunakan guest-layout --}}
    <x-guest-layout>
        
        {{-- Tambahkan pt-20/24 agar tidak ketutupan navbar global saat mode guest --}}
        <div class="pt-20 lg:pt-24 min-h-screen bg-[#FFF8F0] selection:bg-[#EF476F] selection:text-white">
            @include('components.pages.user.veterinarian.doctor.partials.content-index')
        </div>

    </x-guest-layout>
@endauth
