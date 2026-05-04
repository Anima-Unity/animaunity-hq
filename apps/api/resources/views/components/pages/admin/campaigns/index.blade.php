<x-app-layout>
    {{-- Logic Helper untuk Status --}}
    @php
        $getStatusStyle = function($campaign) {
            $isExpired = $campaign->end_date && $campaign->end_date->isPast();
            
            if (!$campaign->is_active) {
                return [
                    'class' => 'bg-gray-100 text-gray-600 border border-gray-200',
                    'label' => 'Non-Aktif',
                    'emoji' => '💤'
                ];
            } elseif ($isExpired) {
                return [
                    'class' => 'bg-pastel-pink-50 text-pastel-pink-800 border border-pastel-pink-200',
                    'label' => 'Berakhir',
                    'emoji' => '⏰'
                ];
            } else {
                return [
                    'class' => 'bg-pastel-lime-50 text-pastel-lime-800 border border-pastel-lime-200',
                    'label' => 'Aktif',
                    'emoji' => '🚀'
                ];
            }
        };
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
                                    <span class="text-coral-600 font-extrabold bg-coral-50 px-2 py-0.5 rounded-full">Campaign</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div class="flex items-center gap-3">
                        {{-- Icon Emoji --}}
                        <div class="w-12 h-12 bg-pastel-pink-50 rounded-field flex items-center justify-center border border-pastel-pink-100 shadow-sm text-2xl">
                            💝
                        </div>
                        <div>
                            <h2 class="font-extrabold text-2xl text-gray-900 leading-tight tracking-tight">
                                {{ __('Campaign Donasi') }}
                            </h2>
                            <p class="text-sm text-gray-500 mt-1 font-medium">
                                Monitor perolehan dana dan status penggalangan dana.
                            </p>
                        </div>
                    </div>
                    
                    {{-- Create Button --}}
                    <a href="{{ route('admin.campaigns.create') }}" 
                       class="inline-flex items-center justify-center px-5 py-3 bg-coral-600 rounded-field font-bold text-xs text-white uppercase tracking-widest hover:bg-coral-700 transition-all duration-150 shadow-lg shadow-coral-500/20 hover:scale-105 active:scale-95 gap-2">
                        <span>✨</span>
                        {{ __('Buat Campaign') }}
                    </a>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50 min-h-screen">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div class="bg-white overflow-hidden shadow-sm border border-gray-100 rounded-box">
                
                {{-- Card Header --}}
                <div class="border-b border-gray-100 px-6 py-5 flex items-center justify-between bg-white">
                    <h3 class="font-extrabold text-gray-900 flex items-center gap-2">
                        <span>💰</span> Daftar Penggalangan
                    </h3>
                    <div class="flex p-1 bg-gray-100 rounded-field">
                        <span class="px-3 py-1 text-xs font-bold text-gray-500">Total: {{ $campaigns->total() }}</span>
                    </div>
                </div>

                <div class="relative overflow-x-auto">
                    <table class="w-full text-sm text-left">
                        <thead class="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide w-1/3">Detail Campaign</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide w-1/3">Progres Donasi</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Status</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            @forelse ($campaigns as $campaign)
                                @php
                                    $percentage = $campaign->target_amount > 0 ? ($campaign->current_amount / $campaign->target_amount) * 100 : 0;
                                    $percentage = min($percentage, 100);
                                    $status = $getStatusStyle($campaign);
                                @endphp

                                <tr class="group hover:bg-pastel-pink-50/20 transition-colors duration-200">
                                    
                                    <td class="px-6 py-5 align-top">
                                        <div class="flex items-start gap-4">
                                            <div class="flex-shrink-0 w-12 h-12 rounded-field bg-pastel-pink-100 flex items-center justify-center text-2xl border-2 border-white shadow-sm">
                                                🎁
                                            </div>
                                            <div>
                                                <div class="font-bold text-gray-900 text-base mb-1 group-hover:text-coral-600 transition-colors line-clamp-2">
                                                    {{ $campaign->title }}
                                                </div>
                                                <div class="text-xs text-gray-400 font-bold flex items-center gap-1.5">
                                                    <span>⏳</span>
                                                    @if($campaign->end_date)
                                                        Berakhir: {{ $campaign->end_date->format('d M Y') }}
                                                    @else
                                                        <span class="text-pastel-lime-600">♾️ Selamanya</span>
                                                    @endif
                                                </div>
                                            </div>
                                        </div>
                                    </td>

                                    <td class="px-6 py-5 align-middle">
                                        <div class="w-full">
                                            <div class="flex justify-between items-end mb-1.5">
                                                <span class="text-xs font-bold text-gray-400">Terkumpul</span>
                                                <span class="text-sm font-black text-coral-600">{{ number_format($percentage, 1) }}%</span>
                                            </div>
                                            
                                            <div class="w-full bg-gray-100 rounded-full h-3 mb-3 overflow-hidden shadow-inner">
                                                <div class="bg-gradient-to-r from-coral-500 to-pastel-pink-500 h-3 rounded-full transition-all duration-1000 ease-out shadow-sm" style="width: {{ $percentage }}%"></div>
                                            </div>

                                            <div class="flex justify-between text-sm">
                                                <div class="flex flex-col">
                                                    <span class="text-[10px] font-bold text-gray-400 uppercase">Current</span>
                                                    <span class="font-bold text-gray-800">Rp {{ number_format($campaign->current_amount, 0, ',', '.') }}</span>
                                                </div>
                                                <div class="flex flex-col text-right">
                                                    <span class="text-[10px] font-bold text-gray-400 uppercase">Target</span>
                                                    <span class="font-bold text-gray-500">Rp {{ number_format($campaign->target_amount, 0, ',', '.') }}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>

                                    <td class="px-6 py-5 align-middle">
                                        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-field text-xs font-bold {{ $status['class'] }}">
                                            <span>{{ $status['emoji'] }}</span>
                                            {{ $status['label'] }}
                                        </span>
                                    </td>

                                    <td class="px-6 py-5 align-middle text-right">
                                        <div class="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200">
                                            <a href="{{ route('admin.campaigns.show', $campaign) }}" 
                                               class="p-2 rounded-field text-gray-400 hover:text-white hover:bg-pastel-blue-500 border border-transparent hover:border-pastel-blue-500 transition-all shadow-sm"
                                               title="Lihat Detail">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                            </a>

                                            <a href="{{ route('admin.campaigns.edit', $campaign) }}" 
                                               class="p-2 rounded-field text-gray-400 hover:text-white hover:bg-pastel-orange-500 border border-transparent hover:border-pastel-orange-500 transition-all shadow-sm"
                                               title="Edit Campaign">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                            </a>
                                            
                                            <form method="POST" action="{{ route('admin.campaigns.destroy', $campaign) }}" class="inline">
                                                @csrf
                                                @method('DELETE')
                                                <button type="submit" onclick="return confirm('Yakin hapus campaign? Semua donasi akan terhapus.')" 
                                                        class="p-2 rounded-field text-gray-400 hover:text-white hover:bg-pastel-pink-600 border border-transparent hover:border-pastel-pink-600 transition-all shadow-sm"
                                                        title="Hapus Campaign">
                                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                </button>
                                            </form>
                                        </div>
                                    </td>
                                </tr>
                            @empty
                                <tr>
                                    <td colspan="4" class="px-6 py-24 text-center bg-white">
                                        <div class="flex flex-col items-center justify-center">
                                            <div class="text-6xl mb-4 grayscale opacity-30">
                                                💸
                                            </div>
                                            <h3 class="text-gray-900 font-bold text-base">Belum ada campaign</h3>
                                            <p class="text-gray-500 text-sm mt-1 mb-6 max-w-xs font-medium">Mulai galang dana untuk tujuan mulia dengan membuat campaign baru.</p>
                                            <a href="{{ route('admin.campaigns.create') }}" class="text-sm font-bold text-coral-600 hover:text-coral-700 hover:underline">
                                                + Buat Campaign Sekarang
                                            </a>
                                        </div>
                                    </td>
                                </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>

                <div class="bg-white px-6 py-4 border-t border-gray-100">
                    {{ $campaigns->links() }}
                </div>

            </div>
        </div>
    </div>
</x-app-layout>
