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
        Schema::create('doctor_profiles', function (Blueprint $table) {
            $table->uuid('id')->primary();
            
            // Relasi ke User (Dokter adalah user yang terdaftar)
            // Relasi ini harus unik (satu user hanya bisa menjadi satu dokter)
            $table->foreignUuid('user_id')->unique()->constrained('users')->onDelete('cascade');
            
            // Informasi Kualifikasi
            $table->string('license_number')->unique(); // Nomor SIP (Surat Izin Praktik)
            $table->string('specialization')->nullable(); // Misal: Kucing, Eksotik, Bedah
            $table->text('bio')->nullable(); // Deskripsi atau bio singkat
            
            // Status Verifikasi (Sama seperti Shelter)
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');
            
            // Informasi Kontak/Alamat Klinik (Opsional)
            $table->string('practice_address')->nullable();
            
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('doctor_profiles');
    }
};
