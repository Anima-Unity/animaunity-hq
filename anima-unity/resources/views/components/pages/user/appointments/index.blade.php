<x-app-layout>
    <div class="relative min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
        {{-- Decorative Background --}}
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="absolute top-0 left-1/4 w-96 h-96 bg-purple-brand-100/30 rounded-full blur-3xl"></div>
            <div class="absolute bottom-0 right-1/4 w-80 h-80 bg-coral-100/20 rounded-full blur-3xl"></div>
        </div>

        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            
            {{-- Header Section --}}
            <div class="mb-8">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div>
                        <div class="flex items-center gap-3 mb-2">
                            <div class="w-12 h-12 bg-gradient-to-br from-purple-brand-500 to-coral-500 rounded-2xl flex items-center justify-center shadow-lg">
                                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
                                </svg>
                            </div>
                            <h1 class="text-3xl sm:text-4xl font-bold text-gray-900">Janji Temu Saya</h1>
                        </div>
                        <p class="text-gray-600 ml-15">Riwayat dan status appointment Anda dengan dokter</p>
                    </div>

                    {{-- Quick Stats --}}
                    <div class="flex gap-3">
                        <div class="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-200 min-w-[100px]">
                            <div class="text-2xl font-bold text-amber-600">{{ $myAppointments->where('status', 'pending')->count() }}</div>
                            <div class="text-xs text-gray-600">Menunggu</div>
                        </div>
                        <div class="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-200 min-w-[100px]">
                            <div class="text-2xl font-bold text-green-600">{{ $myAppointments->where('status', 'confirmed')->count() }}</div>
                            <div class="text-xs text-gray-600">Terkonfirmasi</div>
                        </div>
                        <div class="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-200 min-w-[100px]">
                            <div class="text-2xl font-bold text-gray-600">{{ $myAppointments->count() }}</div>
                            <div class="text-xs text-gray-600">Total</div>
                        </div>
                    </div>
                </div>

                {{-- CTA Banner --}}
                <div class="bg-gradient-to-r from-purple-brand-500 via-purple-brand-600 to-coral-500 rounded-2xl p-6 shadow-lg relative overflow-hidden">
                    <div class="absolute inset-0 bg-grid-white/5"></div>
                    <div class="relative flex items-center justify-between gap-4">
                        <div class="flex-1">
                            <h3 class="text-white font-bold text-lg mb-1">Butuh Konsultasi?</h3>
                            <p class="text-purple-brand-50 text-sm">Buat janji temu dengan dokter hewan profesional kami</p>
                        </div>
                        <a href="{{ route('doctors.index') }}" 
                           class="flex-shrink-0 inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-purple-brand-600 font-bold px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                            </svg>
                            Buat Appointment
                        </a>
                    </div>
                </div>
            </div>

            {{-- Filter Tabs --}}
            <div class="mb-6 bg-white rounded-2xl shadow-sm border border-gray-200 p-2">
                <div class="flex flex-wrap gap-2">
                    <button class="flex-1 sm:flex-none px-6 py-2.5 bg-purple-brand-100 text-purple-brand-700 rounded-xl text-sm font-semibold hover:bg-purple-brand-200 transition-colors">
                        Semua ({{ $myAppointments->count() }})
                    </button>
                    <button class="flex-1 sm:flex-none px-6 py-2.5 bg-gray-50 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors">
                        Menunggu ({{ $myAppointments->where('status', 'pending')->count() }})
                    </button>
                    <button class="flex-1 sm:flex-none px-6 py-2.5 bg-gray-50 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors">
                        Terkonfirmasi ({{ $myAppointments->where('status', 'confirmed')->count() }})
                    </button>
                    <button class="flex-1 sm:flex-none px-6 py-2.5 bg-gray-50 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors">
                        Selesai
                    </button>
                </div>
            </div>

            {{-- Appointments Timeline --}}
            <div class="space-y-4">
                @forelse ($myAppointments as $index => $appointment)
                    <div class="group bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-purple-brand-200 transition-all duration-300 overflow-hidden">
                        {{-- Status Bar --}}
                        <div class="h-2 
                            @if($appointment->status == 'pending') bg-gradient-to-r from-amber-400 to-amber-500
                            @elseif($appointment->status == 'confirmed') bg-gradient-to-r from-green-400 to-green-500
                            @elseif($appointment->status == 'cancelled') bg-gradient-to-r from-red-400 to-red-500
                            @else bg-gradient-to-r from-gray-400 to-gray-500
                            @endif
                        "></div>

                        <div class="p-6">
                            <div class="flex flex-col lg:flex-row gap-6">
                                
                                {{-- Left: Doctor Info --}}
                                <div class="flex items-start gap-4 flex-1">
                                    <div class="relative flex-shrink-0">
                                        <img src="{{ $appointment->doctorProfile->user->profile_photo_url }}" 
                                             alt="{{ $appointment->doctorProfile->user->name }}"
                                             class="w-16 h-16 rounded-2xl object-cover border-2 border-purple-brand-100 shadow-md group-hover:scale-105 transition-transform">
                                        
                                        {{-- Verified Badge --}}
                                        <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white shadow-sm flex items-center justify-center">
                                            <svg class="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                                            </svg>
                                        </div>
                                    </div>
                                    
                                    <div class="flex-1">
                                        <div class="flex items-start justify-between gap-4 mb-3">
                                            <div>
                                                <h3 class="text-lg font-bold text-gray-900 mb-1">
                                                    {{ $appointment->doctorProfile->user->name }}
                                                </h3>
                                                <div class="flex items-center gap-2 text-sm text-gray-600">
                                                    <svg class="w-4 h-4 text-purple-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                                    </svg>
                                                    <span class="font-medium">{{ $appointment->doctorProfile->specialization ?? 'Dokter Hewan Umum' }}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {{-- Pet Info --}}
                                        <div class="flex items-center gap-3 bg-gradient-to-r from-coral-50 to-purple-brand-50 rounded-xl p-3 mb-3">
                                            <div class="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                                                <svg class="w-5 h-5 text-coral-500" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z"/>
                                                </svg>
                                            </div>
                                            <div>
                                                <div class="text-xs text-gray-600 font-medium">Peliharaan</div>
                                                <div class="text-sm font-bold text-gray-900">{{ $appointment->pet->name }}</div>
                                            </div>
                                        </div>

                                        {{-- Notes --}}
                                        @if($appointment->notes)
                                        <div class="bg-gray-50 rounded-xl p-4">
                                            <div class="flex items-start gap-2 mb-2">
                                                <svg class="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                                </svg>
                                                <span class="text-xs font-semibold text-gray-700">Catatan Anda:</span>
                                            </div>
                                            <p class="text-sm text-gray-600 leading-relaxed ml-6">{{ $appointment->notes }}</p>
                                        </div>
                                        @endif
                                    </div>
                                </div>

                                {{-- Right: Schedule & Status --}}
                                <div class="flex flex-col items-stretch lg:items-end gap-4 lg:border-l lg:border-gray-200 lg:pl-6 min-w-[240px]">
                                    {{-- Schedule Box --}}
                                    <div class="bg-gradient-to-br from-purple-brand-50 to-coral-50 rounded-xl p-4 border border-purple-brand-100">
                                        <div class="flex items-center gap-2 text-purple-brand-700 mb-3">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                            </svg>
                                            <span class="text-xs font-bold uppercase tracking-wide">Jadwal</span>
                                        </div>
                                        <div class="text-2xl font-bold text-gray-900 mb-1">
                                            {{ \Carbon\Carbon::parse($appointment->appointment_date)->format('d M Y') }}
                                        </div>
                                        <div class="flex items-center gap-2 text-gray-700">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                            </svg>
                                            <span class="text-sm font-semibold">{{ \Carbon\Carbon::parse($appointment->start_time)->format('H:i') }} WIB</span>
                                        </div>
                                    </div>

                                    {{-- Status Badge --}}
                                    <div class="text-center lg:text-right">
                                        @if($appointment->status == 'pending')
                                            <div class="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-3 rounded-xl text-sm font-bold shadow-sm">
                                                <div class="relative flex h-3 w-3">
                                                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                                    <span class="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                                                </div>
                                                Menunggu Konfirmasi
                                            </div>
                                            <p class="text-xs text-gray-500 mt-2">Dokter akan mengkonfirmasi segera</p>
                                        @elseif($appointment->status == 'confirmed')
                                            <div class="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-3 rounded-xl text-sm font-bold shadow-sm">
                                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                                                </svg>
                                                Terkonfirmasi
                                            </div>
                                            <p class="text-xs text-gray-500 mt-2">Appointment siap dilaksanakan</p>
                                        @elseif($appointment->status == 'cancelled')
                                            <div class="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-3 rounded-xl text-sm font-bold shadow-sm">
                                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
                                                </svg>
                                                Dibatalkan
                                            </div>
                                            <p class="text-xs text-gray-500 mt-2">Appointment tidak dapat dilanjutkan</p>
                                        @else
                                            <div class="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-3 rounded-xl text-sm font-bold shadow-sm">
                                                {{ ucfirst($appointment->status) }}
                                            </div>
                                        @endif
                                    </div>

                                    {{-- Action Button --}}
                                    @if($appointment->status == 'confirmed')
                                    <a href="#" class="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-brand-500 to-purple-brand-600 hover:from-purple-brand-600 hover:to-purple-brand-700 text-white font-semibold px-5 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                        </svg>
                                        Detail
                                    </a>
                                    @endif
                                </div>
                            </div>
                        </div>

                        {{-- Timeline Connector (except last item) --}}
                        @if(!$loop->last)
                        <div class="flex justify-center -mt-2 pb-4">
                            <svg class="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                            </svg>
                        </div>
                        @endif
                    </div>
                @empty
                    {{-- Empty State --}}
                    <div class="bg-white rounded-3xl shadow-sm border-2 border-dashed border-gray-200 p-16 text-center">
                        <div class="relative inline-block mb-6">
                            <div class="w-24 h-24 bg-gradient-to-br from-purple-brand-50 to-coral-50 rounded-3xl flex items-center justify-center">
                                <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                                </svg>
                            </div>
                            <div class="absolute -top-2 -right-2 w-6 h-6 bg-purple-brand-100 rounded-full"></div>
                            <div class="absolute -bottom-2 -left-2 w-8 h-8 bg-coral-100 rounded-full"></div>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-2">Belum Ada Appointment</h3>
                        <p class="text-gray-500 max-w-md mx-auto mb-8">
                            Anda belum memiliki janji temu dengan dokter. Mulai konsultasi dengan membuat appointment sekarang!
                        </p>
                        <a href="{{ route('doctors.index') }}" 
                           class="inline-flex items-center gap-2 bg-gradient-to-r from-purple-brand-500 to-purple-brand-600 hover:from-purple-brand-600 hover:to-purple-brand-700 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                            </svg>
                            Buat Appointment Pertama
                        </a>
                    </div>
                @endforelse
            </div>
        </div>
    </div>
</x-app-layout>

<style>
/* Grid Pattern */
.bg-grid-white\/5 {
    background-image: 
        linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
    background-size: 30px 30px;
}

/* Smooth Transitions */
* {
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Focus States */
button:focus-visible,
a:focus-visible {
    outline: 2px solid #A076F9;
    outline-offset: 2px;
}

/* Ping Animation */
@keyframes ping {
    75%, 100% {
        transform: scale(2);
        opacity: 0;
    }
}

.animate-ping {
    animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}
</style>