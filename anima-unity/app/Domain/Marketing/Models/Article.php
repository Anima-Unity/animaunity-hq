<?php

namespace App\Domain\Marketing\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Builder;
use App\Domain\Shared\Models\User;

class Article extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'user_id',
        'title',
        'slug',
        'content',
        'featured_image_path',
        'meta_description',
        'is_published',
        'published_at',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'published_at' => 'datetime',
    ];
    
    /**
     * Relasi ke User (penulis artikel).
     */
    public function user(): BelongsTo
    {
        // Penulis artikel haruslah Admin (user yang menciptakan)
        return $this->belongsTo(User::class);
    }
    
    /**
     * Scope untuk hanya mengambil artikel yang published.
     * Cara pakai: Article::published()->get();
     */
    public function scopePublished(Builder $query): void
    {
        $query->where('is_published', true)
              ->whereNotNull('published_at') // Pastikan tanggal publish juga ada
              ->where('published_at', '<=', now()); // (Opsional) Tidak tampilkan artikel masa depan
    }
    
    /**
     * TAMPILAN BARU: Scope untuk Native Database Search.
     * Mencari berdasarkan judul, konten, atau meta deskripsi.
     */
    public function scopeSearch(Builder $query, ?string $keyword): void
    {
        if (blank($keyword)) {
            return; // Jika keyword kosong, lewati pencarian
        }

        $keyword = "%{$keyword}%";

        $query->where(function (Builder $q) use ($keyword) {
            $q->where('title', 'like', $keyword)
              ->orWhere('content', 'like', $keyword)
              ->orWhere('meta_description', 'like', $keyword);
        });
    }
    
    /**
     * Accessor untuk mendapatkan URL Gambar Unggulan.
     * (Asumsi kita menyimpan gambar di storage/app/public/articles)
     */
    public function getFeaturedImageUrlAttribute(): string
    {
        if ($this->featured_image_path) {
            return asset('storage/' . $this->featured_image_path);
        }

        // Placeholder default jika tidak ada gambar
        return asset('images/article-placeholder.svg');
    }
}
