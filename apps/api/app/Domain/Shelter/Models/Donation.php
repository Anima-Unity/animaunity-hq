<?php

namespace App\Domain\Shelter\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use App\Domain\Shared\Models\User;
// TAMBAHKAN IMPORT INI BIAR NGGAK NOT FOUND:
use App\Domain\Marketing\Models\Campaign; 
use App\Domain\Shelter\Models\Transaction;

class Donation extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'campaign_id',
        'user_id',
        'donor_name',
        'donor_email', // Pastikan ini ada kalau lu mau simpan email
        'amount',
        'status',
        'payment_method',
    ];

    protected $casts = [
        'amount' => 'integer',
    ];

    /**
     * Relasi ke Campaign.
     */
    public function campaign(): BelongsTo
    {
        return $this->belongsTo(Campaign::class);
    }

    /**
     * Relasi ke User.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    
    /**
     * Relasi Polymorphic ke tabel transactions.
     */
    public function transactions(): MorphMany
    {
        return $this->morphMany(Transaction::class, 'transactionable');
    }
}
