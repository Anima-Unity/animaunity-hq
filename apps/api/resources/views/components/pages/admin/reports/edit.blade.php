<x-app-layout>
    @php
        // Status Color Config (Pastel & Emoji Theme)
        $statusStyles = [
            'new' => [
                'bg' => 'bg-pastel-blue-50', 
                'text' => 'text-pastel-blue-700', 
                'border' => 'border-pastel-blue-100',
                'emoji' => '🆕'
            ],
            'processing' => [
                'bg' => 'bg-pastel-orange-50', 
                'text' => 'text-pastel-orange-700', 
                'border' => 'border-pastel-orange-100',
                'emoji' => '⚡'
            ],
            'completed' => [
                'bg' => 'bg-pastel-lime-50', 
                'text' => 'text-pastel-lime-700', 
                'border' => 'border-pastel-lime-100',
                'emoji' => '✅'
            ],
        ];
        $current = $statusStyles[$report->status] ?? $statusStyles['new'];
    @endphp

    {{-- 
        HEADER SECTION (Sticky & Glassmorphism)
    --}}
    <x-slot name="header">
        <div class="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 transition-all duration-300">
            
            {{-- Background Pattern --}}
            <div class="absolute inset-0 opacity-[0.03] pointer-events-none" style="background-image: radial-gradient(#FF6F61 1px, transparent 1px); background-size: 10px 10px;"></div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 relative z-10">
                
                {{-- NEW: Breadcrumbs (Pill Container) --}}
                <div class="flex mb-4">
                    <nav class="flex px-4 py-2 text-gray-700 border border-gray-200 rounded-full bg-white/90 shadow-sm" aria-label="Breadcrumb">
                        <ol class="inline-flex items-center space-x-1 md:space-x-2 text-xs font-bold">
                            <li class="inline-flex items-center">
                                <a href="{{ route('admin.dashboard') }}" class="inline-flex items-center text-gray-400 hover:text-coral-600 transition-colors">
                                    🏠
                                </a>
                            </li>
                            <li>
                                <div class="flex items-center">
                                    <span class="text-gray-300 mx-1">/</span>
                                    <a href="{{ route('admin.reports.index') }}" class="text-gray-500 hover:text-coral-600 transition-colors">Laporan</a>
                                </div>
                            </li>
                            <li aria-current="page">
                                <div class="flex items-center">
                                    <span class="text-gray-300 mx-1">/</span>
                                    <span class="text-coral-600 font-extrabold bg-coral-50 px-2 py-0.5 rounded-full">Review #{{ $report->id }}</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div class="flex items-center gap-4 w-full sm:w-auto">
                        {{-- Back Button --}}
                        <a href="{{ route('admin.reports.index') }}" 
                           class="group flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-field bg-white border border-gray-200 text-gray-400 hover:border-coral-400 hover:text-coral-600 hover:shadow-md transition-all duration-200">
                            <span class="group-hover:-translate-x-0.5 transition-transform text-lg">👈</span>
                        </a>
                        
                        <div>
                            <div class="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                <span>Report #{{ $report->id }}</span>
                                <span>•</span>
                                <span>{{ $report->created_at->diffForHumans() }}</span>
                            </div>
                            <h1 class="text-xl font-extrabold text-gray-900 leading-tight">Case Review</h1>
                        </div>
                    </div>

                    {{-- Status Badge --}}
                    <div class="flex items-center gap-3">
                        <span class="hidden sm:block text-xs font-bold text-gray-400 uppercase">Current Status:</span>
                        <span class="inline-flex items-center gap-2 px-4 py-2 rounded-field text-sm font-bold border shadow-sm {{ $current['bg'] }} {{ $current['text'] }} {{ $current['border'] }}">
                            <span class="text-lg">{{ $current['emoji'] }}</span>
                            {{ ucfirst($report->status) }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50 min-h-screen pb-24">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {{-- LEFT COLUMN: Visual & Details --}}
                <div class="lg:col-span-2 space-y-8">
                    
                    {{-- 1. IMAGE GALLERY --}}
                    <div class="bg-white rounded-box shadow-sm border border-gray-200 overflow-hidden relative group">
                        <div class="absolute top-4 left-4 z-10 bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2">
                            <span>📷</span> Evidence Photo
                        </div>

                        {{-- Container with Aspect Ratio --}}
                        <div class="relative w-full h-96 sm:h-[500px] bg-gray-100 group cursor-zoom-in">
                            @if($report->photo_path)
                                <img src="{{ asset('storage/' . $report->photo_path) }}" 
                                     alt="Report Evidence" 
                                     class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                     onclick="window.open(this.src, '_blank')">
                                
                                {{-- Hover Overlay --}}
                                <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                                    <span class="bg-white/90 backdrop-blur text-gray-800 px-4 py-2 rounded-full text-sm font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all">
                                        🔍 Click to Enlarge
                                    </span>
                                </div>
                            @else
                                <div class="w-full h-full flex flex-col items-center justify-center text-gray-400">
                                    <span class="text-6xl opacity-20 grayscale">🖼️</span>
                                    <span class="text-sm font-medium mt-2">No photo attached</span>
                                </div>
                            @endif
                        </div>
                    </div>

                    {{-- 2. INFO CARDS GRID --}}
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {{-- Reporter --}}
                        <div class="bg-white rounded-box p-6 shadow-sm border border-gray-200 flex items-start gap-4 relative overflow-hidden group hover:border-pastel-blue-200 transition-colors">
                            <div class="absolute top-0 right-0 w-24 h-24 bg-pastel-blue-50 rounded-full -mr-10 -mt-10 z-0"></div>
                            
                            <div class="relative z-10 w-12 h-12 rounded-field bg-pastel-blue-100 text-pastel-blue-600 flex items-center justify-center text-2xl font-black shadow-sm ring-4 ring-white">
                                {{ substr($report->reporter_name, 0, 1) }}
                            </div>
                            <div class="relative z-10">
                                <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Reporter</p>
                                <h3 class="text-lg font-bold text-gray-900">{{ $report->reporter_name }}</h3>
                                <p class="text-sm text-gray-500 font-mono mt-1 font-medium">{{ $report->reporter_contact }}</p>
                            </div>
                        </div>

                        {{-- Location --}}
                        <div class="bg-white rounded-box p-6 shadow-sm border border-gray-200 flex flex-col relative overflow-hidden group hover:border-coral-200 transition-colors">
                            <div class="flex justify-between items-start mb-3">
                                <div>
                                    <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Location</p>
                                    <h3 class="text-lg font-bold text-gray-900 line-clamp-2">{{ $report->location_address }}</h3>
                                </div>
                                <div class="p-2 bg-coral-50 rounded-field text-xl shadow-sm">
                                    📍
                                </div>
                            </div>
                            
                            @if ($report->latitude && $report->longitude)
                                <a href="https://www.google.com/maps/search/?api=1&query={{ $report->latitude }},{{ $report->longitude }}" target="_blank" class="mt-auto w-full py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wide rounded-field text-center transition-colors flex items-center justify-center gap-2">
                                    Open Google Maps 🗺️
                                </a>
                            @endif
                        </div>
                    </div>

                    {{-- 3. Description --}}
                    <div class="bg-white rounded-box p-8 shadow-sm border border-gray-200">
                        <div class="flex items-center gap-3 mb-4 border-b border-gray-100 pb-4">
                            <div class="p-2 bg-pastel-lime-50 text-xl rounded-lg">
                                📝
                            </div>
                            <h3 class="font-bold text-gray-900 text-lg">Chronology & Details</h3>
                        </div>
                        <div class="prose prose-stone max-w-none text-gray-600 leading-loose whitespace-pre-line font-medium">
                            {{ $report->description }}
                        </div>
                    </div>

                </div>

                {{-- RIGHT COLUMN: Sticky Action Panel --}}
                <div class="lg:col-span-1 space-y-6">
                    
                    {{-- Management Card --}}
                    <div class="bg-white rounded-box shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden sticky top-28">
                        
                        {{-- Header Card --}}
                        <div class="px-8 py-6 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
                            <h3 class="font-extrabold text-gray-900 text-lg">⚙️ Actions</h3>
                            <div class="animate-pulse w-2.5 h-2.5 bg-green-500 rounded-full ring-4 ring-green-100"></div>
                        </div>

                        <div class="p-8">
                            <form method="POST" 
                                  action="{{ route('admin.reports.update', $report->id) }}" 
                                  x-data="{ 
                                      isHandled: {{ $report->handled_by_user_id ? 'true' : 'false' }},
                                      submitForm() {
                                          if (!this.isHandled) {
                                              alert('⚠️ WARNING:\n\nYou must assign yourself as handler before saving status changes.');
                                              return;
                                          }
                                          this.$el.submit();
                                      }
                                  }"
                                  @submit.prevent="submitForm">
                                @csrf
                                @method('PUT')

                                {{-- 
                                    1. STATUS DROPDOWN (Custom Alpine - Updated Themes)
                                --}}
                                <div class="mb-6"
                                     x-data="{
                                        open: false,
                                        selected: '{{ $report->status }}',
                                        options: {
                                            'new': { label: 'New Report', bg: 'bg-pastel-blue-50', border: 'border-pastel-blue-200', text: 'text-pastel-blue-700', emoji: '🆕' },
                                            'processing': { label: 'In Progress', bg: 'bg-pastel-orange-50', border: 'border-pastel-orange-200', text: 'text-pastel-orange-700', emoji: '⚡' },
                                            'completed': { label: 'Completed', bg: 'bg-pastel-lime-50', border: 'border-pastel-lime-200', text: 'text-pastel-lime-700', emoji: '✅' }
                                        }
                                     }"
                                     @click.away="open = false">
                                    
                                    <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Update Status</label>
                                    <input type="hidden" name="status" :value="selected">

                                    {{-- Button Trigger --}}
                                    <button type="button" @click="open = !open"
                                            class="w-full flex items-center justify-between p-4 rounded-field border-2 transition-all duration-200"
                                            :class="options[selected].bg + ' ' + options[selected].border">
                                        <div class="flex items-center gap-3">
                                            <span class="text-xl" x-text="options[selected].emoji"></span>
                                            <span class="font-bold text-gray-900" x-text="options[selected].label"></span>
                                        </div>
                                        <svg class="w-5 h-5 text-gray-400 transform transition-transform" :class="open ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                                    </button>

                                    {{-- Dropdown Menu --}}
                                    <div x-show="open" 
                                         x-transition:enter="transition ease-out duration-100"
                                         x-transition:enter-start="transform opacity-0 scale-95"
                                         x-transition:enter-end="transform opacity-100 scale-100"
                                         class="absolute z-20 w-full mt-2 bg-white rounded-box shadow-xl border border-gray-100 overflow-hidden py-1">
                                        
                                        <template x-for="(opt, key) in options" :key="key">
                                            <button type="button" @click="selected = key; open = false"
                                                    class="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left group">
                                                <div class="text-lg" x-text="opt.emoji"></div>
                                                <span class="text-sm font-bold text-gray-700" x-text="opt.label"></span>
                                                <span x-show="key === selected" class="ml-auto text-green-500 font-bold">✓</span>
                                            </button>
                                        </template>
                                    </div>
                                </div>

                                {{-- 
                                    2. HANDLER TOGGLE (Card Style)
                                --}}
                                <div class="mb-8">
                                    <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Assignment</label>
                                    <div class="relative">
                                        <input type="checkbox" id="handler_toggle" name="handle_report" value="1" x-model="isHandled" class="peer sr-only">
                                        <label for="handler_toggle" 
                                               class="flex items-center p-4 bg-white border-2 border-gray-200 rounded-box cursor-pointer transition-all peer-checked:border-coral-500 peer-checked:bg-coral-50 peer-checked:shadow-md hover:bg-gray-50">
                                            
                                            <div class="flex-1">
                                                <div class="flex items-center gap-2 mb-1">
                                                    <span class="font-bold text-gray-900" :class="isHandled ? 'text-coral-600' : ''">Handle Report</span>
                                                    <span x-show="isHandled" class="px-2 py-0.5 rounded bg-coral-500 text-white text-[10px] font-bold uppercase">Active</span>
                                                </div>
                                                <p class="text-xs text-gray-500 leading-snug font-medium">
                                                    @if($report->handled_by_user_id && $report->handler)
                                                        Handler: <strong>{{ $report->handler->name }}</strong>
                                                    @else
                                                        Assign yourself as handler.
                                                    @endif
                                                </p>
                                            </div>
                                            
                                            {{-- Checkbox Visual --}}
                                            <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors"
                                                 :class="isHandled ? 'border-coral-500 bg-coral-500' : 'border-gray-300 bg-white'">
                                                <svg x-show="isHandled" class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                {{-- Submit Button --}}
                                <button type="submit" 
                                        :class="{ 'opacity-50 cursor-not-allowed': !isHandled, 'hover:bg-coral-700 hover:-translate-y-1 hover:shadow-xl': isHandled }"
                                        class="w-full py-4 bg-coral-600 text-white font-black rounded-field shadow-lg shadow-coral-500/20 transition-all duration-300 flex items-center justify-center gap-2">
                                    <span>💾</span>
                                    Save Changes
                                </button>
                            </form>
                        </div>
                    </div>

                    {{-- 
                        DANGER ZONE 
                    --}}
                    <div class="bg-white rounded-box p-6 shadow-sm border border-pastel-pink-100 text-center">
                        <div class="text-4xl mb-3 grayscale opacity-60">
                            🗑️
                        </div>
                        <h4 class="font-bold text-gray-900">Delete Report</h4>
                        <p class="text-xs text-gray-500 mb-4 mt-1 font-medium">This action cannot be undone.</p>
                        
                        <button type="button" 
                                x-data
                                @click="$dispatch('open-confirm-modal', { 
                                    actionUrl: '{{ route('admin.reports.destroy', $report->id) }}', 
                                    actionMethod: 'DELETE', 
                                    title: 'Delete Report Permanently?', 
                                    content: 'This data will be lost forever from the system. Are you sure?', 
                                    confirmText: 'Yes, Delete', 
                                    confirmColor: 'red' 
                                })"
                                class="w-full py-2.5 px-4 border border-pastel-pink-200 text-pastel-pink-600 font-bold rounded-field hover:bg-pastel-pink-50 transition-colors text-sm">
                            Delete Permanently
                        </button>
                    </div>

                </div>
            </div>
        </div>
    </div>
</x-app-layout>
