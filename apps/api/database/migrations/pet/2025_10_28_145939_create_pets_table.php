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
        Schema::create('pets', function (Blueprint $table) {
            // Menggunakan UUID sebagai Primary Key (konsisten dengan User & Report)
            $table->uuid('id')->primary(); 

            // Foreign Key ke tabel 'users' (pemilik hewan)
            // WAJIB ADA: Setiap hewan harus dimiliki oleh satu user
            $table->foreignUuid('user_id')
                  ->nullable()
                  ->constrained('users') // Merujuk ke 'id' di tabel 'users'
                  ->cascadeOnDelete(); // Jika user dihapus, data hewannya juga ikut terhapus
                  
            $table->foreignUuid('shelter_id')
                  ->nullable()
                  ->constrained('shelters')
                  ->cascadeOnDelete();
                  
            $table->string('status')->default('owned');

            // Informasi Dasar Hewan
            $table->string('name'); // Nama panggilan hewan
            $table->string('species'); // Spesies (misal: Kucing, Anjing)
            $table->string('breed')->nullable(); // Ras (misal: Persia, Golden Retriever) - Boleh kosong
            $table->date('date_of_birth')->nullable(); // Tanggal lahir - Boleh kosong
            $table->enum('gender', ['male', 'female', 'unknown'])->default('unknown'); // Jenis kelamin

            // Informasi Tambahan (Opsional)
            $table->string('color')->nullable(); // Warna bulu/kulit
            $table->text('distinctive_features')->nullable(); // Ciri-ciri khusus
            $table->string('microchip_id')->nullable()->unique(); // ID Microchip (jika ada, harus unik)
            
            // Foto Hewan
            $table->string('photo_path')->nullable(); // Path ke foto hewan

            $table->timestamps(); // created_at, updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pets');
    }
};