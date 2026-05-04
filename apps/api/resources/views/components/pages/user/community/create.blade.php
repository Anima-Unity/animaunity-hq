<x-app-layout>
    {{-- Header Halaman --}}
    <x-slot name="header">
        <div class="bg-white border-b border-gray-200 sticky top-0 z-30">
            <div class="max-w-4xl mx-auto px-4 py-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4">
                        <a href="{{ route('community.index') }}" 
                           class="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-all">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                            </svg>
                        </a>
                        <h2 class="font-bold text-xl text-gray-900 tracking-tight">
                            Buat Postingan
                        </h2>
                    </div>
                    
                    <button type="submit" form="create-post-form" 
                            class="bg-[#FF6F61] hover:bg-[#E85A4F] text-white font-bold px-6 py-2.5 rounded-xl shadow-sm hover:shadow-md transform active:scale-95 transition-all duration-200 flex items-center gap-2">
                        <span>Terbitkan</span>
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                    </button>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="bg-gray-50 min-h-screen py-8">
        <div class="max-w-4xl mx-auto px-4 sm:px-6">
            
            {{-- Error Handling --}}
            @if ($errors->any())
                <div class="bg-white border-l-4 border-red-500 rounded-xl p-4 mb-6 shadow-sm animate-pulse">
                    <div class="flex items-start gap-3">
                        <svg class="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                        </svg>
                        <div>
                            <h3 class="text-red-800 font-bold text-sm mb-1">Periksa input Anda:</h3>
                            <ul class="text-red-600 text-sm space-y-1 list-disc list-inside">
                                @foreach ($errors->all() as $error)
                                    <li>{{ $error }}</li>
                                @endforeach
                            </ul>
                        </div>
                    </div>
                </div>
            @endif

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {{-- MAIN FORM (Left Column) --}}
                <div class="lg:col-span-2">
                    <div class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                        
                        {{-- Author Info --}}
                        <div class="px-6 py-5 border-b border-gray-100 bg-white">
                            <div class="flex items-center gap-3">
                                <img class="w-10 h-10 rounded-xl object-cover border border-gray-200" 
                                     src="{{ auth()->user()->profile_photo_url }}" 
                                     alt="{{ auth()->user()->name }}">
                                <div>
                                    <p class="font-bold text-gray-900 text-sm">{{ auth()->user()->name }}</p>
                                    <button type="button" class="flex items-center gap-1 text-xs font-medium text-gray-500 bg-gray-50 px-2 py-0.5 rounded-lg border border-gray-100 mt-0.5 cursor-default">
                                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                        Publik
                                    </button>
                                </div>
                            </div>
                        </div>

                        <form method="POST" action="{{ route('community.store') }}" id="create-post-form">
                            @csrf

                            <div class="p-6 space-y-2 min-h-[400px]">
                                {{-- Title --}}
                                <div>
                                    <input id="title" 
                                           type="text" 
                                           name="title" 
                                           value="{{ old('title') }}"
                                           class="w-full text-2xl font-bold text-gray-900 border-0 focus:ring-0 placeholder-gray-300 px-0 py-2 bg-transparent"
                                           placeholder="Beri judul menarik..."
                                           required 
                                           autofocus>
                                </div>

                                {{-- Body --}}
                                <div class="flex-1">
                                    <textarea id="body" 
                                              name="body" 
                                              class="w-full text-base text-gray-600 border-0 focus:ring-0 resize-none placeholder-gray-300 px-0 leading-relaxed bg-transparent min-h-[250px]"
                                              placeholder="Ceritakan pengalaman atau pertanyaanmu di sini...">{{ old('body') }}</textarea>
                                </div>
                            </div>

                            {{-- Media Toolbar --}}
                            <div class="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center gap-2 overflow-x-auto">
                                <button type="button" class="flex items-center gap-2 text-gray-500 hover:text-[#FF6F61] hover:bg-[#FFF5F4] px-3 py-2 rounded-lg transition-all duration-200 group">
                                    <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                    <span class="text-xs font-bold">Foto</span>
                                </button>

                                <button type="button" class="flex items-center gap-2 text-gray-500 hover:text-[#FF6F61] hover:bg-[#FFF5F4] px-3 py-2 rounded-lg transition-all duration-200 group">
                                    <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                    <span class="text-xs font-bold">Video</span>
                                </button>

                                <div class="w-px h-6 bg-gray-200 mx-1"></div>

                                <button type="button" class="flex items-center gap-2 text-gray-500 hover:text-[#FF6F61] hover:bg-[#FFF5F4] px-3 py-2 rounded-lg transition-all duration-200 group">
                                    <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
                                    <span class="text-xs font-bold">Topik</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {{-- SIDEBAR (Right Column) --}}
                <div class="lg:col-span-1 space-y-6">
                    
                    {{-- Tips Card (Solid & Clean) --}}
                    <div class="bg-[#FFF5F4] rounded-2xl p-6 border border-rose-100">
                        <div class="flex items-start gap-3 mb-4">
                            <div class="bg-white p-2 rounded-lg text-[#FF6F61] shadow-sm">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-gray-900">Tips Konten Menarik</h4>
                                <p class="text-xs text-gray-500">Tingkatkan interaksi postinganmu</p>
                            </div>
                        </div>
                        <ul class="space-y-3 text-sm text-gray-700">
                            <li class="flex items-start gap-2.5">
                                <svg class="w-4 h-4 text-[#FF6F61] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                                <span>Buat judul yang singkat dan jelas</span>
                            </li>
                            <li class="flex items-start gap-2.5">
                                <svg class="w-4 h-4 text-[#FF6F61] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                                <span>Sertakan foto untuk visual yang lebih baik</span>
                            </li>
                            <li class="flex items-start gap-2.5">
                                <svg class="w-4 h-4 text-[#FF6F61] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                                <span>Gunakan bahasa yang sopan dan ramah</span>
                            </li>
                        </ul>
                    </div>

                    {{-- Guidelines Card --}}
                    <div class="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
                        <div class="flex items-center gap-3 mb-2">
                            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            <h4 class="font-bold text-gray-900 text-sm">Pedoman Komunitas</h4>
                        </div>
                        
                        <p class="text-xs text-gray-500 leading-relaxed">
                            Pastikan postingan Anda mematuhi aturan komunitas kami. Konten yang mengandung unsur SARA, kebencian, atau hoax akan dihapus. 
                            <a href="{{ route('community.guidelines') }}" class="text-[#FF6F61] font-bold hover:underline">Baca selengkapnya</a>.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    </div>

    {{-- Script --}}
    <script>
        // Auto-resize textarea
        const textarea = document.getElementById('body');
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    </script>
</x-app-layout>
