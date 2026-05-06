<?php

use App\Http\Controllers\Api\Auth\LoginController;
use App\Http\Controllers\Api\Auth\LogoutController;
use App\Http\Controllers\Api\Auth\MeController;
use App\Http\Controllers\Api\Auth\RegisterController;
use App\Http\Controllers\Api\Auth\VerifyEmailController;
use App\Http\Controllers\Api\Auth\ResendVerificationController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Auth Routes
|--------------------------------------------------------------------------
|
| Semua route ini di-prefix dengan /api/v1 via routes/api.php
| Web routes tidak tersentuh sama sekali.
|
*/

/*
|--------------------------------------------------------------------------
| Public Routes (tidak perlu token)
|--------------------------------------------------------------------------
*/
Route::post('register', RegisterController::class)->name('api.register');
Route::post('login', LoginController::class)->name('api.login');

// Email verification (dengan signed URL untuk keamanan)
// Route ini dipanggil dari frontend setelah user klik link di email
Route::get('verify-email/{id}/{hash}', [VerifyEmailController::class, '__invoke'])
    ->middleware('signed')
    ->name('api.verification.verify');

// Alternative verification tanpa signed URL (untuk testing atau custom flow)
// Gunakan ini jika signed URL tidak bisa digunakan
Route::post('verify-email', [VerifyEmailController::class, 'verify'])
    ->name('api.verification.verify.post');

// Cek status verifikasi (public - tidak perlu login)
// Menggunakan POST untuk menghindari konflik dengan Folio
Route::post('verification-status', [VerifyEmailController::class, 'status'])
    ->name('api.verification.status');

// Resend verification email (public - tanpa login)
Route::post('verification-resend', [ResendVerificationController::class, 'resendPublic'])
    ->name('api.verification.resend.public');

/*
|--------------------------------------------------------------------------
| Protected Routes (butuh Bearer token)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {
    // User profile
    Route::get('me', MeController::class)->name('api.me');
    Route::post('logout', LogoutController::class)->name('api.logout');

    // Email verification - untuk user yang sudah login
    Route::get('verification-notice', [VerifyEmailController::class, 'notice'])
        ->name('api.verification.notice');
    
    Route::post('verification-resend', [ResendVerificationController::class, '__invoke'])
        ->name('api.verification.resend');
});
