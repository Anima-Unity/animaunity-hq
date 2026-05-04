<?php

namespace App\Domain\Vet\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DoctorSchedule extends Model
{
    use HasFactory, HasUuids; 

    protected $fillable = [
        'user_id',
        'day_of_week',
        'start_time',
        'end_time',
    ];

    protected $casts = [
        'start_time' => 'string', 
        'end_time' => 'string',
    ];

    /**
     * Relasi ke User (Dokter).
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
