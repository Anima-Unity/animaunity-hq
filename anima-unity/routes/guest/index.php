<?php

use App\Http\Controllers\Public\ArticleController;
use App\Http\Controllers\Vet\Doctor\DoctorListingController;
use App\Http\Controllers\Public\PawHelpController;
use App\Http\Controllers\Public\GuestPageFooterController; // Pastikan nama file ini benar
use App\Http\Controllers\Public\PetController;
use App\Http\Controllers\Public\ReportController;
use App\Http\Controllers\Shelter\ShelterController;
use App\Domain\Report\Models\Report;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Rute-rute publik yang dapat diakses oleh semua pengunjung (guest).
|
*/

Route::middleware(['web'])->group(function () {
    // semua route di sini
    
    // --- Rute Utama (Guest) ---
    Route::get('/', function () {
        return view('components.pages.landing.index');
    })->middleware('guest')->name('welcome');
    
    // --- Rute Detail Hewan (Publik) ---
    Route::get('/pets/adoptable/{pet}', [PetController::class, 'showPublic'])
         ->name('pets.show.public');
    
    // --- Rute Shelter ---
    Route::prefix('shelters')->name('shelters.')->group(function () {
        Route::get('/', [ShelterController::class, 'index'])->name('index');
        Route::get('/{shelter}', [ShelterController::class, 'show'])->name('show');
    });
    
    // --- Rute Lapor ---
    Route::prefix('report')->name('report.')->group(function () {
        Route::get('/', [ReportController::class, 'create'])->name('create');
        Route::post('/', [ReportController::class, 'store'])->name('store');
        
        // Menggunakan Route Model Binding (otomatis fetch Report berdasarkan ID)
        Route::get('/report/{report}', function(Report $report) { 
            return view('components.pages.public.reports.success', ['report' => $report]);
        })->name('success');
    });
    
    // --- Rute Artikel ---
    Route::prefix('articles')->name('articles.')->group(function () {
        Route::get('/', [ArticleController::class, 'index'])->name('index');
        
        // {slug} harus selalu di paling bawah
        Route::get('/{slug}', [ArticleController::class, 'show'])->name('show');
    });


    
    // --- Rute Donasi (PawHelp) ---
    Route::prefix('pawhelp')->name('campaigns.')->group(function () {
        Route::get('/', [PawHelpController::class, 'index'])->name('index');
        Route::get('/{slug}', [PawHelpController::class, 'show'])->name('show');
        Route::post('/{slug}/donate', [PawHelpController::class, 'donate'])->name('donate');
    });
    
    // --- Rute Daftar Vet ---
    Route::prefix('vet')->name('vet.')->group(function () {
        Route::get('/', [DoctorListingController::class, 'index'])->name('index');
        Route::get('/{doctorProfile}', [DoctorListingController::class, 'show'])->name('show');
    });
    
    // --- Rute Halaman Statis (Footer) ---
    // Menggunakan grouping by controller agar lebih bersih
    Route::controller(GuestPageFooterController::class)->group(function () {
        Route::get('/faq', 'faq')->name('faq');
        Route::get('/privacy-policy', 'privacyPolicy')->name('privacy-policy');
        Route::get('/terms-of-service', 'termsOfService')->name('terms-of-service');
    });

});