<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;

// Imports Domain Components
use App\Domain\Marketing\Models\Article;
use App\Domain\Marketing\Data\ArticleData;
use App\Domain\Marketing\Actions\CreateArticleAction;
use App\Domain\Marketing\Actions\UpdateArticleAction;
use App\Domain\Marketing\Actions\DeleteArticleAction;

// Imports Requests
use App\Http\Requests\Admin\Article\StoreArticleRequest;
use App\Http\Requests\Admin\Article\UpdateArticleRequest;

class ArticleManagementController extends Controller
{
    public function index(): View
    {
        // Query sederhana boleh tetap di controller (atau pindah ke Repository pattern jika mau lebih strict)
        $articles = Article::with('user')
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return view('components.pages.admin.articles.index', compact('articles'));
    }

    public function create(): View
    {
        return view('components.pages.admin.articles.create');
    }

    public function store(
        StoreArticleRequest $request, 
        CreateArticleAction $action
    ): RedirectResponse
    {
        // 1. Bungkus data ke DTO
        $data = ArticleData::fromRequest($request);

        // 2. Eksekusi Action
        $action->execute($data, Auth::user());

        return redirect()->route('admin.articles.index')
            ->with('status', 'Artikel berhasil dibuat!');
    }

    public function edit(Article $article): View
    {
        return view('components.pages.admin.articles.edit', compact('article'));
    }

    public function update(
        UpdateArticleRequest $request, 
        Article $article, 
        UpdateArticleAction $action
    ): RedirectResponse
    {
        $data = ArticleData::fromRequest($request);
        
        $action->execute($article, $data);

        return redirect()->route('admin.articles.index')
            ->with('status', 'Artikel berhasil diperbarui!');
    }

    public function destroy(
        Article $article, 
        DeleteArticleAction $action
    ): RedirectResponse
    {
        $action->execute($article);

        return redirect()->route('admin.articles.index')
            ->with('status', 'Artikel berhasil dihapus.');
    }
}
