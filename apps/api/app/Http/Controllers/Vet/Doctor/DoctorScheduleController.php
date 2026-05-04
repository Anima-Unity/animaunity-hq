<?php

namespace App\Http\Controllers\Vet\Doctor;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use App\Domain\Vet\Models\DoctorSchedule; // <-- Model Jadwal

class DoctorScheduleController extends Controller
{
/**
     * Tampilkan halaman dashboard dokter (pusat informasi & link schedules).
     */
    public function dashboard(): View
    {
        $user = Auth::user();
        
        // Data dijamin ada dan statusnya 'approved' karena middleware
        $doctorProfile = $user->doctorProfile;

        // ⬇️ LAPISAN KEAMANAN: Pastikan relasi schedules mengembalikan Collection ⬇️
        $schedules = $user->schedules;
        
        if ($schedules === null) {
            // Jika entah mengapa mengembalikan null, paksa jadi Collection kosong
            $schedules = collect(); 
        }
        
        // Lanjutkan sort (sekarang dijamin Collection)
        $schedules = $schedules->sortBy('day_of_week'); 
        
        // TANGGAL: Kita juga perlu mengurutkan jadwal berdasarkan urutan hari yang benar (Monday, Tuesday, dst.)
        $sortedSchedules = $this->sortSchedulesByDay($schedules);


        return view('components.pages.user.veterinarian.doctor.dashboard', [
            'doctorProfile' => $doctorProfile,
            'schedules' => $sortedSchedules, // Gunakan yang sudah diurutkan per hari
        ]);
    }

    // ⬇️ FUNGSI TAMBAHAN UNTUK MENGURUTKAN JADWAL BERDASARKAN HARI ⬇️
    protected function sortSchedulesByDay($schedules)
    {
        $dayOrder = [
            'Monday' => 1, 'Tuesday' => 2, 'Wednesday' => 3, 'Thursday' => 4,
            'Friday' => 5, 'Saturday' => 6, 'Sunday' => 7
        ];
        
        return $schedules->sortBy(function ($schedule) use ($dayOrder) {
            return $dayOrder[$schedule->day_of_week] ?? 99;
        });
    }


    /**
     * Simpan jadwal baru yang dikirim dari form.
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'day_of_week' => 'required|in:Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
        ]);
        
        // Cek apakah jadwal di hari yang sama sudah ada (lapisan kedua)
        if (Auth::user()->schedules()->where('day_of_week', $request->day_of_week)->exists()) {
             return back()->with('error', 'Jadwal untuk hari ' . $request->day_of_week . ' sudah ada. Silakan hapus dulu.');
        }

        DoctorSchedule::create([
            'user_id' => Auth::id(),
            'day_of_week' => $request->day_of_week,
            'start_time' => $request->start_time,
            'end_time' => $request->end_time,
        ]);

        return back()->with('status', 'Jadwal berhasil ditambahkan!');
    }

    /**
     * Hapus jadwal yang ada.
     */
    public function destroy(DoctorSchedule $doctorSchedule): RedirectResponse
    {
        // Otorisasi: Pastikan jadwal ini milik user yang sedang login
        if ($doctorSchedule->user_id !== Auth::id()) {
            abort(403);
        }

        $doctorSchedule->delete();
        
        return back()->with('status', 'Jadwal berhasil dihapus.');
    }
}
