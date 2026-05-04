<?php

namespace App\Domain\Marketing\Actions;

use App\Domain\Marketing\Models\Article;
use App\Domain\Marketing\Data\ArticleData;
use App\Domain\Shared\Models\User;
use Illuminate\Support\Str;

class CreateArticleAction
{
    public function execute(ArticleData $data, User $author): Article
    {
        // 1. Handle Slug
        $slug = Str::slug($data->title);
        if (Article::where('slug', $slug)->exists()) {
            $slug .= '-' . time();
        }

        // 2. Handle Image Upload
        $imagePath = null;
        if ($data->image) {
            $imagePath = $data->image->store('articles', 'public');
        }

        // 3. Create DB Record
        return Article::create([
            'user_id' => $author->id,
            'title' => $data->title,
            'slug' => $slug,
            'content' => $data->content,
            'meta_description' => $data->metaDescription,
            'featured_image_path' => $imagePath,
            'is_published' => $data->isPublished,
            'published_at' => $data->isPublished ? now() : null,
        ]);
    }
}
