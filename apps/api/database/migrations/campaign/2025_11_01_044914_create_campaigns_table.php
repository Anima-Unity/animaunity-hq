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
        Schema::create('campaigns', function (Blueprint $table) {
            $table->uuid('id')->primary();
            
            // Relasi ke Pemilik Campaign: Admin atau Shelter Owner (User)
            $table->foreignUuid('user_id')->constrained('users')->onDelete('cascade');
            
            $table->string('title');
            $table->string('slug')->unique(); // Untuk URL
            $table->text('description');
            
            // Kolom Finansial
            $table->unsignedBigInteger('target_amount'); // Target dana dalam Rupiah (tanpa desimal)
            $table->unsignedBigInteger('current_amount')->default(0); // Dana yang sudah terkumpul
            
            // Kolom Kontrol
            $table->boolean('is_active')->default(true); // Status: Aktif atau Selesai/Ditutup
            $table->timestamp('end_date')->nullable(); // Batas waktu campaign
            
            // Kolom Visual
            $table->string('featured_image_path')->nullable(); // Gambar/Banner Campaign
            
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('campaigns');
    }
};
