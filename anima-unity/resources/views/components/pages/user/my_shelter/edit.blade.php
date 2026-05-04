<x-app-layout>
    <x-slot name="header">
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
                <a href="{{ route('my-shelter.index') }}" 
                   class="group flex items-center justify-center w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-400 hover:border-coral-200 hover:text-coral-600 transition-all shadow-sm">
                    <svg class="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                </a>
                <div>
                    <h2 class="font-bold text-xl text-gray-900 leading-tight">
                        Edit Shelter Profile
                    </h2>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">Update public information</p>
                </div>
            </div>
        </div>
    </x-slot>

    <div class="py-8 bg-gray-50/50 min-h-screen">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            {{-- Error Alert --}}
            @if ($errors->any())
                <div class="mb-8 rounded-2xl bg-red-50 border border-red-100 p-4 flex items-start gap-3 animate-fade-in-down">
                    <svg class="w-5 h-5 text-red-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    <div>
                        <h3 class="text-sm font-bold text-red-800">Please review your input:</h3>
                        <ul class="mt-1 list-disc list-inside text-sm text-red-600">
                            @foreach ($errors->all() as $error)
                                <li>{{ $error }}</li>
                            @endforeach
                        </ul>
                    </div>
                </div>
            @endif
            
            <form method="POST" action="{{ route('my-shelter.update') }}">
                @csrf
                @method('PATCH')

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {{-- LEFT COLUMN: Main Form --}}
                    <div class="lg:col-span-2 space-y-6">
                        
                        {{-- Card 1: Identity --}}
                        <div class="bg-white rounded-2xl shadow-sm ring-1 ring-gray-900/5 p-6 sm:p-8">
                            <div class="mb-6 pb-4 border-b border-gray-100">
                                <h3 class="text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <span class="w-8 h-8 rounded-lg bg-coral-50 text-coral-600 flex items-center justify-center text-sm">01</span>
                                    Shelter Identity
                                </h3>
                            </div>

                            <div class="space-y-5">
                                {{-- Name --}}
                                <div>
                                    <label for="name" class="block text-sm font-bold text-gray-700 mb-2">Shelter Name <span class="text-coral-500">*</span></label>
                                    <input id="name" name="name" type="text" value="{{ old('name', $shelter->name) }}" required autofocus
                                        class="block w-full px-4 py-3 rounded-xl border-gray-200 bg-gray-50 text-gray-900 focus:bg-white focus:border-coral-500 focus:ring-coral-500 transition-all font-bold" 
                                        placeholder="Your Shelter Name">
                                </div>

                                {{-- Description --}}
                                <div>
                                    <label for="description" class="block text-sm font-bold text-gray-700 mb-2">About Shelter</label>
                                    <textarea id="description" name="description" rows="5"
                                        class="block w-full px-4 py-3 rounded-xl border-gray-200 bg-gray-50 text-gray-900 focus:bg-white focus:border-coral-500 focus:ring-coral-500 transition-all resize-none leading-relaxed"
                                        placeholder="Describe your shelter's vision, mission, and activities to attract potential adopters...">{{ old('description', $shelter->description) }}</textarea>
                                    <p class="mt-2 text-xs text-gray-400 text-right">Recommended min. 50 characters</p>
                                </div>
                            </div>
                        </div>

                        {{-- Card 2: Contact & Location --}}
                        <div class="bg-white rounded-2xl shadow-sm ring-1 ring-gray-900/5 p-6 sm:p-8">
                            <div class="mb-6 pb-4 border-b border-gray-100">
                                <h3 class="text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <span class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm">02</span>
                                    Contact & Location
                                </h3>
                            </div>

                            <div class="space-y-5">
                                {{-- Address --}}
                                <div>
                                    <label for="address" class="block text-sm font-bold text-gray-700 mb-2">Full Address <span class="text-coral-500">*</span></label>
                                    <div class="relative">
                                        <div class="absolute top-3.5 left-4 text-gray-400 pointer-events-none">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                        </div>
                                        <textarea id="address" name="address" rows="2" required
                                            class="block w-full pl-12 pr-4 py-3 rounded-xl border-gray-200 bg-gray-50 text-gray-900 focus:bg-white focus:border-coral-500 focus:ring-coral-500 transition-all resize-none"
                                            placeholder="Street, Number, District, City...">{{ old('address', $shelter->address) }}</textarea>
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    {{-- Phone --}}
                                    <div>
                                        <label for="phone_number" class="block text-sm font-bold text-gray-700 mb-2">WhatsApp / Phone <span class="text-coral-500">*</span></label>
                                        <div class="relative">
                                            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                                            </div>
                                            <input id="phone_number" name="phone_number" type="text" value="{{ old('phone_number', $shelter->phone_number) }}" required
                                                class="block w-full pl-11 pr-4 py-2.5 rounded-xl border-gray-200 text-gray-900 focus:border-coral-500 focus:ring-coral-500 transition-all" 
                                                placeholder="+1 234 567 8900">
                                        </div>
                                    </div>

                                    {{-- Email --}}
                                    <div>
                                        <label for="email" class="block text-sm font-bold text-gray-700 mb-2">Business Email <span class="text-coral-500">*</span></label>
                                        <div class="relative">
                                            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                                            </div>
                                            <input id="email" name="email" type="email" value="{{ old('email', $shelter->email) }}" required
                                                class="block w-full pl-11 pr-4 py-2.5 rounded-xl border-gray-200 text-gray-900 focus:border-coral-500 focus:ring-coral-500 transition-all" 
                                                placeholder="info@shelter.com">
                                        </div>
                                    </div>
                                </div>

                                {{-- Website --}}
                                <div>
                                    <label for="website" class="block text-sm font-bold text-gray-700 mb-2">Website / Social Media</label>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                                        </div>
                                        <input id="website" name="website" type="url" value="{{ old('website', $shelter->website) }}"
                                            class="block w-full pl-11 pr-4 py-2.5 rounded-xl border-gray-200 text-gray-900 focus:border-coral-500 focus:ring-coral-500 transition-all" 
                                            placeholder="https://instagram.com/myshelter">
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- Actions --}}
                        <div class="flex items-center justify-end gap-4">
                            <a href="{{ route('my-shelter.index') }}" class="px-6 py-3 text-sm font-bold text-gray-500 hover:text-gray-800 transition-colors">
                                Cancel
                            </a>
                            <button type="submit" class="px-8 py-3 bg-coral-600 hover:bg-coral-700 text-white font-bold rounded-xl shadow-lg shadow-coral-500/30 transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-coral-500/20">
                                Save Changes
                            </button>
                        </div>

                    </div>

                    {{-- RIGHT COLUMN: Tips & Preview (Sticky) --}}
                    <div class="lg:col-span-1 space-y-6">
                        
                        {{-- Tips Card --}}
                        <div class="bg-pastel-blue-50 border border-pastel-blue-100 rounded-2xl p-6 sticky top-24">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="p-2 bg-white rounded-lg text-blue-500 shadow-sm">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                </div>
                                <h4 class="font-bold text-blue-900">Tips for Attractive Profile</h4>
                            </div>
                            <ul class="space-y-3 text-sm text-blue-800/80">
                                <li class="flex gap-2">
                                    <svg class="w-4 h-4 mt-0.5 shrink-0 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                                    <span>Use a name that's easy to remember and spell.</span>
                                </li>
                                <li class="flex gap-2">
                                    <svg class="w-4 h-4 mt-0.5 shrink-0 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                                    <span>Share a brief story about how your shelter started in the description field.</span>
                                </li>
                                <li class="flex gap-2">
                                    <svg class="w-4 h-4 mt-0.5 shrink-0 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                                    <span>Make sure your WhatsApp number is active so adopters can respond quickly.</span>
                                </li>
                            </ul>
                        </div>

                        {{-- Security Info --}}
                        <div class="bg-white border border-gray-100 rounded-2xl p-6 text-center">
                            <div class="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-400">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                            </div>
                            <p class="text-xs text-gray-500">Your shelter data is secure and only displayed to verified potential adopters when the adoption process begins.</p>
                        </div>

                    </div>
                </div>
            </form>
        </div>
    </div>
</x-app-layout>