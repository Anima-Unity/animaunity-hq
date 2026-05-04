<x-app-layout>
    @php
        // Configuration: Status Styles & Mapping (Pastel & Emoji)
        $statusStyles = [
            'new' => [
                'bg'     => 'bg-pastel-blue-50', 
                'text'   => 'text-pastel-blue-700', 
                'border' => 'border-pastel-blue-200', 
                'ring'   => 'ring-pastel-blue-200',
                'emoji'  => '🆕',
                'hover'  => 'group-hover:border-pastel-blue-300'
            ],
            'processing' => [
                'bg'     => 'bg-pastel-orange-50', 
                'text'   => 'text-pastel-orange-700', 
                'border' => 'border-pastel-orange-200', 
                'ring'   => 'ring-pastel-orange-200',
                'emoji'  => '⚡',
                'hover'  => 'group-hover:border-pastel-orange-300'
            ],
            'completed' => [
                'bg'     => 'bg-pastel-lime-50', 
                'text'   => 'text-pastel-lime-700', 
                'border' => 'border-pastel-lime-200', 
                'ring'   => 'ring-pastel-lime-200',
                'emoji'  => '✅',
                'hover'  => 'group-hover:border-pastel-lime-300'
            ],
        ];
        
        $defaultStyle = [
            'bg'     => 'bg-gray-50', 
            'text'   => 'text-gray-700', 
            'border' => 'border-gray-200', 
            'ring'   => 'ring-gray-200',
            'emoji'  => '❓',
            'hover'  => 'hover:border-gray-300'
        ];
    @endphp

    <div x-data="{ activeTab: 'All' }" class="min-h-screen bg-gray-50">

        {{-- 
            1. CUSTOM HEADER (Sticky Wrapper) 
        --}}
        <div class="bg-white border-b border-gray-200 pb-6 px-4 sm:px-6 lg:px-8 shadow-sm sticky top-0 z-30 relative overflow-hidden">
             {{-- Background Pattern --}}
             <div class="absolute inset-0 opacity-[0.03] pointer-events-none" style="background-image: radial-gradient(#FF6F61 1px, transparent 1px); background-size: 10px 10px;"></div>

            <div class="max-w-7xl mx-auto pt-6 relative z-10">
                
                {{-- Breadcrumbs (Pill Container) --}}
                <div class="flex mb-6">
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
                                    <span class="text-coral-600 font-extrabold bg-coral-50 px-2 py-0.5 rounded-full">Laporan</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                {{-- Top Row: Title & KPI --}}
                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
                    <div>
                        <h2 class="font-extrabold text-3xl text-gray-900 tracking-tight flex items-center gap-3">
                            <span class="bg-coral-50 text-coral-600 p-2 rounded-field shadow-sm text-2xl">
                                📢
                            </span>
                            Reports Dashboard
                        </h2>
                        <p class="text-sm text-gray-500 mt-2 font-medium ml-1">
                            Monitor and manage animal rescue reports in real-time.
                        </p>
                    </div>

                    {{-- Stats Cards (Clickable Filters) --}}
                    <div class="grid grid-cols-3 gap-3 w-full lg:w-auto">
                        {{-- New Stats --}}
                        <button @click="activeTab = 'New'" 
                                class="p-3 rounded-box border transition-all duration-300 text-left relative group overflow-hidden"
                                :class="activeTab === 'New' ? 'bg-pastel-blue-50 border-pastel-blue-300 ring-2 ring-pastel-blue-200' : 'bg-white border-gray-200 hover:border-pastel-blue-300'">
                            <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider group-hover:text-pastel-blue-600">New</span>
                            <p class="text-2xl font-black text-gray-900">{{ $reports->where('status', 'new')->count() }}</p>
                            <div class="absolute -bottom-2 -right-2 opacity-10 group-hover:opacity-30 group-hover:scale-110 transition-transform text-4xl">
                                🆕
                            </div>
                        </button>

                        {{-- Processing Stats --}}
                        <button @click="activeTab = 'Processing'" 
                                class="p-3 rounded-box border transition-all duration-300 text-left relative group overflow-hidden"
                                :class="activeTab === 'Processing' ? 'bg-pastel-orange-50 border-pastel-orange-300 ring-2 ring-pastel-orange-200' : 'bg-white border-gray-200 hover:border-pastel-orange-300'">
                            <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider group-hover:text-pastel-orange-600">Processing</span>
                            <p class="text-2xl font-black text-gray-900">{{ $reports->where('status', 'processing')->count() }}</p>
                            <div class="absolute -bottom-2 -right-2 opacity-10 group-hover:opacity-30 group-hover:scale-110 transition-transform text-4xl">
                                ⚡
                            </div>
                        </button>

                        {{-- Completed Stats --}}
                        <button @click="activeTab = 'Completed'" 
                                class="p-3 rounded-box border transition-all duration-300 text-left relative group overflow-hidden"
                                :class="activeTab === 'Completed' ? 'bg-pastel-lime-50 border-pastel-lime-300 ring-2 ring-pastel-lime-200' : 'bg-white border-gray-200 hover:border-pastel-lime-300'">
                            <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider group-hover:text-pastel-lime-600">Completed</span>
                            <p class="text-2xl font-black text-gray-900">{{ $reports->where('status', 'completed')->count() }}</p>
                            <div class="absolute -bottom-2 -right-2 opacity-10 group-hover:opacity-30 group-hover:scale-110 transition-transform text-4xl">
                                ✅
                            </div>
                        </button>
                    </div>
                </div>

                {{-- 
                    TAB NAVIGATION BAR 
                --}}
                <div class="flex items-center justify-between border-t border-gray-100 pt-1">
                    <div class="flex gap-1 overflow-x-auto scrollbar-hide py-2">
                        @foreach(['All', 'New', 'Processing', 'Completed'] as $filter)
                            <button @click="activeTab = '{{ $filter }}'"
                                    class="px-5 py-2 rounded-field text-sm font-bold transition-all duration-200 relative"
                                    :class="activeTab === '{{ $filter }}' 
                                        ? 'bg-coral-600 text-white shadow-md shadow-coral-500/20' 
                                        : 'text-gray-500 hover:bg-coral-50 hover:text-coral-600'">
                                {{ $filter }}
                            </button>
                        @endforeach
                    </div>
                    
                    {{-- Visual Filter Indicator --}}
                    <div class="hidden sm:flex items-center gap-2 text-sm text-gray-400 font-medium">
                        <span>🔍 Filter Active</span>
                    </div>
                </div>
            </div>
        </div>

        {{-- 
            2. MAIN CONTENT (Report List) 
        --}}
        <div class="py-8">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {{-- Desktop Table View --}}
                <div class="hidden lg:block bg-white rounded-box shadow-sm border border-gray-200 overflow-hidden">
                    <div class="overflow-x-auto">
                        <table class="w-full text-sm text-left">
                            <thead class="bg-gray-50 border-b border-gray-100 text-xs font-extrabold text-gray-500 uppercase tracking-wider">
                                <tr>
                                    <th class="px-6 py-5 pl-8">Location & Time</th>
                                    <th class="px-6 py-5">Reporter</th>
                                    <th class="px-6 py-5">Status</th>
                                    <th class="px-6 py-5">Handler</th>
                                    <th class="px-6 py-5 text-right pr-8">Action</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-50">
                                @forelse ($reports as $report)
                                    @php $style = $statusStyles[$report->status] ?? $defaultStyle; @endphp
                                    
                                    {{-- Row with Filter Animation --}}
                                    <tr class="group hover:bg-coral-50/20 transition-colors duration-200"
                                        x-show="activeTab === 'All' || activeTab === '{{ ucfirst($report->status) }}'"
                                        x-transition:enter="transition ease-out duration-300"
                                        x-transition:enter-start="opacity-0 transform scale-95"
                                        x-transition:enter-end="opacity-100 transform scale-100">
                                        
                                        {{-- Location --}}
                                        <td class="px-6 py-5 pl-8 align-top">
                                            <div class="flex items-start gap-4">
                                                <div class="flex-shrink-0 w-10 h-10 rounded-field bg-coral-100 flex items-center justify-center text-xl shadow-sm">
                                                    📍
                                                </div>
                                                <div>
                                                    <p class="text-gray-900 font-bold line-clamp-1 mb-1">{{ Str::limit($report->location_address, 40) }}</p>
                                                    <p class="text-xs text-gray-500 font-bold tracking-wide">{{ $report->created_at->format('d M Y, H:i') }}</p>
                                                </div>
                                            </div>
                                        </td>

                                        {{-- Reporter --}}
                                        <td class="px-6 py-5 align-top">
                                            <div class="flex items-center gap-3">
                                                <div class="w-8 h-8 rounded-full bg-pastel-blue-100 text-pastel-blue-600 flex items-center justify-center text-xs font-black ring-2 ring-white shadow-sm">
                                                    {{ substr($report->reporter_name, 0, 1) }}
                                                </div>
                                                <div>
                                                    <p class="text-sm font-bold text-gray-900">{{ $report->reporter_name }}</p>
                                                    <p class="text-xs text-gray-400 font-medium">{{ $report->reporter_contact }}</p>
                                                </div>
                                            </div>
                                        </td>

                                        {{-- Status --}}
                                        <td class="px-6 py-5 align-top">
                                            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-field text-xs font-bold {{ $style['bg'] }} {{ $style['text'] }} border {{ $style['border'] }}">
                                                <span class="text-sm">{{ $style['emoji'] }}</span>
                                                {{ ucfirst($report->status) }}
                                            </span>
                                        </td>

                                        {{-- Handler --}}
                                        <td class="px-6 py-5 align-top">
                                            @if ($report->handler)
                                                <div class="flex items-center gap-2">
                                                    <div class="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs shadow-sm">
                                                        ⛑️
                                                    </div>
                                                    <span class="text-sm font-bold text-gray-700">{{ $report->handler->name }}</span>
                                                </div>
                                            @else
                                                <span class="text-xs text-gray-400 font-bold italic opacity-60">Unassigned</span>
                                            @endif
                                        </td>

                                        {{-- Action --}}
                                        <td class="px-6 py-5 align-middle text-right pr-8">
                                            <a href="{{ route('admin.reports.update', $report->id) }}" 
                                               class="inline-flex items-center justify-center w-9 h-9 rounded-field bg-white border border-gray-200 text-gray-400 hover:text-white hover:border-coral-500 hover:bg-coral-500 transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                                            </a>
                                        </td>
                                    </tr>
                                @empty
                                    <tr>
                                        <td colspan="5" class="px-6 py-24 text-center">
                                            <div class="text-6xl mb-4 grayscale opacity-30">
                                                📭
                                            </div>
                                            <h3 class="text-gray-900 font-bold">No Data Found</h3>
                                            <p class="text-gray-500 text-sm mt-1">No reports have been submitted yet.</p>
                                        </td>
                                    </tr>
                                @endforelse
                            </tbody>
                        </table>
                    </div>
                </div>

                {{-- Mobile Card View --}}
                <div class="lg:hidden space-y-4">
                    @forelse ($reports as $report)
                        @php $style = $statusStyles[$report->status] ?? $defaultStyle; @endphp
                        
                        <div class="bg-white rounded-box p-5 shadow-sm border border-gray-100 {{ $style['hover'] }} transition-all"
                             x-show="activeTab === 'All' || activeTab === '{{ ucfirst($report->status) }}'"
                             x-transition:enter="transition ease-out duration-300"
                             x-transition:enter-start="opacity-0 transform scale-95"
                             x-transition:enter-end="opacity-100 transform scale-100">
                            
                            <div class="flex justify-between items-start mb-4">
                                <div class="flex gap-3">
                                    <div class="w-10 h-10 rounded-field bg-coral-50 flex items-center justify-center text-xl shadow-sm">
                                        📍
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-gray-900 text-sm line-clamp-1">{{ $report->location_address }}</h4>
                                        <span class="text-xs font-bold text-gray-400">{{ $report->created_at->diffForHumans() }}</span>
                                    </div>
                                </div>
                                <span class="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold uppercase {{ $style['bg'] }} {{ $style['text'] }} border {{ $style['border'] }}">
                                    <span>{{ $style['emoji'] }}</span>
                                    {{ $report->status }}
                                </span>
                            </div>

                            <div class="grid grid-cols-2 gap-4 py-3 border-t border-b border-gray-50 mb-4">
                                <div>
                                    <p class="text-[10px] font-bold text-gray-400 uppercase">Reporter</p>
                                    <p class="text-sm font-bold text-gray-700">{{ Str::limit($report->reporter_name, 15) }}</p>
                                </div>
                                <div>
                                    <p class="text-[10px] font-bold text-gray-400 uppercase">Handler</p>
                                    <p class="text-sm font-bold text-gray-700">{{ $report->handler?->name ?? '-' }}</p>
                                </div>
                            </div>

                            <a href="{{ route('admin.reports.update', $report->id) }}" 
                               class="flex items-center justify-center w-full py-3 bg-coral-600 rounded-field text-xs font-bold text-white hover:bg-coral-700 transition-colors shadow-lg shadow-coral-500/20 active:scale-95">
                                Process Report 👉
                            </a>
                        </div>
                    @empty
                        <div class="text-center py-10 text-gray-400">
                            <span class="text-4xl">💤</span>
                            <p class="font-bold mt-2">No data available.</p>
                        </div>
                    @endforelse
                </div>

                {{-- Pagination --}}
                @if($reports->hasPages())
                    <div class="mt-6">
                        {{ $reports->links() }}
                    </div>
                @endif

            </div>
        </div>

    </div>
</x-app-layout>
