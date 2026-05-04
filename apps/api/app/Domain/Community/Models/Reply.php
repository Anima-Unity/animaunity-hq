<?php

namespace App\Domain\Community\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Domain\Shared\Models\User;

class Reply extends Model
{
    use HasFactory, HasUuids;

    /**
     * Atribut yang boleh diisi.
     */
    protected $fillable = [
        'user_id',
        'post_id',
        'body',
    ];

    /**
     * Relasi ke User (pembuat balasan).
     * Satu Reply dimiliki oleh satu User.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Relasi ke Post (postingan yang dibalas).
     * Satu Reply dimiliki oleh satu Post.
     */
    public function post(): BelongsTo
    {
        return $this->belongsTo(Post::class);
    }
}
