<?php

namespace App\Http\Controllers\Shelter;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\View\View;
use Illuminate\Support\Facades\Auth; // <-- Untuk cek user login
use App\Domain\Shared\Models\Pet; // <-- Kita akan membuat data Pet

class ShelterPetController extends Controller
{
    /**
     * Menampilkan formulir untuk menambah hewan adopsi baru.
     */
    public function create(): View|RedirectResponse
    {
        // --- INI ADALAH OTORISASI (Authorization) ---
        // Kita cek, apakah user yang login ini punya shelter?
        $shelter = Auth::user()->shelter;

        if (!$shelter) {
            // Jika user tidak punya shelter, tendang dia
            // Arahkan kembali ke dashboard dengan pesan error
            return redirect(route('home'))->with('error', 'Anda harus terdaftar sebagai shelter untuk menambah hewan adopsi.');
        }

        // Jika punya shelter, tampilkan formulir
        return view('components.pages.user.shelter_pets.create');
    }



           /**
     * Menyimpan hewan adopsi baru ke database.
     */
    public function store(Request $request): RedirectResponse
    {
        // 1. OTORISASI: Cek apakah dia punya shelter
        $shelter = Auth::user()->shelter;
        if (!$shelter) {
            return redirect(route('home'))->with('error', 'Aksi tidak diizinkan.');
        }

        // 2. VALIDASI DATA (LENGKAP)
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'species' => 'required|string|max:100',
            'breed' => 'nullable|string|max:100',
            'date_of_birth' => 'nullable|date',
            'color' => 'nullable|string|max:100',
            'gender' => 'required|in:male,female,unknown', // Sesuai migrasi Anda
            'distinctive_features' => 'nullable|string',
            'microchip_id' => 'nullable|string|max:255|unique:pets,microchip_id', // Pastikan unik
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048', // Validasi foto
        ]);

        // 3. SIAPKAN DATA UNTUK DISIMPAN
        // Kita ambil semua data yang tervalidasi
        $petData = $validated;

        // 4. PROSES UPLOAD FOTO (JIKA ADA)
        if ($request->hasFile('photo')) {
            // Simpan file di 'storage/app/public/pet_photos'
            // 'pet_photos' akan jadi nama folder
            $path = $request->file('photo')->store('pet_photos', 'public');
            
            // Simpan path-nya ke data kita
            $petData['photo_path'] = $path;
        }
        
        // 5. TAMBAHKAN DATA KHUSUS SHELTER
        $petData['shelter_id'] = $shelter->id;
        $petData['status'] = 'adoptable';
        $petData['user_id'] = null; // Ini sudah aman (nullable)

        // 6. SIMPAN DATA
        Pet::create($petData);

        // 7. ALIHKAN (REDIRECT) USER
        return redirect(route('my-shelter.index'))->with('status', 'Hewan adopsi baru berhasil ditambahkan!');
    }
    
    
    /**
     * Menampilkan formulir untuk mengedit data hewan.
     */
    public function edit(Pet $pet): View|RedirectResponse
    {
        // 1. OTORISASI: Pastikan user punya shelter
        $shelter = Auth::user()->shelter;
        if (!$shelter) {
            return redirect(route('home'))->with('error', 'Aksi tidak diizinkan.');
        }

        // 2. OTORISASI KEDUA: Pastikan hewan ini milik shelter user
        if ($pet->shelter_id !== $shelter->id) {
            // Jika tidak, tendang dia
            return redirect(route('my-shelter.index'))->with('error', 'Anda tidak berhak mengedit hewan ini.');
        }

        // 3. Tampilkan View
        return view('components.pages.user.shelter_pets.edit', [
            'pet' => $pet
        ]);
    }


    /**
     * Memperbarui data hewan di database.
     */
    public function update(Request $request, Pet $pet): RedirectResponse
    {
        // 1. OTORISASI: Pastikan user punya shelter
        $shelter = Auth::user()->shelter;
        if (!$shelter) {
            return redirect(route('home'))->with('error', 'Aksi tidak diizinkan.');
        }

        // 2. OTORISASI KEDUA: Pastikan hewan ini milik shelter user
        if ($pet->shelter_id !== $shelter->id) {
            return redirect(route('my-shelter.index'))->with('error', 'Aksi tidak diizinkan.');
        }

        // 3. VALIDASI DATA (Sama seperti store)
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'species' => 'required|string|max:100',
            'breed' => 'nullable|string|max:100',
            'date_of_birth' => 'nullable|date',
            'gender' => 'required|in:male,female,unknown',
        ]);
        
        // 4. SIMPAN PERUBAHAN
        $pet->update($validated);

        // 5. REDIRECT KEMBALI
        return redirect(route('my-shelter.index'))
               ->with('status', 'Data hewan (' . $pet->name . ') berhasil diperbarui.');
    }
    
    public function destroy(Pet $pet): RedirectResponse
    {
        // 1. OTORISASI: Pastikan user punya shelter
        $shelter = Auth::user()->shelter;
        if (!$shelter) {
            return redirect(route('home'))->with('error', 'Aksi tidak diizinkan.');
        }

        // 2. OTORISASI KEDUA: Pastikan hewan ini milik shelter user
        if ($pet->shelter_id !== $shelter->id) {
            return redirect(route('my-shelter.index'))->with('error', 'Aksi tidak diizinkan.');
        }

        // 3. AMBIL NAMA (untuk pesan sukses)
        $petName = $pet->name;

        // 4. HAPUS DATA
        $pet->delete();

        // 5. REDIRECT KEMBALI
        return redirect(route('my-shelter.index'))
               ->with('status', 'Data hewan (' . $petName . ') berhasil dihapus.');
    }

}
