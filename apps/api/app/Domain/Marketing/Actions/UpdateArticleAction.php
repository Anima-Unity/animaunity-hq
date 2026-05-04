<?php

namespace App\Domain\Marketing\Actions;

use App\Domain\Marketing\Models\Article;
use App\Domain\Marketing\Data\ArticleData;
use Illuminate\Support\Facades\Storage;

class UpdateArticleAction
{
    public function execute(Article $article, ArticleData $data): bool
    {
        $updateData = [
            'title' => $data->title,
            'content' => $data->content,
            'meta_description' => $data->metaDescription,
            'is_published' => $data->isPublished,
        ];

        // 1. Handle Image Replacement
        if ($data->image) {
            // Hapus gambar lama
            if ($article->featured_image_path) {
                Storage::disk('public')->delete($article->featured_image_path);
            }
            // Upload baru
            $updateData['featured_image_path'] = $data->image->store('articles', 'public');
        }

        // 2. Handle Published Date Logic
        // Jika berubah dari Draft ke Publish -> Set Date baru
        if ($data->isPublished && !$article->is_published) {
            $updateData['published_at'] = now();
        } 
        // Jika berubah dari Publish ke Draft -> Null kan date
        elseif (!$data->isPublished) {
            $updateData['published_at'] = null;
        }

        return $article->update($updateData);
    }
}
