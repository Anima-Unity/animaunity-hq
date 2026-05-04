<x-app-layout>
    <x-slot name="header">
        {{-- BACKGROUND PATTERN --}}
        <div class="relative bg-white border-b border-gray-100 pb-6 overflow-hidden">
            <div class="absolute inset-0 opacity-[0.03]" style="background-image: radial-gradient(#FF6F61 1px, transparent 1px); background-size: 10px 10px;"></div>
            
            <div class="relative z-10 flex flex-col gap-6">
                
                {{-- Breadcrumbs (Pill Container) --}}
                <div class="flex">
                    <nav class="flex px-4 py-2 text-gray-700 border border-gray-200 rounded-full bg-white/80 backdrop-blur-sm shadow-sm" aria-label="Breadcrumb">
                        <ol class="inline-flex items-center space-x-1 md:space-x-2 text-xs font-bold">
                            <li class="inline-flex items-center">
                                <a href="{{ route('admin.dashboard') }}" class="inline-flex items-center text-gray-400 hover:text-coral-600 transition-colors">
                                    🏠
                                </a>
                            </li>
                            <li>
                                <div class="flex items-center">
                                    <span class="text-gray-300 mx-1">/</span>
                                    <a href="#" class="text-gray-500 hover:text-coral-600 transition-colors">Admin</a>
                                </div>
                            </li>
                            <li>
                                <div class="flex items-center">
                                    <span class="text-gray-300 mx-1">/</span>
                                    <a href="{{ route('admin.campaigns.index') }}" class="text-gray-500 hover:text-coral-600 transition-colors">Campaigns</a>
                                </div>
                            </li>
                            <li aria-current="page">
                                <div class="flex items-center">
                                    <span class="text-gray-300 mx-1">/</span>
                                    <span class="text-coral-600 font-extrabold bg-coral-50 px-2 py-0.5 rounded-full">Edit #{{ $campaign->id }}</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div class="flex items-center gap-3">
                        {{-- Icon Emoji --}}
                        <div class="w-12 h-12 bg-pastel-orange-50 rounded-field flex items-center justify-center border border-pastel-orange-100 shadow-sm text-2xl">
                            ✏️
                        </div>
                        <div>
                            <h2 class="font-extrabold text-2xl text-gray-900 leading-tight tracking-tight">
                                {{ __('Edit Campaign') }}
                            </h2>
                            <p class="text-sm text-gray-500 mt-1 font-medium">
                                Perbarui informasi: <span class="font-bold text-coral-600">"{{ Str::limit($campaign->title, 30) }}"</span>
                            </p>
                        </div>
                    </div>
                    
                    {{-- Action Button (Back) --}}
                    <a href="{{ route('admin.campaigns.index') }}" 
                       class="inline-flex items-center justify-center px-4 py-2.5 border border-gray-200 rounded-field font-bold text-xs text-gray-600 bg-white hover:bg-gray-50 hover:text-coral-600 hover:border-coral-200 transition-all shadow-sm gap-2">
                        <span>❌</span>
                        {{ __('Batal') }}
                    </a>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50 min-h-screen">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {{-- 
                Form Partial Included Here 
                (Tanpa wrapper bg-white agar grid layout dari form berfungsi maksimal)
            --}}
            @include('components.pages.admin.campaigns._form', ['campaign' => $campaign])
        </div>
    </div>
</x-app-layout>
