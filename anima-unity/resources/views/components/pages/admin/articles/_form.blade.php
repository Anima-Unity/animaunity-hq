@props(['article' => null])

@php
    $isEdit = !is_null($article);
    // URL gambar default atau gambar dari database
    $currentImage = $isEdit && $article->featured_image_path ? $article->featured_image_url : null;
@endphp

<form method="POST" 
      action="{{ $isEdit ? route('admin.articles.update', $article) : route('admin.articles.store') }}" 
      enctype="multipart/form-data"
      class="animate-fade-in-up">
    
    @csrf
    @if ($isEdit)
        @method('PATCH')
    @endif

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div class="lg:col-span-2 space-y-6">
            
            <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                <x-ui.input-label for="title" :value="__('Judul Artikel')" class="sr-only" />
                <input type="text" 
                       id="title" 
                       name="title" 
                       value="{{ old('title', $article->title ?? '') }}"
                       placeholder="Tulis judul yang menarik di sini..."
                       class="block w-full border-0 border-b-2 border-transparent bg-transparent px-0 py-2 text-3xl font-extrabold placeholder:text-gray-300 focus:border-coral-500 focus:ring-0 sm:text-4xl transition-all duration-300 text-gray-900"
                       required autofocus />
                <x-ui.input-error :messages="$errors->get('title')" class="mt-2" />
            </div>

            <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 min-h-[600px]">
                <div class="flex justify-between items-center mb-6">
                    <label for="content" class="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                        <span>📝</span> {{ __('Konten Artikel') }}
                    </label>
                    <span class="text-xs font-bold text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100 uppercase tracking-wide">Markdown Supported</span>
                </div>
                
                <textarea id="content" 
                          name="content" 
                          rows="25" 
                          placeholder="Mulai mengetik cerita anda..."
                          class="block w-full border-0 bg-gray-50/50 rounded-2xl text-gray-600 placeholder:text-gray-300 focus:ring-2 focus:ring-coral-500/20 focus:bg-white transition-all duration-300 resize-y p-6 leading-relaxed text-lg"
                          required>{{ old('content', $article->content ?? '') }}</textarea>
                <x-ui.input-error :messages="$errors->get('content')" class="mt-2" />
            </div>
        </div>

        <div class="space-y-6">
            
            <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div class="flex items-center gap-2 mb-4 text-coral-600">
                    <span class="text-lg">🚀</span>
                    <h3 class="text-sm font-bold uppercase tracking-wider">Publikasi</h3>
                </div>
                
                <div class="flex items-center justify-between bg-gray-50 p-4 rounded-xl border border-gray-100 hover:bg-white hover:border-coral-200 transition-colors">
                    <span class="text-sm font-bold text-gray-700">Tayangkan Sekarang?</span>
                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" 
                               id="is_published" 
                               name="is_published" 
                               value="1" 
                               @checked(old('is_published', $article->is_published ?? false)) 
                               class="sr-only peer">
                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-coral-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-coral-500"></div>
                    </label>
                </div>

                <div class="mt-6 pt-6 border-t border-gray-100">
                    <button type="submit" class="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-coral-500/20 text-sm font-bold text-white bg-coral-600 hover:bg-coral-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-coral-500 transition-all transform hover:-translate-y-0.5 active:scale-95 gap-2">
                        <span>💾</span>
                        {{ $isEdit ? __('Simpan Perubahan') : __('Terbitkan Artikel') }}
                    </button>
                </div>
            </div>

            <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
                 x-data="{ 
                    photoName: null, 
                    photoPreview: '{{ $currentImage }}' 
                 }">
                 
                <div class="flex items-center gap-2 mb-4 text-gray-900">
                    <span class="text-lg">🖼️</span>
                    <h3 class="text-sm font-bold uppercase tracking-wider">Gambar Unggulan</h3>
                </div>
                
                <div class="mb-4 relative group rounded-2xl overflow-hidden bg-gray-50 w-full aspect-video flex items-center justify-center border-2 border-gray-100"
                     x-show="photoPreview" style="display: none;">
                    <img :src="photoPreview" class="w-full h-full object-cover">
                    
                    <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <span class="bg-white/90 backdrop-blur text-gray-900 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                            🔄 Ganti Gambar
                        </span>
                    </div>
                </div>

                <div class="relative">
                    <label for="featured_image" 
                           class="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer bg-gray-50 hover:bg-coral-50 hover:border-coral-400 transition-all duration-300 group">
                        
                        <div class="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                            <div class="mb-3 p-2 bg-white rounded-full text-gray-400 group-hover:text-coral-500 shadow-sm transition-colors">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            </div>
                            
                            <p class="mb-1 text-sm text-gray-500 group-hover:text-coral-600 font-medium">
                                <span x-show="!photoName">Klik untuk upload</span>
                                <span x-show="photoName" class="font-bold text-coral-600" x-text="photoName"></span>
                            </p>
                            <p class="text-[10px] text-gray-400 font-bold uppercase tracking-wide">SVG, PNG, JPG (Max 2MB)</p>
                        </div>

                        <input id="featured_image" 
                               type="file" 
                               name="featured_image" 
                               class="hidden" 
                               accept="image/*"
                               x-ref="photo"
                               x-on:change="
                                    photoName = $refs.photo.files[0].name;
                                    const reader = new FileReader();
                                    reader.onload = (e) => {
                                        photoPreview = e.target.result;
                                    };
                                    reader.readAsDataURL($refs.photo.files[0]);
                               " />
                    </label>
                </div>
                <x-ui.input-error :messages="$errors->get('featured_image')" class="mt-2" />
            </div>

            <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center gap-2">
                        <span class="text-lg">🔍</span>
                        <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider">SEO Setup</h3>
                    </div>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-pastel-lime-100 text-pastel-lime-800 border border-pastel-lime-200">Recommended</span>
                </div>

                <div>
                    <x-ui.input-label for="meta_description" :value="__('Meta Deskripsi')" class="text-xs font-bold text-gray-400 uppercase mb-1.5" />
                    <textarea id="meta_description" name="meta_description" rows="4" 
                              class="block w-full text-sm rounded-xl border-gray-200 shadow-sm focus:border-coral-500 focus:ring-coral-500 transition-colors resize-none placeholder:text-gray-300 leading-relaxed"
                              placeholder="Ringkasan singkat artikel ini untuk mesin pencari...">{{ old('meta_description', $article->meta_description ?? '') }}</textarea>
                    <x-ui.input-error :messages="$errors->get('meta_description')" class="mt-2" />
                    <div class="flex justify-end mt-2">
                         <span class="text-[10px] text-gray-400 font-bold">Max 160 Karakter</span>
                    </div>
                </div>
            </div>

        </div>
    </div>
</form>
