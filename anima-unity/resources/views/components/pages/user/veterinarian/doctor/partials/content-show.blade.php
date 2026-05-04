<div class="pt-24 lg:pt-28 pb-12 bg-[#FFF8F0] min-h-screen font-sans">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">

        {{-- Breadcrumb (Sticker Style) --}}
        <nav class="inline-flex items-center gap-3 px-5 py-2.5 bg-white border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] rounded-xl text-[10px] font-black uppercase tracking-widest text-[#1A1A2E] mb-10 -rotate-1 hover:rotate-0 transition-transform">
            <a href="{{ route('vet.index') }}" class="hover:text-[#EF476F] transition-colors flex items-center gap-2">
                <span class="text-sm">🏥</span> Doctors
            </a>
            <span class="text-gray-300">▶</span>
            <span class="text-[#EF476F] truncate decoration-[#1A1A2E] underline decoration-2 underline-offset-2">{{ $doctorProfile->user->name }}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            
            {{-- ===================== LEFT COLUMN: Profile Info & Schedule ===================== --}}
            <div class="lg:col-span-2 space-y-10">
                
                {{-- 1. Profile Header Card --}}
                <div class="bg-white rounded-[2rem] shadow-[12px_12px_0px_#1A1A2E] border-[4px] border-[#1A1A2E] overflow-hidden">
                    <div class="p-8 sm:p-10 flex flex-col sm:flex-row gap-8 items-start relative">
                        
                        {{-- Decorative Tape --}}
                        <div class="absolute -top-3 left-10 w-20 h-8 bg-[#FFD166] border-[3px] border-[#1A1A2E] rotate-3 z-10 hidden sm:block"></div>

                        {{-- Avatar --}}
                        <div class="relative flex-shrink-0 mx-auto sm:mx-0">
                            <div class="relative bg-white rounded-3xl p-2 border-[4px] border-[#1A1A2E] shadow-[6px_6px_0px_#1A1A2E] -rotate-2 group-hover:rotate-0 transition-transform">
                                <img class="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl object-cover bg-gray-100 grayscale-[0.2] contrast-[1.1]" 
                                     src="{{ $doctorProfile->user->profile_photo_url ?? asset('images/default-avatar.png') }}" 
                                     alt="{{ $doctorProfile->user->name }}">
                            </div>
                            
                            {{-- Verified Badge Sticker --}}
                            <div class="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                                <span class="inline-flex items-center gap-1.5 bg-[#06D6A0] text-[#1A1A2E] text-[10px] font-black px-4 py-1.5 rounded-xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] uppercase tracking-widest whitespace-nowrap rotate-3">
                                    ✅ Verified
                                </span>
                            </div>
                        </div>

                        {{-- Info --}}
                        <div class="flex-1 min-w-0 text-center sm:text-left pt-2">
                            <h1 class="text-3xl sm:text-4xl font-black text-[#1A1A2E] mb-2 uppercase tracking-tighter">
                                {{ $doctorProfile->user->name }}
                            </h1>
                            <p class="text-[#1A1A2E] bg-[#FFD166] border-[3px] border-[#1A1A2E] px-3 py-1.5 rounded-xl inline-block text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-[2px_2px_0px_#1A1A2E]">
                                {{ $doctorProfile->specialization ?? 'General Veterinarian' }}
                            </p>

                            {{-- Stats Row (Mini Cards) --}}
                            <div class="flex flex-wrap justify-center sm:justify-start gap-4">
                                <div class="bg-white px-5 py-3 rounded-2xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#118AB2] text-center min-w-[90px] hover:-translate-y-1 transition-transform">
                                    <span class="block text-2xl font-black text-[#1A1A2E]">5+</span>
                                    <span class="block text-[9px] text-[#1A1A2E] font-black uppercase tracking-widest mt-1">Years</span>
                                </div>
                                <div class="bg-white px-5 py-3 rounded-2xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#EF476F] text-center min-w-[90px] hover:-translate-y-1 transition-transform">
                                    <span class="block text-2xl font-black text-[#1A1A2E] flex justify-center items-center gap-1">
                                        4.9 <span class="text-lg">⭐</span>
                                    </span>
                                    <span class="block text-[9px] text-[#1A1A2E] font-black uppercase tracking-widest mt-1">Rating</span>
                                </div>
                                <div class="bg-white px-5 py-3 rounded-2xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#06D6A0] text-center min-w-[90px] hover:-translate-y-1 transition-transform">
                                    <span class="block text-2xl font-black text-[#1A1A2E]">500+</span>
                                    <span class="block text-[9px] text-[#1A1A2E] font-black uppercase tracking-widest mt-1">Patients</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {{-- Tabs (Folder Style) --}}
                    <div class="flex border-t-[4px] border-dashed border-[#1A1A2E]/20 mt-4 bg-[#F9FAFB] p-3 gap-3 overflow-x-auto custom-scrollbar">
                        <button class="flex-1 min-w-[100px] py-3 px-4 text-[10px] font-black text-white bg-[#1A1A2E] border-[3px] border-[#1A1A2E] rounded-xl uppercase tracking-widest shadow-[4px_4px_0px_#EF476F] shrink-0">Profile</button>
                        <button class="flex-1 min-w-[100px] py-3 px-4 text-[10px] font-black text-[#1A1A2E] bg-white border-[3px] border-[#1A1A2E] rounded-xl uppercase tracking-widest hover:translate-x-1 hover:translate-y-1 hover:shadow-none shadow-[4px_4px_0px_#1A1A2E] transition-all shrink-0">Reviews (24)</button>
                        <button class="flex-1 min-w-[100px] py-3 px-4 text-[10px] font-black text-[#1A1A2E] bg-white border-[3px] border-[#1A1A2E] rounded-xl uppercase tracking-widest hover:translate-x-1 hover:translate-y-1 hover:shadow-none shadow-[4px_4px_0px_#1A1A2E] transition-all shrink-0">Location</button>
                    </div>
                </div>

                {{-- 2. Bio & Description --}}
                <div class="bg-[#F0F9FF] rounded-[2rem] shadow-[8px_8px_0px_#118AB2] border-[4px] border-[#1A1A2E] p-8 rotate-1">
                    <h3 class="text-2xl font-black text-[#1A1A2E] mb-6 uppercase tracking-tighter flex items-center gap-3">
                        <span class="text-3xl bg-white rounded-xl border-[3px] border-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] p-2 -rotate-6">📝</span>
                        About Doctor
                    </h3>
                    @if($doctorProfile->bio)
                        <div class="prose prose-sm max-w-none text-[#1A1A2E] font-bold leading-relaxed">
                            {{ $doctorProfile->bio }}
                        </div>
                    @else
                        <p class="text-gray-500 font-bold italic text-sm border-[2px] border-dashed border-[#1A1A2E]/30 p-4 rounded-xl text-center bg-white">
                            The doctor has not added complete biographical information yet.
                        </p>
                    @endif
                </div>

                {{-- 3. Schedule List --}}
                <div class="bg-[#FFF5F4] rounded-[2rem] shadow-[8px_8px_0px_#EF476F] border-[4px] border-[#1A1A2E] p-8 -rotate-1">
                    <h3 class="text-2xl font-black text-[#1A1A2E] mb-8 uppercase tracking-tighter flex items-center gap-3">
                        <span class="text-3xl bg-white rounded-xl border-[3px] border-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] p-2 rotate-6">🗓️</span>
                        Practice Schedule
                    </h3>

                    @if($schedules ?? false)
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            @forelse($schedules as $schedule)
                                <div class="flex items-center justify-between p-4 rounded-2xl border-[4px] border-[#1A1A2E] bg-white hover:bg-[#FFD166] transition-colors shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none cursor-default group">
                                    <div class="flex items-center gap-3">
                                        <span class="font-black text-[#1A1A2E] uppercase tracking-wide text-sm">{{ $schedule->day_of_week }}</span>
                                    </div>
                                    <div class="text-[10px] font-black text-white bg-[#1A1A2E] px-3 py-1.5 rounded-xl border-[3px] border-[#1A1A2E] uppercase tracking-widest group-hover:bg-[#EF476F] transition-colors">
                                        {{ \Carbon\Carbon::parse($schedule->start_time)->format('H:i') }} - {{ \Carbon\Carbon::parse($schedule->end_time)->format('H:i') }}
                                    </div>
                                </div>
                            @empty
                                <div class="col-span-full text-center py-10 bg-white rounded-2xl border-[4px] border-dashed border-[#1A1A2E]">
                                    <p class="text-[#1A1A2E] font-black uppercase tracking-widest text-sm">No practice schedule available yet.</p>
                                </div>
                            @endforelse
                        </div>
                    @else
                         <div class="col-span-full text-center py-10 bg-white rounded-2xl border-[4px] border-dashed border-[#1A1A2E]">
                            <p class="text-[#1A1A2E] font-black uppercase tracking-widest text-sm">No practice schedule available yet.</p>
                        </div>
                    @endif
                </div>
            </div>

            {{-- ===================== RIGHT COLUMN: Booking Form (Sticky) ===================== --}}
            <div class="lg:col-span-1">
                <div class="bg-white rounded-[2rem] shadow-[12px_12px_0px_#1A1A2E] border-[4px] border-[#1A1A2E] overflow-hidden sticky top-32">
                    
                    {{-- Form Header --}}
                    <div class="bg-[#EF476F] px-8 py-6 border-b-[4px] border-[#1A1A2E]">
                        <h3 class="text-white font-black text-2xl uppercase tracking-tighter flex items-center gap-3">
                            <span class="text-3xl">🎟️</span> Book Appointment
                        </h3>
                        <p class="text-white/90 text-[10px] font-black uppercase tracking-widest mt-2 border-t-[2px] border-dashed border-white/30 pt-2">
                            Schedule your consultation now
                        </p>
                    </div>

                    <div class="p-6 sm:p-8">
                        @auth
                            <form action="{{ route('appointments.store') }}" method="POST" class="space-y-6">
                                @csrf
                                <input type="hidden" name="doctor_profile_id" value="{{ $doctorProfile->id }}">

                                {{-- Pet Selection --}}
                                <div>
                                    <label for="pet_id" class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2 ml-1">Select Pet <span class="text-[#EF476F] text-sm">*</span></label>
                                    <div class="relative">
                                        <select id="pet_id" name="pet_id" required
                                                class="w-full rounded-2xl border-[3px] border-[#1A1A2E] bg-[#F9FAFB] focus:bg-white focus:border-[#1A1A2E] focus:ring-0 text-xs font-black uppercase tracking-wide py-4 pl-4 pr-10 appearance-none cursor-pointer text-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                                            <option value="">-- SELECT PET --</option>
                                            @forelse(Auth::user()->pets as $pet)
                                                <option value="{{ $pet->id }}">{{ $pet->name }} ({{ $pet->species }})</option>
                                            @empty
                                                <option value="" disabled>No pets available</option>
                                            @endforelse
                                        </select>
                                    </div>
                                    
                                    @if(Auth::user()->pets->isEmpty())
                                        <div class="mt-4 p-4 bg-[#FFF5F4] border-[3px] border-[#EF476F] rounded-xl text-[10px] text-[#1A1A2E] font-black uppercase tracking-wide">
                                            No pet data. <br><a href="{{ route('pets.create') }}" class="underline decoration-2 underline-offset-2 hover:text-[#EF476F]">Add New Pet 🐾</a>
                                        </div>
                                    @endif
                                </div>

                                {{-- Date Selection --}}
                                <div>
                                    <label for="appointment_date" class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2 ml-1">Date <span class="text-[#EF476F] text-sm">*</span></label>
                                    <input type="date" id="appointment_date" name="appointment_date" required
                                           min="{{ date('Y-m-d') }}"
                                           class="w-full rounded-2xl border-[3px] border-[#1A1A2E] bg-[#F9FAFB] focus:bg-white focus:border-[#1A1A2E] focus:ring-0 text-xs font-black uppercase tracking-wide py-4 px-4 text-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                                </div>

                                {{-- Time Selection --}}
                                <div>
                                    <label for="start_time" class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2 ml-1">Time <span class="text-[#EF476F] text-sm">*</span></label>
                                    <input type="time" id="start_time" name="start_time" required
                                           class="w-full rounded-2xl border-[3px] border-[#1A1A2E] bg-[#F9FAFB] focus:bg-white focus:border-[#1A1A2E] focus:ring-0 text-xs font-black uppercase tracking-wide py-4 px-4 text-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                                </div>

                                {{-- Notes --}}
                                <div>
                                    <label for="notes" class="block text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-2 ml-1">Complaint / Notes</label>
                                    <textarea id="notes" name="notes" rows="3" 
                                              class="w-full rounded-2xl border-[3px] border-[#1A1A2E] bg-[#F9FAFB] focus:bg-white focus:border-[#1A1A2E] focus:ring-0 text-xs font-black tracking-wide shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none resize-none placeholder-gray-400 text-[#1A1A2E] py-4 px-4 transition-all"
                                              placeholder="DESCRIBE PET'S CONDITION..."></textarea>
                                </div>

                                {{-- Submit Button --}}
                                <button type="submit" 
                                        class="w-full bg-[#06D6A0] text-[#1A1A2E] font-black uppercase tracking-widest text-sm py-5 rounded-2xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center gap-3 mt-8 group">
                                    <span>Submit Request</span>
                                    <span class="text-xl group-hover:translate-x-1 transition-transform">🚀</span>
                                </button>
                            </form>
                        @else
                            {{-- Guest State (Sticker Style) --}}
                            <div class="text-center py-10 px-6 bg-[#FFD166] rounded-[1.5rem] border-[4px] border-[#1A1A2E] shadow-inner relative overflow-hidden">
                                {{-- Background Pattern --}}
                                <div class="absolute inset-0 opacity-10 pointer-events-none" style="background-image: radial-gradient(#1A1A2E 2px, transparent 2px); background-size: 16px 16px;"></div>

                                <div class="relative z-10">
                                    <div class="w-20 h-20 bg-white border-[4px] border-[#1A1A2E] rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl shadow-[4px_4px_0px_#1A1A2E] rotate-6">
                                        🔒
                                    </div>
                                    <h4 class="font-black text-[#1A1A2E] text-2xl uppercase tracking-tighter mb-2">Login Required</h4>
                                    <p class="text-[10px] font-black text-[#1A1A2E] uppercase tracking-widest mb-8 border-b-[3px] border-dashed border-[#1A1A2E]/30 pb-4">
                                        Please login to make an appointment.
                                    </p>
                                    
                                    <div class="space-y-4">
                                        <a href="{{ route('login') }}" class="block w-full bg-[#1A1A2E] text-white font-black uppercase tracking-widest py-4 rounded-xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#EF476F] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all text-xs">
                                            Login Now
                                        </a>
                                        <a href="{{ route('register') }}" class="block w-full bg-white text-[#1A1A2E] font-black uppercase tracking-widest py-4 rounded-xl border-[3px] border-[#1A1A2E] shadow-[4px_4px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all text-xs">
                                            Create Account
                                        </a>
                                    </div>
                                </div>
                            </div>
                        @endauth
                    </div>
                    
                    {{-- Footer Note --}}
                    <div class="bg-[#1A1A2E] px-6 py-4 border-t-[4px] border-[#1A1A2E]">
                        <div class="flex items-center justify-center gap-2 text-[9px] text-[#06D6A0] font-black uppercase tracking-[0.2em]">
                            <span>🛡️</span> SECURE & ENCRYPTED TRANSACTION
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</div>
