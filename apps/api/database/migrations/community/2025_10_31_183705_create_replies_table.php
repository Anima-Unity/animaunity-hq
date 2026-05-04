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
        Schema::create('replies', function (Blueprint $table) {
            $table->uuid('id')->primary(); // ID Balasan
            
            // Relasi ke postingan (Post) yang dibalas
            $table->foreignUuid('post_id')->constrained('posts')->onDelete('cascade');
            
            // Relasi ke user yang membuat balasan
            $table->foreignUuid('user_id')->constrained('users')->onDelete('cascade');
            
            $table->text('body'); // Isi/konten balasan
            
            $table->timestamps(); // created_at dan updated_at
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('replies');
    }
};
