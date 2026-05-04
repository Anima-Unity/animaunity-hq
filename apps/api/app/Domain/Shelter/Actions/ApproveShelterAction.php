<?php

namespace App\Domain\Shelter\Actions;

use App\Domain\Shelter\Models\Shelter;

class ApproveShelterAction
{
    public function execute(Shelter $shelter): void
    {
        $shelter->update([
            'status' => 'approved'
        ]);
        
        // Di masa depan, bisa tambah logic kirim email ke pemilik shelter disini
    }
}
