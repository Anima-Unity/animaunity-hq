<?php

namespace App\Domain\Vet\Actions;

use App\Domain\Vet\Models\DoctorProfile;

class ApproveDoctorAction
{
    public function execute(DoctorProfile $doctorProfile): void
    {
        // Logic bisnis simpan di sini
        $doctorProfile->update([
            'status' => 'approved'
        ]);

        // Nanti bisa tambah logic kirim email notifikasi di sini
    }
}
