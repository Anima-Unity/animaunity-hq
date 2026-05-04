<?php

namespace App\Domain\Marketing\Actions;

use App\Domain\Marketing\Models\Article;
use Illuminate\Support\Facades\Storage;

class DeleteArticleAction
{
    public function execute(Article $article): ?bool
    {
        if ($article->featured_image_path) {
            Storage::disk('public')->delete($article->featured_image_path);
        }
        
        return $article->delete();
    }
}
