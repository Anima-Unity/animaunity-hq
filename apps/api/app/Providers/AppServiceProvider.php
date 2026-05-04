<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // Alias App\Models\User → App\Domain\Shared\Models\User
        // Supaya test file bawaan Laravel tetap bisa pakai App\Models\User
        class_alias(\App\Domain\Shared\Models\User::class, 'App\Models\User');
    }

    public function boot(): void
    {
        //
    }
}
