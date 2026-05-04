<?php

namespace App\Http\Controllers\Vet\Doctor;

use App\Http\Controllers\Controller;

use App\Domain\Vet\Models\DoctorProfile;
use Illuminate\Http\Request;

class DoctorListingController extends Controller
{
    // Halaman daftar semua dokter
    public function index()
    {
        $doctors = DoctorProfile::where('status', 'approved')->paginate(10);
        return view('components.pages.user.veterinarian.doctor.index', compact('doctors'));
    }

    // Halaman profil detail satu dokter
    public function show(DoctorProfile $doctorProfile)
    {
        // Pastikan hanya dokter yg approved yg bisa dilihat
        if ($doctorProfile->status !== 'approved') {
            abort(404);
        }

        // 1. AMBIL JADWAL (Relasi ini akan mengambil Collection, BUKAN null)
        $schedules = $doctorProfile->user->schedules;
        
        $existingBookings = $doctorProfile->appointments()->where('status', 'confirmed')->where('appointment_date', '>=', now())->get(['appointment_date', 'start_time']);

        // 2. PASTIKAN 'schedules' ADA DI DALAM COMPACT()
        return view('components.pages.user.veterinarian.doctor.show', compact(
            'doctorProfile', 
            'schedules', // <-- INI YANG 99% HILANG DI KODE ANDA
            'existingBookings'
        ));
    }
}
