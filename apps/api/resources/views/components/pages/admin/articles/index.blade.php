<x-app-layout>
    {{-- 
      Logic PHP untuk styling status
    --}}
    @php
        // Helper untuk status publikasi
        $getStatusStyle = function($isPublished) {
            return $isPublished 
                ? [
                    'class' => 'bg-pastel-lime-50 text-pastel-lime-800 border border-pastel-lime-200',
                    'label' => 'Published',
                    'emoji' => '🚀'
                ]
                : [
                    'class' => 'bg-pastel-orange-50 text-pastel-orange-800 border border-pastel-orange-200',
                    'label' => 'Draft',
                    'emoji' => '📝'
                ];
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
                                    <span class="text-coral-600 font-extrabold bg-coral-50 px-2 py-0.5 rounded-full">Artikel</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div class="flex items-center gap-3">
                        {{-- Icon Emoji --}}
                        <div class="w-12 h-12 bg-pastel-blue-50 rounded-field flex items-center justify-center border border-pastel-blue-100 shadow-sm text-2xl">
                            📰
                        </div>
                        <div>
                            <h2 class="font-extrabold text-2xl text-gray-900 leading-tight tracking-tight">
                                {{ __('Manajemen Artikel') }}
                            </h2>
                            <p class="text-sm text-gray-500 mt-1 font-medium">
                                Buat, edit, dan kelola publikasi konten artikel.
                            </p>
                        </div>
                    </div>
                    
                    <a href="{{ route('admin.articles.create') }}" 
                       class="inline-flex items-center justify-center px-5 py-3 bg-coral-600 rounded-field font-bold text-xs text-white uppercase tracking-widest hover:bg-coral-700 transition-all duration-150 shadow-lg shadow-coral-500/20 hover:scale-105 active:scale-95 gap-2">
                        <span>✨</span>
                        {{ __('Artikel Baru') }}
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
                        <span>📚</span> Daftar Publikasi
                    </h3>
                    <div class="flex p-1 bg-gray-100 rounded-field">
                        <span class="px-3 py-1 text-xs font-bold text-gray-500">Total: {{ $articles->total() }}</span>
                    </div>
                </div>

                <div class="relative overflow-x-auto">
                    <table class="w-full text-sm text-left">
                        <thead class="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Artikel</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Penulis</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide">Status</th>
                                <th scope="col" class="px-6 py-4 font-extrabold tracking-wide text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            @forelse ($articles as $article)
                            <tr class="group hover:bg-pastel-blue-50/20 transition-colors duration-200">
                                
                                <th scope="row" class="px-6 py-5">
                                    <div class="flex items-start gap-3">
                                        <div class="text-2xl pt-1">📄</div>
                                        <div class="flex flex-col">
                                            <span class="text-base font-bold text-gray-900 group-hover:text-coral-600 transition-colors mb-1 line-clamp-1">
                                                {{ $article->title }}
                                            </span>
                                            <div class="flex items-center gap-1.5 text-xs text-gray-400 font-bold">
                                                <span>📅</span>
                                                <span>
                                                    {{ $article->published_at ? $article->published_at->format('d M Y') : 'Belum dijadwalkan' }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </th>

                                <td class="px-6 py-5 whitespace-nowrap">
                                    <div class="flex items-center gap-3">
                                        <div class="h-9 w-9 rounded-full bg-pastel-blue-100 text-pastel-blue-600 flex items-center justify-center text-xs font-black ring-2 ring-white shadow-sm">
                                            {{ substr($article->user->name ?? 'A', 0, 1) }}
                                        </div>
                                        <span class="font-bold text-gray-700 text-sm">
                                            {{ $article->user->name ?? 'Admin Dihapus' }}
                                        </span>
                                    </div>
                                </td>

                                <td class="px-6 py-5 whitespace-nowrap">
                                    @php
                                        $status = $getStatusStyle($article->is_published);
                                    @endphp
                                    <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-field text-xs font-bold {{ $status['class'] }}">
                                        <span>{{ $status['emoji'] }}</span>
                                        {{ $status['label'] }}
                                    </span>
                                </td>

                                <td class="px-6 py-5 whitespace-nowrap text-right">
                                    <div class="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200">
                                        <a href="{{ route('admin.articles.edit', $article) }}" 
                                           class="p-2 rounded-field text-gray-400 hover:text-white hover:bg-coral-500 border border-transparent hover:border-coral-500 transition-all shadow-sm"
                                           title="Edit Artikel">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                        </a>
                                        
                                        <form method="POST" action="{{ route('admin.articles.destroy', $article) }}" class="inline">
                                            @csrf
                                            @method('DELETE')
                                            <button type="submit" onclick="return confirm('Yakin hapus artikel ini?')" 
                                                    class="p-2 rounded-field text-gray-400 hover:text-white hover:bg-pastel-pink-600 border border-transparent hover:border-pastel-pink-600 transition-all shadow-sm"
                                                    title="Hapus Artikel">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                            @empty
                            <tr>
                                <td colspan="4" class="px-6 py-20 text-center bg-white">
                                    <div class="flex flex-col items-center justify-center">
                                        <div class="text-6xl mb-4 grayscale opacity-30">
                                            ✍️
                                        </div>
                                        <h3 class="text-lg font-bold text-gray-900">Belum ada artikel</h3>
                                        <p class="text-gray-500 text-sm mt-1 mb-6 max-w-sm mx-auto font-medium">
                                            Mulai tulis artikel pertamamu untuk membagikan informasi kepada pengguna.
                                        </p>
                                        <a href="{{ route('admin.articles.create') }}" class="inline-flex items-center justify-center px-4 py-2 bg-coral-50 text-coral-600 rounded-field font-bold text-xs uppercase tracking-widest hover:bg-coral-100 transition-colors">
                                            + Buat Artikel Sekarang
                                        </a>
                                    </div>
                                </td>
                            </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>

                @if($articles->hasPages())
                <div class="bg-white px-6 py-4 border-t border-gray-100">
                    {{ $articles->links() }}
                </div>
                @endif

            </div>
        </div>
    </div>
</x-app-layout>
