<?php

namespace App\Domain\Vet\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Domain\Shared\Models\User;

class DoctorProfile extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'user_id',
        'license_number',
        'specialization',
        'bio',
        'status',
        'practice_address',
    ];

    protected $casts = [
        'status' => 'string',
    ];

    /**
     * Relasi ke User (pemilik profil dokter).
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    
    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }
    
    public function schedules(): HasMany
    {
       // Argumen kedua: nama 'foreign_key' di tabel doctor_schedules
       // Argumen ketiga: nama 'local_key' (primary key) di tabel doctor_profiles
       return $this->hasMany(DoctorSchedule::class, 'user_id', 'id');
    }

}
