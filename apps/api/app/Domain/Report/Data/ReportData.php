<?php

namespace App\Domain\Report\Data;

use Illuminate\Http\UploadedFile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

readonly class ReportData
{
    public function __construct(
        public string $locationAddress,
        public string $description,
        public ?UploadedFile $photo,
        public ?float $latitude,
        public ?float $longitude,
        // Data Pelapor
        public ?string $reporterName,
        public ?string $reporterContact,
        public ?string $userId, // UUID User jika login
        // Data Update Admin
        public ?string $status = null,
        public ?bool $handleReport = null,
    ) {}

    public static function fromRequest(Request $request): self
    {
        $user = Auth::user();

        return new self(
            locationAddress: $request->validated('location_address') ?? '',
            description: $request->validated('description') ?? '',
            photo: $request->file('photo'),
            latitude: $request->validated('latitude'),
            longitude: $request->validated('longitude'),
            
            // Logic User vs Guest dipindah ke sini agar Action bersih
            reporterName: $user ? $user->name : $request->validated('reporter_name'),
            reporterContact: $user ? $user->email : $request->validated('reporter_contact'),
            userId: $user ? $user->id : null,

            // Untuk Update Admin
            status: $request->validated('status'),
            handleReport: $request->boolean('handle_report')
        );
    }
}
