<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('reports', function (Blueprint $table) {
        // Ini adalah struktur tabel 'reports' kita
        
        $table->uuid('id')->primary(); // ID unik untuk setiap laporan (Primary Key)

        // --- Data Laporan dari Publik ---
        $table->text('location_address'); // Ganti jadi 'text' agar bisa alamat panjang
        $table->decimal('latitude', 10, 7)->nullable(); // Presisi untuk GPS
        $table->decimal('longitude', 10, 7)->nullable(); // 'nullable' karena awalnya akan diisi manual temuan
        $table->text('description'); // Deskripsi kondisi hewan
        $table->string('photo_path')->nullable(); // Path ke file foto (kita buat bisa null, jika foto tidak wajib)
        $table->string('reporter_name'); // Nama pelapor (publik)
        $table->string('reporter_contact'); // Kontak pelapor (misal: No. WA)
        
        // --- Data untuk Admin ---
        $table->string('status')->default('new'); // Status: Baru, Diproses, Selesai
        
        // Ini adalah Foreign Key (kunci tamu) yang menghubungkan laporan ke admin (user)
        // Best practice untuk "scalable" dan "kuat"
        $table->foreignUuid('handled_by_user_id') 
      ->nullable()
      ->constrained('users') // Ini akan otomatis merujuk ke 'id' (UUID) di tabel 'users'
      ->onDelete('set null');

        $table->foreignUuid('reported_by_user_id') // ID user yang melapor
              ->nullable() // Boleh kosong (nullable), karena Tamu juga bisa melapor
              ->constrained('users') // Harus merujuk ke 'id' di tabel 'users'
              ->onDelete('set null'); // Jika user dihapus, laporannya tetap ada

        $table->timestamps(); // Membuat kolom created_at dan updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reports');
    }
};
