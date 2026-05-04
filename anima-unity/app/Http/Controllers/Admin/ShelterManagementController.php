<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;

// Import Domain Model & Actions
use App\Domain\Shelter\Models\Shelter;
use App\Domain\Shelter\Actions\ApproveShelterAction;
use App\Domain\Shelter\Actions\RejectShelterAction;

class ShelterManagementController extends Controller
{
    /**
     * Menampilkan daftar semua shelter untuk admin.
     */
    public function index(): View
    {
        $shelters = Shelter::orderByRaw("
                CASE 
                    WHEN status = 'pending' THEN 1
                    WHEN status = 'approved' THEN 2
                    WHEN status = 'rejected' THEN 3
                    ELSE 4
                END
            ")
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return view('components.pages.admin.shelters.index', [
            'shelters' => $shelters,
        ]);
    }

    /**
     * Menyetujui (approve) shelter menggunakan Action.
     */
    public function approve(
        Shelter $shelter, 
        ApproveShelterAction $action // Inject Action
    ): RedirectResponse
    {
        // Panggil Action
        $action->execute($shelter);

        return redirect(route('admin.shelters.index'))
               ->with('status', 'Shelter "' . $shelter->name . '" berhasil disetujui.');
    }

    /**
     * Menolak (reject) shelter menggunakan Action.
     */
    public function reject(
        Shelter $shelter,
        RejectShelterAction $action // Inject Action
    ): RedirectResponse
    {
        // Panggil Action
        $action->execute($shelter);
        
        return redirect(route('admin.shelters.index'))
               ->with('status', 'Shelter "' . $shelter->name . '" telah ditolak.');
    }
}
