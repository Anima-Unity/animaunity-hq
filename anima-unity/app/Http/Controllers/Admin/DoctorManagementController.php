<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use App\Domain\Vet\Models\DoctorProfile; 

// Import Action yang baru dibuat
use App\Domain\Vet\Actions\ApproveDoctorAction;
use App\Domain\Vet\Actions\RejectDoctorAction;

class DoctorManagementController extends Controller
{
    /**
     * Tampilkan daftar semua pengajuan Dokter.
     */
    public function index(): View
    {
        // Query sederhana untuk view boleh tetap di controller
        // Atau dipindah ke ViewModel jika ingin lebih rapi (opsional)
        $doctorProfiles = DoctorProfile::with('user')
            ->orderByRaw("CASE WHEN status = 'pending' THEN 1 ELSE 2 END")
            ->orderBy('created_at', 'asc')
            ->paginate(15);

        return view('components.pages.admin.doctors.index', compact('doctorProfiles'));
    }

    /**
     * Menyetujui (approve) profil Dokter.
     */
    public function approve(
        DoctorProfile $doctorProfile, 
        ApproveDoctorAction $action // Dependency Injection Action
    ): RedirectResponse
    {
        // Eksekusi Action
        $action->execute($doctorProfile);

        return redirect(route('admin.doctors.index'))
               ->with('status', 'Dokter ' . $doctorProfile->user->name . ' berhasil disetujui!');
    }

    /**
     * Menolak (reject) profil Dokter.
     */
    public function reject(
        DoctorProfile $doctorProfile,
        RejectDoctorAction $action // Dependency Injection Action
    ): RedirectResponse
    {
        // Eksekusi Action
        $action->execute($doctorProfile);

        return redirect(route('admin.doctors.index'))
               ->with('status', 'Dokter ' . $doctorProfile->user->name . ' berhasil ditolak.');
    }
}
