<?php

namespace App\Http\Requests\Public\Report;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class StoreReportRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $rules = [
            'location_address' => ['required', 'string'],
            'description'      => ['required', 'string'],
            'photo'            => ['nullable', 'image', 'mimes:jpeg,png,jpg', 'max:10240'],
            'latitude'         => ['nullable', 'numeric', 'between:-90,90'],
            'longitude'        => ['nullable', 'numeric', 'between:-180,180'],
        ];

        // Jika Guest (Tidak Login), Wajib isi Nama & Kontak
        if (!Auth::check()) {
            $rules['reporter_name'] = ['required', 'string', 'max:255'];
            $rules['reporter_contact'] = ['required', 'string', 'max:100'];
        } else {
            // Jika User, boleh null (nanti diisi otomatis)
            $rules['reporter_name'] = ['nullable', 'string'];
            $rules['reporter_contact'] = ['nullable', 'string'];
        }

        return $rules;
    }
}
