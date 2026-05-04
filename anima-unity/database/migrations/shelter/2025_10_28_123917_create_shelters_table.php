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
        Schema::create('shelters', function (Blueprint $table) {
            $table->uuid('id')->primary(); // ID unik untuk setiap shelter
            
            // --- INI BAGIAN PENTING ---
            // Kita hubungkan shelter ini dengan seorang User (pemilik/pengelola)
            // Ini adalah relasi "foreign key"
            $table->foreignUuid('user_id')->constrained('users')->cascadeOnDelete();

            // --- Kolom data untuk profil shelter ---
            $table->string('name'); // Nama shelter, cth: "Anima Shelter Bekasi"
            $table->text('description'); // Deskripsi panjang tentang shelter
            $table->string('address'); // Alamat
            $table->string('phone_number'); // Nomor Telepon
            $table->string('email')->unique(); // Email kontak shelter (unik, tidak boleh sama)
            $table->string('website')->nullable(); // Website, boleh kosong (nullable)
            $table->string('logo_path')->nullable();
            $table->string('status')->default('pending');

            $table->timestamps(); // Membuat kolom created_at dan updated_at
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('shelters');
    }
};
