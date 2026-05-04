<?php

namespace App\Domain\Vet\Actions;

use App\Domain\Vet\Models\Appointment;
use App\Domain\Vet\Data\AppointmentData;
use App\Domain\Shared\Models\User;
use Illuminate\Validation\ValidationException;

class CreateAppointmentAction
{
    public function execute(AppointmentData $data, User $user): Appointment
    {
        // 1. CEK KETERSEDIAAN JADWAL (Server Side Check)
        // Logic: Cari appointment lain di dokter yang sama, tanggal yang sama,
        // dimana waktunya bertabrakan.
        $hasConflict = Appointment::where('doctor_profile_id', $data->vetId)
            ->where('appointment_date', $data->date)
            ->where('status', '!=', 'cancelled') // Abaikan yang batal
            ->where(function ($query) use ($data) {
                $query->whereBetween('start_time', [$data->startTime, $data->endTime])
                      ->orWhereBetween('end_time', [$data->startTime, $data->endTime])
                      ->orWhere(function ($q) use ($data) {
                          $q->where('start_time', '<=', $data->startTime)
                            ->where('end_time', '>=', $data->endTime);
                      });
            })
            ->exists();

        if ($hasConflict) {
            throw ValidationException::withMessages([
                'start_time' => 'Jadwal pada jam tersebut sudah terisi. Silakan pilih jam lain.'
            ]);
        }

        // 2. BUAT APPOINTMENT
        return Appointment::create([
            'user_id' => $user->id,
            'doctor_profile_id' => $data->vetId,
            'pet_id' => $data->petId,
            'appointment_date' => $data->date,
            'start_time' => $data->startTime,
            'end_time' => $data->endTime,
            'notes' => $data->notes,
            'status' => 'pending', // Default pending
        ]);

        // 3. TODO: Kirim Notifikasi ke Dokter (bisa pakai Event/Listener nanti)
    }
}
