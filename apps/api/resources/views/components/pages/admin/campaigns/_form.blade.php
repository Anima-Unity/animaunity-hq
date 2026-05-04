@props(['campaign' => null])

@php
    $isEdit = !is_null($campaign);
    // URL Gambar eksisting untuk preview saat edit
    $currentImage = $isEdit && $campaign->featured_image_path ? asset('storage/' . $campaign->featured_image_path) : null;
@endphp

<form method="POST" 
      action="{{ $isEdit ? route('admin.campaigns.update', $campaign) : route('admin.campaigns.store') }}" 
      enctype="multipart/form-data"
      class="animate-fade-in-up"
      x-data="{ 
          photoName: null, 
          photoPreview: '{{ $currentImage }}',
          currency: '{{ old('currency', $campaign->currency ?? 'IDR') }}',
          
          // Logika Format Uang
          rawPrice: '{{ old('target_amount', $campaign->target_amount ?? '') }}',
          
          get formattedPrice() {
              if (!this.rawPrice) return '';
              let number = this.rawPrice;
              let locale = this.currency === 'IDR' ? 'id-ID' : 'en-US';
              return new Intl.NumberFormat(locale).format(number);
          },
          
          handleInput(e) {
              let value = e.target.value.replace(/[^0-9]/g, '');
              this.rawPrice = value;
              
              if (value) {
                  let locale = this.currency === 'IDR' ? 'id-ID' : 'en-US';
                  e.target.value = new Intl.NumberFormat(locale).format(value);
              } else {
                  e.target.value = '';
              }
          }
      }">
    
    @csrf
    @if ($isEdit)
        @method('PATCH')
    @endif

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div class="lg:col-span-2 space-y-6">
            
            <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                <x-ui.input-label for="title" :value="__('Judul Campaign')" class="sr-only" />
                <input type="text" 
                       id="title" 
                       name="title" 
                       value="{{ old('title', $campaign->title ?? '') }}"
                       placeholder="Tulis Judul Campaign..."
                       class="block w-full border-0 border-b-2 border-transparent bg-transparent px-0 py-2 text-3xl font-extrabold text-gray-900 placeholder:text-gray-300 focus:border-coral-500 focus:ring-0 transition-all duration-300"
                       required autofocus />
                <x-ui.input-error :messages="$errors->get('title')" class="mt-2" />
            </div>

            <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 min-h-[500px]">
                <div class="flex justify-between items-center mb-6">
                    <label for="description" class="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                        <span>📝</span> {{ __('Cerita & Deskripsi') }}
                    </label>
                    <span class="text-xs font-bold text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">Markdown Supported</span>
                </div>
                
                <textarea id="description" 
                          name="description" 
                          rows="15" 
                          placeholder="Ceritakan tujuan penggalangan dana sedetail mungkin..."
                          class="block w-full border-0 bg-gray-50/50 rounded-2xl text-gray-600 placeholder:text-gray-300 focus:ring-2 focus:ring-coral-500/20 focus:bg-white transition-all duration-300 resize-y p-6 leading-relaxed text-base" 
                          required>{{ old('description', $campaign->description ?? '') }}</textarea>
                <x-ui.input-error :messages="$errors->get('description')" class="mt-2" />
            </div>
        </div>

        <div class="space-y-6">

            <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                <div class="flex items-center gap-2 text-gray-900 mb-2 border-b border-gray-100 pb-3">
                    <span class="text-lg">🎯</span>
                    <h3 class="text-sm font-bold uppercase tracking-wider">Target & Waktu</h3>
                </div>
                
                <div>
                    <x-ui.input-label for="target_amount_display" :value="__('Target Donasi')" class="text-xs font-bold text-gray-500 uppercase mb-1.5" />
                    
                    <div class="flex rounded-xl shadow-sm bg-gray-50 border border-transparent focus-within:border-coral-500 focus-within:ring-1 focus-within:ring-coral-500 transition-all overflow-hidden">
                        <div class="flex items-center border-r border-gray-200">
                            <select name="currency" 
                                    id="currency" 
                                    x-model="currency"
                                    class="h-full border-0 bg-gray-100 py-0 pl-3 pr-8 text-gray-600 focus:ring-0 sm:text-sm font-bold cursor-pointer hover:bg-gray-200 transition-colors">
                                <option value="IDR">IDR</option>
                                <option value="USD">USD</option>
                            </select>
                        </div>
                        
                        <input type="text" 
                               id="target_amount_display" 
                               x-bind:value="formattedPrice"
                               x-on:input="handleInput($event)"
                               class="block flex-1 border-0 bg-transparent py-3.5 pl-4 text-gray-900 placeholder:text-gray-300 focus:ring-0 sm:text-xl font-black tracking-wide" 
                               placeholder="0" 
                               required />
                               
                        <input type="hidden" name="target_amount" :value="rawPrice">
                    </div>
                    
                    <p class="mt-2 text-[10px] font-bold text-gray-400">
                        Format otomatis: <span x-text="currency === 'IDR' ? 'Titik (.)' : 'Koma (,)'"></span>
                    </p>
                    <x-ui.input-error :messages="$errors->get('target_amount')" class="mt-2" />
                </div>

                <div>
                    <x-ui.input-label for="end_date" :value="__('Batas Waktu (Opsional)')" class="text-xs font-bold text-gray-500 uppercase mb-1.5" />
                    <input type="date" 
                           id="end_date" 
                           name="end_date" 
                           value="{{ old('end_date', $campaign?->end_date?->format('Y-m-d')) }}"
                           class="block w-full rounded-xl border-transparent bg-gray-50 text-gray-700 shadow-sm focus:border-coral-500 focus:ring-coral-500 focus:bg-white transition-all font-medium py-2.5" />
                    <p class="mt-2 text-[10px] font-bold text-gray-400">Kosongkan jika campaign berlangsung selamanya (∞).</p>
                    <x-ui.input-error :messages="$errors->get('end_date')" class="mt-2" />
                </div>
            </div>

            <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div class="flex items-center gap-2 text-gray-900 mb-4">
                    <span class="text-lg">🖼️</span>
                    <h3 class="text-sm font-bold uppercase tracking-wider">Banner Campaign</h3>
                </div>
                
                <div class="mb-4 rounded-2xl overflow-hidden bg-gray-50 w-full h-48 relative group border-2 border-gray-100"
                     x-show="photoPreview" style="display: none;">
                    <img :src="photoPreview" class="w-full h-full object-cover">
                    
                    <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <span class="bg-white/90 backdrop-blur-md text-gray-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                            🔄 Ganti Gambar
                        </span>
                    </div>
                </div>

                <label class="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer bg-gray-50 hover:bg-coral-50 hover:border-coral-400 transition-all duration-300 group">
                    <div class="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                        <div class="mb-2 text-gray-400 group-hover:text-coral-500 transition-colors">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        </div>
                        <p class="text-sm text-gray-500 group-hover:text-coral-600 font-medium">
                            <span x-show="!photoName">Upload Banner</span>
                            <span x-show="photoName" x-text="photoName" class="font-bold text-coral-600 truncate max-w-[200px] block"></span>
                        </p>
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
                <x-ui.input-error :messages="$errors->get('featured_image')" class="mt-2" />
            </div>

            <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div class="flex items-center justify-between">
                    <div class="flex flex-col">
                        <span class="text-sm font-bold text-gray-900">Status Campaign</span>
                        <span class="text-xs text-gray-500 font-bold mt-0.5">Terima donasi sekarang?</span>
                    </div>
                    
                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" 
                               id="is_active" 
                               name="is_active" 
                               value="1" 
                               @checked(old('is_active', $campaign->is_active ?? true)) 
                               class="sr-only peer">
                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-coral-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-coral-500"></div>
                    </label>
                </div>
            </div>

            <div class="pt-2">
                <button type="submit" class="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-coral-500/20 text-sm font-bold text-white bg-coral-600 hover:bg-coral-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-coral-500 transition-all duration-200 transform hover:-translate-y-0.5 active:scale-95 gap-2">
                    <span>🚀</span>
                    {{ $isEdit ? __('Simpan Perubahan') : __('Mulai Campaign') }}
                </button>
            </div>
        </div>
    </div>
</form>
