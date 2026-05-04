<x-guest-layout>
    <div class="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-gray-50/50 relative overflow-hidden">
        
        {{-- Background Pattern (Konsisten dengan Login) --}}
        <div class="absolute inset-0 pointer-events-none opacity-[0.03]" 
             style="background-image: radial-gradient(#FF6F61 1px, transparent 1px); background-size: 24px 24px;">
        </div>

        {{-- Decorative Blobs --}}
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-pastel-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-coral-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        {{-- Main Card --}}
        <div class="w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden relative z-10">
            
            {{-- Top Visual Header --}}
            <div class="bg-pastel-blue-50 p-8 flex justify-center relative overflow-hidden">
                {{-- Abstract Shapes --}}
                <div class="absolute top-0 right-0 w-24 h-24 bg-white opacity-20 rounded-full -mr-10 -mt-10"></div>
                <div class="absolute bottom-0 left-0 w-16 h-16 bg-pastel-blue-200 opacity-20 rounded-full -ml-8 -mb-8"></div>
                
                {{-- Icon Wrapper --}}
                <div class="relative w-20 h-20 bg-white rounded-[1.5rem] flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <span class="text-4xl">🔐</span>
                </div>
            </div>

            <div class="p-8 sm:p-10">
                
                {{-- Title & Desc --}}
                <div class="text-center mb-8">
                    <h1 class="text-2xl font-black text-gray-900 mb-2">Lupa Kata Sandi?</h1>
                    <p class="text-gray-500 font-medium text-sm leading-relaxed px-4">
                        Santai saja. Masukkan emailmu, kami akan kirimkan kunci rahasia untuk reset password.
                    </p>
                </div>

                {{-- Session Status --}}
                @if (session('status'))
                    <div class="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 animate-fade-in-down">
                        <div class="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                        </div>
                        <p class="text-sm font-bold text-emerald-800">
                            {{ session('status') }}
                        </p>
                    </div>
                @endif

                <form method="POST" action="{{ route('password.email') }}" class="space-y-6">
                    @csrf

                    {{-- Email Input --}}
                    <div class="space-y-1.5">
                        <label for="email" class="text-xs font-bold text-gray-900 uppercase tracking-wide ml-1">Email Terdaftar</label>
                        <div class="relative group">
                            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg class="w-5 h-5 text-gray-400 group-focus-within:text-coral-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/></svg>
                            </div>
                            <input id="email" type="email" name="email" :value="old('email')" required autofocus 
                                   class="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-medium focus:bg-white focus:border-coral-500 focus:ring-coral-500 transition-all placeholder-gray-400 group-hover:bg-white" 
                                   placeholder="nama@email.com">
                        </div>
                        <x-ui.input-error :messages="$errors->get('email')" />
                    </div>

                    {{-- Submit Button --}}
                    <button type="submit" class="w-full bg-coral-600 hover:bg-coral-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-coral-500/30 transform hover:-translate-y-0.5 transition-all duration-200 active:scale-95 flex items-center justify-center gap-2">
                        <span>📩</span> Kirim Link Reset
                    </button>
                </form>

                {{-- Footer Link --}}
                <div class="mt-8 text-center border-t border-dashed border-gray-200 pt-6">
                    <p class="text-sm text-gray-500 font-medium">
                        Sudah ingat passwordnya? 
                        <a href="{{ route('login') }}" class="text-coral-600 font-bold hover:underline transition-all flex items-center justify-center gap-1 mt-2 hover:gap-2">
                            <span>←</span> Kembali Login
                        </a>
                    </p>
                </div>

            </div>
        </div>
    </div>

    {{-- Animations CSS --}}
    <style>
        @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
            animation: blob 7s infinite;
        }
        .animation-delay-2000 {
            animation-delay: 2s;
        }
    </style>
</x-guest-layout>
