<?php

namespace App\Domain\Marketing\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Builder;
use Carbon\Carbon;
use App\Domain\Shared\Models\User;
use App\Domain\Shelter\Models\Donation;

class Campaign extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'user_id',
        'title',
        'slug',
        'description',
        'target_amount',
        'current_amount',
        'is_active',
        'end_date',
        'featured_image_path',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'end_date' => 'datetime',
        'target_amount' => 'integer',
        'current_amount' => 'integer',
    ];

    /**
     * Relasi ke User (pembuat campaign).
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    
    /**
     * Scope: Hanya campaign yang aktif dan belum kadaluarsa.
     */
    public function scopeActive(Builder $query): void
    {
        $query->where('is_active', true)
              ->where(function ($q) {
                  $q->whereNull('end_date')
                    ->orWhere('end_date', '>', Carbon::now());
              });
    }

    /**
     * Helper: Cek apakah campaign valid untuk donasi saat ini?
     */
    public function isValidForDonation(): bool
    {
        // True jika aktif DAN (tidak ada end_date ATAU end_date belum lewat)
        return $this->is_active && ($this->end_date === null || !$this->end_date->isPast());
    }

    /**
     * Relasi ke semua Donasi yang diterima campaign ini.
     */
    public function donations(): HasMany
    {
        // Hanya tampilkan donasi yang 'success'
        return $this->hasMany(Donation::class)->where('status', 'success');
    }
    
    /**
     * Ambil semua transaksi yang terkait dengan kampanye ini
     */
    public function transactions()
    {
        // Karena tabel transactions bersifat polymorphic
        return $this->morphMany(\App\Transaction::class, 'transactionable');
    }

}
