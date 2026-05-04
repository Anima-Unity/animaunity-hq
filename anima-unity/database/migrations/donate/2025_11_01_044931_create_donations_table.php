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
        Schema::create('donations', function (Blueprint $table) {
            $table->uuid('id')->primary();
            
            // Relasi ke Campaign yang menerima donasi
            $table->foreignUuid('campaign_id')->constrained('campaigns')->onDelete('cascade');
            
            // Relasi ke user yang berdonasi (nullable, untuk donasi Anonim/Guest)
            $table->foreignUuid('user_id')->nullable()->constrained('users')->onDelete('set null');
            
            $table->string('donor_name')->nullable(); // Nama donatur (bisa anonim)
            $table->unsignedBigInteger('amount'); // Jumlah donasi
            
            // Status Donasi (Simulasi: pending, success, failed)
            $table->enum('status', ['pending', 'success', 'failed'])->default('pending');
            $table->string('payment_method')->nullable(); // Misal: Transfer Bank, Kartu
            
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('donations');
    }
};
