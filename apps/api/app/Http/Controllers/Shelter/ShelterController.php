<?php

namespace App\Http\Controllers\Shelter;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth; 
use App\Domain\Shelter\Models\Shelter;


class ShelterController extends Controller
{
 
    public function index(): View
    {
        // AMBIL HANYA shelter yang statusnya 'approved'
        $shelters = Shelter::where('status', 'approved')
                            ->withCount([
                                // Hitung hanya pets yang status = 'adoptable'
                                'pets as adoptable_pets_count' => function ($query) {
                                    $query->where('status', 'adoptable');
                                }
                            ])
                            ->latest()
                            ->paginate(6);

        return view('components.pages.user.shelters.index', [
            'shelters' => $shelters,
        ]);
    }



         /**
     * Menampilkan formulir untuk mendaftarkan shelter baru.
     */
    public function create(): View
    {
        // Ini hanya mengembalikan file view yang baru saja kita buat
        return view('components.pages.user.shelters.create');
    }
    
         /**
      * Menyimpan shelter baru ke database.
      */
     public function store(Request $request): RedirectResponse
     {
         // 1. VALIDASI DATA
         // Ini adalah "Penjaga Keamanan" Controller.
         // Jika ada yang tidak sesuai, Laravel akan otomatis mengembalikan
         // user ke halaman formulir DAN menampilkan error-nya.
         $validated = $request->validate([
             'name' => 'required|string|max:255',
             'email' => 'required|email|max:255|unique:shelters', // unique:shelters = email ini harus unik di tabel shelters
             'phone_number' => 'required|string|max:50',
             'address' => 'required|string',
             'description' => 'required|string',
             'website' => 'nullable|string|url|max:255', // nullable = boleh kosong, url = harus format URL
         ]);
     
         // 2. SIMPAN DATA (Perintah ke Model)
         // Kita gunakan relasi yang sudah kita buat!
         // Ini adalah cara paling "Eloquent" (elegan)
         // Kita ambil user yang sedang login -> panggil relasi shelter() -> buat data baru.
         // Laravel akan OTOMATIS mengisi `user_id` untuk kita.
         $request->user()->shelter()->create($validated);
     
         // 3. ALIHKAN (REDIRECT) USER
         // Arahkan user kembali ke halaman dashboard ('home')
         // dengan membawa "pesan sukses"
         return redirect(route('home'))->with('status', 'Shelter Anda berhasil didaftarkan!');
     }
     
     
         /**
     * Menampilkan halaman detail untuk satu shelter.
     *
     * @param  \App\Models\Shelter  $shelter
     * @return \Illuminate\View\View
     */
    
      public function show(Shelter $shelter): View
      {
          // --- TAMBAHKAN BLOK VALIDASI INI ---
          // Jika statusnya BUKAN 'approved', gagalkan dengan 404 Not Found
          if ($shelter->status !== 'approved') {
              abort(404);
          }
          // ------------------------------------
          
          // Kode Anda yang sudah ada
          $pets = $shelter->pets()
                    ->latest()
                    ->paginate(6); 
                    
          //$shelter->load('pets'); 
          
          return view('components.pages.user.shelters.show', [
              'shelter' => $shelter,
              'pets' => $pets
          ]);
      }




}
