<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;

use App\Domain\Shared\Models\Pet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use App\Models\AdoptionApplication;


class PetController extends Controller
{
    /**
     * Display a listing of the resource.
     * Menampilkan daftar hewan peliharaan milik user yang login.
     */
    public function index()
    {
        $user = Auth::user();
        $pets = $user->pets()->orderBy('name')->get();
        return view('components.pages.user.pets.index', ['pets' => $pets]);
    }

    /**
     * Show the form for creating a new resource.
     * Menampilkan form untuk menambah hewan peliharaan baru.
     */
    public function create()
    {
        return view('components.pages.user.pets.create');
    }

    /**
     * Store a newly created resource in storage.
     * Menyimpan data hewan peliharaan baru ke database.
     */
    public function store(Request $request)
    {
        // Validasi Data
        $validatedData = $request->validate([
            'name'          => ['required', 'string', 'max:255'],
            'species'       => ['required', 'string', 'max:100'],
            'breed'         => ['nullable', 'string', 'max:100'],
            'date_of_birth' => ['nullable', 'date'],
            'gender'        => ['required', 'string', 'in:male,female'],
            'color'         => ['nullable', 'string', 'max:50'],
            'distinctive_features' => ['nullable', 'string'],
            'microchip_id'  => ['nullable', 'string', 'max:255'],
            'photo'         => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],
        ]);

        $photoPath = null;
        if ($request->hasFile('photo')) {
            $photoPath = $request->file('photo')->store('pet-photos', 'public');
            // Opsional: Kompresi
        }

        $dataToCreate = $validatedData;
        $dataToCreate['user_id'] = Auth::id();
        $dataToCreate['photo_path'] = $photoPath;

        Pet::create($dataToCreate);

