<?php

namespace App\Domain\Vet\Actions;

use App\Domain\Vet\Models\DoctorProfile;

class RejectDoctorAction
{
    public function execute(DoctorProfile $doctorProfile): void
    {
        $doctorProfile->update([
            'status' => 'rejected'
        ]);
    }
}
