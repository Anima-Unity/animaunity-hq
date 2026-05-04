<x-app-layout>
    <x-slot name="header">
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
                <a href="{{ route('community.show', $post) }}" 
                   class="group flex items-center justify-center w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-400 hover:border-coral-200 hover:text-coral-600 transition-all shadow-sm">
                    <svg class="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                </a>
                <div>
                    <h2 class="font-bold text-xl text-gray-900 leading-tight">
                        Edit Postingan
                    </h2>
                    <p class="text-xs text-gray-500 font-medium mt-0.5">Perbarui konten diskusi Anda.</p>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50/50 min-h-screen">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <form method="POST" action="{{ route('community.update', $post) }}">
                @csrf
                @method('PATCH')

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    
                    {{-- LEFT COLUMN: EDITOR --}}
                    <div class="lg:col-span-2 space-y-6">
                        
                        {{-- Editor Card --}}
                        <div class="bg-white rounded-3xl shadow-sm ring-1 ring-gray-900/5 p-6 sm:p-8">
                            
                            {{-- Title Input --}}
                            <div class="mb-6">
                                <label for="title" class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Judul Topik</label>
                                <div class="relative group">
                                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <svg class="w-5 h-5 text-gray-400 group-focus-within:text-coral-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"/></svg>
                                    </div>
                                    <input id="title" name="title" type="text" value="{{ old('title', $post->title) }}" required autofocus
                                           class="block w-full pl-12 pr-4 py-3 rounded-xl border-gray-200 bg-gray-50 text-gray-900 text-lg font-bold placeholder-gray-400 focus:bg-white focus:border-coral-500 focus:ring-coral-500 transition-all" 
                                           placeholder="Berikan judul yang menarik...">
                                </div>
                                <x-ui.input-error :messages="$errors->get('title')" class="mt-2" />
                            </div>

                            {{-- Body Textarea --}}
                            <div>
                                <label for="body" class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Isi Diskusi</label>
                                <div class="relative group">
                                    <textarea id="body" name="body" rows="12" 
                                              class="block w-full p-4 rounded-xl border-gray-200 bg-gray-50 text-gray-800 leading-relaxed placeholder-gray-400 focus:bg-white focus:border-coral-500 focus:ring-coral-500 transition-all resize-y"
                                              placeholder="Apa yang ingin Anda diskusikan?">{{ old('body', $post->body) }}</textarea>
                                    
                                    {{-- Formatting Toolbar Mockup (Visual Only) --}}
                                    <div class="absolute bottom-3 right-3 flex gap-2">
                                        <button type="button" class="p-1.5 text-gray-400 hover:text-coral-600 bg-white rounded-lg border border-gray-200 hover:border-coral-200 shadow-sm transition-colors" title="Bold">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 12h8a4 4 0 100-8H6v8zm0 0h8a4 4 0 110 8H6v-8z"/></svg>
                                        </button>
                                        <button type="button" class="p-1.5 text-gray-400 hover:text-coral-600 bg-white rounded-lg border border-gray-200 hover:border-coral-200 shadow-sm transition-colors" title="Italic">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4M6 16l-4-4 4-4M14 4l-4 16"/></svg>
                                        </button>
                                        <button type="button" class="p-1.5 text-gray-400 hover:text-coral-600 bg-white rounded-lg border border-gray-200 hover:border-coral-200 shadow-sm transition-colors" title="List">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                                        </button>
                                    </div>
                                </div>
                                <x-ui.input-error :messages="$errors->get('body')" class="mt-2" />
                            </div>

                        </div>

                        {{-- Action Buttons --}}
                        <div class="flex items-center justify-end gap-4">
                            <a href="{{ route('community.show', $post) }}" class="px-6 py-3 rounded-xl text-sm font-bold text-gray-500 hover:text-gray-900 hover:bg-white transition-all">
                                Batalkan
                            </a>
                            <button type="submit" class="px-8 py-3 bg-coral-600 hover:bg-coral-700 text-white font-bold rounded-xl shadow-lg shadow-coral-500/20 transition-all transform hover:-translate-y-0.5 flex items-center gap-2">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                                Simpan Perubahan
                            </button>
                        </div>

                    </div>

                    {{-- RIGHT COLUMN: GUIDELINES (Sticky) --}}
                    <div class="lg:col-span-1 space-y-6">
                        <div class="bg-blue-50 border border-blue-100 rounded-3xl p-6 lg:sticky lg:top-24">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="p-2 bg-white rounded-xl text-blue-500 shadow-sm">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                </div>
                                <h3 class="font-bold text-blue-900">Panduan Posting</h3>
                            </div>
                            
                            <ul class="space-y-4 text-sm text-blue-800/80">
                                <li class="flex gap-3">
                                    <svg class="w-5 h-5 shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                    <span>Gunakan bahasa yang sopan dan mudah dimengerti.</span>
                                </li>
                                <li class="flex gap-3">
                                    <svg class="w-5 h-5 shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                    <span>Pastikan topik relevan dengan komunitas pecinta hewan.</span>
                                </li>
                                <li class="flex gap-3">
                                    <svg class="w-5 h-5 shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                    <span>Hindari menyebarkan informasi palsu atau hoax.</span>
                                </li>
                            </ul>

                            <div class="mt-6 pt-6 border-t border-blue-200/50">
                                <p class="text-xs text-blue-600 text-center">
                                    Postingan Anda akan terlihat oleh publik. Pastikan tidak membagikan data pribadi yang sensitif.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </form>

        </div>
    </div>
</x-app-layout>

