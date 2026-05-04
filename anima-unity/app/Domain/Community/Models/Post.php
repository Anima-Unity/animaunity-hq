<?php

namespace App\Domain\Community\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Domain\Shared\Models\User;

class Post extends Model
{
    use HasFactory, HasUuids;

    /**
     * Atribut yang boleh diisi.
     */
    protected $fillable = [
        'user_id',
        'title',
        'body',
    ];

    /**
     * Relasi ke User (pembuat post).
     * Satu Post dimiliki oleh satu User.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Relasi ke Replies (komentar).
     * Satu Post memiliki banyak Replies.
     */
    public function replies(): HasMany
    {
        return $this->hasMany(Reply::class)->orderBy('created_at', 'desc');
    }
}
