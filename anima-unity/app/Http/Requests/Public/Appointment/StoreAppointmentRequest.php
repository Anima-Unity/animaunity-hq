<?php

namespace App\Http\Requests\Public\Appointment;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Auth;

class StoreAppointmentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            // Gunakan nama tabel yang sesuai (doctor_profiles)
            'doctor_profile_id' => ['required', 'exists:doctor_profiles,id'],
            
            // SECURITY CHECK: Pastikan Pet ID benar-benar milik user yang login
            'pet_id' => [
                'required',
                Rule::exists('pets', 'id')->where('user_id', Auth::id())
            ],
            
            'appointment_date' => ['required', 'date', 'after:today'],
            'start_time' => ['required', 'date_format:H:i'],
            'end_time' => ['required', 'date_format:H:i', 'after:start_time'], // End harus setelah Start
            'notes' => ['nullable', 'string'],
        ];
    }
}
