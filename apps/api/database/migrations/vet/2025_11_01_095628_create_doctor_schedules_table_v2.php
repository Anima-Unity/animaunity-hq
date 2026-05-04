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
        Schema::create('doctor_schedules', function (Blueprint $table) {
            $table->uuid('id')->primary();
            
            // Relasi ke User (Dokter)
            $table->foreignUuid('user_id')->constrained('users')->onDelete('cascade');
            
            $table->string('day_of_week'); // Misal: Monday, Tuesday
            $table->time('start_time'); // Waktu mulai (Misal: 08:00:00)
            $table->time('end_time'); // Waktu berakhir (Misal: 16:00:00)
            
            // Untuk memastikan dokter tidak double booking di hari yang sama
            $table->unique(['user_id', 'day_of_week']); 
            
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('doctor_schedules');
    }
};
