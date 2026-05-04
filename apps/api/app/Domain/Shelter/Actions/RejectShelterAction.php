<?php

namespace App\Domain\Shelter\Actions;

use App\Domain\Shelter\Models\Shelter;

class RejectShelterAction
{
    public function execute(Shelter $shelter): void
    {
        $shelter->update([
            'status' => 'rejected'
        ]);
    }
}