        return redirect()->route('pets.index')
                         ->with('success', 'Data peliharaan baru (' . $validatedData['name'] . ') berhasil ditambahkan!');
    }

    /**
     * Display the specified resource.
     * (Kita skip implementasi halaman detail hewan tunggal untuk saat ini)
     */
    public function show(Pet $pet)
    {
        // Jika dibutuhkan nanti, tambahkan otorisasi dan return view('components.pages.user.pets.show', compact('pet'));
        abort(404); // Untuk sekarang, anggap halaman ini tidak ada
    }

    /**
     * Show the form for editing the specified resource.
     * Menampilkan form untuk mengedit data hewan peliharaan.
     */
    public function edit(Pet $pet)
    {
        // Otorisasi: Pastikan user hanya bisa edit peliharaannya sendiri
        if (Auth::id() !== $pet->user_id) {
            abort(403);
        }

        return view('components.pages.user.pets.edit', ['pet' => $pet]);
    }

    /**
     * Update the specified resource in storage.
     * Menyimpan perubahan data hewan peliharaan ke database.
     */
    public function update(Request $request, Pet $pet)
    {
        // Otorisasi: Pastikan user hanya bisa update peliharaannya sendiri
        if (Auth::id() !== $pet->user_id) {
            abort(403);
        }

        // Validasi Data
        $validatedData = $request->validate([
            'name'          => ['required', 'string', 'max:255'],
            'species'       => ['required', 'string', 'max:100'],
            'breed'         => ['nullable', 'string', 'max:100'],
            'date_of_birth' => ['nullable', 'date'],
            'gender'        => ['required', 'string', 'in:male,female'],
            'color'         => ['nullable', 'string', 'max:50'],
            'distinctive_features' => ['nullable', 'string'],
            'microchip_id'  => ['nullable', 'string', 'max:255'],
            'photo'         => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],
        ]);

        $photoPath = $pet->photo_path; // Ambil path foto lama

        // Proses Upload Foto Baru (jika ada)
        if ($request->hasFile('photo')) {
            // Hapus foto LAMA jika ada
            if ($pet->photo_path) {
                Storage::disk('public')->delete($pet->photo_path);
            }
            // Simpan foto BARU
            $photoPath = $request->file('photo')->store('pet-photos', 'public');
            // Opsional: Kompresi foto baru
        }

        // Update Data di Database
        $pet->update([
            'name'          => $validatedData['name'],
            'species'       => $validatedData['species'],
            'breed'         => $validatedData['breed'],
            'date_of_birth' => $validatedData['date_of_birth'],
            'gender'        => $validatedData['gender'],
            'color'         => $validatedData['color'],
            'distinctive_features' => $validatedData['distinctive_features'],
            'microchip_id'  => $validatedData['microchip_id'],
            'photo_path'    => $photoPath, // Simpan path foto (lama atau baru)
        ]);

        // Redirect ke Halaman Daftar Peliharaan dengan Pesan Sukses
        return redirect()->route('pets.index')
                         ->with('success', 'Data peliharaan (' . $pet->name . ') berhasil diperbarui!');
    }

    /**
     * Remove the specified resource from storage.
     * Menghapus data hewan peliharaan dari database dan storage.
     */
    public function destroy(Pet $pet)
    {
        // Otorisasi: Pastikan user hanya bisa hapus peliharaannya sendiri
        if (Auth::id() !== $pet->user_id) {
            abort(403);
        }

        // Hapus File Foto (jika ada) dari Storage
        if ($pet->photo_path) {
            Storage::disk('public')->delete($pet->photo_path);
        }

        // Hapus Data Hewan dari Database
        $pet->delete();

        // Redirect ke Halaman Daftar Peliharaan dengan Pesan Sukses
        return redirect()->route('pets.index')
                         ->with('success', 'Data peliharaan (' . $pet->name . ') telah dihapus.');
    }
    
    /**
     * Display the public digital ID card for the specified pet.
     * Menampilkan halaman ID Card Digital publik untuk hewan tertentu.
     * Route: GET /pet-id/{pet:id}
     */
    public function showIdCard(Pet $pet) // <-- $pet otomatis diisi oleh Route Model Binding
    {
        // Tidak perlu otorisasi di sini karena ini halaman publik.
        // Tapi kita perlu memastikan data pemilik (owner) ikut ter-load
        // untuk ditampilkan di ID Card (ini namanya Eager Loading).
        $pet->load('owner'); 

        // Nanti kita akan generate QR Code di sini juga.
        
        // Kirim data $pet (yang sudah ada info owner-nya) ke view
        // View 'pets.id_card' akan kita buat selanjutnya.
        return view('components.pages.user.pets.id_card', ['pet' => $pet]);
    }
    
        /**
     * Menampilkan halaman detail publik untuk satu hewan.
     * (Untuk adopsi)
     *
     * @param  \App\Models\Pet  $pet
     * @return \Illuminate\View\View
     */
    public function showPublic(Pet $pet): View
    {
        // Pastikan kita juga memuat data shelter-nya
        $pet->load('shelter'); 

        // Kita buat view baru agar tidak tercampur
        return view('components.pages.user.pets.show_public', [
            'pet' => $pet
        ]);
    }
    
    
        /**
     * Memproses adopsi hewan oleh user yang sedang login.
     */
    public function adopt(Request $request, Pet $pet): RedirectResponse
    {
        // 1. Dapatkan user yang sedang login
        $user = Auth::user();
    
        // 2. Validasi Keamanan (Kita gunakan validasi lama Anda, ini sudah bagus)
        if ($pet->status !== 'adoptable' || $pet->shelter_id === null) {
            return redirect()->back()->with('error', 'Hewan ini sudah tidak tersedia untuk adopsi.');
        }
        if ($user->shelter && $user->shelter->id === $pet->shelter_id) {
            return redirect()->back()->with('error', 'Anda tidak bisa mengadopsi hewan dari shelter Anda sendiri.');
        }
    
        // 3. Validasi BARU: Cek apakah user sudah pernah apply
        $existingApplication = AdoptionApplication::where('user_id', $user->id)
                                ->where('pet_id', $pet->id)
                                ->whereIn('status', ['pending', 'approved'])
                                ->exists();
        if ($existingApplication) {
            return redirect()->back()->with('error', 'Anda sudah mengajukan adopsi untuk hewan ini.');
        }
    
        // 4. Validasi BARU: Ambil 'message' dari form
        $validated = $request->validate([
            'message' => 'required|string|min:20|max:1000',
        ]);
    
        // 5. LOGIKA INTI BARU: Buat Aplikasi Adopsi
        AdoptionApplication::create([
            'user_id' => $user->id,
            'pet_id' => $pet->id,
            'shelter_id' => $pet->shelter_id, // Ambil shelter_id dari hewan
            'message' => $validated['message'],
            'status' => 'pending', // Status awal
        ]);
    
        // 6. Redirect ke halaman "Aplikasi Saya" (akan kita buat di Fase 3)
        return redirect()->route('my-adoptions.index') 
                         ->with('success', 'Aplikasi adopsi Anda untuk ' . $pet->name . ' telah terkirim!');
    }


    
}