<section class="relative bg-white rounded-box shadow-xl shadow-gray-200/50 border border-white overflow-hidden p-6 sm:p-10">
    
    {{-- Background Blobs --}}
    <div class="absolute top-0 right-1/4 -mt-10 w-64 h-64 bg-pastel-pink-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 -mb-10 w-40 h-40 bg-gray-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-10 relative z-10">
        
        {{-- KOLOM KIRI: Header & Security Tips --}}
        <div class="lg:col-span-1 space-y-6">
            <header>
                <div class="w-14 h-14 bg-gradient-to-br from-pastel-pink-100 to-white rounded-2xl flex items-center justify-center shadow-sm border border-pastel-pink-200 mb-5 rotate-3 hover:rotate-0 transition-transform duration-300">
                    <span class="text-3xl">🔐</span>
                </div>
                
                <h2 class="text-xl font-black text-gray-900 tracking-tight">
                    {{ __('Update Password') }}
                </h2>

                <p class="mt-3 text-sm text-gray-500 font-medium leading-relaxed">
                    {{ __('Jaga keamanan akunmu. Gunakan password yang panjang dan unik agar rescue profile kamu tetap aman.') }}
                </p>
            </header>

            {{-- Tips Card --}}
            <div class="bg-pastel-pink-50/50 rounded-xl p-5 border border-pastel-pink-100 backdrop-blur-sm">
                <h4 class="flex items-center gap-2 text-xs font-extrabold text-pastel-pink-900 uppercase tracking-wider mb-3">
                    <span>🛡️</span> Syarat Aman
                </h4>
                <ul class="space-y-2.5">
                    <li class="flex items-start gap-2 text-xs text-gray-600 font-medium">
                        <span class="text-pastel-pink-500 mt-0.5">●</span>
                        Minimal 8 karakter
                    </li>
                    <li class="flex items-start gap-2 text-xs text-gray-600 font-medium">
                        <span class="text-pastel-pink-500 mt-0.5">●</span>
                        Kombinasi huruf & angka
                    </li>
                    <li class="flex items-start gap-2 text-xs text-gray-600 font-medium">
                        <span class="text-pastel-pink-500 mt-0.5">●</span>
                        Gunakan simbol (!, @, #)
                    </li>
                </ul>
            </div>
        </div>

        {{-- KOLOM KANAN: Form --}}
        <div class="lg:col-span-2">
            <form method="post" action="{{ route('password.update') }}" class="space-y-5">
                @csrf
                @method('put')

                {{-- Current Password --}}
                <div x-data="{ show: false }" class="group">
                    <x-ui.input-label for="update_password_current_password" :value="__('Password Saat Ini')" class="mb-2 text-xs font-extrabold uppercase text-gray-400 tracking-wider group-focus-within:text-coral-500 transition-colors" />
                    <div class="relative transition-all duration-300 transform group-focus-within:-translate-y-1">
                        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <span class="text-lg grayscale opacity-50 group-focus-within:grayscale-0 group-focus-within:opacity-100 transition-all">🔑</span>
                        </div>
                        <input :type="show ? 'text' : 'password'" 
                               id="update_password_current_password" 
                               name="current_password" 
                               autocomplete="current-password"
                               class="pl-11 pr-12 block w-full rounded-field border-gray-200 bg-gray-50/50 text-gray-900 shadow-sm focus:border-coral-500 focus:bg-white focus:ring-coral-500/20 sm:text-sm transition-all duration-300 py-3" 
                               placeholder="••••••••">
                        
                        <button type="button" @click="show = !show" class="absolute inset-y-0 right-0 pr-3 flex items-center justify-center w-10 text-xl hover:scale-110 transition-transform cursor-pointer outline-none select-none">
                            <span x-show="!show" class="opacity-40 hover:opacity-100 transition-opacity">👁️</span>
                            <span x-show="show" class="opacity-40 hover:opacity-100 transition-opacity" style="display: none;">🙈</span>
                        </button>
                    </div>
                    <x-ui.input-error :messages="$errors->updatePassword->get('current_password')" class="mt-2" />
                </div>

                {{-- New Password --}}
                <div x-data="{ show: false }" class="group">
                    <x-ui.input-label for="update_password_password" :value="__('Password Baru')" class="mb-2 text-xs font-extrabold uppercase text-gray-400 tracking-wider group-focus-within:text-coral-500 transition-colors" />
                    <div class="relative transition-all duration-300 transform group-focus-within:-translate-y-1">
                        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <span class="text-lg grayscale opacity-50 group-focus-within:grayscale-0 group-focus-within:opacity-100 transition-all">🆕</span>
                        </div>
                        <input :type="show ? 'text' : 'password'" 
                               id="update_password_password" 
                               name="password" 
                               autocomplete="new-password"
                               class="pl-11 pr-12 block w-full rounded-field border-gray-200 bg-gray-50/50 text-gray-900 shadow-sm focus:border-coral-500 focus:bg-white focus:ring-coral-500/20 sm:text-sm transition-all duration-300 py-3" 
                               placeholder="Min. 8 karakter">

                        <button type="button" @click="show = !show" class="absolute inset-y-0 right-0 pr-3 flex items-center justify-center w-10 text-xl hover:scale-110 transition-transform cursor-pointer outline-none select-none">
                            <span x-show="!show" class="opacity-40 hover:opacity-100 transition-opacity">👁️</span>
                            <span x-show="show" class="opacity-40 hover:opacity-100 transition-opacity" style="display: none;">🙈</span>
                        </button>
                    </div>
                    <x-ui.input-error :messages="$errors->updatePassword->get('password')" class="mt-2" />
                </div>

                {{-- Confirm Password --}}
                <div x-data="{ show: false }" class="group">
                    <x-ui.input-label for="update_password_password_confirmation" :value="__('Konfirmasi Password')" class="mb-2 text-xs font-extrabold uppercase text-gray-400 tracking-wider group-focus-within:text-coral-500 transition-colors" />
                    <div class="relative transition-all duration-300 transform group-focus-within:-translate-y-1">
                        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <span class="text-lg grayscale opacity-50 group-focus-within:grayscale-0 group-focus-within:opacity-100 transition-all">🔁</span>
                        </div>
                        <input :type="show ? 'text' : 'password'" 
                               id="update_password_password_confirmation" 
                               name="password_confirmation" 
                               autocomplete="new-password"
                               class="pl-11 pr-12 block w-full rounded-field border-gray-200 bg-gray-50/50 text-gray-900 shadow-sm focus:border-coral-500 focus:bg-white focus:ring-coral-500/20 sm:text-sm transition-all duration-300 py-3" 
                               placeholder="Ketik ulang password baru">

                        <button type="button" @click="show = !show" class="absolute inset-y-0 right-0 pr-3 flex items-center justify-center w-10 text-xl hover:scale-110 transition-transform cursor-pointer outline-none select-none">
                            <span x-show="!show" class="opacity-40 hover:opacity-100 transition-opacity">👁️</span>
                            <span x-show="show" class="opacity-40 hover:opacity-100 transition-opacity" style="display: none;">🙈</span>
                        </button>
                    </div>
                    <x-ui.input-error :messages="$errors->updatePassword->get('password_confirmation')" class="mt-2" />
                </div>

                {{-- Action Footer --}}
                <div class="flex items-center justify-end gap-4 pt-6 mt-4 border-t border-gray-100/50">
                    @if (session('status') === 'password-updated')
                        <div x-data="{ show: true }"
                             x-show="show"
                             x-transition:enter="transition ease-out duration-300"
                             x-transition:enter-start="opacity-0 translate-y-2"
                             x-transition:enter-end="opacity-100 translate-y-0"
                             x-transition:leave="transition ease-in duration-300"
                             x-transition:leave-start="opacity-100 translate-y-0"
                             x-transition:leave-end="opacity-0 translate-y-2"
                             x-init="setTimeout(() => show = false, 3000)"
                             class="flex items-center gap-2 text-sm font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 shadow-sm">
                            <span>✅</span>
                            {{ __('Password berhasil diganti.') }}
                        </div>
                    @endif

                    <button type="submit" class="group relative inline-flex items-center px-6 py-3 bg-gray-800 hover:bg-gray-900 text-white font-bold rounded-field shadow-lg shadow-gray-800/20 transition-all duration-300 active:scale-95 hover:-translate-y-0.5 overflow-hidden">
                        {{-- Button Shine Effect --}}
                        <div class="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></div>
                        
                        <span class="mr-2 text-lg group-hover:rotate-12 transition-transform">🔒</span>
                        <span>{{ __('Ganti Password') }}</span>
                    </button>
                </div>
            </form>
        </div>
    </div>
</section>
