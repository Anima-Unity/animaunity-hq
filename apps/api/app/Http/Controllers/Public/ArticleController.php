<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Illuminate\Http\JsonResponse;
use App\Domain\Marketing\Models\Article;

class ArticleController extends Controller
{
    /**
     * Menampilkan daftar semua artikel publik.
     */
    public function index(Request $request): View
    {
        $keyword = $request->query('search');

        $articles = Article::published()
                           ->with('user')
                           ->search($keyword)
                           ->orderBy('published_at', 'desc')
                           ->paginate(12)
                           ->withQueryString();

        return view('components.pages.public.articles.index', compact('articles', 'keyword'));
    }

    /**
     * Endpoint khusus untuk Live Search (Dropdown AJAX)
     */
    public function liveSearch(Request $request): JsonResponse
    {
        $keyword = $request->query('search');

        if (blank($keyword)) {
            return response()->json([]);
        }

        $articles = Article::published()
                           ->search($keyword)
                           ->limit(5)
                           ->get();

        $result = $articles->map(function ($article) {
            return [
                'title' => $article->title,
                'slug'  => $article->slug,
                'image' => $article->featured_image_url,
                'date'  => $article->published_at->format('d M Y')
            ];
        });

        return response()->json($result);
    }

    /**
     * Menampilkan detail artikel.
     */
    public function show(string $slug): View
    {
        $article = Article::published()
                          ->where('slug', $slug)
                          ->firstOrFail();

        return view('components.pages.public.articles.show', compact('article'));
    }
}
