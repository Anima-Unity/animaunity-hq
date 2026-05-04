<?php

namespace App\Domain\Vet\Data;

use Illuminate\Http\Request;

readonly class AppointmentData
{
    public function __construct(
        public int $vetId, // doctor_profile_id
        public int $petId,
        public string $date,
        public string $startTime,
        public string $endTime,
        public ?string $notes,
    ) {}

    public static function fromRequest(Request $request): self
    {
        return new self(
            vetId: (int) $request->validated('doctor_profile_id'),
            petId: (int) $request->validated('pet_id'),
            date: $request->validated('appointment_date'),
            startTime: $request->validated('start_time'),
            endTime: $request->validated('end_time'),
            notes: $request->validated('notes'),
        );
    }
}
