<x-guest-layout>
    <section 
        x-data="{ show: false }" 
        x-init="setTimeout(() => show = true, 50)"
        {{-- Kunci: min-h-[100svh] dan pt-28 buat handle Navbar Fixed --}}
        class="relative min-h-[100svh] w-full flex flex-col items-center justify-center pt-28 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden font-sans"
        style="background-color: #FFF8F0;"
    >
        {{-- ===================== DECORATIVE BACKGROUND ===================== --}}
        <div class="absolute inset-0 pointer-events-none select-none">
            <div class="absolute inset-0" style="background-image: radial-gradient(circle, #FF6F61 1.2px, transparent 1.2px); background-size: 28px 28px; opacity: 0.07;"></div>
            
            {{-- Blobs --}}
            <div class="absolute top-[-5%] right-[-10%] w-64 h-64 lg:w-[420px] lg:h-[420px] rounded-full opacity-20 animate-drift-slow"
                 style="background: #118AB2; clip-path: ellipse(55% 60% at 55% 45%);"></div>
            <div class="absolute bottom-[-5%] left-[-10%] w-64 h-64 lg:w-[380px] lg:h-[380px] opacity-15 animate-drift-slow animation-delay-2000"
                 style="background: #FFD166; border-radius: 60% 40% 70% 30% / 50% 60% 40% 50%;"></div>
        </div>

        {{-- ===================== MAIN CONTAINER (Bento Box) ===================== --}}
        <div 
            x-show="show"
            x-transition:enter="transition duration-1000 ease-out"
            x-transition:enter-start="opacity-0 translate-y-8"
            x-transition:enter-end="opacity-100 translate-y-0"
            {{-- Responsive: Mobile numpuk (Visual atas), Desktop (Visual kanan) --}}
            class="relative z-10 w-full max-w-md lg:max-w-6xl bg-white rounded-[2.5rem] border-[5px] border-white overflow-hidden flex flex-col lg:flex-row-reverse"
            style="box-shadow: 0 15px 0 #118AB2, 0 25px 50px -12px rgba(0,0,0,0.1);"
        >
            
            {{-- VISUAL SIDE (Atas di Mobile, Kanan di Desktop) --}}
            <div class="w-full lg:w-5/12 relative p-10 lg:p-12 flex flex-col justify-between overflow-hidden"
                 style="background-color: #FFF8F0; border-bottom: 5px border-dashed #E5E7EB; lg:border-bottom-0 lg:border-left: 5px border-dashed #E5E7EB;">
                
                <div class="relative z-10 text-center lg:text-left">
                    {{-- Badge --}}
                    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full border-[2.5px] border-white mb-6 shadow-[0_4px_0_#118AB2] bg-[#FFF8F0]">
                        <span class="text-[10px] font-black tracking-widest uppercase text-gray-900">🦁 Welcome Back</span>
                    </div>

                    <h1 class="text-4xl lg:text-6xl font-black text-gray-900 leading-[0.95] tracking-tight">
                        Hello, <br class="hidden lg:block"/>
                        <span class="relative inline-block pb-2" style="color: #118AB2;">
                            Friend.
                            <svg class="absolute -bottom-2 left-0 w-full h-3 lg:h-4" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 8 C 20 1, 50 15, 80 5 L 100 8" stroke="#06D6A0" stroke-width="6" stroke-linecap="round" fill="none"/>
                            </svg>
                        </span>
                    </h1>
                </div>

                {{-- Floating Card (Desktop Only) --}}
                <div class="hidden lg:block relative z-10 p-6 mt-8 rounded-[2rem] border-[4px] border-white shadow-[6px_6px_0px_#FFD166]"
                     style="background: #FFF8F0;">
                    <div class="flex items-center gap-4 mb-4">
                        <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-[3px_3px_0px_#118AB2] border-2 border-white bg-white">🛡️</div>
                        <p class="text-sm font-black text-gray-800 leading-tight">Keamanan data kamu adalah prioritas kami dalam aksi penyelamatan ini.</p>
                    </div>
                </div>

                <div class="hidden lg:block relative z-10 mt-6 text-center lg:text-left">
                    <p class="text-[10px] font-black tracking-widest uppercase text-gray-400">Anima Unity Platform © 2026</p>
                </div>
            </div>

            {{-- FORM SIDE --}}
            <div class="w-full lg:w-7/12 p-8 sm:p-12 lg:p-16 bg-white flex flex-col justify-center">
                <div class="max-w-md mx-auto w-full">
                    
                    <div class="mb-10 text-center lg:text-left">
                        <h2 class="text-3xl lg:text-4xl font-black text-gray-900 tracking-tight uppercase">Halo, Kawan! 👋</h2>
                        <p class="text-gray-500 font-bold mt-2">Senang melihatmu kembali di sini.</p>
                    </div>

                    <x-ui.auth-session-status class="mb-6" :status="session('status')" />

                    <form method="POST" action="{{ route('login') }}" class="space-y-6">
                        @csrf

                        @php $inputStyle = "w-full pl-12 pr-4 py-4 bg-white border-[3px] border-gray-100 rounded-2xl text-sm font-black focus:ring-0 focus:border-[#118AB2] transition-all placeholder-gray-300 shadow-[4px_4px_0px_#FFF8F0] focus:shadow-[4px_4px_0px_#06D6A0] outline-none"; @endphp

                        {{-- Email --}}
                        <div class="relative group">
                            <span class="absolute left-4 top-1/2 -translate-y-1/2 text-xl grayscale group-focus-within:grayscale-0 transition-all">📧</span>
                            <input id="email" type="email" name="email" :value="old('email')" required autofocus 
                                   class="{{ $inputStyle }}" placeholder="EMAIL ADDRESS">
                            <x-ui.input-error :messages="$errors->get('email')" class="mt-2" />
                        </div>

                        {{-- Password --}}
                        <div x-data="{ show: false }" class="space-y-2">
                            <div class="relative group">
                                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-xl grayscale group-focus-within:grayscale-0 transition-all">🔑</span>
                                <input :type="show ? 'text' : 'password'" id="password" name="password" required 
                                       class="{{ $inputStyle }}" placeholder="PASSWORD">
                                <button type="button" @click="show = !show" class="absolute right-4 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-100 transition-opacity">
                                    <span x-show="!show">🙈</span><span x-show="show">🐵</span>
                                </button>
                            </div>
                            <div class="flex justify-end pr-1">
                                @if (Route::has('password.request'))
                                    <a href="{{ route('password.request') }}" class="text-[10px] font-black uppercase tracking-widest text-[#118AB2] hover:underline">Lupa Password?</a>
                                @endif
                            </div>
                            <x-ui.input-error :messages="$errors->get('password')" class="mt-2" />
                        </div>

                        {{-- Remember Me --}}
                        <div class="flex items-center ml-1">
                            <label class="flex items-center cursor-pointer group">
                                <div class="relative">
                                    <input type="checkbox" name="remember" class="sr-only peer">
                                    <div class="w-10 h-6 bg-gray-100 border-2 border-gray-200 rounded-full peer peer-checked:bg-[#06D6A0] transition-all"></div>
                                    <div class="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4 shadow-sm"></div>
                                </div>
                                <span class="ml-3 text-xs font-black uppercase tracking-widest text-gray-500 group-hover:text-gray-900 transition-colors">Ingat Saya</span>
                            </label>
                        </div>

                        {{-- Submit Button (DNA Hero) --}}
                        <button type="submit" 
                                class="group relative w-full px-10 py-5 rounded-2xl font-black overflow-hidden transition-all duration-300 hover:-translate-y-1 active:scale-95"
                                style="background:#1A1A2E; color:#fff; box-shadow: 4px 4px 0px #118AB2;">
                            <div class="absolute inset-0 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 bg-[#118AB2]"></div>
                            <span class="relative flex items-center justify-center gap-3 tracking-widest text-sm uppercase group-hover:text-white">
                                Masuk Sekarang 🚀
                            </span>
                        </button>

                        <div class="relative py-4">
                            <div class="absolute inset-0 flex items-center"><div class="w-full border-t-[3px] border-dashed border-gray-100"></div></div>
                            <div class="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
                                <span class="bg-white px-4 text-gray-400">Atau masuk dengan</span>
                            </div>
                        </div>

                        {{-- Social Connect --}}
                        <div class="grid grid-cols-2 gap-4">
                            <button type="button" class="flex items-center justify-center px-4 py-4 border-[3px] border-white rounded-2xl bg-white shadow-[4px_4px_0px_#FFF8F0] hover:shadow-[4px_4px_0px_#FFD166] transition-all group active:scale-95">
                                <img src="https://www.svgrepo.com/show/475656/google-color.svg" class="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" alt="Google">
                                <span class="text-[10px] font-black uppercase tracking-widest text-gray-600">Google</span>
                            </button>
                            <button type="button" class="flex items-center justify-center px-4 py-4 border-[3px] border-white rounded-2xl bg-white shadow-[4px_4px_0px_#FFF8F0] hover:shadow-[4px_4px_0px_#EF476F] transition-all group active:scale-95">
                                <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" class="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" alt="Facebook">
                                <span class="text-[10px] font-black uppercase tracking-widest text-gray-600">Facebook</span>
                            </button>
                        </div>
                    </form>

                    <p class="mt-10 text-center text-sm font-bold text-gray-400 uppercase tracking-tighter">
                        Belum punya akun? 
                        <a href="{{ route('register') }}" class="text-gray-900 font-black hover:underline decoration-[#EF476F] decoration-[3px] underline-offset-4">Daftar Sekarang</a>
                    </p>
                </div>
            </div>
        </div>
    </section>

    <style>
        @keyframes drift-slow {
            0%, 100% { transform: translate(0, 0); }
            50% { transform: translate(15px, -15px); }
        }
        .animate-drift-slow { animation: drift-slow 12s ease-in-out infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
    </style>
</x-guest-layout>
