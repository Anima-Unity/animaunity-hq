<?php

namespace App\Domain\Shelter\Data;

use Illuminate\Http\Request;

readonly class DonationData
{
    public function __construct(
        public int $amount,
        public ?string $donorName,
        public ?string $donorEmail, // Tambah ini buat Midtrans & Guest
        public ?string $message,    // Tambah ini buat fitur pesan/doa donatur
        public bool $isAnonymous,
    ) {}

    public static function fromRequest(Request $request): self
    {
        return new self(
            amount: (int) $request->validated('amount'),
            donorName: $request->validated('donor_name'),
            donorEmail: $request->validated('donor_email'), // Ambil dari request
            message: $request->validated('message'),       // Ambil dari request
            isAnonymous: $request->boolean('is_anonymous')
        );
    }
}
