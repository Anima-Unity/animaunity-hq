{{-- TESTIMONIALS SECTION --}}
<section id="testimonials" class="space-y-8 scroll-mt-24">
    
    {{-- HEADER --}}
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
            <h3 class="flex items-center gap-2 text-lg font-bold text-gray-900">
                <span class="w-8 h-8 rounded-lg bg-coral-50 text-coral-600 flex items-center justify-center border border-coral-100 shadow-sm">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
                </span>
                Testimonials
            </h3>
            <p class="text-sm text-gray-500 mt-1">
                Komponen Social Proof: Review, Quote, dan Statistik kepercayaan.
            </p>
        </div>
        <code class="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">components.testimonials</code>
    </div>

    {{-- 1. ANATOMY (FULL WIDTH) --}}
    <div class="bg-white rounded-box border border-gray-200 shadow-sm overflow-hidden">
        
        {{-- Preview Area --}}
        <div class="bg-gray-50 border-b border-gray-100 p-8 md:p-12 flex justify-center">
            
            {{-- COMPONENT --}}
            <div class="relative w-full max-w-lg bg-white rounded-xl shadow-lg ring-1 ring-gray-900/5 p-8">
                
                {{-- Decorative Quote --}}
                <div class="absolute top-6 left-6 text-coral-100">
                    <svg class="w-12 h-12 transform -scale-x-100" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" /></svg>
                </div>

                {{-- Rating --}}
                <div class="flex gap-1 mb-4 relative z-10 text-yellow-400">
                    @for($i=0; $i<5; $i++) <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg> @endfor
                </div>

                {{-- Body --}}
                <p class="text-gray-700 text-lg leading-relaxed relative z-10 mb-6 font-medium">
                    "Adopting Mochi was the best decision. The verification process was smooth, and the shelter staff were incredibly helpful."
                </p>

                {{-- Footer --}}
                <div class="flex items-center gap-3 pt-6 border-t border-gray-100">
                    <img src="https://placecats.com/millie/200/200" class="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm">
                    <div>
                        <h4 class="font-bold text-gray-900 text-sm">Sarah Jenkins</h4>
                        <p class="text-xs text-gray-500">Adopted 2 months ago</p>
                    </div>
                    <div class="ml-auto">
                        <span class="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">
                            Verified
                        </span>
                    </div>
                </div>

                {{-- Labels (Anatomy) --}}
                <div class="absolute -right-4 top-8 translate-x-full hidden lg:flex items-center gap-2">
                    <div class="w-8 h-px bg-coral-300"></div>
                    <span class="text-[10px] font-bold text-coral-600 bg-coral-50 px-2 py-1 rounded">Rating</span>
                </div>
            </div>

        </div>

        {{-- Specs --}}
        <div class="p-6 bg-white flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
                <h4 class="font-bold text-gray-900 text-lg">Card Anatomy</h4>
                <p class="text-xs text-gray-500 mt-1">
                    Elemen wajib: Bintang Rating, Teks Kutipan, dan Identitas Pengguna (Avatar + Nama).
                </p>
            </div>
            <div class="flex gap-2">
                 <button onclick="copyCode('code-testimonial-card')" class="text-xs font-bold text-coral-600 hover:underline px-2 py-1 bg-coral-50 rounded">Copy Code</button>
            </div>
        </div>
    </div>

    {{-- 2. VARIANTS GRID --}}
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {{-- Variant 1: Simple --}}
        <div class="bg-white p-6 rounded-box border border-gray-200 shadow-sm flex flex-col h-full hover:border-coral-200 transition-colors">
            <div class="flex text-yellow-400 mb-4 gap-0.5">
                @for($i=0; $i<5; $i++) <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg> @endfor
            </div>
            <p class="text-sm text-gray-600 mb-6 flex-1">"Simple and effective platform. Found my cat quickly!"</p>
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">JD</div>
                <div class="text-xs">
                    <span class="block font-bold text-gray-900">John Doe</span>
                    <span class="text-gray-400">Adopter</span>
                </div>
            </div>
        </div>

        {{-- Variant 2: Featured (Brand) --}}
        <div class="bg-coral-500 p-6 rounded-box shadow-lg shadow-coral-500/20 h-full flex flex-col relative overflow-hidden text-center justify-center group">
            <svg class="absolute top-0 right-0 w-32 h-32 text-coral-600 opacity-20 transform translate-x-8 -translate-y-8" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" /></svg>
            <p class="text-white text-lg font-bold leading-relaxed mb-6 relative z-10">
                "Anima Unity has revolutionized how we manage our shelter data."
            </p>
            <div class="flex flex-col items-center relative z-10">
                <img src="https://placecats.com/g/200/200" class="w-10 h-10 rounded-full border-2 border-white mb-2">
                <span class="font-bold text-white text-sm">Dr. Fauzi</span>
                <span class="text-coral-100 text-xs">Head Vet</span>
            </div>
        </div>

        {{-- Variant 3: Statistic --}}
        <div class="bg-white p-6 rounded-box border border-gray-200 shadow-sm hover:shadow-md transition-all h-full flex flex-col justify-center text-center">
            <div class="w-12 h-12 rounded-full bg-pastel-green-50 text-pastel-green-600 flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/></svg>
            </div>
            <span class="text-4xl font-extrabold text-gray-900 mb-1">4.9/5</span>
            <p class="text-xs text-gray-500 font-bold uppercase tracking-wide">Average Rating</p>
            <p class="text-xs text-gray-400 mt-2">Based on 1,200+ reviews</p>
        </div>

    </div>

    {{-- 3. MASONRY LAYOUT --}}
    <div class="bg-gray-50 p-8 rounded-box border border-gray-200">
        <div class="flex items-center justify-between mb-6">
            <h4 class="text-sm font-bold text-gray-900">Masonry Grid Layout</h4>
            <code class="text-[10px] bg-white px-2 py-1 rounded border border-gray-200 text-gray-500">columns-1 md:columns-3</code>
        </div>
        
        <div class="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {{-- Item 1 --}}
            <div class="break-inside-avoid bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-sm text-gray-600 mb-4">"Great platform!"</p>
                <div class="flex items-center gap-2 text-xs font-bold text-gray-900">
                    <div class="w-6 h-6 bg-gray-200 rounded-full"></div> User A
                </div>
            </div>
            {{-- Item 2 (Taller) --}}
            <div class="break-inside-avoid bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-sm text-gray-600 mb-4">"I was skeptical at first, but the community here is so supportive. The verification tools are top-notch and ensure safety."</p>
                <div class="flex items-center gap-2 text-xs font-bold text-gray-900">
                    <div class="w-6 h-6 bg-gray-200 rounded-full"></div> User B
                </div>
            </div>
            {{-- Item 3 --}}
            <div class="break-inside-avoid bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-sm text-gray-600 mb-4">"Found my dream pet."</p>
                <div class="flex items-center gap-2 text-xs font-bold text-gray-900">
                    <div class="w-6 h-6 bg-gray-200 rounded-full"></div> User C
                </div>
            </div>
             {{-- Item 4 --}}
             <div class="break-inside-avoid bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-sm text-gray-600 mb-4">"Highly recommended for all shelters."</p>
                <div class="flex items-center gap-2 text-xs font-bold text-gray-900">
                    <div class="w-6 h-6 bg-gray-200 rounded-full"></div> User D
                </div>
            </div>
        </div>
    </div>

    {{-- HIDDEN CODE STORAGE --}}
    <div style="display: none;">
        {{-- Card Code --}}
        <textarea id="code-testimonial-card">
