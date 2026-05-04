<x-app-layout>
    {{-- SUB-HEADER (Neo-Brutalism Sticky) --}}
    <x-slot name="header">
        <div class="fixed top-20 left-0 right-0 z-40 bg-white border-b-[5px] border-[#1A1A2E] py-4 shadow-[0_5px_0px_#FFD166] transition-all">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4">
                        {{-- Gear Icon Block --}}
                        <div class="w-12 h-12 rounded-2xl bg-[#118AB2] border-[3px] border-[#1A1A2E] shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center text-2xl rotate-[5deg] hover:rotate-[180deg] transition-all duration-700">
                            ⚙️
                        </div>
                        <div>
                            <h2 class="font-black text-xl sm:text-2xl text-[#1A1A2E] uppercase tracking-tighter leading-none">
                                Pengaturan Akun
                            </h2>
                            <div class="flex items-center gap-2 mt-1">
                                <span class="w-2 h-2 rounded-full bg-[#06D6A0] border border-[#1A1A2E] animate-pulse"></span>
                                <p class="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    Kelola Data & Privasi
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    {{-- Secure Badge --}}
                    <div class="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#06D6A0] border-[3px] border-[#1A1A2E] rounded-xl shadow-[4px_4px_0_#1A1A2E] rotate-[-2deg]">
                        <span class="text-sm">🔒</span>
                        <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest">Secure Session</span>
                    </div>
                </div>
            </div>
        </div>
    </x-slot>

    {{-- MAIN CONTAINER --}}
    <div class="relative min-h-[100svh] font-sans overflow-x-hidden pt-44 lg:pt-52 pb-24" style="background-color: #FFF8F0;">
        
        {{-- DECORATIVE BACKGROUND --}}
        <div class="fixed inset-0 pointer-events-none select-none z-0 opacity-[0.08]" 
             style="background-image: radial-gradient(#1A1A2E 1.5px, transparent 1.5px); background-size: 30px 30px;">
        </div>

        <div class="relative max-w-7xl mx-auto sm:px-6 lg:px-8 z-10">
            
            <div class="grid grid-cols-1 xl:grid-cols-3 gap-10 xl:gap-12 items-start px-4 sm:px-0">
                
                {{-- COLUMN 1: Profile Information (Main Focus) --}}
                <div class="xl:col-span-2 space-y-10">
                    
                    {{-- WRAPPER: Update Profile Form --}}
                    <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[3rem] p-6 sm:p-10 shadow-[12px_12px_0px_#118AB2] relative rotate-[-0.5deg]">
                        
                        {{-- Tape Label --}}
                        <div class="absolute -top-4 left-8 sm:left-12 px-5 py-2 bg-[#FFD166] border-[3px] border-[#1A1A2E] rotate-[-3deg] z-20 shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
                            <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-[0.2em] leading-none">DATA PRIBADI</span>
                        </div>

                        {{-- Icon Accent --}}
                        <div class="absolute -top-6 right-8 w-16 h-16 bg-[#118AB2] border-[4px] border-[#1A1A2E] rounded-full flex items-center justify-center text-3xl shadow-[4px_4px_0_#1A1A2E] rotate-[10deg] z-10">
                            👤
                        </div>

                        <div class="pt-4">
                            @include('components.pages.user.profile.partials.update-profile-information-form')
                        </div>
                    </div>
                </div>

                {{-- COLUMN 2: Security & Danger Zone --}}
                <div class="xl:col-span-1 space-y-10 xl:sticky xl:top-48">
                    
                    {{-- WRAPPER: Update Password --}}
                    <div class="bg-[#F0F9FF] border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-6 sm:p-8 shadow-[10px_10px_0px_#06D6A0] relative rotate-[1deg]">
                        
                        {{-- Tape Label --}}
                        <div class="absolute -top-4 right-8 px-5 py-2 bg-[#06D6A0] border-[3px] border-[#1A1A2E] rotate-[3deg] z-20 shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
                            <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-[0.2em] leading-none">KEAMANAN</span>
                        </div>

                        <div class="pt-4">
                            @include('components.pages.user.profile.partials.update-password-form')
                        </div>
                    </div>

                    {{-- WRAPPER: Delete User --}}
                    <div class="bg-[#FFF5F4] border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-6 sm:p-8 shadow-[10px_10px_0px_#EF476F] relative rotate-[-1deg] group">
                        
                        {{-- Tape Label --}}
                        <div class="absolute -top-4 left-8 px-5 py-2 bg-[#EF476F] border-[3px] border-[#1A1A2E] rotate-[-2deg] z-20 shadow-[4px_4px_0_#1A1A2E] flex items-center justify-center whitespace-nowrap">
                            <span class="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none">DANGER ZONE</span>
                        </div>

                        {{-- Alert Icon Background --}}
                        <div class="absolute -bottom-4 -right-4 text-7xl opacity-10 group-hover:scale-110 transition-transform pointer-events-none">
                            ⚠️
                        </div>

                        <div class="pt-4 relative z-10">
                            @include('components.pages.user.profile.partials.delete-user-form')
                        </div>
                    </div>
                    
                    {{-- Footer Links (Sticker Box) --}}
                    <div class="bg-white border-[3px] border-[#1A1A2E] rounded-xl p-4 text-center shadow-[4px_4px_0_#E5E7EB] hover:shadow-[4px_4px_0_#FFD166] hover:-translate-y-1 transition-all">
                        <a href="#" class="text-[10px] text-[#1A1A2E] hover:text-[#EF476F] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                            <span>🆘</span> Butuh Bantuan? Hubungi Support
                        </a>
                    </div>
                </div>

            </div>
        </div>
    </div>
</x-app-layout>
