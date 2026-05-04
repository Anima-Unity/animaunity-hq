<?php

// use statements diletakkan di luar fungsi test()
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use App\Models\Report; // <-- Kita butuh ini untuk mengambil laporan terbaru
// use Tests\TestCase; // <-- TestCase sudah diterapkan global via tests/Pest.php

// Fungsi uses() menerapkan traits/base class ke SEMUA tes di file ini
// Hapus TestCase::class dari sini karena sudah diterapkan di tests/Pest.php
uses(RefreshDatabase::class, WithFaker::class);

// --- TES PERTAMA ---
// 'test()' adalah helper Pest. Argumen pertama adalah deskripsi.
// Argumen kedua adalah Closure (fungsi anonim) berisi logika tes.
test('guest can submit report successfully', function () {
    // 1. Persiapan (Arrange)
    // Kita bisa pakai $this->faker karena uses(WithFaker::class)
    $reportData = [
        'reporter_name'    => $this->faker->name(),
        'reporter_contact' => $this->faker->phoneNumber(),
        'location_address' => $this->faker->address(),
        'description'      => $this->faker->paragraph(),
        'latitude'         => $this->faker->latitude(-6.1, -6.4),
        'longitude'        => $this->faker->longitude(106.8, 107.1),
    ];

    Storage::fake('public'); // Setup storage palsu
    $fakePhoto = UploadedFile::fake()->image('animal.jpg', 600, 400)->size(500);

    // 2. Aksi (Act)
    // Kita pakai $this->post karena TestCase diterapkan global
    $response = $this->post(route('report.store'), array_merge($reportData, [
        'photo' => $fakePhoto,
    ]));

    // 3. Penegasan (Assert)
    $response->assertRedirect(route('report.success'));
    $response->assertStatus(302);

    $this->assertDatabaseHas('reports', [
        'reporter_name'    => $reportData['reporter_name'],
        'reporter_contact' => $reportData['reporter_contact'],
        'location_address' => $reportData['location_address'],
        'description'      => $reportData['description'],
        'latitude'         => $reportData['latitude'],
        'longitude'        => $reportData['longitude'],
    ]);

    $latestReport = Report::latest()->first(); // Ambil laporan terbaru
    $this->assertNotNull($latestReport->photo_path, 'Photo path should not be null.'); // Pastikan path foto tidak null
    Storage::disk('public')->assertExists($latestReport->photo_path); // Cek foto ada
    
    $response->assertSessionHasNoErrors();
});


// --- TES KEDUA ---
test('guest report submission fails without required data', function () {
    // 1. Arrange
    $reportData = [];

    // 2. Act
    $response = $this->post(route('report.store'), $reportData);

    // 3. Assert
    $response->assertStatus(302); // Redirect kembali
    $response->assertSessionHasErrors([ // HARUS ada error validasi
    'location_address',
    'description',
    // Kita HAPUS reporter_name & reporter_contact dari sini
]);

    
    $this->assertDatabaseCount('reports', 0); // Pastikan DB kosong
});
