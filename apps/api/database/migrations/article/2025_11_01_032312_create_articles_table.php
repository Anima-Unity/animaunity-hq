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
        Schema::create('articles', function (Blueprint $table) {
            $table->uuid('id')->primary();

            // Relasi ke Admin/User yang menulis artikel
            $table->foreignUuid('user_id')->constrained('users')->onDelete('cascade');
            
            // Kolom Konten Utama
            $table->string('title');
            $table->string('slug')->unique(); // Untuk URL yang ramah SEO (mis: /articles/cara-merawat-kucing)
            $table->text('content'); // Isi lengkap artikel
            
            // Kolom SEO & Visual
            $table->string('featured_image_path')->nullable(); // Gambar utama/thumbnail
            $table->string('meta_description', 500)->nullable(); // Deskripsi untuk SEO
            
            // Kolom Kontrol
            $table->boolean('is_published')->default(false); // Status: draf (false) atau tayang (true)
            $table->timestamp('published_at')->nullable(); // Kapan artikel ini ditayangkan
            
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};
