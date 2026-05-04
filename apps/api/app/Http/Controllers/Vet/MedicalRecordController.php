<?php

namespace App\Http\Controllers\Vet;

use App\Http\Controllers\Controller;


use App\Domain\Shared\Models\Pet;
use App\Domain\Vet\Models\MedicalRecord;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class MedicalRecordController extends Controller
{
    // Jenis Catatan Medis yang Diizinkan (bisa dipindah ke config atau model nanti)
    protected $allowedRecordTypes = [
        'Vaksinasi', 
        'Pemeriksaan Rutin', 
        'Operasi', 
        'Obat', 
        'Alergi', 
        'Lainnya',
        // Tambahkan jenis lain jika perlu
    ];
    
    /**
     * Helper otorisasi manual.
     */
    private function authorizeAccess(MedicalRecord $medicalRecord): void
    {
        $petId = $medicalRecord->pet_id;
        if (!$petId) { abort(403); }
        $pet = Pet::find($petId);
        if (!$pet || Auth::id() !== $pet->user_id) { abort(403, 'Akses ditolak.'); }
    }

    /**
     * Display a listing of the resource for a specific pet.
     * Menampilkan daftar catatan medis untuk hewan tertentu.
     * Route: GET /pets/{pet}/records
     */
    public function index(Pet $pet)
    {
        // Otorisasi: Pastikan user hanya bisa lihat catatan medis hewan miliknya
        if (Auth::id() !== $pet->user_id) {
            abort(403);
        }

        // Ambil catatan medis milik $pet (sudah diurutkan dari model)
        $records = $pet->medicalRecords()->paginate(15); // Gunakan paginate di sini

        // Kirim data ke view (yang akan kita buat nanti)
        return view('components.pages.user.pets.medical_records.index', [
            'pet' => $pet,
            'records' => $records
        ]);
    }

    /**
     * Show the form for creating a new resource for a specific pet.
     * Menampilkan form tambah catatan medis baru.
     * Route: GET /pets/{pet}/records/create
     */
    public function create(Pet $pet)
    {
         // Otorisasi
        if (Auth::id() !== $pet->user_id) {
            abort(403, 'Akses ditolak.');
        }

        // Kirim data $pet (untuk info) dan jenis catatan ke view
        return view('components.pages.user.pets.medical_records.create', [
            'pet' => $pet,
            'recordTypes' => $this->allowedRecordTypes
        ]);
    }

    /**
     * Store a newly created resource in storage for a specific pet.
     * Menyimpan catatan medis baru ke database.
     * Route: POST /pets/{pet}/records
     */
    public function store(Request $request, Pet $pet)
    {
        // Otorisasi
        if (Auth::id() !== $pet->user_id) {
            abort(403, 'Akses ditolak.');
        }

        // Validasi Data
        $validatedData = $request->validate([
            'record_date' => ['required', 'date'],
            'type'        => ['required', 'string', Rule::in($this->allowedRecordTypes)], // Pastikan jenis valid
            'notes'       => ['nullable', 'string'],
            'vet_name'    => ['nullable', 'string', 'max:255'],
            'attachment'  => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'], // Maks 5MB untuk lampiran
        ]);

        $attachmentPath = null;

        // Proses Upload Lampiran (jika ada)
        if ($request->hasFile('attachment')) {
            // Simpan ke storage/app/public/pet-attachments/{pet_id}/
            $attachmentPath = $request->file('attachment')->store('pet-attachments/' . $pet->id, 'public');
        }

        // Siapkan data untuk disimpan
        $dataToCreate = $validatedData;
        $dataToCreate['pet_id'] = $pet->id; // Tautkan ke Pet
        $dataToCreate['attachment_path'] = $attachmentPath;

        // Simpan ke Database
        MedicalRecord::create($dataToCreate);

        // Redirect ke halaman daftar catatan medis dengan pesan sukses
        return redirect()->route('pets.records.index', $pet->id)
                         ->with('success', 'Catatan medis baru berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     * (Kita skip implementasi detail tunggal untuk saat ini)
     * Route: GET /records/{medicalRecord} (karena shallow)
     */
    public function show(MedicalRecord $medicalRecord) // Parameter $pet tidak ada karena shallow()
    {
        // Otorisasi tetap diperlukan (melalui relasi)
        if (Auth::id() !== $medicalRecord->pet->user_id) {
            abort(403, 'Akses ditolak.');
        }
        // return view('components.pages.user.pets.medical_records.show', ['record' => $medicalRecord]);
        abort(404); // Untuk sekarang
    }

        /**
     * Show the form for editing the specified resource. (edit)
     */
    public function edit(string $recordId) // <-- Terima ID string
    {
        // Cari MedicalRecord secara manual, akan error 404 jika tidak ketemu
        $medicalRecord = MedicalRecord::findOrFail($recordId); 

        // Lakukan otorisasi manual
        $this->authorizeAccess($medicalRecord); 

        // Load Pet manual (karena $medicalRecord->pet mungkin bermasalah)
        $pet = Pet::find($medicalRecord->pet_id); 
        if (!$pet) { abort(404); } // Tambahan: Error jika Pet tidak ada

        return view('components.pages.user.pets.medical_records.edit', [
            'record' => $medicalRecord,
            'pet' => $pet, // Kirim Pet yang di-load manual
            'recordTypes' => $this->allowedRecordTypes
        ]);
    }

    /**
     * Update the specified resource in storage. (update)
     */
    public function update(Request $request, string $recordId) // <-- Terima ID string
    {
         $medicalRecord = MedicalRecord::findOrFail($recordId); // <-- Cari manual
         $this->authorizeAccess($medicalRecord); // <-- Otorisasi manual

        // ... (Kode validasi dan update Anda sudah benar) ...
         // Validasi Data
        $validatedData = $request->validate([
            'record_date' => ['required', 'date'],
            'type'        => ['required', 'string', Rule::in($this->allowedRecordTypes)],
            'notes'       => ['nullable', 'string'],
            'vet_name'    => ['nullable', 'string', 'max:255'],
            'attachment'  => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
        ]);
         $attachmentPath = $medicalRecord->attachment_path;
         if ($request->hasFile('attachment')) {
             if ($medicalRecord->attachment_path) { Storage::disk('public')->delete($medicalRecord->attachment_path); }
             // Ambil pet_id dari record yang sudah di-load manual
             $attachmentPath = $request->file('attachment')->store('pet-attachments/' . $medicalRecord->pet_id, 'public'); 
         }
         $medicalRecord->update([
             'record_date' => $validatedData['record_date'],
            'type'        => $validatedData['type'],
            'notes'       => $validatedData['notes'],
            'vet_name'    => $validatedData['vet_name'],
            'attachment_path' => $attachmentPath, // Simpan path (lama atau baru)
          ]);
         // Ambil pet_id dari record yang sudah di-load manual
         return redirect()->route('pets.records.index', $medicalRecord->pet_id)->with('success', 'Catatan medis berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage. (destroy)
     */
    public function destroy(string $recordId) // <-- Terima ID string
    {
         $medicalRecord = MedicalRecord::findOrFail($recordId); // <-- Cari manual
         $this->authorizeAccess($medicalRecord); // <-- Otorisasi manual

        // ... (Kode destroy Anda sudah benar) ...
        $petId = $medicalRecord->pet_id; // Ambil pet_id sebelum hapus

        $medicalRecord->delete();
        
        return redirect()->route('pets.records.index', $petId)->with('success', 'Catatan medis telah dihapus.');
    }
    
}



