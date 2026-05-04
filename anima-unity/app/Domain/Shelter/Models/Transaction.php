<?php

namespace App\Domain\Shelter\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids; // Wajib buat UUID
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class Transaction extends Model
{
    use HasUuids; // Biar ID otomatis terisi UUID saat created

    protected $guarded = []; // Mengizinkan pengisian semua kolom

    /**
     * Cast kolom payload_raw agar otomatis jadi array/object saat dipanggil
     */
    protected $casts = [
        'payload_raw' => 'array',
    ];

    /**
     * Relasi ke Target (Campaign, dll)
     * Ini yang bikin transaksi kamu bisa nempel ke mana aja.
     */
    public function transactionable(): MorphTo
    {
        return $this->morphTo();
    }

    /**
     * Relasi ke User (Opsional/Nullable)
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
