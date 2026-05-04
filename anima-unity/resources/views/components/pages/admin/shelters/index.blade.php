<x-app-layout>
    {{-- 
      Logic PHP untuk styling status (Updated: Pastel & Emoji)
    --}}
    @php
        $statusConfig = [
            'pending' => [
                'class' => 'bg-pastel-orange-50 text-pastel-orange-800 border border-pastel-orange-200',
                'label' => 'Menunggu Persetujuan',
                'emoji' => '⏳'
            ],
            'approved' => [
                'class' => 'bg-pastel-lime-50 text-pastel-lime-800 border border-pastel-lime-200',
                'label' => 'Active / Disetujui',
                'emoji' => '✅'
            ],
            'rejected' => [
                'class' => 'bg-pastel-pink-50 text-pastel-pink-800 border border-pastel-pink-200',
                'label' => 'Ditolak',
                'emoji' => '🚫'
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
                                    <span class="text-coral-600 font-extrabold bg-coral-50 px-2 py-0.5 rounded-full">Shelter</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div class="flex items-center gap-3">
                        {{-- Icon Emoji --}}
                        <div class="w-12 h-12 bg-pastel-orange-50 rounded-field flex items-center justify-center border border-pastel-orange-100 shadow-sm text-2xl">
                            🏨
                        </div>
                        <div>
                            <h2 class="font-extrabold text-2xl text-gray-900 leading-tight tracking-tight">
                                {{ __('Manajemen Shelter') }}
                            </h2>
                            <p class="text-sm text-gray-500 mt-1 font-medium">
                                Kelola pendaftaran dan status mitra shelter.
                            </p>
                        </div>
                    </div>
                    
                    {{-- Quick Stats Badge --}}
                    <div class="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-field shadow-sm hover:border-pastel-pink-300 transition-colors group cursor-default">
                        <span class="text-xl group-hover:scale-110 transition-transform">🐾</span>
                        <span class="text-sm font-bold text-gray-700">
                            Total: {{ $shelters->total() }} Unit
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50 min-h-screen">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div class="bg-white overflow-hidden shadow-sm border border-gray-100 rounded-box">
                
                <div class="border-b border-gray-100 px-6 py-5 flex items-center justify-between bg-white">
                    <h3 class="font-extrabold text-gray-900 flex items-center gap-2">
                        <span>📋</span> Daftar Shelter
                    </h3>
                    
                    {{-- Simple Filter --}}
                    <div class="flex p-1 bg-gray-100 rounded-field">
                        <button class="px-3 py-1 text-xs font-bold text-white bg-coral-600 rounded-md shadow-sm">Semua</button>
                        <button class="px-3 py-1 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors">Pending</button>
                    </div>
                </div>

                <div class="relative overflow-x-auto">
                    <table class="w-full text-sm text-left">
                        <thead class="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Informasi Shelter</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Pemilik</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Status</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Terdaftar</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            @forelse ($shelters as $shelter)
                            <tr class="group hover:bg-pastel-orange-50/30 transition-colors duration-200">
                                
                                <th scope="row" class="px-6 py-5">
                                    <div class="flex items-center">
                                        {{-- Shelter Avatar --}}
                                        <div class="h-12 w-12 flex-shrink-0 rounded-field bg-pastel-orange-100 flex items-center justify-center text-xl border-2 border-white shadow-sm">
                                            🏕️
                                        </div>
                                        <div class="ml-4">
                                            <div class="font-bold text-gray-900 text-base">{{ $shelter->name }}</div>
                                            <div class="text-xs text-gray-400 font-mono mt-0.5">ID: #{{ $shelter->id }}</div>
                                        </div>
                                    </div>
                                </th>

                                <td class="px-6 py-5 whitespace-nowrap">
                                    <div class="flex items-center">
                                        <div class="h-8 w-8 rounded-full bg-pastel-blue-100 text-pastel-blue-600 flex items-center justify-center text-xs font-bold mr-3 ring-2 ring-white shadow-sm">
                                            {{ substr($shelter->user->name ?? 'U', 0, 1) }}
                                        </div>
                                        <div class="text-gray-700 font-bold text-sm">
                                            {{ $shelter->user->name ?? 'User Tidak Ditemukan' }}
                                        </div>
                                    </div>
                                </td>

                                <td class="px-6 py-5 whitespace-nowrap">
                                    @php
                                        $status = $statusConfig[$shelter->status] ?? [
                                            'class' => 'bg-gray-100 text-gray-600', 
                                            'label' => $shelter->status,
                                            'emoji' => '❓'
                                        ];
                                    @endphp
                                    <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-field text-xs font-bold {{ $status['class'] }}">
                                        <span>{{ $status['emoji'] }}</span>
                                        {{ $status['label'] }}
                                    </span>
                                </td>

                                <td class="px-6 py-5 whitespace-nowrap text-gray-500">
                                    <div class="flex flex-col">
                                        <span class="font-bold text-gray-700 text-xs">{{ $shelter->created_at->format('d M Y') }}</span>
                                        <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{{ $shelter->created_at->diffForHumans() }}</span>
                                    </div>
                                </td>

                                <td class="px-6 py-5 whitespace-nowrap text-right">
                                    @if ($shelter->status == 'pending')
                                        <div class="flex items-center justify-end gap-2 opacity-90 group-hover:opacity-100 transition-opacity">
                                            
                                            {{-- Form Reject --}}
                                            <form method="POST" action="{{ route('admin.shelters.reject', $shelter) }}">
                                                @csrf
                                                @method('PATCH')
                                                <button type="submit" title="Tolak Shelter"
                                                        class="flex items-center justify-center w-8 h-8 rounded-field bg-white border border-gray-200 text-gray-400 hover:bg-pastel-pink-50 hover:text-pastel-pink-600 hover:border-pastel-pink-200 transition-all duration-200">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                                </button>
                                            </form>

                                            {{-- Form Approve --}}
                                            <form method="POST" action="{{ route('admin.shelters.approve', $shelter) }}">
                                                @csrf
                                                @method('PATCH')
                                                <button type="submit" title="Setujui Shelter" 
                                                        class="flex items-center gap-1 px-3 py-1.5 rounded-field bg-coral-600 text-white font-bold text-xs hover:bg-coral-700 shadow-md shadow-coral-500/20 hover:scale-105 transition-all duration-200">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                                                    Approve
                                                </button>
                                            </form>
                                            
                                        </div>
                                    @else
                                        <span class="text-xs text-gray-300 font-bold italic flex items-center justify-end gap-1">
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
                                            🏚️
                                        </div>
                                        <h3 class="text-gray-900 font-bold text-base">Belum ada pendaftaran</h3>
                                        <p class="text-gray-500 text-sm mt-1 max-w-xs font-medium">Saat ini belum ada shelter baru yang mendaftar ke sistem.</p>
                                    </div>
                                </td>
                            </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>

                @if($shelters->hasPages())
                <div class="bg-white px-6 py-4 border-t border-gray-100">
                    {{ $shelters->links() }}
                </div>
                @endif
            </div>
        </div>
    </div>
</x-app-layout>
