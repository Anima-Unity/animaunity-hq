<?php

namespace App\Http\Requests\Public\Donation;

use Illuminate\Foundation\Http\FormRequest;

class StoreDonationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'amount' => ['required', 'integer', 'min:10000'],
            'donor_name' => ['nullable', 'string', 'max:100'],
            'is_anonymous' => ['nullable', 'boolean'],
            
            // Email wajib jika Guest (untuk notifikasi Midtrans), nullable jika Login
            'donor_email' => [
                auth()->check() ? 'nullable' : 'required', 
                'email', 
                'max:255'
            ],
            
            // Pesan/doa donatur untuk campaign
            'message' => ['nullable', 'string', 'max:500'],
        ];
    }
    
    protected function prepareForValidation()
    {
        $this->merge([
            'is_anonymous' => $this->has('is_anonymous'),
            // Memastikan amount bersih dari karakter non-numeric jika inputnya pakai mask/format
            'amount' => filter_var($this->amount, FILTER_SANITIZE_NUMBER_INT),
        ]);
    }

    public function messages(): array
    {
        return [
            'donor_email.required' => 'Email wajib diisi agar kami bisa mengirimkan instruksi pembayaran.',
            'amount.min' => 'Minimal donasi adalah Rp 10.000.',
        ];
    }
}
