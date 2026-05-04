<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\View\View;
use Illuminate\Support\Facades\Auth;

// Domain Imports
use App\Domain\Vet\Models\Appointment;
use App\Domain\Vet\Data\AppointmentData;
use App\Domain\Vet\Actions\CreateAppointmentAction;

// Request Imports
use App\Http\Requests\Public\Appointment\StoreAppointmentRequest;

class AppointmentController extends Controller
{
    /**
     * Halaman "Janji Temu Saya"
     */
    public function index(): View
    {
        // Tetap menggunakan Eloquent simple karena ini hanya read data sendiri
        $myAppointments = Appointment::with(['doctorProfile.user', 'pet']) // Load relasi user dokter juga biar lengkap
                                ->where('user_id', Auth::id())
                                ->orderBy('appointment_date', 'desc')
                                ->orderBy('start_time', 'desc')
                                ->get();
                                
        return view('components.pages.user.appointments.index', compact('myAppointments'));
    }

    /**
     * Proses booking baru
     */
    public function store(
        StoreAppointmentRequest $request, 
        CreateAppointmentAction $action
    ): RedirectResponse
    {
        // 1. Convert ke DTO
        $data = AppointmentData::fromRequest($request);

        // 2. Eksekusi Action (Cek jadwal & Simpan)
        // Jika jadwal bentrok, Action akan throw ValidationException otomatis
        // dan Laravel akan redirect back dengan error message.
        $action->execute($data, Auth::user());

        return redirect()->route('my-appointments.index')
                         ->with('success', 'Booking berhasil dibuat dan menunggu konfirmasi Dokter.');
    }
}
