<?php

namespace App\Domain\Marketing\Data;

use Illuminate\Http\UploadedFile;
use Illuminate\Http\Request;
use Carbon\Carbon;

readonly class CampaignData
{
    public function __construct(
        public string $title,
        public string $description,
        public int $targetAmount,
        public ?Carbon $endDate, // Kita simpan sebagai Carbon Object
        public ?UploadedFile $image,
        public bool $isActive,
    ) {}

    public static function fromRequest(Request $request): self
    {
        return new self(
            title: $request->validated('title'),
            description: $request->validated('description'),
            targetAmount: (int) $request->validated('target_amount'),
            
            // Konversi string tanggal ke Carbon di sini
            endDate: $request->filled('end_date') 
                ? Carbon::parse($request->validated('end_date'))->endOfDay() 
                : null,
            
            image: $request->file('featured_image'),
            isActive: $request->boolean('is_active')
        );
    }
}
