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
    Schema::create('transactions', function (Blueprint $table) {
        $table->uuid('id')->primary();
        
        // Polymorphic: Menghubungkan ke Campaign (dan model lain di masa depan)
        $table->uuidMorphs('transactionable');

        // Relasi ke User (Nullable karena Guest bisa donasi)
        $table->foreignUuid('user_id')->nullable()->constrained('users')->onDelete('set null');

        // Data Donatur (Penting buat Guest)
        $table->string('donor_name')->nullable();
        $table->string('donor_email')->nullable();
        
        // Pesan/Doa dari donatur (Best Practice buat Crowdfunding)
        $table->text('message')->nullable();

        // Data Transaksi
        $table->string('external_id')->unique(); // Order ID buat Midtrans
        $table->decimal('amount', 15, 2);
        $table->string('status')->default('pending'); 
        $table->string('snap_token')->nullable();
        
        // Best Practice: Simpan detail dari Midtrans buat audit/debugging
        $table->string('payment_type')->nullable(); // gopay, bank_transfer, dll
        $table->json('payload_raw')->nullable();    // Full response dari Midtrans
        
        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
