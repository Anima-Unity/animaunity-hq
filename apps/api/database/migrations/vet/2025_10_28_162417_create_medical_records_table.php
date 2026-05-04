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
        Schema::create('medical_records', function (Blueprint $table) {
            $table->uuid('id')->primary(); // Menggunakan UUID

            // Relasi ke tabel 'pets'
            $table->foreignUuid('pet_id')
                  ->constrained('pets') // Merujuk ke tabel 'pets'
                  ->cascadeOnDelete(); // Jika Pet dihapus, catatan medisnya ikut terhapus

            $table->date('record_date'); // Tanggal catatan medis

            // Jenis catatan (bisa diperluas nanti)
            $table->string('type'); // Contoh: Vaksinasi, Pemeriksaan, Operasi, Obat, Alergi, Lainnya

            $table->text('notes')->nullable(); // Catatan detail dari dokter atau pemilik
            $table->string('vet_name')->nullable(); // Nama dokter/klinik (opsional)

            // Path ke file lampiran (hasil lab, sertifikat vaksin, dll.)
            $table->string('attachment_path')->nullable();

            $table->timestamps(); // created_at dan updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('medical_records');
    }
};