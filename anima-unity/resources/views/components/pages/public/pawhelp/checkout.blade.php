<x-guest-layout>
    <div class="min-h-screen bg-[#FFF8F0] pt-32 pb-16 flex items-center justify-center px-6 selection:bg-[#EF476F] selection:text-white">
        <div class="bg-white p-8 sm:p-12 rounded-[2rem] border-[4px] border-[#1A1A2E] shadow-[12px_12px_0px_#1A1A2E] max-w-lg w-full text-center rotate-1 hover:rotate-0 transition-transform">
            
            <div class="text-6xl mb-6">- ̗̀ 🐾 ̖́-</div>
            <h2 class="text-3xl font-black text-[#1A1A2E] uppercase tracking-tighter mb-4">Selesaikan Pembayaran</h2>
            <p class="text-xs font-bold text-gray-500 uppercase tracking-widest mb-8">Data donasi sudah masuk. Klik tombol di bawah untuk memunculkan pop-up Midtrans.</p>

            {{-- TOMBOL TRIGGER MIDTRANS --}}
            <button id="pay-button" class="w-full py-5 bg-[#06D6A0] text-[#1A1A2E] font-black uppercase tracking-widest text-lg rounded-2xl border-[4px] border-[#1A1A2E] shadow-[8px_8px_0px_#1A1A2E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all mb-4">
                Bayar Sekarang 💳
            </button>
            
            <a href="{{ route('campaigns.index') }}" class="block text-[10px] font-black text-[#EF476F] uppercase tracking-widest hover:underline mt-4">
                Batal & Kembali ke Beranda
            </a>
        </div>
    </div>

    {{-- SCRIPT WAJIB MIDTRANS (Ini yang bikin pop-up muncul) --}}
    <script src="https://app.sandbox.midtrans.com/snap/snap.js" data-client-key="{{ config('midtrans.clientKey') }}"></script>
    
    {{-- LOGIKA KLIK TOMBOL --}}
    <script type="text/javascript">
        document.getElementById('pay-button').onclick = function(){
            // SnapToken ini dikirim otomatis dari Controller lu
            window.snap.pay('{{ $snapToken }}', {
                onSuccess: function(result){
                    // Kalau lunas, arahkan ke halaman sukses
                    window.location.href = "{{ route('donation.finished') }}";
                },
                onPending: function(result){
                    alert("Menunggu pembayaranmu!");
                },
                onError: function(result){
                    alert("Pembayaran gagal!");
                },
                onClose: function(){
                    alert('Kamu menutup pop-up sebelum menyelesaikan pembayaran');
                }
            });
        };
    </script>
</x-guest-layout>
