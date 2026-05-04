<section class="relative bg-white rounded-box shadow-xl shadow-gray-200/50 border border-white overflow-hidden p-6 sm:p-10">
    
    {{-- Background Decoration --}}
    <div class="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-pastel-blue-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-pastel-orange-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

    <header class="relative mb-10 border-b border-gray-100 pb-6">
        <h2 class="text-2xl font-black text-gray-800 tracking-tight flex items-center gap-2">
            <span>🪪</span> {{ __('Informasi Profil') }}
        </h2>
        <p class="mt-2 text-sm text-gray-500 font-medium leading-relaxed max-w-2xl">
            {{ __("Perbarui foto profil, nama tampilan, dan alamat email akun Anda agar kami dapat mengenali Anda lebih baik.") }}
        </p>
    </header>

    <form id="send-verification" method="post" action="{{ route('verification.send') }}">
        @csrf
    </form>

    <form method="post" action="{{ route('profile.update') }}" class="relative" enctype="multipart/form-data">
        @csrf
        @method('patch')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {{-- KOLOM 1: Avatar Uploader (Lebar 4 kolom) --}}
            <div class="lg:col-span-4 flex flex-col items-center justify-start pt-2" 
                 x-data="{ photoName: null, photoPreview: null }">
                
                <input type="file" class="hidden" accept="image/*" x-ref="photo" name="photo" x-on:change="
                               photoName = $refs.photo.files[0].name;
                               const reader = new FileReader();
                               reader.onload = (e) => {
                                   photoPreview = e.target.result;
                               };
                               reader.readAsDataURL($refs.photo.files[0]);
                       " />

                <div class="relative group cursor-pointer" x-on:click.prevent="$refs.photo.click()">
                    <div class="absolute -inset-1 bg-gradient-to-tr from-coral-300 to-pastel-blue-300 rounded-full opacity-70 blur-sm group-hover:opacity-100 transition duration-500"></div>

                    <div class="relative h-36 w-36 rounded-full border-[4px] border-white shadow-md overflow-hidden bg-gray-100"
                         x-show="! photoPreview">
                         {{-- Fallback jika tidak ada foto (inisial/default) bisa dihandle di backend, 
                              disini asumsi profile_photo_url selalu ada --}}
                        <img src="{{ Auth::user()->profile_photo_url }}" 
                             alt="{{ Auth::user()->name }}" 
                             class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105">
                    </div>

                    <div class="relative h-36 w-36 rounded-full border-[4px] border-white shadow-md overflow-hidden bg-cover bg-center bg-no-repeat"
                         x-show="photoPreview"
                         x-bind:style="'background-image: url(\'' + photoPreview + '\');'"
                         style="display: none;">
                    </div>

                    <div class="absolute inset-0 rounded-full bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-[2px]">
                        <span class="text-3xl transform scale-50 group-hover:scale-100 transition-transform duration-300 delay-75">📸</span>
                        <span class="text-[10px] text-white font-bold mt-1 uppercase tracking-widest">Ubah</span>
                    </div>

                    <div class="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow-lg border border-gray-100 text-coral-600 group-hover:rotate-12 transition-transform z-10">
                        <span class="block w-4 h-4 text-xs leading-none">✏️</span>
                    </div>
                </div>

                <div class="mt-5 text-center">
                    <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Foto Profil</p>
                    <p class="text-[10px] text-gray-400">JPG/PNG maks 2MB</p>
                    <x-ui.input-error class="mt-2" :messages="$errors->get('photo')" />
                </div>
            </div>


            {{-- KOLOM 2: Form Fields (Lebar 8 kolom) --}}
            <div class="lg:col-span-8 space-y-6">
                
                {{-- Name Field --}}
                <div class="group">
                    <x-ui.input-label for="name" :value="__('Nama Lengkap')" class="mb-2 text-xs font-extrabold uppercase text-gray-400 tracking-wider group-focus-within:text-coral-500 transition-colors" />
                    <div class="relative transition-all duration-300 transform group-focus-within:-translate-y-1">
                        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <span class="text-lg grayscale opacity-50 group-focus-within:grayscale-0 group-focus-within:opacity-100 transition-all">👤</span>
                        </div>
                        <input type="text" name="name" id="name" 
                               class="pl-11 block w-full rounded-field border-gray-200 bg-gray-50/50 text-gray-900 shadow-sm focus:border-coral-500 focus:bg-white focus:ring-coral-500/20 sm:text-sm transition-all duration-300 py-3" 
                               value="{{ old('name', $user->name) }}" 
                               required autofocus autocomplete="name"
                               placeholder="Nama lengkap kamu...">
                    </div>
                    <x-ui.input-error class="mt-2" :messages="$errors->get('name')" />
                </div>

                {{-- Email Field --}}
                <div class="group">
                    <x-ui.input-label for="email" :value="__('Alamat Email')" class="mb-2 text-xs font-extrabold uppercase text-gray-400 tracking-wider group-focus-within:text-coral-500 transition-colors" />
                    <div class="relative transition-all duration-300 transform group-focus-within:-translate-y-1">
                         <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <span class="text-lg grayscale opacity-50 group-focus-within:grayscale-0 group-focus-within:opacity-100 transition-all">📧</span>
                        </div>
                        <input type="email" name="email" id="email" 
                               class="pl-11 block w-full rounded-field border-gray-200 bg-gray-50/50 text-gray-900 shadow-sm focus:border-coral-500 focus:bg-white focus:ring-coral-500/20 sm:text-sm transition-all duration-300 py-3" 
                               value="{{ old('email', $user->email) }}" 
                               required autocomplete="username"
                               placeholder="nama@email.com">
                    </div>
                    <x-ui.input-error class="mt-2" :messages="$errors->get('email')" />

                    {{-- Verification Status --}}
                    @if ($user instanceof \Illuminate\Contracts\Auth\MustVerifyEmail && ! $user->hasVerifiedEmail())
                        <div class="mt-4 p-4 rounded-xl bg-pastel-yellow-50 border border-pastel-yellow-200 flex items-start gap-4 animate-fade-in">
                            <span class="text-xl">⚠️</span>
                            <div>
                                <p class="text-sm text-gray-800 font-bold">
                                    {{ __('Email belum diverifikasi.') }}
                                </p>
                                <p class="text-xs text-gray-600 mt-1 mb-2">
                                    {{ __('Fitur keamanan tertentu mungkin dibatasi.') }}
                                </p>
                                <button form="send-verification" class="text-xs font-bold px-3 py-1.5 bg-white border border-pastel-yellow-300 rounded-lg text-pastel-yellow-900 shadow-sm hover:shadow-md hover:bg-pastel-yellow-100 transition-all">
                                    {{ __('Kirim Ulang Verifikasi') }}
                                </button>

                                @if (session('status') === 'verification-link-sent')
                                    <div class="mt-3 text-xs font-bold text-emerald-600 flex items-center gap-1">
                                        <span>✅</span> {{ __('Link verifikasi baru telah dikirim.') }}
                                    </div>
                                @endif
                            </div>
                        </div>
                    @endif
                </div>

                {{-- Save Button Area --}}
                <div class="flex items-center justify-end gap-4 pt-6 mt-4 border-t border-gray-100/50">
                    
                    {{-- Success Message --}}
                    @if (session('status') === 'profile-updated')
                        <div x-data="{ show: true }"
                             x-show="show"
                             x-transition:enter="transition ease-out duration-300"
                             x-transition:enter-start="opacity-0 translate-y-2"
                             x-transition:enter-end="opacity-100 translate-y-0"
                             x-transition:leave="transition ease-in duration-300"
                             x-transition:leave-start="opacity-100 translate-y-0"
                             x-transition:leave-end="opacity-0 translate-y-2"
                             x-init="setTimeout(() => show = false, 3000)"
                             class="flex items-center gap-2 text-sm font-bold text-pastel-lime-700 bg-pastel-lime-50 px-4 py-2 rounded-xl border border-pastel-lime-200 shadow-sm">
                            <span>✨</span>
                            {{ __('Profil berhasil disimpan!') }}
                        </div>
                    @endif

                    <button type="submit" class="group relative inline-flex items-center px-6 py-3 bg-coral-500 hover:bg-coral-600 text-white font-bold rounded-field shadow-lg shadow-coral-500/30 transition-all duration-300 active:scale-95 hover:-translate-y-0.5 overflow-hidden">
                        {{-- Button Shine Effect --}}
                        <div class="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></div>
                        
                        <span class="mr-2 text-lg group-hover:rotate-12 transition-transform">💾</span>
                        <span>{{ __('Simpan Perubahan') }}</span>
                    </button>
                </div>
            </div>
        </div>
    </form>
</section>
