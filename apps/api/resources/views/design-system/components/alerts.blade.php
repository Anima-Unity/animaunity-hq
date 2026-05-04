<div class="min-h-screen bg-gray-50/50 pb-20">
    
    {{-- HEADER --}}
    <div class="bg-white border-b border-gray-200 sticky top-0 z-30 bg-opacity-90 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-box bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    {{-- Icon: Bell/Alert --}}
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                </div>
                <div>
                    <h1 class="text-xl font-extrabold text-gray-900 tracking-tight">
                        Components: <span class="text-coral-600">Alerts</span>
                    </h1>
                    <p class="text-xs text-gray-500 font-mono mt-0.5">Feedback messages, warnings, and toast notifications.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {{-- 1. CONTEXTUAL ALERTS (Standard) --}}
        <section id="standard">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-coral-500 shadow-sm ring-2 ring-white"></span>
                        Contextual Alerts
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Pesan statis dalam halaman (Inline) untuk memberikan umpan balik status.
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {{-- Success --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all">
                    <div class="p-8 bg-white border-b border-gray-100 flex flex-col justify-center h-48">
                        
                        {{-- The Component --}}
                        <div class="rounded-xl bg-pastel-lime-50 p-4 border border-pastel-lime-100 flex gap-3">
                            <div class="shrink-0">
                                <svg class="h-5 w-5 text-pastel-lime-600" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 class="text-sm font-bold text-pastel-lime-800">Adoption Request Sent</h3>
                                <div class="mt-1 text-xs text-pastel-lime-700">
                                    <p>The shelter owner will contact you within 24 hours.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Success State</h4>
                        <p class="text-xs text-gray-500 mb-4">Gunakan warna <code>pastel-lime</code> untuk pesan positif/berhasil.</p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-success')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50 transition-all">Copy Structure</button>
                        </div>
                    </div>
                </div>

                {{-- Error --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all">
                    <div class="p-8 bg-white border-b border-gray-100 flex flex-col justify-center h-48">
                        
                        {{-- The Component --}}
                        <div class="rounded-xl bg-red-50 p-4 border border-red-100 flex gap-3">
                            <div class="shrink-0">
                                <svg class="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                                </svg>
                            </div>
                            <div>
                                <h3 class="text-sm font-bold text-red-800">Upload Failed</h3>
                                <div class="mt-1 text-xs text-red-700">
                                    <p>Image size exceeds 5MB limit. Please compress your file.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Error State</h4>
                        <p class="text-xs text-gray-500 mb-4">Gunakan warna <code>red</code> standar (bukan pastel) agar urgensi kesalahan terlihat jelas.</p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-error')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-red-600 hover:border-red-300 hover:bg-red-50 transition-all">Copy Structure</button>
                        </div>
                    </div>
                </div>

                {{-- Warning --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all">
                    <div class="p-8 bg-white border-b border-gray-100 flex flex-col justify-center h-48">
                        
                        {{-- The Component --}}
                        <div class="rounded-xl bg-pastel-yellow-50 p-4 border border-pastel-yellow-100 flex gap-3">
                            <div class="shrink-0">
                                <svg class="h-5 w-5 text-pastel-yellow-600" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.008v.008H12v-.008z" />
                                </svg>
                            </div>
                            <div class="flex-1">
                                <h3 class="text-sm font-bold text-pastel-yellow-800">Profile Incomplete</h3>
                                <div class="mt-1 text-xs text-pastel-yellow-700 mb-2">
                                    <p>You cannot adopt pets until you verify your phone number.</p>
                                </div>
                                <div class="flex gap-4">
                                    <a href="#" class="text-xs font-bold text-pastel-yellow-800 hover:text-pastel-yellow-900 underline">Verify Now</a>
                                    <button class="text-xs font-medium text-pastel-yellow-700 hover:text-pastel-yellow-900">Dismiss</button>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Warning (With Actions)</h4>
                        <p class="text-xs text-gray-500 mb-4">Warna <code>pastel-yellow</code>. Mendukung link atau tombol aksi di dalam alert.</p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-warning')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-yellow-600 hover:border-yellow-300 hover:bg-yellow-50 transition-all">Copy Structure</button>
                        </div>
                    </div>
                </div>

                {{-- Info / Brand --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all">
                    <div class="p-8 bg-white border-b border-gray-100 flex flex-col justify-center h-48">
                        
                        {{-- The Component --}}
                        <div class="rounded-xl bg-pastel-blue-50 p-4 border border-pastel-blue-100 flex gap-3">
                            <div class="shrink-0">
                                <svg class="h-5 w-5 text-pastel-blue-600" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                                </svg>
                            </div>
                            <div>
                                <h3 class="text-sm font-bold text-pastel-blue-800">New Feature</h3>
                                <div class="mt-1 text-xs text-pastel-blue-700">
                                    <p>You can now filter pets by "Good with Kids".</p>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h4 class="font-bold text-gray-900 text-sm mb-1">Info State</h4>
                        <p class="text-xs text-gray-500 mb-4">Gunakan <code>pastel-blue</code> untuk informasi sistem yang netral atau edukasi.</p>
                        <div class="mt-auto">
                            <button onclick="copyCode('code-info')" class="w-full py-2.5 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 transition-all">Copy Structure</button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {{-- 2. ACCENT ALERTS (Modern) --}}
        <section id="accent">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-pink-500 shadow-sm ring-2 ring-white"></span>
                        Accent Alerts
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Gaya modern dengan border kiri tebal (Left Border Accent). Lebih bersih, cocok untuk dashboard.
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {{-- Accent Example --}}
                <div class="bg-white rounded-box border border-gray-200 shadow-sm p-8 space-y-4">
                    
                    {{-- Coral Accent --}}
                    <div class="bg-white border-l-4 border-coral-500 rounded-r-xl shadow-sm ring-1 ring-gray-200 p-4 flex justify-between items-start">
                        <div>
                            <p class="text-sm font-bold text-gray-900">System Maintenance</p>
                            <p class="text-xs text-gray-500 mt-1">Scheduled for tonight at 02:00 AM.</p>
                        </div>
                        <button class="text-gray-400 hover:text-gray-600">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                    </div>

                    {{-- Blue Accent --}}
                    <div class="bg-white border-l-4 border-pastel-blue-500 rounded-r-xl shadow-sm ring-1 ring-gray-200 p-4 flex justify-between items-start">
                        <div>
                            <p class="text-sm font-bold text-gray-900">Donation Received</p>
                            <p class="text-xs text-gray-500 mt-1">Thank you! Rp 50.000 has been added to your wallet.</p>
                        </div>
                    </div>

                </div>

                {{-- Specs --}}
                <div class="flex flex-col justify-center p-8 bg-gray-50 rounded-box border border-gray-200">
                    <h4 class="font-bold text-gray-900 mb-4">Implementation Note</h4>
                    <p class="text-sm text-gray-600 leading-relaxed mb-6">
                        Gunakan kombinasi <code>bg-white</code>, <code>border-l-4</code>, dan <code>ring-1 ring-gray-200</code>. Ini memberikan efek kartu yang bersih dan terpisah dari background, namun tetap memiliki indikator warna yang kuat di sisi kiri.
                    </p>
                    <button onclick="copyCode('code-accent')" class="w-full py-3 border border-gray-200 rounded-field text-xs font-bold text-gray-500 hover:text-coral-600 hover:border-coral-300 bg-white shadow-sm transition-all">
                        Copy Accent Code
                    </button>
                </div>

            </div>
        </section>

        {{-- 3. TOAST NOTIFICATIONS (Interactive) --}}
        <section id="toasts">
            <div class="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                    <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                        <span class="w-3 h-3 rounded-full bg-pastel-orange-500 shadow-sm ring-2 ring-white"></span>
                        Toast Notifications
                    </h3>
                    <p class="text-sm text-gray-500 mt-1">
                        Notifikasi melayang (floating) untuk feedback sementara.
                    </p>
                </div>
            </div>

            <div class="bg-gray-900 rounded-box border border-gray-800 shadow-2xl overflow-hidden relative h-96 flex flex-col" x-data="{ toasts: [] }">
                
                {{-- Mockup UI --}}
                <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(#fff 1px, transparent 1px); background-size: 20px 20px;"></div>
                
                <div class="relative z-10 flex-grow flex items-center justify-center gap-4">
                    <button @click="toasts.push({id: Date.now(), type: 'success', msg: 'Data saved successfully!'}); setTimeout(() => { toasts.shift() }, 3000)" 
                        class="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-full shadow-lg transition-transform active:scale-95 text-xs">
                        Trigger Success
                    </button>
                    <button @click="toasts.push({id: Date.now(), type: 'error', msg: 'Connection lost!'}); setTimeout(() => { toasts.shift() }, 3000)" 
                        class="px-5 py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded-full shadow-lg transition-transform active:scale-95 text-xs">
                        Trigger Error
                    </button>
                </div>

                {{-- TOAST CONTAINER (Bottom Right) --}}
                <div class="absolute bottom-0 right-0 p-6 w-full max-w-sm flex flex-col gap-3 items-end pointer-events-none">
                    <template x-for="toast in toasts" :key="toast.id">
                        <div x-show="true" 
                             x-transition:enter="transition ease-out duration-300"
                             x-transition:enter-start="translate-y-2 opacity-0 scale-95"
                             x-transition:enter-end="translate-y-0 opacity-100 scale-100"
                             x-transition:leave="transition ease-in duration-200"
                             x-transition:leave-start="opacity-100 scale-100"
                             x-transition:leave-end="opacity-0 scale-95"
                             class="pointer-events-auto w-full bg-white rounded-xl shadow-2xl border-l-4 p-4 flex items-start gap-3 ring-1 ring-black/5"
                             :class="toast.type === 'success' ? 'border-emerald-500' : 'border-red-500'">
                            
                            {{-- Icon --}}
                            <div class="shrink-0">
                                <svg x-show="toast.type === 'success'" class="h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <svg x-show="toast.type === 'error'" class="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
                            </div>
                            
                            {{-- Content --}}
                            <div class="flex-1">
                                <p class="text-sm font-bold text-gray-900" x-text="toast.type === 'success' ? 'Success' : 'Error'"></p>
                                <p class="text-xs text-gray-500 mt-0.5" x-text="toast.msg"></p>
                            </div>

                            {{-- Close --}}
                            <button class="text-gray-400 hover:text-gray-600">
                                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                    </template>
                </div>

            </div>

            {{-- Code Snippet --}}
            <div class="mt-6 bg-gray-50 rounded-box border border-gray-200 p-6">
                <div class="flex justify-between items-center mb-2">
                    <span class="text-xs font-bold text-gray-500 uppercase">Alpine.js / Toast Logic</span>
                    <button onclick="copyCode('code-toast')" class="text-xs text-coral-600 font-bold hover:underline">Copy Code</button>
                </div>
                <pre class="font-mono text-[10px] text-gray-500 overflow-x-auto">
&lt;div class="fixed bottom-5 right-5 z-50 flex flex-col gap-2"&gt;
  &lt;!-- Item --&gt;
  &lt;div class="bg-white rounded-xl shadow-xl border-l-4 border-emerald-500 p-4 ring-1 ring-black/5 flex gap-3 animate-fade-in-up"&gt;
     ...
  &lt;/div&gt;
&lt;/div&gt;</pre>
            </div>
        </section>

    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        <textarea id="code-success">
<div class="rounded-xl bg-pastel-lime-50 p-4 border border-pastel-lime-100 flex gap-3">
    <div class="shrink-0 text-pastel-lime-600"></div>
    <div>
        <h3 class="text-sm font-bold text-pastel-lime-800">Title</h3>
        <p class="mt-1 text-xs text-pastel-lime-700">Message body.</p>
    </div>
</div>
        </textarea>

        <textarea id="code-error">
<div class="rounded-xl bg-red-50 p-4 border border-red-100 flex gap-3">
    <div class="shrink-0 text-red-500"></div>
    <div>
        <h3 class="text-sm font-bold text-red-800">Error Title</h3>
        <p class="mt-1 text-xs text-red-700">Error description.</p>
    </div>
</div>
        </textarea>

        <textarea id="code-warning">
<div class="rounded-xl bg-pastel-yellow-50 p-4 border border-pastel-yellow-100 flex gap-3">
    <div class="shrink-0 text-pastel-yellow-600"></div>
    <div class="flex-1">
        <h3 class="text-sm font-bold text-pastel-yellow-800">Warning Title</h3>
        <div class="mt-1 text-xs text-pastel-yellow-700 mb-2">Warning message.</div>
        <div class="flex gap-4">
            <a href="#" class="text-xs font-bold text-pastel-yellow-800 underline">Action</a>
        </div>
    </div>
</div>
        </textarea>

        <textarea id="code-info">
<div class="rounded-xl bg-pastel-blue-50 p-4 border border-pastel-blue-100 flex gap-3">
    <div class="shrink-0 text-pastel-blue-600"></div>
    <div>
        <h3 class="text-sm font-bold text-pastel-blue-800">Info Title</h3>
        <p class="mt-1 text-xs text-pastel-blue-700">Info message.</p>
    </div>
</div>
        </textarea>

        <textarea id="code-accent">
<div class="bg-white border-l-4 border-coral-500 rounded-r-xl shadow-sm ring-1 ring-gray-200 p-4 flex gap-3">
    <div>
        <p class="text-sm font-bold text-gray-900">Title</p>
        <p class="text-xs text-gray-500 mt-1">Message body.</p>
    </div>
</div>
        </textarea>

        <textarea id="code-toast">
<div class="fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-box shadow-2xl border-l-4 border-emerald-500 ring-1 ring-gray-900/5 flex items-center gap-3">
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
                    <p class="text-xs text-gray-500 font-mono mt-1.5">Alert code copied.</p>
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