<div class="bg-white p-8 rounded-xl shadow-lg ring-1 ring-gray-900/5">
    <div class="flex gap-1 text-yellow-400 mb-4">
        </div>
    <p class="text-gray-700 text-lg mb-6">"Quote..."</p>
    <div class="flex items-center gap-3 border-t pt-6">
        <img src="..." class="w-10 h-10 rounded-full">
        <div>
            <h4 class="font-bold text-sm">Name</h4>
            <p class="text-xs text-gray-500">Role</p>
        </div>
    </div>
</div>
        </textarea>
    </div>

</section>

{{-- REUSED TOAST SCRIPT --}}
<script>
    function copyCode(elementId) {
        const text = document.getElementById(elementId).value;
        navigator.clipboard.writeText(text).then(function() {
            const toast = document.createElement('div');
            toast.className = 'fixed bottom-8 right-8 bg-white text-gray-900 px-5 py-4 rounded-box shadow-2xl transform transition-all duration-300 translate-y-20 z-50 flex items-center gap-4 border-l-4 border-gray-100 ring-1 ring-gray-900/5';
            toast.style.borderLeftColor = '#FF6F61';
            toast.innerHTML = `<div class="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-white bg-coral-500"><svg class="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg></div><div><p class="font-bold text-[13px] leading-tight text-gray-900 uppercase tracking-wider">Copied!</p><p class="text-xs text-gray-500 font-mono mt-1.5">Code snippet copied</p></div>`;
            document.body.appendChild(toast);
            requestAnimationFrame(() => toast.classList.remove('translate-y-20'));
            setTimeout(() => { toast.classList.add('translate-y-20', 'opacity-0'); setTimeout(() => toast.remove(), 500); }, 2000);
        });
    }
</script>
