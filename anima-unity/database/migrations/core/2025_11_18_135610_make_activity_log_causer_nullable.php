<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('activity_log', function (Blueprint $table) {
            // Kita ubah menjadi nullable.
            // Karena aslinya pakai uuidMorphs, maka tipe datanya string/uuid.
            $table->string('causer_type')->nullable()->change();
            $table->uuid('causer_id')->nullable()->change(); 
        });
    }

    public function down(): void
    {
        Schema::table('activity_log', function (Blueprint $table) {
            // Kembalikan ke settingan awal (NOT NULL)
            $table->string('causer_type')->nullable(false)->change();
            $table->uuid('causer_id')->nullable(false)->change();
        });
    }
};
