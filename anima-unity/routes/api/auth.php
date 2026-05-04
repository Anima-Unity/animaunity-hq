<?php

use App\Http\Controllers\Api\Auth\LoginController;
use App\Http\Controllers\Api\Auth\LogoutController;
use App\Http\Controllers\Api\Auth\MeController;
use App\Http\Controllers\Api\Auth\RegisterController;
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

// Public routes (tidak perlu token)
Route::post('register', RegisterController::class)->name('api.register');
Route::post('login', LoginController::class)->name('api.login');

// Protected routes (butuh Bearer token)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('me', MeController::class)->name('api.me');
    Route::post('logout', LogoutController::class)->name('api.logout');
});
