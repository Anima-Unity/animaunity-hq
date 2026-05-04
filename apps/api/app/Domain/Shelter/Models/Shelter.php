<?php

namespace App\Domain\Shelter\Models;

use App\Domain\Shared\Models\Pet;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Domain\Shared\Models\User;

class Shelter extends Model
{
    use HasFactory, HasUuids;

    /**
     * Tentukan kolom mana saja yang boleh diisi secara massal (lewat form).
     * Ini PENTING untuk keamanan.
     */
    protected $fillable = [
        'user_id',
        'name',
        'description',
        'address',
        'phone_number',
        'email',
        'website',
        'status'
    ];

    /**
     * Mendefinisikan relasi: "Shelter ini milik siapa?"
     * * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function user(): BelongsTo // <-- 2. Tambahkan fungsi relasi ini
    {
        return $this->belongsTo(User::class);
    }
    
    public function pets(): HasMany
    {
        // Kita hanya mengambil hewan yang statusnya 'adoptable'
        return $this->hasMany(Pet::class)->where('status', 'adoptable');
    }
    
    public function adoptionApplications(): HasMany
    {
        return $this->hasMany(AdoptionApplication::class);
    }

}
