<section class="relative bg-white rounded-box shadow-xl shadow-red-100/50 border border-red-100 overflow-hidden p-6 sm:p-10">
    
    {{-- Background Hazard Decoration --}}
    <div class="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-red-50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-white via-red-200 to-white opacity-50"></div>

    <div class="relative z-10 flex flex-col md:flex-row md:items-start gap-8">
        
        {{-- Icon Warning --}}
        <div class="flex-shrink-0">
            <div class="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-4xl shadow-sm border border-red-100 animate-pulse">
                ⚠️
            </div>
        </div>

        <div class="flex-1 space-y-4">
            <header>
                <h2 class="text-xl font-black text-red-900 tracking-tight flex items-center gap-2">
                    {{ __('Hapus Akun Permanen') }}
                </h2>
                <div class="mt-3 text-sm text-gray-500 font-medium leading-relaxed bg-red-50/30 p-4 rounded-xl border border-red-50">
                    <p class="mb-2">
                        {{ __('Tindakan ini tidak dapat dibatalkan. Setelah akun dihapus, semua data profil, riwayat rescue, dan resource akan hilang selamanya.') }}
                    </p>
                    <p class="text-red-600 text-xs font-bold">
                        {{ __('Harap unduh data penting sebelum melanjutkan.') }}
                    </p>
                </div>
            </header>

            <div class="pt-2">
                <button x-data=""
                        x-on:click.prevent="$dispatch('open-modal', 'confirm-user-deletion')"
                        class="group inline-flex items-center px-6 py-3 border-2 border-red-100 rounded-field font-bold text-sm text-red-600 uppercase tracking-widest hover:bg-red-50 hover:border-red-200 hover:text-red-700 hover:shadow-lg hover:shadow-red-100 transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-4 focus:ring-red-100">
                    <span class="mr-2 group-hover:rotate-12 transition-transform duration-300">🗑️</span>
                    {{ __('Hapus Akun Saya') }}
                </button>
            </div>
        </div>
    </div>

    {{-- Modal Confirmation --}}
    <x-ui.modal name="confirm-user-deletion" :show="$errors->userDeletion->isNotEmpty()" focusable>
        <form method="post" action="{{ route('profile.destroy') }}" class="p-6 sm:p-8 bg-white relative overflow-hidden">
            @csrf
            @method('delete')

            {{-- Modal Decoration --}}
            <div class="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-400 via-coral-500 to-red-400"></div>

            <div class="text-center sm:text-left">
                <div class="flex flex-col sm:flex-row items-center gap-4 mb-4">
                    <span class="text-4xl filter drop-shadow-md">💔</span>
                    <div>
                        <h2 class="text-2xl font-black text-gray-900 tracking-tight">
                            {{ __('Yakin ingin pergi?') }}
                        </h2>
                        <p class="text-sm text-gray-500 mt-1 font-medium">
                            {{ __('Masukkan password Anda untuk konfirmasi penghapusan akun ini.') }}
                        </p>
                    </div>
                </div>
            </div>

            {{-- Password Confirmation Field --}}
            <div class="mt-6" x-data="{ show: false }">
                <x-ui.input-label for="password" value="{{ __('Password') }}" class="sr-only" />

                <div class="relative group">
                    <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <span class="text-lg grayscale opacity-50 group-focus-within:grayscale-0 group-focus-within:opacity-100 transition-all">🔑</span>
                    </div>
                    
                    <input id="password"
                           name="password"
                           :type="show ? 'text' : 'password'"
                           class="pl-11 pr-12 block w-full rounded-field border-gray-200 bg-gray-50 text-gray-900 shadow-sm focus:border-red-500 focus:bg-white focus:ring-red-500/20 sm:text-sm transition-all duration-300 py-3"
                           placeholder="{{ __('Ketik password untuk konfirmasi') }}"
                    />

                    <button type="button" @click="show = !show" class="absolute inset-y-0 right-0 pr-3 flex items-center justify-center w-10 text-xl hover:scale-110 transition-transform cursor-pointer outline-none select-none text-gray-400 hover:text-red-500">
                        <span x-show="!show">👁️</span>
                        <span x-show="show" style="display: none;">🙈</span>
                    </button>
                </div>

                <x-ui.input-error :messages="$errors->userDeletion->get('password')" class="mt-2" />
            </div>

            <div class="mt-8 flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-gray-100 pt-6">
                <button type="button" 
                        x-on:click="$dispatch('close')"
                        class="px-5 py-2.5 bg-white border border-gray-200 rounded-field font-bold text-xs text-gray-600 uppercase tracking-widest shadow-sm hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300 transition ease-in-out duration-150 flex items-center justify-center gap-2">
                    <span>❌</span> {{ __('Batal') }}
                </button>

                <button type="submit" 
                        class="px-5 py-2.5 bg-red-600 border border-transparent rounded-field font-bold text-xs text-white uppercase tracking-widest hover:bg-red-700 active:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition ease-in-out duration-150 shadow-lg shadow-red-500/30 flex items-center justify-center gap-2">
                    <span>👋</span> {{ __('Ya, Hapus Permanen') }}
                </button>
            </div>
        </form>
    </x-ui.modal>
</section>
