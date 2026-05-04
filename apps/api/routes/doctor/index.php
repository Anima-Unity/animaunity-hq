<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Public\AppointmentController;
use App\Http\Controllers\Vet\AppointmentController as DoctorAppointmentController;
use App\Http\Controllers\Vet\ProfileController;
use App\Http\Controllers\Vet\Doctor\DoctorScheduleController;
     
// Grup ini sudah benar, JANGAN DIUBAH
Route::middleware(['auth', 'verified', 'is.doctor.approved'])
    ->prefix('doctor')
    ->name('doctor.') // <-- Ini akan menambahkan 'doctor.' ke semua route di bawah
    ->group(function () {
     
         // Dokter Dashboard (Pusat kendali)
         // HAPUS 'doctor.' dari nama
         // Nama route ini akan menjadi 'doctor.dashboard'
         Route::get('/dashboard', [DoctorScheduleController::class, 'dashboard'])->name('dashboard');
     
         // CRUD Jadwal
         // HAPUS 'doctor.' dari semua nama
         // Nama route ini akan menjadi 'doctor.schedules.index'
         Route::prefix('schedules')->name('schedules.')->group( function () {
             
             Route::get('/', [DoctorScheduleController::class, 'index'])->name('index');
             
             Route::post('/', [DoctorScheduleController::class, 'store'])->name('store');
             
             Route::delete('/{doctorSchedule}', [DoctorScheduleController::class, 'destroy'])->name('destroy');
             
         });
         
         
         
         // Halaman manajemen booking dokter
         // Nama ini sudah benar (tidak ada prefix)
         // Nama route ini akan menjadi 'doctor.appointments.index'
         
         Route::prefix('appointments')->name('appointments.')->group( function () {
             
             Route::get('/', [DoctorAppointmentController::class, 'index'])->name('index');
         
             // Aksi update booking (confirm/cancel)
             // Nama ini sudah benar (tidak ada prefix)
             // Nama route ini akan menjadi 'doctor.appointments.update'
             Route::patch('/{appointment}', [DoctorAppointmentController::class, 'update'])->name('update');
             
        });
         
     
});