<x-guest-layout>
    <div class="min-h-screen flex flex-col justify-center items-center bg-gray-50 p-6 relative overflow-hidden">
        
        {{-- Background Decoration --}}
        <div class="absolute top-0 left-0 w-full h-1/2 bg-coral-600 transform -skew-y-3 origin-top-left -mt-20 z-0"></div>
        <div class="absolute top-20 right-10 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl z-0"></div>
        <div class="absolute bottom-10 left-10 w-40 h-40 bg-coral-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0"></div>

        {{-- Main Card --}}
        <div class="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl shadow-gray-900/10 border border-white/50 relative z-10 overflow-hidden">
            
            <div class="p-8 sm:p-10">
                
                {{-- Header --}}
                <div class="text-center mb-8">
                    <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-coral-50 border border-coral-100 mb-4 shadow-sm transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                        <span class="text-3xl">🔐</span>
                    </div>
                    <h2 class="text-2xl font-black text-gray-900">Reset Password</h2>
                    <p class="text-sm text-gray-500 mt-2 font-medium">
                        Hampir selesai! Masukkan kata sandi baru yang kuat untuk mengamankan akun Anda.
                    </p>
                </div>

                <form method="POST" action="{{ route('password.store') }}" class="space-y-5">
                    @csrf

                    <input type="hidden" name="token" value="{{ $request->route('token') }}">

                    <div class="space-y-1.5">
                        <label for="email" class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">Email Akun</label>
                        <div class="relative group">
                            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span class="text-lg grayscale opacity-60">📧</span>
                            </div>
                            <input id="email" class="block w-full pl-12 pr-4 py-3.5 rounded-2xl border-gray-200 bg-gray-50 text-gray-500 font-bold cursor-not-allowed opacity-80" 
                                   type="email" name="email" value="{{ old('email', $request->email) }}" required readonly />
                        </div>
                        <x-ui.input-error :messages="$errors->get('email')" />
                    </div>

                    <div x-data="{ show: false }" class="space-y-1.5">
                        <label for="password" class="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 ml-1">Kata Sandi Baru</label>
                        <div class="relative group">
                            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span class="text-lg grayscale opacity-60">🔑</span>
                            </div>
                            <input :type="show ? 'text' : 'password'" id="password" 
                                   class="block w-full pl-12 pr-12 py-3.5 rounded-2xl border-gray-200 bg-gray-50 text-gray-900 focus:bg-white focus:border-coral-500 focus:ring-coral-500 transition-all placeholder-gray-400 font-medium group-hover:bg-white" 
                                   name="password" required autocomplete="new-password" placeholder="Minimal 8 karakter" />
                            
                            <button type="button" @click="show = !show" class="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer hover:scale-110 transition-transform focus:outline-none" title="Lihat Password">
                                <span x-show="!show" class="text-lg grayscale opacity-60 hover:opacity-100">🙈</span>
                                <span x-show="show" class="text-lg grayscale opacity-60 hover:opacity-100" style="display: none;">🐵</span>
                            </button>
                        </div>
                        <x-ui.input-error :messages="$errors->get('password')" />
                    </div>

                    <div x-data="{ show: false }" class="space-y-1.5">
                        <label for="password_confirmation" class="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 ml-1">Konfirmasi Kata Sandi</label>
                        <div class="relative group">
                            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span class="text-lg grayscale opacity-60">🛡️</span>
                            </div>
                            <input :type="show ? 'text' : 'password'" id="password_confirmation" 
                                   class="block w-full pl-12 pr-12 py-3.5 rounded-2xl border-gray-200 bg-gray-50 text-gray-900 focus:bg-white focus:border-coral-500 focus:ring-coral-500 transition-all placeholder-gray-400 font-medium group-hover:bg-white" 
                                   name="password_confirmation" required autocomplete="new-password" placeholder="Ulangi kata sandi" />

                            <button type="button" @click="show = !show" class="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer hover:scale-110 transition-transform focus:outline-none">
                                <span x-show="!show" class="text-lg grayscale opacity-60 hover:opacity-100">🙈</span>
                                <span x-show="show" class="text-lg grayscale opacity-60 hover:opacity-100" style="display: none;">🐵</span>
                            </button>
                        </div>
                        <x-ui.input-error :messages="$errors->get('password_confirmation')" />
                    </div>

                    <div class="pt-4">
                        <button type="submit" class="w-full py-4 px-4 bg-coral-600 hover:bg-coral-700 text-white font-black rounded-2xl shadow-lg hover:shadow-coral-500/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group active:scale-95">
                            <span>💾</span>
                            {{ __('Simpan & Login') }}
                        </button>
                    </div>
                </form>

            </div>

            {{-- Security Tip --}}
            <div class="mt-4 text-center border-t border-dashed border-gray-200 pt-6 pb-8 bg-gray-50/50">
                <p class="text-xs text-gray-400 flex items-center justify-center gap-1.5 font-bold">
                    <span>🔒</span> Data Anda dienkripsi dan aman.
                </p>
            </div>
        </div>
    </div>

    {{-- Animations CSS --}}
    <style>
        /* Smooth Scale on Hover for Emoji Buttons */
        button:active {
            transform: scale(0.95);
        }
    </style>
</x-guest-layout>
