<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('adoption_applications', function (Blueprint $table) {
            $table->uuid('id')->primary(); // 1. Primary key UUID
            
            // 2. Foreign keys (asumsi 'pets' dan 'shelters' juga pakai UUID)
            $table->foreignUuid('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignUuid('pet_id')->constrained('pets')->cascadeOnDelete();
            $table->foreignUuid('shelter_id')->constrained('shelters')->cascadeOnDelete(); 

            // 3. Kolom data
            $table->string('status')->default('pending'); // 'pending', 'approved', 'rejected'
            $table->text('message'); // Alasan dari user (WAJIB)
            $table->text('shelter_notes')->nullable(); // Catatan balasan dari shelter
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('adoption_applications');
    }
};
