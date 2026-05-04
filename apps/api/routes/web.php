<?php

use Illuminate\Support\Facades\Route;


require __DIR__.'/user/index.php';
require __DIR__.'/doctor/index.php';
require __DIR__.'/guest/index.php'; 
require __DIR__.'/admin/index.php';
require __DIR__.'/auth.php';


Route::get('/debug-php', function() {
    phpinfo();
});
// Halaman redirect setelah selesai dari pop-up Midtrans
Route::get('/pawhelp/donation/finished', function () {
    return view('components.pages.public.pawhelp.finished');
})->name('donation.finished');


// routes/web.php
/*Route::get('/test-403', fn() => abort(403, 'Testing halaman forbidden Anima Unity!'))->name('test.403');
*/
// Alias route 'dashboard' untuk kompatibilitas dengan test bawaan Laravel
Route::get('/dashboard', function () {
    return redirect()->route('home');
})->middleware('auth')->name('dashboard');
