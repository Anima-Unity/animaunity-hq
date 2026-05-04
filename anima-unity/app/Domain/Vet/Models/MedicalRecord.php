<?php

namespace App\Domain\Vet\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids; // <-- Tambahkan ini
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo; // <-- Tambahkan ini
use Illuminate\Support\Facades\Storage;

class MedicalRecord extends Model
{
    use HasFactory, HasUuids; // <-- Tambahkan HasUuids

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'pet_id',
        'record_date',
        'type',
        'notes',
        'vet_name',
        'attachment_path',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'record_date' => 'date', // Otomatis konversi ke objek Carbon/Date
    ];
    
    protected static function booted()
    {
        static::deleting(function ($medicalRecord) {
            if ($medicalRecord->attachment_path) {
                Storage::disk('public')->delete($medicalRecord->attachment_path); // Ganti 'public' dengan disk yang sesuai
            }
        });
    }

    /**
     * Mendapatkan data hewan peliharaan yang memiliki catatan medis ini.
     * Relasi BelongsTo (Satu Catatan Medis dimiliki oleh Satu Hewan).
     */
    public function pet(): BelongsTo
    {
        return $this->belongsTo(Pet::class);
    }

    // Nanti kita bisa tambahkan accessor untuk URL attachment jika perlu
    // public function getAttachmentUrlAttribute(): ?string { ... }
}