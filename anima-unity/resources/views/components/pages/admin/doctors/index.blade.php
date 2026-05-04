<x-app-layout>
    @php
        // Logic Styling Status (Updated to use Emojis & Theme Colors)
        $statusConfig = [
            'pending' => [
                'bg' => 'bg-pastel-orange-50', 
                'text' => 'text-pastel-orange-800', 
                'border' => 'border-pastel-orange-200',
                'emoji' => '⏳',
                'label' => 'Menunggu Review'
            ],
            'approved' => [
                'bg' => 'bg-pastel-lime-50', 
                'text' => 'text-pastel-lime-800', 
                'border' => 'border-pastel-lime-200',
                'emoji' => '✅',
                'label' => 'Disetujui'
            ],
            'rejected' => [
                'bg' => 'bg-pastel-pink-50', 
                'text' => 'text-pastel-pink-800', 
                'border' => 'border-pastel-pink-200',
                'emoji' => '🚫',
                'label' => 'Ditolak'
            ],
        ];
    @endphp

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
                            <li aria-current="page">
                                <div class="flex items-center">
                                    <span class="text-gray-300 mx-1">/</span>
                                    <span class="text-coral-600 font-extrabold bg-coral-50 px-2 py-0.5 rounded-full">Verifikasi Dokter</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div class="flex items-center gap-3">
                        {{-- Icon Emoji --}}
                        <div class="w-12 h-12 bg-pastel-lime-50 rounded-field flex items-center justify-center border border-pastel-lime-100 shadow-sm text-2xl">
                            🩺
                        </div>
                        <div>
                            <h2 class="font-extrabold text-2xl text-gray-900 leading-tight tracking-tight">
                                {{ __('Verifikasi Dokter Hewan') }}
                            </h2>
                            <p class="text-sm text-gray-500 mt-1 font-medium">
                                Validasi lisensi dan profil mitra medis baru.
                            </p>
                        </div>
                    </div>
                    
                    {{-- Quick Stats Badge --}}
                    <div class="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-field shadow-sm hover:border-pastel-orange-300 transition-colors group cursor-default">
                        <span class="text-xl group-hover:scale-110 transition-transform">⚡</span>
                        <span class="text-sm font-bold text-gray-700">
                            {{ $doctorProfiles->where('status', 'pending')->count() }} Pengajuan Pending
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50 min-h-screen">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div class="bg-white overflow-hidden shadow-sm border border-gray-100 rounded-box">
                
                {{-- Table Header --}}
                <div class="border-b border-gray-100 px-6 py-5 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
                    <h3 class="font-extrabold text-gray-900 flex items-center gap-2">
                        <span>📋</span> Daftar Pengajuan
                    </h3>
                    
                    {{-- Filter Sederhana --}}
                    <div class="flex p-1 bg-gray-100 rounded-field">
                        <button class="px-4 py-1.5 text-xs font-bold text-white bg-gray-900 rounded-field shadow-sm">Semua</button>
                        <button class="px-4 py-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors">Pending ⏳</button>
                    </div>
                </div>

                <div class="relative overflow-x-auto">
                    <table class="w-full text-sm text-left">
                        <thead class="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Identitas Dokter</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Lisensi & Spesialisasi</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Status</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            @forelse ($doctorProfiles as $profile)
                                @php
                                    $status = $statusConfig[$profile->status] ?? $statusConfig['pending'];
                                    // Generate warna avatar random pastel
                                    $avatarColors = ['bg-pastel-blue-100 text-pastel-blue-600', 'bg-pastel-pink-100 text-pastel-pink-600', 'bg-pastel-lime-100 text-pastel-lime-600'];
                                    $randColor = $avatarColors[rand(0, 2)];
                                @endphp
                                
                                <tr class="group hover:bg-pastel-blue-50/30 transition-colors duration-200">
                                    
                                    {{-- Nama User --}}
                                    <td class="px-6 py-5 align-middle">
                                        <div class="flex items-center gap-4">
                                            <div class="w-12 h-12 rounded-field {{ $randColor }} flex items-center justify-center text-lg font-black shrink-0 ring-4 ring-white shadow-sm">
                                                {{ substr($profile->user->name ?? '?', 0, 1) }}
                                            </div>
                                            <div>
                                                <p class="font-bold text-gray-900 text-base">{{ $profile->user->name ?? 'User Dihapus' }}</p>
                                                <p class="text-xs text-gray-400 font-medium mt-0.5">{{ $profile->user->email ?? '-' }}</p>
                                            </div>
                                        </div>
                                    </td>

                                    {{-- SIP & Spesialisasi --}}
                                    <td class="px-6 py-5 align-middle">
                                        <div class="flex flex-col gap-2">
                                            <div class="flex items-center gap-2">
                                                <span class="px-2 py-1 rounded-md bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider border border-gray-200">
                                                    SIP
                                                </span>
                                                <span class="font-mono text-gray-700 font-bold tracking-tight">{{ $profile->license_number }}</span>
                                            </div>
                                            <div class="flex items-center gap-1.5 text-gray-500 text-xs font-bold">
                                                <span>🎓</span>
                                                {{ $profile->specialization }}
                                            </div>
                                        </div>
                                    </td>

                                    {{-- Status --}}
                                    <td class="px-6 py-5 align-middle">
                                        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-field text-xs font-bold {{ $status['bg'] }} {{ $status['text'] }} border {{ $status['border'] }}">
                                            <span>{{ $status['emoji'] }}</span>
                                            {{ $status['label'] }}
                                        </span>
                                    </td>

                                    {{-- Aksi --}}
                                    <td class="px-6 py-5 align-middle text-right">
                                        @if ($profile->status == 'pending')
                                            <div class="flex items-center justify-end gap-2">
                                                
                                                {{-- Reject Button --}}
                                                <form method="POST" action="{{ route('admin.doctors.reject', $profile) }}">
                                                    @csrf
                                                    @method('PATCH')
                                                    <button type="submit" 
                                                            class="p-2.5 rounded-field text-gray-400 hover:text-pastel-pink-600 hover:bg-pastel-pink-50 border border-transparent hover:border-pastel-pink-200 transition-all"
                                                            title="Tolak Pengajuan">
                                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                                                    </button>
                                                </form>

                                                {{-- Approve Button --}}
                                                <form method="POST" action="{{ route('admin.doctors.approve', $profile) }}">
                                                    @csrf
                                                    @method('PATCH')
                                                    <button type="submit" 
                                                            class="flex items-center gap-2 px-4 py-2.5 rounded-field bg-coral-600 text-white font-bold text-xs hover:bg-coral-700 shadow-lg shadow-coral-500/20 hover:shadow-xl hover:scale-105 active:scale-95 transition-all">
                                                        <span>✨</span>
                                                        Setujui
                                                    </button>
                                                </form>
                                            </div>
                                        @else
                                            <span class="text-xs font-bold text-gray-300 italic flex items-center justify-end gap-1 opacity-60">
                                                <span>🔒</span> Selesai
                                            </span>
                                        @endif
                                    </td>
                                </tr>
                            @empty
                                <tr>
                                    <td colspan="5" class="px-6 py-24 text-center">
                                        <div class="flex flex-col items-center justify-center">
                                            <div class="text-6xl mb-4 grayscale opacity-30">
                                                📭
                                            </div>
                                            <h3 class="text-lg font-bold text-gray-900">Tidak Ada Pengajuan</h3>
                                            <p class="text-sm text-gray-500 mt-1 max-w-xs mx-auto font-medium">
                                                Saat ini tidak ada pengajuan verifikasi dokter baru yang perlu ditinjau.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>

                {{-- Pagination --}}
                @if($doctorProfiles->hasPages())
                    <div class="bg-white px-6 py-4 border-t border-gray-100">
                        {{ $doctorProfiles->links() }}
                    </div>
                @endif

            </div>
        </div>
    </div>
</x-app-layout>
