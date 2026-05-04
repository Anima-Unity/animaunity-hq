<x-app-layout>
    @php
        // Helper diperbarui dengan palet Neo-Brutalism
        function getTypeStyle($type) {
            return match(strtolower($type)) {
                'vaksinasi', 'vaccination' => [
                    'bg' => 'bg-[#F0F9FF]', 'text' => 'text-[#118AB2]', 'border' => 'border-[#1A1A2E]',
                    'shadow' => 'shadow-[4px_4px_0px_#118AB2]', 'emoji' => '💉'
                ],
                'operasi', 'surgery' => [
                    'bg' => 'bg-[#FFF5F4]', 'text' => 'text-[#EF476F]', 'border' => 'border-[#1A1A2E]',
                    'shadow' => 'shadow-[4px_4px_0px_#EF476F]', 'emoji' => '🩺'
                ],
                'checkup', 'konsultasi' => [
                    'bg' => 'bg-[#F0FFF4]', 'text' => 'text-[#06D6A0]', 'border' => 'border-[#1A1A2E]',
                    'shadow' => 'shadow-[4px_4px_0px_#06D6A0]', 'emoji' => '🌡️'
                ],
                'obat', 'medication' => [
                    'bg' => 'bg-[#FFFBEB]', 'text' => 'text-[#B45309]', 'border' => 'border-[#1A1A2E]',
                    'shadow' => 'shadow-[4px_4px_0px_#FFD166]', 'emoji' => '💊'
                ],
                default => [
                    'bg' => 'bg-white', 'text' => 'text-gray-900', 'border' => 'border-[#1A1A2E]',
                    'shadow' => 'shadow-[4px_4px_0px_#E5E7EB]', 'emoji' => '📝'
                ],
            };
        }
    @endphp

    {{-- HEADER (Sticker Breadcrumbs & Action) --}}
    <x-slot name="header">
        <div class="sticky top-0 z-30 bg-white border-b-[4px] border-[#1A1A2E] shadow-[0_4px_0_#FFD166] transition-all">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                
                {{-- BREADCRUMBS GAYA STIKER --}}
                <nav class="flex mb-4">
                    <ol class="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                        <li>
                            <a href="{{ route('home') }}" class="text-gray-400 hover:text-[#1A1A2E]">🏠 Home</a>
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-gray-300">/</span>
                            <a href="{{ route('pets.index') }}" class="text-gray-400 hover:text-[#1A1A2E]">🐾 My Pets</a>
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-gray-300">/</span>
                            <span class="px-3 py-1 bg-[#EF476F] text-white rounded-lg border-2 border-[#1A1A2E] shadow-[2px_2px_0_#1A1A2E]">
                                📋 Records: {{ $pet->name }}
                            </span>
                        </li>
                    </ol>
                </nav>

                <div class="flex items-center justify-between">
                    <h2 class="font-black text-2xl text-[#1A1A2E] uppercase tracking-tighter">Medical Logs</h2>
                    
                    <a href="{{ route('pets.records.create', $pet->id) }}" 
                       class="group relative inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1A1A2E] text-white font-black text-xs uppercase tracking-widest rounded-2xl border-[3px] border-[#1A1A2E] shadow-[5px_5px_0_#06D6A0] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:scale-95 transition-all">
                        <span>✍️</span> Add Record
                    </a>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="py-12 bg-[#FFF8F0] min-h-screen font-sans overflow-hidden">
        
        {{-- DECORATIVE BACKGROUND --}}
        <div class="fixed inset-0 pointer-events-none select-none opacity-[0.08] z-0">
            <div class="absolute inset-0" style="background-image: radial-gradient(#1A1A2E 1.2px, transparent 1.2px); background-size: 30px 30px;"></div>
        </div>

        <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            
            {{-- PET SUMMARY BANNER (ID Card Style) --}}
            <div class="bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] p-8 mb-16 shadow-[12px_12px_0px_#FFD166] relative overflow-hidden rotate-[-1deg]">
                {{-- Tape Decoration --}}
                <div class="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-10 bg-[#118AB2]/90 border-2 border-[#1A1A2E] rotate-1 z-20"></div>
                
                <div class="relative z-10 flex flex-col sm:flex-row items-center gap-8">
                    {{-- Photo Polaroid Style --}}
                    <div class="relative group">
                        <div class="w-28 h-28 rounded-2xl overflow-hidden border-[4px] border-[#1A1A2E] shadow-[6px_6px_0_#E5E7EB] bg-white transition-transform group-hover:rotate-3">
                            @if($pet->photo_url)
                                <img src="{{ $pet->photo_url }}" class="w-full h-full object-cover grayscale-[0.2]">
                            @else
                                <div class="w-full h-full flex items-center justify-center bg-[#FFF8F0] text-5xl">
                                    {{ strtolower($pet->species) == 'cat' ? '🐱' : '🐶' }}
                                </div>
                            @endif
                        </div>
                    </div>
                    
                    <div class="flex-1 text-center sm:text-left">
                        <h1 class="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-3">{{ $pet->name }}</h1>
                        <div class="flex flex-wrap justify-center sm:justify-start gap-3">
                            <span class="px-3 py-1.5 rounded-xl bg-[#F0F9FF] border-[3px] border-[#1A1A2E] text-[10px] font-black uppercase tracking-widest text-[#118AB2] shadow-[3px_3px_0_#118AB2]">
                                🧬 {{ $pet->breed ?? 'Mixed breed' }}
                            </span>
                            <span class="px-3 py-1.5 rounded-xl bg-[#FFFBEB] border-[3px] border-[#1A1A2E] text-[10px] font-black uppercase tracking-widest text-[#B45309] shadow-[3px_3px_0_#FFD166]">
                               🎂 {{ $pet->date_of_birth ? $pet->date_of_birth->diffForHumans(null, true) : '-' }}
                            </span>
                            <span class="px-3 py-1.5 rounded-xl bg-[#FFF5F4] border-[3px] border-[#1A1A2E] text-[10px] font-black uppercase tracking-widest text-[#EF476F] shadow-[3px_3px_0_#EF476F]">
                                📂 {{ $records->total() }} Total Logs
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {{-- TIMELINE SECTION (Gaya Zig-zag Sticker) --}}
            <div class="relative space-y-12 before:absolute before:inset-0 before:ml-5 md:before:mx-auto before:h-full before:w-[4px] before:bg-dashed before:border-l-4 before:border-dashed before:border-gray-300 z-0">
                
                @forelse ($records as $record)
                    @php $style = getTypeStyle($record->type); @endphp

                    <div class="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                        
                        {{-- Timeline Dot (Sticker Style) --}}
                        <div class="flex items-center justify-center w-12 h-12 rounded-2xl border-[4px] border-[#1A1A2E] bg-white shadow-[4px_4px_0_#1A1A2E] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:scale-110 group-hover:rotate-6 transition-all">
                            <span class="text-2xl">{{ $style['emoji'] }}</span>
                        </div>
                        
                        {{-- Card Content (Neo-Brutalism Card) --}}
                        <div class="w-[calc(100%-4.5rem)] md:w-[calc(50%-3rem)] p-6 bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] {{ $style['shadow'] }} transition-all group-hover:-translate-y-2 {{ $loop->odd ? 'md:-rotate-1' : 'md:rotate-1' }}">
                            
                            {{-- Header: Type & Date --}}
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b-2 border-dashed border-gray-100 pb-4">
                                <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border-[3px] {{ $style['border'] }} {{ $style['bg'] }} {{ $style['text'] }}">
                                    {{ $record->type }}
                                </span>
                                <div class="text-left sm:text-right">
                                    <span class="block text-sm font-black text-[#1A1A2E] uppercase">{{ $record->record_date->format('d M Y') }}</span>
                                    <span class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ $record->record_date->diffForHumans() }}</span>
                                </div>
                            </div>

                            {{-- Vet & Notes --}}
                            <div class="space-y-4 mb-6">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 rounded-xl bg-[#FFF8F0] border-2 border-[#1A1A2E] flex items-center justify-center text-xl">👨‍⚕️</div>
                                    <h3 class="text-sm font-black text-[#1A1A2E] uppercase tracking-tight">
                                        Dr. {{ $record->vet_name ?? 'Anonymous' }}
                                    </h3>
                                </div>
                                <p class="text-sm font-bold text-gray-600 leading-relaxed bg-[#FFF8F0] p-4 rounded-2xl border-2 border-dashed border-gray-200">
                                    {{ $record->notes ?? 'No additional clinical notes.' }}
                                </p>
                            </div>

                            {{-- Attachment --}}
                            @if ($record->attachment_path)
                                <a href="{{ asset('storage/' . $record->attachment_path) }}" target="_blank" 
                                   class="flex items-center gap-4 p-4 rounded-2xl bg-white border-[3px] border-[#1A1A2E] shadow-[4px_4px_0_#EF476F] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all mb-6 group/file">
                                    <span class="text-2xl">📎</span>
                                    <div class="flex-1 min-w-0">
                                        <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest">Medical File</p>
                                        <p class="text-[9px] font-bold text-gray-400 uppercase group-hover/file:text-[#EF476F]">Click to Preview</p>
                                    </div>
                                </a>
                            @endif

                            {{-- Actions Footer --}}
                            <div class="pt-4 border-t-2 border-dashed border-gray-100 flex justify-between items-center">
                                <span class="text-[9px] font-black text-gray-300 font-mono tracking-tighter uppercase">ID: #{{ substr($record->id, 0, 8) }}</span>
                                
                                <div class="flex items-center gap-3">
                                    <a href="{{ route('records.edit', $record->id) }}" 
                                       class="w-10 h-10 flex items-center justify-center bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[3px_3px_0_#118AB2] hover:bg-[#118AB2] hover:text-white transition-all" title="Edit">
                                        ✏️
                                    </a>
                                    
                                    <button type="button" 
                                            x-data
                                            @click="$dispatch('open-confirm-modal', { 
                                                actionUrl: '{{ route('records.destroy', $record->id) }}', 
                                                actionMethod: 'DELETE', 
                                                title: 'Hapus Rekam Medis?', 
                                                content: 'Data tanggal {{ $record->record_date->format('d M Y') }} akan dihapus selamanya.', 
                                                confirmText: 'Hapus', 
                                                confirmColor: 'red' 
                                            })"
                                            class="w-10 h-10 flex items-center justify-center bg-white border-[3px] border-[#1A1A2E] rounded-xl shadow-[3px_3px_0_#EF476F] hover:bg-[#EF476F] hover:text-white transition-all" title="Delete">
                                        🗑️
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                @empty
                    {{-- EMPTY STATE GAYA POSTER --}}
                    <div class="flex flex-col items-center justify-center py-24 text-center relative z-10">
                        <div class="w-32 h-32 bg-white border-[5px] border-[#1A1A2E] rounded-[2.5rem] flex items-center justify-center shadow-[10px_10px_0px_#FFD166] mb-8 animate-bounce">
                            <span class="text-6xl">📂</span>
                        </div>
                        <h3 class="text-3xl font-black text-gray-900 uppercase tracking-tighter">No History Yet!</h3>
                        <p class="text-sm font-bold text-gray-500 max-w-xs mx-auto mt-2 mb-10 uppercase tracking-tight">
                            Perjalanan kesehatan {{ $pet->name }} dimulai dari sini. Catat vaksinasi atau cek up pertamanya!
                        </p>
                        <a href="{{ route('pets.records.create', $pet->id) }}" 
                           class="px-10 py-5 bg-[#1A1A2E] text-white font-black uppercase tracking-[0.2em] text-xs rounded-2xl shadow-[6px_6px_0_#EF476F] hover:-translate-y-1 active:translate-y-0 transition-all">
                            ✍️ Add First Record
                        </a>
                    </div>
                @endforelse

            </div>

            {{-- Pagination Neo-Brutalism --}}
            @if($records->hasPages())
                <div class="mt-20 flex justify-center pb-10">
                    <div class="p-4 bg-white border-[4px] border-[#1A1A2E] rounded-2xl shadow-[6px_6px_0px_#118AB2]">
                        {{ $records->links() }}
                    </div>
                </div>
            @endif

        </div>
    </div>

    <style>
        /* Tetap pakai DNA animasi yang sama */
        @keyframes drift-slow {
            0%, 100% { transform: translate(0, 0); }
            50% { transform: translate(20px, -20px); }
        }
        .animate-drift-slow { animation: drift-slow 12s ease-in-out infinite; }
    </style>
</x-app-layout>
