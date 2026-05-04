<?php

use App\Http\Controllers\PaymentCallbackController;
use Illuminate\Support\Facades\Route;

Route::post('/midtrans/callback', [PaymentCallbackController::class, 'receive']);

Route::prefix('v1')->group(function () {
    // Auth routes (login, register, logout, me)
    require __DIR__ . '/api/auth.php';

    // Tambahkan domain routes di sini setelah auth selesai:
    // require __DIR__ . '/api/shelter.php';
    // require __DIR__ . '/api/vet.php';
    // require __DIR__ . '/api/report.php';
    // dst...
});