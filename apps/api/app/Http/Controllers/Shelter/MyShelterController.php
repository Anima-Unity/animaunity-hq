<?php

namespace App\Http\Controllers\Shelter;
use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;

class MyShelterController extends Controller
{
    /**
     * Menampilkan dashboard manajemen shelter milik user.
     */
    public function index(): View|RedirectResponse
    {
        // 1. Ambil shelter milik user yang sedang login
        $shelter = Auth::user()->shelter;

        // 2. Cek Otorisasi: Apakah user ini punya shelter?
        if (!$shelter) {
            // Jika tidak punya, paksa dia ke halaman pendaftaran
            return redirect(route('shelter.create'))
                ->with('info', 'Anda harus mendaftarkan shelter terlebih dahulu untuk mengakses halaman ini.');
        }

        // 3. Jika punya, ambil data shelter beserta hewan-hewannya
        // (Kita load relasi 'pets' agar efisien)
        $shelter->load('pets');

        // 4. Tampilkan halaman view dashboard
        return view('components.pages.user.my_shelter.index', [
            'shelter' => $shelter
        ]);
    }
    
    /**
     * Menampilkan formulir untuk mengedit shelter.
     */
    public function edit(): View|RedirectResponse
    {
        $shelter = Auth::user()->shelter;

        // Cek lagi, jaga-jaga jika user belum punya shelter
        if (!$shelter) {
            return redirect(route('shelter.create'));
        }

        // Tampilkan view form edit, kirim data shelter
        return view('components.pages.user.my_shelter.edit', [
            'shelter' => $shelter
        ]);
    }


    /**
     * Memperbarui data shelter di database.
     */
    public function update(Request $request): RedirectResponse
    {
        $shelter = Auth::user()->shelter;

        // Cek lagi
        if (!$shelter) {
            return redirect(route('shelter.create'));
        }

        // 1. VALIDASI DATA
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'address' => 'required|string|max:255',
            'phone_number' => 'required|string|max:20',
            // Pastikan email unik, TAPI abaikan email shelter ini sendiri
            'email' => [
                'required', 
                'email', 
                Rule::unique('shelters')->ignore($shelter->id)
            ],
            'website' => 'nullable|url',
        ]);

        // 2. SIMPAN DATA
        // (Kita HANYA update, karena status diurus Admin)
        $shelter->update($validated);

        // 3. REDIRECT KEMBALI
        return redirect(route('my-shelter.index'))
               ->with('status', 'Informasi shelter berhasil diperbarui.');
    }
    
}
