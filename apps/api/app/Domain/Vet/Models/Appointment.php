<?php

namespace App\Domain\Vet\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Appointment extends Model
{
    use HasFactory, HasUuids;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    // TAMBAHKAN ARRAY INI
    protected $fillable = [
        'doctor_profile_id',
        'pet_id',
        'appointment_date',
        'start_time',
        'end_time',
        'notes',
        'user_id', // Kita juga set user_id, jadi masukkan saja
        'status',  // Dan status
    ];

    // ... (fungsi relasi Anda yang lain) ...

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function pet(): BelongsTo
    {
        return $this->belongsTo(Pet::class);
    }

    public function doctorProfile(): BelongsTo
    {
        return $this->belongsTo(DoctorProfile::class);
    }
}
