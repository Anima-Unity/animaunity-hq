<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;

use App\Domain\Report\Models\Report; // <-- PENTING
use Illuminate\Http\Request; // <-- PENTING
use Illuminate\Support\Facades\Auth; // <-- TAMBAHKAN INI di bagian 'use' paling atas
use Illuminate\Support\Facades\Storage; // Untuk mengakses file storage
use Intervention\Image\ImageManager; // Core dari Intervention
use Intervention\Image\Drivers\Gd\Driver; // Driver yang kita gunakan (GD)
use App\Notifications\ReportStatusUpdated;

class ReportController extends Controller
{
    /**
     * Menampilkan dashboard admin (daftar semua laporan).
     * Terhubung ke: GET /dashboard
     */
    public function index()
{
    // 1. Ambil data laporan dari database
    // Kita urutkan berdasarkan yang terbaru (latest)
    // 'paginate(10)' adalah best practice untuk "scalable".
    // Ini akan membatasi 10 laporan per halaman.
    $reports = Report::latest()->paginate(10);

    // 2. Kirim data $reports ke view 'dashboard'
    return view('components.pages.admin.reports.index', [
        'reports' => $reports
    ]);
}


    /**
     * Menampilkan form laporan publik.
     * Terhubung ke: GET /lapor
     */
    public function create()
    {
        return view('components.pages.public.reports.create');
    }


    /**
     * Menyimpan laporan baru dari form publik ke database.
     * Terhubung ke: POST /lapor
     */
// ...
// (use Intervention, Storage, dll)

public function store(Request $request)
{
    // 1. VALIDASI DATA DASAR
    // Kita ubah validasi 'name' & 'contact' menjadi 'nullable'
    // karena akan kita isi otomatis jika user login.
    $validatedData = $request->validate([
        'location_address' => 'required|string',
        'description'      => 'required|string',
        'photo'            => 'nullable|image|mimes:jpeg,png,jpg|max:10240',
        'latitude'         => 'nullable|numeric|between:-90,90',
        'longitude'        => 'nullable|numeric|between:-180,180',
        'reporter_name'    => 'nullable|string|max:255',
        'reporter_contact' => 'nullable|string|max:100',
    ]);

    // Siapkan data untuk disimpan
    $dataToCreate = $validatedData;
    $photoPath = null;

    // 2. LOGIKA UPLOAD FOTO (tidak berubah)
    if ($request->hasFile('photo')) {
        $photoPath = $request->file('photo')->store('photos', 'public');

        // --- LOGIKA KOMPRESI ANDA ---
        try {
            $manager = new \Intervention\Image\ImageManager(new \Intervention\Image\Drivers\Gd\Driver());
            $image = $manager->read(\Illuminate\Support\Facades\Storage::disk('public')->path($photoPath));
            $image->scaleDown(width: 1200);
            $image->save(quality: 80);
        } catch (\Exception $e) {
            // Biarkan jika gagal
        }
        // --------------------------
    }
    $dataToCreate['photo_path'] = $photoPath;


    // 3. LOGIKA "PINTAR" (BARU)
    if (Auth::check()) {
        // ----- ALUR USER LOGIN -----
        $user = Auth::user();
        $dataToCreate['reporter_name'] = $user->name;
        $dataToCreate['reporter_contact'] = $user->email; // Kita pakai email sebagai kontak default
        $dataToCreate['reported_by_user_id'] = $user->id; // Ini "Jembatan"-nya!
    } else {
        // ----- ALUR TAMU (GUEST) -----
        // Kita harus validasi ulang bahwa tamu WAJIB isi nama/kontak
        $request->validate([
            'reporter_name' => 'required|string|max:255',
            'reporter_contact' => 'required|string|max:100',
        ]);
        // (Data sudah ada di $validatedData, tidak perlu diisi ulang)
    }

    // 4. SIMPAN KE DATABASE
    // Tangkap model report yang baru dibuat
    $newReport = Report::create($dataToCreate);

    // 5. REDIRECT
    // Arahkan ke rute 'report.success' DAN kirimkan parameter 'report' berisi ID
    return redirect()->route('report.success', ['report' => $newReport->id]); 
    
}



    /**
     * Menampilkan detail satu laporan spesifik (untuk admin).
     * Terhubung ke: GET /reports/{report}
     */
    public function show(Report $report)
    {
        return view('components.pages.admin.reports.edit', compact('report'));
    }

    /**
     * Menampilkan form untuk mengedit laporan (untuk admin).
     * Terhubung ke: GET /reports/{report}/edit
     */
    public function edit(Report $report)
{
    // Kita gunakan Route Model Binding, jadi $report sudah otomatis terisi
    return view('components.pages.public.reports.edit', [
        'report' => $report
    ]);
}


    /**
     * Menyimpan perubahan (update) dari form edit (untuk admin).
     * Terhubung ke: PUT /reports/{report}
     */

// ... (di dalam class)

public function update(Request $request, Report $report)
{
    // 1. VALIDASI (Sisi Admin juga perlu validasi)
    $validatedData = $request->validate([
        'status' => 'required|string|in:new,processing,completed', // Hanya boleh 3 nilai ini
        'handle_report' => 'nullable|boolean', // Menerima '1' atau 'null'
    ]);

    // 2. LOGIKA UPDATE
    $report->status = $validatedData['status'];

    // Cek apakah checkbox "Tangani Laporan Ini" di-checklist
    if (isset($validatedData['handle_report']) && $validatedData['handle_report'] == 1) {
        // Jika di-checklist, tetapkan ID user yang sedang login
        $report->handled_by_user_id = Auth::id();
    } else {
        // Jika tidak di-checklist, kosongkan (misal: "melepas" laporan)
        $report->handled_by_user_id = null;
    }

    // 3. SIMPAN PERUBAHAN
    $report->save();
    
    // --- INI ADALAH LOGIKA NOTIFIKASI BARU ---

    // Cek 3 Hal:
    // 1. Apakah laporan ini memiliki 'reporter' (akun user)?
    // 2. Apakah statusnya berubah? (kita tidak mau kirim email jika admin hanya ganti nama)
    // 3. Apakah user yang update BUKAN si pelapor sendiri (untuk masa depan)

    if ($report->reporter && $report->wasChanged('status')) {
        // Kirim notifikasi "ReportStatusUpdated" ke user yang melapor
        $report->reporter->notify(new ReportStatusUpdated($report));
    }

    // 4. REDIRECT
    // Kembali ke halaman dashboard dengan pesan sukses
    return redirect()->route('reports.index')
                     ->with('success', 'Laporan ID ' . $report->id . ' berhasil diperbarui.');
}


    /**
     * Menghapus laporan (untuk admin).
     * Terhubung ke: DELETE /reports/{report}
     */
    public function destroy(Report $report)
{
    // HATI-HATI: Ini akan menghapus data dari DB.
    // Kita juga harus menghapus foto dari storage agar server tidak penuh sampah.
    
    // 1. Hapus file foto (jika ada)
    if ($report->photo_path) {
        // Hapus file dari 'storage/app/public/'
        // Kita butuh 'use Illuminate\Support\Facades\Storage;'
        // Tapi untuk simpelnya, kita bisa pakai helper Storage::
        \Illuminate\Support\Facades\Storage::disk('public')->delete($report->photo_path);
    }
    
    // 2. Hapus data laporan dari database
    $report->delete();
    
    // 3. REDIRECT
    return redirect()->route('admin.reports.index')
                     ->with('success', 'Laporan ID ' . $report->id . ' telah dihapus permanen.');
}

}
