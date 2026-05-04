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
        Schema::create('posts', function (Blueprint $table) {
            $table->uuid('id')->primary(); // ID Postingan
            
            // Relasi ke user yang membuat post
            $table->foreignUuid('user_id')->constrained('users')->onDelete('cascade');
            
            $table->string('title'); // Judul postingan
            $table->text('body');    // Isi/konten postingan
            
            $table->timestamps(); // created_at dan updated_at
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('posts');
    }
};
