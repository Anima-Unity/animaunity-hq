<?php

// use statements
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\User; // <-- Kita butuh User model

// Terapkan traits global untuk file ini
uses(RefreshDatabase::class);

// --- TES UNTUK TAMU (GUEST) ---

test('guest cannot access admin dashboard', function () {
    // Aksi: Tamu mencoba GET /dashboard
    $response = $this->get(route('dashboard'));

    // Assert: Dia harus diarahkan ke halaman login
    $response->assertRedirect(route('login'));
});

test('guest cannot access user home', function () {
    // Aksi: Tamu mencoba GET /home
    $response = $this->get(route('home'));

    // Assert: Dia harus diarahkan ke halaman login
    $response->assertRedirect(route('login'));
});

test('guest cannot access admin user management', function () {
    // Aksi: Tamu mencoba GET /admin/users
    $response = $this->get(route('admin.users.index'));

    // Assert: Dia harus diarahkan ke halaman login
    $response->assertRedirect(route('login'));
});


// --- TES UNTUK USER BIASA (LOGGED IN) ---

test('regular user cannot access admin dashboard', function () {
    // Arrange: Buat satu user biasa
    $user = User::factory()->create(); // Factory kita defaultnya role 'user'

    // Aksi: Login sebagai user itu, lalu coba GET /dashboard
    $response = $this
        ->actingAs($user) // <-- Simulasi Login
        ->get(route('dashboard'));

    // Assert: Dia harus diarahkan ke halaman 'home' (sesuai middleware CheckIsAdmin)
    $response->assertRedirect(route('home'));
});

test('regular user CAN access their own home', function () {
    // Arrange: Buat user biasa
    $user = User::factory()->create();

    // Aksi: Login, lalu GET /home
    $response = $this
        ->actingAs($user)
        ->get(route('home'));

    // Assert: Dia harus berhasil masuk (status 200 OK)
    $response->assertOk(); // assertOk() = assertStatus(200)
    $response->assertViewIs('home'); // Pastikan view yang benar ditampilkan
});

test('regular user cannot access admin user management', function () {
    // Arrange: Buat user biasa
    $user = User::factory()->create();

    // Aksi: Login, lalu GET /admin/users
    $response = $this
        ->actingAs($user)
        ->get(route('admin.users.index'));

    // Assert: Dia harus diarahkan ke halaman 'home'
    $response->assertRedirect(route('home'));
});


// --- TES UNTUK ADMIN (LOGGED IN) ---

test('admin CAN access admin dashboard', function () {
    // Arrange: Buat satu user ADMIN
    $admin = User::factory()->admin()->create(); // Gunakan state 'admin()'

    // Aksi: Login sebagai admin, lalu GET /dashboard
    $response = $this
        ->actingAs($admin)
        ->get(route('dashboard'));

    // Assert: Dia harus berhasil masuk
    $response->assertOk();
    $response->assertViewIs('dashboard'); // Pastikan view dashboard tampil
});

test('admin CAN access admin user management', function () {
    // Arrange: Buat admin
    $admin = User::factory()->admin()->create();

    // Aksi: Login, lalu GET /admin/users
    $response = $this
        ->actingAs($admin)
        ->get(route('admin.users.index'));

    // Assert: Dia harus berhasil masuk
    $response->assertOk();
    $response->assertViewIs('admin.users.index');
});

test('admin CAN access user home (though unlikely)', function () {
    // Arrange: Buat admin
    $admin = User::factory()->admin()->create();

    // Aksi: Login, lalu GET /home
    $response = $this
        ->actingAs($admin)
        ->get(route('home'));

    // Assert: Dia harus berhasil masuk (karena middleware 'auth' terpenuhi)
    $response->assertOk();
    $response->assertViewIs('home');
});

