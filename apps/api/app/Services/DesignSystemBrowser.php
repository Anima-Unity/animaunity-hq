<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class DesignSystemBrowser
{
    /**
     * Scan folder library UI dan kembalikan struktur navigasi.
     */
    public function getNavigation(): array
    {
        // Cache: 0 detik di local (biar update terus), 1 jam di production
        return Cache::remember('ds_nav', app()->isLocal() ? 0 : 3600, function () {
            
            $path = resource_path('views/design-system');
            
            if (!File::isDirectory($path)) return [];

            // Urutan prioritas kategori di sidebar
            $order = ['foundation', 'elements', 'components', 'patterns'];

            return collect(File::directories($path))
                ->map(function ($dir) {
                    $slug = basename($dir);
                    return [
                        'category' => Str::title($slug),
                        'slug' => $slug,
                        'items' => $this->scanFiles($dir, $slug)
                    ];
                })
                // Sorting berdasarkan prioritas
                ->sortBy(fn($cat) => array_search($cat['slug'], $order) !== false 
                    ? array_search($cat['slug'], $order) 
                    : 999
                )
                ->values()
                ->all();
        });
    }

    private function scanFiles(string $dir, string $categorySlug): array
    {
        return collect(File::files($dir))
            ->filter(fn($file) => $file->getExtension() === 'php')
            ->map(function ($file) use ($categorySlug) {
                $name = str_replace('.blade.php', '', $file->getFilename());
                return [
                    'label' => Str::title(str_replace('-', ' ', $name)),
                    'slug' => $name,
                    'url' => "/design-system/{$categorySlug}/{$name}", // URL Folio
                ];
            })
            ->values()
            ->all();
    }
}
