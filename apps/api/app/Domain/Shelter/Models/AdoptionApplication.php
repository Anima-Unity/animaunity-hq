<?php

namespace App\Domain\Shelter\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids; // 1. IMPORT
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AdoptionApplication extends Model
{
    use HasFactory, HasUuids; // 2. GUNAKAN

    /**
     * The attributes that are mass assignable.
     */
    // 3. TAMBAHKAN $fillable (WAJIB)
    protected $fillable = [
        'user_id',
        'pet_id',
        'shelter_id',
        'status',
        'message',
        'shelter_notes',
    ];

    // 4. Definisikan Relasi
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function pet(): BelongsTo
    {
        return $this->belongsTo(Pet::class);
    }

    public function shelter(): BelongsTo
    {
        return $this->belongsTo(Shelter::class);
    }
}
