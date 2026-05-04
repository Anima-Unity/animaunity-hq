<x-app-layout>
    <div class="relative flex items-center justify-between min-h-screen bg-white px-8 md:px-16 lg:px-24 overflow-hidden">
        
        <!-- Left Content -->
        <div class="z-10 max-w-xl">
            <p class="text-purple-brand-400 text-sm uppercase tracking-wider mb-4 font-semibold">ERROR CODE: 403</p>
            
            <h1 class="text-7xl md:text-8xl font-black text-gray-900 mb-6">
                OOOPS!!
            </h1>
            
            <p class="text-2xl md:text-3xl text-gray-800 font-medium mb-8 leading-tight">
                {{ $exception->getMessage() ?: 'Anda tidak diizinkan mengakses halaman ini.' }}
            </p>
            
            <div class="mb-8">
                <p class="text-gray-600 mb-4">Berikut adalah beberapa tautan yang berguna:</p>
                <div class="flex gap-6 text-lg">
                    <a href="/" class="text-gray-900 hover:text-purple-brand-400 border-b-2 border-gray-900 hover:border-purple-brand-400 transition-colors font-medium">
                        Home
                    </a>
                    <a href="/dashboard" class="text-gray-900 hover:text-purple-brand-400 border-b-2 border-transparent hover:border-purple-brand-400 transition-colors font-medium">
                        Dashboard
                    </a>
                    <a href="/help" class="text-gray-900 hover:text-purple-brand-400 border-b-2 border-transparent hover:border-purple-brand-400 transition-colors font-medium">
                        Bantuan
                    </a>
                </div>
            </div>
        </div>

        <!-- Right Illustration -->
        <div class="absolute right-0 top-1/2 transform -translate-y-1/2 w-1/2 h-full flex items-center justify-center">
            <!-- Large 403 Text with colorful design -->
            <div class="relative text-[20rem] font-black leading-none">
                <!-- 4 -->
                <span class="absolute" style="color: #FFD670; -webkit-text-stroke: 3px #FFD670; left: -100px; top: -50px;">4</span>
                
                <!-- 0 with dog illustration -->
                <span class="relative inline-block" style="color: #FFD670; -webkit-text-stroke: 3px #FFD670;">
                    0
                    <!-- Guard Dog SVG -->
                    <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-40">
                        <svg viewBox="0 0 100 120" class="w-full h-full">
                            <!-- Shield background -->
                            <path d="M50 10 L75 18 L75 48 Q75 68 50 80 Q25 68 25 48 L25 18 Z" 
                                  fill="#E9E0FD" opacity="0.6"/>
                            
                            <!-- Dog body -->
                            <ellipse cx="50" cy="75" rx="18" ry="16" fill="#70D6FF"/>
                            <ellipse cx="50" cy="73" rx="16" ry="14" fill="#8FE2FF"/>
                            
                            <!-- Dog head -->
                            <ellipse cx="50" cy="50" rx="15" ry="17" fill="#70D6FF"/>
                            <ellipse cx="50" cy="49" rx="13" ry="15" fill="#8FE2FF"/>
                            
                            <!-- Ears -->
                            <ellipse cx="40" cy="42" rx="5" ry="10" fill="#70D6FF" transform="rotate(-20 40 42)"/>
                            <ellipse cx="60" cy="42" rx="5" ry="10" fill="#70D6FF" transform="rotate(20 60 42)"/>
                            
                            <!-- Eyes (serious look) -->
                            <ellipse cx="45" cy="48" rx="2.5" ry="3.5" fill="#2C3E50"/>
                            <ellipse cx="55" cy="48" rx="2.5" ry="3.5" fill="#2C3E50"/>
                            <circle cx="45.5" cy="47" r="1" fill="white"/>
                            <circle cx="55.5" cy="47" r="1" fill="white"/>
                            
                            <!-- Eyebrows (serious) -->
                            <path d="M42 44 L47 45" stroke="#2C3E50" stroke-width="1.5" stroke-linecap="round"/>
                            <path d="M58 44 L53 45" stroke="#2C3E50" stroke-width="1.5" stroke-linecap="round"/>
                            
                            <!-- Snout -->
                            <ellipse cx="50" cy="56" rx="7" ry="6" fill="#B6DFFF"/>
                            
                            <!-- Nose -->
                            <ellipse cx="50" cy="54" rx="2" ry="1.5" fill="#2C3E50"/>
                            
                            <!-- Mouth -->
                            <path d="M50 56 L47 58 M50 56 L53 58" 
                                  stroke="#2C3E50" stroke-width="1.5" stroke-linecap="round"/>
                            
                            <!-- Lock icon -->
                            <rect x="44" y="30" width="12" height="9" rx="2" fill="#FF70A6"/>
                            <rect x="45" y="31" width="10" height="7" rx="1.5" fill="#FFB8D1"/>
                            <path d="M47 25 Q47 22 50 22 Q53 22 53 25 L53 30 L47 30 Z" 
                                  stroke="#FF70A6" stroke-width="2" fill="none"/>
                            <circle cx="50" cy="34" r="1.5" fill="#FF70A6"/>
                            <line x1="50" y1="35.5" x2="50" y2="37" stroke="#FF70A6" stroke-width="1" stroke-linecap="round"/>
                            
                            <!-- Front legs -->
                            <rect x="42" y="88" width="6" height="12" rx="3" fill="#70D6FF"/>
                            <rect x="52" y="88" width="6" height="12" rx="3" fill="#70D6FF"/>
                            
                            <!-- Tail -->
                            <path d="M68 72 Q73 70 75 65" 
                                  stroke="#70D6FF" stroke-width="5" fill="none" stroke-linecap="round"/>
                        </svg>
                    </div>
                </span>
                
                <!-- 3 -->
                <span class="absolute" style="color: #A076F9; -webkit-text-stroke: 3px #A076F9; right: -120px; top: -50px;">3</span>

                <!-- Swoosh lines with brand colors -->
                <svg class="absolute bottom-0 right-0 w-96 h-96 -z-10" viewBox="0 0 400 400">
                    <path d="M 50 350 Q 150 250 250 300 T 400 250" 
                          stroke="#70D6FF" 
                          stroke-width="3" 
                          fill="none" 
                          stroke-linecap="round"/>
                    <path d="M 30 320 Q 140 230 260 280 T 420 220" 
                          stroke="#A076F9" 
                          stroke-width="2" 
                          fill="none" 
                          stroke-linecap="round" 
                          opacity="0.5"/>
                </svg>

                <!-- Decorative circles with brand colors -->
                <div class="absolute top-10 right-40 w-32 h-32 rounded-full bg-pastel-blue-200 opacity-40 -z-10"></div>
                <div class="absolute top-32 left-20 w-24 h-24 rounded-full bg-pastel-lime-100 opacity-30 -z-10"></div>

                <!-- Plus signs decorations with brand colors -->
                <span class="absolute text-5xl font-light text-pastel-blue-500" style="top: 50px; right: 100px;">+</span>
                <span class="absolute text-4xl font-light text-pastel-pink-500" style="top: 100px; left: 50px;">+</span>
                <span class="absolute text-3xl font-light text-purple-brand-400" style="bottom: 150px; left: 80px;">+</span>
                <span class="absolute text-4xl font-light text-purple-brand-500" style="bottom: 200px; right: 150px;">+</span>
                <span class="absolute text-5xl font-light text-pastel-pink-400" style="bottom: 100px; left: 150px;">+</span>
                <span class="absolute text-3xl font-light text-pastel-orange-500" style="top: 200px; right: 50px;">+</span>

                <!-- Dotted pattern with pastel pink -->
                <div class="absolute top-40 left-32 grid grid-cols-8 gap-1 opacity-40">
                    <div class="w-1 h-1 rounded-full bg-pastel-pink-400"></div>
                    <div class="w-1 h-1 rounded-full bg-pastel-pink-400"></div>
                    <div class="w-1 h-1 rounded-full bg-pastel-pink-400"></div>
                    <div class="w-1 h-1 rounded-full bg-pastel-pink-400"></div>
                    <div class="w-1 h-1 rounded-full bg-pastel-pink-400"></div>
                    <div class="w-1 h-1 rounded-full bg-pastel-pink-400"></div>
                    <div class="w-1 h-1 rounded-full bg-pastel-pink-400"></div>
                    <div class="w-1 h-1 rounded-full bg-pastel-pink-400"></div>
                </div>

                <!-- Rectangle with brand color -->
                <div class="absolute top-52 left-20 w-16 h-20 bg-pastel-orange-400 -z-10 transform rotate-12"></div>
                
                <!-- Paw prints decoration -->
                <div class="absolute bottom-40 right-32 opacity-30">
                    <svg width="40" height="40" viewBox="0 0 40 40">
                        <circle cx="20" cy="25" r="5" fill="#70D6FF"/>
                        <circle cx="14" cy="18" r="3" fill="#70D6FF"/>
                        <circle cx="26" cy="18" r="3" fill="#70D6FF"/>
                        <circle cx="20" cy="14" r="2.5" fill="#70D6FF"/>
                    </svg>
                </div>
            </div>
        </div>

    </div>
</x-app-layout>