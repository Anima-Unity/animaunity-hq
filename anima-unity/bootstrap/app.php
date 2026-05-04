<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php', // Pastikan api.php juga didaftarkan
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // 1. Alias Middleware yang sudah ada
        $middleware->alias([
            'admin' => \App\Http\Middleware\CheckIsAdmin::class,
            'is.doctor.approved' => \App\Http\Middleware\IsDoctorApproved::class,
        ]);
        
        // 2. CSRF Exception untuk Webhook Midtrans
        // Ini wajib supaya Midtrans bisa nge-POST data tanpa dicekal Laravel
        $middleware->validateCsrfTokens(except: [
            'api/midtrans/callback', 
        ]);
        
        // 3. Ngrok proxy (Sudah benar)
        $middleware->trustProxies(at: '*');
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
