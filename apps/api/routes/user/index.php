<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\ProfileController;
use App\Http\Controllers\Public\PetController;
use App\Http\Controllers\Vet\MedicalRecordController; 
use App\Http\Controllers\Shelter\ShelterController;
use App\Http\Controllers\Shelter\ShelterPetController;
use App\Http\Controllers\Shelter\MyShelterController;
use App\Http\Controllers\Public\PostController;
use App\Http\Controllers\Public\ReplyController;
use App\Http\Controllers\Public\HelpSupportUserController;
use App\Http\Controllers\Public\AppointmentController;
use App\Http\Controllers\Vet\ProfileController as VetProfileController;


// Rute-rute ini HANYA bisa diakses oleh yang sudah login
Route::middleware(['auth', 'verified'])->group(function () {
    
    
    Route::get('/home', [HomeController::class, 'index'])->name('home');
    
    Route::resource('pets', PetController::class);
    Route::get('/pet-id/{pet:id}', [PetController::class, 'showIdCard'])->name('pets.idcard.show');
    
    Route::resource('pets.records', MedicalRecordController::class)->scoped([
        'record' => 'medicalRecord',
    ])->shallow();
    
    // User profile
    Route::prefix('profile')->name('profile.')->group(function() {
        
        Route::get('/', [ProfileController::class, 'edit'])->name('edit');
        Route::patch('/', [ProfileController::class, 'update'])->name('update');
        Route::delete('/', [ProfileController::class, 'destroy'])->name('destroy');
        
    });
    
    
    
    Route::get('/my-report/{report}', [HomeController::class, 'show'])
    ->name('my-reports.show');
         
    

    
 
    
    
    // Halaman untuk menampilkan form pendaftaran shelter
    Route::get('/shelter/register', [ShelterController::class, 'create'])->name('shelters.create');

    // Alamat untuk memproses (menyimpan) data form pendaftaran shelter
    Route::post('/shelter', [ShelterController::class, 'store'])->name('shelters.store');
    
    
    // Halaman untuk menampilkan form "Tambah Hewan Adopsi"
    Route::get('/shelter/pets/create', [ShelterPetController::class, 'create'])
         ->name('shelter-pets.create');
    
    // Alamat untuk menyimpan data hewan adopsi baru
    Route::post('/shelter/pets', [ShelterPetController::class, 'store'])
         ->name('shelter-pets.store');
         
         
    // Rute untuk memproses aksi adopsi
    Route::post('/pets/{pet}/adopt', [PetController::class, 'adopt'])
         ->name('pets.adopt');
         
    Route::prefix('my-shelter')->name('my-shelter.')->group(function() {
        Route::get('/', [MyShelterController::class, 'index'])
        ->name('index');
     
        Route::get('/edit', [MyShelterController::class, 'edit'])
        ->name('edit');
        
        // Aksi untuk MENYIMPAN perubahan (update)
        Route::patch('/', [MyShelterController::class, 'update'])
        ->name('update');
             
    });
    
         
    // --- RUTE UNTUK SHELTER MENGELOLA HEWAN ADOPSI ---

     // Halaman untuk menampilkan form "Tambah Hewan Adopsi"
     Route::get('/shelter/pets/create', [ShelterPetController::class, 'create'])
          ->name('shelter-pets.create');
     
     // Alamat untuk menyimpan data hewan adopsi baru
     Route::post('/shelter/pets', [ShelterPetController::class, 'store'])
          ->name('shelter-pets.store');
          
     // ⬇️ --- TAMBAHKAN DUA RUTE INI --- ⬇️
     // Halaman untuk MENAMPILKAN form edit hewan
     Route::get('/shelter/pets/{pet}/edit', [ShelterPetController::class, 'edit'])
          ->name('shelter-pets.edit');
     
     // Aksi untuk MENYIMPAN perubahan (update) hewan
     Route::patch('/shelter/pets/{pet}', [ShelterPetController::class, 'update'])
          ->name('shelter-pets.update');
          

     // Aksi untuk MENGHAPUS data hewan
     Route::delete('/shelter/pets/{pet}', [ShelterPetController::class, 'destroy'])
          ->name('shelter-pets.destroy');
        
     // --- RUTE UNTUK KOMUNITAS ---
     Route::prefix('community')->name('community.')->group(function () { 
         
         Route::get('/', [PostController::class, 'index'])->name('index');
     
     
         // Halaman untuk menampilkan form buat postingan
         Route::get('/create', [PostController::class, 'create'])
         ->name('create');
     
         // Aksi untuk menyimpan postingan baru
         Route::post('/', [PostController::class, 'store'])
         ->name('store');
          
         // Halaman untuk menampilkan SATU postingan detail (dan balasannya)
         Route::get('/{post}', [PostController::class, 'show'])
         ->name('show');
     
         // Aksi untuk menyimpan balasan baru di postingan tersebut
         Route::post('/{post}/replies', [ReplyController::class, 'store'])
              ->name('replies.store');
              
         // Halaman untuk menampilkan form edit postingan
         Route::get('/{post}/edit', [PostController::class, 'edit'])
              ->name('edit');
         
         // Aksi untuk menyimpan perubahan (update) postingan
         Route::patch('/{post}', [PostController::class, 'update'])
              ->name('update');
                 
         // Aksi untuk MENGHAPUS postingan
         Route::delete('/{post}', [PostController::class, 'destroy'])
              ->name('destroy');
              
         Route::get('/guidelines', [PostController::class, 'guide'])
              ->name('guidelines');
         
     });
     
     // --- RUTE UNTUK MENGELOLA BALASAN (REPLIES) ---
     Route::prefix('replies')->name('replies.')->group(function() {
         
         Route::patch('/{reply}', [ReplyController::class, 'update'])
          ->name('update');
     
         Route::delete('/{reply}', [ReplyController::class, 'destroy'])
              ->name('destroy');
         
     });
     
          
     // --- RUTE PENDAFTARAN DOKTER ---
     Route::get('/doctor/register', [VetProfileController::class, 'create'])
          ->name('doctor.register.create');
     
     Route::post('/doctor/register', [VetProfileController::class, 'store'])
          ->name('doctor.register.store');
          
     Route::get('/help&support', [HelpSupportUserController::class, 'helpAndSupport'])->name('help&support');
     
         // Halaman "Janji Temu Saya"
     Route::get('/my-appointments', [AppointmentController::class, 'index'])->name('my-appointments.index');
     
     // Proses membuat booking
     Route::post('/appointments', [AppointmentController::class, 'store'])->name('appointments.store');
             
});