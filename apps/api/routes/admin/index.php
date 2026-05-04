<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\ReportManagementController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\UserManagementController;
use App\Http\Controllers\Admin\ShelterManagementController;
use App\Http\Controllers\Admin\ArticleManagementController;
use App\Http\Controllers\Admin\CampaignController;
use App\Http\Controllers\Admin\DoctorManagementController;

// Pastikan semua controller yang digunakan di dalam grup 'admin' di-import dengan alias yang sama (Admin\)

// Grup utama untuk semua rute yang memerlukan middleware 'auth', 'verified', dan 'admin'
// serta menentukan PREFIX dan NAME dasar untuk semua rute admin.
Route::middleware(['auth', 'verified', 'admin'])
    ->prefix('admin') // Semua URL dimulai dengan /admin
    ->name('admin.') // Semua nama route dimulai dengan admin.
    ->group(function () {

        // --- 1. Dashboard ---
        // URL: /admin/dashboard | Name: admin.dashboard
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

        // --- 2. Report Management ---
        // URL: /admin/report/... | Name: admin.report....
        Route::prefix('report')->name('reports.')->group(function () {
            Route::get('/', [ReportManagementController::class, 'index'])->name('index');
            Route::get('/{report}', [ReportManagementController::class, 'show'])->name('show');
            Route::put('/{report}', [ReportManagementController::class, 'update'])->name('update');
            Route::delete('/{report}', [ReportManagementController::class, 'destroy'])->name('destroy');
        });

        // --- 3. Shelter Management ---
        // URL: /admin/shelter/... | Name: admin.shelter....
        Route::prefix('shelter')->name('shelters.')->group(function () {
            Route::get('/', [ShelterManagementController::class, 'index'])->name('index');
            Route::patch('/approve/{shelter}', [ShelterManagementController::class, 'approve'])->name('approve');
            Route::patch('/reject/{shelter}', [ShelterManagementController::class, 'reject'])->name('reject');
        });

        // --- 4. User Management ---
        // URL: /admin/user/... | Name: admin.user....
        Route::prefix('user')->name('users.')->group(function () {
            Route::get('/', [UserManagementController::class, 'index'])->name('index');
            Route::put('/{user}', [UserManagementController::class, 'update'])->name('update');
            // Tambahkan rute untuk Delete/Suspend/Block di sini
            // Contoh: Route::delete('/{user}', ...)->name('destroy');
        });

        // --- 5. Article Management (Resource Route) ---
        // Laravel Resource Route secara otomatis sudah memiliki 'prefix' dan 'name'
        // yang sesuai dengan nama resource ('articles').
        // URL: /admin/articles/... | Name: admin.articles....
        Route::resource('articles', ArticleManagementController::class);

        // --- 6. Campaign Management (Resource Route) ---
        // URL: /admin/campaigns/... | Name: admin.campaigns....
        Route::resource('campaigns', CampaignController::class);

        // --- 7. Doctor Management ---
        // URL: /admin/doctor/... | Name: admin.doctor....
        Route::prefix('doctor')->name('doctors.')->group(function () {
            Route::get('/', [DoctorManagementController::class, 'index'])->name('index');
            Route::patch('/{doctorProfile}/approve', [DoctorManagementController::class, 'approve'])->name('approve');
            Route::patch('/{doctorProfile}/reject', [DoctorManagementController::class, 'reject'])->name('reject');
        });

    });
