<x-guest-layout>
    <div class="min-h-screen bg-[#FDFDFD]">
        
        {{-- TOP NAVIGATION --}}
        <div class="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between h-16">
                    {{-- Back Button --}}
                    <a href="javascript:void(0)" 
                       onclick="window.history.length > 1 ? window.history.back() : window.location.href='{{ route('home') }}'"
                       class="group inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                        <div class="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-gray-100 flex items-center justify-center transition-colors ring-1 ring-gray-200/50">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                        </div>
                        <span class="hidden sm:inline">Back</span>
</a>

                    
                    {{-- Share Button --}}
                    <a href="https://wa.me/?text=Lihat%20{{ $pet->name }}%20di%20sini!%20🐾%20{{ route('pets.show.public', $pet) }}" 
                       target="_blank"
                       class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 hover:bg-green-100 text-xs font-bold uppercase tracking-wide transition-colors" 
                       title="Share to WhatsApp">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                        <span>Share</span>
                    </a>
                </div>
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                
                {{-- LEFT COLUMN: IMAGE (Span 5 columns) --}}
                <div class="lg:col-span-5 lg:sticky lg:top-24 order-1">
                    <div class="relative group">
                        
                        {{-- Main Image Container --}}
                        <div class="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] w-full rounded-3xl overflow-hidden bg-gray-100 shadow-2xl shadow-gray-200 border border-gray-100">
                            @if ($pet->photo_path)
                                <img src="{{ asset('storage/' . $pet->photo_path) }}" 
                                     alt="{{ $pet->name }}" 
                                     class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105">
                            @else
                                <div class="w-full h-full flex flex-col items-center justify-center text-gray-300 bg-gray-50">
                                    <svg class="w-24 h-24 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                    <span class="font-medium text-sm text-gray-400">No Photo Available</span>
                                </div>
                            @endif

                            {{-- Status Badge (Floating) --}}
                            <div class="absolute top-4 left-4">
                                @if ($pet->status == 'adoptable')
                                    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                                        <span class="relative flex h-2 w-2">
                                          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                          <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                        </span>
                                        Adoptable
                                    </div>
                                @else
                                    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-900/90 backdrop-blur-md shadow-sm text-white text-xs font-bold uppercase tracking-wider">
                                        Adopted
                                    </div>
                                @endif
                            </div>
                        </div>

                        {{-- Decorative Blobs (Softened) --}}
                        <div class="absolute -z-10 top-10 -left-10 w-40 h-40 bg-coral-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                        <div class="absolute -z-10 -bottom-10 -right-10 w-40 h-40 bg-purple-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
                    </div>
                </div>

                {{-- RIGHT COLUMN: INFO (Span 7 columns) --}}
                <div class="lg:col-span-7 space-y-8 order-2">
                    
                    {{-- Header Section --}}
                    <div>
                        <div class="flex flex-wrap items-center gap-2 mb-3">
                            <span class="px-3 py-1 rounded-md bg-coral-50 text-coral-600 text-xs font-bold uppercase tracking-wide border border-coral-100">
                                {{ $pet->species }}
                            </span>
                            @if($pet->breed)
                                <span class="px-3 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wide border border-gray-200">
                                    {{ $pet->breed }}
                                </span>
                            @endif
                        </div>
                        <h1 class="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight leading-none mb-2">
                            {{ $pet->name }}
                        </h1>
                        <p class="text-gray-500 text-lg">Looking for a forever home</p>
                    </div>

                    {{-- Stats Grid (Clean Look) --}}
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {{-- Helper Component for Stat Box --}}
                        <div class="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center justify-center text-center">
                            <span class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Gender</span>
                            <div class="flex items-center gap-1 font-bold text-gray-900">
                                @if($pet->gender == 'male')
                                    <svg class="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4v6h-2V7.425l-3.975 3.95q.475.7.725 1.488Q15 13.65 15 14.5q0 2.3-1.6 3.9Q11.8 20 9.5 20q-2.3 0-3.9-1.6Q4 16.8 4 14.5q0-2.3 1.6-3.9Q7.2 9 9.5 9q.85 0 1.638.25q.787.25 1.487.725L16.575 6H14V4ZM9.5 11q-1.45 0-2.475 1.025Q6 13.05 6 14.5q0 1.45 1.025 2.475Q8.05 18 9.5 18q1.45 0 2.475-1.025Q13 15.95 13 14.5q0-1.45-1.025-2.475Q10.95 11 9.5 11Z"/></svg>
                                    Male
                                @elseif($pet->gender == 'female')
                                    <svg class="w-4 h-4 text-pink-500" fill="currentColor" viewBox="0 0 24 24"><path d="M11 21v-2H9v-2h2v-2.1q-1.975-.35-3.238-1.888Q6.5 11.575 6.5 9.5q0-2.3 1.6-3.9Q9.7 4 12 4q2.3 0 3.9 1.6 1.6 1.6 1.6 3.9 0 2.075-1.263 3.612Q14.975 14.65 13 15v2.1h2v2h-2v2Zm1-9.5q1.45 0 2.475-1.025Q15.5 9.45 15.5 8q0-1.45-1.025-2.475Q13.45 4.5 12 4.5q-1.45 0-2.475 1.025Q8.5 6.55 8.5 8q0 1.45 1.025 2.475Q10.55 11.5 12 11.5Z"/></svg>
                                    Female
                                @else
                                    Unknown
                                @endif
                            </div>
                        </div>

                        <div class="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center justify-center text-center">
                            <span class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Age</span>
                            <span class="font-bold text-gray-900">{{ $pet->date_of_birth ? $pet->date_of_birth->diffForHumans(null, true) : '-' }}</span>
                        </div>

                        <div class="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center justify-center text-center">
                            <span class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Color</span>
                            <span class="font-bold text-gray-900 truncate w-full">{{ $pet->color ?? '-' }}</span>
                        </div>

                        <div class="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center justify-center text-center">
                            <span class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Microchip</span>
                            <span class="font-bold text-gray-900">{{ $pet->microchip_id ? 'Yes' : 'No' }}</span>
                        </div>
                    </div>

                    {{-- Description --}}
                    <div class="prose prose-coral max-w-none">
                        <h3 class="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4">
                            About {{ $pet->name }}
                        </h3>
                        <p class="text-gray-600 leading-relaxed whitespace-pre-line">
                            {{ $pet->distinctive_features ?? 'No additional description available for this pet.' }}
                        </p>
                    </div>

                    {{-- Shelter Info Card --}}
                    @if($pet->shelter)
                    <div class="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                        <div class="w-16 h-16 rounded-xl bg-gradient-to-br from-coral-500 to-orange-500 text-white flex items-center justify-center text-2xl font-bold shrink-0">
                            {{ substr($pet->shelter->name, 0, 1) }}
                        </div>
                        <div class="flex-1 min-w-0">
                            <p class="text-xs font-bold text-gray-400 uppercase mb-1">Currently at</p>
                            <h4 class="text-lg font-bold text-gray-900 truncate">{{ $pet->shelter->name }}</h4>
                            <p class="text-sm text-gray-500 truncate mb-1">{{ $pet->shelter->address }}</p>
                        </div>
                        <a href="{{ route('shelters.show', $pet->shelter) }}" 
                           class="hidden sm:inline-flex px-4 py-2 rounded-lg bg-gray-50 text-gray-600 font-semibold text-sm hover:bg-coral-50 hover:text-coral-600 transition-colors">
                            Profile
                        </a>
                    </div>
                    @endif

                    <div class="border-t border-gray-100 pt-8"></div>

                    {{-- ACTION BUTTONS SECTION --}}
                    <div class="space-y-4">
                        @auth
                            @if ($pet->status == 'adoptable')
                                <form method="POST" action="{{ route('pets.adopt', $pet) }}">
                                    @csrf
                                    <button type="submit" 
                                            onclick="return confirm('Are you sure you want to submit an adoption request for {{ $pet->name }}?')"
                                            class="w-full group relative flex items-center justify-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg shadow-xl shadow-gray-200 hover:shadow-2xl hover:bg-coral-600 transition-all duration-300 transform hover:-translate-y-1">
                                        <span>Submit Adoption Request</span>
                                        <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                                    </button>
                                </form>
                                <p class="text-center text-xs text-gray-400">
                                    Usually responds within 24 hours
                                </p>
                            @else
                                <button disabled class="w-full py-4 bg-gray-100 text-gray-400 font-bold rounded-2xl cursor-not-allowed border border-gray-200">
                                    Adopted
                                </button>
                            @endif
                        @else
                            {{-- Guest View CTA --}}
                            <div class="relative overflow-hidden rounded-3xl bg-gray-900 p-8 text-center shadow-2xl shadow-gray-200">
                                {{-- Background Pattern --}}
                                <div class="absolute top-0 left-0 -ml-10 -mt-10 h-40 w-40 rounded-full bg-coral-500/20 blur-3xl"></div>
                                <div class="absolute bottom-0 right-0 -mr-10 -mb-10 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl"></div>
                                
                                <div class="relative z-10">
                                    <h3 class="text-2xl font-bold text-white mb-2">Want to adopt {{ $pet->name }}?</h3>
                                    <p class="text-gray-400 mb-6 max-w-sm mx-auto">Create a free account to contact the shelter and start the adoption process.</p>
                                    
                                    <div class="flex flex-col sm:flex-row gap-3 justify-center">
                                        <a href="{{ route('register') }}" class="px-8 py-3 bg-white text-gray-900 font-bold rounded-xl hover:bg-coral-50 transition-colors">
                                            Create Account
                                        </a>
                                        <a href="{{ route('login') }}" class="px-8 py-3 bg-transparent border border-gray-700 text-white font-bold rounded-xl hover:bg-gray-800 transition-colors">
                                            Log In
                                        </a>
                                    </div>
                                </div>
                            </div>
                        @endauth
                    </div>

                </div>
            </div>
        </div>
    </div>

    {{-- Minimal Animation CSS --}}
    <style>
        @keyframes blob {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
            animation: blob 10s infinite ease-in-out;
        }
        .animation-delay-2000 {
            animation-delay: 4s;
        }
    </style>
</x-guest-layout>
