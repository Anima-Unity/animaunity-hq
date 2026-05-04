<x-app-layout>
    <x-slot name="header">
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
                {{-- Small Avatar in Header --}}
                <div class="h-12 w-12 rounded-full bg-coral-100 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
                    {{-- Fix: Use $pet->photo (according to database) --}}
                    @if($pet->photo)
                        <img src="{{ asset('storage/' . $pet->photo) }}" class="w-full h-full object-cover">
                    @else
                        <span class="text-coral-600 font-bold text-lg">{{ substr($pet->name, 0, 1) }}</span>
                    @endif
                </div>
                <div>
                    <h2 class="font-bold text-xl text-gray-900 leading-tight">
                        Edit Profile: <span class="text-coral-600">{{ $pet->name }}</span>
                    </h2>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">ID: #{{ $pet->id }} • Registered {{ $pet->created_at->format('M d, Y') }}</p>
                </div>
            </div>
            
            <a href="{{ route('my-shelter.index') }}" class="text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors">
                &larr; Back
            </a>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50/50 min-h-screen">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {{-- Error Handling --}}
            @if ($errors->any())
                <div class="mb-6 bg-red-50 border border-red-100 rounded-xl p-4 flex items-start gap-3">
                    <svg class="w-5 h-5 text-red-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    <div>
                        <h3 class="text-sm font-bold text-red-800">Failed to save changes:</h3>
                        <ul class="mt-1 list-disc list-inside text-sm text-red-600">
                            @foreach ($errors->all() as $error)
                                <li>{{ $error }}</li>
                            @endforeach
                        </ul>
                    </div>
                </div>
            @endif

            <form method="POST" action="{{ route('shelter-pets.update', $pet) }}" enctype="multipart/form-data">
                @csrf
                @method('PATCH')

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {{-- LEFT COLUMN: Photo & ID --}}
                    <div class="lg:col-span-4 space-y-6">
                        
                        {{-- Photo Card --}}
                        <div class="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-gray-900/5">
                            <label class="block text-sm font-bold text-gray-700 mb-4">Profile Photo</label>
                            
                            <div class="relative group">
                                <label for="photo" 
                                       class="relative flex flex-col items-center justify-center w-full aspect-square rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-white hover:border-coral-400 transition-all cursor-pointer overflow-hidden">
                                    
                                    <input id="photo" name="photo" type="file" class="hidden" accept="image/*" onchange="previewImage(this)">
                                    
                                    <img id="photo-preview" 
                                         src="{{ $pet->photo_path ? asset('storage/' . $pet->photo_path) : '' }}" 
                                         class="absolute inset-0 w-full h-full object-cover {{ $pet->photo_path ? '' : 'hidden' }}" />
                                    
                                    {{-- Placeholder (Shown if no image) --}}
                                    <div id="photo-placeholder" class="flex flex-col items-center justify-center pt-5 pb-6 transition-opacity duration-300 {{ $pet->photo ? 'hidden' : '' }}">
                                        <div class="w-16 h-16 bg-coral-50 text-coral-500 rounded-full flex items-center justify-center mb-3">
                                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                        </div>
                                        <p class="text-sm font-bold text-gray-500">Upload New</p>
                                    </div>

                                    {{-- Hover Overlay --}}
                                    <div class="absolute inset-0 bg-black/40 hidden items-center justify-center group-hover:flex transition-all">
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur border border-white/50 rounded-lg text-white text-xs font-bold">
                                            Change Photo
                                        </span>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {{-- Microchip ID --}}
                        <div class="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-gray-900/5">
                            <label for="microchip_id" class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Microchip / Tag ID</label>
                            <input type="text" id="microchip_id" name="microchip_id" value="{{ old('microchip_id', $pet->microchip_id) }}"
                                   class="block w-full border-gray-200 rounded-xl focus:border-coral-500 focus:ring-coral-500 font-mono text-gray-700 bg-gray-50 focus:bg-white transition-colors"
                                   placeholder="-">
                        </div>

                    </div>

                    {{-- RIGHT COLUMN: Bio Data --}}
                    <div class="lg:col-span-8 space-y-6">
                        
                        <div class="bg-white rounded-2xl p-6 sm:p-8 shadow-sm ring-1 ring-gray-900/5">
                            <div class="mb-6 pb-4 border-b border-gray-100 flex justify-between items-center">
                                <h3 class="text-lg font-bold text-gray-900">Pet Information</h3>
                                <span class="px-2 py-1 bg-gray-100 rounded text-xs font-bold text-gray-500 uppercase">{{ $pet->species }}</span>
                            </div>

                            <div class="space-y-6">
                                {{-- Name --}}
                                <div>
                                    <label for="name" class="block text-sm font-bold text-gray-700 mb-2">Pet Name <span class="text-red-500">*</span></label>
                                    <input type="text" id="name" name="name" value="{{ old('name', $pet->name) }}" required
                                           class="block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3 text-lg font-bold text-gray-900 focus:border-coral-500 focus:bg-white focus:ring-coral-500 transition-all">
                                </div>

                                {{-- Species & Breed --}}
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label for="species" class="block text-sm font-bold text-gray-700 mb-2">Species</label>
                                        <input type="text" id="species" name="species" value="{{ old('species', $pet->species) }}" required
                                               class="block w-full rounded-xl border-gray-200 px-4 py-2.5 focus:border-coral-500 focus:ring-coral-500">
                                    </div>
                                    <div>
                                        <label for="breed" class="block text-sm font-bold text-gray-700 mb-2">Breed</label>
                                        <input type="text" id="breed" name="breed" value="{{ old('breed', $pet->breed) }}"
                                               class="block w-full rounded-xl border-gray-200 px-4 py-2.5 focus:border-coral-500 focus:ring-coral-500">
                                    </div>
                                </div>

                                {{-- Gender (Visual Radio) --}}
                                <div>
                                    <label class="block text-sm font-bold text-gray-700 mb-3">Gender <span class="text-red-500">*</span></label>
                                    <div class="grid grid-cols-3 gap-4">
                                        
                                        {{-- MALE --}}
                                        <label class="cursor-pointer relative">
                                            {{-- FIX: Value "Male", Label "Male" --}}
                                            <input type="radio" name="gender" value="male" class="peer sr-only" {{ old('gender', $pet->gender) == 'male' ? 'checked' : '' }}>
                                            <div class="p-3 rounded-xl border border-gray-200 bg-white flex flex-col items-center justify-center gap-2 hover:border-blue-300 transition-all peer-checked:border-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700">
                                                <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                                                </div>
                                                <span class="text-sm font-bold">Male</span>
                                            </div>
                                        </label>

                                        {{-- FEMALE --}}
                                        <label class="cursor-pointer relative">
                                            {{-- FIX: Value "Female", Label "Female" --}}
                                            <input type="radio" name="gender" value="female" class="peer sr-only" {{ old('gender', $pet->gender) == 'female' ? 'checked' : '' }}>
                                            <div class="p-3 rounded-xl border border-gray-200 bg-white flex flex-col items-center justify-center gap-2 hover:border-pink-300 transition-all peer-checked:border-pink-500 peer-checked:bg-pink-50 peer-checked:text-pink-700">
                                                <div class="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600">
                                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                                                </div>
                                                <span class="text-sm font-bold">Female</span>
                                            </div>
                                        </label>

                                        {{-- UNKNOWN --}}
                                        <label class="cursor-pointer relative">
                                            <input type="radio" name="gender" value="unknown" class="peer sr-only" {{ old('gender', $pet->gender) == 'unknown' ? 'checked' : '' }}>
                                            <div class="p-3 rounded-xl border border-gray-200 bg-white flex flex-col items-center justify-center gap-2 hover:border-gray-400 transition-all peer-checked:border-gray-600 peer-checked:bg-gray-100 peer-checked:text-gray-800">
                                                <div class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                                </div>
                                                <span class="text-sm font-bold">???</span>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                {{-- Color & Date --}}
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label for="color" class="block text-sm font-bold text-gray-700 mb-2">Color</label>
                                        <input type="text" id="color" name="color" value="{{ old('color', $pet->color) }}"
                                               class="block w-full rounded-xl border-gray-200 px-4 py-2.5 focus:border-coral-500 focus:ring-coral-500">
                                    </div>
                                    <div>
                                        <label for="date_of_birth" class="block text-sm font-bold text-gray-700 mb-2">Date of Birth</label>
                                        {{-- FIX: Format Y-m-d --}}
                                        <input type="date" id="date_of_birth" name="date_of_birth" 
                                               value="{{ old('date_of_birth', $pet->date_of_birth?->format('Y-m-d')) }}"
                                               class="block w-full rounded-xl border-gray-200 px-4 py-2.5 focus:border-coral-500 focus:ring-coral-500 text-gray-700">
                                    </div>
                                </div>

                                {{-- Features --}}
                                <div>
                                    <label for="distinctive_features" class="block text-sm font-bold text-gray-700 mb-2">Distinctive Features</label>
                                    <textarea id="distinctive_features" name="distinctive_features" rows="4"
                                              class="block w-full rounded-xl border-gray-200 px-4 py-3 focus:border-coral-500 focus:ring-coral-500 resize-none">{{ old('distinctive_features', $pet->distinctive_features) }}</textarea>
                                </div>
                            </div>
                        </div>

                        {{-- Actions --}}
                        <div class="flex items-center justify-between pt-4">
                            <div class="flex items-center gap-4">
                                <button type="submit" 
                                        class="px-8 py-3 bg-coral-600 hover:bg-coral-700 text-white font-bold rounded-xl shadow-lg shadow-coral-500/20 transition-all transform hover:-translate-y-0.5">
                                    Save Changes
                                </button>
                                <a href="{{ route('my-shelter.index') }}" class="px-4 py-3 text-sm font-bold text-gray-500 hover:text-gray-800 transition-colors">
                                    Cancel
                                </a>
                            </div>
                            
                            {{-- Danger Button --}}
                            <button type="button" onclick="if(confirm('Are you sure you want to delete {{ $pet->name }}?')) document.getElementById('delete-form').submit();" 
                                    class="px-4 py-3 text-sm font-bold text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-colors">
                                Delete Pet
                            </button>
                        </div>

                    </div>
                </div>
            </form>
            
            {{-- Hidden Delete Form --}}
            <form id="delete-form" action="{{ route('shelter-pets.destroy', $pet) }}" method="POST" class="hidden">
                @csrf
                @method('DELETE')
            </form>

        </div>
    </div>

    <script>
        function previewImage(input) {
            const file = input.files[0];
            const preview = document.getElementById('photo-preview');
            const placeholder = document.getElementById('photo-placeholder');

            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    preview.src = e.target.result;
                    preview.classList.remove('hidden');
                    if(placeholder) placeholder.classList.add('hidden');
                }
                reader.readAsDataURL(file);
            }
        }
    </script>
</x-app-layout>