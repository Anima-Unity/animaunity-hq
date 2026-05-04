<?php

namespace App\Domain\Marketing\Data;

use Illuminate\Http\UploadedFile;
use Illuminate\Http\Request;

readonly class ArticleData
{
    public function __construct(
        public string $title,
        public string $content,
        public ?string $metaDescription,
        public ?UploadedFile $image, // Kita pass object File-nya, bukan path
        public bool $isPublished,
    ) {}

    public static function fromRequest(Request $request): self
    {
        return new self(
            title: $request->validated('title'),
            content: $request->validated('content'),
            metaDescription: $request->validated('meta_description'),
            image: $request->file('featured_image'),
            isPublished: $request->boolean('is_published') // Helper laravel otomatis cek checkbox
        );
    }
}
