<?php

namespace App\Domain\Shared\Models;

use App\Domain\Vet\Models\MedicalRecord;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage; 
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Casts\Attribute;
use App\Domain\Shelter\Models\Shelter; // <-- Tambahkan ini di atas
// ...


class Pet extends Model
{
    // Gunakan Factory dan UUIDs
    use HasFactory, HasUuids; 

    /**
     * Atribut yang boleh diisi secara massal (mass assignable).
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'shelter_id',
        'status',     
        'name',
        'species',
        'breed',
        'date_of_birth',
        'gender',
        'color',
        'distinctive_features',
        'microchip_id',
        'photo_path',
    ];

    /**
     * Atribut yang harus di-cast ke tipe data tertentu.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'date_of_birth' => 'date', // Otomatis ubah tanggal lahir jadi objek Carbon/Date
    ];
    
    protected static function booted(): void
{
    static::deleting(function ($pet) {
        // Paksa Eloquent load relasi dan hapus satu-per-satu
        // → ini akan trigger event deleting di MedicalRecord → file otomatis terhapus
        $pet->medicalRecords()->cursor()->each->delete();
        // 3. HAPUS FOLDER KOSONG SETELAH SEMUA FILE DI DALAMNYA SUDAH DIHAPUS
        $folder = "pet-attachments/{$pet->id}";
        if (Storage::disk('public')->exists($folder)) {
            Storage::disk('public')->deleteDirectory($folder);
        }
    });
}

    /**
     * Mendapatkan data User (pemilik) dari hewan ini.
     * Relasi BelongsTo (Satu Hewan dimiliki oleh Satu User).
     */
    public function owner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    
    // --- TAMBAHKAN METHOD INI ---
    /**
     * Mendapatkan semua catatan medis untuk hewan ini.
     * Relasi HasMany (Satu Hewan memiliki Banyak Catatan Medis).
     */
    public function medicalRecords(): HasMany
    {
        // Urutkan berdasarkan tanggal terbaru secara default
        return $this->hasMany(MedicalRecord::class)->orderBy('record_date', 'desc');
    }
    // --- AKHIR METHOD TAMBAHAN ---

    /**
     * Accessor untuk mendapatkan URL foto hewan.
     * Mirip dengan User->profile_photo_url
     * Dipanggil dengan $pet->photo_url
     */
    public function getPhotoUrlAttribute(): string
    {
        // Cek jika path foto ada di DB
        if ($this->photo_path) {
             // Buat URL publik menggunakan helper asset() yang sudah terbukti
             // Pastikan path disimpan relatif terhadap 'storage/app/public/'
             // Contoh path di DB: 'pet-photos/namafileacak.jpg'
            return asset('storage/' . $this->photo_path);
        }

        // Jika tidak ada foto, kembalikan URL placeholder
        // Kita bisa gunakan placehold.co atau UI Avatars lagi
        $name = urlencode($this->name);
        $initial = strtoupper(substr($name, 0, 1)); // Ambil inisial nama
        // Placeholder dengan warna tema Coral
        return "https://placehold.co/200x200/FFF0EE/CC4838?text={$initial}"; 
    }
    
    public function shelter(): BelongsTo
    {
        return $this->belongsTo(Shelter::class);
    }
    
    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }
    
    public function adoptionApplications(): HasMany
    {
    return $this->hasMany(AdoptionApplication::class);
}

    
}