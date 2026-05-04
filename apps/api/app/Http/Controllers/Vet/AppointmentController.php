<?php

namespace App\Http\Controllers\Vet;

use App\Http\Controllers\Controller;
use App\Domain\Vet\Models\Appointment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AppointmentController extends Controller
{
    // Menampilkan daftar booking yg masuk untuk dokter yg login
    public function index()
    {
        $doctorId = Auth::user()->doctorProfile->id;
        
        $appointments = Appointment::where('doctor_profile_id', $doctorId)
                                ->with('user', 'pet')
                                ->orderBy('appointment_date', 'asc')
                                ->paginate(10);

        return view('doctors.appointments.index', compact('appointments'));
    }

    // Aksi untuk 'Confirm' atau 'Cancel'
    public function update(Request $request, Appointment $appointment)
    {
        // Pastikan dokter ini pemilik appointment-nya
        if ($appointment->doctor_profile_id !== Auth::user()->doctorProfile->id) {
            abort(403, 'Aksi tidak diizinkan.');
        }

        $validated = $request->validate([
            'status' => 'required|in:confirmed,cancelled'
        ]);

        $appointment->update(['status' => $validated['status']]);

        // TODO: Kirim notifikasi ke User bahwa status booking berubah

        return redirect()->back()->with('success', 'Status booking diperbarui.');
    }
}
