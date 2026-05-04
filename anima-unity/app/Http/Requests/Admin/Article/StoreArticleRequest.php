<?php

namespace App\Http\Requests\Admin\Article;

use Illuminate\Foundation\Http\FormRequest;

class StoreArticleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Sesuaikan jika ada policy
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'meta_description' => ['nullable', 'string', 'max:500'],
            'featured_image' => ['nullable', 'image', 'max:2048'],
            'is_published' => ['nullable', 'boolean'], // Checkbox kadang kirim '1' atau tidak kirim sama sekali
        ];
    }
    
    // Opsional: Prepare for validation untuk casting boolean
    protected function prepareForValidation()
    {
        $this->merge([
            'is_published' => $this->has('is_published'),
        ]);
    }
}
