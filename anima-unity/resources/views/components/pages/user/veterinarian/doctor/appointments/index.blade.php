<x-app-layout>
    <div class="relative min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
        {{-- Decorative Background --}}
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="absolute top-0 right-1/4 w-96 h-96 bg-purple-brand-100/30 rounded-full blur-3xl"></div>
            <div class="absolute bottom-0 left-1/4 w-80 h-80 bg-coral-100/20 rounded-full blur-3xl"></div>
        </div>

        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            
            {{-- Header Section --}}
            <div class="mb-8">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div class="flex items-center gap-3 mb-2">
                            <div class="w-12 h-12 bg-gradient-to-br from-purple-brand-500 to-coral-500 rounded-2xl flex items-center justify-center shadow-lg">
                                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                </svg>
                            </div>
                            <h1 class="text-3xl sm:text-4xl font-bold text-gray-900">Manajemen Janji Temu</h1>
                        </div>
                        <p class="text-gray-600 ml-15">Kelola dan konfirmasi appointment dari pasien Anda</p>
                    </div>

                    {{-- Quick Stats --}}
                    <div class="flex gap-3">
                        <div class="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-200">
                            <div class="text-2xl font-bold text-purple-brand-600">{{ $appointments->where('status', 'pending')->count() }}</div>
                            <div class="text-xs text-gray-600">Pending</div>
                        </div>
                        <div class="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-200">
                            <div class="text-2xl font-bold text-green-600">{{ $appointments->where('status', 'confirmed')->count() }}</div>
                            <div class="text-xs text-gray-600">Confirmed</div>
                        </div>
                        <div class="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-200">
                            <div class="text-2xl font-bold text-gray-600">{{ $appointments->count() }}</div>
                            <div class="text-xs text-gray-600">Total</div>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Success Alert --}}
            @if(session('success'))
                <div class="mb-6 animate-slide-down">
                    <div class="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-xl p-4 shadow-sm">
                        <div class="flex items-start gap-3">
                            <div class="flex-shrink-0">
                                <svg class="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                                </svg>
                            </div>
                            <div class="flex-1">
                                <h3 class="text-sm font-semibold text-green-900">Berhasil!</h3>
                                <p class="text-sm text-green-700 mt-1">{{ session('success') }}</p>
                            </div>
                            <button onclick="this.parentElement.parentElement.parentElement.remove()" class="flex-shrink-0 text-green-600 hover:text-green-800">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            @endif

            {{-- Filters & Search --}}
            <div class="mb-6 bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
                <div class="flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div class="flex items-center gap-3">
                        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
                        </svg>
                        <span class="text-sm font-medium text-gray-700">Filter:</span>
                        <div class="flex gap-2">
                            <button class="px-4 py-2 bg-purple-brand-100 text-purple-brand-700 rounded-lg text-sm font-medium hover:bg-purple-brand-200 transition-colors">
                                Semua
                            </button>
                            <button class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                                Pending
                            </button>
                            <button class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                                Confirmed
                            </button>
                        </div>
                    </div>
                    <div class="relative w-full sm:w-auto">
                        <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                        </svg>
                        <input type="text" placeholder="Cari pasien atau peliharaan..." class="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-brand-400 focus:border-transparent text-sm">
                    </div>
                </div>
            </div>

            {{-- Appointments Grid/List --}}
            <div class="space-y-4">
                @forelse ($appointments as $appointment)
                    <div class="group bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-purple-brand-200 transition-all duration-300 overflow-hidden">
                        <div class="p-6">
                            <div class="flex flex-col lg:flex-row lg:items-center gap-6">
                                
                                {{-- Patient Info --}}
                                <div class="flex items-start gap-4 flex-1">
                                    <div class="relative flex-shrink-0">
                                        <div class="w-14 h-14 bg-gradient-to-br from-purple-brand-100 to-coral-100 rounded-2xl flex items-center justify-center text-purple-brand-600 font-bold text-lg">
                                            {{ strtoupper(substr($appointment->user->name, 0, 2)) }}
                                        </div>
                                        {{-- Pet Badge --}}
                                        <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full shadow-sm border-2 border-white flex items-center justify-center">
                                            <svg class="w-3.5 h-3.5 text-coral-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z"/>
                                            </svg>
                                        </div>
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <h3 class="text-lg font-bold text-gray-900 mb-1">{{ $appointment->user->name }}</h3>
                                        <div class="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                            <svg class="w-4 h-4 text-coral-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z"/>
                                            </svg>
                                            <span class="font-medium">{{ $appointment->pet->name }}</span>
                                            <span class="text-gray-400">•</span>
                                            <span>{{ $appointment->pet->species ?? 'Hewan' }}</span>
                                        </div>
                                        @if($appointment->notes)
                                        <div class="mt-3 bg-gray-50 rounded-lg p-3">
                                            <div class="flex items-start gap-2">
                                                <svg class="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                                </svg>
                                                <p class="text-sm text-gray-600 line-clamp-2">{{ $appointment->notes }}</p>
                                            </div>
                                        </div>
                                        @endif
                                    </div>
                                </div>

                                {{-- Schedule Info --}}
                                <div class="flex items-center gap-6 lg:border-l lg:border-gray-200 lg:pl-6">
                                    <div class="text-center">
                                        <div class="flex items-center gap-2 text-gray-600 mb-2">
                                            <svg class="w-5 h-5 text-purple-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                            </svg>
                                            <span class="text-sm font-medium">Jadwal</span>
                                        </div>
                                        <div class="text-lg font-bold text-gray-900">
                                            {{ \Carbon\Carbon::parse($appointment->appointment_date)->format('d M Y') }}
                                        </div>
                                        <div class="text-sm text-gray-600 mt-1">
                                            {{ \Carbon\Carbon::parse($appointment->start_time)->format('H:i') }} WIB
                                        </div>
                                    </div>

                                    {{-- Status Badge --}}
                                    <div>
                                        @if($appointment->status == 'pending')
                                            <span class="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-xl text-sm font-semibold">
                                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                                                </svg>
                                                Pending
                                            </span>
                                        @elseif($appointment->status == 'confirmed')
                                            <span class="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-xl text-sm font-semibold">
                                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                                                </svg>
                                                Confirmed
                                            </span>
                                        @elseif($appointment->status == 'cancelled')
                                            <span class="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-xl text-sm font-semibold">
                                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
                                                </svg>
                                                Cancelled
                                            </span>
                                        @else
                                            <span class="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-sm font-semibold">
                                                {{ ucfirst($appointment->status) }}
                                            </span>
                                        @endif
                                    </div>
                                </div>

                                {{-- Actions --}}
                                <div class="flex items-center gap-3 lg:pl-6">
                                    @if($appointment->status == 'pending')
                                        <form action="{{ route('doctor.appointments.update', $appointment) }}" method="POST" class="inline">
                                            @csrf
                                            @method('PATCH')
                                            <input type="hidden" name="status" value="confirmed">
                                            <button type="submit" 
                                                    class="group/btn inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                                                </svg>
                                                <span>Konfirmasi</span>
                                            </button>
                                        </form>

                                        <form action="{{ route('doctor.appointments.update', $appointment) }}" method="POST" class="inline">
                                            @csrf
                                            @method('PATCH')
                                            <input type="hidden" name="status" value="cancelled">
                                            <button type="submit" 
                                                    class="group/btn inline-flex items-center gap-2 bg-white hover:bg-red-50 text-red-600 border-2 border-red-200 hover:border-red-300 font-semibold px-5 py-2.5 rounded-xl transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                                                </svg>
                                                <span>Tolak</span>
                                            </button>
                                        </form>
                                    @else
                                        <div class="text-gray-400 text-sm italic px-4">
                                            Tidak ada aksi tersedia
                                        </div>
                                    @endif
                                </div>
                            </div>
                        </div>

                        {{-- Hover Effect Line --}}
                        <div class="h-1 bg-gradient-to-r from-purple-brand-500 to-coral-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                    </div>
                @empty
                    {{-- Empty State --}}
                    <div class="bg-white rounded-3xl shadow-sm border-2 border-dashed border-gray-200 p-16 text-center">
                        <div class="relative inline-block mb-6">
                            <div class="w-24 h-24 bg-gradient-to-br from-purple-brand-50 to-coral-50 rounded-3xl flex items-center justify-center">
                                <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                </svg>
                            </div>
                            <div class="absolute -top-2 -right-2 w-6 h-6 bg-purple-brand-100 rounded-full"></div>
                            <div class="absolute -bottom-2 -left-2 w-8 h-8 bg-coral-100 rounded-full"></div>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-2">Belum Ada Janji Temu</h3>
                        <p class="text-gray-500 max-w-md mx-auto mb-6">
                            Saat ini belum ada appointment yang masuk. Pasien dapat membuat janji temu melalui profil Anda.
                        </p>
                        <div class="inline-flex items-center gap-2 text-sm text-purple-brand-600">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                            </svg>
                            <span>Appointment akan muncul di sini setelah pasien membuat booking</span>
                        </div>
                    </div>
                @endforelse
            </div>

            {{-- Pagination --}}
            @if($appointments->hasPages())
            <div class="mt-8">
                {{ $appointments->links() }}
            </div>
            @endif
        </div>
    </div>
</x-app-layout>

<style>
/* Line Clamp */
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* Slide Down Animation */
@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-slide-down {
    animation: slideDown 0.3s ease-out;
}

/* Smooth Transitions */
* {
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Focus States */
button:focus-visible,
input:focus-visible {
    outline: 2px solid #A076F9;
    outline-offset: 2px;
}
</style>