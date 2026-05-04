<x-guest-layout>
    {{-- Custom Styles for Neo-Brutalism Responsive --}}
    <style>
        .perspective-container { perspective: 2000px; }
        .iso-card-hero { 
            transform: rotateX(10deg) rotateY(-10deg) rotateZ(2deg);
            transform-style: preserve-3d;
            transition: all 0.5s ease;
        }
        .iso-card-hero:hover { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
        
        @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(3deg); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
        
        input:focus, textarea:focus { 
            box-shadow: 4px 4px 0px #1A1A2E !important;
            transform: translate(-2px, -2px);
        }

        /* Custom Scrollbar for Right Column */
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #FFF8F0; }
        .custom-scrollbar::-webkit-scrollbar-thumb { 
            background-color: #1A1A2E; 
            border: 2px solid #FFF8F0;
            border-radius: 10px; 
        }
    </style>

    <div class="min-h-screen flex flex-col lg:flex-row bg-[#FFF8F0] overflow-x-hidden">
        
        {{-- ===================== LEFT COLUMN: HERO (Desktop Only) ===================== --}}
        <div class="hidden lg:flex lg:w-5/12 relative flex-col justify-between p-12 border-r-[6px] border-[#1A1A2E] bg-[#FFD166] fixed inset-y-0 left-0 overflow-hidden">
            
            {{-- Dot Grid Pattern --}}
            <div class="absolute inset-0 opacity-[0.15]" style="background-image: radial-gradient(#1A1A2E 2px, transparent 2px); background-size: 30px 30px;"></div>

            <div class="relative z-10">
                <nav class="inline-flex items-center gap-3 px-6 py-2 bg-white border-[4px] border-[#1A1A2E] rounded-full shadow-[6px_6px_0px_#1A1A2E] -rotate-1 hover:rotate-0 transition-transform cursor-pointer">
                    <span class="text-lg">🏠</span>
                    <a href="/" class="text-xs font-black uppercase tracking-widest text-[#1A1A2E]">Back to Home</a>
                </nav>

                <h1 class="text-6xl font-black text-[#1A1A2E] leading-none tracking-tighter uppercase mt-12">
                    Be a Voice<br>
                    <span class="text-[#EF476F] bg-white px-2 border-[4px] border-[#1A1A2E] inline-block mt-2 rotate-1 shadow-[8px_8px_0px_#1A1A2E]">For Them.</span>
                </h1>
                <p class="mt-8 text-sm font-black text-[#1A1A2E] uppercase tracking-widest leading-relaxed max-w-sm">
                    Laporanmu adalah <span class="border-b-4 border-dashed border-[#118AB2]">awal dari penyelamatan</span>. 🐾
                </p>
            </div>

            <div class="relative z-10 flex-1 flex items-center justify-center perspective-container">
                <div class="relative w-full max-w-xs iso-card-hero">
                    <div class="bg-white border-[6px] border-[#1A1A2E] rounded-[2.5rem] p-8 shadow-[15px_15px_0px_#1A1A2E] relative overflow-hidden">
                        <div class="absolute -top-2 left-1/2 -translate-x-1/2 w-32 h-10 bg-[#118AB2]/90 border-[3px] border-[#1A1A2E] rotate-1 flex items-center justify-center z-30">
                            <span class="text-[8px] font-black text-white uppercase tracking-[0.2em]">Priority: High</span>
                        </div>
                        <div class="flex items-center gap-4 mb-8 mt-4">
                            <div class="w-16 h-16 bg-[#06D6A0] border-[4px] border-[#1A1A2E] rounded-2xl flex items-center justify-center text-3xl shadow-[4px_4px_0px_#1A1A2E]">🐕</div>
                            <div class="space-y-2">
                                <div class="h-4 bg-[#1A1A2E] rounded-full w-32"></div>
                                <div class="h-3 bg-gray-200 rounded-full w-20"></div>
                            </div>
                        </div>
                        <div class="space-y-4">
                            <div class="flex items-center gap-3 p-4 bg-[#F0F9FF] border-[3px] border-[#1A1A2E] rounded-2xl shadow-[4px_4px_0px_#1A1A2E]">
                                <span class="text-xl">📍</span>
                                <span class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-wider">Location Verified</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="relative z-10">
                <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-[0.3em] opacity-60">
                    &copy; {{ date('Y') }} Anima Unity HQ. 
                </p>
            </div>
        </div>

        {{-- ===================== RIGHT COLUMN: THE FORM ===================== --}}
        <div class="w-full lg:w-7/12 bg-white h-full lg:h-screen lg:overflow-y-auto custom-scrollbar relative">
            
            {{-- IMPROVED MOBILE HEADER (Dengan pt-28 untuk ruang Navbar) --}}
            <div class="lg:hidden bg-[#FFD166] px-6 pt-28 pb-8 border-b-[6px] border-[#1A1A2E]">
                <div class="flex justify-between items-start">
                    <h1 class="text-4xl font-black text-[#1A1A2E] uppercase tracking-tighter leading-[0.9]">
                        CREATE <br/><span class="text-[#EF476F]">REPORT.</span>
                    </h1>
                    <a href="/" class="bg-white p-2 border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] active:shadow-none translate-y-0 active:translate-y-1 transition-all rounded-xl">
                        🏠
                    </a>
                </div>
            </div>

            <div class="p-6 md:p-12 max-w-2xl mx-auto">
                
                @auth
                    <div class="mb-8 p-5 rounded-[1.5rem] bg-[#06D6A0] border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#1A1A2E] flex items-center gap-4 rotate-1">
                        <div class="h-12 w-12 rounded-xl bg-white border-[3px] border-[#1A1A2E] flex items-center justify-center shrink-0">
                            <span class="font-black text-[#1A1A2E] text-xl">{{ substr(Auth::user()->name, 0, 1) }}</span>
                        </div>
                        <div class="leading-tight">
                            <p class="text-[9px] font-black text-white uppercase tracking-widest">Reporting As:</p>
                            <p class="text-lg font-black text-[#1A1A2E] uppercase tracking-tighter">{{ Auth::user()->name }}</p>
                        </div>
                    </div>
                @endauth

                <form method="POST" action="{{ route('report.store') }}" enctype="multipart/form-data" class="space-y-10">
                    @csrf

                    {{-- SECTION 1: IDENTITY --}}
                    @guest
                        <div class="space-y-6">
                            <div class="flex items-center gap-4">
                                <span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#1A1A2E] text-[#FFD166] text-lg font-black shadow-[3px_3px_0px_#EF476F] shrink-0">1</span>
                                <h3 class="text-lg font-black text-[#1A1A2E] uppercase tracking-tight flex items-center gap-2">
                                    Reporter Identity <span class="text-xl">👤</span>
                                </h3>
                            </div>
                            <div class="w-full h-1 border-b-4 border-dashed border-[#1A1A2E]/20 mt-[-10px]"></div>

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div class="space-y-2">
                                    <label class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest ml-1">Full Name</label>
                                    <input type="text" name="reporter_name" value="{{ old('reporter_name') }}" required
                                        class="w-full px-4 py-3 rounded-xl border-[3px] border-[#1A1A2E] bg-white text-gray-900 font-bold focus:ring-0 transition-all placeholder-gray-300 text-sm"
                                        placeholder="EX: JOHN DOE">
                                </div>
                                <div class="space-y-2">
                                    <label class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest ml-1">WhatsApp Number</label>
                                    <input type="tel" name="reporter_contact" value="{{ old('reporter_contact') }}" required
                                        class="w-full px-4 py-3 rounded-xl border-[3px] border-[#1A1A2E] bg-white text-gray-900 font-bold focus:ring-0 transition-all placeholder-gray-300 text-sm"
                                        placeholder="08XXXXXXXXXX">
                                </div>
                            </div>
                        </div>
                    @endguest

                    {{-- SECTION 2: LOCATION --}}
                    <div class="space-y-6">
                        <div class="flex items-center gap-4">
                            <span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#1A1A2E] text-[#FFD166] text-lg font-black shadow-[3px_3px_0px_#118AB2] shrink-0">
                                @guest 2 @else 1 @endauth
                            </span>
                            <h3 class="text-lg font-black text-[#1A1A2E] uppercase tracking-tight flex items-center gap-2">
                                Location Point <span class="text-xl">📍</span>
                            </h3>
                        </div>
                        <div class="w-full h-1 border-b-4 border-dashed border-[#1A1A2E]/20 mt-[-10px]"></div>

                        <div class="bg-white p-2 rounded-[1.5rem] border-[3px] border-[#1A1A2E] shadow-[6px_6px_0px_#1A1A2E]">
                            <input type="hidden" name="latitude" id="latitude">
                            <input type="hidden" name="longitude" id="longitude">
                            
                            <button type="button" id="get-location-btn"
                                class="w-full group relative flex flex-col items-center justify-center py-6 rounded-xl border-[3px] border-dashed border-gray-200 bg-[#F9FAFB] hover:bg-[#F0F9FF] hover:border-[#118AB2] transition-all duration-300">
                                
                                <div class="w-12 h-12 bg-white border-[2px] border-[#1A1A2E] rounded-xl shadow-[3px_3px_0px_#1A1A2E] flex items-center justify-center mb-3 group-hover:rotate-12 transition-transform">
                                    <span class="text-2xl">🛰️</span>
                                </div>
                                <span id="gps-text-main" class="text-xs font-black text-[#1A1A2E] uppercase tracking-widest">Get GPS Location</span>
                            </button>
                            
                            <div id="location-success-msg" class="hidden bg-[#06D6A0] border-t-[3px] border-[#1A1A2E] p-3 rounded-b-xl text-center">
                                <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-wider">✅ GPS Locked!</p>
                            </div>
                        </div>

                        <div class="space-y-2">
                            <label class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest ml-1">Landmark / Full Address</label>
                            <textarea name="location_address" rows="3" required
                                class="w-full px-4 py-3 rounded-xl border-[3px] border-[#1A1A2E] bg-white text-gray-900 font-bold focus:ring-0 transition-all placeholder-gray-300 text-sm"
                                placeholder="Example: Near the blue gate..."></textarea>
                        </div>
                    </div>

                    {{-- SECTION 3: DETAILS & PHOTO --}}
                    <div class="space-y-6">
                        <div class="flex items-center gap-4">
                             <span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#1A1A2E] text-[#FFD166] text-lg font-black shadow-[3px_3px_0px_#06D6A0] shrink-0">
                                @guest 3 @else 2 @endauth
                            </span>
                            <h3 class="text-lg font-black text-[#1A1A2E] uppercase tracking-tight flex items-center gap-2">
                                Details & Evidence <span class="text-xl">📸</span>
                            </h3>
                        </div>
                        <div class="w-full h-1 border-b-4 border-dashed border-[#1A1A2E]/20 mt-[-10px]"></div>

                        <div class="space-y-2">
                            <label class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest ml-1">Description</label>
                            <textarea name="description" rows="3" required
                                class="w-full px-4 py-3 rounded-xl border-[3px] border-[#1A1A2E] bg-white text-gray-900 font-bold focus:ring-0 transition-all placeholder-gray-300 text-sm"
                                placeholder="Describe the animal condition..."></textarea>
                        </div>

                        <div class="space-y-2">
                            <label class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest ml-1">Upload Evidence</label>
                            <label for="photo-upload" 
                                   class="relative block w-full aspect-video rounded-[1.5rem] border-[3px] border-[#1A1A2E] bg-[#FFF8F0] overflow-hidden group shadow-[6px_6px_0px_#1A1A2E] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all cursor-pointer">
                                <input id="photo-upload" name="photo" type="file" class="hidden" accept="image/*" onchange="handleFileSelect(this)">
                                <img id="preview-img" class="absolute inset-0 w-full h-full object-cover hidden z-10" />
                                
                                <div id="change-overlay" class="absolute inset-0 bg-[#1A1A2E]/60 hidden z-20 flex items-center justify-center group-hover:flex">
                                    <span class="px-6 py-3 bg-[#FFD166] border-[3px] border-[#1A1A2E] rounded-xl text-[#1A1A2E] text-xs font-black uppercase">
                                        Change Photo 🔄
                                    </span>
                                </div>

                                <div id="upload-placeholder" class="absolute inset-0 flex flex-col items-center justify-center text-[#1A1A2E]">
                                    <span class="text-4xl mb-2 group-hover:scale-110 transition-transform">📸</span>
                                    <p class="text-[10px] font-black uppercase">Snap or Pick Photo</p>
                                </div>
                            </label>
                        </div>
                    </div>

                    {{-- SECTION 4: SUBMIT --}}
                    <div class="pt-6 space-y-4">
                        <div class="bg-[#FFF5F4] rounded-xl p-4 border-[2px] border-[#EF476F] flex gap-4">
                            <span class="text-2xl shrink-0">⚠️</span>
                            <p class="text-[10px] font-bold text-gray-600 leading-tight uppercase">
                                Tetap aman! Jangan memaksakan diri menyentuh hewan liar agresif tanpa alat perlindungan.
                            </p>
                        </div>

                        <button type="submit" 
                            class="w-full py-5 bg-[#EF476F] text-white font-black rounded-xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all text-lg uppercase tracking-widest flex items-center justify-center gap-3 group">
                            <span class="group-hover:translate-x-1 transition-transform">🚀</span> Submit Report
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <script>
        function handleFileSelect(input) {
            const file = input.files[0];
            const preview = document.getElementById('preview-img');
            const placeholder = document.getElementById('upload-placeholder');
            const overlay = document.getElementById('change-overlay');
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    preview.src = e.target.result;
                    preview.classList.remove('hidden');
                    placeholder.classList.add('hidden');
                }
                reader.readAsDataURL(file);
            }
        }

        const gpsBtn = document.getElementById('get-location-btn');
        const gpsTextMain = document.getElementById('gps-text-main');
        const successMsg = document.getElementById('location-success-msg');
        const latInput = document.getElementById('latitude');
        const lngInput = document.getElementById('longitude');

        gpsBtn.addEventListener('click', () => {
            if (!navigator.geolocation) {
                alert("Geolocation not supported!");
                return;
            }

            gpsTextMain.textContent = "🛰️ SCANNING GPS...";
            gpsBtn.classList.add('bg-gray-100', 'cursor-wait');

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    latInput.value = position.coords.latitude;
                    lngInput.value = position.coords.longitude;

                    gpsBtn.classList.remove('bg-gray-100', 'cursor-wait');
                    gpsBtn.classList.add('bg-[#E0FFF7]', 'border-[#06D6A0]', 'border-solid');
                    
                    gpsTextMain.innerHTML = "<span class='text-[#1A1A2E]'>GPS SIGNAL LOCKED ✓</span>";
                    successMsg.classList.remove('hidden');
                },
                (error) => {
                    gpsTextMain.textContent = "❌ SIGNAL FAILED";
                    gpsBtn.classList.add('border-[#EF476F]', 'bg-[#FFF5F4]');
                },
                { enableHighAccuracy: true }
            );
        });
    </script>
</x-guest-layout>
