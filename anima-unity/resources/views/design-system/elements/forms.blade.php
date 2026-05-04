<div class="min-h-screen bg-gray-50/50 pb-20">
    
    {{-- HEADER --}}
    <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    {{-- Icon: Pencil/Input --}}
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                </div>
                <div>
                    <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                        Elements: <span class="text-coral-600">Forms</span>
                    </h1>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">Interactive inputs, selection controls, and layouts.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {{-- 1. TEXT INPUTS --}}
        <section id="inputs">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-coral-500 shadow-sm ring-2 ring-white"></span>
                        Text Inputs
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Input standar dengan radius <code>rounded-xl</code> dan focus ring hangat.
                    </p>
                </div>
                <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">focus:ring-coral-500</code>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {{-- CARD 1: Basic Field --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    {{-- Preview --}}
                    <div class="h-48 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 16px 16px;"></div>
                        
                        <div class="w-full max-w-sm space-y-1.5">
                            <label class="text-xs font-bold text-gray-700 uppercase tracking-wide">Pet Name <span class="text-coral-500">*</span></label>
                            <input type="text" placeholder="e.g. Mochi" class="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-coral-500/20 focus:border-coral-500 transition-all shadow-sm">
                        </div>
                    </div>
                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">Standard Input</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Field dasar untuk teks. Menggunakan <code>focus:ring-4</code> dengan opacity rendah untuk efek "glow" yang lembut saat aktif.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-input')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Class Structure
                            </button>
                        </div>
                    </div>
                </div>

                {{-- CARD 2: Icon Input --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    {{-- Preview --}}
                    <div class="h-48 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="absolute inset-0 opacity-[0.05]" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 16px 16px;"></div>
                        
                        <div class="w-full max-w-sm space-y-1.5">
                            <label class="text-xs font-bold text-gray-700 uppercase tracking-wide">Location</label>
                            <div class="relative">
                                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                </div>
                                <input type="text" placeholder="Search city..." class="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-4 focus:ring-coral-500/20 focus:border-coral-500 transition-all shadow-sm">
                            </div>
                        </div>
                    </div>
                    {{-- Specs --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">Input with Icon</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Icon diposisikan absolut. Gunakan padding kiri (<code>pl-11</code>) pada input untuk memberi ruang bagi icon.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-icon')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Structure
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {{-- 2. VALIDATION STATES --}}
        <section id="validation">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-pink-500 shadow-sm ring-2 ring-white"></span>
                        Validation States
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Feedback visual (Error & Success) dengan background tint.
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {{-- CARD 3: Error State --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    <div class="h-48 bg-white border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="w-full max-w-sm space-y-1.5" x-data="{ shake: false }">
                            <label class="text-xs font-bold text-gray-700 uppercase tracking-wide">Email Address</label>
                            <div class="relative">
                                <input type="text" value="invalid-email@" readonly @click="shake = true; setTimeout(() => shake = false, 500)"
                                    :class="shake ? 'animate-shake' : ''"
                                    class="w-full px-4 py-3 rounded-xl border border-red-300 text-red-900 bg-red-50/30 focus:outline-none focus:ring-4 focus:ring-red-500/20 focus:border-red-500 transition-all shadow-sm pr-10 cursor-pointer">
                                <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                </div>
                            </div>
                            <p class="text-xs text-red-600 font-medium mt-1">Please enter a valid email address.</p>
                        </div>
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">Error State</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Gunakan border dan text merah, ditambah background tint merah (<code>bg-red-50/30</code>) agar error terlihat jelas namun tidak menyakitkan mata.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-error')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Classes
                            </button>
                        </div>
                    </div>
                </div>

                {{-- CARD 4: Success State --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                    <div class="h-48 bg-white border-b border-gray-100 flex items-center justify-center relative p-8">
                        <div class="w-full max-w-sm space-y-1.5">
                            <label class="text-xs font-bold text-gray-700 uppercase tracking-wide">Username</label>
                            <div class="relative">
                                <input type="text" value="animamaster" readonly
                                    class="w-full px-4 py-3 rounded-xl border border-emerald-500 text-emerald-900 bg-emerald-50/30 focus:outline-none shadow-sm pr-10">
                                <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                                </div>
                            </div>
                            <p class="text-xs text-emerald-600 font-medium mt-1">Username available!</p>
                        </div>
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-lg mb-2">Success State</h4>
                        <p class="text-xs text-gray-500 leading-relaxed mb-6">
                            Gunakan warna Emerald (bukan hijau tua) agar konsisten dengan palet pastel. Tambahkan icon check di sebelah kanan.
                        </p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-success')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                Copy Classes
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {{-- 3. SELECTION CONTROLS --}}
        <section id="selection">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-lime-500 shadow-sm ring-2 ring-white"></span>
                        Selection Controls
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Checkbox, Radio, dan Toggles dengan aksen Coral.
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

                {{-- CARD 5: Checkbox --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm p-6 flex flex-col justify-between h-full group hover:shadow-md transition-all">
                    <div class="space-y-4">
                        <label class="flex items-center gap-3 cursor-pointer group/item">
                            <input type="checkbox" class="w-5 h-5 rounded border-gray-300 text-coral-500 focus:ring-coral-500 focus:ring-offset-0 cursor-pointer transition-colors" checked>
                            <span class="text-sm text-gray-700 font-medium group-hover/item:text-coral-600">Agree to Terms</span>
                        </label>
                        <label class="flex items-center gap-3 cursor-pointer group/item">
                            <input type="checkbox" class="w-5 h-5 rounded border-gray-300 text-coral-500 focus:ring-coral-500 focus:ring-offset-0 cursor-pointer transition-colors">
                            <span class="text-sm text-gray-700 font-medium group-hover/item:text-coral-600">Subscribe Newsletter</span>
                        </label>
                    </div>
                    <div class="mt-6 text-center">
                        <span class="text-xs font-bold text-gray-400">Checkbox</span>
                    </div>
                </div>

                {{-- CARD 6: Radio --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm p-6 flex flex-col justify-between h-full group hover:shadow-md transition-all">
                    <div class="space-y-4">
                        <label class="flex items-center gap-3 cursor-pointer group/item">
                            <input type="radio" name="gender" class="w-5 h-5 border-gray-300 text-coral-500 focus:ring-coral-500 focus:ring-offset-0 cursor-pointer" checked>
                            <span class="text-sm text-gray-700 font-medium group-hover/item:text-coral-600">Male</span>
                        </label>
                        <label class="flex items-center gap-3 cursor-pointer group/item">
                            <input type="radio" name="gender" class="w-5 h-5 border-gray-300 text-coral-500 focus:ring-coral-500 focus:ring-offset-0 cursor-pointer">
                            <span class="text-sm text-gray-700 font-medium group-hover/item:text-coral-600">Female</span>
                        </label>
                    </div>
                    <div class="mt-6 text-center">
                        <span class="text-xs font-bold text-gray-400">Radio</span>
                    </div>
                </div>

                {{-- CARD 7: Toggle --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm p-6 flex flex-col justify-between h-full group hover:shadow-md transition-all">
                    <div class="space-y-4" x-data="{ on: true }">
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-bold text-gray-700">Notifications</span>
                            <button @click="on = !on" 
                                :class="on ? 'bg-coral-500' : 'bg-gray-200'"
                                class="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2">
                                <span :class="on ? 'translate-x-5' : 'translate-x-0'"
                                    class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
                            </button>
                        </div>
                        <p class="text-xs text-gray-500">Receive email updates.</p>
                    </div>
                    <div class="mt-6 text-center">
                        <span class="text-xs font-bold text-gray-400">Toggle Switch</span>
                    </div>
                </div>

            </div>
        </section>

        {{-- 4. FILE UPLOAD (Rich Input) --}}
        <section id="upload">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-blue-500 shadow-sm ring-2 ring-white"></span>
                        File Upload (Dropzone)
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Area upload gambar hewan dengan dashed border interaktif.
                    </p>
                </div>
            </div>

            <div class="bg-white rounded-box border border-gray-200 shadow-sm p-10 flex flex-col items-center justify-center border-dashed border-2 border-gray-300 hover:border-coral-400 hover:bg-coral-50/10 transition-all cursor-pointer group">
                <div class="w-16 h-16 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-coral-50 group-hover:text-coral-500 transition-all duration-300">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                </div>
                
                <div class="text-center space-y-1">
                    <p class="text-sm font-bold text-gray-700">Click to upload or drag and drop</p>
                    <p class="text-xs text-gray-500">SVG, PNG, JPG or GIF (max. 10MB)</p>
                </div>

                <div class="mt-6">
                    <button onclick="copyCode('code-upload')" class="px-4 py-2 border border-gray-200 rounded-lg text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 transition-colors">
                        Copy Structure
                    </button>
                </div>
            </div>
        </section>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        <textarea id="code-input">w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-coral-500/20 focus:border-coral-500</textarea>
        
        <textarea id="code-icon">
<div class="relative">
    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        </div>
    <input type="text" class="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-coral-500/20">
</div>
        </textarea>

        <textarea id="code-error">border-red-300 text-red-900 bg-red-50/30 focus:ring-red-500/20 focus:border-red-500</textarea>
        
        <textarea id="code-success">border-emerald-500 text-emerald-900 bg-emerald-50/30 focus:outline-none</textarea>

        <textarea id="code-upload">
<div class="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-10 hover:border-coral-400 hover:bg-coral-50/10 transition-all cursor-pointer">
    </div>
        </textarea>
    </div>

</div>

{{-- UNIFIED TOAST SCRIPT --}}
<script>
    function copyCode(elementId) {
        const copyText = document.getElementById(elementId);
        let textToCopy = copyText ? copyText.value : elementId;

        navigator.clipboard.writeText(textToCopy).then(function() {
            const existingToast = document.getElementById('toast-notification');
            if(existingToast) existingToast.remove();

            const toast = document.createElement('div');
            toast.id = 'toast-notification';
            toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-box shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-100 ring-1 ring-gray-900/5';
            toast.style.borderLeftColor = '#FF6F61'; 

            toast.innerHTML = `
                <div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white bg-coral-500">
                    <svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                </div>
                <div>
                    <p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Copied!</p>
                    <p class="text-xs text-gray-500 font-mono mt-1.5">Class structure copied.</p>
                </div>
            `;
            document.body.appendChild(toast);

            requestAnimationFrame(() => {
                toast.classList.remove('translate-y-20');
            });

            setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
                setTimeout(() => toast.remove(), 500);
            }, 2500);
        });
    }
</script>
