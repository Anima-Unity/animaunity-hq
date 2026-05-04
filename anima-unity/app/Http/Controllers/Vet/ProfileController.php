<?php

namespace App\Http\Controllers\Vet;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use App\Domain\Vet\Models\DoctorProfile;
use App\Domain\Shared\Models\User; // Digunakan jika ada pengecekan role

class ProfileController extends Controller
{
    /**
     * Menampilkan formulir pendaftaran Dokter.
     */
    public function create(): View|RedirectResponse
    {
        // Otorisasi: Cek jika user sudah punya DoctorProfile, redirect
        if (Auth::user()->doctorProfile) {
            return redirect(route('home'))
                ->with('info', 'Anda sudah mengajukan diri sebagai Dokter Hewan.');
        }

        return view('components.pages.user.veterinarian.doctor.create');
    }

    /**
     * Menyimpan pengajuan Dokter baru.
     */
    public function store(Request $request): RedirectResponse
    {
        // Otorisasi: Lapisan kedua
        if (Auth::user()->doctorProfile) {
            return redirect(route('home'))->with('error', 'Aksi tidak diizinkan.');
        }

        $validated = $request->validate([
            'license_number' => 'required|string|max:255|unique:doctor_profiles,license_number',
            'specialization' => 'required|string|max:100',
            'bio' => 'required|string|min:50',
            'practice_address' => 'nullable|string|max:255',
        ]);
        
        // Simpan data, status otomatis 'pending'
        DoctorProfile::create(array_merge($validated, [
            'user_id' => Auth::id(),
            'status' => 'pending', // Wajib diset 'pending'
        ]));

        return redirect(route('home'))
               ->with('status', 'Pengajuan Dokter Hewan Anda berhasil dikirim! Mohon tunggu verifikasi Admin.');
    }
    
    
    
    
}
