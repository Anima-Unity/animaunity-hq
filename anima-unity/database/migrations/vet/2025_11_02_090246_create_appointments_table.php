<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('appointments', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->constrained()->cascadeOnDelete(); // Pasien
            $table->foreignUuid('pet_id')->constrained()->cascadeOnDelete(); // Peliharaan yg sakit
            $table->foreignUuid('doctor_profile_id')->constrained()->cascadeOnDelete(); // Dokter
            
            $table->date('appointment_date');
            $table->time('start_time');
            $table->time('end_time');
            
            $table->text('notes')->nullable(); // Keluhan dari user
            $table->string('status')->default('pending'); // 'pending', 'confirmed', 'cancelled', 'completed'
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('appointments');
    }
};
